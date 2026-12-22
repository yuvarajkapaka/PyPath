"""
PyPath runtime harness. Loaded once into Pyodide (in the browser worker and in
the Node verification script). Exposes `pypath_run(code, stdin, tests, mode)`,
which returns a JSON string describing what happened.
"""
import ast
import asyncio
import builtins
import io
import json
import linecache
import math
import sys
import time
import traceback

try:  # In the browser worker the JS side registers this module.
    from pypath_js import emit as _js_emit
except ImportError:  # Node verification script / plain Python
    def _js_emit(kind, text, extra=None):
        pass

_USER_FILE = "<main>"
_MAX_CAPTURE = 200_000
_MAX_TRACE_STEPS = 1000
_MAX_DSA_TRACE_STEPS = 2000


# --------------------------------------------------------------------------
# stdout / stderr that stream lines to the UI and remember what was printed
# --------------------------------------------------------------------------
class _Capture:
    def __init__(self):
        self.parts = []
        self.size = 0

    def add(self, s):
        if self.size < _MAX_CAPTURE:
            self.parts.append(s)
            self.size += len(s)

    def text(self):
        return "".join(self.parts)


class _Stream(io.TextIOBase):
    def __init__(self, kind, capture=None, live=True):
        super().__init__()
        self.kind = kind
        self.capture = capture
        self.live = live
        self.buf = ""

    def writable(self):
        return True

    def isatty(self):
        return False

    @property
    def encoding(self):
        return "utf-8"

    def write(self, s):
        if not isinstance(s, str):
            raise TypeError(f"write() argument must be str, not {type(s).__name__}")
        if self.capture is not None:
            self.capture.add(s)
        if not self.live:
            return len(s)
        self.buf += s
        if "\n" in self.buf:
            *lines, self.buf = self.buf.split("\n")
            for line in lines:
                _js_emit(self.kind, line, False)
        return len(s)

    def flush(self):
        if self.live and self.buf:
            _js_emit(self.kind, self.buf, True)  # True = line still open
            self.buf = ""

    def take_partial(self):
        b, self.buf = self.buf, ""
        return b


def _input(prompt=""):
    """input() that reads from the Input box and shows the typed value inline."""
    out = sys.stdout
    if prompt != "":
        out.write(str(prompt))
    partial = out.take_partial() if isinstance(out, _Stream) else ""
    line = sys.stdin.readline()
    if not line:
        if partial and isinstance(out, _Stream) and out.live:
            _js_emit(out.kind, partial, True)
        raise EOFError("EOF when reading a line")
    value = line[:-1] if line.endswith("\n") else line
    if isinstance(out, _Stream):
        if out.capture is not None:
            out.capture.add("\n")
        if out.live:
            _js_emit("input", partial, value)
    return value


# --------------------------------------------------------------------------
# asyncio: Pyodide's browser loop can't block, so asyncio.run() gets a tiny
# synchronous loop. This makes lessons on asyncio behave like desktop Python.
# --------------------------------------------------------------------------
class _SleepSelector:
    def select(self, timeout):
        if timeout and timeout > 0:
            time.sleep(timeout)
        return []


class _SyncLoop(asyncio.BaseEventLoop):
    def __init__(self):
        super().__init__()
        self._selector = _SleepSelector()

    def _process_events(self, event_list):
        pass

    def _write_to_self(self):
        pass


def _asyncio_run(main, *, debug=None, loop_factory=None):
    previous = asyncio.events._get_running_loop()
    asyncio.events._set_running_loop(None)
    try:
        with asyncio.Runner(debug=debug, loop_factory=loop_factory or _SyncLoop) as runner:
            return runner.run(main)
    finally:
        asyncio.events._set_running_loop(previous)


asyncio.run = _asyncio_run


# --------------------------------------------------------------------------
# Error details
# --------------------------------------------------------------------------
def _exception_line(e):
    try:
        parts = list(traceback.TracebackException.from_exception(e).format_exception_only())
    except Exception:
        parts = traceback.format_exception_only(type(e), e)
    return "".join(parts).strip()


def _error_info(e):
    etype = type(e).__name__
    if isinstance(e, SyntaxError) and getattr(e, "filename", None) == _USER_FILE:
        text = "".join(traceback.format_exception_only(type(e), e))
        text = text.replace(f'File "{_USER_FILE}"', 'File "main.py"').rstrip()
        return {
            "type": etype,
            "message": e.msg or "",
            "line": e.lineno,
            "col": e.offset,
            "traceback": text,
        }
    frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == _USER_FILE]
    exc = _exception_line(e)
    lines = []
    if frames:
        lines.append("Traceback (most recent call last):")
        for f in frames:
            lines.append(f'  File "main.py", line {f.lineno}, in {f.name}')
            if f.line:
                lines.append("    " + f.line.strip())
    lines.append(exc)
    first = exc.splitlines()[0] if exc else etype
    prefix = etype + ": "
    message = first[len(prefix):] if first.startswith(prefix) else (str(e) or "")
    name = getattr(e, "name", None) if isinstance(e, (NameError, AttributeError, ImportError)) else None
    return {
        "type": etype,
        "message": message,
        "line": frames[-1].lineno if frames else None,
        "traceback": "\n".join(lines),
        "name": name if isinstance(name, str) else None,
    }


# --------------------------------------------------------------------------
# Hidden tests
# --------------------------------------------------------------------------
def _test_error(e):
    if isinstance(e, NameError) and getattr(e, "name", None):
        return (f"We looked for `{e.name}` in your code but couldn't find it. "
                "Make sure you created it with exactly that name.")
    if isinstance(e, RecursionError):
        return "Your function kept calling itself and never stopped. Check your base case."
    if isinstance(e, TypeError):
        return f"The checker called your code and Python said: {e}"
    return f"While checking, your code raised {type(e).__name__}: {e}"


def _make_rerun(code):
    """__rerun__({old: new}, stdin="..."): run the user's code again with small text
    replacements (to try other values) and/or different input. Returns its variables,
    plus "__output__"."""

    def rerun(replace=None, stdin=""):
        src = code
        for old, new in (replace or {}).items():
            if old not in src:
                raise AssertionError(f"Keep the line `{old}` in your code, so the checker can try other values.")
            src = src.replace(old, new, 1)
        cap = _Capture()
        saved = sys.stdout, sys.stderr, sys.stdin
        sys.stdout = sys.stderr = _Stream("out", cap, live=False)
        sys.stdin = io.StringIO(stdin)
        ns2 = {"__name__": "__main__", "__builtins__": builtins}
        try:
            exec(compile(src, _USER_FILE, "exec"), ns2)
        finally:
            sys.stdout, sys.stderr, sys.stdin = saved
        ns2["__output__"] = cap.text()
        return ns2

    return rerun


class _EqProbe(ast.NodeTransformer):
    """Turn `assert a == b` into `assert __pp_eq__(a, b, label)`, which notes both sides, so a
    failed check can say what kind of mistake it was (src/python/mistakes.py) without running
    the learner's code again."""

    def visit_Assert(self, node):
        t = node.test
        if isinstance(t, ast.Compare) and len(t.ops) == 1 and isinstance(t.ops[0], ast.Eq):
            got, want = t.left, t.comparators[0]
            if (isinstance(got, ast.Constant) and not isinstance(want, ast.Constant)) or (
                isinstance(want, ast.Call) and not isinstance(got, ast.Call)
            ):
                got, want = want, got  # the learner's value is usually the call, or the side that isn't a literal
            call = ast.Call(ast.Name("__pp_eq__", ast.Load()), [got, want, ast.Constant(_probe_label(got))], [])
            node.test = ast.copy_location(call, t)
        return node


def _probe_label(node):
    text = ast.unparse(node)
    if "__output__" in text or "__lines__" in text:
        return "out"
    # The checker's own helper names (_got, _r["x"], __rerun__...) mean nothing to the learner.
    if any(isinstance(n, ast.Name) and n.id.startswith("_") for n in ast.walk(node)):
        return "gen"
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
        return "call:" + node.func.id + "|" + (text if len(text) <= 32 else node.func.id + "(...)")
    if len(text) <= 32:
        return "name:" + text
    return "gen"


def _prints_not_returns(code, fn):
    """Does the learner's function `fn` print, but never return a value?"""
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return False
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node.name == fn:
            inner = list(ast.walk(node))
            prints = any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print" for n in inner)
            returns = any(isinstance(n, ast.Return) and n.value is not None and not (isinstance(n.value, ast.Constant) and n.value.value is None) for n in inner)
            return prints and not returns
    return False


def _mistake_hint(probe, ns, code):
    if not probe or probe[3]:
        return None
    got, want, label = probe[0], probe[1], probe[2]
    try:
        import mistakes as M
    except ImportError:
        return None
    pnr = False
    if label == "out":
        who = M.OUTPUT if isinstance(got, (str, list)) else M.ANSWER
    elif label.startswith("call:"):
        fn, text = label[5:].split("|", 1)
        f = ns.get(fn)
        if getattr(getattr(f, "__code__", None), "co_filename", None) == _USER_FILE:
            who = M.called(fn)
            pnr = _prints_not_returns(code, fn)
        else:
            who = M.named(text)
    elif label.startswith("name:"):
        who = M.named(label[5:])
    else:
        who = M.ANSWER
    return M.diagnose(got, want, who, prints_not_returns=pnr)


def _run_tests(tests, ns, output, code=""):
    # Tests can use: __output__ (all printed text), __lines__ (printed lines, right-stripped),
    # __source__ (the user's code as text) and __rerun__ (see above).
    ns["__output__"] = output
    ns["__lines__"] = [line.rstrip() for line in output.splitlines()]
    ns["__source__"] = code
    ns["__rerun__"] = _make_rerun(code)
    try:
        tree = ast.parse(tests, "<tests>")
    except SyntaxError as e:
        return {"passed": 0, "total": 1, "failures": [{"message": f"The hidden tests have a mistake (line {e.lineno}): {e.msg}"}]}
    # Each top-level statement that contains an assert (even inside a for loop) is one "check".
    checks = [any(isinstance(n, ast.Assert) for n in ast.walk(node)) for node in tree.body]
    total = sum(checks)
    passed = 0
    failures = []
    results = []  # one True/False per check, in order, so the UI can tick through them
    probe = []

    def pp_eq(a, b, label):
        r = a == b
        probe[:] = [a, b, label, bool(r) if isinstance(r, bool) else True]
        return r

    ns["__pp_eq__"] = pp_eq
    tree = ast.fix_missing_locations(_EqProbe().visit(tree))
    source = code
    for node, is_assert in zip(tree.body, checks):
        code = compile(ast.Module(body=[node], type_ignores=[]), "<tests>", "exec")
        probe.clear()
        try:
            exec(code, ns)
            if is_assert:
                passed += 1
                results.append(True)
        except AssertionError as e:
            fail = {"message": str(e) or "One of the hidden checks did not pass."}
            hint = _mistake_hint(probe, ns, source)
            if hint:
                fail["hint"] = hint
            failures.append(fail)
            results.append(False)
        except Exception as e:
            failures.append({"message": _test_error(e)})
            if is_assert:
                results.append(False)
            else:
                break  # a setup line failed, so the rest can't run
    results += [False] * (total - len(results))
    return {"passed": passed, "total": total, "failures": failures, "results": results}


# --------------------------------------------------------------------------
# Visualize mode: record every line with a snapshot of the variables
# --------------------------------------------------------------------------
_SIMPLE = (int, float, bool, str, type(None))


def _snap(value, depth=0):
    """Turn a Python value into something small and JSON-friendly."""
    t = type(value).__name__
    try:
        if isinstance(value, bool) or value is None or isinstance(value, (int, float)):
            return {"t": t, "r": repr(value)}
        if isinstance(value, str):
            r = repr(value if len(value) <= 60 else value[:57] + "...")
            return {"t": "str", "r": r}
        if depth >= 2:
            return {"t": t, "r": _short_repr(value)}
        if isinstance(value, (list, tuple, set, frozenset)):
            items = list(value)[:12]
            return {"t": t, "items": [_snap(v, depth + 1) for v in items], "more": max(0, len(value) - 12)}
        if isinstance(value, dict):
            pairs = list(value.items())[:12]
            return {"t": "dict", "pairs": [[_snap(k, depth + 1), _snap(v, depth + 1)] for k, v in pairs],
                    "more": max(0, len(value) - 12)}
        if callable(value):
            return {"t": "function" if t == "function" else t, "r": getattr(value, "__name__", t)}
        attrs = getattr(value, "__dict__", None)
        if isinstance(attrs, dict) and attrs:
            pairs = [[{"t": "str", "r": k}, _snap(v, depth + 1)] for k, v in list(attrs.items())[:10]]
            return {"t": t, "obj": True, "pairs": pairs, "more": 0}
        return {"t": t, "r": _short_repr(value)}
    except Exception:
        return {"t": t, "r": "?"}


_SHARED = (list, dict, set, bytearray)


def _snap_top(value):
    """A variable's snapshot. Mutable objects carry their id, so the player can show two names sharing one object."""
    snap = _snap(value)
    if isinstance(value, _SHARED) or snap.get("obj"):
        snap["id"] = id(value)
    return snap


def _short_repr(v):
    try:
        r = repr(v)
    except Exception:
        r = "?"
    return r if len(r) <= 60 else r[:57] + "..."


def _visible(name, value):
    if name.startswith("__"):
        return False
    if type(value).__name__ == "module":
        return False
    return True


class _Tracer:
    def __init__(self, out_capture, preset=None):
        self.steps = []
        self.cap = out_capture
        self.truncated = False
        self.preset = preset or {}  # names the runner put in the namespace (DSA helpers): hidden unless the learner rebinds them
        self.viz = None  # DSA mode: the dsa_viz module, for data-structure snapshots
        self.limit = _MAX_TRACE_STEPS
        if preset:
            import dsa_viz

            dsa_viz.reset()
            self.viz = dsa_viz
            self.limit = _MAX_DSA_TRACE_STEPS

    def _record(self, frame, event, ret=None):
        if len(self.steps) >= self.limit:
            self.truncated = True
            sys.settrace(None)
            raise _TraceLimit()
        stack = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == _USER_FILE:
                local = f.f_globals if f.f_code.co_name == "<module>" else f.f_locals
                hide = self.preset if f.f_code.co_name == "<module>" else {}
                vars_ = {k: _snap_top(v) for k, v in list(local.items()) if _visible(k, v) and hide.get(k, _MISSING) is not v}
                stack.append({"name": f.f_code.co_name, "line": f.f_lineno, "vars": vars_})
            f = f.f_back
        stack.reverse()
        step = {"line": frame.f_lineno, "event": event, "stack": stack, "out": len(self.cap.text())}
        if event == "return":
            step["ret"] = _snap(ret)
        if self.viz is not None:
            if frame.f_code.co_name == "<module>":
                local = {k: v for k, v in frame.f_globals.items() if _visible(k, v) and self.preset.get(k, _MISSING) is not v}
            else:
                local = {k: v for k, v in frame.f_locals.items() if _visible(k, v)}
            step["ds"] = self.viz.snapshot(local)
        self.steps.append(step)

    def trace(self, frame, event, arg):
        if frame.f_code.co_filename != _USER_FILE:
            return None
        if event in ("line", "return"):
            self._record(frame, event, arg)
        elif event == "call" and frame.f_code.co_name != "<module>":
            self._record(frame, "call")
        return self.trace


_MISSING = object()


class _TraceLimit(BaseException):  # BaseException so user `except Exception` can't swallow it
    pass


# --------------------------------------------------------------------------
# Entry point
# --------------------------------------------------------------------------
def pypath_run(code, stdin_text="", tests="", mode="run"):
    cap = _Capture()
    out = _Stream("out", cap)
    err = _Stream("err")
    saved = (sys.stdout, sys.stderr, sys.stdin, builtins.input)
    sys.stdout, sys.stderr = out, err
    sys.stdin = io.StringIO(stdin_text or "")
    builtins.input = _input
    sys.setrecursionlimit(1000)
    ns = {"__name__": "__main__", "__builtins__": builtins}
    spec = None
    preset = False
    if mode == "judge":  # DSA problems: `tests` holds the judge spec as JSON
        import dsa_judge

        spec = json.loads(tests)
        ns = dsa_judge.base_namespace()
    elif mode.endswith("-dsa"):  # run/trace a DSA solution: ListNode, TreeNode and the usual imports are ready
        import dsa_judge

        mode = mode[: -len("-dsa")]
        ns = dsa_judge.base_namespace()
        preset = True
    result = {"status": "ok"}
    tracer = None
    start = time.perf_counter()
    try:
        try:
            compiled = compile(code, _USER_FILE, "exec")
        except SyntaxError as e:  # includes IndentationError and TabError
            result = {"status": "error", "error": _error_info(e)}
        else:
            linecache.cache[_USER_FILE] = (len(code), None, code.splitlines(True), _USER_FILE)
            try:
                if mode == "trace":
                    tracer = _Tracer(cap, dict(ns) if preset else None)
                    sys.settrace(tracer.trace)
                    try:
                        exec(compiled, ns)
                    finally:
                        sys.settrace(None)
                else:
                    if spec is not None:  # lets the runner stop an endless loop outside the function
                        _js_emit("judge", json.dumps({"t": "load", "limitMs": 4000}), None)
                    exec(compiled, ns)
            except _TraceLimit:
                pass
            except SystemExit:
                pass
            except BaseException as e:
                result = {"status": "error", "error": _error_info(e)}
        out.flush()
        err.flush()
        if result["status"] == "ok" and spec is not None:
            silent = _Stream("out", None, live=False)
            sys.stdout = sys.stderr = silent
            sys.stdin = io.StringIO("")
            result["judge"] = dsa_judge.run_judge(ns, code, spec, _js_emit, _error_info)
            # Free the learner's own globals safely too (a long linked list kept in a global would
            # otherwise crash Pyodide when the namespace is freed).
            base = dsa_judge.base_namespace()
            dsa_judge.H.dismantle([v for k, v in ns.items() if base.get(k) is not v])
        elif preset:
            # Run / Visualize of a DSA solution: free the helper nodes it made, safely, before the next run.
            import dsa_judge

            base = dsa_judge.base_namespace()
            dsa_judge.H.dismantle([v for k, v in ns.items() if base.get(k) is not v])
        elif result["status"] == "ok" and tests and tests.strip() and mode != "trace":
            silent = _Stream("out", None, live=False)
            sys.stdout = sys.stderr = silent
            sys.stdin = io.StringIO("")
            result["tests"] = _run_tests(tests, ns, cap.text(), code)
    finally:
        sys.stdout, sys.stderr, sys.stdin, builtins.input = saved
    result["ms"] = round((time.perf_counter() - start) * 1000)
    if tracer is not None:
        result["trace"] = {"steps": tracer.steps, "truncated": tracer.truncated, "output": cap.text()}
    try:
        return json.dumps(result, allow_nan=False)
    except ValueError:  # an inf/nan slipped in: JSON has no such numbers, so send null instead of crashing the run
        return json.dumps(_finite(result))


def _finite(v):
    if isinstance(v, float):
        return v if math.isfinite(v) else None
    if isinstance(v, dict):
        return {k: _finite(x) for k, x in v.items()}
    if isinstance(v, list):
        return [_finite(x) for x in v]
    return v

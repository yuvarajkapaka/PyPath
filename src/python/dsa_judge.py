"""
The DSA judge: runs a learner's function against a problem's tests.
Shared by the browser (through harness.py, mode "judge") and `npm run verify:dsa` (local Python 3).

A spec (dict, from the problem's content file):
  mode       exact | unordered | unordered-nested | float | custom | inplace | stdout | ops
  fn / cls   the function (or, for "ops", the class) to test
  convert    list | tree | dll | random-list: turn the result (or in-place argument) into a plain list first
  tol        float mode tolerance (default 1e-6)
  arg        in-place mode: which argument to inspect (default 0), or a list of them
  prefix     in-place mode: the function returns k, and only the first k items of the argument are compared
  checker    custom mode: Python code defining check(args, result, expected) -> True or a message
  fresh      the result must be made of new nodes (deep-copy problems): reusing an input node fails
  setup      optional code run once before the tests (shared helpers for args/expected)
  reference  the reference solution; it computes `expected` when a test doesn't give one
  timeLimitMs  per-test limit on a typical laptop in the browser (default 2000), scaled by device speed
  complexity the time complexity the problem needs, e.g. "O(n log n)"
  tests      [{args | gen, expected?, visible?, large?, note}]
             args: the argument list as Python source, e.g. "[2, 7, 11, 15], 9"
             gen:  Python code that sets `args` (a tuple), for big generated inputs
"""
import ast
import io
import json
import math
import random
import sys
import time
import traceback

import dsa_helpers as H

_DEFAULT_LIMIT_MS = 2000
_MAX_TOTAL_S = 40
_MAX_PRINTED = 2000

# Time (ms) of the calibration loop in Pyodide on a typical laptop. A device that takes longer gets
# proportionally longer limits; local CPython (faster) gets proportionally shorter ones, so
# `verify:dsa` enforces roughly the same complexity the browser does.
_REF_MS = 7.0
_speed = None


def speed_factor():
    global _speed
    if _speed is None:
        best = float("inf")
        for _ in range(3):
            t0 = time.perf_counter()
            x = 0
            for i in range(200_000):
                x += i & 7
            best = min(best, (time.perf_counter() - t0) * 1000)
        _speed = min(4.0, max(0.2, best / _REF_MS))
    return _speed


def base_namespace():
    """Names every DSA editor (and test) starts with: the node classes, helpers and common imports."""
    import bisect
    import collections
    import functools
    import heapq
    import itertools
    import typing

    ns = {"__name__": "__main__", "__builtins__": __builtins__}
    for name in H.__all__:
        ns[name] = getattr(H, name)
    ns.update(
        math=math, random=random, collections=collections, heapq=heapq, bisect=bisect,
        itertools=itertools, functools=functools,
        List=typing.List, Optional=typing.Optional, Dict=typing.Dict, Tuple=typing.Tuple, Set=typing.Set,
        deque=collections.deque, Counter=collections.Counter, defaultdict=collections.defaultdict,
    )
    return ns


# ------------------------------------------------------------------------- complexity guess
class _Shape(ast.NodeVisitor):
    def __init__(self):
        self.depth = 0
        self.max_power = 0
        self.log = False

    def _bump(self, extra=0):
        self.max_power = max(self.max_power, self.depth + extra)

    def _halving(self, node):
        for n in ast.walk(node):
            if isinstance(n, ast.BinOp) and isinstance(n.right, ast.Constant) and (
                (isinstance(n.op, (ast.FloorDiv, ast.Div)) and n.right.value == 2) or (isinstance(n.op, ast.RShift) and n.right.value == 1)
            ):
                return True
        return False

    def visit_While(self, node):
        if self._halving(node):  # binary-search style loop: O(log n)
            self.log = True
            self.generic_visit(node)
            return
        self.depth += 1
        self._bump()
        self.generic_visit(node)
        self.depth -= 1

    def visit_For(self, node):
        self.depth += 1
        self._bump()
        self.generic_visit(node)
        self.depth -= 1

    visit_AsyncFor = visit_For

    def _comp(self, node):
        self.depth += len(node.generators)
        self._bump()
        self.generic_visit(node)
        self.depth -= len(node.generators)

    visit_ListComp = visit_SetComp = visit_DictComp = visit_GeneratorExp = _comp

    def visit_Call(self, node):
        f = node.func
        name = f.attr if isinstance(f, ast.Attribute) else f.id if isinstance(f, ast.Name) else ""
        if name in ("sort", "sorted"):
            self.log = True
            if self.depth:
                self._bump(1)
        elif self.depth and name in ("index", "count", "remove", "insert", "sum", "min", "max", "list", "reversed", "join"):
            self._bump(1)
        elif self.depth and name == "pop" and node.args and isinstance(node.args[0], ast.Constant) and node.args[0].value == 0:
            self._bump(1)
        self.generic_visit(node)

    def visit_Subscript(self, node):
        if self.depth and isinstance(node.slice, ast.Slice):
            self._bump(1)
        self.generic_visit(node)


def guess_complexity(code):
    """A rough Big-O guess from the code's shape (nested loops, sorting, recursion). None if unsure."""
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None
    for fn in ast.walk(tree):
        if not isinstance(fn, (ast.FunctionDef, ast.AsyncFunctionDef)):
            continue
        memo = any(
            (isinstance(d, ast.Name) and d.id in ("cache", "lru_cache"))
            or (isinstance(d, ast.Attribute) and d.attr in ("cache", "lru_cache"))
            or (isinstance(d, ast.Call) and getattr(d.func, "attr", getattr(d.func, "id", "")) in ("cache", "lru_cache"))
            for d in fn.decorator_list
        )
        self_calls = sum(1 for n in ast.walk(fn) if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == fn.name)
        if self_calls >= 2 and not memo and not any(isinstance(n, ast.Name) and n.id in ("memo", "dp", "cache", "seen") for n in ast.walk(fn)):
            return "O(2ⁿ)"
    shape = _Shape()
    shape.visit(tree)
    p = shape.max_power
    if p >= 3:
        return "O(n³)"
    if p == 2:
        return "O(n²)"
    if p == 1:
        return "O(n log n)" if shape.log else "O(n)"
    return None


# ------------------------------------------------------------------------- comparing
def _norm(v):
    if isinstance(v, tuple):
        return [_norm(x) for x in v]
    if isinstance(v, list):
        return [_norm(x) for x in v]
    return v


def _key(v):
    return (type(v).__name__, repr(v))


def _sorted(v):
    try:
        return sorted(v)
    except TypeError:
        return sorted(v, key=_key)


def _close(a, b, tol):
    if isinstance(b, (list, tuple)):
        return isinstance(a, (list, tuple)) and len(a) == len(b) and all(_close(x, y, tol) for x, y in zip(a, b))
    if isinstance(b, (int, float)) and not isinstance(b, bool) and isinstance(a, (int, float)) and not isinstance(a, bool):
        if math.isinf(b) or math.isnan(b):
            return a == b or (math.isnan(a) and math.isnan(b))
        return abs(a - b) <= tol * max(1.0, abs(b))
    return a == b


def _type_hint(got, expected):
    """A plain-English hint that's safe to show even for hidden tests."""
    if got is None and expected is not None:
        return "Your function returned None. Did you forget a return statement?"
    if expected is not None and got is not None:
        tg, te = type(got), type(expected)
        nums = (int, float)
        if not (isinstance(got, nums) and isinstance(expected, nums)) and not (isinstance(got, (list, tuple)) and isinstance(expected, (list, tuple))) and tg is not te:
            return f"Your function returned a {tg.__name__}, but this problem expects a {te.__name__}."
    return None


def _lines(text):
    lines = [ln.rstrip() for ln in (text or "").replace("\r\n", "\n").split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def compare(spec, got, expected, args_copy=None, checker=None):
    """(ok, message, diff)."""
    mode = spec.get("mode", "exact")
    if mode == "stdout":
        g, e = _lines(got), _lines(expected)
        diff = [{"exp": e[i] if i < len(e) else None, "got": g[i] if i < len(g) else None, "ok": i < len(e) and i < len(g) and e[i] == g[i]} for i in range(max(len(e), len(g)))]
        ok = g == e
        msg = None
        if not ok:
            if not g:
                msg = "Nothing was printed. Use print() to draw each row."
            else:
                bad = next(i for i, d in enumerate(diff) if not d["ok"])
                msg = f"Row {bad + 1} is different." if len(g) == len(e) else f"You printed {len(g)} rows, but {len(e)} are expected (first difference: row {bad + 1})."
        return ok, msg, diff
    if mode == "custom":
        verdict = checker(args_copy, got, expected)
        if verdict is True or verdict is None:
            return True, None, None
        return False, verdict if isinstance(verdict, str) else _type_hint(got, expected), None
    if mode == "float":
        ok = _close(got, expected, spec.get("tol", 1e-6))
        return ok, None if ok else _type_hint(got, expected), None
    if mode == "unordered":
        if not isinstance(got, (list, tuple)):
            return False, _type_hint(got, expected) or "This problem expects a list.", None
        ok = _sorted(_norm(got)) == _sorted(_norm(expected))
        return ok, None, None
    if mode == "unordered-nested":
        if not isinstance(got, (list, tuple)) or not all(isinstance(x, (list, tuple)) for x in got):
            return False, _type_hint(got, expected) or "This problem expects a list of lists.", None
        a = _sorted([_sorted(_norm(x)) for x in got])
        b = _sorted([_sorted(_norm(x)) for x in expected])
        return a == b, None, None
    if mode == "ops":
        g, e = _norm(got), _norm(expected)
        if g == e:
            return True, None, None
        for i, (x, y) in enumerate(zip(g, e)):
            if x != y:
                return False, f"Call {i + 1} gave {H.pretty(x)}, but {H.pretty(y)} was expected.", None
        return False, None, None
    ok = _norm(got) == _norm(expected)
    return ok, None if ok else _type_hint(got, expected), None


# ------------------------------------------------------------------------- running
_CONVERT = {
    "list": H.list_to_array,
    "tree": H.tree_to_list,
    "dll": H.dll_to_array,
    "random-list": H.random_list_to_pairs,
}


def _make_args(test, env, i):
    random.seed(10_007 * (i + 1))
    if test.get("gen"):
        loc = dict(env)
        exec(test["gen"], loc)
        args = loc["args"]
    else:
        src = (test.get("args") or "").strip()
        args = eval(f"({src},)" if src else "()", dict(env))
    return args if isinstance(args, tuple) else (args,)


def _run_ops(cls, args):
    ops, params = args
    obj = cls(*params[0])
    out = [None]
    for name, p in zip(ops[1:], params[1:]):
        method = getattr(obj, name, None)
        if method is None:
            raise AttributeError(f"Your {cls.__name__} class has no method called {name}()")
        out.append(method(*p))
    return out


def _call(target, args, mode, capture):
    old = sys.stdout
    sys.stdout = capture
    try:
        if mode == "ops":
            return _run_ops(target, args)
        return target(*args)
    finally:
        sys.stdout = old


def _extract(spec, result, args, printed):
    mode = spec.get("mode", "exact")
    conv = _CONVERT.get(spec.get("convert") or "")
    if mode == "stdout":
        return printed
    if mode == "inplace":
        a = spec.get("arg", 0)
        if isinstance(a, list):
            return [conv(args[k]) if conv else args[k] for k in a]
        v = args[a]
        if spec.get("prefix"):
            if not isinstance(result, int) or isinstance(result, bool):
                raise ValueError(f"return the count k (an int), not {type(result).__name__}")
            v = v[:result]
        return conv(v) if conv else v
    if spec.get("fresh"):
        _check_fresh(result, args)
    return conv(result) if conv and mode != "ops" else result


def _check_fresh(result, args):
    """`fresh` specs (deep-copy problems): the answer must not reuse any node of the input."""
    original = set()
    for a in args:
        node, steps = a, 0
        while node is not None and hasattr(node, "next") and steps <= H._MAX_NODES:
            original.add(id(node))
            node, steps = node.next, steps + 1
    node, steps = result, 0
    while node is not None and hasattr(node, "next") and steps <= H._MAX_NODES:
        if id(node) in original:
            raise ValueError("your copy reuses nodes from the original list. Create new nodes instead.")
        node, steps = node.next, steps + 1


def _param_names(target, mode):
    if mode == "ops":
        return None
    try:
        import inspect
        return list(inspect.signature(target).parameters)
    except (TypeError, ValueError):
        return None


def format_input(args, names, mode):
    if mode == "ops":
        ops, params = args
        calls = [f"{op}({', '.join(H.pretty(a, 60) for a in p)})" for op, p in zip(ops, params)]
        text = " · ".join(calls)
        return text if len(text) < 400 else text[:399] + "…"
    parts = []
    for k, v in enumerate(args):
        label = names[k] if names and k < len(names) else f"arg{k + 1}"
        parts.append(f"{label} = {H.pretty(v)}")
    return ", ".join(parts)


def _error_basic(e):
    tb = traceback.extract_tb(e.__traceback__)
    line = next((f.lineno for f in reversed(tb) if f.filename == "<main>"), None)
    return {"type": type(e).__name__, "message": str(e), "line": line, "traceback": "".join(traceback.format_exception_only(type(e), e))}


def run_judge(ns, code, spec, emit=None, error_info=_error_basic, watchdog=None):
    """Run every test against the learner's namespace `ns` (their code has already been executed)."""
    mode = spec.get("mode", "exact")
    name = spec.get("cls") if mode == "ops" else spec.get("fn")
    factor = speed_factor()
    limit_ms = round(spec.get("timeLimitMs", _DEFAULT_LIMIT_MS) * factor)
    tests = spec.get("tests", [])
    guess = guess_complexity(code)
    report = {
        "rows": [], "passed": 0, "total": len(tests), "limitMs": limit_ms, "factor": round(factor, 2),
        "guess": guess, "needed": spec.get("complexity"),
    }

    def send(event):
        if emit:
            emit("judge", json.dumps(event), None)

    target = ns.get(name)
    if target is None or not callable(target):
        kind = "class" if mode == "ops" else "function"
        report["missing"] = f"We couldn't find a {kind} called {name}. Keep the name from the starter code."
        return report

    env = base_namespace()
    if spec.get("setup"):
        exec(spec["setup"], env)
    ref_ns = base_namespace()
    exec(spec.get("reference", ""), ref_ns)
    ref_target = ref_ns.get(name)
    checker = None
    if mode == "custom":
        cns = base_namespace()
        exec(spec["checker"], cns)
        checker = cns["check"]
    names = _param_names(ref_target or target, mode)

    send({"t": "begin", "total": len(tests), "limitMs": limit_ms, "guess": guess, "needed": spec.get("complexity")})
    started = time.perf_counter()
    stop_large = False
    for i, test in enumerate(tests):
        visible = bool(test.get("visible"))
        large = bool(test.get("large"))
        row = {"i": i + 1, "visible": visible, "large": large, "note": test.get("note", "")}
        trash = []  # everything this test builds; dismantled at the end so big linked lists free safely
        if (large and stop_large) or time.perf_counter() - started > _MAX_TOTAL_S:
            row["status"] = "skipped"
            row["message"] = "Skipped: an earlier big test was already too slow." if large and stop_large else "Skipped: the tests ran out of time."
            report["rows"].append(row)
            send({"t": "end", "row": row})
            continue

        # Expected value: given by the test, or computed by the reference solution (not timed).
        try:
            if test.get("expected") is not None:
                expected = eval(test["expected"], dict(env))
            else:
                rargs = _make_args(test, env, i)
                rcap = io.StringIO()
                rres = _call(ref_target, rargs, mode, rcap)
                trash += [rargs, rres]
                expected = _extract(spec, rres, rargs, rcap.getvalue())
        except Exception as e:  # noqa: BLE001 — a bug in the problem itself, not the learner's code
            row["status"] = "broken"
            row["message"] = f"This test is broken on our side ({type(e).__name__}: {e}). It doesn't count against you."
            report["total"] -= 1
            report["rows"].append(row)
            send({"t": "end", "row": row})
            H.dismantle(trash)
            continue

        args = _make_args(test, env, i)
        trash.append(args)
        if visible:
            row["input"] = format_input(args, names, mode)
        cap = io.StringIO()
        send({"t": "start", "i": i + 1, "limitMs": limit_ms})
        t0 = time.perf_counter()
        error = None
        result = None
        runaway = False
        if watchdog:
            watchdog.start(limit_ms)
        try:
            result = _call(target, args, mode, cap)
        except KeyboardInterrupt:
            if not (watchdog and watchdog.fired):
                raise
            runaway = True
        except RecursionError as e:
            error = e
        except Exception as e:  # noqa: BLE001 — any error in learner code is reported, not raised
            error = e
        finally:
            if watchdog:
                watchdog.stop()
        ms = (time.perf_counter() - t0) * 1000
        trash.append(result)
        row["ms"] = round(ms, 1)
        printed = cap.getvalue()
        if printed and mode != "stdout" and visible:
            row["printed"] = printed[:_MAX_PRINTED]

        if runaway:
            row["status"] = "tle"
            row["correct"] = False
            row["message"] = f"Didn't finish within {limit_ms / 1000:.1f} s."
            if large:
                stop_large = True
        elif error is not None:
            row["status"] = "error"
            row["error"] = error_info(error)
            if isinstance(error, RecursionError):
                row["message"] = "Too many nested calls (RecursionError). Check your base case, or use a loop instead."
        else:
            try:
                got = _extract(spec, result, args, printed)
                check_args = _make_args(test, env, i) if mode == "custom" else None
                trash.append(check_args)
                ok, msg, diff = compare(spec, got, expected, check_args, checker)
            except ValueError as e:  # e.g. a linked list that loops forever
                ok, msg, diff, got = False, f"Your result is broken: {e}.", None, None
            except Exception as e:  # noqa: BLE001
                ok, msg, diff, got = False, f"Checking your answer failed: {type(e).__name__}: {e}", None, None
            if visible:
                if mode == "stdout":
                    row["expected"] = expected
                    row["got"] = got if isinstance(got, str) else ""
                else:
                    row["expected"] = H.pretty(expected, 400)
                    row["got"] = H.pretty(got, 400)
                if diff is not None:
                    row["diff"] = diff
            if msg:
                row["message"] = msg
            if ms > limit_ms:
                row["status"] = "tle"
                row["correct"] = ok
                if large:
                    stop_large = True
            else:
                row["status"] = "pass" if ok else "fail"
                if ok:
                    report["passed"] += 1
        report["rows"].append(row)
        send({"t": "end", "row": row})
        H.dismantle(trash, expected)
        del trash, args, result, expected

    report["tle"] = any(r["status"] == "tle" for r in report["rows"])
    return report


class ThreadWatchdog:
    """Local Python only: interrupts a test that runs far past its limit (the browser does this in JS)."""

    def __init__(self):
        self.timer = None
        self.fired = False

    def start(self, limit_ms):
        import _thread
        import threading

        self.fired = False

        def fire():
            self.fired = True
            _thread.interrupt_main()

        self.timer = threading.Timer((limit_ms + max(1500, limit_ms * 0.75)) / 1000, fire)
        self.timer.daemon = True
        self.timer.start()

    def stop(self):
        if self.timer:
            self.timer.cancel()
            self.timer = None


def judge_code(code, spec, emit=None):
    """Standalone entry (verify:dsa): run the learner's code, then the tests. Returns a result dict."""
    ns = base_namespace()
    old = sys.stdout
    sys.stdout = io.StringIO()
    try:
        try:
            exec(compile(code, "<main>", "exec"), ns)
        except BaseException as e:  # noqa: BLE001
            return {"status": "error", "error": _error_basic(e)}
    finally:
        sys.stdout = old
    # Threads don't exist in Pyodide; there the browser's watchdog (or none, in a cross-check) is used.
    watchdog = None if sys.platform == "emscripten" else ThreadWatchdog()
    return {"status": "ok", "judge": run_judge(ns, code, spec, emit, watchdog=watchdog)}

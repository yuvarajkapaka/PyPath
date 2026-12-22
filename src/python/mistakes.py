"""Name the kind of mistake behind a wrong answer, in plain words.

Shared by the lesson checks (harness.py, for `assert x == y` lines) and the DSA judge
(dsa_judge.py). The hints never print the expected value, so they are safe for hidden
tests too: they say what *kind* of difference it is (off by one, text instead of a
number, right items in the wrong order, print instead of return...).

diagnose(got, expected, who=CALL, printed="", prints_not_returns=False) -> str | None
"""

import math

# Who the answer belongs to, so the sentence reads right.
CALL = ("Your function returned", "Your answer")
OUTPUT = ("You printed", "Your output")
ANSWER = ("Your answer is", "Your answer")


def named(name):
    """For a lesson check on a variable: `seats` is ..."""
    return (f"`{name}` is", f"`{name}`")


def called(fn):
    """For a lesson check on a call: `total(...)` returned ..."""
    return (f"`{fn}(...)` returned", f"The result of `{fn}(...)`")


_LAZY = {
    "map": "a map object",
    "filter": "a filter object",
    "zip": "a zip object",
    "generator": "a generator",
    "range": "a range",
    "reversed": "a reversed object",
    "enumerate": "an enumerate object",
    "dict_keys": "dict keys",
    "dict_values": "dict values",
    "dict_items": "dict items",
}


def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def _seq(v):
    return isinstance(v, (list, tuple))


def _norm(v):
    if isinstance(v, (list, tuple)):
        return [_norm(x) for x in v]
    return v


def _sortable(v):
    try:
        return sorted(v)
    except TypeError:
        return sorted(v, key=lambda x: (type(x).__name__, repr(x)))


def _short(v, n=40):
    r = repr(v)
    return r if len(r) <= n else r[: n - 1] + "…"


class Hint(str):
    """A diagnosed cause (as opposed to a message a problem author wrote)."""


def diagnose(got, expected, who=CALL, printed="", prints_not_returns=False):
    try:
        msg = _diagnose(got, expected, who, printed or "", prints_not_returns)
        return Hint(msg) if msg else None
    except Exception:  # noqa: BLE001  a hint must never break a check
        return None


def _diagnose(got, expected, who, printed, prints_not_returns):
    verb, noun = who
    if got is None and expected is not None:
        if who is OUTPUT:
            return None
        if printed.strip() or prints_not_returns:
            return (f"{verb} None, but it printed something. print() only shows a value on the screen; "
                    "use return to hand the answer back to whoever called the function.")
        if who is ANSWER:
            return ("Your answer is None. If it comes from a function, check that the function returns a value "
                    "(a function with no return gives back None).")
        if who[0].endswith(" is"):
            return (f"{verb} still None: nothing has given it a value yet. If you set it from a function, that "
                    "function must return something; .sort() and .append() change the list and give back None.")
        return f"{verb} None. A function with no return statement gives back None: did you forget to return the answer?"

    tn = type(got).__name__
    if tn in _LAZY and _seq(expected):
        return f"{verb} {_LAZY[tn]}, not a list. Wrap it in list(...) to get the items out."
    if isinstance(got, (set, frozenset)) and _seq(expected):
        return f"{verb} a set, but a list is needed. A set has no order and drops repeats."

    # ---- wrong type, right-looking value
    if isinstance(got, str) and _is_num(expected):
        if got.strip() == str(expected) or got.strip() == repr(expected):
            return (f"{noun} is the right number but as text (a str). "
                    "Drop the quotes, or convert with int(...) or float(...).")
        return f"{noun} is text (a str), but a number is needed."
    if _is_num(got) and isinstance(expected, str):
        if str(got) == expected.strip():
            return f"{noun} is a number, but text (a str) is needed here. Convert with str(...)."
        return None
    if isinstance(expected, bool) and _is_num(got) and got in (0, 1):
        return f"{verb} {got!r}. Return True or False instead of 1 or 0."
    if isinstance(got, bool) and _is_num(expected):
        return f"{verb} {got} (a bool), but a number is needed."
    if isinstance(got, float) and isinstance(expected, int) and not isinstance(expected, bool) and math.isfinite(got):
        if math.floor(got) == expected:
            return (f"{noun} is a float with a fraction. / always gives a float; "
                    "// divides and rounds down to a whole number.")
        if round(got) == expected:
            return f"{noun} is a float, but a whole number is needed. Check how it is rounded."

    # ---- both numbers
    if _is_num(got) and _is_num(expected):
        d = got - expected
        if d in (1, -1):
            more = "more" if d > 0 else "less"
            return (f"{noun} is 1 {more} than expected, which is often an off-by-one. Check where the loop starts "
                    "and stops (range(n) stops before n), and < against <=.")
        # (No "wrong sign" rule: on real code it fired mostly by coincidence, e.g. min instead of max.)
        if abs(expected) >= 3 and got == 2 * expected:
            return f"{noun} is exactly double the expected one. Is something counted twice?"
        if abs(got) >= 3 and expected == 2 * got:
            return f"{noun} is exactly half the expected one. Is something counted only once, or skipped?"
        if got == 0:
            return (f"{noun} is 0. Check that the loop really runs, and that the running value gets updated "
                    "(total += x, not just total + x).")
        return None

    # ---- both text
    if isinstance(got, str) and isinstance(expected, str):
        return _text(got, expected, noun)

    # ---- both lists
    if _seq(got) and _seq(expected):
        return _lists(_norm(got), _norm(expected), noun, who)

    # ---- both dicts
    if isinstance(got, dict) and isinstance(expected, dict):
        missing = [k for k in expected if k not in got]
        extra = [k for k in got if k not in expected]
        if missing and not extra:
            return f"{noun} is missing {len(missing)} key{'s' if len(missing) > 1 else ''}, for example {_short(missing[0])}."
        if extra and not missing:
            return f"{noun} has {len(extra)} extra key{'s' if len(extra) > 1 else ''}, for example {_short(extra[0])}."
        if not missing and not extra:
            bad = [k for k in expected if got[k] != expected[k]]
            if bad:
                return f"The keys are right, but the value for {_short(bad[0])} is different."
        return None

    if type(got) is not type(expected) and expected is not None:
        if _is_num(got) and _is_num(expected):
            return None
        return f"{verb} a {type(got).__name__}, but a {type(expected).__name__} is needed."
    return None


def _text(got, expected, noun):
    if got.strip() == expected.strip():
        return f"{noun} has extra spaces or blank lines at the start or the end."
    if got.lower() == expected.lower():
        return f"{noun} has the right letters, but some capitals are different."
    if len(got) > 1 and got == expected[::-1]:
        return f"{noun} is the right text backwards."
    if " ".join(got.split()) == " ".join(expected.split()):
        return (f"{noun} has the right words, but the spaces or line breaks between them differ. "
                "print() puts a space between items: use sep='' or an f-string to control it.")
    gl = [ln.rstrip() for ln in got.splitlines()]
    el = [ln.rstrip() for ln in expected.splitlines()]
    if gl == el:
        return f"{noun} has extra spaces at the end of some lines."
    if len(el) > 1 or len(gl) > 1:
        if len(gl) != len(el):
            return f"{noun} has {len(gl)} line{'s' if len(gl) != 1 else ''}, but {len(el)} are expected."
        return None
    if expected.startswith(got) and got:
        return f"{noun} stops too early: the end is missing."
    if got.startswith(expected):
        return f"{noun} has something extra at the end."
    return None


def _lists(g, e, noun, who):
    item = "line" if who is OUTPUT else "item"
    if not g and e:
        if who is OUTPUT:
            return "Nothing was printed."
        tail = "the list you return" if who in (CALL,) or who[0].endswith("returned") else "it"
        return f"{noun} is an empty list. Check that items really get added (append) to {tail}."
    if len(g) == 1 and g[0] == e:
        return f"{noun} has an extra pair of brackets around it: the list is inside another list."
    if len(e) == 1 and e[0] == g:
        return f"{noun} needs to be inside one more list."
    if len(g) == len(e):
        if g == e[::-1]:
            return f"{noun} has the right {item}s in reverse order."
        if _sortable(g) == _sortable(e):
            return f"{noun} has the right {item}s, but in a different order."
        if all(isinstance(x, str) for x in g + e):
            if [x.strip() for x in g] == [x.strip() for x in e]:
                return f"{noun} has extra spaces at the start or end of some {item}s."
        if all(_is_num(x) for x in g + e):
            diffs = {x - y for x, y in zip(g, e) if x != y}
            if diffs == {1} or diffs == {-1}:
                return "Every item that differs is off by one. Check any + 1 or - 1, and where counting starts."
        bad = next(i for i, (x, y) in enumerate(zip(g, e)) if x != y)
        if all(_seq(x) for x in g + e) and len(g[bad]) == len(e[bad]):
            col = next((j for j, (x, y) in enumerate(zip(g[bad], e[bad])) if x != y), None)
            if col is not None:
                return f"{noun} has the right shape; the first difference is in row {bad}, column {col} (counting from 0)."
        return f"{noun} has the right length; the first difference is at index {bad} (counting from 0)."
    if len(g) == len(e) - 1:
        if g == e[:-1]:
            return (f"{noun} is missing the last {item}. The loop probably stops one step early: "
                    "range(a, b) stops before b.")
        if g == e[1:]:
            return f"{noun} is missing the first {item}. The loop probably starts one step late."
        return f"{noun} has one {item} too few."
    if len(g) == len(e) + 1:
        if g[:-1] == e:
            return f"{noun} has one extra {item} at the end. The loop probably runs one step too far."
        if g[1:] == e:
            return f"{noun} has one extra {item} at the start."
        return f"{noun} has one {item} too many."
    if len(g) > len(e) and _sortable(list(dict.fromkeys(map(repr, g)))) == _sortable(list(map(repr, e))):
        return f"{noun} has repeats. Skip {item}s you have already added."
    return f"{noun} has {len(g)} {item}{'s' if len(g) != 1 else ''}, but {len(e)} are expected."

"""
verify:dsa (Python side). Reads a JSON list of jobs written by scripts/verify-dsa.mjs and runs each
solution through the same judge the browser uses (src/python/dsa_judge.py).

Each job: {"id", "step", "title", "spec", "solutions": [{"label", "code", "expect"}]}
  expect "pass": every test passes (and nothing is too slow)
  expect "fail": at least one small test fails or errors (starters, wrong answers); big tests are skipped
  expect "tle":  every small test passes, and a big test is too slow (complexity is really enforced)

Time limits follow the machine's measured speed, which jumps around on laptops and shared CI runners.
A result that's only wrong about time is measured again (speed included) before it counts as a failure.
"""
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "src", "python"))
sys.setrecursionlimit(1000)

import dsa_judge  # noqa: E402

TRIES = 3  # for results that are only wrong about time

GREEN, RED, DIM, RESET = "\033[32m", "\033[31m", "\033[2m", "\033[0m"


def verdict(job, sol, res):
    if res["status"] != "ok":
        err = res["error"]
        return False, f"{sol['label']}: the code itself failed: {err['type']}: {err['message']} (line {err.get('line')})"
    rep = res["judge"]
    if rep.get("missing"):
        return False, f"{sol['label']}: {rep['missing']}"
    rows = rep["rows"]
    broken = [r for r in rows if r["status"] == "broken"]
    if broken:
        return False, f"{sol['label']}: test {broken[0]['i']} is broken: {broken[0].get('message')}"
    small = [r for r in rows if not r["large"]]
    large = [r for r in rows if r["large"]]
    bad_small = [r for r in small if r["status"] != "pass"]
    exp = sol["expect"]
    if exp == "pass":
        bad = [r for r in rows if r["status"] != "pass"]
        if bad:
            r = bad[0]
            detail = r.get("message") or r.get("hint") or (r.get("error") or {}).get("message") or ""
            extra = f" ({r['ms']:.0f} ms, limit {rep['limitMs']} ms)" if r["status"] == "tle" else ""
            return False, f"{sol['label']}: test {r['i']} ({r['note']}) {r['status']}{extra} {detail}".rstrip()
        slowest = max((r.get("ms", 0) for r in large), default=None)
        note = f"slowest big test {slowest:.0f} ms / {rep['limitMs']} ms" if slowest is not None else ""
        return True, f"{sol['label']}: passes {len(rows)}/{len(rows)} {note}".rstrip()
    if exp == "fail":
        if not bad_small:
            return False, f"{sol['label']}: should fail but passed every small test"
        return True, f"{sol['label']}: fails as expected ({len(bad_small)} small test(s))"
    if exp == "tle":
        if bad_small:
            r = bad_small[0]
            return False, f"{sol['label']}: should only be slow, but small test {r['i']} ({r['note']}) {r['status']}"
        if not any(r["status"] == "tle" for r in large):
            return False, f"{sol['label']}: should be too slow for the big tests, but passed them (complexity is not enforced)"
        slow = next(r for r in large if r["status"] == "tle")
        return True, f"{sol['label']}: too slow for big inputs, as expected ({slow['ms']:.0f} ms, limit {rep['limitMs']} ms)"
    return False, f"unknown expectation {exp}"


def only_time(sol, res):
    """Is this failure about speed alone (never a wrong answer or an error)?"""
    if res["status"] != "ok" or res["judge"].get("missing"):
        return False
    rows = res["judge"]["rows"]
    if sol["expect"] == "tle":
        return all(r["status"] == "pass" for r in rows)
    late = ("tle", "skipped")
    # A test stopped by the watchdog has no answer to check; one that finished late must be right.
    return sol["expect"] == "pass" and all(r["status"] == "pass" or (r["status"] in late and (r.get("correct") is not False or r.get("message"))) for r in rows)


def check(job, sol, spec):
    for attempt in range(1, TRIES + 1):
        res = dsa_judge.judge_code(sol["code"], spec)
        ok, msg = verdict(job, sol, res)
        if ok or attempt == TRIES or not only_time(sol, res):
            return ok, msg if attempt == 1 else f"{msg} [try {attempt}]"
        dsa_judge._speed = None  # the machine may have sped up or slowed down: measure it again


def check_outputs(outputs):
    """Code snippets whose printed output must equal a given answer (the quick test)."""
    import contextlib
    import io

    bad = []
    for o in outputs:
        buf = io.StringIO()
        try:
            with contextlib.redirect_stdout(buf):
                exec(compile(o["code"], "<snippet>", "exec"), {"__name__": "__main__"})
            got = buf.getvalue().rstrip()
        except Exception as e:  # noqa: BLE001
            got = f"{type(e).__name__}: {e}"
        if got != o["expected"]:
            bad.append(f"{o['label']}: prints {got!r}, but the marked answer is {o['expected']!r}")
    return bad


def main():
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    jobs, outputs = data["jobs"], data.get("outputs", [])
    out_bad = check_outputs(outputs)
    if outputs:
        if out_bad:
            print(f"{RED}✗ quick test answers{RESET}")
            for m in out_bad:
                print(f"    {RED}✗ {m}{RESET}")
        else:
            print(f"{GREEN}✓{RESET} quick test  {DIM}{len(outputs)} answers match real output{RESET}")
    factor = dsa_judge.speed_factor()
    where = "Pyodide" if sys.platform == "emscripten" else "Python"
    print(f"{DIM}{where} {sys.version.split()[0]} · speed factor {factor:.2f} (time limits × {factor:.2f}){RESET}")
    failures = []
    by_step = {}
    t_all = time.perf_counter()
    for job in jobs:
        lines = []
        ok_all = True
        for sol in job["solutions"]:
            spec = job["spec"]
            if sol["expect"] == "fail":  # a wrong answer only has to fail a small test: skip the slow big ones
                spec = {**spec, "tests": [t for t in spec["tests"] if not t.get("large")]}
            ok, msg = check(job, sol, spec)
            ok_all &= ok
            lines.append((ok, msg))
        key = job.get("step", "samples")
        st = by_step.setdefault(key, [0, 0])
        st[1] += 1
        if ok_all:
            st[0] += 1
            print(f"{GREEN}✓{RESET} {job['title']}  {DIM}" + " · ".join(m for _, m in lines) + RESET)
        else:
            print(f"{RED}✗ {job['title']}{RESET}")
            for ok, m in lines:
                print(f"    {'✓' if ok else RED + '✗'} {m}{RESET}")
            failures.append(job["title"])
            if os.environ.get("GITHUB_ACTIONS"):  # shown on the run's page, without opening the log
                print(f"::error title={job['title']}::" + " · ".join(m for ok, m in lines if not ok).replace("\n", " "))
        sys.stdout.flush()
    print()
    for key, (good, total) in by_step.items():
        label = f"Step {key}" if isinstance(key, int) else key
        print(f"  {label}: {good}/{total} verified")
    print(f"{DIM}took {time.perf_counter() - t_all:.1f} s{RESET}")
    if out_bad:
        failures.append("quick test")
    if failures:
        print(f"\n{RED}✗ {len(failures)} item(s) failed: {', '.join(failures)}{RESET}")
        sys.exit(1)
    print(f"\n{GREEN}✓ All good.{RESET}")


if __name__ == "__main__":
    main()

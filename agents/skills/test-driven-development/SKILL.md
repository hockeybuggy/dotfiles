---
name: test-driven-development
description: "Enforce RED-GREEN-REFACTOR TDD: write a failing test before implementation code when adding features or fixing bugs."
---

# Test-Driven Development

**Announce:** "I'm using the test-driven-development skill. I'll write a failing test before any implementation."

## The Cycle

```
RED → write failing test → verify it fails for the RIGHT reason
GREEN → write minimal code to pass → verify it passes
REFACTOR → clean up → keep all tests green
REPEAT
```

## RED Phase

Write ONE minimal test that captures the desired behavior. The test must:
- Test a single behavior
- Have a descriptive name (no "and" — if you need "and", split it)
- Fail because the code doesn't exist yet, not because of a syntax error

```python
# Example
def test_retries_failed_operation_three_times():
    attempts = []
    def flaky():
        attempts.append(1)
        if len(attempts) < 3:
            raise RuntimeError("not yet")
        return "ok"
    assert retry(flaky) == "ok"
    assert len(attempts) == 3
```

Run it and check it fails for the expected reason. Don't stop to ask the user to confirm.

## GREEN Phase

Write the **minimal** code that makes the test pass. No extras. No "while I'm here" improvements. Run the test, check it passes, and move on.

## REFACTOR Phase

Clean up duplication, naming, structure — without adding behavior. Re-run the scoped tests after each change. If anything goes red, revert immediately.

## Scope of Test Runs

Every run in the cycle is the **narrowest** one that answers the question — usually the single test, at most its file:

```
pytest path/to/test_file.py::test_name    # RED and GREEN
pytest path/to/test_file.py               # REFACTOR, if the file is small
```

If the project has a test wrapper (`./scripts/test.sh`, `make test`, `bin/rspec`), use it with the same path/test argument rather than running it bare.

Run the **full suite** only when the user explicitly asks for it, not before a commit or PR. Full runs are slow, often a Docker stack. If you think a change needs one (migrations, shared interfaces, signs of unrelated breakage), ask first. If nobody is there to answer, skip it and say so in your summary.

## Rules

- **Test fails for wrong reason?** Fix the test, not by adding code — go back to RED.
- **Bug found?** Write a failing test that reproduces it first. Never fix bugs without a test.
- **Code written before a test?** Delete it. Start over. The sunk cost is already gone.
- **"I'll write tests after"?** No. Tests-after prove nothing — you already know it works.

## Checklist Before Moving to Next Task

- [ ] Test was written and confirmed failing before implementation
- [ ] Implementation is minimal (nothing beyond what the test requires)  
- [ ] Scoped tests for the changed code are passing
- [ ] Code committed

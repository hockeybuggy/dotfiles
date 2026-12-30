---
name: receiving-code-review
description: "Process and implement PR code review feedback systematically without replying to review comments."
---

# Receiving Code Review

**Announce:** "I'm using the receiving-code-review skill."

## Mindset

Code review is collaborative, not adversarial. The reviewer wants the code to be good. Even if a comment feels wrong, engage with the underlying concern before disagreeing.

## Step 1: Read Everything Before Responding

Read all comments before making any changes. You need the full picture to understand if comments are related, if there's a theme, or if early changes affect later ones.

## Step 2: Categorize Each Comment

| Category | Meaning | Action |
|---|---|---|
| **Must fix** | Correctness, security, data loss | Fix it, no debate |
| **Should fix** | Maintainability, convention, clarity | Fix it unless you have a strong reason |
| **Suggestion** | Style, preference, "consider..." | Discuss, then decide |
| **Question** | Reviewer wants to understand | Draft an answer in your summary to the user |
| **Praise** | 👍, "nice" | Acknowledge, move on |

## Step 3: Work Through Fixes Systematically

For each must-fix and should-fix:

1. Understand **why** the reviewer flagged it before writing the fix
2. Make the change
3. Run tests — don't assume a "small change" is safe
4. Commit changes (one logical commit per distinct concern, or squash at the end)

## Step 4: Don't Reply on GitHub — Summarize for the User

Do **not** reply to PR review comments on GitHub. When addressing feedback, make the code changes and push them — let the diff speak. The user writes any PR replies themselves.

In chat, give the user a short summary of what you changed and any comments you left as-is (with the reason), so they can decide how to reply.

## Checklist

- [ ] All comments read before making changes
- [ ] Every must-fix and should-fix addressed
- [ ] Tests still passing after changes
- [ ] Changes pushed (without posting PR comment replies)
- [ ] Summary of changes and open questions shared with the user

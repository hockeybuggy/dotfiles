---
name: commit
description: "Read this skill before making git commits"
---

Create a git commit for the current changes. Use the user's commit
style guide by default, and respect explicit repository-specific commit
guidance where present.

## Determining the format

Run `git log -n 30 --pretty=format:%s` and look at recent subjects to
identify repository-specific conventions. Do not replace the user's
style guide with an inferred style based only on commit history.

Project `CLAUDE.md` or user instructions take precedence over what you
infer from history. If they specify a style, follow it.

## Subject

- Imperative mood, capitalize the first word, no trailing period, no conventional commits prefixes.
- Good verbs: Fix, Add, Change, Improve, Remove.
- Keep it short. Match the repo's typical length; if unclear, aim for
  ~50 characters and never go past 72.
- Wrap commands, file names, variables, and aliases in backticks (e.g. ``Fix the quoting of the `clip` command``).

## Body

Include a body when the subject doesn't say it all — typically for
non-trivial changes. Bodies should have at least two paragraphs: a
problem paragraph describing the prior state, then one or more solution
paragraphs explaining how this change addresses it (and any side
effects). Complex changes often need multiple solution paragraphs.

Skip the body for trivial changes where the subject says it all (typo
fixes, renames, simple config tweaks).

When you do write a body:

- Keep it high-level and summary-focused, not an exhaustive changelog of
  every edit — explain intent.
- Wrap lines at ~72 characters and separate paragraphs with a blank line.
- Bullet points are fine when they genuinely fit.
- Use backticks around file names, variables, commands, and code references.
- Optionally add a final paragraph on alternatives considered when the
  chosen approach isn't obvious.
- Reference GitHub PRs and issues by full URL (`https://github.com/...`);
  most commit messages are read in a terminal where `#123` does not autolink.

## Other notes

- Do NOT include breaking-change markers or footers.
- Do NOT add sign-offs (no `Signed-off-by`).
- Only commit; do NOT push.
- If it is unclear whether a file should be included, ask the user
  which files to commit.
- Treat any caller-provided arguments as additional commit guidance:
  - Freeform instructions should influence scope, summary, and body.
  - File paths or globs should limit which files to commit. If files
    are specified, only stage/commit those unless the user explicitly
    asks otherwise.
  - If arguments combine files and instructions, honor both.

## Steps

1. Infer from the prompt if the user provided specific file paths/globs
   and/or additional instructions.
2. Check the current branch. If on `main` or `master`, ask the user to
   confirm they really want to commit there. If they don't, ask for the
   branch name they'd like to use and switch (or create) that branch
   before continuing.
3. Review `git status` and `git diff` to understand the current changes
   (limit to argument-specified files if provided).
4. Run `git log -n 30 --pretty=format:%s` to determine the repo's
   commit style and commonly used scopes.
5. If there are ambiguous extra files, ask the user for clarification
   before committing.
6. Stage only the intended files (all changes if no files specified).
7. Choose a suitable commit message using the repository's style guide
   and create the commit without waiting for approval. Ask for review
   only when the scope or message is genuinely ambiguous, or when the
   user explicitly requests it.
8. Run `git commit -m "<subject>"` (and `-m "<body>"` if needed).

## Output Formatting

Render markdown normally in chat, including tables, plans, and
research. Only wrap output in a code fence as raw markdown when I ask
for something to copy and paste.

## Code Comments

Do NOT add explanatory or narrative comments to code. Only add a comment
when the logic is genuinely non-obvious, cannot be clarified by naming,
and the comment explains *why* rather than *what*. Never add
section-header comments, JSDoc for self-evident parameters, or comments
restating the next line.

Keep diffs minimal — no drive-by refactors or reformatting. Similarly,
do not add extra tests beyond what is needed to cover the change — no
redundant or trivial assertions.

## Local Files
- Do not create Claude artifacts unless explicitly requested. Write documents, reports, plans, and other deliverables to a local file instead, then provide its path.
- Whenever you save a screenshot or other file for me to look at, give the full absolute path of every file in your reply (e.g. `/Users/me/project/shots/1-login.png`), not a relative directory heading with bare filenames under it. Expand `$TMPDIR`, `~`, and paths relative to your working directory — I can't see your cwd. Never make me ask where it went.
- When adding screenshots to a pull request, upload them with `gh pr edit --attach` rather than leaving local file paths in the PR description. Follow the [shots skill](skills/shots/SKILL.md) for the workflow.
- End the line with the path: never follow a file path with punctuation or more words. Ghostty treats a trailing `.` as part of the path, and also any following word that ends in `.` or `/`, so a click opens a file that doesn't exist. Put the path last on its line, on its own line, as a list item, or after a label (`Plan: /Users/me/plan.html`). Backticks don't help because the TUI hides them.

## Links
- Prefer providing direct links to referenced resources when available, including files, documentation, commits, issues, pull requests, and web pages.
- For local resources, provide an openable file path or link. Keep links alongside a brief description so the user does not need to search for the referenced resource.
- Never refer to a GitHub PR, issue, commit, or repo by shorthand alone (`repo#123`, `#123`, a bare SHA). Always give the full `https://github.com/...` URL, optionally with the shorthand as the link text: `[repo#123](https://github.com/owner/repo/pull/123)`. The exception is text that GitHub itself renders (see the `github` skill).

## Git & Pull Requests

- Commits: read the `commit` skill first.
- PR bodies and reviewing someone else's PR: read the `github` skill first; draft review comments for approval before posting.
- Addressing PR review feedback: read the `receiving-code-review` skill; make the code changes and push — don't reply to review comments.

## General

Be concise. Don't over-explain or add ceremony. Focus on getting
things done over getting things perfect.

If `hc get "$HC_TERMINAL_ID"` shows a `session_id` label, Drover launched you: read the `drover` skill.

## Verification & Testing
- Do NOT run the full test suite or docker test stack before committing unless explicitly asked. Run the targeted tests for files you changed, then commit/push. If you believe a broader run is needed, ask first.

## Shell commands

Always use `python3`, never the bare `python` command — it isn't
guaranteed to exist or point at Python 3.

## Chrome DevTools MCP

Open tabs with `new_page` using `background: true`, and don't pass
`bringToFront: true` to `select_page` unless a page needs focus to work
(e.g. keyboard input in an editor). Otherwise Chrome steals my focus.

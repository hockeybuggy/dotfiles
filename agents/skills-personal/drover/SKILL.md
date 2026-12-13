---
name: drover
description: "Work as an agent launched from Drover, the user's browser hub for coding agents on marl and dolomite. Read it when your hc terminal has `project` and `session_id` labels, or when the user mentions Drover, a Drover session, or marl."
---

# Working under Drover

Drover runs coding agents as `hc` terminals and groups them into sessions within projects. The user follows along there, often from a phone, not in your terminal.

## Where you are

Run `hc get "$HC_TERMINAL_ID"` and read its labels:

- `project` and `session_id`: the Drover project and session you belong to.
- `drover_parent`: the agent that started you. It reads your final reply.

Your address is `<machine>/$HC_TERMINAL_ID`.

- **marl** is a Linux server that is always on. Sandboxed sessions run there with a managed clone on their own branch. If `/run/marl-box/drover-session` exists, you are sandboxed: read the `drover-session` skill. Its rules win over this one.
- **dolomite** is the user's Mac. It sleeps, so don't start work that must run unattended for hours. A project's main checkout there often holds the user's uncommitted work. If your cwd is that checkout, ask before switching branches, stashing, or resetting.

## Finishing

The user and any parent agent read your last reply, not your scrollback. End each task with a short summary:

- what changed, with the PR URL or absolute file paths
- what you verified, and how
- anything that needs the user's decision

Then stop. Drover marks a waiting agent as "your turn", which is how the user learns you're done. If you're stuck on a question, ask it plainly and stop. Don't guess at length.

## Delegating

- Sandboxed: use `drover-broker spawn` as the `drover-session` skill describes.
- Unsandboxed: don't start new agents or sessions unless the user asks. If work would split well, say so in your summary. Write briefs for other agents with the `writing-handoffs` skill.

Don't touch other agents' terminals, clones, or worktrees unless the user asks.

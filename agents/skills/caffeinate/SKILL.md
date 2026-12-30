---
name: caffeinate
disable-model-invocation: true
description: "Keep the computer awake for a set duration or while a command runs, using `caffeinate` on macOS. Use when the user wants to prevent sleep during a long-running task, download, or presentation."
---

# caffeinate

Run it in the background so you can keep working, and tell the user the PID:

```bash
caffeinate -dimsu -t 3600 &          # for a fixed time, in seconds
caffeinate -dimsu -w <pid> &         # until a running process exits
caffeinate -dimsu ./long-build.sh    # while a command runs
```

Stop it early with `kill <pid>`.

On Linux, use `systemd-inhibit --what=idle:sleep --why="Keep awake" <command>`,
with `sleep 3600` as the command for a fixed time.

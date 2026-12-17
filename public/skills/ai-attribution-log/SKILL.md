---
name: ai-attribution-log
description: Update AI_SESSION_LOG.md and AI_USE_DISCLOSURE.md from the actual model attribution recorded in the coding harness's session store — never from memory. Use when the user says "log this session", "update the session log", "update the AI disclosure", or asks which models were used in a session. Harness-agnostic (OpenCode, Claude Code, Codex, Gemini CLI, Cursor): the agent discovers the store, queries it with read-only tools, and writes its own small extraction script (stdlib only) when the harness's format demands it.
---

# AI attribution log updater

Maintains a project's AI session log and disclosure from the **actual** model
attribution recorded by the coding harness that ran the session — never from
conversation memory or assumption. Models switch mid-session; only the store
knows what really ran.

This skill ships **no bundled scripts**. You locate the session store
yourself, inspect its schema at runtime, and query it with whatever read-only
tools are already present (`sqlite3`, `jq`, `grep`, `head`). When inline
commands are not enough — nested JSON, multi-file transcripts, cross-session
aggregation — **write your own small extraction script** for the harness at
hand (see Step 3); it is disposable, stdlib-only, and never a dependency of
this skill. Store paths and schemas drift between harness versions — treat
every reference below as a starting point to **verify at runtime**, never as
fact.

## Step 1 — Identify the harness and session

- Look for harness markers in the project: `opencode.json`, `.claude/`,
  `.codex/`, `.gemini/`, `.cursor/`, or mentions in `README`/`AGENTS`.
- Check the environment for a session identifier:
  `env | grep -iE 'session|opencode|claude|codex|gemini'`.
- Session-id shape is a strong hint: `ses_…` → OpenCode.
- If ambiguous, **ask the user** which harness ran the work and whether they
  mean the root session or a specific subagent. Never guess.

## Step 2 — Locate the session store

Known locations (verify — they move between versions):

| Harness     | Store                                              | Format                                   |
| ----------- | -------------------------------------------------- | ---------------------------------------- |
| OpenCode    | `~/.local/share/opencode/opencode.db`              | SQLite (`session_v2`, `session_message`) |
| Claude Code | `~/.claude/projects/<munged-project-path>/*.jsonl` | JSONL transcript                         |
| Codex CLI   | `~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl`     | JSONL transcript                         |
| Gemini CLI  | `~/.gemini/tmp/<project-hash>/`                    | JSON/log files                           |
| Cursor      | app-state SQLite/JSON under the OS config dir      | SQLite/JSON                              |

If none match, search **targeted** locations rather than all of `$HOME`:

```bash
ls -la ~/.local/share ~/.claude ~/.codex ~/.gemini 2>/dev/null
```

**Read-only access only.** Never modify, migrate, or "clean up" the store.

## Step 3 — Inspect the schema before querying

Never query blind. Establish the real shape first:

```bash
# SQLite
sqlite3 "$DB" '.tables'
sqlite3 "$DB" '.schema session_message'
sqlite3 "$DB" 'SELECT * FROM session_message LIMIT 3;'

# JSONL
head -n 3 "$FILE" | jq -c 'keys'
head -n 3 "$FILE" | jq -c '.' | head -c 2000
```

If `jq` or `sqlite3` is missing, fall back to `grep`/`head`/`sed`, and if that
is still insufficient, say so and use the Rules fallback (mark the entry
**unverified**) rather than installing anything.

### When inline commands are not enough — write your own helper

Extraction demands vary by harness (SQLite joins, nested JSON, multi-file
JSONL transcripts, cross-session aggregation), so **create a small custom
script for the harness at hand** instead of fighting one-liners:

- Use only what is already installed: Python 3 standard library (`sqlite3`,
  `json`, `glob`, `datetime`), `jq`, or shell. No package installs.
- Keep it **read-only** — open databases in read-only mode; never write to,
  migrate, or clean up the store.
- Write it against the schema you inspected above; name it for the job
  (e.g. `extract-session-models.py`) and keep it in a temp directory, not the
  project tree, unless the user asks to keep it as a project tool.
- Test it on one known session before trusting its output as log evidence.

## Step 4 — Extract model attribution

Produce, for the root session **and every descendant subagent session**:

1. The session tree: id, agent/title, time span.
2. Per-session, per-model **assistant**-message counts with first/last
   timestamps.
3. Each model's role: main-session, subagent, or a brief continuation slice.
4. An hourly timeline when the session spans model switches.

Use whatever the harness's store makes easiest — inline queries or a one-off
helper script (Step 3). The format of the store decides, not habit.

Ask the user to confirm the target session if auto-detection is ambiguous.

### Worked example — OpenCode (SQLite)

```sql
-- Session tree (root + nested subagents)
WITH RECURSIVE tree(id) AS (
  SELECT 'ses_REPLACE_WITH_ROOT_ID'
  UNION
  SELECT s.id FROM session_v2 s JOIN tree t ON s.parent_id = t.id
)
SELECT s.id, s.agent, s.title,
       strftime('%Y-%m-%d %H:%M', s.time_created/1000, 'unixepoch', 'localtime') AS created,
       strftime('%Y-%m-%d %H:%M', s.time_updated/1000, 'unixepoch', 'localtime') AS updated
FROM session_v2 s JOIN tree t ON s.id = t.id
ORDER BY s.time_created;

-- Per-session, per-model assistant-message stats
SELECT m.session_id,
       json_extract(m.data, '$.model.providerID') AS provider,
       json_extract(m.data, '$.model.id')          AS model,
       COUNT(*)                                     AS messages,
       MIN(m.time_created)                          AS first_msg,
       MAX(m.time_created)                          AS last_msg
FROM session_message m
WHERE m.session_id IN ( /* ids from the tree query */ )
  AND m.data LIKE '%"model":{%'
GROUP BY m.session_id, provider, model
ORDER BY first_msg;
```

Timestamps are epoch milliseconds. Run with:

```bash
sqlite3 -header -column ~/.local/share/opencode/opencode.db '…SQL above…'
```

### Worked example — JSONL transcripts (Claude Code-style)

```bash
FILE=~/.claude/projects/<dir>/<session>.jsonl
# Discover the real field names first (Step 3), then adapt:
jq -r 'select(.type=="assistant")
  | [.timestamp, .message.model,
     (if .isSidechain then "subagent" else "main" end)] | @tsv' "$FILE"
```

Field names (`message.model`, `isSidechain`, timestamp format) and subagent
markers vary by version — derive them from Step 3 output, never assume them.

## Step 5 — Read the project's log and disclosure

Read `AI_SESSION_LOG.md` and `AI_USE_DISCLOSURE.md` (repo root, or wherever
the project documents them — check `README`/`AGENTS`). Check whether this
session already has an entry; if so, **amend** it instead of appending a
duplicate. If either file does not exist, ask before creating it.

## Step 6 — Append (or amend) the session-log entry

One `## YYYY-MM-DD` section, following the format of existing entries:

- **Harness:** OpenCode / Claude Code / Codex / …
- **Models:** per-session roles from Step 4 output, e.g. "LongCat —
  main-session model on date X", "MiMo — subagent model (implementation
  run)", "GLM — brief continuation slice (start–end)". State each model's
  role precisely; message counts and time spans are the evidence.
- **Session:** what was done, one paragraph.
- **Key decisions, Commits, Verification, Artifacts, Gaps:** as known for the
  session; use `git log --oneline` for commit hashes where needed.

## Step 7 — Update the disclosure only when needed

Update `AI_USE_DISCLOSURE.md` only if this session introduced models, tools or
artifacts not yet covered. Keep its character: short, factual, in scope of what
the project ships. Add nothing speculative; note human-review status honestly.

## Step 8 — Commit

Commit both files with a conventional message, e.g.
`docs: log <what> session; extend AI disclosure`. **Never push unless the
user asks.**

## Rules

- **Attribution comes from the store, not from conversation recall** — models
  switch mid-session and memory is unreliable. Quote the query output as
  evidence.
- **If the store cannot be found or queried** (missing tool, schema change,
  path drift), say so plainly, fall back to the user's own account of what
  ran, and mark the entry as **unverified** in the log.
- **One entry per session.** Sessions spanning midnight get a date range
  (`2026-10-12/13`).
- **Read-only everywhere:** the store, the harness, the network. Custom
  helper scripts are stdlib-only and disposable — no package installs, and
  never committed to the project without the user's ask.
- **Ask, don't guess:** harness identity, target session, and creating new
  log files are all confirmation points.

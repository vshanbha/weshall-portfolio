---
name: ai-attribution-log
description: Keeps a project's AI session log and disclosure up to date from the model attribution the harness actually recorded, never from memory.
version: 1.0.0
licence: MIT
publishedAt: 2026-12-17
rawUrl: /skills/ai-attribution-log/SKILL.md
locale: en
---

Reads the coding harness's own session store, works out which model ran each
message and subagent, and writes `AI_SESSION_LOG.md` and
`AI_USE_DISCLOSURE.md` from that record. Harness-agnostic — OpenCode, Claude
Code, Codex, Gemini CLI, Cursor — and it ships no bundled scripts: the
extraction script is written for the harness at run time.

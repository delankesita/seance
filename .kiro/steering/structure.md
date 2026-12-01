# Steering — Project structure & conventions

## Stack

- Runtime: Node.js 18+, no framework for the server (plain `node:http`).
- Front end: single static page (`public/index.html`), no build step.
- Language: JavaScript (ES modules, `"type": "module"`).
- All user-facing text, docs and dossiers are in **English**.

## Layout

```
.kiro/specs/seance-archaeology/   requirements, design, tasks
.kiro/steering/                   this file + ghost-dossier-format.md
.kiro/hooks/hooks.json            agent hooks
public/index.html                the only page
src/server.mjs                   static server + API
src/archaeology.mjs              git history parsing + detection rules
src/dossier.mjs                  dossier assembly + schema enforcement
scripts/check-dossier.mjs        dossier validator (used by the hook)
data/ghosts/                     per-run dossier JSON (gitignored, never committed)
```

## Rules

1. **Rules before LLM.** Detection (stale / abandoned / orphan) is deterministic git
   logic. The agent writes prose (`deathCause`) and the verdict — never the facts.
2. **Evidence or it didn't happen.** Every dossier field that states a fact must
   cite a commit hash, file and line. No citation → confidence `low`.
3. **English everywhere.** Code comments, UI copy, dossiers, commit messages.
4. **No other harness.** This repo is built with the Kiro agent only. Do not use
   Claude Code or any other agent harness to write code here (Kiroween rule).
5. **`.kiro/` is tracked.** Never add `.kiro/` to `.gitignore`. The hooks, specs and
   steering are part of the submission.
6. **Small, verifiable commits.** One task per commit, message in English, e.g.
   `archaeology: detect stale functions (12-month rule)`.

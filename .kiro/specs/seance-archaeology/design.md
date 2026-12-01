# Design — Séance git archaeology

## Overview

Séance is a small Node.js web app: a static séance-room front end, a thin server that
clones public repos and runs git archaeology, and an agent-written dossier layer.
No database — a séance is computed on demand and its dossiers are plain JSON files
under `data/ghosts/` (gitignored) so a run can be re-opened and validated.

## Architecture

```
Browser (public/index.html)
   │  POST /api/seance { repoUrl }
   ▼
src/server.mjs ──► git clone --depth 200 (temp dir, public repos only)
   │  runs git log / git branch -a / grep for TODO|FIXME
   ▼
src/archaeology.mjs ──► candidate ghosts (stale fns, dead branches, old TODOs, orphans)
   │  agent writes one dossier JSON per ghost (format: steering/ghost-dossier-format.md)
   ▼
data/ghosts/*.json ──► GET /api/seance/:id returns dossiers
```

## Components

| Component | Responsibility |
|---|---|
| `public/index.html` | Séance-room UI: summon form, summoning state, ghost cards, verdict tally |
| `src/server.mjs` | Static hosting + `/api/seance` endpoints, input validation, clone sandboxing |
| `src/archaeology.mjs` | Git history parsing, staleness rules, orphan detection |
| `src/dossier.mjs` | Dossier assembly from evidence + agent summary; enforces the dossier schema |
| `scripts/check-dossier.mjs` | Validates every `data/ghosts/*.json` against the dossier schema |

## Data model — Ghost dossier

See `.kiro/steering/ghost-dossier-format.md` for the authoritative schema. Summary:

```jsonc
{
  "id": "ghost-001",
  "name": "renderLegacyChart",
  "type": "stale-function" /* | abandoned-branch | stale-todo | orphan-file */,
  "lastTouched": "2023-04-11",
  "lastCommit": "a1b2c3d",
  "lastAuthor": "delankesita",
  "deathCause": "Replaced by renderChartV2 in #48; callers removed in 2023-06.",
  "evidence": ["commit a1b2c3d", "src/charts.js:120"],
  "verdict": "lay-to-rest",
  "confidence": "high"
}
```

## Design decisions

- **Shallow clone, no credentials.** Only public repos are accepted; nothing secret
  ever leaves the user's machine. Clone depth is capped (200 commits) to keep runs fast.
- **Rules before LLM.** Staleness and orphan detection are deterministic git rules;
  the agent only writes the human-readable `deathCause` and the verdict. This keeps
  dossiers checkable and stops the agent inventing causes of death.
- **Spooky UI is the workflow.** The summoning state shows real excavation progress;
  ghost cards are ordered most-haunted-first; the verdict tally is the session goal.
  No decorative-only screens.
- **English everywhere.** UI, dossiers, docs and the demo video are in English,
  per Kiroween submission rules.

## Risks

- Large repos can make cloning slow — mitigated by the 500 MB warning and
  history-only mode (Requirement 1.3).
- `git log` parsing is heuristic for "function last touched" — mitigated by
  reporting the exact commit and line as evidence, and by `low` confidence when
  the signal is weak.

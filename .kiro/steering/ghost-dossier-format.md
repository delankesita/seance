# Steering — Ghost dossier format

Every ghost dossier is one JSON object. The agent must fill **all** fields. When
evidence is thin, set `confidence` to `low` and say so in `deathCause` — never
invent a cause of death.

## Schema

| Field | Type | Notes |
|---|---|---|
| `id` | string | `ghost-001`, sequential per séance |
| `name` | string | Function / branch / file name, as it appears in the repo |
| `type` | enum | `stale-function` \| `abandoned-branch` \| `stale-todo` \| `orphan-file` |
| `lastTouched` | string | `YYYY-MM-DD` of the last commit touching it |
| `lastCommit` | string | Full or short commit hash of that commit |
| `lastAuthor` | string | Author name/email of that commit |
| `deathCause` | string | 1–3 sentences, plain English, what most likely killed it and what replaced it (if anything). If unknown, write "Unknown — no replacing commit found." |
| `evidence` | string[] | Commit hashes and `file:line` references, e.g. `["a1b2c3d", "src/charts.js:120"]` |
| `verdict` | enum | `revive` \| `lay-to-rest` |
| `confidence` | enum | `low` \| `medium` \| `high` |

## Verdict guidance

- `lay-to-rest` — replaced by newer code, no live callers, no open issues mention it.
- `revive` — still referenced by docs/tests, or the replacement was itself abandoned.
- When in doubt between the two, choose `lay-to-rest` with confidence `low` and
  explain the doubt in `deathCause`.

## Example

```json
{
  "id": "ghost-001",
  "name": "renderLegacyChart",
  "type": "stale-function",
  "lastTouched": "2023-04-11",
  "lastCommit": "a1b2c3d4e5f",
  "lastAuthor": "delankesita",
  "deathCause": "Replaced by renderChartV2 in PR #48; its last callers were removed in June 2023. No issue references it since.",
  "evidence": ["a1b2c3d4e5f", "src/charts.js:120"],
  "verdict": "lay-to-rest",
  "confidence": "high"
}
```

## Validation

`npm run check:dossier` validates every `data/ghosts/*.json` against this schema.
The hook in `.kiro/hooks/hooks.json` runs it whenever a dossier file is saved.

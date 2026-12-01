# Séance — Summon Your Codebase's Ghosts

> Kiroween 2026 entry — **Costume Contest** category. Built with [Kiro](https://kiro.dev).
> Status: scaffold (specs + steering + hooks in place, app under construction with the Kiro agent).
> Submission deadline: December 4, 2026, 14:00 PT (December 5, 06:00 CST). No extensions.

## What it is

Every codebase is haunted. Functions nobody has touched in years, branches abandoned
mid-thought, TODOs older than the team that wrote them. **Séance** turns that dead
code into ghosts you can interrogate.

Paste any public GitHub repo URL and the agent excavates:

- **Stale functions** — untouched for 12+ months, still imported or already orphaned
- **Abandoned branches** — merged nowhere, last commit long ago
- **Stale TODOs / FIXMEs** — promises the code made and never kept
- **Orphan files** — referenced by nothing, imported by no one

Each ghost gets a **dossier**: when it died, who last touched it, why it probably died,
and a verdict — **revive it or lay it to rest** — with a confidence score and the
evidence to back it up.

The séance-room UI is not decoration: candles, fog and ghost cards are the workflow.
You summon, you interrogate, you judge.

## Quick start

```bash
npm install
npm start
# open http://localhost:3000
```

Paste a public GitHub repository URL, press **Summon**, and read the dossiers.

## How it works

1. **Clone & read history** — `git log` / `git branch -a` on a shallow clone; no
   credentials needed for public repos.
2. **Detect** — rules from `.kiro/specs/seance-archaeology/requirements.md`
   (staleness thresholds, orphan detection, TODO aging).
3. **Summarize** — the Kiro agent writes one dossier per ghost, in the fixed format
   defined in `.kiro/steering/ghost-dossier-format.md`.
4. **Judge** — every dossier ends with a verdict: `revive` or `lay-to-rest`,
   with confidence `low | medium | high`.

## Project structure

```
.
├── .kiro/
│   ├── specs/seance-archaeology/   # requirements, design, tasks (Kiro spec)
│   ├── steering/                   # product conventions + dossier format
│   └── hooks/hooks.json            # agent hooks (dossier validation)
├── public/index.html               # séance-room UI
├── scripts/check-dossier.mjs       # validates ghost dossier JSON files
├── src/server.mjs                  # minimal static server + API stub
└── package.json
```

**Note:** `.kiro/` is intentionally tracked in git (Kiroween rules require it, and it
must never be added to `.gitignore`).

## Built with Kiro

This project is developed with the Kiro agent (IDE / CLI / Web / Crew). The spec,
steering and hooks in `.kiro/` are the working record of that process — no other
harness is used to build this repo.

## License

MIT — see [LICENSE](LICENSE).

# Tasks — Séance git archaeology

> Work in order. Check a box only when its acceptance criteria are met and the
> change is committed. All work in this repo is done with the Kiro agent.

## Milestone 1 — Skeleton (done in scaffold)

- [x] Create public repo `seance` (2026-12-01, after the 2026-10-30 cutoff)
- [x] README, MIT LICENSE, `.gitignore` (`.kiro/` NOT ignored)
- [x] Kiro spec (requirements / design / tasks), steering docs, hooks starter
- [x] Minimal server + séance-room UI shell

## Milestone 2 — Archaeology engine

- [ ] Implement `src/archaeology.mjs`: shallow clone, `git log` / `git branch -a`
      parsing, TODO/FIXME grep, orphan detection
- [ ] Implement staleness rules from requirements.md § Requirement 2 (12-month
      threshold, tests/docs exemption)
- [ ] Implement `src/dossier.mjs`: assemble dossier JSON per the steering format,
      enforce required fields, default confidence to `low` on thin evidence
- [ ] Implement `scripts/check-dossier.mjs` validation and wire it to the hook
- [ ] Test end to end on this repo itself (dogfood: summon ghosts of `seance`)

## Milestone 3 — Séance-room UI

- [ ] Summon form with URL validation + error states (Requirement 1.2)
- [ ] Summoning progress state showing real excavation steps
- [ ] Ghost cards, most-haunted-first, with full dossier + evidence links
- [ ] Verdict buttons (revive / lay-to-rest) + judged-vs-unjudged tally
- [ ] Mobile layout check (no horizontal overflow at 390px)

## Milestone 4 — Ship

- [ ] Deploy to a public URL that loads without login
- [ ] Record demo video (< 3 minutes, public YouTube, English)
- [ ] Write English Devpost description + Kiro usage statement
- [ ] Submit on Devpost before 2026-12-04 14:00 PT (2026-12-05 06:00 CST)
- [ ] Verify submission: public repo, license visible in About, `/.kiro` at root,
      `/.kiro` NOT in `.gitignore`

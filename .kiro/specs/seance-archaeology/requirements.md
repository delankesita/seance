# Requirements — Séance git archaeology

## Introduction

Séance takes a public GitHub repository URL and produces a set of "ghost dossiers":
dead code, abandoned branches, stale TODOs and orphan files, each with evidence and a
revive-or-bury verdict. The experience is a séance room: the user summons ghosts,
reads their dossiers, and judges them.

## Glossary

- **Ghost**: a code artifact that is dead or dying — stale function, abandoned branch,
  stale TODO/FIXME, orphan file.
- **Dossier**: the structured record for one ghost (see
  `.kiro/steering/ghost-dossier-format.md`).
- **Séance**: one analysis run against one repository URL.
- **Stale**: no meaningful commit touching the artifact in 12+ months.

## Requirements

### Requirement 1 — Repository input

**User Story:** As a user, I want to paste a public GitHub repo URL and start a
séance, so I can see what is dead in a codebase I care about.

#### Acceptance Criteria

1. WHEN the user submits a valid public GitHub repository URL, THE system SHALL
   shallow-clone it and confirm the clone succeeded before analysis starts.
2. WHEN the URL is invalid, private, or unreachable, THE system SHALL show a clear
   error and SHALL NOT start analysis.
3. WHEN the repository is larger than 500 MB, THE system SHALL warn the user and
   offer to continue with history-only analysis (no file checkout).

### Requirement 2 — Ghost detection

**User Story:** As a user, I want the agent to find the real dead weight, so I do
not have to grep history myself.

#### Acceptance Criteria

1. WHEN analysis runs, THE system SHALL detect functions with no commits touching
   them in 12+ months AND no incoming references from live code.
2. WHEN analysis runs, THE system SHALL list branches with no commits in 12+ months
   and no merged pull request.
3. WHEN analysis runs, THE system SHALL collect TODO / FIXME comments older than
   12 months, with the file, line and introducing commit.
4. WHEN analysis runs, THE system SHALL list files imported or referenced by nothing
   in the repository.
5. WHEN a candidate artifact is still referenced by tests or docs, THE system SHALL
   NOT classify it as a ghost.

### Requirement 3 — Ghost dossiers

**User Story:** As a user, I want one readable dossier per ghost, so I can decide
its fate in under a minute.

#### Acceptance Criteria

1. WHEN a ghost is detected, THE system SHALL produce a dossier in the exact format
   defined in `.kiro/steering/ghost-dossier-format.md`.
2. WHEN the evidence is thin, THE system SHALL set confidence to `low` rather than
   inventing a cause of death.
3. WHEN a dossier is produced, THE system SHALL include the last-touch commit hash,
   date and author.
4. WHEN a dossier is produced, THE system SHALL end with exactly one verdict:
   `revive` or `lay-to-rest`.

### Requirement 4 — Séance-room UI

**User Story:** As a user, I want the spooky presentation to be the workflow itself,
so the theme earns its place instead of being a skin.

#### Acceptance Criteria

1. WHEN a séance starts, THE system SHALL show a summoning state (candles lit,
   progress of each excavation step) until dossiers arrive.
2. WHEN dossiers arrive, THE system SHALL present them as ghost cards in the order
   of "most haunted first" (oldest last-touch first).
3. WHEN the user opens a ghost card, THE system SHALL show the full dossier and the
   evidence links (commit, file, line).
4. WHEN the user judges a ghost, THE system SHALL record the verdict (revive /
   lay-to-rest) and show a running tally of judged vs. unjudged ghosts.

### Requirement 5 — Language and deployability

**User Story:** As a hackathon judge, I want everything in English and the app
reachable at a public URL, so I can evaluate it without setup.

#### Acceptance Criteria

1. WHEN the app renders, THE UI text and all submission materials SHALL be in
   English.
2. WHEN the app is deployed, THE public URL SHALL load without login and SHALL
   serve the demo repo end to end.
3. WHEN the app is submitted, THE repository SHALL be public, SHALL contain an
   open-source license visible in About, and SHALL contain `/.kiro` at the root.

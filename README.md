# OMNIA
**The Human Knowledge Intelligence System**

> Preserving knowledge. Connecting minds. Advancing humanity.

OMNIA is a personal and collective knowledge intelligence system: a visible brain and library for preserving, connecting, investigating, and expanding human knowledge.

## Current application (v0.3 foundation)
- Responsive midnight / cobalt / cyan interface with Times New Roman typography.
- Lecture Studio with browser microphone recording, playback, and audio download.
- Original transcript / notes stored separately from generated study material.
- Rule-based study guide organizer, suggested chapter grouping, source-derived flashcards, and review questions.
- Search across saved lessons and transcripts.
- Knowledge Library with source / attribution field and search.
- Topic clusters and clearly labelled shared-topic suggestions (not semantic proof).
- Research Lab for questions and explicitly tentative hypotheses.
- JSON backup and restore with file-size, record-count, record-shape, and field-length validation, plus rollback if local restoration fails.
- Local browser storage and a backend health endpoint at `/api/health`.

## Important limitations
This is a functional prototype and backend foundation, not the complete OMNIA vision.
- Speech-to-text is not integrated. Users must paste or type transcripts.
- Chapter grouping uses simple text-heading heuristics; it does not detect topic changes from audio.
- Study aids are deterministic extraction from the supplied text. They are not AI explanations, fact checks, or verified knowledge.
- Topic links use matching topic labels only.
- No user accounts, cloud database, cloud sync, shared collective memory, or server-side user-data storage is enabled.
- The API health endpoint confirms that the serverless backend is reachable; it does not imply that storage or AI services exist.
- Audio recordings are temporary browser-session media. Download them separately; they are not included in JSON backups.
- Recording classroom audio requires permission and compliance with school rules and applicable law.

## Run locally
Open `index.html` in a modern browser. Microphone recording generally requires HTTPS or localhost and browser permission. The `/api/health` route runs on Vercel's serverless runtime.

## Architecture and next engineering gates
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Before enabling cloud accounts or storing private data server-side, OMNIA needs a real database, authentication, authorization rules, encryption, migrations, backups, and security tests. Speech transcription also needs a provider selected for privacy, language support, accuracy, and cost. Never expose provider keys in browser code.

## Product principles
1. Personal knowledge is private by default.
2. Preserve original source material separately from generated explanations.
3. Mark uncertainty; never fabricate source statements.
4. Keep provenance, attribution, disagreement, corrections, and version history.
5. Distinguish observations, hypotheses, supported claims, independently verified claims, and unresolved questions.
6. Sharing is voluntary and permission-based.


## Automated checks

GitHub Actions validates the serverless health endpoint, parses the embedded browser application JavaScript, and verifies key product entry points. These static checks do not substitute for real-device browser testing or end-to-end workflow tests.

# OMNIA
**The Human Knowledge Intelligence System**

> Preserving knowledge. Connecting minds. Advancing humanity.

OMNIA is a personal and collective knowledge intelligence system: a visible brain and library for preserving, connecting, investigating, and expanding human knowledge.

## Current starter application
This repository begins with a browser-based prototype in `index.html`.

### Included
- Overview of lessons, library entries, and research questions.
- Lecture Studio with microphone capture, audio playback, transcript input, basic study-guide organization, and lesson saving.
- Knowledge Library for manually preserving ideas and notes.
- Knowledge Brain visual placeholder and topic listing.
- Research Lab for saving open questions.
- Times New Roman typography and a midnight/cobalt/cyan visual identity.
- Browser localStorage persistence.\n- JSON export and restore for lessons, library entries, and research questions.\n- Original lesson transcript / notes displayed separately from the generated draft.\n- Recorded audio can be downloaded before leaving the session.

## Important limitations
This is an early prototype, not the complete OMNIA vision.
- Speech-to-text is not integrated. Users must paste or type transcripts.
- Study-guide generation is deterministic text organization, not an AI model and not fact verification.
- Automatic topic detection, chapter segmentation, live notes, quizzes, flashcards, lesson chat, mastery tracking, and semantic knowledge graph are not implemented.
- Data stays in the current browser profile unless the user exports a backup. There are no accounts, cloud sync, shared knowledge spaces, or server-side database.\n- Audio recordings are temporary browser-session media; download them separately. They are not included in JSON backups.
- Recording classroom audio requires permission and compliance with school rules and applicable law.

## Run locally
Open `index.html` in a modern browser. Microphone recording generally requires HTTPS or localhost and browser permission.

## Product principles
1. Personal knowledge is private by default.
2. Preserve original source material separately from generated explanations.
3. Mark uncertainty; never fabricate source statements.
4. Keep provenance, attribution, disagreement, corrections, and version history.
5. Distinguish observations, hypotheses, supported claims, independently verified claims, and unresolved questions.
6. Sharing is voluntary and permission-based.

## Roadmap
1. Reliable lecture transcription and timestamped source transcript.
2. Topic-change detection and chapter segmentation.
3. AI-assisted study guides with strict source-grounding and uncertainty flags.
4. Quizzes, flashcards, lesson chat, and learning-gap tracking.
5. Structured knowledge graph with evidence-backed relationships.
6. Secure accounts, encrypted storage, sync, and consent-based collective knowledge.
7. Research workflows with provenance, peer challenge, and independent verification.

OMNIA's ambition is broad; implementation must remain incremental, testable, and honest about evidence.

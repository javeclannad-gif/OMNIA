# OMNIA — Architecture Notes

## Product layers
- **Personal Memory:** private user-owned knowledge, private by default.
- **Collective Memory:** voluntarily contributed knowledge with explicit permissions and attribution.
- **Global Knowledge Network:** evidence-linked relationships across disciplines, communities, and time.

## Core cycle
Observe → Analyze → Investigate

## Knowledge record (proposed)
Each record should preserve a stable identifier, content and type, creator/source attribution, timestamps, provenance, source references, privacy permissions, knowledge status, revision history, and correction links.

Knowledge status: Observed, Under investigation, Supported, Independently verified, or Unresolved.

## Lecture workflow (priority)
1. Select subject and lesson.
2. Capture audio only with required permission.
3. Transcribe with timestamps and uncertainty markers.
4. Preserve the raw transcript separately from generated material.
5. Detect topic changes and propose chapters.
6. Generate a source-grounded study guide.
7. Add quizzes, flashcards, lesson chat, and learning progress.
8. Link concepts to other lessons with explicit evidence.

## Trust and safety
- Never present generated content as a teacher's exact words.
- Never silently resolve disagreements or erase corrections.
- Popularity is not evidence.
- Expert review is valuable but does not replace evidence.
- Ask before sharing personal knowledge or taking consequential external actions.

## Initial technical direction
Start with a modular web application and a small backend when persistence and identity are introduced. Keep ingestion, transcription, knowledge storage, retrieval, graph relationships, and AI orchestration separate. Do not train a foundation model from scratch as an initial requirement.

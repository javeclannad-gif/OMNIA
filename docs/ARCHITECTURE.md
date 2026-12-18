# OMNIA — Architecture and Engineering Plan

## Product layers
- **Personal Memory:** private user-owned knowledge, private by default.
- **Collective Memory:** voluntarily contributed knowledge with explicit permissions and attribution.
- **Global Knowledge Network:** evidence-linked relationships across disciplines, communities, and time.

## Current implementation
- Static front end in `index.html`.
- Browser-local persistence for lessons, library entries, and research questions.
- Vercel serverless health route at `/api/health`.
- No server-side user records, authentication, database, or AI provider is configured.
- Front-end study aids are deterministic extraction and must not be described as AI-generated or verified.

## Core cycle
Observe → Analyze → Investigate

## Knowledge record (target schema)
Every record should have a stable identifier, content and type, creator/source attribution, created/updated timestamps, provenance, source references, privacy permissions, knowledge status, revision history, and correction links.

Knowledge status: Observed, Under investigation, Supported, Independently verified, or Unresolved.

## Lecture workflow (highest priority)
1. Select subject and lesson.
2. Capture audio only with required permission.
3. Transcribe with timestamps, language metadata, and uncertainty markers.
4. Preserve raw transcript separately from generated material.
5. Detect topic changes and propose chapters; retain source timestamps.
6. Generate a source-grounded study guide with citations back to transcript segments.
7. Create quizzes, flashcards, lesson chat, and learning progress.
8. Link concepts to other lessons with explicit evidence.

Current prototype implements recording, source text input, basic text-heading chapter grouping, and deterministic review aids. It does **not** yet transcribe audio or perform semantic topic detection.

## Backend requirements before private cloud data
- Choose a managed relational database and define versioned migrations.
- Add a supported authentication provider and server-side authorization on every record operation.
- Enforce per-user ownership; never trust user IDs supplied by the browser.
- Encrypt transport and sensitive stored data; define retention, deletion, export, and recovery behavior.
- Validate and bound all request payloads; add rate limits, audit events, and automated tests.
- Keep AI / transcription provider secrets server-side. Request only the minimum data needed and disclose processing before upload.
- Add consent-aware sharing as a separate permissioned capability; personal memory is never public by default.

## Trust and safety
- Never present generated content as a teacher's exact words.
- Never silently resolve disagreements or erase corrections.
- Popularity is not evidence.
- Expert review is valuable but does not replace evidence.
- Ask before sharing personal knowledge or taking consequential external actions.

# Deutsch Lernen — Lernen von A0 bis B2

## Start
```bash
npm ci
npm test
npm run build
npm run start
```

Next.js 15 Node.js app on Hostinger (Node 22). PocketBase uses the same origin and owns `/api/*` and `/_/*`; never add app routes under those prefixes.

## Current scope
- A0–B2 level overview and representative starter lessons with Vietnamese explanations and interactive quizzes.
- German↔Vietnamese vocabulary lookup with case-insensitive search, CEFR filters and example sentences.
- Tap-to-speak pronunciation uses the browser's Web Speech synthesis with `de-DE`. Available voice and quality vary by device/browser; it is not phoneme-level scoring.
- Vocabulary is a curated local starter list; PocketBase schema is ready for future admin-managed expansion.
- Account/progress synchronization UI remains gated until its end-to-end flow is implemented and tested.

The course map is a roadmap, not a claim that every B2 lesson has already been authored. Password reset email requires SMTP setup in PocketBase.

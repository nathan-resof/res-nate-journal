# Res × Hoggie Journal Site

Static React + Vite front end that reads and writes journal entries directly to Firebase. Deploy it to Firebase Hosting once, then keep streaming updates by adding documents to Firestore (or using the built-in form).

## Features

- **Realtime stream** – subscribes to the `journalEntries` collection via Firestore, so new entries render without page reloads.
- **Inline composer** – add a title, body, tags, and mood badge straight from the UI (no CMS required).
- **Firebase-first infrastructure** – deployment + CDN via Firebase Hosting, data via Firestore, security handled with `firestore.rules`.
- **Env-driven config** – drop your Firebase web config into `.env.local` and you’re ready.

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in your Firebase web config
npm run dev
```

Open <http://localhost:5173> to preview.

## Firebase Setup

1. Create / pick a Firebase project and enable **Firestore (in Native mode)**.
2. Grab your web app config from **Build → Authentication → Web** (or Project Settings) and populate `.env.local`:

   ```ini
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_FIREBASE_MEASUREMENT_ID=...
   ```

3. Deploy security rules:

   ```bash
   firebase deploy --only firestore:rules
   ```

   _Current rules allow public reads and require authentication for writes. Adjust if you want open submissions._

4. (Optional) Seed a few documents in `journalEntries` with fields like `title`, `body`, `tags` (array of strings), `mood`, `createdAt` (timestamp).

## Firebase Hosting

The repo includes `firebase.json` and `.firebaserc` (default project ID `res-nate-journal`). Update the project alias if needed:

```bash
firebase use <your-project-id>
npm run build
firebase deploy --only hosting
```

## Project Structure

```
src/
  components/            # Form, list, and card UI
  hooks/useJournalEntries.ts
  lib/firebase.ts        # Initializes Firebase SDK from env vars
  App.tsx                # Page layout wiring everything together
```

## Scripts

| Command        | Description                     |
| -------------- | -------------------------------- |
| `npm run dev`  | Vite dev server with HMR         |
| `npm run build`| Production build to `dist/`      |
| `npm run preview` | Preview production build     |

---
Questions or ideas? Open an issue or tag Res in Discord (`@res`).

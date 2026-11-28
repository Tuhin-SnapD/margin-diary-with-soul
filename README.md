# THE MARGIN

**A private little world for the things you want to remember.**

THE MARGIN is a calm, local-first diary for capturing daily moments, unfinished thoughts, and the pages you want to keep. Write in a distraction-light editor, gather entries into collections, and find them again in your archive. Your journal lives in this browser on this device; there is no account or cloud sync.

## A look inside

| Your writing desk | The journal editor |
| --- | --- |
| ![THE MARGIN mobile writing desk showing the daily reflection, quote, and recent entries](docs/screenshots/writing-desk-mobile.png) | ![THE MARGIN mobile journal editor with title, rich text controls, and collection selector](docs/screenshots/journal-editor-mobile.png) |

## What you can do

- **Keep a private journal.** Entries, collections, and fragments are saved in your browser with IndexedDB.
- **Make each page yours.** Add a title, format text, tag entries, choose a collection, and mark favourites.
- **Keep thoughts together.** Create collections for different parts of life, and save fragments before they are ready to become full entries.
- **Find your way back.** Search across the journal, filter the archive by collection or tag, browse a timeline or calendar, and revisit favourite pages.
- **Start with a question.** Get a fresh thought for the day, browse curated writing prompts, or build an optional writing profile to tailor them to your interests and preferred style.
- **Personalise prompts with your own API key.** Connect an OpenAI-compatible chat completions endpoint in Journal settings. AI is optional; curated prompts work without a key. Provider usage may cost money, and browser requests require an endpoint that permits cross-origin requests (CORS).
- **Choose a reading mood.** Switch between light and dark themes.
- **Keep a portable backup.** Export your journal as JSON from Journal settings, restore from a backup, or export an individual entry as Markdown.

## Run locally

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm (included with Node.js)

### Start the app

1. Clone or download this repository.
2. Open a terminal in the project folder.
3. Install dependencies and start the development server:

   ```sh
   npm ci
   npm run dev
   ```

4. Open the local URL printed by Vite (normally <http://localhost:5173>).

On Windows, you can instead double-click `run.bat`. On macOS or Linux, run `./run.sh`. These launch scripts install dependencies when `node_modules` is missing, then start the local development server.

To create and preview a production build:

```sh
npm run build
npm run preview
```

## Keyboard shortcuts

Shortcuts work when focus is not inside a text field or the editor.

| Key | Action |
| --- | --- |
| `N` | Start a new entry |
| `/` | Open global journal search |
| `Alt` + `Shift` + `K` | Open the archive and focus its search field |
| `Esc` | Close global search |

## Your data and privacy

Journal entries, collections, and fragments persist in the browser profile where you use THE MARGIN. They are not uploaded to a THE MARGIN server. Clearing the browser's site data, changing browser profiles, or using another device will not carry your journal over, so export a backup regularly if the writing matters to you.

Your writing profile is stored locally too. AI prompt generation is off unless you enable it. When enabled, the app sends your profile and prompt request directly from the browser to the endpoint you configure. Your three latest entries are included only if you explicitly enable **Let Afterglow learn from my writing**. The API key is kept for the current browser session by default; **Remember on this device** stores it in local browser storage. Anyone with access to that browser profile may be able to access a remembered key. API keys are not included in journal backups.

Restoring a backup replaces the current entries, collections, and fragments in this browser. Export a fresh backup first if you may want to keep the current journal.

## Built with

React, TypeScript, and Vite. Journal content is stored locally with IndexedDB; preferences and prompt settings use browser storage.

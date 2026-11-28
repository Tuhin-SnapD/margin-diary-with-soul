<div align="center">

# ✳ THE MARGIN

### A private little world for the things you want to remember.

An unhurried, local-first diary for daily moments, unfinished thoughts, and pages worth keeping.

<br />

![React](https://img.shields.io/badge/React-20232a?style=flat-square&logo=react&logoColor=8edcf5)
![TypeScript](https://img.shields.io/badge/TypeScript-20232a?style=flat-square&logo=typescript&logoColor=8ab4f8)
![Vite](https://img.shields.io/badge/Vite-20232a?style=flat-square&logo=vite&logoColor=c7a7ff)
![Local first](https://img.shields.io/badge/LOCAL--FIRST-20232a?style=flat-square&logo=lock&logoColor=d8b58c)

<br />

[Features](#the-things-you-can-keep) · [Screenshots](#a-small-glimpse-inside) · [Run locally](#open-your-copy) · [Privacy](#your-pages-stay-yours)

</div>

<br />

> *Some things deserve a place to land.*
>
> THE MARGIN gives your days that place: a thoughtful writing desk, a shelf for different kinds of thoughts, and an archive that makes it easy to find your way back. No account. No cloud sync. Just your journal, kept in your browser.

---

## A small glimpse inside

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/screenshots/writing-desk-mobile.png" width="210" alt="Mobile writing desk with a daily reflection, a quote, and recently remembered entries" />
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/journal-editor-mobile.png" width="210" alt="Mobile journal editor with rich text controls and a collection selector" />
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/writing-prompts-mobile.png" width="210" alt="Mobile writing prompts page with a self-discovery profile and optional AI-personalised prompts" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>The writing desk</strong><br /><sub>A gentle invitation back to your pages.</sub></td>
    <td align="center"><strong>The journal editor</strong><br /><sub>Room to write, shape, and keep a thought.</sub></td>
    <td align="center"><strong>Writing prompts</strong><br /><sub>A personal path into self-discovery.</sub></td>
  </tr>
</table>

## The things you can keep

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>✍ Write your way</h3>
      A calm rich-text editor for titles, formatted entries, tags, favourites, and the collection where each page belongs.
    </td>
    <td width="50%" valign="top">
      <h3>⌂ Make room for every thought</h3>
      Gather entries into personal collections. Save loose fragments until they’re ready to become a page.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>⌕ Find the thread again</h3>
      Search your journal, filter by collection or tag, browse the archive as a timeline or calendar, and return to favourites.
    </td>
    <td width="50%" valign="top">
      <h3>✳ Begin with a question</h3>
      Find a fresh daily reflection or browse curated prompts. An optional writing profile shapes prompts around your interests and preferred voice.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>✦ Make prompts more personal</h3>
      Connect your own API key to an OpenAI-compatible endpoint. AI is optional; curated prompts are always available.
    </td>
    <td width="50%" valign="top">
      <h3>☼ Keep a copy in your hands</h3>
      Export or restore a complete journal backup, or take an individual entry with you as Markdown.
    </td>
  </tr>
</table>

<br />

## Open your copy

### You’ll need

- **Node.js** `^20.19.0` or `>=22.12.0`
- **npm**, included with Node.js

### Start writing

```bash
git clone https://github.com/Tuhin-SnapD/margin-diary-with-soul.git
cd margin-diary-with-soul
npm ci
npm run dev
```

Open the local address Vite prints in your terminal—usually <http://localhost:5173>.

Prefer a one-click start? Double-click **`run.bat`** on Windows, or run **`./run.sh`** on macOS or Linux. Each script installs dependencies when needed and starts the local app.

### Build for production

```bash
npm run build
npm run preview
```

## Little shortcuts

Use these when you’re not already writing in a text field.

| Key | Opens |
|:---:|---|
| <kbd>N</kbd> | A new journal entry |
| <kbd>/</kbd> | Global journal search |
| <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd> | The archive, with its search ready |
| <kbd>Esc</kbd> | Closes global search |

## Your pages stay yours

Entries, collections, and fragments are stored in **IndexedDB in this browser profile**. They are not sent to a THE MARGIN server. There is no account or cloud sync; another browser, device, or browser profile has a separate journal. Clearing site data can remove the local copy, so export a backup from Journal settings from time to time.

AI prompt generation starts **off**. If you turn it on, your request and writing profile go directly from your browser to the endpoint you choose. Recent entries are only included when you enable **Let Afterglow learn from my writing**. The API key is kept in session storage by default; **Remember on this device** saves it in local browser storage. A person with access to that browser profile may be able to access a remembered key. API keys are never included in backups, and your AI provider may charge for requests.

> **Restoring a backup replaces the journal currently in this browser.** Export a fresh copy first if there’s anything you may want to keep.

## Under the cover

**React** · **TypeScript** · **Vite** · **IndexedDB**

<div align="center">
  <sub>Made for the things you keep. &nbsp;·&nbsp; Always open.</sub>
</div>

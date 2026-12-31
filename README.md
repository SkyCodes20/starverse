# STARVERSE — My Little Universe

STARVERSE is my personal portfolio and an evolving collection of projects, developer tools and learning resources.

Designed as an interactive digital universe rather than a traditional portfolio, STARVERSE is a long-term project that will grow alongside my software engineering journey.

**[Explore STARVERSE](https://starverse.pages.dev)**

## Features

- **Interactive Desktop Interface** — Explore different sections through a desktop-inspired launcher and interactive windows.
- **Dual Themes** — Japanese Ink and Midnight Amber, with persistent theme preferences.
- **DSA Journey** — Structured LeetCode practice sheets containing 698 unique problems, with progress tracking, bookmarks, notes, filters and random revision.
- **DSA Workspace** — Sketch a diagram, preview Markdown, save a solution and track revisions for each problem.
- **Focus audio** — 15 looping sounds, including rain, a fireplace, blended scenes, brown and pink noise, and a stereo binaural tone.
- **Personal Journal** — A space for thoughts, experiences and reflections.
- **Markdown Playground** — Write, preview, save and export Markdown documents.
- **Sketchbook** — An interactive canvas for drawing and experimentation.
- **Terminal** — A terminal-inspired interface for exploring STARVERSE.
- **Responsive Design** — Designed for desktop and mobile devices.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- localStorage and IndexedDB
- Canvas API
- Web Audio API
- Git & GitHub
- Cloudflare Pages

## Run Locally

Clone the repository:

```bash
git clone https://github.com/SkyCodes20/starverse.git
```

Navigate to the project directory:

```bash
cd starverse
```

Start a local development server:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [STARVERSE](http://127.0.0.1:8000/) or jump to [DSA Journey](http://127.0.0.1:8000/#dsa).

No additional dependencies or build tools are required.

## DSA Workspace

Select a problem title in DSA Journey to open its workspace. The arrow beside the title still opens LeetCode. The same LeetCode ID shares one workspace across sheets. Use **Resume workspace** to return to the last problem you opened.

- Draw with the pen, drag a straight line or tap to place a tree node. Undo, redo, erase or download the drawing as a PNG.
- **Notes** shares text with the quick-note pencil. Use **Preview** to read Markdown and record time and space complexity separately.
- **Solution** saves a code draft and its language. Run and submit it on LeetCode.
- **History** records new solves and completed focus sessions. Use **Log revision** to add a review. Existing check marks retain their original state without invented dates.
- Choose a focus duration and press play. Closing the workspace keeps the countdown running. A session that finishes while away is logged when you next open that problem.

## Project Structure

```text
starverse/
├── assets/
├── sheets/
├── index.html
├── style.css
├── universe.css
├── practice.css
├── workspace.css
├── app.js
├── theme.js
├── atmosphere.js
├── interactions.js
├── journal.js
├── posts.js
├── practice.js
├── practice-data.js
├── workspace.js
├── focus-audio.js
├── study-store.js
├── sketch.js
└── README.md
```

## Deployment

STARVERSE is hosted on Cloudflare Pages and connected to this GitHub repository.

Changes pushed to the `main` branch automatically trigger a new deployment.

**Live website:** https://starverse.pages.dev

## Study controls

Open a problem in **DSA Journey** and choose **Audio** beside the timer. On mobile, tap the headphones. Pick a sound to play it, or press play for the suggested sound. Closing the panel keeps audio running. Press stop or close the workspace to silence it. Playback also stops when the timer finishes unless you turn that option off. The browser remembers your chosen sound, volume and timer setting. Reloading starts silent.

Eight original AI-generated ambient recordings are edited into loops in `assets/focus/`. Four additional mixes layer those sounds in the browser. Pink noise, brown noise and binaural tones are generated locally. The binaural option sends 174 Hz to one ear and 182 Hz to the other. Use stereo headphones at a comfortable low volume. Audio files load only on demand. Run the site over HTTP or HTTPS for local audio loading.

In **History**, use the bin to remove an entry or **Clear history** to clear just this problem’s log. You can undo the last 30 edits in the open workspace. Edits save immediately. Reopening starts a fresh undo stack. Changing history leaves your notes, sketch, solution, timer and solved status alone. Importing an older backup can bring back deleted events.

## Data and Privacy

Practice progress, bookmarks, notes, theme preferences and Markdown drafts are stored locally in the user's browser.

DSA progress is tracked manually and is not automatically synchronised with LeetCode.

No account or backend is required. Check marks, bookmarks and notes use the original localStorage key. IndexedDB holds sketches, solutions, complexity fields, timers and history. Clearing browser data can erase your work. Different browsers, devices and site addresses have separate storage.

Use **DSA Journey → Progress & backups → Export JSON** for a full backup. Keep this file private. The updated importer accepts both the original v1 and the new v2 JSON. It combines progress, notes and history, keeping existing local sketches, solutions, complexity fields and timers on conflict. Only the updated site can read v2 backups. CSV and progress cards are summaries.

## Future Plans

- Search engine built from scratch
- Backend integration using Python, FastAPI and PostgreSQL
- Authentication and cross-device synchronisation
- Interactive coding and learning tools
- Expanded developer resources
- Accessibility and performance improvements

## Development

The initial implementation was developed with AI assistance. I am actively learning, maintaining and extending the codebase as a long-term software engineering project.

STARVERSE is intended to evolve as my understanding of frontend development, backend engineering and computer science grows.

## Connect

- [Portfolio](https://starverse.pages.dev)
- [LinkedIn](https://www.linkedin.com/in/sarthak-agarwal-65b79643a/)
- [GitHub](https://github.com/SkyCodes20)
- [LeetCode](https://leetcode.com/u/SarthakAgarwal19/)
- [Email](mailto:sarthakagarwal.dev@gmail.com)

---

_Always curious. Always learning. Always building._

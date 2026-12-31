# STARVERSE — My Little Universe

STARVERSE is my personal portfolio and an evolving collection of projects, developer tools and learning resources.

I’m building STARVERSE as I learn software engineering. It’s also where I practise DSA and keep my study notes.

**[Explore STARVERSE](https://starverse.pages.dev)**

## Features

- **Interactive Desktop Interface** — Explore different sections through a desktop-inspired launcher and interactive windows.
- **Eight worlds** — Japanese Ink, Midnight Amber, Celestial Night, Silent Winter, Rainy Tokyo, Sakura Dreams, Crimson Autumn and Wisteria Eclipse.
- **DSA Journey** — Structured LeetCode practice sheets containing 698 unique problems, with progress tracking, bookmarks, notes, filters and random revision.
- **DSA Workspace** — Sketch a diagram, preview Markdown, save a solution and track revisions for each problem.
- **Focus audio** — 15 looping sounds, including rain, a fireplace, blended scenes, brown and pink noise, and a stereo binaural tone.
- **Personal Journal** — A space for thoughts, experiences and reflections.
- **Markdown Playground** — Write, preview, save and export Markdown documents.
- **Sketchbook** — A drawing canvas that saves your work in this browser.
- **Terminal** — A terminal-inspired interface for exploring STARVERSE.
- **Responsive Design** — Designed for desktop and mobile devices.

## Exploring STARVERSE 2.2

Select the planet beside search to change the scenery, palette and typography. The sun and moon switch between your last light and dark choices. Select Japanese Ink and Midnight Amber to restore the original pair. The site follows your system appearance until you choose a mode or world. Motion controls also apply to the weather effects. After viewing the scenery, choose **Restore window** or press Escape to return.

On a phone, swipe horizontally across an open area of the page to move between the six main sections in navigation order. Start away from the screen edges. Buttons, links, drawing surfaces, editors, scrollable strips and open dialogs keep their usual gestures.

The homepage loads one full landscape. Opening the picker loads small previews. The practice catalog, study tools and standalone sketchbook load on demand. The additional world illustrations were generated with AI and compressed to WebP.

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

Use the arrows to move through unique problems in sheet order. Choose **Problems** or press **⌘ K** / **Ctrl K** in the workspace to jump by number, title, topic or pattern. Narrow results by sheet, difficulty and progress. Use the arrow keys and Enter to choose a result. The filters apply to the picker only.

Each problem keeps its own notes, sketch, complexity and solution. Switching starts a fresh undo history. Audio continues, and a running timer keeps its deadline. Its session is logged against the starting problem, whose number appears under the timer when you switch. Reset to start a new timer for the current problem.

- Draw with the pen, drag a line or tap to place a tree node. Both the workspace and the standalone Sketchbook support boxes, arrows, text, undo, redo and PNG export. On a compatible tablet, enable **Pen only** to ignore finger touches while drawing.
- **Notes** shares text with the quick-note pencil. Use **Preview** to read Markdown and record time and space complexity separately.
- **Solution** saves a code draft and its language. Run and submit it on LeetCode.
- **History** records solves, revisions and focus time. Pausing updates the session entry. Resuming adds to that session. Resetting keeps the time already studied. Use **Log revision** to add a review. Existing check marks retain their original state without invented dates.
- Choose a focus duration and press play. The browser tab shows the countdown. Closing the workspace keeps the countdown running. After a page reload, open DSA Journey to recover the timer.

## Project Structure

```text
starverse/
├── assets/
├── sheets/
├── index.html
├── style.css
├── universe.css
├── worlds.css
├── practice.css
├── workspace.css
├── ink.css
├── app.js
├── theme.js
├── worlds.js
├── atmosphere.js
├── interactions.js
├── journal.js
├── posts.js
├── practice.js
├── practice-data.js
├── workspace.js
├── focus-audio.js
├── study-store.js
├── study-clock.js
├── ink.js
├── sketch.js
└── README.md
```

## Deployment

STARVERSE is hosted on Cloudflare Pages and connected to this GitHub repository.

Changes pushed to the `main` branch automatically trigger a new deployment.

**Live website:** https://starverse.pages.dev

## Study controls

The default **Simple timer** counts down one focus session. Open **Timer settings and breaks** using the sliders beside Reset and choose **Pomodoro** to add breaks. The default cycle is 25 minutes of focus and a 5-minute break, with a 15-minute break after every fourth round. You can change all four values, skip a break or turn off the completion chime. Breaks are excluded from study totals.

**Auto-start next phase** is optional. It works while the workspace is open and the browser can run the timer on time. If your device sleeps through a transition, press play to start the next phase.

Open a problem in **DSA Journey** and choose **Audio** beside the timer. On mobile, tap the headphones. Pick a sound to play it, or press play for the suggested sound. Closing the panel keeps audio running. Press stop or close the workspace to silence it. Playback also stops when the timer finishes unless you turn that option off. The browser remembers your chosen sound, volume and timer setting. Reloading starts silent.

Eight original AI-generated ambient recordings are edited into loops in `assets/focus/`. Four additional mixes layer those sounds in the browser. Pink noise, brown noise and binaural tones are generated locally. The binaural option sends 174 Hz to one ear and 182 Hz to the other. Use stereo headphones at a comfortable low volume. Audio files load only on demand. Run the site over HTTP or HTTPS for local audio loading.

In **History**, use the bin to remove an entry or **Clear history** to clear just this problem’s log. You can undo the last 30 edits in the open workspace. Edits save immediately. Reopening starts a fresh undo stack. Changing history leaves your notes, sketch, solution, timer and solved status alone. Importing an older backup can bring back deleted events.

## Data and Privacy

Practice progress, bookmarks, notes, theme preferences and Markdown drafts are stored locally in the user's browser.

DSA progress is tracked manually and is not automatically synchronised with LeetCode.

No account or backend is required. Check marks, bookmarks and notes use the original localStorage key. IndexedDB holds sketches, solutions, complexity fields, timers and history. Clearing browser data can erase your work. Different browsers, devices and site addresses have separate storage.

Use **DSA Journey → Progress & backups → Export JSON** to back up your practice data and the standalone Sketchbook drawing. Keep the file private. Version 2.1.1 imports v1, v2 and v3 backups. It merges progress, notes and history, keeping local drawings, solutions, complexity fields and timers on conflict. Use version 2.1.1 or newer to open v3 backups. CSV and progress cards are summaries.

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

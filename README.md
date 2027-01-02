# STARVERSE

A little universe for curious minds. Practise algorithms, sketch ideas, write Markdown and run focus sessions in your browser. No account required.

**[Explore STARVERSE](https://starverse.pages.dev)**

## Features

- Select the countdown or settings icon in Focus Companions to change the shared timer. Changing duration keeps earned growth.
- Inkbook, problem workspaces and revision share a canvas preference. Auto follows your world. Paper, Light and Dark keep a fixed surface. Drag to draw an ellipse or hold Shift for a circle. Older circles still display. PNG exports include the selected canvas background.
- **Full-page tools** — Open a tool from the illustrated home screen. On desktop, resize the problem and editor panes by dragging the divider. On phones, tap Problem or Workspace.
- **Ten worlds** — Japanese Ink, Midnight Amber, Celestial Night, Silent Winter, Rainy Tokyo, Sakura Dreams, Crimson Autumn, Black Diamond, Cosmic Horizon and localhost.
- **The Atlas** — Six searchable reference chapters for complexity, data structures, sorting, searching, Java collections and algorithmic patterns, with interactive growth comparison and Java examples.
- **DSA Journey** — Structured LeetCode practice sheets containing 698 unique problems, with progress tracking, bookmarks, notes, filters and random revision.
- **DSA Workspace** — Sketch a diagram, preview Markdown, save a solution and track revisions for each problem.
- **Study Center** — Start a focus session, set Pomodoro breaks and switch to Zen mode over your favourite scenery.
- **DSA Constellations** — Explore five constellations and light up a star for each problem you solve.
- **Focus audio** — 15 looping sounds, including rain, a fireplace, blended scenes, brown and pink noise, and a stereo binaural tone.
- **Markdown Playground** — Write, preview, save and export Markdown documents.
- **Inkbook** — A drawing canvas that saves your work in this browser.
- **Terminal** — A terminal-inspired interface for exploring STARVERSE.
- **Responsive Design** — Designed for desktop and mobile devices.

## Exploring STARVERSE 3.3.2

Select the planet beside search to change the scenery, palette and typography. The sun and moon switch between your last light and dark choices. Select Japanese Ink and Midnight Amber to restore the original pair. The site follows your system appearance until you choose a mode or world. Motion controls also apply to the weather effects. After viewing the scenery, choose **Restore window** or press Escape to return.

On a phone, swipe left or right to move between the main sections. You can start on a home card, a sheet link or a toolbar button. Tap to open it as usual. Start away from the screen edges. Drawing surfaces, text fields, editors, horizontally scrollable strips and open dialogs keep their own gestures.

The four main cards open The Atlas, DSA Journey, Constellations and Study Center. Inkbook, Markdown and Terminal sit in a compact tools row. The permanent navigation includes Home, Learn, Practice, Constellations and Tools. Cosmic Horizon uses a panoramic home screen with illustrated cards. Fresh dark-mode visits open Cosmic Horizon, while light mode starts with Japanese Ink. Saved settings take priority. Atlas, DSA Journey, Study Center, Focus Companions and Time Capsules use the page directly. The problem workspace remembers its own window size.

The homepage loads one full landscape. Opening the picker loads small previews. The Atlas, practice catalog, study tools and standalone sketchbook load on demand. The additional world illustrations were generated with AI and compressed to WebP.

## Revision Center

Open **Practice → Revision Center → Start Revision**. Choose one to five questions, difficulty and topic. The selection draws from solved problems (including imported progress), prioritizing due or new reviews. Resume an interrupted session or open History. Rate each attempt or skip it; the next question opens automatically. Code, notes and sketches are saved separately from the original workspace, with shared focus audio and timer. Ratings are self-reported, not verified submissions.

## World X

Choose **localhost** in the world picker. Click the directory or use the optional prompt. Try `cd atlas`, `solve 560`, `focus 25`, `revision`, `garden`, `capsules` or `help`. Tab completes a command. These are local navigation shortcuts. The prompt cannot execute system commands.

The original wireframe scene is a static WebP. All five constellation illustrations use precomputed transparency, so no page needs to decode and remask raw pixels at runtime. Select **Copy link** under an expanded Atlas entry to share that specific row. Links use the current host, so copy from the deployed site when sharing externally.

## The Atlas

Open Learn in the navigation to explore six chapters. Search all entries on the Atlas homepage or filter a single chapter. Expand table rows for explanations and Java snippets; copy code or use the entry link to revisit the same reference. Complexity includes a logarithmic-scale operation-count comparison. Sorting tables separate best, average and worst time, auxiliary space, stability and in-place behavior. The reference examples are educational snippets, not a code execution environment.

## Focus Companions and Time Capsules

Choose a companion and a cumulative goal of 30 minutes to 16 hours. The shared timer measures each study session separately. Resetting the timer keeps earned growth. Start new replaces active growth after confirmation. Standard mode counts focus time in the background. Strict mode reverses growth while the tab is hidden during focus. Pauses and breaks freeze growth. Completed companions stay in My collection.

In Tools, open Time Capsules. Write a letter, seal it for 7 to 30 days and return after the unlock time. The optional opening music is off by default. The clock is local and letters are plain text in storage and backups. Clearing site data removes them. Save a private JSON export before switching devices or updating the app.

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

Open [STARVERSE](http://127.0.0.1:8000/) or jump to [DSA Journey](http://127.0.0.1:8000/#dsa), [Study Center](http://127.0.0.1:8000/#study) or [DSA Constellations](http://127.0.0.1:8000/#stars).

No additional dependencies or build tools are required.

## Study Center and DSA Constellations

Open either tool from Home or DSA Journey. You can also type `study` or `stars` in the Terminal.

In **Study Center**, choose a timer, select an optional sound and press **Start**. **Zen mode** puts the timer over your selected scenery. Choose **Exit Zen** or press Escape to return. The timer fills the browser viewport in Zen. Move the pointer, tap or use the keyboard to bring controls back. Choose **Mini** to keep the same timer and audio while using other STARVERSE tools. Drag the time display to move it. Inside a problem, the workspace timer takes over. The expand button returns to Study Center. Closing Mini silences audio and leaves the countdown running. Study Center and Focus Companions share the same sound and timer. Use Mini to keep the sound playing in other tools.

Study Center and DSA Workspace share a timer in the same tab. Focus time belongs to the place where you started the session. For example, a timer started on Two Sum still counts towards Two Sum while you explore other problems. Reset to keep the time you studied and start fresh where you are. **Focus today** includes the running focus timer and saved time from Study Center and DSA. Expand the total to review your 30 most recent sessions. Each problem has its own **History**.

**DSA Constellations** maps 698 distinct problems to five figures. Crane, Kite, Cedar, Whale and Butterfly follow sheets 1 through 5 in order. Problems that appear more than once have a single star on their first sheet. A gold star means solved. The white ring marks your current selection.

Complete every star in a figure to unlock it permanently. The observatory shows a celebration once per figure. Motion Off replaces the animation with a brief message. The unlock and its date stay in the JSON backup even if you later uncheck a problem. For a completed figure in an older save, the date is the first time STARVERSE detects completion.

Select a figure’s name or a star, or press `/` to find a problem. Zoom with the buttons, mouse wheel or a pinch and drag to pan. Switch figures with the illustrated buttons. Choose **Overview** or press Escape to return to the full sky. The star button in the corner switches between the observatory sky and your current world.

Filter the list to find solved, unsolved or bookmarked problems. **Next unsolved** stays in the current figure. Drag the panel by the dotted grip or double-click the grip to dock it again. On a phone in portrait orientation, drag the grip vertically to resize the panel. Hide or reopen it with the list button.

## DSA Workspace

Select a problem title in DSA Journey to open its workspace. The arrow beside the title opens LeetCode. Inside the workspace, both the heading and **Open on LeetCode** open the current problem in a new tab. The same LeetCode ID shares one workspace across sheets. Use **Resume workspace** to return to the last problem you opened.

Use the arrows to move through unique problems in sheet order. Choose **Problems** or press **⌘ K** / **Ctrl K** in the workspace to jump by number, title, topic or pattern. Narrow results by sheet, difficulty and progress. Use the arrow keys and Enter to choose a result. The filters apply to the picker only.

Expand **Problem description** in a workspace to load revision material. The five sheets cover 698 distinct problems. Each has an independently written statement, at least two input/output examples, a worked explanation and constraints. Selected questions include a follow-up. Entries shared across sheets use the same card. Tree arrays use level order and null for missing children. Operation sequences show the relevant return values.

The [LeetCode Wiki](https://leetcode.doocs.org/en/) was used in an earlier release to check numerical limits for PDFs 2–5. The new descriptions are original practice material and may differ from current judge details. To look up a problem, append its number to that site's /en/lc/ path. Use the LeetCode link above each card for the current judge specification. No remote requests are needed for the cards.

**Black Diamond** replaces the previous anime world. The rotating type is a single pre-rendered transparent WebP. Motion Off disables the rotation and particles. Saved selections of the retired world open Black Diamond automatically.

Each problem keeps its own notes, sketch, complexity and solution. Switching starts a fresh undo history. Audio continues, and a running timer keeps its deadline. Its session is logged against the starting problem, whose number appears under the timer when you switch. Reset to start a new timer for the current problem.

- Draw with the pen, drag a line or tap to place a tree node. Both the workspace and the standalone Inkbook support boxes, arrows, text, undo, redo and PNG export. On a compatible tablet, enable **Pen only** to ignore finger touches while drawing.
- **Notes** shares text with the quick-note pencil. Use **Preview** to read Markdown and record time and space complexity separately.
- **Code** saves a draft per language and problem. Starter inserts a problem signature when available in an empty draft. Use Cmd or Ctrl with F for search, + or − for zoom and 0 to reset. Copy your solution to LeetCode to run it. Signature references include [leetcode-api](https://github.com/noworneverev/leetcode-api), [leetcode-problems](https://github.com/neenza/leetcode-problems) and [LeetCode Wiki](https://github.com/doocs/leetcode).
- **Editors** support Java, Python, C, C++, JavaScript, TypeScript, C#, Kotlin, Rust, Go and plain text (Other). CodeMirror loads from the bundled files when you open a workspace. Press Escape and then Tab to leave the editor with the keyboard. Double-click a divider to center it or use the arrow keys when the divider has focus.
- **History** records solves, revisions and focus time. Pausing updates the session entry. Resuming adds to that session. Resetting keeps the time already studied. Use **Log revision** to add a review. Existing check marks retain their original state without invented dates.
- Choose a focus duration and press play. The browser tab shows the countdown. Closing the workspace keeps the countdown running. After a page reload, open Study Center or DSA Journey to recover the timer.

## Project Structure

```text
starverse/
├── assets/
│   ├── atlas/
│   ├── focus/
│   └── worlds/
├── sheets/
├── index.html
├── _headers
├── window-width.js
├── refinements.css
├── style.css
├── universe.css
├── launch.css
├── navigation.css
├── atlas.css
├── atlas-data.js
├── atlas.js
├── worlds.css
├── practice.css
├── pages.css
├── workbench.js
├── editor-src/
├── editor/
├── garden.js
├── garden.css
├── memories.js
├── revision.js
├── review-store.js
├── workspace.css
├── observatory.css
├── ink.css
├── app.js
├── theme.js
├── worlds.js
├── atmosphere.js
├── interactions.js
├── journal.js
├── practice.js
├── practice-data.js
├── questions.js
├── workspace.js
├── focus-audio.js
├── study-store.js
├── study-clock.js
├── study.js
├── stars.js
├── ink.js
├── sketch.js
├── AUDIO.md
└── README.md
```

## Deployment

STARVERSE is hosted on Cloudflare Pages and connected to this GitHub repository.

Changes pushed to the `main` branch automatically trigger a new deployment.

**Live website:** https://starverse.pages.dev

## Study controls

The default **Simple timer** counts down one focus session. Open **Timer settings and breaks** using the sliders beside Reset and choose **Pomodoro** to add breaks. The default cycle is 25 minutes of focus and a 5-minute break, with a 15-minute break after every fourth round. You can change all four values, skip a break or turn off the completion chime. Breaks are excluded from study totals.

**Auto-start next phase** is optional. It works while Study Center, Mini or a workspace is open and the browser can run the timer on time. If your device sleeps through a transition, press play to start the next phase.

Open a problem in **DSA Journey** and choose **Audio** beside the timer. On mobile, tap the headphones. Pick a sound to play it, or press play for the suggested sound. Closing the panel keeps audio running. Press pause or close the workspace to silence it. Playback also stops when the timer finishes unless you turn that option off. The browser remembers your chosen sound, volume and timer setting. Reloading starts silent.

Eight ambient loops are bundled in `assets/focus/`. See [audio inventory](AUDIO.md) for the available source information. Four additional mixes layer those sounds in the browser. Pink noise, brown noise and binaural tones are generated locally. The binaural option sends 174 Hz to one ear and 182 Hz to the other. Use stereo headphones at a comfortable low volume. Audio files load only on demand. Run the site over HTTP or HTTPS for local audio loading.

In **History**, use the bin to remove an entry or **Clear history** to clear just this problem’s log. You can undo the last 30 edits in the open workspace. Edits save immediately. Reopening starts a fresh undo stack. Changing history leaves your notes, sketch, solution, timer and solved status alone. Importing an older backup can bring back deleted events.

## Data and Privacy

See [the 3.3.2 release notes](QA-3.3.2.md) for upgrade checks, backup limits and security settings. The deployment uses Cloudflare Web Analytics. The local development server serves files without applying Cloudflare’s `_headers` rules.

Markdown Playground saves its own documents separately. Export each important draft as Markdown. An external HTTPS image needs a click before it loads. Loading it contacts the host shown on the button.

Practice progress, bookmarks, notes, theme preferences and Markdown drafts are stored locally in the user's browser.

DSA progress is tracked manually and is not automatically synchronised with LeetCode.

No account or backend is required. Check marks, bookmarks and notes use the original localStorage key. Study Center keeps its standalone timer and session history in localStorage. IndexedDB holds sketches, solutions, complexity fields, problem timers and problem history. Clearing browser data can erase your work. Different browsers, devices and site addresses have separate storage.

Use **DSA Journey → Progress & backups → Export JSON** to back up your practice data, constellation unlocks, Study Center sessions and the standalone Inkbook drawing. Keep the file private. STARVERSE 3.3.2 imports v1 through v8 backups. Version 8 adds focus companions. Version 7 includes language-specific solutions and revision drafts. Keep your old export for downgrades. Version 6 adds revision sessions, sketches and custom plant durations. Version 5 includes revision attempts, settings and drafts. Existing settings and drafts take priority on import. Version 4 includes letters, completed trees and active plant progress. Local active plants take priority during a merge. It merges progress, notes and history, keeping local drawings, solutions, complexity fields and timers on conflict. Use version 2.3 or newer to restore the optional Study Center data in v3 backups. CSV and progress cards are summaries.

## Development

See [the developer guide](DEVELOPER_GUIDE.md) for a walkthrough, storage map and editor build instructions. STARVERSE uses vanilla JavaScript, CodeMirror 6 and AI assistance. The project uses static files and browser storage.

## Creator

Sarthak Agarwal · [GitHub](https://github.com/SkyCodes20) · [LinkedIn](https://www.linkedin.com/in/sarthak-agarwal-65b79643a/) · [Email](mailto:sarthakagarwal.dev@gmail.com)

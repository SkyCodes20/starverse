# A first walk through STARVERSE 3.3.1

Start with a copy of the extracted folder. From that folder, run `python3 -m http.server 8000 --bind 127.0.0.1`. Open [Two Sum](http://127.0.0.1:8000/#dsa/solve/1). Use the same address each time you want to see the same data. Changing the host or port gives you a separate browser storage area.

## Follow one edit

1. Find the `desk` dialog in `index.html`. It contains the problem heading, the sketch canvas and notes. The editor and split controls are created in JavaScript.
2. In `app.js`, follow `showPage()` and `loadTools()`. The address after the hash selects a view. The loader fetches practice data, opens storage and loads the workspace modules when needed.
3. Search `practice.js` for `desk.open(`. The caller passes the problem ID, its data and callbacks that can change the original notes, bookmarks and solved flag.
4. In `workspace.js`, follow `open()` to `restore()`. This loads the current problem and calls `Workbench.editor`. In `workbench.js`, `shell()` moves the existing DOM nodes into two panes, preserving their listeners. `split()` controls the divider.
5. Type a line. CodeMirror's update listener in `editor-src/index.js` calls `change(text)` in `workbench.js`. The snapshot includes the current language, its text, and a map of all language drafts. `studyStore.save` in `study-store.js` updates memory immediately and queues the database write.
6. In the browser console try `studyStore.get(1).codes`. Switch languages, type another line, then inspect the map again. Reload and verify both drafts. Use test data for screenshots and screen sharing.

## Find a feature

| What you want to change | Where to look |
| --- | --- |
| Problem list, progress or backup format | `practice.js` handles the list and JSON. `practice-data.js` holds the catalog. `questions.js` has the statements and examples. |
| Code, notes, history or diagram | `workspace.js` connects the panels. `ink.js` supplies drawing tools. `sketch.js` handles the independent Inkbook. |
| Revision flow | `revision.js` chooses from solved records. Skipping saves the draft and moves the cursor. Grading stores an attempt separately. `review-store.js` validates and merges sessions. |
| Timer or audio | `study-clock.js` calculates time from a deadline. The owner is the starting problem or ID zero for independent study. `focus-audio.js` controls shared playback. `study.js` handles Study Center and Zen mode. |
| Tree growth | `memories.js` settles elapsed time before changing a tree. `garden.js` renders the SVG, controls and gallery. `pages.css` sizes the scene. |
| Layout or scenery | Try changing the divider color in `pages.css`. Inspect the result in both modes. `theme.js` applies the saved world before paint. `worlds.js` handles the picker. |
| Navigation or search | Follow the links in `index.html` and page list in `app.js`. Check the Terminal commands and mobile width after adding a page. |

## Keep work safe

The website stores data in the browser. Practice check marks, notes, revision sessions, tree state, capsules and preferences use localStorage. Problem solutions, drawings and session logs use IndexedDB. Markdown documents have separate export controls.

Before upgrading, export JSON under DSA Journey → Progress & backups. Keep the old export. Version 7 stores per-language drafts. Earlier builds may reject this format. The importer merges existing work and prioritizes local values on conflicts. A code rollback changes files on disk and leaves browser data alone.

For testing, use a second port and import a copy. Avoid clearing website data on your main address. If storage is full, copy any unsaved editor text before closing the page.

## Editor maintenance

Run the site directly from the shipped folder. CodeMirror and language modules are already built in `editor/`. The browser loads the editor on demand and fetches a language module when selected. Local HTTP serving is required for reliable module loading. Opening the HTML file directly can leave a plain textarea.

For changes to CodeMirror itself, edit `editor-src/index.js`, then run these commands from the project root with Node.js and npm installed.

```sh
cd editor-src
npm ci
npm run build
```

Review changed output inside `editor/` along with source changes. Keep `editor/LICENSES.txt` with the bundles. Leave `node_modules` out of Git. The static site never executes submitted code. Use the problem link for testing on LeetCode.

## A future FastAPI exercise

Start in a separate branch. Return one public problem by ID from a read-only endpoint, fetch it from a test page, and handle missing IDs and network failures. Keep the local catalog as a fallback. Before syncing private notes or attempts, design user authentication, per-user permissions and a way to resolve conflicting edits. Keep the JSON export available.

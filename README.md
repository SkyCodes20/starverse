# My Little Universe · v1.4

Sarthak Agarwal’s portfolio, practice sheets and Markdown Playground. All views use plain HTML, CSS and JavaScript. The illustrated backgrounds, PDFs, icons and problem index ship with the site. The practice index only loads when you open DSA Journey.

## Run locally

Open the folder containing index.html. The GitHub Pages ZIP puts it at the top level. In the Sites repository it is in dist/. You can open index.html directly. To try browser storage across visits, use the same browser profile and local address each time. From the folder containing index.html, run

    python3 -m http.server 8000 --bind 127.0.0.1

Visit http://127.0.0.1:8000/ and stop the server with Control+C. Edits to this copy stay on your computer.

## Optional GitHub Pages setup

1. Sign in as SkyCodes20. For a profile site, create the public repository SkyCodes20.github.io if it is available. Leave your separate SkyCodes20 profile README repository alone. If you already have a site at this address, check its contents and make a backup first.
2. Unzip the Pages release. Upload the contents together, keeping index.html at the root and preserving the assets and sheets folders. Commit to main. A public repository exposes all its files, so keep personal backups, notes and drafts out of it.
3. Under Settings → Pages choose Deploy from a branch, main and /(root), then save. Wait for the deployment to finish. Check the published address GitHub gives you, including the #dsa and #journal links, before changing your profiles.
4. Each address has separate browser storage. On your original site, export your DSA JSON and save each Markdown document as JSON. Open the new site in your browser and import them. Each visitor has to move their own data.

[GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) · [Publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Practice

- Open #dsa to search all five sheets by problem number, title or pattern. Open a sheet for its topics, pattern menu and study guide. For example, #dsa/1/2 opens Strings. Each sheet has its own original PDF. All PDFs (.zip) downloads the five together.
- The list has 818 placements and 698 distinct problems. A check mark updates every copy of that problem, including checkpoints. The overall total counts each LeetCode ID once. For example, the two rows for 560 share one check mark, bookmark and note. Filtered pattern counters still show progress in the whole pattern.
- These are manual check marks. The site never connects to your LeetCode account. Some problems need Premium on LeetCode. Difficulty, titles and access labels are a snapshot. PDF wording can differ.
- Use the pen to add a note and the bookmark to save a problem for later. Select Solved or Bookmarked, then Random, to revise from that selection.
- Progress & backups → Export JSON saves check marks, bookmarks and notes. Import JSON merges with current progress and keeps distinct notes. The CSV contains a row per placement, including notes. The PNG shows counts only.
- Local browser data can be lost when clearing site data or leaving a private window. Anyone sharing your browser profile could see that data. Make regular backups.

## Write and share

Open Journal → Markdown Playground, #inkpad, or type markdown in Terminal. The earlier write command still works. Preview switches between writing and reading on smaller screens. Use headings, bold, italics, links, images, quotes, lists and fenced code. When previewing an external image, the browser requests that image from its host.

Documents autosave in this browser. Save JSON retains document metadata, and Save .md makes a Markdown copy. Import accepts these formats. No visitor can publish to the portfolio from this editor.

To add your own public entry, load the latest portfolio, write the document, open Journal file tools and download posts.js. Review the file, replace the deployed posts.js and redeploy. This file contains the selected document and the previously published entries. Only include content you intend to share.

## Read the code

- Start with index.html and app.js for the views, shortcuts, social links and hash navigation.
- theme.js, style.css and universe.css control the colour palette, scenery and layout. atmosphere.js and interactions.js handle the signature, light switch, leaves and fireflies.
- posts.js holds public entries. journal.js renders them and handles local editing. sketch.js manages the canvas. Save a PNG before closing a sketch.
- practice-data.js holds the five sheets and a dictionary keyed by LeetCode ID. practice.js handles filters, progress, notes and file controls. practice.css adds responsive styles. The originals are in sheets/. Keep problem IDs stable when updating the list.
- The current portfolio is live work. The search engine is labelled Planning. Change that status in index.html once the project actually starts.

## Roll back

For the original hosted site, ask ChatGPT to redeploy the saved version 3 of My Little Universe from before the DSA update. Its source commit is 6174a145fadde45b6e851a2f73f65af0fc5e4c01. The original v1.3 ZIP also contains a dist/ folder with the complete old site.

For your own host, save the current deployment first. Use the old ZIP’s dist/ contents as a complete replacement for the web root, or revert the release commit in a repository that already contained the previous version. Keep the original index.html and its matching scripts and images together. Reverting site code does not restore deleted browser data. Export progress and drafts before switching hosts or versions.

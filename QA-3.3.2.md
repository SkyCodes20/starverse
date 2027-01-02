# STARVERSE 3.3.2

This maintenance release targets 3.3.1 at `d15f4fc`. All ten worlds, the editor bundles and the 698 problem cards are unchanged. The export format remains version 8.

## Before upgrading

1. Export a private JSON backup from DSA Journey. It includes saved solutions, notes, drawings and the text of sealed letters. Save important Markdown Playground documents separately.
2. Start from a clean copy of 3.3.1 and keep a Git branch at that revision. Apply the forward patch with `git apply --check` followed by `git apply`, each with the same patch path. Alternatively, open the full release in a separate folder.
3. Test locally in an isolated browser profile. Site storage depends on the browser profile, protocol, host and port. A new address can appear empty.
4. To roll the source back before other edits, check the reverse patch with `git apply --check` and apply it once. You can also use `git apply -R` with the forward patch instead. Reverting code leaves browser data in place.

## Changes

- Select the countdown or settings icon in Focus Companions to change the shared timer. Changing duration keeps earned growth.
- Inkbook, problem workspaces and revision share a canvas preference. Auto follows your world. Paper, Light and Dark keep a fixed surface. Drag to draw an ellipse or hold Shift for a circle. Older circles still display. PNG exports include the selected canvas background.
- Closing Progress & backups returns to the page that opened it. Time Capsules preserves the unfinished letter and explains the 7–30 day limit.
- Focus today updates while a timer runs and includes problem sessions. A paused session contributes once. Stored sessions use their last logged local date, including sessions that span midnight.
- Problem descriptions discard stale loads. This prevents a delayed download and an opening panel from appending examples twice. Long random-practice titles keep the external link alongside the title.
- Practice, Tools, the timer menu and the Terminal prompt use SVG icons. Search shows the platform shortcut. Browser Back updates the current section before the transition. Mobile menus stay within the navigation row.
- Terminal history preserves unfinished input. The constellation search separates clearing a query from closing the search. Revision handles a single matching problem.
- Japanese Ink labels have a light backdrop. World previews start with their own palettes. New Markdown drafts have distinct fallback names and a rounded focus indicator.

## Data protection

The static client fetches bundled audio and starter files locally. The hosted page also includes the Cloudflare Web Analytics beacon. No private backend credential is required for those features. The Pages configuration limits script sources to the site and the existing analytics script, blocks embedding from other origins and disables unused device permissions. Styles remain available for CodeMirror and dynamic layout. External HTTPS images in Markdown require a separate click. Problem notes keep image markup as text.

Malformed draft collections are preserved under a recovery key before saving repairs. If the copy cannot be made, export your edits before leaving. An unreadable workspace row stays protected while other rows can load. A warning means some changes may exist only in the current tab. Keep original backups until a reload confirms the result.

Invalid imports are checked before merging. The import waits for drawing and workspace writes before reporting success. A browser storage failure can still interrupt a merge across localStorage and IndexedDB. Time Capsules use the device clock. The seal is a reminder and provides no encryption.

## Verification

- Matched the 3.3.1 source tree to the published commit. Checked 13 public default-branch snapshots and commit messages for common credential formats. No matches were found. The editor lockfile returned zero known advisories in the npm audit. These checks cannot rule out every secret or vulnerability.
- Ran Chromium with the release headers on a local server. Checked keyboard shortcuts, navigation, ten editor languages, notes, sketches, refresh, timers, Zen, companion growth and reset, audio playback state, revision, search and capsules. Tested a delayed LC 1359 load. Checked every problem card for examples, distinct example inputs and constraints.
- Exercised 320, 360, 375, 390, 768 and 1366 pixel layouts in Chromium. Ran additional navigation, backup, workspace, constellation and layout checks in Firefox and WebKitGTK.
- Opened saved 3.3.1 data with 3.3.2 on the same local origin and imported the earlier export. Tested legacy version 1 and 2 examples, version 8 round trips, broken JSON, unreadable database rows and damaged drafts.
- These are local checks. They do not cover physical phones, macOS Safari, perceived sound quality or delivery of the new headers by a production deployment.

# After the High

The static homepage keeps the original story, music, program directory, and help links readable without React. The interactive layer is in src/main.tsx and src/Recovery.tsx. React Bits components in src/bits are adapted from DavidHDev/react-bits. See src/bits/LICENSE.md for terms.

## Build and deploy

With Node 22 and npm, run `npm ci` then `npm run build`. Commit the generated ath.js and ath.css with the source. GitHub Pages serves the repository root. Keep ridge.svg next to ath.css. When changing offline content, bump the cache name in ath-worker.js. For a local check, serve the repository root with `python3 -m http.server 8080` and visit http://localhost:8080.

## Data

The creator’s date is independent of visitor data. Appearance settings use localStorage. Personal entries remain in React state until Save & lock or Export backup. Save & lock stores an encrypted snapshot in the browser and removes the open session. The passphrase never goes into localStorage. Restoring a backup opens a session, which must be saved explicitly. Clearing site data removes the local copy. Visitors should keep an encrypted backup and their passphrase separately.

The offline cache includes only public static files. Music embeds, outbound resources and visitor counts require connectivity. Existing visitor counting runs separately from the tracker. Keep external scripts out of personal data flows.

## Release checks

- Check menu, dock, search, chapter picker, reader, help links and focus at 320, 390, 768 and 1366 pixels.
- Add a tracker and a journal entry with synthetic data. Export, lock, reload offline and reject a wrong passphrase. Unlock, clear, restore the file, check calendar marks and download the PNG.
- Verify reduced motion, hidden dock, custom accent, keyboard navigation and appearance reset.

## 3.0 guide

The 17 original scene articles remain in index.html. The scroll guide pins the stage while document scroll selects the active chapter. The chapter picker and skip link work without requiring visitors to scroll through every scene. Reduced motion uses the manual chapter presentation. Recovery data storage keys and encrypted backup format are unchanged. Aurora, DotGrid, SplitText, ScrollReveal, CountUp, StarBorder, ShinyText and StaggeredMenu are adapted React Bits components.

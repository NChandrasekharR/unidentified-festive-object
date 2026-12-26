# Unidentified Festive Object

Santa versus the world's air defences. A voxel arcade game for the browser.

- `public/index.html` is the landing page, served at `/`. Its pictures and clips are in `public/a/`.
- `public/play/` is the game, served at `/play/`. Every joke lives in `public/play/js/script.js`.

There is no build step. Every push to `main` deploys on Vercel. To run it locally: `npx serve public`.

The recorded voices are matched to the exact text in `script.js`, so a changed line falls back to gibberish until it is recorded again.

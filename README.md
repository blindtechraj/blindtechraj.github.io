# blindtechraj.github.io

The source of the website of Blind Tech Raj.

Plain HTML, CSS and JavaScript. No build step, no framework, no external fonts, no
scripts from other sites, no analytics. Push to `main` and GitHub Pages publishes it.

## What is where

| Path | What it is |
| --- | --- |
| `index.html` | Home page: about, apps with downloads, tools, YouTube, contact |
| `screenrecorder/index.html` | BTR Screen Recorder: what it does, download and install steps |
| `tools/index.html` | My Tools: speaker cleaner and left and right test, plus links to the two bigger tools |
| `tools/location/index.html` | Share my location |
| `tools/player/index.html` | Music Player. A self-contained app with its own manifest and service worker |
| `tools/player/install-punjabi.html` | How to install the player, in Punjabi |
| `assets/site.css` | Stylesheet kept for pages that link it |
| `404.html` | Page not found |
| `sw.js` | Small service worker so pages open without a signal |
| `manifest.webmanifest` | App name, icons and shortcuts for "add to home screen" |
| `favicon.ico`, `icon-*.png` | Site icons |
| `sitemap.xml`, `robots.txt` | For search engines |
| `rajkit/` | The app downloads. VoiceVault and its update file `update.json`; BTR Screen Recorder at `BTRScreenRecorder.apk`. The recorder's file name never changes, so a new build replaces the file and the download link stays the same. Uploaded separately: do not edit it from website work |
| `.well-known/assetlinks.json` | Android app-link file, kept from an earlier plan. Not used by the current app |

## House rules

- One `h1` per page, headings in order, and a skip link as the first focusable thing.
- Every control has a visible label, and every change of state is announced through a
  `role="status"` region.
- Text first. The reading pages have no images and no external requests.
- Every page is tested with TalkBack before it is published.
- All descriptions are in English.
- Say only what the app does. No price, no store listing, no promises.

## Cache names

The site worker owns caches starting with `btr-site-`. The player worker owns
`btr-player-`. The site worker never deletes a player cache.

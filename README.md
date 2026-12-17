# blindtechraj.github.io

The source of <https://blindtechraj.github.io/>, the website of Blind Tech Raj.

Plain HTML, CSS and JavaScript. No build step, no framework, no external fonts, no
scripts from other sites, no analytics. Push to `main` and GitHub Pages publishes it.

## What is where

| Path | What it is |
| --- | --- |
| `index.html` | Home page: about, the four tools, VoiceVault, videos, contact |
| `tools/index.html` | My Tools: speaker cleaner and left and right test, plus links to the two bigger tools |
| `tools/location/index.html` | Share my location |
| `tools/player/index.html` | Music Player. A self-contained app with its own manifest and service worker |
| `tools/player/install-punjabi.html` | How to install the player, in Punjabi |
| `assets/site.css` | The one stylesheet the site pages share |
| `404.html` | Page not found |
| `sw.js` | Small service worker so pages open without a signal |
| `manifest.webmanifest` | App name, icons and shortcuts for "add to home screen" |
| `favicon.ico`, `icon-*.png` | Site icons |
| `sitemap.xml`, `robots.txt` | For search engines |
| `rajkit/` | The Android app (VoiceVault) and its update file. Published separately: do not edit it from website work |
| `.well-known/assetlinks.json` | Android app-link file, kept from an earlier plan. Not used by the current app |

## House rules

- One `h1` per page, headings in order, and a skip link as the first focusable thing.
- Every control has a visible label, and every change of state is announced through a
  `role="status"` region.
- Text first. The reading pages have no images and no external requests.
- Every page is tested with TalkBack before it is published.

## Cache names

The site worker owns caches starting with `btr-site-`. The player worker owns
`btr-player-`. The site worker never deletes a player cache.

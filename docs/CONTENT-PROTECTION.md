# Content protection — what is in place

## Active on every page
| Layer | What it does |
|---|---|
| Burned-in watermark | Every film carries "RUDRAYAAN STUDIOS" + "PORTFOLIO PREVIEW · NOT FOR DISTRIBUTION" inside the video pixels. Any copy, screenshot or recording carries it. |
| Moving watermark | While a film plays, a second mark with the current date/time moves across the picture every 4 s — also in fullscreen (the player fullscreens the stage, not the bare video). |
| No download controls | Download, cast, playback-speed and picture-in-picture options are removed from the player. |
| No right-click / drag / long-press save | Disabled across the site (forms still work). |
| Keyboard blocks | Ctrl/Cmd + S (save), U (view source), P (print), F12 and developer-tool shortcuts are blocked. |
| Screenshot shield | PrintScreen, Win+Shift+S and Cmd+Shift (3/4/5) black out the page instantly and wipe the clipboard. |
| Recording / tab-switch shield | When the page loses focus (snipping tool, recorder app, another window, tab switch) all films pause and every image/video is blacked out until the visitor clicks back. |
| Print block | Printing produces a blank "protected" page. |
| Server (`.htaccess`) | MP4 files only stream to visitors who opened a page of the site (a viewing cookie set by `protection.js`). Opening an MP4 link directly or embedding it elsewhere returns 403. Folder listings are off; search engines are told not to index media. |

## Honest limits
No website can fully stop a determined person: the operating system's own screen recorder on some devices, a second phone pointed at the screen, or a technical user with browser tools. The layers above stop casual downloading and screenshots, and the visible watermarks make any leaked copy traceable to Rudrayaan Studios.

## Stronger option (if a client requires it)
Host the films on a DRM video service (for example VdoCipher, or Vimeo / Bunny Stream with DRM enabled). With Widevine/FairPlay DRM, most browsers show a black frame to screen recorders and screenshot tools. The `src` in `portfolio-data.js` can be pointed to such a player when needed.

`.htaccess` works on Apache hosting (cPanel, Hostinger, GoDaddy, Bluehost). On Nginx or Netlify/Vercel, ask for the equivalent rules.

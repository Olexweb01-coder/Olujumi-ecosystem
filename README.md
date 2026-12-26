# Olújùmí

One app, four communities: The Milliporter Maker, The Porters Clan, WeRecalibrate and Food Should Heal.

This is the approved **preview**. Everything works on screen, with sample people and sample prices. There are no real accounts, payments or messages yet: what a visitor types stays on their own device. Those arrive stage by stage.

## Commands

| To do this | Type this in the terminal |
|---|---|
| Install, build, check and open it here (never touches GitHub) | `powershell -ExecutionPolicy Bypass -File .\setup.ps1` |
| The same, then save and push to GitHub | `powershell -ExecutionPolicy Bypass -File .\setup.ps1 -Push -Message "what changed"` |
| Work on it and see changes (http://localhost:3000) | `npm.cmd run dev` |
| Check everything without pushing | `npm.cmd run check` |
| Undo the last push safely | `git --no-pager revert --no-edit HEAD` then `git push` |

## Where things are

- `settings.ts`: names, prices, session times, and the switches. **Start here.**
- `lib/web-content.ts`: every word on the public website. **Change the text here.**
- `lib/web.ts`, `public/css/web.css`, `public/js/web.js`: how the website is built and how it moves.
- `app/`: the addresses. The website is at `/`, the app is at `/app`.
- `lib/`: builds the page and the list of files.
- `next.config.ts`: security headers and caching.
- `public/js/`: the screens. `opening.js` the opening, `site.js` the website, `app.js` the homepage and actions, `views.js` the communities, `clan.js` private messages, `motion.js` movement, `data.js` sample content.
- `public/css/`, `public/img/`, `public/fonts/`, `public/icons/`: styles, pictures, fonts, app icons.
- `scripts/check.mjs`: opens the finished build and checks every file.

## Before launch

1. In `settings.ts` put the real prices, set `previewTools` to `false` and `searchable` to `true`, and add your domain to `siteUrl`.
2. Replace the stand-in photos in `public/img/` (`grow.jpg`, `clan.jpg`, `flame.jpg`, `greens.jpg`).
3. Replace the stand-in WeRecalibrate logo, `public/img/mark-wr.webp`.

## Credits

Icons are drawn from Phosphor Icons (MIT). Fonts are Agdasima, Archivo, Figtree and League Gothic (SIL Open Font License 1.1). Stand-in photos are from Unsplash (Unsplash License). The `clan.jpg` photo has been recoloured and a cap logo removed.

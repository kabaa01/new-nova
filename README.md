# New Nova Sourcing app

Installable web app (PWA) for New Nova Sourcing: shop, quotes, transport and price matching, in English, French and Swahili.

- Live: https://kabaa01.github.io/new-nova/
- Backend: a Google Apps Script web app and a Google Sheet. The link to it is in `config.js`.
- Install on a phone: Android Chrome shows "Install"; iPhone Safari: Share, then Add to Home Screen.

## Files
| File | What it does |
|---|---|
| `index.html` | the whole app |
| `sw.js` | makes the app work offline and shows "A new version is ready" |
| `manifest.webmanifest` | name, colours and icons used when installed |
| `offline.html` | shown if the phone has never opened the app and has no signal |
| `config.js` | holds the Apps Script web app link (not a secret) |
| `icons/` | `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` |

Do not put passwords, API keys or phone numbers of customers in this repository. It is public.

# Dayboard

This repository contains the static source and datasets for the [published Dayboard](https://dayboard-vv-32285d.vishwajith-v-5307.chatgpt.site/). It includes the dashboard, interactive globe, node map, hackathon schedule, GSoC research, and Summer of Bitcoin tracker.

## Run locally in VS Code

Clone this repository or pull the latest `main` if you already cloned it. Open the repository folder in VS Code, then run this in its terminal on Windows:

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On macOS or Linux, use `python3` in place of `py`. Open [localhost:8000](http://localhost:8000/) while the terminal is running. Press Ctrl+C in the terminal to stop the server.

The site uses plain HTML, CSS, and JavaScript. The `dist/` folder is ready to serve without a build or npm install. External source links and remotely hosted logos require an internet connection.

## Verify

Run the zero-dependency module, contract, and DOM smoke test suite with Node.js:

```powershell
node tests/verify.mjs
```

## Files

| Path | What it contains |
| --- | --- |
| `dist/index.html` | Dashboard entry point |
| `dist/map.html` | Interactive node map |
| `dist/assets/` | Bundled globe data and icons |
| `dist/opportunities.js`, `dist/event-details.js` | Hackathons and event details |
| `dist/organizations.js`, `dist/selection-research.js` | Organization and GSoC research |
| `dist/sob-data.js`, `dist/sob-tracker.js` | Summer of Bitcoin data and tracker |
| `dist/storage.js` | Browser workspace storage and map defaults |
| `.openai/hosting.json` | Existing ChatGPT Sites hosting configuration |

Browser-local notes, checkboxes, watchlist statuses, and settings are specific to the browser and site address. A fresh localhost session starts with the bundled data. The hosted dashboard's **Download JSON** button exports the records shown in that export as a separate file.

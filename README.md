# Dayboard · Opportunity Command Center

A single-page, zero-dependency command center for tracking deadlines, open-source mentorships, hackathons, research fellowships, grants, bug bounties, study plans, and an interactive dependency graph with **Dijkstra shortest-path planning**.

All workspace views run inside one unified interface (`dist/index.html`) backed by `localStorage`, CSV/JSON exports, and primary-source verification drawers.

---

## Key Capabilities

- **Catch-up Radar (`#radar`)** — Unified deadline queue across hackathons, fellowships, grants, study tasks, and research collaborations with urgency buckets (`≤ 48h`, `This week`, `Upcoming`, `Needs verify`), `★` Focus pinning, inline status updates, quick-add, and 1-click `◈ + Map` sync.
- **Hackathons (`#hackathons`)** — 21 tracked hackathons across Devpost, HackCulture, Unstop, and organizer portals with IST cutoffs, prize breakdowns, judging-aligned winning strategies, and 3-step submission checklists.
- **Open Source Contributions (`#open-source`)** — Program briefs & entry strategies for all 7 programs (`Google Summer of Code`, `Summer of Bitcoin`, `MLH Fellowship`, `Outreachy`, `LFX Mentorship`, `Season of KDE`, `Regular open source contributions`), 107 curated organizations, AOSSIE contributor forensics, and the Summer of Bitcoin tracker.
- **Opportunity Atlas (`#atlas`)** — 12 tracks and 61 source-verified opportunities beyond hackathons and standard OSS:
  1. Research Labs & Academic (`CERN`, `ETH Zurich SSRF`, `Summer@EPFL`, `OIST`, `Mitacs`, `DAAD WISE`, `IASc–INSA–NASI`, `IITK SURGE`)
  2. Kernel, Compilers & Deep Systems (`LFX Mentorship`, `LLVM`, `Julia JSoC`, `FreeBSD Grants`)
  3. Quant, Trading & Math Finance (`WorldQuant BRAIN IQC`, `IMC Prosperity`, `Optiver Ready Trader Go`, `Jane Street ETC`)
  4. CTFs & Algorithmic Contests (`Flare-On`, `picoCTF`, `ICPC`, `Kaggle`, `Meta Hacker Cup`)
  5. Security Audits, Bounties & Red Teams (`Cantina`, `Sherlock`, `CodeHawks`, `Google Patch Rewards`)
  6. CFPs & Paid Technical Writing (`IndiaFOSS`, `KubeCon`, `DigitalOcean Write for DOnations`, `LWN.net`)
  7. Conference Travel Grants & Symposia (`NeurIPS`, `USENIX`, `Black Hat`, `CNCF Dan Kohn`)
  8. Micro-Grants & Venture Fellowships (`Emergent Ventures`, `1517 Medici`, `GitHub Sponsors`, `gradCapital`, `South Park Commons`, `Z Fellows`, `Entrepreneur First India`, `Y Combinator`, `YC Work at a Startup`, `a16z Speedrun`, `a16z Alpha Fellowship`)
  9. Public Goods, GovTech & Seed Schemes (`Code for GovTech (C4GT)`, `Startup India SISFS`, `Mozilla Fellowships`)
  10. Hardware, Space & RISC-V Silicon (`Tiny Tapeout`, `SHAKTI RISC-V`, `Hackaday Prize`, `NASA Space Apps`)
  11. Cloud, GPU & OSS Credits (`GitHub Student Pack`, `Google Cloud Edu/Research`, `AWS Activate`, `Vercel OSS`, `Cloudflare Alexandria`, `Modal for Academics`, `NVIDIA Inception`)
  12. Ambassador, DevRel & Builder Tracks (`GitHub Campus Experts`, `AWS Community Builders`, `Hugging Face Containers`)
- **Twitter / LinkedIn & Niche/Pro Pipelines (`#twitter-linkedin`, `#niche-pro`)** — Curated social shortlist (18 items) and niche fellowships/grants (16 programs) with verification dates, primary-source links, and tailored execution strategies.
- **DSA, Academics & Research Collaborations (`#study`)** — Pattern/contest study strategies, task tracking, and editable French research paper collaboration cards (`Mathilde` & `Sophia`) synced to Catch-up Radar and the Node Map.
- **Bug Bounty (`#bug-bounty`)** — Disclosure policy tracking (`Juspay VDP`) plus non-destructive scope & audit stacking strategies.
- **Proactive agent (`#agent`)** — One action queue built from repos, deadlines, registrations, posts and papers, with countdowns to the second, optional browser reminders (24 h / 3 h / 1 h), and one-click hand-off of the brief to ChatGPT/Codex, Claude, Grok or Perplexity in your signed-in browser (no API keys).
- **Repos ↔ hackathons (`#repos`)** — Matches every public repo under `github.com/victrvondoom` to a hackathon from its name, description and the README's “Built for …” line. Shows what is started, not started or missed, and offers a prefilled “Create repo” link plus a README starter. Rescans live in the browser and daily via `.github/workflows/refresh-repos.yml`.
- **Accounts & Google (`#accounts`)** — Add several Gmail/college addresses and get one-click inbox searches per account (registrations, bug bounty, research, subscriptions). You can optionally add an OAuth client ID so Dayboard checks Gmail read-only and marks registrations itself. There's also a registry of hackathon, bug bounty, research, code, social and AI-subscription accounts and which email each uses.
- **Social posting (`#social`)** — Write once, open X / LinkedIn / Threads / Bluesky / Reddit composers prefilled, copy for Instagram / TikTok / YouTube, and track what was really posted.
- **Research papers (`#research`)** — Papers, venues, co-authors and deadlines with live countdowns.
- **Live clock** — Time to the second, time zone and (optionally) device location in the top bar.
- **Agent link** — `/agent.json` and `/llms.txt` publish the public state (profiles, hackathons, repo mapping) for any AI agent; `AGENTS.md` tells coding agents how to act in this repo. Private data never leaves the browser.
- **Interactive Node Map & Dijkstra Pathfinder (`#map` / `dist/map.html`)** — Radial dependency graph with plain-text capture, curated stepping-stone progression links, `Weighted effort` and `Fewest hops` **Dijkstra shortest-path** solver, canvas route highlighting, and next-target cost recommendations.

---

## Run Locally

The `dist/` directory is plain HTML, CSS, and ES modules — no build step or `npm install` is required.

### Option A: Python
```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory dist
```
*(On macOS/Linux, replace `py` with `python3`.)*

### Option B: Node.js
```powershell
npx --yes serve dist -l 8000
```

Open [http://localhost:8000/](http://localhost:8000/) while the server is running. External source links and remotely hosted logos require an internet connection.

---

## Verify

Run syntax checks and the zero-dependency module, contract, Dijkstra, and DOM test suite with Node.js:

```powershell
node tests/verify.mjs
```

---

## Deploy to GitHub Pages

This repository includes [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which runs `node tests/verify.mjs` on every push to `main` and deploys `dist/` to GitHub Pages.

To activate public Pages hosting on GitHub for the first time:
1. Open your repository **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Re-run the **Deploy Dayboard to GitHub Pages** workflow if needed.

---

## Repository Structure

| Path | What it contains |
| --- | --- |
| `dist/index.html` | Single-page dashboard entry point |
| `dist/map.html` | Standalone interactive node map |
| `dist/dashboard.js`, `dist/dashboard.css` | Dashboard views, Radar, Atlas, telemetry, and editorial theme |
| `dist/map.js`, `dist/map.css` | Interactive node map UI, canvas renderer, and Dijkstra route controls |
| `dist/graph-path.js` | Binary min-heap **Dijkstra** shortest-path & target recommendation engine |
| `dist/capture.js` | Plain-text hierarchical capture parser and relation extraction |
| `dist/storage.js` | Browser workspace persistence, live sync, and curated progression bridges |
| `dist/opportunities.js`, `dist/event-details.js` | Programs, hackathons, judging strategies, social items, niche/pro, collabs, and date helpers |
| `dist/opportunity-atlas.js` | 12-track, 61-item Opportunity Atlas catalog and schema validator |
| `dist/organizations.js`, `dist/selection-research.js` | 107 curated open-source orgs and AOSSIE contributor forensics |
| `dist/sob-data.js`, `dist/sob-tracker.js` | Summer of Bitcoin archive dataset and tracker UI |
| `dist/globe.js`, `dist/assets/` | Dotted world clock globe (`Natural Earth`) and local SVG icons |
| `tests/verify.mjs` | Zero-dependency unit, contract, Dijkstra, and DOM verification suite |
| `.github/workflows/pages.yml` | CI verification and GitHub Pages static deployment workflow |
| `.openai/hosting.json` | ChatGPT Sites static hosting configuration |

---

## Local Persistence & Exports

Browser-local notes, task statuses, Focus `★` pins, custom entries, and node-map edits are stored in `localStorage` per browser origin. Use **Export JSON** in the top bar (or **Download CSV** inside individual sections) to back up or transfer your workspace data.

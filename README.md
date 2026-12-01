# 🎃 Donna — Haunted Desk

**Your business, in order.** Donna is a mobile-first appointment and business tracker for independent professionals, with a Halloween-inspired interface created for the **Kiroween Costume Contest**.

## Live app

Once GitHub Pages is enabled for this repository, the app will be available at [https://mtzanida.github.io/Donna/](https://mtzanida.github.io/Donna/). GitHub Actions builds and publishes the app from `main`.

## Kiroween Costume Contest entry

This project was built with [Kiro](https://kiro.dev) for the Kiroween Costume Contest. The app combines a practical appointment and expense tracker with a Halloween-themed visual design.

### What Donna does

Independent professionals can use Donna to organize appointments, track payments, record one-off or recurring expenses, and review a monthly or year-to-date income and expense summary. The app also includes a searchable client list and client appointment history.

Donna runs in the browser. Its data is saved in that browser's `localStorage`; there is no backend, login, or cloud sync in this MVP.

### Haunted Desk visual theme

The current interface uses a dark, warm-plum palette and a locally bundled, repeating Halloween pattern. The design keeps appointment and expense details readable on warm ivory cards.

| Element | Current treatment |
|---|---|
| Page background | Dark warm plum (`#1A1018`) with the tiled `public/halloween-bg.png` image and a dark overlay |
| Top bar and navigation | Deep plum (`#3C293B`), with plum highlights and borders |
| Primary actions | Pumpkin orange (`#E07020`) with an orange-tinted shadow |
| Appointment and expense cards | Warm ivory (`#F5EFE6`) with dark text |
| Paid status | Sage-green chip with a readable status label |
| Pending status | Amber chip with a readable status label |
| Calendar | Orange selected/today accents and appointment indicators |
| Empty states | Thematic Lucide icons, including Ghost and Skull |

The background image is included in the repository; the app does not load it from an external image service.

### How Kiro was used

Kiro was used to inspect the existing app, create project steering and architecture notes, and structure the Halloween redesign as a spec with requirements, design decisions, and ordered implementation tasks. Kiro then worked through the planned app changes. The repository also includes hooks for build feedback and checks or reminders related to financial logic, localStorage keys, dependencies, and documentation.

The submission write-up answers the Kiroween Kiro-usage prompts in [`docs/kiro-contest-submission.md`](docs/kiro-contest-submission.md). The detailed session record is in [`docs/kiro-usage.md`](docs/kiro-usage.md).

## What the app does

| Tab | What it does |
|---|---|
| **Home** | Shows today's appointments, a monthly summary, and recent clients |
| **Appointments** | Shows a monthly calendar and day agenda; add, view, cancel, and mark appointments paid or unpaid |
| **Clients** | Search clients and view their appointment history and payments |
| **Expenses** | Add and delete one-off or recurring expenses |
| **Stats** | Shows paid appointment count, client count, average payment, and a pre-tax balance note |

### Financial calculations

- **Income** sums paid, non-cancelled appointments in the selected month or year-to-date period.
- **One-off expenses** count when their date falls within the selected period.
- **Recurring expenses** count once for each calendar month from their start date through the selected period's end.
- **Balance** is income minus recorded expenses and is shown before taxes and contributions.

### Language and data

The interface can be switched between English and Greek. Dates and euro amounts use the selected locale (`en-GB` or `el-GR`), and the language choice persists after refresh.

App data is stored locally in the browser:

| Key | Contents |
|---|---|
| `donna.appointments.v2` | Appointment records |
| `donna.clients.v2` | Client records |
| `donna.expenses.v2` | Expense records |
| `donna.lang.v1` | Selected language |
| `donna.user.v1` | User's display name |

Demo records are used when the corresponding data key is missing. They do not sync across browsers or devices.

## Run locally

### Prerequisites

| Tool | Minimum version |
|---|---|
| Node.js | 18 |
| npm | 9 |

The project has no backend, database, or environment variables.

```bash
git clone https://github.com/mtzanida/Donna.git
cd Donna
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

To create a production build or preview it locally:

```bash
npm run build
npm run preview
```

The build output is a static site in `dist/`.

## Project structure

```
src/
  App.jsx           App state, views, language strings, and financial logic
  main.jsx          React entry point and production service-worker registration
  styles.css        Responsive styling and Haunted Desk visual theme
public/
  halloween-bg.png  Tiled Halloween background
  donna.svg         App icon
  sw.js             App-shell service worker
  manifest.webmanifest
backgrounds/
  image.png         Background source asset
docs/
  kiro-contest-submission.md  Kiro usage write-up for the contest
  kiro-usage.md               Kiro session record
  images/           UI mockups used as design references
.kiro/
  hooks/            Build checks and development guardrails
  steering/         Project and architecture notes
  specs/haunted-desk/
                    Requirements, design notes, and implementation tasks
vite.config.js      Vite + React configuration
```

## Stack

| | |
|---|---|
| Framework | React 18 |
| Build tool | Vite 6 |
| Icons | lucide-react |
| Styles | Plain CSS |
| Storage | Browser `localStorage` |
| Backend / authentication | None |
| License | MIT |

## License

MIT — see [`LICENSE`](LICENSE).

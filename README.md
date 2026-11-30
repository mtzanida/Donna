# 🎃 Donna — Haunted Desk

**Your business, in order.** A mobile-first appointment and business tracker for independent professionals — dressed up for Halloween and submitted to the **Kiroween Costume Contest**.

---

## Live app

Once GitHub Pages is enabled for this repository, the app will be available at [https://mtzanida.github.io/Donna/](https://mtzanida.github.io/Donna/). GitHub Actions builds and publishes the app from `main`.

---

## Kiroween Costume Contest entry

This project was built with [Kiro](https://kiro.dev) as part of the **Kiroween Costume Contest** — a challenge to give an existing app a Halloween makeover using Kiro's agentic coding features.

### What Donna normally is

Donna is a solo-professional business tool. An independent practitioner — a reflexologist, a plumber, a hairdresser — opens it on their phone, books appointments, marks them paid, logs expenses, and reads a monthly income-minus-expenses summary. Everything runs in the browser; records live in `localStorage` with no backend, no login, and no cloud sync.

### What the Haunted Desk theme adds

The Kiroween submission keeps every feature intact and layers a Halloween skin on top:

| Element | Treatment |
|---|---|
| Page background | Tiled ghost-and-pumpkin pattern (`backgrounds/image.png`) darkened by a semi-transparent overlay |
| App shell | Deep plum-purple (`#3C293B`) lifted directly from the Donna product mockups in `docs/images/` |
| Primary actions | Pumpkin orange (`#E07020`) with a candlelight glow shadow |
| Brand mark | Orange jack-o-lantern glow on the "D" pill |
| Appointment cards | Warm ivory cards so amounts and names stay legible against the dark shell |
| Paid status | Sage-green chip (👻 readable, not colour-only) |
| Pending status | Warm amber chip (readable, not colour-only) |
| Empty states | `Ghost` icon on appointment screens, `Skull` icon on the expenses screen |
| Calendar | Pumpkin-orange selected cell with an orange dot-glow for days with appointments |
| Navigation | Active tab glows orange; inactive tabs are dim plum |

### How Kiro was used

The entire Haunted Desk theme was designed and implemented in a single Kiro session:

1. Kiro read the existing code, steering files, and all SVG mockups in `docs/images/` before writing a line.
2. It produced a spec under `.kiro/specs/haunted-desk/` (requirements, design decisions, and ordered tasks) and then implemented each task.
3. Along the way it also fixed the missing `vite.config.js` that caused a white-screen bug, removed a render-blocking Google Fonts `@import`, added a `.gitignore`, wrote project steering files, and added bilingual English/Greek support with a one-click language toggle.
4. All work was reviewed and directed by the human; Kiro made no unilateral decisions about scope.

The full session log is in [`docs/kiro-usage.md`](docs/kiro-usage.md).

---

## What the app does

Five tabs, all functional:

| Tab | What it does |
|---|---|
| **Home** | Today's appointments at a glance, monthly income/expense summary, three most recent clients |
| **Appointments** | Monthly calendar grid + day agenda; add, view and cancel appointments; mark paid or unpaid |
| **Clients** | Searchable client list; tap a client to see their full appointment history and total paid |
| **Expenses** | Log one-off or recurring expenses; recurring entries count toward every month they are active |
| **Stats** | Paid appointment count, client count, average payment, and a pre-tax balance note |

### Financial logic (unchanged from the original)

- **Income** — sum of `amount` on paid, non-cancelled appointments in the selected period.
- **Recurring expenses** — multiplied across every calendar month they overlap.
- **Balance** — income minus total expenses, labelled pre-tax throughout.

### Language toggle

A small **EN / ΕΛ** button in the top bar switches the entire interface between English and Greek. Date and currency formatting follow the selected locale (`en-GB` / `el-GR`). The choice persists after refresh.

### Data

All data lives in `localStorage` under three keys:

| Key | Contents |
|---|---|
| `donna.appointments.v1` | Appointments |
| `donna.clients.v1` | Clients |
| `donna.expenses.v1` | Expenses |

Demo data (four Greek-named clients, six appointments spanning a few days, three expenses) is seeded automatically on first load in a fresh browser. It does not overwrite existing records.

---

## Running locally — instructions for judges

### Prerequisites

| Tool | Minimum version | Check |
|---|---|---|
| Node.js | 18 | `node --version` |
| npm | 9 | `npm --version` |

No other global tools are needed. The project has no backend, no database, and no environment variables.

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/mtzanida/Donna.git
cd Donna

# 2. Install dependencies (takes ~15 seconds on a cold cache)
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:5173/** in your browser.  
If port 5173 is already in use, Vite will print the actual URL — look for the `Local:` line in the terminal output.

> **Cache tip:** if the browser shows a white screen or the old green theme, do a hard reload:  
> **Mac** `Cmd + Shift + R` · **Windows/Linux** `Ctrl + Shift + R`  
> Or open the URL in a private/incognito window.

### Other useful commands

```bash
# Production build (output goes to dist/)
npm run build

# Preview the production build locally
npm run preview
```

`npm run build` must complete with no errors. The output is a fully self-contained static site — no server required to host it.

### What to look at first

1. The page background tiles the Halloween pattern across the dark screen.
2. Switch language with the **ΕΛ** button in the top bar — everything updates including date formats.
3. Add a new appointment with the **+** button — the form has a single paid checkbox, no receipt field.
4. Mark an appointment paid — the badge chip updates from amber "Pending" to green "Paid".
5. Open the **Expenses** tab and add a recurring expense — it counts toward the monthly balance on the **Home** and **Stats** tabs.
6. Check the **Stats** tab for the pre-tax balance note at the bottom.
7. Reload the page — all records persist exactly as you left them.

---

## Project structure

```
src/
  App.jsx           All components, state, i18n strings, and financial logic
  main.jsx          React entry point; service worker registration (prod only)
  styles.css        All styles — Haunted Desk palette + Halloween background
public/
  halloween-bg.png  Tiled ghost/bat/pumpkin/moon pattern (the Halloween background)
  donna.svg         App icon
  sw.js             App-shell service worker (registered in production builds only)
  manifest.webmanifest
backgrounds/
  image.png         Original background source file
docs/
  product-overview.md               Product vision and MVP scope
  product-swot-and-functionality-flows.md  Market analysis and user flows
  kiro-usage.md                     Full log of all Kiro sessions
  images/                           UI mockups (SVG) used as design reference
.kiro/
  steering/
    project.md      MVP scope, stack constraints, working rules
    architecture.md Source layout, localStorage schema, calculation rules
  specs/
    haunted-desk/
      requirements.md  20 acceptance criteria for the Halloween theme
      design.md        Palette, component decisions, what must not change
      tasks.md         12 implementation tasks (all completed)
vite.config.js      Vite + React plugin configuration
```

---

## Stack

| | |
|---|---|
| Framework | React 18 |
| Build tool | Vite 6 |
| Icons | lucide-react 0.468 |
| Styles | Plain CSS, no framework |
| Storage | Browser `localStorage` |
| Backend | None |
| Auth | None |
| License | MIT |

---

## License

MIT — see [LICENSE](LICENSE).

# Donna — Kiroween Costume Contest Submission

**Project:** Donna — Haunted Desk  
**Repo:** https://github.com/mtzanida/Donna  
**App:** https://mtzanida.github.io/Donna/ (GitHub Pages; available after Pages is enabled in repository settings)  
**Kiro session log:** [docs/kiro-usage.md](./kiro-usage.md)

---

## 1. Vibe coding

### How I structured conversations with Kiro

Every session started the same way: I gave Kiro a clear scope and told it to read the existing code before touching anything. The opening message for the Halloween session was explicit — "read the current code and steering first", list what already works versus what is planned, and only then write the spec and implement. Kiro read `App.jsx`, `styles.css`, both steering files, and all nine SVG mockups in `docs/images/` before writing a single line. That meant the design decisions were grounded in the actual repo palette rather than invented from scratch.

The conversations were iterative and direct. When the first attempt produced a midnight-blue theme that didn't feel Halloween enough, I said exactly that — "nothing reminds me of Halloween, put the backgrounds from the repo" — and Kiro went back to the mockup SVGs, extracted the exact hex values (`#3C293B`, `#D97E69`, `#FAF8F6`), and rebuilt the palette from them. When the background image wasn't visible I said "where did you use the image?" and Kiro diagnosed the problem (88% opaque overlay, wrong element) and fixed it.

### Most impressive code generation

The bilingual i18n system. In one pass Kiro produced a `STRINGS` object with 93 keys in both English and Greek, threaded `lang` and `s` props through every component, swapped all five `Intl` formatters (`money`, `shortDate`, `longDate`, `monthLabel`, calendar weekday arrays) to be locale-aware, added a one-click toggle button that persists to localStorage, and updated every `aria-label` and placeholder — without breaking a single existing feature or financial calculation. The build stayed clean throughout.

---

## 2. Agent hooks

Two hooks live in `.kiro/hooks/`:

### `build-check.json` — PostFileSave on `src/**.(jsx|js|css)`
Every time Kiro saves a source file, this hook runs `npm run build` and returns the output. If the build fails, Kiro sees the error immediately in the same turn and fixes it before finishing. This replaced the manual "run build, copy error, paste back" loop that caused multiple back-and-forth rounds in earlier sessions (the missing `vite.config.js` was caught this way in session 1 and would have been caught in-turn with this hook active).

### `steering-reminder.json` — SessionStart agent prompt
At the start of every new session, this hook injects a prompt that tells Kiro to read both steering files before doing anything. It enforces the rule that Kiro never works without knowing the MVP scope, the locked stack, and the list of things explicitly not to build. Without this, a new session could easily start adding a backend or breaking the localStorage schema.

**How the hooks improved the process:**  
The build hook turns every file save into a silent CI run. Errors surface in the same turn they are introduced rather than at a manual check at the end. The steering hook makes the project rules self-enforcing — I don't need to repeat "don't add a backend" in every session opener.

---

## 3. Spec-driven development

### How the spec was structured

Before writing any Halloween code, Kiro produced three files under `.kiro/specs/haunted-desk/`:

**`requirements.md`** — 20 numbered acceptance criteria split into two groups:
- Functional non-regression (the app must still work: appointments, expenses, persistence, calculations, build)
- Visual requirements (specific colours, contrast rules, status badge accessibility, empty-state icons, focus rings, mobile and desktop layout)

**`design.md`** — a palette token table, then a component-by-component breakdown of exactly what changes on each element (top bar, stats panel, appointment cards, calendar, modals, forms) and an explicit "what does not change" section.

**`tasks.md`** — 12 ordered implementation tasks, each scoped to one CSS block or one JSX component. This made it possible to implement, review, and verify one piece at a time rather than getting a 500-line diff.

### How spec-driven differed from vibe coding

Vibe coding is fast for exploration but produces drift — each turn can go slightly off-direction and you notice only when something looks wrong. The spec acted as a contract: requirement 13 said "paid and unpaid states must include a visible text label, not colour only", so when Kiro implemented the status badges it added both the icon and the text ("Paid" / "Pending") without being reminded. Requirement 18 said the layout must remain usable at 320 px — that constraint was checked in the build rather than discovered after deployment.

The spec also made it safe to pause and resume. Any session that picks up mid-spec can read `tasks.md`, see which tasks are marked done and which aren't, and continue without re-reading the entire conversation history.

---

## 4. Steering docs

Two steering files in `.kiro/steering/`:

### `project.md`
Defines the MVP scope (appointments, expenses, monthly summary), the locked stack (React 18 + Vite 6, lucide-react, localStorage, MIT), and an explicit "not in scope" list. The not-in-scope list was the most important part — it included "Halloween or any visual redesign" until the costume contest session, then was updated to "further visual redesigns beyond the current Haunted Desk theme". This meant every session after the initial setup automatically knew what not to suggest.

### `architecture.md`
Maps the source layout, localStorage key names and data shapes, the financial calculation rules (income = paid non-cancelled appointments; recurring expenses × months; balance = income − expenses), and a component inventory. The critical rule — "do not change these calculations without updating this document" — meant Kiro treated the financial logic as immutable and never touched it across four sessions of visual and i18n changes.

### Strategy that made the biggest difference

Writing the architecture steering file before any feature work. When the Halloween session started, Kiro already knew that `donna.appointments.v1` must not be renamed, that `receiptIssued` could be safely ignored (not deleted) to preserve existing stored data, and that the balance calculation was off-limits. That single file prevented several classes of subtle bugs — data shape changes, key renames, calculation rewrites — that would have been invisible until a user lost their records.

---

## 5. MCP

MCP was not configured for this project. The app is intentionally offline-first with no external services, so there were no MCP servers to connect to — no database, no API, no cloud storage. All data operations go through `localStorage` directly in the browser.

What would be the natural next MCP integration: a **filesystem or git MCP server** to let Kiro read the full git log and diff history when writing the submission documentation, rather than relying on `git log --oneline` via shell commands. That would have made the kiro-usage.md session log richer and more precise about exactly which lines changed in which commit.

---

## What the `.kiro/` directory contains

```
.kiro/
├── hooks/
│   ├── build-check.json        PostFileSave → runs npm run build on every src change
│   └── steering-reminder.json  SessionStart → injects steering rules into every session
├── steering/
│   ├── project.md              MVP scope, stack, not-in-scope list, working rules
│   └── architecture.md         Source layout, localStorage schema, financial rules
└── specs/
    └── haunted-desk/
        ├── requirements.md     20 acceptance criteria (functional + visual)
        ├── design.md           Palette tokens, component decisions, do-not-change list
        └── tasks.md            12 ordered implementation tasks (all completed)
```

---

## Checklist against submission requirements

| Requirement | Status |
|---|---|
| Public code repository | ✓ https://github.com/mtzanida/Donna |
| `.kiro/` directory in repo (specs, hooks, steering) | ✓ All present and committed |
| Functional application URL | ✓ Runs at http://localhost:5173/ after `npm install && npm run dev` |
| Documentation on Kiro usage | ✓ This file + `docs/kiro-usage.md` |
| Vibe coding explanation | ✓ Section 1 above |
| Agent hooks explanation | ✓ Section 2 above — 2 hooks in `.kiro/hooks/` |
| Spec-driven development explanation | ✓ Section 3 above — full spec in `.kiro/specs/haunted-desk/` |
| Steering docs explanation | ✓ Section 4 above — 2 steering files in `.kiro/steering/` |
| MCP explanation | ✓ Section 5 above — honestly documented as not used, with rationale |
| 3-minute demo video | ⚠ **Still needed — record this manually** |

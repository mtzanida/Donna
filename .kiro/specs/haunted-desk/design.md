# Haunted Desk — design

## Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0d1b2a` | App shell, page background |
| `--surface` | `#111c2b` | Top bar, bottom nav, modal backdrop surface |
| `--card` | `#13243a` | Stats panel dark card |
| `--ivory` | `#f5f0e8` | Agenda cards, expense rows, form inputs |
| `--ink` | `#1a1008` | Text on ivory surfaces |
| `--orange` | `#e8630a` | Primary button, focus ring (alternate), today cell tint |
| `--plum` | `#7c4f8e` | Active nav, selected calendar cell, paid badge, accent |
| `--plum-dim` | `#2e1a38` | Paid badge background |
| `--amber-dim` | `#2e1e08` | Unpaid badge background |
| `--amber` | `#d4860a` | Unpaid badge text, unpaid dot |
| `--muted` | `#8899aa` | Secondary text on dark backgrounds |
| `--line` | `#1e2f42` | Borders and dividers |

## Typography

Unchanged — DM Sans body, Manrope headings. Only colours change. Text on ivory cards uses `--ink`; text on dark surfaces uses `#e8dfd0` (warm off-white) or `--muted` for secondary copy.

## Component-by-component changes

### App shell / body
`background: var(--bg)`. `.app-shell` background matches.

### Top bar
Background `var(--surface)`, border `var(--line)`. Brand mark background `var(--plum)`. Brand text `#e8dfd0`.

### Bottom navigation
Background `var(--surface)`, border-top `var(--line)`. Inactive items `var(--muted)`. Active item `var(--plum)`.

### Stats panel (`.stats-card`)
Background `var(--card)`, border `var(--line)`. Heading text `#e8dfd0`. Tile labels `var(--muted)`. Income tile value warm orange `#f0a060`; expense tile value plum `#c08ad0`; balance tile value ivory `#f5f0e8`. Period switch: selected button background `var(--plum)`.

### Appointment cards
Background `var(--ivory)`, border `1px solid #d8cfc0`, rounded corners unchanged. All text `var(--ink)`. Time text `#3a2a18`. Paid dot replaced by badge chip: plum background (`var(--plum-dim)`) + plum text with `Check` icon and text "Πληρωμένο". Unpaid badge: amber background (`var(--amber-dim)`) + amber text with `Clock3` icon and text "Εκκρεμεί". Pay-toggle button: paid state plum-tinted; unpaid state amber-tinted.

### Calendar grid
Card background `var(--card)`, border `var(--line)`. Weekday labels `var(--muted)`. Cell default text `#c8d8e8`. Selected cell: background `var(--plum)`, text white. Today cell (not selected): background `rgba(232,99,10,0.18)`, text `#f0a060`. Appointment dot: plum `var(--plum)` default; white when cell is selected.

### Client rows and detail
Row background transparent on `var(--surface)` list container. Avatar background alternates plum-dim / card. Text `#e8dfd0`, secondary `var(--muted)`.

### Expense rows
Row background `var(--ivory)` within a rounded container, same as appointment cards. Text `var(--ink)`. Expense icon tile background plum-dim with plum icon.

### Empty states
- Calendar / appointments: `Ghost` icon, label "Δεν υπάρχουν ραντεβού στο σκοτεινό ημερολόγιο."
- Expenses: `Skull` icon, label "Κανένα έξοδο ακόμα — ούτε καλό ούτε κακό."
- Clients: `Ghost` icon, label "Δεν βρέθηκαν πελάτες."
Icons colour `var(--plum)`.

### Modal
Backdrop `rgba(0,0,0,0.72)`. Sheet background `#111c2b`. Heading and labels `#e8dfd0`. Inputs: background `#0d1b2a`, border `var(--line)`, text `#e8dfd0`, border-radius unchanged.

### Primary button (`.primary-round`, `.submit-button`)
Background `var(--orange)`. Text white. Box shadow orange-tinted.

### Focus rings
All `:focus-visible` outlines: `3px solid var(--orange)`, offset 2 px.

### Section headings, eyebrow text
Eyebrow `var(--muted)`. Heading `#e8dfd0`. Text buttons `#c08ad0` (plum-light).

## What does not change

- Component structure, props, and logic in `App.jsx`.
- localStorage keys and data shapes.
- Financial calculation code.
- Greek UI strings (except the two empty-state labels which get spooky variants).
- `vite.config.js`, `index.html` (font loading), `public/` assets.

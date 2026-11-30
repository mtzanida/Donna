# Haunted Desk — tasks

Each task is a self-contained CSS or JSX change. Complete them in order; run `npm run build` after the final task.

## Task 1 — CSS custom properties and global resets
Replace the colour tokens in `:root` and body/app-shell rules in `styles.css` with the Haunted Desk palette. Update background, surface, line, muted, and green variables. Do not touch layout rules.

## Task 2 — Top bar and brand mark
Update `.topbar`, `.brand`, and `.brand-mark` colours to dark surface, plum brand mark, and warm off-white text.

## Task 3 — Bottom navigation
Update `.bottom-nav` and `.nav-item` / `.nav-item.active` to dark surface, muted inactive, plum active.

## Task 4 — Stats panel
Restyle `.stats-card`, `.stats-topline`, `.stat-tile` variants, and `.period-switch` for the dark card surface with coloured tile values and plum selected toggle.

## Task 5 — Appointment cards and paid/unpaid badges
Restyle `.appointment-card` to ivory. Replace the time-dot approach with inline badge chips for paid/unpaid status. Update `.paid-button` states. Chips must show icon + text label.

## Task 6 — Calendar grid
Restyle `.calendar-card`, cells, today, selected, and appointment dot for the dark surface and plum/orange palette.

## Task 7 — Expense rows and client rows
Restyle `.expense-row`, `.expense-icon`, `.client-mini`, `.client-row`, `.client-avatar`, and their container lists for the dark palette with ivory card rows where appropriate.

## Task 8 — Modal and form inputs
Restyle `.modal-backdrop`, `.modal-sheet`, `.modal-heading`, `.form-stack` labels, and inputs for the dark surface with legible ivory text.

## Task 9 — Empty states with spooky icons
In `App.jsx`, replace the `CalendarDays` icon in appointment empty states with `Ghost`, and the `Wallet` icon in the expense empty state with `Skull`. Update the empty-state labels for those two locations. Add `Ghost` and `Skull` to the lucide-react import. Update `.empty-card` colours.

## Task 10 — Section headings, text buttons, notice card, detail stats
Update `.section-heading`, `.eyebrow`, `.text-button`, `.notice-card`, `.detail-stat`, and `.stat-detail-grid` for the dark palette.

## Task 11 — Primary button and focus rings
Update `.primary-round`, `.submit-button` to orange. Update all `:focus-visible` outlines to orange.

## Task 12 — Final check
Run `npm run build`. Confirm no errors. Verify the dev server renders the app. Record results.

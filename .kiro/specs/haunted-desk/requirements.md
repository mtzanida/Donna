# Haunted Desk — requirements

**Purpose:** A Halloween-themed reskin of the Donna app for Kiroween's Costume Contest. Visual changes only; all existing functionality, data, and calculations remain intact.

## Functional requirements (must not regress)

1. Adding, viewing, and cancelling appointments works as before.
2. Marking an appointment paid or unpaid works as before.
3. Adding and deleting expenses works as before.
4. Records written to localStorage persist after a full page refresh at the same origin.
5. Monthly and year-to-date income, expense, and balance figures match the established rules: income sums only paid non-cancelled appointments; recurring expenses multiply across months; balance = income − expenses.
6. `npm run build` completes without errors or warnings.

## Visual requirements

7. The app shell background is midnight blue (`#0d1b2a`).
8. The top bar and bottom navigation use a dark, slightly elevated surface (`#111c2b`) with a subtle border.
9. Agenda and expense cards use warm ivory (`#f5f0e8`) with dark ink text (`#1a1008`) so amounts and names stay easy to read.
10. The primary action button (new appointment / new expense) uses pumpkin orange (`#e8630a`) with white label text.
11. Accent and highlight colour is restrained plum (`#7c4f8e`), used for the active nav item, selected calendar cell, and paid-status indicator.
12. The stats panel uses a dark card surface (`#13243a`) with ivory headings and coloured tiles consistent with the palette.
13. Paid appointments show a plum-tinted badge; unpaid appointments show an amber-tinted badge. Both include a visible text label ("Πληρωμένο" / "Εκκρεμεί") or icon+label so colour is not the sole indicator.
14. Empty states on the appointments tab, calendar day, and expenses tab use a thematic lucide-react icon (e.g. `Ghost` for appointments, `Skull` for expenses) with a short spooky label. No external images.
15. The calendar grid selected cell uses plum; today's cell uses a dim orange tint. Appointment dot colour updates to match.
16. Form modals use the dark surface with ivory inputs and legible labels.
17. All interactive elements have a visible keyboard focus ring (orange or plum outline, minimum 2 px).
18. The layout on mobile (320 px–414 px) and desktop (≥700 px) must remain usable: no truncated buttons, no invisible text, no overlapping controls.
19. The brand name "Donna" in the top bar keeps its current position and size; only the colour scheme changes.
20. No new dependencies, no external images, no backend calls, no new product features, no elaborate CSS animations (simple opacity/translate entrance transitions already present are acceptable).

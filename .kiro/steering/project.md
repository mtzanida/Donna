# Donna — project steering

## What Donna is

Donna is a mobile-first appointment and business tracker for independent professionals. It runs in the browser as a static single-page app. Records are stored in that browser's `localStorage`; there is no backend, authentication, or cloud sync. The app includes fictional demo data for a fresh browser.

## Current MVP scope

The implemented MVP includes:

1. **Appointments** — create, view, and cancel appointments; mark appointments paid or unpaid.
2. **Clients** — search the client list and view a client's appointment history. Client records are created from appointment details.
3. **Expenses** — add and delete one-off or recurring expenses.
4. **Monthly and year-to-date summary** — show income, expenses, and balance on the Home, Expenses, and Stats views.

There is no receipt-issuance field in the current appointment flow.

## Current Kiroween task: Haunted Desk

The Halloween-themed Haunted Desk treatment is an approved part of this project's Kiroween Costume Contest submission. Follow the implementation and visual assets in `src/styles.css`, `src/App.jsx`, and `public/halloween-bg.png`. Preserve the existing appointment, client, expense, persistence, and calculation behavior while making changes for this task.

The current implementation is the source of truth for the shipped appearance. If a design document conflicts with the code, do not silently revert the app to an older palette; call out the mismatch and update the relevant spec when asked to change the design.

## Stack and persistence (keep as-is)

- React 18 and Vite 6; single-page app with no router.
- `lucide-react` for icons and plain CSS for styling.
- Browser storage keys:
  - `donna.appointments.v2`
  - `donna.clients.v2`
  - `donna.expenses.v2`
  - `donna.lang.v1`
  - `donna.user.v1`
- The interface supports English and Greek; date and currency formatting follows the selected locale.
- The service worker is registered only for production builds.
- MIT licence.

Do not rename storage keys or change stored data shapes without a migration that preserves existing records. Keep the existing dependencies unless explicitly asked to change the stack.

## Out of scope unless explicitly requested

- Backend, authentication, accounts, or cloud sync.
- Multi-user roles or permission enforcement.
- Online client-facing booking.
- Receipt issuance tracking, tax document generation, or myDATA integration.
- Inventory or materials costs per appointment.
- New product features beyond the current MVP.

## Working rules

- Keep financial calculations intact: income includes paid, non-cancelled appointments; recurring expenses count for each applicable calendar month; balance equals income minus expenses.
- Preserve the current bilingual interface and responsive layout.
- Use the existing local Halloween image asset; do not add remote images or unrequested dependencies.
- Fix bugs with the smallest safe change. Avoid unrelated refactors.
- Write steering files, specs, and documentation in English.

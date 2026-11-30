# Donna — project steering

## What Donna is

Donna is a mobile-first appointment and business tracker for independent professionals. It runs entirely in the browser. Data lives in localStorage; there is no backend, no authentication, and no cloud sync. The app is a working prototype with fictional demo data seeded on first load.

## MVP scope

The MVP covers three areas, all of which are already implemented:

1. **Appointments with amounts** — book, view, and cancel appointments; mark each one paid and optionally flag a receipt.
2. **Expenses** — log one-off and recurring expenses; recurring entries count toward every month they are active.
3. **Monthly summary** — income (paid appointments), expenses, and balance for the current month or year-to-date, shown on the home screen, the expenses tab, and the stats tab.

## Stack (keep as-is)

- React 18 + Vite 6, single-page app, no router.
- lucide-react for icons.
- localStorage keys: `donna.appointments.v1`, `donna.clients.v1`, `donna.expenses.v1`.
- MIT licence.
- Service worker registered only in production builds (`import.meta.env.PROD`).

## What is not in scope

Do not start any of the following without an explicit instruction:

- Further visual redesigns beyond the current Haunted Desk theme.
- Backend, authentication, or cloud sync.
- Multi-user roles or permissions enforcement.
- Online booking from clients.
- Tax document generation or myDATA integration.
- Inventory or materials cost per job (beyond the existing amount field).

## Working rules

- Preserve existing localStorage records; never change key names or data shape without migrating old data.
- Keep all financial calculations intact: income sums only paid appointments; recurring expenses multiply across months; balance = income − expenses.
- UI language is Greek (el-GR); date and currency formatting uses `Intl` with the `el-GR` locale.
- Fix bugs with the smallest safe change; no unrequested refactors.
- Write all steering files, specs, and documentation in English.

# Donna — architecture notes

## Runtime

The app is a static single-page application. `npm run dev` serves it via Vite's dev server on `http://localhost:5173/`. `npm run build` produces a deployable `dist/` folder. There is no server process at runtime.

## Source layout

```
src/
  main.jsx      Entry point. Mounts <App />, registers service worker in PROD.
  App.jsx       Entire application: state, routing between tabs, all components.
  styles.css    All styles. No CSS framework.
public/
  sw.js         App-shell service worker (caches static assets for offline use).
  manifest.webmanifest  PWA manifest.
  donna.svg     App icon.
index.html      Vite HTML entry.
```

## State

All state lives in `useState` hooks inside `App`. Three arrays are persisted to localStorage on every change via `useEffect`:

| Key | Contents |
|-----|----------|
| `donna.appointments.v1` | Appointments: id, clientId, clientName, date (ISO), time, service, amount, paid, receiptIssued, status |
| `donna.clients.v1` | Clients: id, name, phone |
| `donna.expenses.v1` | Expenses: id, title, amount, date (ISO), recurring |

Demo data is seeded only when a key is absent from localStorage (first load on a fresh browser).

## Financial calculation logic

- **Income** — sum of `amount` on appointments where `paid === true` and `status !== "cancelled"`, filtered to the selected period.
- **Recurring expenses** — multiplied by the number of calendar months they overlap with the period (start date to period end, capped at 1 month minimum per overlap).
- **Balance** — income minus total expenses; labelled "προ φόρων" (pre-tax) throughout the UI.

Do not change these calculations without updating this document.

## Component map

All components are defined in `App.jsx`:

- `App` — root; holds all state and renders the active tab.
- `StatsPanel` — income / expenses / balance tile group; used on home, expenses, and stats tabs.
- `AppointmentCard` — single appointment row with pay-toggle and cancel button.
- `CalendarGrid` — monthly grid; dots indicate appointment presence.
- `ClientDetail` — client profile with visit history.
- `Modal` — backdrop + sheet used by the appointment and expense forms.

## What does not exist yet

The following are described in product docs but not implemented:

- Location field (business vs. client address) on appointments.
- Materials cost per job.
- Worker/secretary roles and permission enforcement.
- Cloud persistence or backend of any kind.
- Online client-facing booking flow.

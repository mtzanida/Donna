# Donna — architecture notes

## Runtime

Donna is a static, mobile-first single-page application built with React 18 and Vite 6. The app runs in the browser; it has no runtime server, API, database, authentication, or cloud sync. `npm run dev` starts Vite at `http://localhost:5173/`, and `npm run build` creates the deployable `dist/` directory.

In production, `src/main.jsx` registers the service worker from `public/sw.js`. The app manifest is `public/manifest.webmanifest`. The Halloween background is loaded from `public/halloween-bg.png` and applied through the `--halloween-background` CSS custom property.

## Source layout

```
src/
  main.jsx      Mounts <App />, sets the background image, registers the production service worker.
  App.jsx       Application state, bilingual strings, calculations, and all views/components.
  styles.css    Layout, responsive styling, and the Haunted Desk visual theme.
public/
  halloween-bg.png       Repeating Halloween background.
  donna.svg              App icon.
  sw.js                  App-shell service worker.
  manifest.webmanifest   PWA manifest.
index.html               HTML entry point, metadata, and font loading.
vite.config.js            Vite configuration with the React plugin.
```

All five application views—Home, Appointments, Clients, Expenses, and Stats—are rendered from `App.jsx`. The interface supports English and Greek; dates and euro amounts are formatted with `Intl` using `en-GB` or `el-GR`.

## State and persistence

Application state is held in React state inside `App`. Appointments, clients, expenses, language, and the user's display name are read from and written to browser `localStorage`. Demo records are used as the fallback when the corresponding key is absent.

| Key | Contents |
|-----|----------|
| `donna.appointments.v2` | Appointment records: `id`, `clientId`, `clientName`, `date` (ISO date), `time`, `service`, `amount`, `paid`, and `status` (for example, booked, completed, or cancelled). |
| `donna.clients.v2` | Client records: `id`, `name`, and `phone`. |
| `donna.expenses.v2` | Expense records: `id`, `title`, `amount`, `date` (ISO date), and `recurring`. |
| `donna.lang.v1` | Selected interface language (`en` or `el`). |
| `donna.user.v1` | User's display name for the welcome and greeting screens. |

The app does not synchronize records between browsers or devices. Clearing the browser's site data removes locally stored records.

## Financial calculations

- **Income** is the sum of amounts for paid appointments whose status is not cancelled, within the selected month or year-to-date period.
- **One-off expenses** count when their date falls within the selected period.
- **Recurring expenses** count once for each calendar month from their start date through the selected period's end.
- **Balance** is income minus expenses and is presented as pre-tax.

Keep these rules aligned with the implementation in `src/App.jsx` when changing the calculations.

## Main UI components

Components are defined in `src/App.jsx`:

- `App` — owns application state, navigation, persistence, and renders the active view.
- `StatsPanel` — income, expenses, and balance summary.
- `AppointmentCard` — appointment details, paid/unpaid status, and cancellation action.
- `CalendarGrid` — monthly calendar and appointment indicators.
- `ClientDetail` — client profile and appointment history.
- `Modal` — appointment and expense forms.

## Visual theme

The Haunted Desk styling is implemented in `src/styles.css`. It uses a dark warm-plum page, a locally bundled tiled Halloween background, plum surfaces, pumpkin-orange actions, ivory appointment and expense cards, and sage/amber paid-status chips. The CSS custom properties in `:root` are the source of truth for the current palette.

## Not implemented

- Backend, authentication, accounts, or cloud persistence.
- Online client-facing appointment booking.
- Worker/secretary roles or permission enforcement.
- Location fields or materials costs for appointments.
- Receipt issuance tracking or tax-document generation.

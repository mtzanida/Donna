# Donna

**Your business, in order.** A mobile-first appointment and business tracker for independent professionals, built with React and Vite.

**Status:** Browser-local prototype with fictional initial data. Records stay in the current browser and do not sync between users or devices.

## Architecture

```mermaid
flowchart TD
  Professional["Independent professional"] --> UI["React appointment and client screens"]
  UI --> Finance["Income, expenses and monthly summaries"]
  UI --> Storage["Browser localStorage"]
  Finance --> Storage
  Vite["Vite production build"] --> Browser["Static web app"]
  Browser --> UI
  Browser --> Cache["Service worker app-shell cache"]
```

## Start here

Run `npm install` followed by `npm run dev`; use `npm run build` for a production bundle. [src/App.jsx](src/App.jsx) contains appointment, client, payment and expense flows. The receipt checkbox is an internal record; the app does not issue receipts or submit tax documents. Product plans are in [docs/product-overview.md](docs/product-overview.md).

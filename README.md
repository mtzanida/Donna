# Donna

**Donna — Your business, in order.**

A mobile-first appointment and business tracker for independent professionals.

## First version

- Appointment calendar with month navigation and daily agenda
- Client list with appointment history and payment totals
- Appointment entry with price, paid status, and receipt-recorded checkbox
- One-off and recurring monthly expenses
- Month and year income, expenses, and balance summary
- Installable mobile web app (PWA shell)

No health notes or medical history fields are included.

## Run locally

```bash
npm install
npm run dev
```

## Data storage in this prototype

This first version stores records in the current browser's local storage. It is useful for trying the workflow with sample data, but records do not sync between devices or users and are not backed up to a server. Do not use it as a multi-device production system yet.

The AWS-backed version can follow once the core workflow is agreed. The current app does not issue receipts or transmit tax documents to myDATA. The receipt checkbox is only an internal record.

The initial browser data is fictional demo content.

# Falcon Practice

A personal delivery-invoice app for Falcon delivery drivers: log daily route
deliveries, then generate a monthly PDF invoice.

## What is this?

Each work day you log which routes you delivered, the title/copy counts for
each route, and whether it was a "full coverage" day. At month end, pick a
client and date range to preview and generate an invoice PDF.

## Getting started

```bash
git clone https://github.com/CyberRavi/falcon-practice.git
cd falcon-practice
npm install
npm run dev
```

This starts the backend (Express, http://localhost:4000) and frontend
(Vite, http://localhost:5173) together.

## Project structure

- `server/` — Express API + SQLite database (`better-sqlite3`)
- `client/` — React (Vite) frontend

## Tests

```bash
npm test
```

Runs the server's Vitest suite, covering the invoice calculation logic.

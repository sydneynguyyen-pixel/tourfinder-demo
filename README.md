# Tour Finder — Portfolio Demo

This is the **read-only portfolio/case-study build** of [Tour Finder](https://github.com/sydneynguyyen-pixel/tour-manager-search), a dashboard that surfaces ranked tour-management leads for an independent tour manager.

It's a standalone snapshot of the dashboard, meant for sharing this project in a portfolio — **not** the live production tool, and not connected to it in any way.

## What's different from the real app

- **Frozen data.** Everything shown (`public/viewer-snapshot/leads.json` and
  `public/viewer-snapshot/my-artists.json`) is a point-in-time copy, bundled
  as static files. There's no live fetch to GitHub or any backend — the data
  never changes unless this repo is manually updated and redeployed.
- **No write functionality.** This build has `VITE_VIEWER_MODE=true` baked in
  (see the committed `.env`), which hides or replaces every control that
  would otherwise write data somewhere: "Scan now" is a static note, My
  Artists has no add/edit/delete, Genre Preferences is a read-only ranked
  list, and there's no "Not interested" (dismiss) button. Bookmarking a lead
  still works, since it's purely local to your browser (`localStorage`) and
  never touches a server.
- **No server functions at all.** The real app's Netlify functions
  (`save-data`, `trigger-scan`) — which commit changes back to GitHub and
  trigger a scan — aren't part of this repo. There is nothing here that can
  write anywhere.
- A small banner at the top of every page makes it clear you're viewing a
  demo snapshot.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173). It comes up in
viewer mode automatically via the committed `.env`.

## Build

```bash
npm run build   # outputs a static dist/
npm run preview # serve the production build locally to sanity-check
```

## Deploy

Deploys as a static site — Netlify, out of the box, with the included
`netlify.toml` (`npm run build`, publish `dist`). No environment variables or
server functions to configure; `VITE_VIEWER_MODE=true` is already committed.

## Updating the snapshot

To refresh the demo data later, replace `public/viewer-snapshot/leads.json`
and `public/viewer-snapshot/my-artists.json` with a newer export and redeploy.

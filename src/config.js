// Configuration for where the dashboard loads leads data from.
//
// Dev (npm run dev): defaults to the REAL pipeline output. The Vite dev server
// serves automation/data/leads.json at /leads.json (see vite.config.js), read
// fresh each request, so re-running the pipeline shows up on the next refresh.
// Set VITE_USE_MOCK=true in a .env.local to fall back to the bundled mock.
//
// Prod (npm run build): fetches the live leads.json from the GitHub raw URL.
// Update GITHUB_RAW_URL with the real repo owner/name before deploying.

export const GITHUB_RAW_URL =
  'https://raw.githubusercontent.com/sydneynguyyen-pixel/tour-manager-search/main/automation/data/leads.json';

// Served in dev by the serve-real-leads plugin in vite.config.js.
export const LOCAL_LEADS_URL = '/leads.json';

// Same pattern, for the backend's enriched My Artists roster (see
// automation/enrich-my-artists.js + serve-my-artists in vite.config.js). Used
// by lib/myArtists.js's one-time seed to carry real image/genre/bio/tourHistory
// instead of bare names.
export const GITHUB_RAW_MY_ARTISTS_URL =
  'https://raw.githubusercontent.com/sydneynguyyen-pixel/tour-manager-search/main/automation/data/my-artists.json';
export const LOCAL_MY_ARTISTS_URL = '/my-artists.json';

// Same pattern, for the per-run scan summary (automation/src/scan-result.js)
// and its rolling history — written every run, including 0-new-lead ones, so
// the dashboard can show what a scan found even when the feed itself didn't
// change. See serve-scan-result / serve-scan-history in vite.config.js.
export const GITHUB_RAW_SCAN_RESULT_URL =
  'https://raw.githubusercontent.com/sydneynguyyen-pixel/tour-manager-search/main/automation/data/last-scan-result.json';
export const LOCAL_SCAN_RESULT_URL = '/last-scan-result.json';
export const GITHUB_RAW_SCAN_HISTORY_URL =
  'https://raw.githubusercontent.com/sydneynguyyen-pixel/tour-manager-search/main/automation/data/scan-history.json';
export const LOCAL_SCAN_HISTORY_URL = '/scan-history.json';

// Same pattern, for the neutral cross-artist Tour Announcements feed
// (automation/build-tour-announcements.js). Served in dev by the
// serve-tour-announcements plugin in vite.config.js.
export const GITHUB_RAW_TOUR_ANNOUNCEMENTS_URL =
  'https://raw.githubusercontent.com/sydneynguyyen-pixel/tour-manager-search/main/automation/data/tour-announcements.json';
export const LOCAL_TOUR_ANNOUNCEMENTS_URL = '/tour-announcements.json';

// Frozen, point-in-time copies for the portfolio/case-study "viewer mode" build
// (see VITE_VIEWER_MODE below) — bundled as static public/ assets rather than
// fetched live, so a portfolio visitor always sees the same curated snapshot
// regardless of what Matthew's real data does later. Same fetch-a-URL shape as
// LOCAL_LEADS_URL/LOCAL_MY_ARTISTS_URL above, just served from public/ instead
// of the dev-only Vite middleware, so every existing consumer (App.jsx's load(),
// lib/myArtists.js's fetchBackendMyArtists()) needs no changes at all.
export const VIEWER_SNAPSHOT_LEADS_URL = '/viewer-snapshot/leads.json';
export const VIEWER_SNAPSHOT_MY_ARTISTS_URL = '/viewer-snapshot/my-artists.json';
export const VIEWER_SNAPSHOT_TOUR_ANNOUNCEMENTS_URL = '/viewer-snapshot/tour-announcements.json';

const isDev = import.meta.env.DEV;

// Dev points at real pipeline data by default; opt back into the bundled mock
// with VITE_USE_MOCK=true (e.g. to work on the UI without a pipeline run).
const useMock = import.meta.env.VITE_USE_MOCK === 'true';

// Build-time flag for the read-only portfolio/case-study deployment — a
// second, separate Netlify site (never a toggle on Matthew's live site) built
// with VITE_VIEWER_MODE=true. Drives which data this build reads (frozen
// snapshot below, instead of live GitHub data) and which write-capable
// controls the UI hides (see each component's own viewerMode check: ScanNow,
// MyArtists' add/edit/delete, GenrePreferences' drag-reorder, DismissButton —
// anything that round-trips through the save-data/trigger-scan Netlify
// functions to commit to GitHub). Bookmark stays active everywhere — it's
// pure localStorage with no backend call (see lib/savedArtists.js).
export const viewerMode = import.meta.env.VITE_VIEWER_MODE === 'true';

export const config = {
  isDev,
  viewerMode,
  // When null, App.jsx falls back to the imported mock JSON (no fetch).
  leadsUrl: viewerMode
    ? VIEWER_SNAPSHOT_LEADS_URL
    : isDev
      ? (useMock ? null : LOCAL_LEADS_URL)
      : GITHUB_RAW_URL,
  // When null, the My Artists seed falls back to bare names (no enrichment).
  myArtistsUrl: viewerMode
    ? VIEWER_SNAPSHOT_MY_ARTISTS_URL
    : isDev
      ? (useMock ? null : LOCAL_MY_ARTISTS_URL)
      : GITHUB_RAW_MY_ARTISTS_URL,
  // When null, scan-result consumers treat it as "no scan has run yet" — true
  // by construction in viewer mode, since there's no live scan concept there.
  scanResultUrl: viewerMode ? null : isDev ? (useMock ? null : LOCAL_SCAN_RESULT_URL) : GITHUB_RAW_SCAN_RESULT_URL,
  scanHistoryUrl: viewerMode ? null : isDev ? (useMock ? null : LOCAL_SCAN_HISTORY_URL) : GITHUB_RAW_SCAN_HISTORY_URL,
  // Viewer mode reads a curated frozen snapshot of the Tour Announcements feed
  // (public/viewer-snapshot/tour-announcements.json); live builds fetch GitHub raw.
  tourAnnouncementsUrl: viewerMode
    ? VIEWER_SNAPSHOT_TOUR_ANNOUNCEMENTS_URL
    : isDev
      ? (useMock ? null : LOCAL_TOUR_ANNOUNCEMENTS_URL)
      : GITHUB_RAW_TOUR_ANNOUNCEMENTS_URL,
  // Auto-refetch interval (ms). Per earlier decision: no manual refresh button.
  // Left as-is in viewer mode too — refetching a static local file every 30s
  // costs nothing and needs no special-casing.
  refreshIntervalMs: 30_000,
};

# Waved (`singlefile.html`)

A self-contained, single-file client-side web proxy packaged into a single HTML file (`singlefile.html`). Because all runtime dependencies are bundled and decompressed in the browser, it can run directly from `file://`, `about:blank`, or any static host/CDN without requiring a dedicated web server or Service Worker.

## Files

- `singlefile.html` — The complete standalone application (UI, embedded compressed transports, JS rewriter, and runtime).
- `main.html` — Lightweight cached launcher that fetches and caches `singlefile.html` via jsDelivr with ETag update checks.
- `README.md` — Documentation explaining how it works.

## How It Works

### 1. Standalone Architecture (No Service Worker Required)
When hosted over HTTPS with a Service Worker available, `singlefile.html` can bootstrap a standard Scramjet Controller. When opened locally (`file://`, `about:blank`, `blob:`, or static hosting without a Service Worker), it automatically runs its built-in **standalone Wisp runtime**:

1. The host page fetches target HTML through a Wisp relay.
2. `prepareHtmlForDocument()` parses and rewrites the HTML, scripts, stylesheets, links, forms, and media attributes.
3. The prepared document is rendered inside an isolated `blob:` iframe connected back to the host via a private `MessageChannel` (`hostPort` ↔ `guestPort`).
4. A guest bootstrap script intercepts navigation, `fetch`, `XMLHttpRequest`, `WebSocket`, cookies, `localStorage`/`sessionStorage`, and `IndexedDB` so sites run inside the virtual origin seamlessly.

### 2. Dual-Lane EpoxyTransport + Multi-Wisp Failover
- **Embedded EpoxyTransport:** A gzipped, base64-encoded WebAssembly build of `EpoxyTransport` (Hyper + rustls) is decompressed on startup using the browser's `DecompressionStream` API.
- **Dual Lanes:** Traffic is split across two Wisp WebSocket lanes:
  - **`fast` lane:** HTML documents, stylesheets, scripts, and API/XHR requests.
  - **`bulk` lane:** Images, fonts, hover prefetches, and large media streams.
- **Automatic Failover:** On startup and whenever a socket drops or fails mid-session, the runtime probes its primary Wisp endpoint first and automatically fails over across backup Wisp relays (putting failed endpoints on a 60-second cooldown before retrying).

### 3. Parallel Off-Main-Thread Scramjet JS Rewriting
- An embedded gzipped build of **Scramjet** (oxc WASM JS rewriter) is decompressed once and loaded into a pool of **2–4 Blob Web Workers** (sized to `clamp(hardwareConcurrency - 1, 2, 4)`), pre-warming WASM compilation off the main thread during startup.
- Inline and external scripts (including ES modules) are dispatched through an idle-first work queue so scripts rewrite in parallel across CPU cores without blocking rendering or Wisp I/O, with automatic worker respawn and main-thread fallback if Blob Workers are unavailable.

### 4. Instant Frame-1 CSS Capture & Preloading
- **Inline First-Paint CSS:** External `<link rel="stylesheet">` tags (up to 16 per page) are fetched in parallel as soon as the HTML arrives and inlined directly into `<style>` tags before the iframe is written (with a 400ms wait budget; ~0ms on cache hits). Inline `<style>` rules also remain active on Frame 1 while external `url(...)`, `@font-face`, and `@import` assets hydrate asynchronously in the background.
- **Preload Harvesting:** `<link rel="preload">` and `<link rel="modulepreload">` hints are harvested to warm critical scripts, styles, fonts, and images early.
- **Above-the-Fold & Link Prefetching:** The first 12 `<img>` tags are pre-warmed on the `bulk` lane during HTML prep, and links are prefetched on hover (55ms) and immediately on `pointerdown`—including pre-warming stylesheets referenced by prefetched HTML pages.

### 5. Priority Request Scheduler & Two-Tier Cache
- **Scheduler:** Runs up to 64 concurrent subresource requests while capping low-priority traffic at 44 slots so high-priority CSS, JS, and API requests always have 20 reserved fast-track slots.
- **Two-Tier Cache:** Static assets (JS, CSS, fonts, images, WASM, CDN bundles) are cached in a **96 MB RAM LRU cache** backed by a **240 MB persistent IndexedDB cache** (`waved_proxy_cache_v1`) so repeat visits load near-instantly.
- **Zero-ms Noise Filtering:** Common ad, telemetry, and analytics endpoints are short-circuited locally instead of consuming Wisp streams.

## Usage

- **Run locally:** Download `singlefile.html` and open it directly in a modern Chromium-based browser (or any browser supporting `DecompressionStream` and WebAssembly).
- **Debug overlay:** Append `?debug=1` to the URL (or set `window.__WAVED_DEBUG = true`) to view live request, cache, and Wisp failover telemetry.

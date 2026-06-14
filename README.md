# pipilot-bridge

The live‑preview bridge for the **PiPilot** AI app builder, served free over the
[jsDelivr](https://www.jsdelivr.com/) CDN.

```html
<script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js"></script>
```

## What it does

The builder embeds the one‑line `<script src>` above into every project's HTML
`<head>`. Inside the builder's preview iframe the script gives the builder
(parent window) "eyes and hands" inside the running app over `postMessage`:

- **Console + error capture** — forwards `console.*`, uncaught errors, and
  unhandled rejections to the builder (and keeps a queryable ring buffer).
- **DOM read** + **screenshots** (via the bundled `html-to-image`, so modern
  CSS like Tailwind v4 `oklch()` renders correctly).
- **Accessibility snapshot** — a Playwright‑style role/name tree with stable
  `[ref=eN]` handles.
- **Real user interactions** — click, fill, press key, scroll, hover.
- **Power tools** — `waitFor`, `navigate`, `selectOption`, `check`, `getText`,
  `queryAll`, `highlight`, `network` (fetch/XHR log), `storage`
  (localStorage/sessionStorage/cookies), `perf`, `a11yScan`, and an `evaluate`
  escape hatch.

It **only activates inside an iframe** (`parent !== window`). In a deployed /
standalone page it is an immediate no‑op — zero overhead in production.

## Building

`pipilot-bridge.js` = the [`html-to-image`](https://github.com/bubkoo/html-to-image)
UMD bundle + `bridge-core.js`, concatenated. The canonical source lives in the
PiPilot builder repo under `builder-src/bridge/`.

After updating, purge the jsDelivr cache:

```
https://purge.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js
```

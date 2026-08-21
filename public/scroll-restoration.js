// Stops the browser from restoring a previous scroll offset on
// reload/back-forward navigation. Must run this early — as plain,
// synchronous JS loaded before anything else — because by the time
// React mounts and any of its own effects can run, the browser has
// often already applied its own restored scroll position for THIS
// load using the old default ('auto'). Setting this here, before
// that happens, is what actually stops the page from loading partway
// down instead of at the very top.
//
// Lives in its own file (referenced from `index.html` via
// `<script src="/scroll-restoration.js">`) instead of an inline
// `<script>` block so the site's Content-Security-Policy can require
// `script-src 'self'` with no `'unsafe-inline'` exception — see the
// "Seguridad" section in README.md.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

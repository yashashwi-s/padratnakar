# Download fallback — November 19, 2026

`/download` now serves a small standalone page with the supplied Pad Ratnakar logo, a white background, and two clearly labeled links: Apple App Store on light gray, Android Google Play on light green. Both platform logos are local Bootstrap Icons SVGs; their MIT notice is retained alongside them.

Recognized Android phones attempt to open Google Play using its native intent. When the browser declines the automatic launch, the intent returns to `/download?manual=1`, which keeps the two choices visible without retrying. A manual Android tap targets Play with the public HTTPS listing as its fallback. Apple phones and touch-enabled iPad desktop mode attempt the App Store scheme. Desktop, unknown browsers and JavaScript-disabled browsers retain the ordinary HTTPS store links. Browser/phone settings still control whether external apps open; automatic opening is not guaranteed.

Vercel serves `/download` as HTML rather than redirecting it off-site; `/download/` and `/download/index.html` remain supported. The page is uncacheable and excluded from the reader service worker's precache and navigation fallback. Local Vite development/preview serves the same page. No native package update is needed for existing shared download URLs.

The deployment stage copies the previously verified production snapshot `dpl_Ec4oKHkNUv7RPy1spzFNcRWh5c43` from `output/web/audio-packets-2026-11-13/`. All 3,383 existing content files remain byte-identical; only routing configuration changes and the four download-page files are added. Reader assets, service workers, published audio catalogue/sidecars and APK remain unchanged.

Validation: `npm ci`, the full required project check (384 JavaScript tests, corpus/layout validation, 55 review tests, 25 extraction tests and 11 audio-preparation tests), and focused download regressions pass. The first sandboxed run exposed a Swift compiler-cache permission restriction and a test matcher that did not accept formatted HTML; those were resolved and the full check passed. Final logo/color edits pass the focused regressions and phone-width visual inspection. Physical-phone store handoff has not been tested.

Deployment, staged-file hashes, live HTTP verification and screenshot evidence are retained under ignored `output/download-fallback-2026-11-19/`. The Git commit contains only download-page implementation, relevant routing/service-worker configuration, focused regressions and documentation, preserving unrelated owner work in the checkout.

Browser behavior reference: [Chrome's Android intent documentation](https://developer.chrome.com/docs/android/intents).

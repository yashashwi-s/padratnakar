// Load the prepared reader in a simulated Android environment. No network or real media.
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const dir = pathToFileURL(process.argv[2] + "/");
const { window: w } = new JSDOM(
  readFileSync(new URL("index.html", dir), "utf8"),
  { url: "https://localhost/#/pad-ratnakar/48", pretendToBeVisual: true },
);
w.SVGElement.prototype.getComputedTextLength = function () {
  return this.textContent.length * 10;
};
w.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 25 });
w.scrollTo = (top, y) => {
  w.scrollY = top?.top ?? y ?? 0;
};
w.matchMedia = () => ({
  matches: false,
  addEventListener() {},
  removeEventListener() {},
});
w.ResizeObserver = class {
  observe() {}
  disconnect() {}
  unobserve() {}
};
w.document.fonts = {
  ready: Promise.resolve(),
  load: async () => [],
  check: () => true,
  addEventListener() {},
  removeEventListener() {},
};
w.HTMLMediaElement.prototype.load = w.HTMLMediaElement.prototype.pause =
  () => {};
w.HTMLMediaElement.prototype.play = () => Promise.resolve();
w.HTMLCanvasElement.prototype.getContext = () => ({
  measureText: (s) => ({ width: s.length * 10 }),
});
for (let k of [
  "window",
  "navigator",
  "document",
  "localStorage",
  "sessionStorage",
  "location",
  "history",
  "Element",
  "HTMLElement",
  "Node",
  "Event",
  "CustomEvent",
  "PopStateEvent",
  "MouseEvent",
  "MutationObserver",
  "Image",
  "Audio",
  "getComputedStyle",
  "ResizeObserver",
  "requestAnimationFrame",
  "cancelAnimationFrame",
  "matchMedia",
  "KeyboardEvent",
  "SVGElement",
])
  Object.defineProperty(globalThis, k, { value: w[k], configurable: true });
globalThis.fetch = async () => new Response(null, { status: 404 });
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const tick = (ms = 65) => new Promise((resolve) => setTimeout(resolve, ms));
const click = async (s) => {
  const el = typeof s === "string" ? $(s) : s;
  assert(el, String(s));
  el.click();
  await tick();
};
const orig = w.document.head.appendChild.bind(w.document.head);
w.document.head.appendChild = (node) => {
  let x = orig(node);
  setTimeout(() => node.dispatchEvent(new Event("load")), 1);
  return x;
};
let onBack;
globalThis.androidBridge = w.androidBridge = {};
globalThis.Capacitor = w.Capacitor = {
  PluginHeaders: [
    {
      name: "App",
      methods: [
        { name: "addListener", rtype: "callback" },
        { name: "getLaunchUrl", rtype: "promise" },
        { name: "removeListener", rtype: "promise" },
      ],
    },
  ],
  nativePromise: async () => null,
  nativeCallback: (plugin, method, args, fn) => {
    if (args.eventName === "backButton") onBack = fn;
    return "id";
  },
};
await import(new URL("assets/index-BMxiobYl.js", dir));
await tick(500);
const hamburger = $(".menu-toggle");
assert(hamburger);
const reader = $(".reader-surround");
w.scrollY = 285;
const len = history.length;

// 1. Menu open/close, animation classes, focus, Escape, outside tap, Android back
await click(hamburger);
assert.equal(hamburger.getAttribute("aria-expanded"), "true");
assert.equal(hamburger.getAttribute("aria-label"), "वापस");
assert.equal(all(".menu-toggle path").length, 3);
assert($(".pr-menu.is-open"));
assert.deepEqual(
  all(".pr-menu button").map((el) => el.textContent),
  ["पद-संग्रह", "पुस्तकें", "श्रवण", "Videos"],
);
assert($(".bottom-nav .saved-nav"));
assert.equal(reader.inert, true);
assert.equal(document.activeElement, hamburger);
await click(hamburger);
assert.equal(hamburger, $(".menu-toggle"));
assert.equal(reader, $(".reader-surround"));
assert.equal(w.scrollY, 285);
assert.equal(hamburger.getAttribute("aria-expanded"), "false");
assert(!$(".pr-menu.is-open"));
assert.equal(history.length, len);
assert.equal(reader.inert, false);
await click(hamburger);
await click(".pr-shade");
assert(!$(".pr-menu.is-open"));
await click(hamburger);
w.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
await tick();
assert(!$(".pr-menu.is-open"));
await click(hamburger);
assert(onBack);
onBack();
await tick();
assert(!$(".pr-menu.is-open"));
assert(!$(".exit-dialog"));
console.log("Menu open/close, Escape, outside tap, and Android back passed");

// 2. First page jump & return
await click(".pr-jump");
assert(location.href.endsWith("/1"));
await click(".pr-jump");
assert(location.href.endsWith("/48"));
assert.equal(w.scrollY, 285);

// 3. Pad-Sangrah n x 2 cover grid + dynamic header title on Page 1
await click('[aria-label="संग्रह देखें"]');
const sangrahCards = all(".pr-grid .pr-book");
assert(sangrahCards.length >= 8, "Expected n x 2 pad-sangrah cover grid");
assert(sangrahCards.some((el) => el.textContent.includes("प्रियतम काव्य")));
assert(!document.body.textContent.includes("जय जय प्रियतम"));

// Open Shodash Geet on Page 1 and verify dynamic header title!
await click(sangrahCards.find((el) => el.textContent.includes("षोडशगीत")));
assert.equal($(".brand-wordmark span")?.textContent, "षोडशगीत");
assert($(".brand-wordmark span.pr-volume"));
console.log("Dynamic header on Shodash Geet Page 1 passed");

// Open Priyatam Kavya on Page 1 and verify dynamic header title!
await click('[aria-label="संग्रह देखें"]');
await click(
  all(".pr-grid .pr-book").find((el) =>
    el.textContent.includes("प्रियतम काव्य"),
  ),
);
assert(location.hash.includes("/jai-jai-priyatam/"));
assert.equal($(".brand-wordmark span")?.textContent, "प्रियतम काव्य");
console.log("Dynamic header on Priyatam Kavya Page 1 passed");

// 4. Books n x 2 cover grid + book detail
await click(".menu-toggle");
await click(all(".pr-menu button")[1]);
assert.equal($(".pr-heading h1")?.textContent, "पुस्तकें");
assert.equal(all(".pr-grid .pr-book").length, 46);
await click(".pr-grid .pr-book");
assert($(".pr-book-detail"));
await click(".pr-heading button");
assert(!$(".pr-book-detail"));
await click(".pr-heading button");
assert($(".menu-toggle"));
console.log("Books n x 2 cover grid and detail passed");

// 5. Shravan: 2 options -> full pad list (with lyric search!) -> Audio Player + Lyrics toggle + Android Back step-by-step
const typeSearch = async (val) => {
  const input = $(".pr-find input");
  assert(input, "Expected search input");
  const setter = Object.getOwnPropertyDescriptor(
    w.HTMLInputElement.prototype,
    "value",
  ).set;
  setter.call(input, val);
  input.dispatchEvent(new w.Event("input", { bubbles: true }));
  await tick();
};

await click(".menu-toggle");
await click(all(".pr-menu button")[2]);
assert.equal($(".pr-heading h1")?.textContent, "श्रवण");
const choices = all(".pr-listen-choices .pr-book");
assert.equal(choices.length, 2);
assert(choices[0].textContent.includes("पद रत्नाकर"));
assert(choices[1].textContent.includes("षोडशगीत"));

// Check Pad Ratnakar full list + lyric search ("दोउ चातक" -> Pad 1)
await click(choices[0]);
assert.equal($(".pr-heading h1")?.textContent, "पद रत्नाकर");
assert(all(".pr-pad-row").length >= 80);
await typeSearch("दोउ चातक");
assert(
  all(".pr-pad-row").some((el) => el.textContent.includes("दोउ चकोर")),
  "Lyric search should find Pad 1 by verse text",
);
await click(".pr-pad-row");
assert($(".pr-player-shell"));
assert($(".pr-player-art"));
assert.equal(
  $(".pr-seek").disabled,
  true,
  "Seek disabled until duration loads",
);

// Toggle Lyrics + 1.25x speed, advance to next pad, and confirm both persist!
await click(all(".pr-tool-btn")[0]);
assert($(".pr-lyrics"));
assert($(".pr-lyrics-stanza"));
await click(all(".pr-tool-btn")[1]);
assert.equal(all(".pr-tool-btn")[1].textContent, "1.25×");
await click('[aria-label="अगला पद"]');
assert($(".pr-lyrics"), "Lyrics view should persist across next track");
assert.equal(
  all(".pr-tool-btn")[1].textContent,
  "1.25×",
  "Playback speed should persist across next track",
);

// Hardware Android Back from player -> pad list (preserving query!) -> picker -> reader
onBack();
await tick();
assert(all(".pr-pad-row").length >= 1, "Hardware back returns to pad list");
assert.equal($(".pr-find input").value, "दोउ चातक", "Search query preserved");
onBack();
await tick();
assert.equal(
  all(".pr-listen-choices .pr-book").length,
  2,
  "Second back returns to picker",
);

// Check Shodash Geet full list (18 items) + distinct opening lines + lyric search ("तुम मम जीवन")
await click(all(".pr-listen-choices .pr-book")[1]);
assert.equal($(".pr-heading h1")?.textContent, "षोडशगीत");
assert.equal(all(".pr-pad-row").length, 18);
assert(
  all(".pr-pad-row")[1].textContent.includes("राधिके! तुम मम जीवन-मूल।"),
  "Shodash Geet rows should show distinct opening verse line",
);
await typeSearch("तुम मम जीवन");
assert(
  all(".pr-pad-row").some((el) =>
    el.textContent.includes("राधिके! तुम मम जीवन-मूल।"),
  ),
  "Shodash lyric search should match opening verse",
);
await click(all(".pr-pad-row")[0]);
assert($(".pr-player-shell"));
assert($(".pr-lyrics-stanza"));
// Escape also steps back cleanly one level at a time
w.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
await tick();
assert(all(".pr-pad-row").length >= 1, "Escape from player returns to list");
onBack();
await tick();
assert.equal(all(".pr-listen-choices .pr-book").length, 2);
onBack();
await tick();
assert($(".menu-toggle"), "Back from shelf root returns to reader");
console.log(
  "Shravan 2-option picker, lyric search, audio player persistence, and Android back passed",
);

// 6. Videos screen (English label)
await click(".menu-toggle");
await click(all(".pr-menu button")[3]);
assert.equal($(".pr-heading h1")?.textContent, "Videos");
assert(all(".pr-line").length > 0);
await click(".pr-heading button");
assert($(".menu-toggle"));
console.log("Videos screen passed");

w.close();
console.log("All smoke tests passed");
process.exit(0);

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
await click(hamburger);
assert.equal(hamburger.getAttribute("aria-expanded"), "true");
assert.equal(hamburger.getAttribute("aria-label"), "वापस");
assert.equal(all(".menu-toggle path").length, 3);
assert.deepEqual(
  all(".pr-menu button").map((el) => el.textContent),
  ["पद-संग्रह", "पुस्तकें", "श्रवण", "वीडियो"],
);
assert($(".bottom-nav .saved-nav"));
assert.equal(reader.inert, true);
assert.equal(document.activeElement, hamburger);
await click(hamburger);
assert.equal(hamburger, $(".menu-toggle"));
assert.equal(reader, $(".reader-surround"));
assert.equal(w.scrollY, 285);
assert.equal(hamburger.getAttribute("aria-expanded"), "false");
assert.equal(history.length, len);
assert.equal(reader.inert, false);
await click(hamburger);
await click(".pr-shade");
assert(!$(".pr-menu"));
await click(hamburger);
w.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
await tick();
assert(!$(".pr-menu"));
await click(hamburger);
assert(onBack);
onBack();
await tick();
assert(!$(".pr-menu"));
assert(!$(".exit-dialog"));
console.log("Android back event passed");
console.log("open, close, focus, scroll, outside, Escape passed");
await click(".pr-jump");
assert(location.href.endsWith("/1"));
await click(".pr-jump");
assert(location.href.endsWith("/48"));
assert.equal(w.scrollY, 285);
await click('[aria-label="संग्रह देखें"]');
assert(
  all(".pr-line").some((el) => el.textContent.startsWith("प्रियतम काव्य")),
);
assert(!document.body.textContent.includes("जय जय प्रियतम"));
await click(
  all(".pr-line").find((el) => el.textContent.startsWith("प्रियतम काव्य")),
);
assert(location.hash.includes("/jai-jai-priyatam/"));
for (let i of [1, 2, 3]) {
  await click(".menu-toggle");
  await click(all(".pr-menu button")[i]);
  console.log("screen", $(".pr-heading")?.textContent, all(".pr-line").length);
  assert(all(".pr-line").length > 0);
  if (i === 1) {
    assert.equal(all(".pr-line").length, 46);
    await click(".pr-line");
    assert($(".pr-scroll article"));
    await click(".pr-heading button");
    assert(!$(".pr-scroll article"));
  }
  await click(".pr-heading button");
  assert($(".menu-toggle"));
}
w.close();
console.log("Menu smoke test passed");
process.exit(0);

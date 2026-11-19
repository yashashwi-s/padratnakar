import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const config = JSON.parse(read("../vercel.json"));
const page = read("../public/download/index.html");
const script = page.match(/<script>([\s\S]*?)<\/script>/)[1];
const playStore =
  "https://play.google.com/store/apps/details?id=org.padratnakar.reader";
const appStore = "https://apps.apple.com/app/pad-ratnakar/id6822623828";

function openDownload(
  userAgent,
  { search = "", maxTouchPoints = 0, blocked = false } = {},
) {
  const links = { apple: { href: appStore }, android: { href: playStore } };
  const attempts = [];
  runInNewContext(script, {
    navigator: { userAgent, maxTouchPoints },
    location: {
      href: `https://padratnakar.vercel.app/download${search}`,
      assign(url) {
        attempts.push(url);
        if (blocked) throw new Error("Automatic app launching blocked");
      },
    },
    document: { getElementById: (id) => links[id] },
    URL,
    encodeURIComponent,
  });
  return { links, attempts };
}

test("download always serves the two store links, including without JavaScript", () => {
  const links = [
    ...page.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a\s*>/g),
  ];
  assert.equal(links.length, 2);
  assert.equal(links[0][1], appStore);
  assert.equal(links[1][1], playStore);
  assert.match(links[0][2], /Apple/);
  assert.match(links[1][2], /Android/);
  assert.match(links[0][2], /src="\/download\/apple\.svg"/);
  assert.match(links[1][2], /src="\/download\/android\.svg"/);
  assert.match(page, /If the store doesn’t open/);
  assert.ok(
    !config.redirects.some(({ source }) => source === "/download/:path*"),
  );
  assert.ok(
    config.rewrites.some(
      ({ source, destination }) =>
        source === "/download" && destination === "/download/index.html",
    ),
  );
  assert.ok(
    config.redirects.some(
      ({ source, destination, permanent }) =>
        source === "/download/" &&
        destination === "/download" &&
        permanent === false,
    ),
  );
  const { headers } = config.headers.find(
    ({ source }) => source === "/download/:path*",
  );
  assert.ok(
    headers.some(
      ({ key, value }) => key === "Cache-Control" && value === "no-store",
    ),
  );
});

test("Android tries native Play with a non-looping download-page fallback", () => {
  const { attempts, links } = openDownload(
    "Mozilla/5.0 (Linux; Android 15; Pixel 9)",
  );
  assert.equal(attempts.length, 1);
  assert.match(
    attempts[0],
    /^intent:\/\/details\?id=org\.padratnakar\.reader#Intent;scheme=market;package=com\.android\.vending;/,
  );
  assert.ok(
    attempts[0].includes(
      encodeURIComponent("https://padratnakar.vercel.app/download?manual=1"),
    ),
  );
  assert.ok(links.android.href.includes(encodeURIComponent(playStore)));
  assert.equal(links.apple.href, appStore);
  const manual = openDownload("Android", { search: "?manual=1" });
  assert.equal(manual.attempts.length, 0);
  assert.ok(
    manual.links.android.href.startsWith("intent://"),
    "A real tap can retry Play",
  );
});

test("blocked app opening leaves the store choices available", () => {
  for (const userAgent of ["Android", "iPhone"]) {
    const { links, attempts } = openDownload(userAgent, { blocked: true });
    assert.equal(attempts.length, 1);
    assert.equal(links.apple.href, appStore);
    assert.ok(links.android.href.includes("org.padratnakar.reader"));
  }
});

test("Apple phones and iPad desktop mode try the App Store; other devices keep the page", () => {
  for (const userAgent of ["iPhone", "iPad", "iPod"]) {
    assert.deepEqual(openDownload(userAgent).attempts, [
      "itms-apps://apps.apple.com/app/pad-ratnakar/id6822623828",
    ]);
  }
  assert.equal(
    openDownload("Macintosh", { maxTouchPoints: 5 }).attempts.length,
    1,
  );
  for (const userAgent of [
    "Windows",
    "Linux",
    "Macintosh",
    "WhatsApp/2.0",
    "",
  ]) {
    const { links, attempts } = openDownload(userAgent);
    assert.equal(attempts.length, 0);
    assert.equal(links.apple.href, appStore);
    assert.equal(links.android.href, playStore);
  }
});

test("dev and preview serve the fallback for every supported download URL and user agent", () => {
  const vite = read("../vite.config.js");
  const pluginSource = vite.slice(
    vite.indexOf("function informationPages()"),
      vite.indexOf("\nfunction ", vite.indexOf("function informationPages()") + 1),
  );
  const plugin = runInNewContext(`${pluginSource}\ninformationPages()`, {
    URL,
  });
  for (const configure of [
    plugin.configureServer,
    plugin.configurePreviewServer,
  ]) {
    let middleware;
    configure({
      middlewares: {
        use: (handler) => {
          middleware = handler;
        },
      },
    });
    for (const path of [
      "/download",
      "/download/",
      "/download/index.html",
      "/download?from=share",
      "/download?manual=1",
    ]) {
      for (const userAgent of ["Android", "iPhone", "Windows", ""]) {
        const request = { url: path, headers: { "user-agent": userAgent } };
        let nextCalled = false;
        middleware(
          request,
          {
            setHeader(name, value) {
              assert.equal(name, "Cache-Control");
              assert.equal(value, "no-store");
            },
          },
          () => {
            nextCalled = true;
          },
        );
        assert.equal(
          request.url,
          `/download/index.html${new URL(path, "http://localhost").search}`,
        );
        assert.ok(
          nextCalled,
          "Static HTML must be served instead of an off-site redirect",
        );
      }
    }
  }
});

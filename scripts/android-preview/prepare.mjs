// Temporary adapter for the November static export. Never target the web site or stable APK.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, cpSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (path) => readFileSync(path, "utf8");
const [source, stage] = process.argv.slice(2);
assert(
  source && stage,
  "Expected verified reader export and isolated preview build directory",
);
assert.notEqual(resolve(stage), resolve(root));
assert.equal(
  JSON.parse(read(join(stage, "capacitor.config.json"))).appId,
  "org.padratnakar.reader.preview",
);
assert.match(
  read(join(stage, "android/app/build.gradle")),
  /applicationId "org\.padratnakar\.reader\.preview"/,
);
const output = join(stage, "dist");
assert(!existsSync(output), "Prepare a clean staging folder");
const appPath = "assets/App-CCru7tKg.js";
const streamPath = "assets/StreamingAudioTransport-CNjm6UKy.js";
function verified(path, sha) {
  const value = read(join(source, path));
  assert.equal(createHash("sha256").update(value).digest("hex"), sha, path);
  return value;
}
function once(text, match, replacement) {
  assert.equal(text.split(match).length, 2, match);
  return text.replace(match, () => replacement);
}
let index = verified(
  "index.html",
  "233025d6aaeee5575b87392835fb11f072493ac40e036092004620cb4c8b1fb1",
);
let app = verified(
  appPath,
  "16d3be8c94b36ae29152fd01c36c1029ec59361544f4e822ff49817ec31d0284",
);
let stream = verified(
  streamPath,
  "d9591cc02f9336c479551de793503a726a4358430e3e24ab4aae65362bda6997",
);
const menu = read(join(root, "src/components/reader-menu.js"));
const books = read(join(root, "src/components/books.json"));
const bridge = menu.replace(/^import .+;$/gm, "");
assert(!bridge.includes("import "));
const readerModule = `import {u as react} from "./index-BMxiobYl.js";
const React=react();
const catalog=${books};
${read(join(root, "src/lib/search.js")).split("function phonetic(")[0]}
${bridge}`;
app = once(
  app,
  "function _e(){i===`menu`||i===`collections`?history.back():K(`menu`)}",
  "const prUI=useReaderMenu({view:i,route:n,collections:_,resume:key=>Zr(li(),key,$),navigate:K,open:q,first:te,number:b,shodash:T,hymns:f,shodashAudio:$t,streamingCatalogue:Hn,resolveTrack:Dn,icon:name=>(0,Z.jsx)(Q,{name})});",
);
app = once(
  app,
  '(0,Z.jsx)(`button`,{className:`header-action`,"aria-label":`संग्रह खोलें`,"aria-expanded":i===`menu`||i===`collections`,onClick:_e,children:(0,Z.jsx)(Q,{name:`menu`})})',
  "prUI.menuButton",
);
app = once(
  app,
  "(0,Z.jsx)(`header`,{className:`app-header`",
  "!prUI.shelf&&(0,Z.jsx)(`header`,{className:`app-header`",
);
app = once(
  app,
  "i===`reader`&&(0,Z.jsxs)(Z.Fragment",
  "prUI.menu,i===`reader`&&(0,Z.jsxs)(Z.Fragment",
);
app = once(
  app,
  "onClick:_e,children:(0,Z.jsx)(Q,{name:`flower`})",
  'onClick:()=>prUI.select("menu"),children:(0,Z.jsx)(Q,{name:`flower`})',
);
app = once(
  app,
  "(0,Z.jsx)(`span`,{className:`topline-collection`,children:z?T.title:B?.title||`पद रत्नाकर`})",
  "prUI.firstButton||(prUI.pageLabel?(0,Z.jsx)(`span`,{className:`topline-collection`,children:prUI.pageLabel}):null)",
);
app = once(
  app,
  "backButton`,()=>{F?",
  "backButton`,()=>{prUI.expanded?prUI.close():prUI.back()?void 0:F?",
);
app = once(app, "},[i,F]),", "},[i,F,prUI.expanded,prUI.close,prUI.back]),");
app = once(
  app,
  "e.key===`Escape`&&history.back()",
  "e.key===`Escape`&&!prUI.back()&&history.back()",
);
app = once(app, "filter(Boolean).join(` · `)", "filter(Boolean).join(` — `)");
app = once(
  app,
  'onClick:xe,children:(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:`पद रत्नाकर`})',
  'onClick:xe,children:(0,Z.jsx)(`span`,{"aria-hidden":`true`,className:prUI.headerIsVolume?"pr-volume":"",children:prUI.headerTitle})',
);
const start = app.indexOf("(i===`menu`||i===`collections`)&&");
const end = app.indexOf(",(0,Z.jsx)(`div`,{className:`reader-toast ");
assert(start > 0 && end > start);
app = app.slice(0, start) + "prUI.shelf" + app.slice(end);
// This shell predates the Android streaming plugin. Select the existing foreground
// audio controllers only, leaving native routes, downloads and sharing unchanged.
const webAudio = (s) =>
  s
    .replaceAll("e.isNativePlatform()", "false")
    .replaceAll("e.getPlatform()", '"web"');
const begin = app.indexOf("function Kn("),
  after = app.indexOf("function qn(", begin);
assert(begin > 0 && after > begin);
app =
  app.slice(0, begin) + webAudio(app.slice(begin, after)) + app.slice(after);
stream = webAudio(stream);
index = once(
  index,
  "</head>",
  '<link rel="stylesheet" href="/assets/reader-menu.css"></head>',
);
cpSync(source, output, { recursive: true });
cpSync(join(root, "public/covers"), join(output, "covers"), {
  recursive: true,
});
const write = (path, text) => writeFileSync(join(output, path), text);
write("index.html", index);
write(
  "assets/reader-menu.css",
  read(join(root, "src/components/reader-menu.css")),
);
write("assets/reader-menu.js", readerModule);
write(
  appPath,
  'import {useReaderMenu} from "./reader-menu.js";\nnavigator.serviceWorker?.register("/streaming-audio-worker.js").catch(()=>{});\n' +
    app,
);
write(streamPath, stream);
write(
  "streaming-audio-worker.js",
  read(join(source, "streaming-audio-worker.js")) +
    '\nself.addEventListener("install",e=>e.waitUntil(self.skipWaiting()));self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));\n',
);

import React from "react";
import catalog from "./books.json";
import { normalize, romanize, foldRoman } from "../lib/search.js";

const lists = {
  menu: "पद-संग्रह",
  books: "पुस्तकें",
  listen: "श्रवण",
  videos: "Videos",
};

const COLLECTION_COVERS = {
  pad: "/covers/pad.webp",
  shodash: "/covers/shodash.webp",
  priyatam: "/covers/priyatam.webp",
  "giriraj-gunjan": "/covers/giriraj-gunjan.webp",
  kallolini: "/covers/kallolini.webp",
  jayanti: "/covers/jayanti.webp",
  rkk: "/covers/rkk.webp",
  "radha-baba-pratah-aarti": "/covers/radha-baba-pratah-aarti.webp",
  "radha-baba-aarti": "/covers/radha-baba-aarti.webp",
  "giriraj-ji-aarti": "/covers/giriraj-ji-aarti.webp",
};

const COLLECTION_NAMES = {
  pad: "पद रत्नाकर",
  shodash: "षोडशगीत",
  priyatam: "प्रियतम काव्य",
};

const COLLECTION_ALIASES = {
  priyatam: "jai jai priyatam priyatam kavya जय जय प्रियतम",
  pad: "pad ratnakar",
  shodash: "shodash geet",
  "giriraj-gunjan": "giriraj gunjan",
  kallolini: "mahabhav kallolini",
  madhupark: "madhupark",
  jayanti: "bhaiji jayanti",
  rkk: "radha kripa kataksh",
};

const STREAMING_CATALOGUE_URL =
  "https://padratnakar.vercel.app/data/audio/streaming-catalogue.json";
const SHODASH_AUDIO_BASE = "https://padratnakar.vercel.app";
const SHODASH_AUDIO_FALLBACK =
  "https://raw.githubusercontent.com/yashashwi-s/padratnakar/main/public";

let remoteCataloguePromise = null;
function fetchRemoteCatalogue() {
  if (!remoteCataloguePromise) {
    remoteCataloguePromise = fetch(STREAMING_CATALOGUE_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.tracks)) {
          remoteCataloguePromise = null;
          return null;
        }
        return data;
      })
      .catch(() => {
        remoteCataloguePromise = null;
        return null;
      });
  }
  return remoteCataloguePromise;
}

function asciiDigits(value) {
  return String(value || "").replace(/[०-९]/g, (d) =>
    String(d.charCodeAt(0) - 0x0966),
  );
}

function formatClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = String(total % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function CoverFrame({ src, title, subtitle, active = false, large = false }) {
  const cls = `pr-cover${active ? " is-active" : ""}${large ? " is-large" : ""}`;
  if (src) {
    return React.createElement(
      "span",
      { className: cls },
      React.createElement("img", {
        src,
        alt: "",
        loading: large ? "eager" : "lazy",
        decoding: "async",
      }),
    );
  }
  return React.createElement(
    "span",
    { className: `${cls} pr-cover-print`, "aria-hidden": true },
    React.createElement(
      "span",
      { className: "pr-cover-inner" },
      React.createElement(
        "span",
        { className: "pr-cover-inv" },
        "॥ श्रीहरिः ॥",
      ),
      React.createElement("span", { className: "pr-cover-name" }, title),
      React.createElement(
        "span",
        { className: "pr-cover-pub" },
        subtitle || "गीतावाटिका",
      ),
    ),
  );
}

export function useReaderMenu({
  view,
  route,
  collections,
  resume,
  navigate,
  open,
  first,
  number,
  shodash,
  icon,
  hymns = [],
  shodashAudio = [],
  streamingCatalogue = null,
  resolveTrack = null,
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [previous, setPrevious] = React.useState(null);
  const toggle = React.useRef(null);
  const popup = React.useRef(null);
  const lastScroll = React.useRef(null);
  const shelfBackRef = React.useRef(null);

  const back = React.useCallback(() => {
    return Boolean(shelfBackRef.current?.());
  }, []);

  const close = React.useCallback(() => {
    setExpanded(false);
    toggle.current?.focus({ preventScroll: true });
  }, []);
  const select = (key) => {
    setExpanded(false);
    navigate(key);
  };

  React.useLayoutEffect(() => {
    if (lastScroll.current === null) return;
    const pos = lastScroll.current;
    lastScroll.current = null;
    let attempts = 0,
      frame;
    function restore() {
      const viewport = document.querySelector(
        '[data-current="true"] .print-viewport',
      );
      if (viewport) viewport.scrollTop = pos.inner;
      window.scrollTo(0, pos.outer);
      if (
        (!viewport ||
          viewport.scrollTop + 1 < pos.inner ||
          window.scrollY + 1 < pos.outer) &&
        ++attempts < 20
      )
        frame = requestAnimationFrame(restore);
    }
    frame = requestAnimationFrame(restore);
    return () => cancelAnimationFrame(frame);
  }, [route.mode, route.id]);

  React.useEffect(() => {
    if (popup.current) popup.current.inert = !expanded;
  }, [expanded]);

  React.useEffect(() => {
    if (!expanded) return;
    const keydown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") e.stopPropagation();
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      }
      if (e.key === "Tab") {
        const targets = [
          toggle.current,
          ...(popup.current?.querySelectorAll("button") || []),
        ].filter(Boolean);
        const i = targets.indexOf(document.activeElement);
        e.preventDefault();
        targets[
          (i + (e.shiftKey ? -1 : 1) + targets.length) % targets.length
        ]?.focus();
      }
    };
    const outside = (e) => {
      if (
        !popup.current?.contains(e.target) &&
        !toggle.current?.contains(e.target)
      )
        close();
    };
    const nodes = document.querySelectorAll(
      ".app-shell>main,.app-shell>.bottom-nav,.header-inner>button:not(.menu-toggle)",
    );
    nodes.forEach((n) => (n.inert = true));
    toggle.current?.focus({ preventScroll: true });
    window.addEventListener("popstate", close);
    window.addEventListener("keydown", keydown, true);
    window.addEventListener("focusin", outside);
    window.addEventListener("click", outside, true);
    return () => {
      window.removeEventListener("popstate", close);
      nodes.forEach((n) => (n.inert = false));
      window.removeEventListener("keydown", keydown, true);
      window.removeEventListener("focusin", outside);
      window.removeEventListener("click", outside, true);
    };
  }, [expanded, close]);

  const titleOf = React.useCallback(
    (mode) => {
      if (mode === "shodash") return shodash?.title || "षोडशगीत";
      if (COLLECTION_NAMES[mode]) return COLLECTION_NAMES[mode];
      return collections?.[mode]?.title || "पद रत्नाकर";
    },
    [collections, shodash],
  );

  const label = React.useCallback(
    (mode, id) => {
      if (mode === "shodash")
        return id === 0
          ? "वन्दना"
          : id === 17
            ? "पुष्पिका"
            : "पद " + number(id);
      if (collections[mode]?.pageWise || mode === "nivedan") {
        const p = collections[mode].pads.find((entry) => entry.id === id);
        return p?.printedPage
          ? "पृष्ठ " + number(p.printedPage)
          : id === collections[mode].firstId
            ? "आरम्भ"
            : "पृष्ठ " + number(id);
      }
      if (collections[mode]?.pads.length === 1) return "";
      return (
        "पद " +
        number(
          collections[mode]?.pads.find((entry) => entry.id === id)
            ?.printedNumber || id,
        )
      );
    },
    [collections, number],
  );

  const arrow = React.createElement(
    "svg",
    {
      width: 23,
      height: 23,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeWidth: 1.7,
      "aria-hidden": true,
    },
    ...[0, 1, 2].map((key) =>
      React.createElement("path", { key, d: "M4 12H20" }),
    ),
  );

  const menuButton = React.createElement(
    "button",
    {
      className: "header-action menu-toggle",
      ref: toggle,
      "aria-label": expanded ? "वापस" : "मेनू",
      "aria-expanded": expanded,
      "aria-controls": expanded ? "quick-nav" : undefined,
      onClick: () => (expanded ? close() : setExpanded(true)),
    },
    arrow,
  );

  const menu = React.createElement(
    React.Fragment,
    null,
    React.createElement("button", {
      className: `pr-shade${expanded ? " is-open" : ""}`,
      onClick: close,
      "aria-label": "बन्द करें",
      "aria-hidden": !expanded,
      tabIndex: -1,
    }),
    React.createElement(
      "nav",
      {
        className: `pr-menu${expanded ? " is-open" : ""}`,
        ref: popup,
        id: "quick-nav",
        "aria-label": "मेनू",
        "aria-hidden": !expanded,
      },
      ...Object.entries(lists).map(([key, title]) =>
        React.createElement(
          "button",
          {
            key,
            tabIndex: expanded ? 0 : -1,
            onClick: () => select(key),
          },
          React.createElement("span", null, title),
          icon("right"),
        ),
      ),
    ),
  );

  const start = first(route.mode);
  const atStart = start && start.id === route.id;

  function jump() {
    const viewport = document.querySelector(
      '[data-current="true"] .print-viewport',
    );
    setPrevious({
      ...route,
      inner: viewport?.scrollTop || 0,
      outer: window.scrollY,
    });
    open(start.mode, start.id);
  }
  function restore() {
    lastScroll.current = previous;
    setPrevious(null);
    open(previous.mode, previous.id);
  }

  const firstButton =
    start && !atStart
      ? React.createElement(
          "button",
          { className: "pr-jump", onClick: jump },
          React.createElement(
            "svg",
            {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.7,
              "aria-hidden": true,
            },
            React.createElement("path", { d: "M5 5v14M18 6l-6 6 6 6" }),
          ),
          React.createElement("span", null, "पहला पृष्ठ"),
        )
      : previous?.mode === route.mode
        ? React.createElement(
            "button",
            { className: "pr-jump", onClick: restore },
            icon("left"),
            React.createElement(
              "span",
              null,
              label(route.mode, previous.id) + " पर लौटें",
            ),
          )
        : null;

  const headerTitle = view === "reader" ? titleOf(route.mode) : "पद रत्नाकर";
  const headerIsVolume = view === "reader" && route.mode !== "pad";
  const pageLabel = view === "reader" ? label(route.mode, route.id) : "";

  const shelf = Object.hasOwn(lists, view)
    ? React.createElement(Shelf, {
        key: view,
        icon,
        view,
        title: lists[view],
        titleOf,
        label,
        collections,
        resume,
        open,
        route,
        number,
        shodash,
        hymns,
        shodashAudio,
        streamingCatalogue,
        resolveTrack,
        shelfBackRef,
      })
    : null;

  return {
    menuButton,
    menu,
    shelf,
    firstButton,
    headerTitle,
    headerIsVolume,
    pageLabel,
    titleOf,
    select,
    expanded,
    close,
    back,
  };
}

function Shelf({
  icon,
  view,
  title,
  titleOf,
  label,
  collections,
  resume,
  open,
  route,
  number,
  shodash,
  hymns,
  shodashAudio,
  streamingCatalogue,
  resolveTrack,
  shelfBackRef,
}) {
  const [query, setQuery] = React.useState("");
  const [detail, setDetail] = React.useState(null);
  const [listenMode, setListenMode] = React.useState(null);
  const [listenTrack, setListenTrack] = React.useState(null);
  const [showLyrics, setShowLyrics] = React.useState(false);
  const [playbackRate, setPlaybackRate] = React.useState(1);
  const [visibleLimit, setVisibleLimit] = React.useState(80);
  const [recent, setRecent] = React.useState(() => {
    try {
      const keys = JSON.parse(localStorage.getItem("pr.recent.books"));
      return Array.isArray(keys)
        ? keys.filter((key) => Object.hasOwn(catalog, key))
        : [];
    } catch {
      return [];
    }
  });
  const end = React.useRef(null);
  const search = React.useRef(null);
  const scroll = React.useRef(0);
  const listScroll = React.useRef(0);

  const normal = React.useCallback(
    (t) => foldRoman(romanize(t)).replace(/\s/g, ""),
    [],
  );

  const padIndex = React.useMemo(
    () =>
      hymns.map((h) => {
        const lyricLines = h.verses?.length
          ? h.verses
          : (h.stanzas || []).flat();
        const combined = [
          h.title,
          h.section,
          h.subtopic,
          ...(h.headings || []),
          ...lyricLines,
        ]
          .filter(Boolean)
          .join(" ");
        return {
          hymn: h,
          num: String(h.id),
          norm: normalize(combined),
          rom: normal(combined),
        };
      }),
    [hymns, normal],
  );

  const shodashIndex = React.useMemo(
    () =>
      (shodash?.items || []).map((x, id) => {
        const linked = hymns.find((h) => h.id === x.padId);
        const stanzas = x.stanzas?.length
          ? x.stanzas
          : linked?.stanzas?.length
            ? linked.stanzas
            : linked?.verses?.length
              ? [linked.verses]
              : [];
        const firstLine = stanzas[0]?.[0] || x.title || "";
        const tag = label("shodash", id);
        const track = shodashAudio.find((t) => t.id === id);
        const combined = [
          x.title,
          firstLine,
          tag,
          "षोडशगीत",
          "shodash",
          ...(x.headings || []),
          ...stanzas.flat(),
        ]
          .filter(Boolean)
          .join(" ");
        return {
          id,
          primary: firstLine || x.title,
          secondary: x.title && x.title !== firstLine ? x.title : "",
          tag,
          duration: track ? formatClock(track.duration) : "",
          num: String(id),
          norm: normalize(combined),
          rom: normal(combined),
        };
      }),
    [shodash, hymns, shodashAudio, label, normal],
  );

  const queryTokens = React.useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return trimmed.split(/\s+/).map((q) => ({
      norm: normalize(q),
      rom: normal(q),
      num: asciiDigits(q),
    }));
  }, [query, normal]);

  const matchesIndexed = (entry) =>
    !queryTokens.length ||
    queryTokens.every(
      (tok) =>
        (tok.norm && entry.norm.includes(tok.norm)) ||
        (tok.rom && entry.rom.includes(tok.rom)) ||
        (/^\d+$/.test(tok.num) && entry.num.includes(tok.num)),
    );

  const matches = (...values) => {
    if (!queryTokens.length) return true;
    return queryTokens.every((tok) =>
      values.some((v) => {
        if (!v) return false;
        const s = String(v);
        if (tok.norm && normalize(s).includes(tok.norm)) return true;
        if (tok.rom && normal(s).includes(tok.rom)) return true;
        if (/^\d+$/.test(tok.num) && asciiDigits(s).includes(tok.num))
          return true;
        return false;
      }),
    );
  };

  const row = (key, text, onClick, meta = "", current = false) =>
    React.createElement(
      "button",
      {
        key,
        className: "pr-line",
        onClick,
        "aria-current": current ? "page" : undefined,
      },
      React.createElement("span", null, text),
      meta && React.createElement("small", null, meta),
    );

  const group = (text, n) =>
    React.createElement(
      "h2",
      { className: "pr-group", key: "group" + text },
      text,
      n ? React.createElement("small", null, number(n)) : null,
    );

  React.useLayoutEffect(() => {
    if (!detail && scroll.current && end.current) {
      end.current.scrollTop = scroll.current;
      scroll.current = 0;
    }
  }, [detail]);

  React.useLayoutEffect(() => {
    if (!listenTrack && listenMode && listScroll.current && end.current) {
      end.current.scrollTop = listScroll.current;
      listScroll.current = 0;
    }
  }, [listenTrack, listenMode]);

  const stepBack = React.useCallback(() => {
    if (view === "books" && detail) {
      setDetail(null);
      return true;
    }
    if (view === "listen" && listenTrack) {
      setListenTrack(null);
      return true;
    }
    if (view === "listen" && listenMode) {
      setListenMode(null);
      setQuery("");
      setVisibleLimit(80);
      if (end.current) end.current.scrollTop = 0;
      return true;
    }
    return false;
  }, [view, detail, listenTrack, listenMode]);

  React.useEffect(() => {
    if (!shelfBackRef) return undefined;
    shelfBackRef.current = stepBack;
    return () => {
      if (shelfBackRef.current === stepBack) shelfBackRef.current = null;
    };
  }, [shelfBackRef, stepBack]);

  const handleBack = () => {
    if (!stepBack()) history.back();
  };

  const handleScroll = (e) => {
    if (view === "listen" && listenMode === "pad" && !listenTrack) {
      const el = e.currentTarget;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 420) {
        setVisibleLimit((n) => (n < hymns.length ? n + 100 : n));
      }
    }
  };

  // Dedicated full-height Audio Player subview inside श्रवण
  if (view === "listen" && listenTrack) {
    return React.createElement(ListenPlayer, {
      key: `${listenTrack.mode}:${listenTrack.id}`,
      mode: listenTrack.mode,
      id: listenTrack.id,
      icon,
      label,
      titleOf,
      hymns,
      shodash,
      shodashAudio,
      streamingCatalogue,
      resolveTrack,
      showLyrics,
      onToggleLyrics: () => setShowLyrics((v) => !v),
      rate: playbackRate,
      onCycleRate: () =>
        setPlaybackRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 0.85 : 1)),
      onBack: () => setListenTrack(null),
      onSelect: (nextId) =>
        setListenTrack({ mode: listenTrack.mode, id: nextId }),
      onOpenReader: () => open(listenTrack.mode, listenTrack.id),
    });
  }

  const rows = [];
  let headingText = title;
  let showSearch = true;
  let placeholder = {
    menu: "संग्रह खोजें",
    books: "पुस्तक या लेखक खोजें",
    listen: "पद संख्या या पंक्ति खोजें",
    videos: "Search videos",
  }[view];

  if (view === "menu") {
    const modes = ["pad", "shodash", ...Object.keys(collections)];
    const primaryModes = modes.filter(
      (k) => !k.includes("aarti") && k !== "rkk" && !k.includes("nivedan"),
    );
    const aartiModes = modes.filter((k) => k === "rkk" || k.includes("aarti"));
    const nivedanModes = modes.filter((k) => k.includes("nivedan"));

    const primarySubset = primaryModes.filter((k) =>
      matches(titleOf(k), k, COLLECTION_ALIASES[k]),
    );
    if (primarySubset.length) {
      rows.push(
        React.createElement(
          "div",
          { className: "pr-grid", key: "primary-grid" },
          ...primarySubset.map((k) => {
            const pos = resume(k);
            const isCurrent = k === route.mode;
            const metaText = label(k, pos.id);
            return React.createElement(
              "button",
              {
                key: k,
                className: "pr-book",
                onClick: () => open(k, pos.id),
                "aria-current": isCurrent ? "page" : undefined,
              },
              React.createElement(CoverFrame, {
                src: COLLECTION_COVERS[k] || null,
                title: titleOf(k),
                active: isCurrent,
              }),
              React.createElement(
                "span",
                { className: "pr-book-title" },
                titleOf(k),
              ),
              metaText &&
                React.createElement(
                  "span",
                  { className: "pr-book-meta" },
                  metaText,
                ),
            );
          }),
        ),
      );
    }

    const aartiSubset = aartiModes.filter((k) =>
      matches(titleOf(k), k, COLLECTION_ALIASES[k]),
    );
    if (aartiSubset.length) {
      rows.push(
        group("आरती एवं स्तुति"),
        React.createElement(
          "div",
          { className: "pr-grid", key: "aarti-grid" },
          ...aartiSubset.map((k) => {
            const pos = resume(k);
            const isCurrent = k === route.mode;
            const metaText = label(k, pos.id);
            return React.createElement(
              "button",
              {
                key: k,
                className: "pr-book",
                onClick: () => open(k, pos.id),
                "aria-current": isCurrent ? "page" : undefined,
              },
              React.createElement(CoverFrame, {
                src: COLLECTION_COVERS[k] || null,
                title: titleOf(k),
                active: isCurrent,
              }),
              React.createElement(
                "span",
                { className: "pr-book-title" },
                titleOf(k),
              ),
              metaText &&
                React.createElement(
                  "span",
                  { className: "pr-book-meta" },
                  metaText,
                ),
            );
          }),
        ),
      );
    }

    const nivedanSubset = nivedanModes.filter((k) =>
      matches(titleOf(k), k, COLLECTION_ALIASES[k]),
    );
    if (nivedanSubset.length) {
      rows.push(group("निवेदन"));
      for (const k of nivedanSubset) {
        const pos = resume(k);
        rows.push(
          row(
            k,
            titleOf(k),
            () => open(k, pos.id),
            label(k, pos.id),
            k === route.mode,
          ),
        );
      }
    }

    const shortcuts =
      collections.jayanti?.shortcuts?.filter((entry) => matches(entry.title)) ||
      [];
    if (shortcuts.length) {
      rows.push(group("श्री भाईजी जयन्ती महोत्सव के पद"));
      for (const entry of shortcuts) {
        rows.push(
          row("shortcut" + entry.id, entry.title, () =>
            open("jayanti", entry.id),
          ),
        );
      }
    }
  } else if (view === "books") {
    if (detail) {
      headingText = "पुस्तक";
      showSearch = false;
    } else {
      const list = Object.keys(catalog)
        .filter((k) =>
          matches(catalog[k].title, catalog[k].en, catalog[k].author),
        )
        .sort((i, j) => catalog[i].title.localeCompare(catalog[j].title, "hi"));
      const initial = (k) =>
        /^[a-z]/i.test(catalog[k].title) ? "A–Z" : catalog[k].title[0];
      const openBook = (k) => {
        const next = [k, ...recent.filter((i) => i !== k)].slice(0, 2);
        setRecent(next);
        try {
          localStorage.setItem("pr.recent.books", JSON.stringify(next));
        } catch {
          /* Recents still work in memory. */
        }
        scroll.current = end.current?.scrollTop || 0;
        setDetail(k);
        if (end.current) end.current.scrollTop = 0;
      };
      const bookCard = (k, extraProps = {}) =>
        React.createElement(
          "button",
          {
            key: extraProps.key || k,
            className: "pr-book",
            "data-letter": extraProps.letter,
            onClick: () => openBook(k),
          },
          React.createElement(CoverFrame, {
            src: catalog[k].cover || null,
            title: catalog[k].title,
            subtitle: catalog[k].author,
          }),
          React.createElement(
            "span",
            { className: "pr-book-title" },
            catalog[k].title,
          ),
          catalog[k].author &&
            React.createElement(
              "span",
              { className: "pr-book-meta" },
              catalog[k].author,
            ),
        );

      const validRecent = recent.filter((k) => catalog[k]);
      if (!query && validRecent.length) {
        rows.push(
          group("हाल में देखी गई"),
          React.createElement(
            "div",
            { className: "pr-grid pr-grid-recent", key: "recent-grid" },
            ...validRecent.map((k) => bookCard(k, { key: "recent-" + k })),
          ),
        );
      }

      if (list.length) {
        rows.push(
          React.createElement(
            "div",
            { className: "pr-index", key: "index" },
            React.createElement(
              "span",
              null,
              (query ? "परिणाम" : "सभी पुस्तकें") +
                " (" +
                number(list.length) +
                ")",
            ),
            !query &&
              React.createElement(
                "select",
                {
                  "aria-label": "अक्षर से चुनें",
                  onChange: (e) => {
                    const item = [
                      ...(end.current?.querySelectorAll("[data-letter]") || []),
                    ].find((n) => n.dataset.letter === e.target.value);
                    if (end.current)
                      end.current.scrollTop = item ? item.offsetTop - 52 : 0;
                  },
                },
                React.createElement("option", { value: "" }, "अक्षर से चुनें"),
                ...[...new Set(list.map(initial))].map((l) =>
                  React.createElement("option", { key: l }, l),
                ),
              ),
          ),
          React.createElement(
            "div",
            { className: "pr-grid", key: "books-grid" },
            ...list.map((k) => bookCard(k, { letter: initial(k) })),
          ),
        );
      }
    }
  } else if (view === "listen") {
    if (!listenMode) {
      showSearch = false;
      rows.push(
        React.createElement(
          "div",
          { className: "pr-grid pr-listen-choices", key: "listen-choices" },
          React.createElement(
            "button",
            {
              key: "choose-pad",
              className: "pr-book",
              onClick: () => {
                setListenMode("pad");
                setQuery("");
                setVisibleLimit(80);
                if (end.current) end.current.scrollTop = 0;
              },
            },
            React.createElement(CoverFrame, {
              src: COLLECTION_COVERS.pad,
              title: "पद रत्नाकर",
            }),
            React.createElement(
              "span",
              { className: "pr-book-title" },
              "पद रत्नाकर",
            ),
            React.createElement(
              "span",
              { className: "pr-book-meta" },
              number(hymns.length || 1565) + " पद",
            ),
          ),
          React.createElement(
            "button",
            {
              key: "choose-shodash",
              className: "pr-book",
              onClick: () => {
                setListenMode("shodash");
                setQuery("");
                if (end.current) end.current.scrollTop = 0;
              },
            },
            React.createElement(CoverFrame, {
              src: COLLECTION_COVERS.shodash,
              title: shodash.title || "षोडशगीत",
            }),
            React.createElement(
              "span",
              { className: "pr-book-title" },
              shodash.title || "षोडशगीत",
            ),
            React.createElement(
              "span",
              { className: "pr-book-meta" },
              number(shodash.items.length) + " पद",
            ),
          ),
        ),
      );
    } else if (listenMode === "shodash") {
      headingText = shodash.title || "षोडशगीत";
      placeholder = "पद या पंक्ति खोजें";
      const items = shodashIndex.filter(matchesIndexed);
      for (const x of items) {
        rows.push(
          React.createElement(
            "button",
            {
              key: "sh-" + x.id,
              className: "pr-pad-row",
              onClick: () => {
                listScroll.current = end.current?.scrollTop || 0;
                setListenTrack({ mode: "shodash", id: x.id });
              },
            },
            React.createElement(
              "span",
              { className: "pr-pad-num pr-pad-num-wide" },
              x.tag,
            ),
            React.createElement(
              "span",
              { className: "pr-pad-body" },
              React.createElement(
                "span",
                { className: "pr-pad-title" },
                x.primary,
              ),
              x.secondary &&
                React.createElement(
                  "span",
                  { className: "pr-pad-sec" },
                  x.secondary,
                ),
            ),
            x.duration &&
              React.createElement(
                "span",
                { className: "pr-pad-dur" },
                x.duration,
              ),
          ),
        );
      }
    } else if (listenMode === "pad") {
      headingText = "पद रत्नाकर";
      placeholder = "पद संख्या या पंक्ति खोजें";
      const filtered = queryTokens.length
        ? padIndex.filter(matchesIndexed).map((entry) => entry.hymn)
        : hymns;
      const sliced = filtered.slice(0, visibleLimit);
      rows.push(
        React.createElement(
          "div",
          { className: "pr-index", key: "pad-count" },
          React.createElement(
            "span",
            null,
            (query.trim() ? "परिणाम" : "सभी पद") +
              " (" +
              number(filtered.length) +
              ")",
          ),
        ),
      );
      for (const h of sliced) {
        rows.push(
          React.createElement(
            "button",
            {
              key: "pad-" + h.id,
              className: "pr-pad-row",
              onClick: () => {
                listScroll.current = end.current?.scrollTop || 0;
                setListenTrack({ mode: "pad", id: h.id });
              },
            },
            React.createElement(
              "span",
              { className: "pr-pad-num" },
              number(h.id),
            ),
            React.createElement(
              "span",
              { className: "pr-pad-body" },
              React.createElement(
                "span",
                { className: "pr-pad-title" },
                h.title,
              ),
              h.section &&
                React.createElement(
                  "span",
                  { className: "pr-pad-sec" },
                  h.section,
                ),
            ),
          ),
        );
      }
      if (filtered.length > sliced.length) {
        rows.push(
          React.createElement(
            "button",
            {
              key: "load-more",
              className: "pr-more",
              onClick: () => setVisibleLimit((n) => n + 150),
            },
            "और पद दिखाएँ (" +
              number(filtered.length - sliced.length) +
              " शेष)",
          ),
        );
      }
    }
  } else if (view === "videos") {
    const titles = [
      "भक्त धन्ना चरित्र",
      "भक्त जयदेव चरित",
      "भक्त चन्द्रहास चरित्र",
      "महाशिवरात्रि कीर्तन",
      "चैतन्य लीला",
      "अष्टयाम लीला",
    ].filter((x) => matches(x));
    if (titles.length) {
      rows.push(
        ...titles.map((t) =>
          React.createElement("p", { key: t, className: "pr-line" }, t),
        ),
        React.createElement(
          "p",
          { className: "pr-note", key: "note" },
          "Only titles are listed in this preview.",
        ),
      );
    }
  }

  const stageKey = `${view}:${detail || ""}:${listenMode || ""}`;

  return React.createElement(
    "main",
    { className: "pr-shelf", id: "main-content" },
    React.createElement(
      "div",
      { className: "pr-heading" },
      React.createElement(
        "button",
        {
          "aria-label": "वापस",
          onClick: handleBack,
        },
        icon("left"),
      ),
      React.createElement("h1", null, headingText),
      React.createElement(
        "button",
        { "aria-label": "पाठ पर लौटें", onClick: () => history.back() },
        icon("book"),
      ),
    ),
    showSearch &&
      React.createElement(
        "label",
        { className: "pr-find" },
        icon("search"),
        React.createElement("input", {
          ref: search,
          value: query,
          placeholder,
          "aria-label": placeholder,
          onChange: (e) => {
            setQuery(e.target.value);
            setVisibleLimit(80);
            if (end.current) end.current.scrollTop = 0;
          },
        }),
        query &&
          React.createElement(
            "button",
            {
              "aria-label": "खोज साफ करें",
              onClick: () => {
                setQuery("");
                setVisibleLimit(80);
                search.current?.focus();
                if (end.current) end.current.scrollTop = 0;
              },
            },
            React.createElement("span", { "aria-hidden": true }, "×"),
          ),
      ),
    React.createElement(
      "div",
      {
        ref: end,
        className: "pr-scroll",
        onScroll: handleScroll,
      },
      React.createElement(
        "div",
        { key: stageKey, className: "pr-stage" },
        detail
          ? React.createElement(
              "article",
              { className: "pr-book-detail" },
              React.createElement(CoverFrame, {
                src: catalog[detail].cover || null,
                title: catalog[detail].title,
                subtitle: catalog[detail].author,
                large: true,
              }),
              React.createElement("h2", null, catalog[detail].title),
              catalog[detail].title !== catalog[detail].en &&
                React.createElement(
                  "p",
                  { className: "pr-detail-en" },
                  catalog[detail].en,
                ),
              catalog[detail].author &&
                React.createElement(
                  "p",
                  { className: "pr-detail-author" },
                  catalog[detail].author,
                ),
              React.createElement(
                "p",
                { className: "pr-note" },
                "इस परीक्षण में पुस्तक का पाठ उपलब्ध नहीं है।",
              ),
            )
          : rows.length
            ? rows
            : React.createElement(
                "p",
                { className: "pr-note" },
                view === "videos"
                  ? "No matching videos."
                  : "कोई मेल नहीं मिला।",
              ),
      ),
    ),
    view === "menu" &&
      React.createElement(
        "div",
        { className: "pr-links" },
        React.createElement(
          "a",
          {
            href: "https://padratnakar.vercel.app/support",
            target: "_blank",
            rel: "noopener noreferrer",
          },
          "सहायता",
        ),
        React.createElement(
          "a",
          {
            href: "https://padratnakar.vercel.app/privacy",
            target: "_blank",
            rel: "noopener noreferrer",
          },
          "गोपनीयता नीति",
        ),
      ),
  );
}

function ListenPlayer({
  mode,
  id,
  icon,
  label,
  titleOf,
  hymns,
  shodash,
  shodashAudio,
  streamingCatalogue,
  resolveTrack,
  showLyrics,
  onToggleLyrics,
  rate,
  onCycleRate,
  onBack,
  onSelect,
  onOpenReader,
}) {
  const [playing, setPlaying] = React.useState(false);
  const [busy, setBusy] = React.useState(true);
  const [error, setError] = React.useState("");
  const [current, setCurrent] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [retryTick, setRetryTick] = React.useState(0);
  const audioRef = React.useRef(null);
  const sourcesRef = React.useRef([]);
  const sourceIndexRef = React.useRef(0);

  const isShodash = mode === "shodash";
  const shodashItem = isShodash ? shodash.items[id] : null;
  const padObj = isShodash
    ? hymns.find((h) => h.id === shodashItem?.padId) || null
    : hymns.find((h) => h.id === id) || null;

  const shodashFirstLine = shodashItem?.stanzas?.[0]?.[0] || "";
  const trackTitle = isShodash
    ? shodashFirstLine || shodashItem?.title || label("shodash", id)
    : padObj?.title || label("pad", id);
  const trackTag = label(mode, id);
  const trackSection = isShodash
    ? shodashItem?.title || shodash.title || "षोडशगीत"
    : padObj?.section || "";
  const coverSrc = isShodash
    ? COLLECTION_COVERS.shodash
    : COLLECTION_COVERS.pad;

  const headings = isShodash
    ? shodashItem?.headings || []
    : padObj?.headings || [];
  const stanzas = isShodash
    ? shodashItem?.stanzas ||
      (padObj?.stanzas?.length ? padObj.stanzas : [padObj?.verses || []])
    : padObj?.stanzas?.length
      ? padObj.stanzas
      : padObj?.verses?.length
        ? [padObj.verses]
        : [];

  const minId = isShodash ? 0 : 1;
  const maxId = isShodash ? shodash.items.length - 1 : hymns.length || 1565;
  const hasPrev = id > minId;
  const hasNext = id < maxId;

  const rateRef = React.useRef(rate);
  React.useEffect(() => {
    rateRef.current = rate;
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate]);

  React.useEffect(() => {
    let cancelled = false;
    const audio = audioRef.current;
    if (!audio) return undefined;

    async function loadSources() {
      let urls = [];
      let knownDuration = 0;

      if (isShodash) {
        const meta = shodashAudio.find((t) => t.id === id);
        if (meta) {
          knownDuration = meta.duration || 0;
          const v = meta.sha256 ? `?v=${meta.sha256}` : "";
          urls = [
            `${SHODASH_AUDIO_BASE}${meta.file}${v}`,
            `${SHODASH_AUDIO_FALLBACK}${meta.file}${v}`,
          ];
        } else {
          const num = String(id).padStart(2, "0");
          urls = [
            `${SHODASH_AUDIO_BASE}/audio/shodash/${num}.mp3`,
            `${SHODASH_AUDIO_FALLBACK}/audio/shodash/${num}.mp3`,
          ];
        }
      } else {
        let cat = streamingCatalogue?.getSnapshot?.()?.catalogue || null;
        if (cat && resolveTrack) {
          const found = resolveTrack(cat, "pad", id);
          if (found?.sources?.length) {
            urls = found.sources;
            knownDuration = found.duration || 0;
          }
        }
        if (!urls.length) {
          const remote = await fetchRemoteCatalogue();
          if (cancelled) return;
          const entry = remote?.tracks?.find(
            (t) => t.reference?.mode === "pad" && t.reference?.id === id,
          );
          if (entry?.sources?.length) {
            urls = entry.sources;
            knownDuration = entry.duration || 0;
          }
        }
      }

      if (cancelled) return;
      if (knownDuration > 0) setDuration(knownDuration);
      if (!urls.length) {
        sourcesRef.current = [];
        setBusy(false);
        setError("ऑडियो लोड नहीं हो सका। इंटरनेट जांचें।");
        return;
      }

      sourcesRef.current = urls;
      sourceIndexRef.current = 0;
      audio.src = urls[0];
      audio.playbackRate = rateRef.current;
      audio.load();
      const attempt = audio.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(() => {
          if (!cancelled) {
            setPlaying(false);
            setBusy(false);
          }
        });
      }
    }

    loadSources();
    return () => {
      cancelled = true;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, [
    id,
    isShodash,
    shodashAudio,
    streamingCatalogue,
    resolveTrack,
    retryTick,
  ]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    if (!sourcesRef.current.length || error) {
      setBusy(true);
      setRetryTick((n) => n + 1);
      return;
    }
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        setPlaying(false);
        setBusy(false);
      });
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    setCurrent(val);
    if (audioRef.current && Number.isFinite(val)) {
      audioRef.current.currentTime = val;
    }
  };

  const handleAudioError = () => {
    const nextIdx = sourceIndexRef.current + 1;
    if (nextIdx < sourcesRef.current.length && audioRef.current) {
      sourceIndexRef.current = nextIdx;
      audioRef.current.src = sourcesRef.current[nextIdx];
      audioRef.current.load();
      audioRef.current.play().catch(() => {});
    } else {
      setBusy(false);
      setPlaying(false);
      setError("ऑडियो लोड नहीं हो सका। इंटरनेट जांचें।");
    }
  };

  const playIcon = playing
    ? React.createElement(
        "svg",
        { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true },
        React.createElement("rect", {
          x: 6,
          y: 5,
          width: 4,
          height: 14,
          rx: 1,
        }),
        React.createElement("rect", {
          x: 14,
          y: 5,
          width: 4,
          height: 14,
          rx: 1,
        }),
      )
    : React.createElement(
        "svg",
        { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true },
        React.createElement("path", { d: "M8 5.2v13.6L19 12 8 5.2Z" }),
      );

  const lyricsIcon = React.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.7,
      strokeLinecap: "round",
      "aria-hidden": true,
    },
    React.createElement("path", { d: "M4 6h16M4 11h16M4 16h10" }),
  );

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return React.createElement(
    "main",
    { className: "pr-shelf pr-player-shell", id: "main-content" },
    React.createElement(
      "div",
      { className: "pr-heading" },
      React.createElement(
        "button",
        { "aria-label": "सूची पर लौटें", onClick: onBack },
        icon("left"),
      ),
      React.createElement("h1", null, titleOf(mode)),
      React.createElement(
        "button",
        { "aria-label": "पूरा पृष्ठ खोलें", onClick: onOpenReader },
        icon("book"),
      ),
    ),
    React.createElement(
      "div",
      { className: "pr-player-stage" },
      showLyrics
        ? React.createElement(
            "article",
            { key: "lyrics", className: "pr-lyrics" },
            React.createElement(
              "header",
              { className: "pr-lyrics-head" },
              React.createElement(
                "span",
                { className: "pr-lyrics-tag" },
                trackTag,
              ),
              trackSection &&
                React.createElement(
                  "span",
                  { className: "pr-lyrics-sec" },
                  trackSection,
                ),
            ),
            headings.length > 0 &&
              React.createElement(
                "div",
                { className: "pr-lyrics-meta" },
                ...headings.map((h, idx) =>
                  React.createElement("p", { key: idx }, h),
                ),
              ),
            stanzas.length > 0
              ? stanzas.map((stanza, sIdx) =>
                  React.createElement(
                    "div",
                    { key: sIdx, className: "pr-lyrics-stanza" },
                    ...stanza.map((line, lIdx) =>
                      React.createElement("p", { key: lIdx }, line),
                    ),
                  ),
                )
              : React.createElement(
                  "p",
                  { className: "pr-note" },
                  "इस पद का पाठ उपलब्ध नहीं है।",
                ),
          )
        : React.createElement(
            "div",
            { key: "cover", className: "pr-player-art" },
            React.createElement(CoverFrame, {
              src: coverSrc,
              title: titleOf(mode),
              large: true,
            }),
            React.createElement("p", { className: "pr-player-tag" }, trackTag),
            React.createElement(
              "h2",
              { className: "pr-player-title" },
              trackTitle,
            ),
            trackSection &&
              React.createElement(
                "p",
                { className: "pr-player-sec" },
                trackSection,
              ),
          ),
    ),
    React.createElement(
      "div",
      { className: "pr-player-dock" },
      error &&
        React.createElement(
          "p",
          { className: "pr-player-status is-err" },
          error,
        ),
      !error &&
        busy &&
        React.createElement(
          "p",
          { className: "pr-player-status" },
          "लोड हो रहा है…",
        ),
      React.createElement(
        "div",
        { className: "pr-seek-wrap" },
        React.createElement("input", {
          type: "range",
          className: "pr-seek",
          min: 0,
          max: duration || 1,
          step: 0.25,
          value: Math.min(current, duration || 1),
          disabled: !duration || duration <= 0,
          "aria-label": "ऑडियो प्रगति",
          style: { "--pr-fill": `${progress}%` },
          onChange: handleSeek,
        }),
        React.createElement(
          "div",
          { className: "pr-times" },
          React.createElement("span", null, formatClock(current)),
          React.createElement(
            "span",
            null,
            duration > 0 ? formatClock(duration) : "—:—",
          ),
        ),
      ),
      React.createElement(
        "div",
        { className: "pr-transport" },
        React.createElement(
          "button",
          {
            className: "pr-ctl",
            disabled: !hasPrev,
            "aria-label": "पिछला पद",
            onClick: () => hasPrev && onSelect(id - 1),
          },
          icon("left"),
        ),
        React.createElement(
          "button",
          {
            className: `pr-play-btn${busy ? " is-busy" : ""}`,
            "aria-label": playing ? "रोकें" : "चलाएँ",
            onClick: togglePlay,
          },
          playIcon,
        ),
        React.createElement(
          "button",
          {
            className: "pr-ctl",
            disabled: !hasNext,
            "aria-label": "अगला पद",
            onClick: () => hasNext && onSelect(id + 1),
          },
          icon("right"),
        ),
      ),
      React.createElement(
        "div",
        { className: "pr-player-tools" },
        React.createElement(
          "button",
          {
            className: `pr-tool-btn${showLyrics ? " is-active" : ""}`,
            "aria-pressed": showLyrics,
            onClick: onToggleLyrics,
          },
          lyricsIcon,
          React.createElement("span", null, showLyrics ? "आवरण" : "पद पाठ"),
        ),
        React.createElement(
          "button",
          {
            className: "pr-tool-btn",
            "aria-label": "गति बदलें",
            onClick: onCycleRate,
          },
          React.createElement("span", null, `${rate}×`),
        ),
        React.createElement(
          "button",
          {
            className: "pr-tool-btn",
            onClick: onOpenReader,
          },
          icon("book"),
          React.createElement("span", null, "पृष्ठ खोलें"),
        ),
      ),
      React.createElement("audio", {
        ref: audioRef,
        preload: "metadata",
        onLoadedMetadata: (e) => {
          if (Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration);
          }
          setBusy(false);
        },
        onCanPlay: () => {
          setBusy(false);
          setError("");
        },
        onWaiting: () => setBusy(true),
        onPlaying: () => {
          setBusy(false);
          setPlaying(true);
          setError("");
        },
        onPause: () => setPlaying(false),
        onTimeUpdate: (e) => setCurrent(e.currentTarget.currentTime || 0),
        onEnded: () => {
          setPlaying(false);
          if (hasNext) onSelect(id + 1);
        },
        onError: handleAudioError,
      }),
    ),
  );
}

import React from "react";
import catalog from "./books.json";
import { normalize, romanize, foldRoman } from "../lib/search.js";

const lists = {
  menu: "पद-संग्रह",
  books: "पुस्तकें",
  listen: "श्रवण",
  videos: "वीडियो",
};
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
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [previous, setPrevious] = React.useState(null);
  const toggle = React.useRef(null);
  const popup = React.useRef(null);
  const lastScroll = React.useRef(null);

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
          ...popup.current.querySelectorAll("button"),
        ];
        const i = targets.indexOf(document.activeElement);
        e.preventDefault();
        targets[
          (i + (e.shiftKey ? -1 : 1) + targets.length) % targets.length
        ].focus();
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
  const menu =
    expanded &&
    React.createElement(
      React.Fragment,
      null,
      React.createElement("button", {
        className: "pr-shade",
        onClick: close,
        "aria-label": "बन्द करें",
        tabIndex: -1,
      }),
      React.createElement(
        "nav",
        {
          className: "pr-menu",
          ref: popup,
          id: "quick-nav",
          "aria-label": "मेनू",
        },
        ...Object.entries(lists).map(([key, title]) =>
          React.createElement(
            "button",
            { key, onClick: () => select(key) },
            React.createElement("span", null, title),
            icon("right"),
          ),
        ),
      ),
    );
  const start = first(route.mode);
  const atStart = start && start.id === route.id;
  const label = (mode, id) => {
    if (mode === "shodash")
      return id === 0 ? "वन्दना" : id === 17 ? "पुष्पिका" : "गीत " + number(id);
    if (collections[mode]?.pageWise || mode === "nivedan") {
      const p = collections[mode].pads.find((p) => p.id === id);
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
        collections[mode]?.pads.find((p) => p.id === id)?.printedNumber || id,
      )
    );
  };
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
  const shelf = Object.hasOwn(lists, view)
    ? React.createElement(Shelf, {
        key: view,
        icon,
        view,
        title: lists[view],
        label,
        collections,
        resume,
        open,
        route,
        number,
        shodash,
      })
    : null;
  return { menuButton, menu, shelf, firstButton, select, expanded, close };
}

function Shelf({
  icon,
  view,
  title,
  label,
  collections,
  resume,
  open,
  route,
  number,
  shodash,
}) {
  const [query, setQuery] = React.useState("");
  const [detail, setDetail] = React.useState(null);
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
  const normal = (t) => foldRoman(romanize(t)).replace(/\s/g, "");
  const matches = (...values) =>
    !query.trim() ||
    query
      .trim()
      .split(/\s+/)
      .every((q) =>
        values.some(
          (v) =>
            v &&
            (normalize(v).includes(normalize(q)) ||
              (normal(q) && normal(v).includes(normal(q)))),
        ),
      );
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
  const rows = [];
  const names = {
    pad: "पद रत्नाकर",
    shodash: "षोडशगीत",
    priyatam: "प्रियतम काव्य",
  };
  const aliases = {
    priyatam: "jai jai priyatam priyatam kavya जय जय प्रियतम",
    pad: "pad ratnakar",
    shodash: "shodash geet",
    "giriraj-gunjan": "giriraj gunjan",
    kallolini: "mahabhav kallolini",
    jayanti: "bhaiji jayanti",
    rkk: "radha kripa kataksh",
  };
  const titleOf = (k) => names[k] || collections[k].title;
  if (view === "menu") {
    const modes = ["pad", "shodash", ...Object.keys(collections)];
    const lists = [
      [
        "",
        modes.filter(
          (k) => !k.includes("aarti") && k !== "rkk" && !k.includes("nivedan"),
        ),
      ],
      [
        "आरती एवं स्तुति",
        modes.filter((k) => k.includes("aarti") || k === "rkk"),
      ],
      ["निवेदन", modes.filter((k) => k.includes("nivedan"))],
    ];
    for (const [labelText, keys] of lists) {
      const subset = keys.filter((k) => matches(titleOf(k), k, aliases[k]));
      if (labelText && subset.length) rows.push(group(labelText));
      for (const k of subset) {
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
    if (shortcuts.length) rows.push(group("श्री भाईजी जयन्ती महोत्सव के पद"));
    for (const entry of shortcuts) {
      rows.push(
        row("shortcut" + entry.id, entry.title, () =>
          open("jayanti", entry.id),
        ),
      );
    }
  } else if (view === "books") {
    const list = Object.keys(catalog)
      .filter((k) =>
        matches(catalog[k].title, catalog[k].en, catalog[k].author),
      )
      .sort((i, j) => catalog[i].title.localeCompare(catalog[j].title, "hi"));
    const initial = (k) =>
      /^[a-z]/i.test(catalog[k].title) ? "A–Z" : catalog[k].title[0];
    const bookRow = (k) =>
      row(k, catalog[k].title, () => {
        const next = [k, ...recent.filter((i) => i !== k)].slice(0, 3);
        setRecent(next);
        try {
          localStorage.setItem("pr.recent.books", JSON.stringify(next));
        } catch {
          /* Recents still work in memory. */
        }
        scroll.current = end.current.scrollTop;
        setDetail(k);
        end.current.scrollTop = 0;
      });
    if (!query && recent.some((k) => catalog[k]))
      rows.push(
        group("हाल में देखी गई"),
        ...recent
          .filter((k) => catalog[k])
          .map((k) =>
            React.createElement("div", { key: "recent" + k }, bookRow(k)),
          ),
      );
    if (list.length)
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
                    ...end.current.querySelectorAll("[data-letter]"),
                  ].find((n) => n.dataset.letter === e.target.value);
                  end.current.scrollTop = item ? item.offsetTop - 50 : 0;
                },
              },
              React.createElement("option", { value: "" }, "अक्षर से चुनें"),
              ...[...new Set(list.map(initial))].map((l) =>
                React.createElement("option", { key: l }, l),
              ),
            ),
        ),
      );
    rows.push(
      ...list.map((k) =>
        React.createElement(
          "div",
          { key: k, "data-letter": initial(k) },
          bookRow(k),
        ),
      ),
    );
  } else if (view === "listen") {
    if (matches("पद रत्नाकर", "pad ratnakar"))
      rows.push(
        row(
          "pad",
          "पद रत्नाकर",
          () => open("pad", resume("pad").id),
          label("pad", resume("pad").id),
        ),
      );
    const items = shodash.items
      .map((x, id) => ({ id, text: x.title }))
      .filter((x) =>
        matches(x.text, "षोडशगीत", "shodash", label("shodash", x.id)),
      );
    if (items.length)
      rows.push(
        group("षोडशगीत"),
        ...items.map((x) =>
          row(
            x.id,
            x.text,
            () => open("shodash", x.id),
            label("shodash", x.id),
          ),
        ),
      );
  } else if (view === "videos") {
    const titles = [
      "भक्त धन्ना चरित्र",
      "भक्त जयदेव चरित",
      "भक्त चन्द्रहास चरित्र",
      "महाशिवरात्रि कीर्तन",
      "चैतन्य लीला",
      "अष्टयाम लीला",
    ].filter((x) => matches(x));
    if (titles.length)
      rows.push(
        group("वीडियो सूची"),
        ...titles.map((t) =>
          React.createElement("p", { key: t, className: "pr-line" }, t),
        ),
        React.createElement(
          "p",
          { className: "pr-note", key: "note" },
          "इस परीक्षण में केवल सूची उपलब्ध है।",
        ),
      );
  }
  const placeholder = {
    menu: "संग्रह खोजें",
    books: "पुस्तक या लेखक खोजें",
    listen: "पाठ खोजें",
    videos: "वीडियो खोजें",
  }[view];
  React.useLayoutEffect(() => {
    if (!detail && scroll.current) {
      end.current.scrollTop = scroll.current;
      scroll.current = 0;
    }
  }, [detail]);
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
          onClick: () => (detail ? setDetail(null) : history.back()),
        },
        icon("left"),
      ),
      React.createElement("h1", null, detail ? "पुस्तक" : title),
      React.createElement(
        "button",
        { "aria-label": "पाठ पर लौटें", onClick: () => history.back() },
        icon("book"),
      ),
    ),
    !detail &&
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
            end.current.scrollTop = 0;
          },
        }),
        query &&
          React.createElement(
            "button",
            {
              "aria-label": "खोज साफ करें",
              onClick: () => {
                setQuery("");
                search.current.focus();
                end.current.scrollTop = 0;
              },
            },
            React.createElement("span", { "aria-hidden": true }, "×"),
          ),
      ),
    React.createElement(
      "div",
      { ref: end, className: "pr-scroll" },
      detail
        ? React.createElement(
            "article",
            null,
            React.createElement("h2", null, catalog[detail].title),
            catalog[detail].title !== catalog[detail].en &&
              React.createElement("p", null, catalog[detail].en),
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
              "कोई मेल नहीं मिला।",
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

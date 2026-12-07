/* Layout and behaviour. All content lives in data.js; you should not need to edit this file. */
{
  // ---- data: keep working (and explain) if data.js is broken or half-edited ----
  const SITE = window.SITE && typeof window.SITE === "object" ? window.SITE : null;
  const TEXT = (SITE && SITE.text) || {};
  // the entries list may also hold group lines, { group_en: "...", group_zh: "..." }; `entries` is the entries alone.
  // Anything with an id or a title is an entry, so a group_en typed inside an entry never hides that entry.
  const isEntry = x => "id" in x || "title_en" in x || "title_zh" in x;
  const isGroup = x => !isEntry(x) && ("group_en" in x || "group_zh" in x);
  const list = (SITE && Array.isArray(SITE.entries) ? SITE.entries : []).filter(e => e && typeof e === "object");
  const entries = list.filter(x => !isGroup(x));
  // the bibliography: one line of text per source; empty lines are skipped
  const sources = (SITE && Array.isArray(SITE.sources) ? SITE.sources : []).filter(s => s != null && typeof s !== "object").map(s => String(s).trim()).filter(Boolean);

  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");   // read live, so changing the setting applies at once
  const KEY = "site-lang";

  let lang = "en";
  try { const saved = localStorage.getItem(KEY); if (saved === "en" || saved === "zh") lang = saved; } catch (e) { /* storage unavailable */ }

  let current = -1;     // index of the entry shown in the detail view (-1: none)
  let opener = null;    // element to return focus to when the detail view closes

  // Cards are matched by position, so ids never break clicking; a missing or repeated id is still worth a warning.
  {
    const seen = new Set();
    for (const e of entries) {
      const id = String(e.id ?? "").trim();
      if (!("id" in e) && !("title_en" in e) && !("title_zh" in e))   // most likely a group line with a misspelled key
        console.warn("data.js: an entry has no id and no title. If it is meant to be a group line, write its keys exactly group_en and group_zh (small letters, with the _):", e);
      else if (!id || seen.has(id)) console.warn("data.js: an entry has a missing or duplicate id:", e.title_en ?? e);
      seen.add(id);
      if ("group_en" in e || "group_zh" in e)
        console.warn(`data.js: entry "${e.title_en ?? e.id}" has group_en / group_zh inside it, which does nothing. A group is a line of its own, { group_en: "...", group_zh: "..." }, just above the group's first entry.`);
      // e.g. a group line pasted inside an entry's paragraph list: it is skipped (see paras below)
      for (const k of ["body_en", "body_zh"])
        if (Array.isArray(e[k]) && e[k].some(p => p && typeof p === "object"))
          console.warn(`data.js: the ${k} list of entry "${e.title_en ?? e.id}" holds something that is not text (a group line pasted inside it?); it is skipped`);
    }
  }

  // Each group line starts a group: the entries below it, up to the next group line. A group is { line, from, to }:
  // its group line (null for entries above the first group line) and its entries, entries[from] to entries[to - 1].
  // With no group lines there is one group, null, holding every entry: one plain grid, as before.
  const groups = [];
  {
    let n = 0;
    const empty = v => !String(v ?? "").trim();
    for (const x of list) {
      if (isGroup(x)) {
        // warnings say where the line is, as it may have no title to recognise it by
        const at = `data.js: the group line ${n < entries.length ? `above entry ${String(n + 1).padStart(2, "0")}` : "at the end of the entries"}`;
        const extra = Object.keys(x).filter(k => k !== "group_en" && k !== "group_zh");
        if (extra.length) console.warn(`${at} also has ${extra.slice(0, 3).join(", ")}${extra.length > 3 ? ", ..." : ""}, which a group line doesn't use. A group line is a line of its own, just above its group's first entry: { group_en: "...", group_zh: "..." }`);
        if (empty(x.group_en)) console.warn(empty(x.group_zh) ? `${at} has no title, so its entries are shown without a caption` : `${at} has no English title (group_en), so the Chinese one is shown on the English page too`);
        groups.push({ line: x, from: n, to: n, at });
        continue;
      }
      if (!groups.length) groups.push({ line: null, from: n, to: n });
      groups[groups.length - 1].to = ++n;
    }
    // a group line with no entries below it (just above another group line, or at the end) is left out
    for (const g of groups.filter(g => g.to === g.from)) {
      console.warn(`${g.at} has no entries below it, so it is not shown`);
      groups.splice(groups.indexOf(g), 1);
    }
  }
  const groupOf = i => groups.find(g => i >= g.from && i < g.to);

  // ---- helpers ----
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // empty: null, "", "   ", [] or a list of empty strings
  const blank = v => v == null || (Array.isArray(v) ? !v.some(p => p != null && String(p).trim()) : !String(v).trim());
  // site text in the current language; an empty Chinese value falls back to English
  const t = key => {
    const v = TEXT[key];
    if (v == null) return "";
    if (typeof v !== "object") return String(v);
    return String(blank(v[lang]) ? (v.en ?? "") : v[lang]);
  };
  // an entry field in the current language, e.g. f(entry, "title"); an empty Chinese field falls back to English
  const f = (entry, field) => { const v = entry[`${field}_${lang}`]; return blank(v) ? (entry[`${field}_en`] ?? "") : v; };
  // the language t(key) and f(entry, field) are really shown in: "en" where English stands in for a missing translation
  const tLang = key => { const v = TEXT[key]; return lang !== "en" && v && typeof v === "object" && blank(v[lang]) && !blank(v.en) ? "en" : lang; };
  const fLang = (entry, field) => lang !== "en" && blank(entry[`${field}_${lang}`]) && !blank(entry[`${field}_en`]) ? "en" : lang;
  // such English is marked lang="en", so screen readers use an English voice and style.css keeps English type
  const langAttr = l => l === lang ? "" : ` lang="${l}"`;
  const markLang = (el, l) => { if (l === lang) el.removeAttribute("lang"); else el.lang = l; };
  const paras = v => (Array.isArray(v) ? v : String(v ?? "").split(/\n\s*\n/)).filter(p => p != null && typeof p !== "object" && String(p).trim());
  const num = i => String(i + 1).padStart(2, "0");
  // a group's caption ("" for none, as above the first group line), the language it is shown in, and its numeral I, II, III ...
  // (only captioned groups are counted). A caption shows in both languages or in neither (with no group_en, the English
  // page shows group_zh), so the groups, their numerals and the reader's place stay the same across a language switch.
  const gName = g => !g || !g.line ? "" : blank(f(g.line, "group")) ? String(g.line.group_zh ?? "") : f(g.line, "group");
  const gLang = g => g && g.line ? fLang(g.line, "group") : lang;
  const roman = n => [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, r]) => { for (; n >= v; n -= v) s += r; return s; }, "");
  const gNo = g => roman(groups.filter(x => x.from <= g.from && !blank(gName(x))).length);
  // "/images/x.jpg", "./images/x.jpg" or "images\x.jpg" -> "images/x.jpg", so paths work on GitHub Pages and from disk
  const src = p => String(p).trim().replace(/\\/g, "/").replace(/^\.?\/(?!\/)/, "");
  // image_focus: the part of the picture a card keeps when it crops it to its frame: "top", "bottom", "left",
  // "right", "center" (the default), two of these ("top left"), or percentages ("50% 20%")
  const FOCUS = /^(?:top|bottom|left|right|center|\d{1,3}(?:\.\d+)?%)(?:\s+(?:top|bottom|left|right|center|\d{1,3}(?:\.\d+)?%))?$/i;
  const focus = e => {
    const v = e.image_focus == null ? "" : String(e.image_focus).trim().replace(/\s+/g, " ");
    if (!v) return "";
    // the pattern keeps anything unsafe out of the style; the browser check catches pairs it rejects, like "top top"
    if (FOCUS.test(v) && (!window.CSS || !CSS.supports || CSS.supports("object-position", v))) return ` style="object-position:${v.toLowerCase()}"`;
    console.warn(`data.js: entry ${e.id || ""} has image_focus "${v}"; use top, bottom, left, right or center`);
    return "";
  };

  // Hebrew in any text is set apart in a <bdi>, so it reads right to left without pulling the punctuation and
  // numbers next to it into its run: "(\u05DB\u05D4, \u201C25\u201D)" keeps that order. Hebrew words joined by spaces, or by " or '
  // as in \u05DB"\u05D4, stay one phrase. Tags are skipped.
  const HE = "[\\u0590-\\u05FF\\uFB1D-\\uFB4F]+";
  const HE_RUN = new RegExp(`(<[^>]*>)|${HE}(?:(?:\\s+|&quot;|&#39;)${HE})*`, "g");
  const tagHE = html => html.replace(HE_RUN, (m, tag) => tag ? m : `<bdi lang="he">${m}</bdi>`);
  // and Chinese inside English text gets Noto Serif SC, stays upright and is announced as Chinese
  const CJK_RUN = /(<[^>]*>)|[\u2E80-\u2FFF\u3000-\u303F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF\u{20000}-\u{2FA1F}]+/gu;
  const tagScripts = (html, l) => l !== "en" ? tagHE(html)
    : tagHE(html).replace(CJK_RUN, (m, tag) => tag ? m : `<span class="cjk" lang="zh-Hans">${m}</span>`);
  // light markup for authors:  *italic*  everywhere, and  [link text](https://...)  in body text and captions
  // (a URL may contain one level of parentheses, as Wikipedia links often do)
  const ITALIC = /\*([^*\n]+)\*/g;
  const LINK = /\[([^\]\n]+)\]\((https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\)/g;
  // l: the language the text is written in (tLang / fLang); the page language by default
  const plain = (s, l = lang) => tagScripts(esc(s).replace(ITALIC, "<em>$1</em>"), l);
  const rich = (s, l = lang) => tagScripts(esc(s).replace(LINK, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(ITALIC, "<em>$1</em>"), l);
  // a source (always English): like rich(), and a web address written out in full becomes a link by itself.
  // A . , ; : ) ] or * right after the address stays outside the link (Chicago ends a source with a period);
  // round brackets inside it are kept, as in Wikipedia links. The text is escaped by then, so " < > end an address.
  // A * inside an address is written as &#42;, so the italic step can't pair it up with another *.
  const URL_CH = String.raw`(?:&amp;|&#39;|[^\s&()“”‘’])`;
  const CITE_LINK = new RegExp(String.raw`${LINK.source}|https?:\/\/(?:${URL_CH}|\(${URL_CH}*\))*(?:[^\s&().,;:\]*“”‘’]|\(${URL_CH}*\))`, "g");
  const cite = s => tagScripts(esc(s).replace(CITE_LINK, (m, text, href) => {
    const u = (href || m).replace(/\*/g, "&#42;");
    return href
      ? `<a href="${u}" target="_blank" rel="noopener">${text}</a>`       // [text](https://...)
      : `<a href="${u}" target="_blank" rel="noopener">${u}</a>`;         // a bare address
  }).replace(ITALIC, "<em>$1</em>"), "en");

  const ICON_ARROW = '<svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true" focusable="false"><path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  // the empty image slot is decoration, so screen readers skip it
  const slot = () => `<div class="slot" aria-hidden="true"><span${langAttr(tLang("image"))}>${esc(t("image") || (lang === "zh" ? "图片" : "Image"))}</span></div>`;

  // when an image path is wrong, show the empty slot instead of a broken-image icon (and say why in the console)
  document.addEventListener("error", ev => {
    const img = ev.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.fallback === undefined) return;
    console.warn("Image not found; check the path and capital letters in data.js:", img.getAttribute("src"));
    const box = img.parentElement;
    if (!box) return;
    box.classList.remove("has");
    box.innerHTML = slot();
  }, true);

  // a picture fades in once it has loaded instead of popping in (style.css); one the browser already has shows at once
  document.addEventListener("load", ev => { if (ev.target instanceof HTMLImageElement) ev.target.classList.add("loaded"); }, true);
  const markLoaded = box => { for (const img of box.querySelectorAll("img")) if (img.complete) img.classList.add("loaded"); };

  // ---- static text ----
  const syncToggles = () => {
    for (const b of document.querySelectorAll(".lang-opt")) b.setAttribute("aria-pressed", String(b.dataset.l === lang));
  };

  const renderText = () => {
    root.lang = lang === "zh" ? "zh-Hans" : "en";
    root.dataset.lang = lang;
    const title = t("title").replace(/\*/g, "");
    if (title) document.title = title;
    for (const el of document.querySelectorAll("[data-i18n]")) {
      if (el.dataset.def === undefined) el.dataset.def = el.textContent.trim();   // the text in index.html, kept as a fallback
      const v = t(el.dataset.i18n);
      const l = v ? tLang(el.dataset.i18n) : "en";                                  // the index.html fallback is English
      if (v) el.innerHTML = plain(v, l); else el.textContent = el.dataset.def;
      markLang(el, l);
    }
    for (const g of document.querySelectorAll("[data-lang-group]")) {
      g.setAttribute("aria-label", t("language") || (lang === "zh" ? "语言" : "Language"));
      markLang(g, tLang("language"));
    }
    syncToggles();
    $("close").setAttribute("aria-label", t("close") || (lang === "zh" ? "关闭" : "Close"));
    markLang($("close"), tLang("close"));
    const n = entries.length;
    $("count").textContent = !SITE ? "" : lang === "zh" ? `共 ${n} 条` : `${n} ${n === 1 ? "entry" : "entries"}`;
  };

  // ---- cards ----
  const cardButton = i => $("cards").querySelector(`button[data-i="${i}"]`);

  // the text on a plate: its summary or, when it has none, the opening of its text (style.css cuts that to three lines)
  const cardText = e => {
    const s = f(e, "summary");
    if (!blank(s)) return { text: s, l: fLang(e, "summary"), excerpt: false };
    const p = paras(f(e, "body"))[0];
    return { text: p == null ? "" : String(p).replace(LINK, "$1"), l: fLang(e, "body"), excerpt: true };
  };

  // one catalogue plate; h: its title's heading level ("h4" under a group caption, so headings nest correctly)
  const card = (e, i, h) => {
    const { text: summary, l: sl, excerpt } = cardText(e);
    const hasSum = !blank(summary) && !excerpt;   // a summary describes the plate's button; an excerpt is only a preview
    const tl = fLang(e, "title");
    // the title text sits in a span so its hover underline can follow each line of a wrapped title
    return `
      <li style="--i:${i}">
        <article class="card">
          <div class="thumb">${e.image
            ? `<img src="${esc(src(e.image))}" alt="" loading="lazy" decoding="async"${focus(e)} data-fallback>`
            : slot()}</div>
          <div class="card-text">
            <span class="no" aria-hidden="true">${num(i)}</span>
            <${h} class="card-title"${langAttr(tl)}><button type="button" data-i="${i}" aria-haspopup="dialog"${hasSum ? ` aria-describedby="sum-${i}"` : ""}><span class="t">${plain(f(e, "title"), tl)}</span></button></${h}>
            ${hasSum ? `<p id="sum-${i}"${langAttr(sl)}>${plain(summary, sl)}</p>` : blank(summary) ? "" : `<p class="excerpt"${langAttr(sl)}>${plain(summary, sl)}</p>`}
            <span class="more" aria-hidden="true"${langAttr(tLang("read_more"))}>${esc(t("read_more"))} ${ICON_ARROW}</span>
          </div>
        </article>
      </li>`;
  };

  const renderCards = () => {
    if (!entries.length) {
      $("cards").innerHTML = SITE ? `<ul class="cards" role="list"><li class="empty"${langAttr(tLang("empty"))}>${esc(t("empty") || (lang === "zh" ? "暂无条目。" : "No entries yet."))}</li></ul>` : "";
      return;
    }
    // a language switch can finish after focus has moved onto a card: give focus back to the same card afterwards
    const a = document.activeElement;
    const focused = a && $("cards").contains(a) ? a.dataset.i : undefined;
    // each group is a grid of plates; a group with a title gets a caption over it and becomes a section named by it
    $("cards").innerHTML = groups.map((g, k) => {
      const name = gName(g), nl = gLang(g), h = blank(name) ? "h3" : "h4";
      const grid = `<ul class="cards" role="list">${entries.slice(g.from, g.to).map((e, j) => card(e, g.from + j, h)).join("")}</ul>`;
      if (blank(name)) return grid;
      return `
      <section class="group" aria-labelledby="group-${k}">
        <h3 class="group-h" id="group-${k}" style="--i:${g.from}"${langAttr(nl)}><span class="group-no" aria-hidden="true">${gNo(g)}</span> ${plain(name, nl)}</h3>
        ${grid}
      </section>`;
    }).join("");
    markLoaded($("cards"));
    if (focused !== undefined) { const b = cardButton(focused); if (b) b.focus({ preventScroll: true }); }
  };

  // ---- sources: drawn once, as they read the same in both languages (only the heading switches) ----
  const renderSources = () => {
    const list = $("source-list");
    if (!sources.length || !list) return;   // no sources (or a broken data.js): the section stays hidden
    list.innerHTML = sources.map(s => `<li>${cite(s)}</li>`).join("");
    $("sources").hidden = false;
  };

  // ---- detail view ----
  const dlg = $("detail");
  const sheet = dlg.querySelector(".sheet");
  const inner = $("d-inner");

  const renderDetail = () => {
    const e = entries[current];
    if (!e) return;
    const cap = f(e, "image_caption"), cl = fLang(e, "image_caption");
    const caption = blank(cap) ? "" : `<figcaption${langAttr(cl)}>${rich(cap, cl)}</figcaption>`;
    const fig = $("d-figure");
    if (e.image) {
      const alt = f(e, "image_alt");
      if (blank(alt)) console.warn(`data.js: entry ${num(current)} has an image but no image_alt_${lang}`);
      fig.innerHTML = `<div class="d-img has"><img src="${esc(src(e.image))}" alt="${esc(alt)}"${langAttr(fLang(e, "image_alt"))} decoding="async" data-fallback></div>${caption}`;
      markLoaded(fig);
      fig.removeAttribute("role");
    } else {
      fig.innerHTML = `<div class="d-img">${slot()}</div>${caption}`;
      fig.setAttribute("role", "none");   // an empty placeholder is not a figure for screen readers
    }
    $("d-no").textContent = num(current);
    const g = groupOf(current), gn = gName(g), gl = gLang(g);
    $("d-group").hidden = blank(gn);
    $("d-group").innerHTML = blank(gn) ? "" : plain(gn, gl);
    markLang($("d-group"), gl);
    const tl = fLang(e, "title"), bl = fLang(e, "body");
    $("d-title").innerHTML = plain(f(e, "title"), tl);
    markLang($("d-title"), tl);
    $("d-body").innerHTML = paras(f(e, "body")).map(p => `<p>${rich(p, bl)}</p>`).join("");
    markLang($("d-body"), bl);
    // the entry's sources, e.g. "Laytner 30; Eber 32.": written once, the same in both languages; only the label switches
    const ref = e.sources == null || typeof e.sources === "object" ? "" : String(e.sources).trim();
    const label = t("entry_sources") || (lang === "zh" ? "资料来源" : "Sources");
    $("d-cite").hidden = !ref;
    $("d-cite").innerHTML = !ref ? "" : `<span class="d-cite-l"${langAttr(tLang("entry_sources"))}>${esc(label)}${lang === "zh" ? "：</span>" : ":</span> "}<span lang="en">${rich(ref, "en")}</span>`;
    // the entries either side, like the "next plate" line at the foot of a catalogue page (none before 01 or after the last)
    const step = (d, key, fallback) => {
      const x = entries[current + d];
      if (!x) return "";
      const xl = fLang(x, "title");
      return `<button type="button" class="d-step" data-step="${d}"><span class="d-step-l"${langAttr(tLang(key))}>${esc(t(key) || fallback)}</span>`
        + `<span class="d-step-t"><span class="d-step-no" aria-hidden="true">${num(current + d)}</span> <span class="t"${langAttr(xl)}>${plain(f(x, "title"), xl)}</span></span></button>`;
    };
    $("d-nav").innerHTML = step(-1, "previous", lang === "zh" ? "上一条" : "Previous") + step(1, "next", lang === "zh" ? "下一条" : "Next");
    $("d-nav").setAttribute("aria-label", t("entries_label") || (lang === "zh" ? "条目" : "Entries"));
  };

  // lock the page behind the sheet without the page jumping sideways when a classic scrollbar disappears
  const lockScroll = on => {
    if (on) {
      if (root.classList.contains("locked")) return;   // still locked while the last picture flew home: measuring now would find no scrollbar
      root.style.setProperty("--sbw", (window.innerWidth - root.clientWidth) + "px");   // scrollbar width; 0 on phones and macOS
      root.classList.add("locked");
    } else {
      root.classList.remove("locked");
      root.style.removeProperty("--sbw");
    }
  };

  // classic scrollbars (Windows) take room beside the text, overlay ones (macOS, phones) don't: style.css slims the classic kind in the sheet
  {
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;top:-200px;width:100px;height:100px;overflow:scroll";
    document.body.append(probe);
    root.classList.toggle("classic-sb", probe.offsetWidth > probe.clientWidth);
    probe.remove();
  }

  // move the page at once, unseen: style.css makes in-page links glide, but these jumps happen behind the reader's back
  const instantly = fn => { root.style.scrollBehavior = "auto"; fn(); root.style.removeProperty("scroll-behavior"); };

  let closing = false, closeTimer = 0, openedAt = 0, downOnBackdrop = false;
  const wide = window.matchMedia("(min-width: 601px)");   // wider than a phone: a centred sheet, not a bottom sheet

  // the point the sheet grows out of and shrinks back toward: the centre of entry i's card, measured from the sheet's
  // top left corner (style.css uses it as transform-origin). The sheet sits centred in the window.
  const aimAt = i => {
    const b = cardButton(i), r = b && b.closest(".card").getBoundingClientRect();
    if (!r) return;
    const x = (root.clientWidth - dlg.offsetWidth) / 2, y = (root.clientHeight - dlg.offsetHeight) / 2;
    dlg.style.setProperty("--from", `${Math.round(r.left + r.width / 2 - x)}px ${Math.round(r.top + r.height / 2 - y)}px`);
  };

  // ---- the picture travels: opening an entry grows the card's picture into the sheet's, closing settles it back.
  // The browser's View Transitions do the work; on phones (where the sheet slides up from the bottom), with
  // reduced motion, with no picture, or in a browser without them, the sheet grows and shrinks on its own.
  // Both pictures are named "plate" while they travel (style.css animates that name).
  const morphs = () => typeof document.startViewTransition === "function" && !motion.matches && wide.matches;
  const thumbOf = i => { const b = cardButton(i), p = b && b.closest(".card").querySelector(".thumb img"); return p && p.complete && p.naturalWidth ? p.parentElement : null; };
  // the part of the window below the sticky header
  const view = () => { const top = document.querySelector(".top"); return { top: top ? Math.max(0, top.getBoundingClientRect().bottom) : 0, bottom: innerHeight }; };
  // at least `part` of it in view (inside `box`, or the window below the header): a picture hidden behind an edge would fly out from behind it
  const inView = (el, box, part) => {
    const r = el.getBoundingClientRect(), b = box ? box.getBoundingClientRect() : view();
    return r.height > 0 && Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top) > r.height * part;
  };
  const focusOf = thumb => getComputedStyle(thumb.querySelector("img")).objectPosition;
  let trip = 0;            // the latest flight: one cut short by a newer one must not tidy up after it
  let named = [];          // the pictures the latest flight named "plate": the next flight clears them, so one cut short leaves no name behind
  let closeAfter = false;  // Esc pressed while the picture was still flying in: it lands first, then flies home
  const travel = (kind, from, update, to, focus) => {
    const mine = ++trip;
    for (const el of named) el.style.viewTransitionName = "";
    named = [from];
    root.classList.remove("vt-open", "vt-close");
    root.classList.add(kind);
    root.style.setProperty("--plate-focus", focus);   // a card crops its picture around image_focus; the flight keeps that crop
    from.style.viewTransitionName = "plate";
    let end = null;
    const vt = document.startViewTransition(async () => {
      from.style.viewTransitionName = "";
      update();
      end = to();
      if (!end || mine !== trip) return;   // a newer flight has taken over
      end.style.viewTransitionName = "plate";
      named.push(end);
      // wait (briefly) until the big picture is decoded, so the flight never lands on an empty frame
      if (end.decode) await Promise.race([end.decode().catch(() => {}), new Promise(r => setTimeout(r, 150))]);
    });
    vt.ready.catch(() => {});   // a skipped transition is not an error
    vt.finished.finally(() => {
      if (mine !== trip) return;
      from.style.viewTransitionName = "";
      if (end) end.style.viewTransitionName = "";
      named = [];
      root.classList.remove(kind);
      root.style.removeProperty("--plate-focus");
      if (kind === "vt-close" && !dlg.open) lockScroll(false);   // the page's scrollbar comes back once the picture has landed
      if (closeAfter) { closeAfter = false; close(); return; }
      // a click while the picture flew (the second click of a double-click) went to the page itself, as browsers do
      // during a transition, and took focus off the sheet: give it back, so the keys still scroll and step through it
      if (dlg.open && !closing && !dlg.contains(document.activeElement)) { inner.classList.add("quiet"); inner.focus({ preventScroll: true }); }
    });
  };

  const open = (i, from) => {
    if (!entries[i]) return;
    settleSwap();
    clearTimeout(closeTimer);
    closing = closeAfter = false;
    dlg.classList.remove("closing");
    const thumb = !dlg.open && morphs() ? thumbOf(i) : null;
    // not from a picture partly under the header: it would fly out over the header
    const fly = !!thumb && inView(thumb, null, .25) && thumb.getBoundingClientRect().top >= view().top - 2;
    const show = () => {
      current = i;
      opener = from && document.contains(from) ? from : cardButton(i);
      renderDetail();
      if (!dlg.open) {
        dlg.classList.toggle("morph", fly);   // the sheet's picture arrives by flight, not with the text
        lockScroll(true);
        dlg.showModal();
        aimAt(i);
      }
      openedAt = performance.now();
      inner.scrollTop = 0;   // after showModal, when the box exists
      sheet.classList.remove("scrolled");
      // focus the text, so the arrow keys, Page Down and Space scroll it at once (Shift+Tab reaches the close button);
      // no ring for this first focus, which the reader didn't move there themselves
      inner.classList.add("quiet");
      inner.focus({ preventScroll: true });
    };
    if (fly) travel("vt-open", thumb, show, () => inner.querySelector(".d-img img"), focusOf(thumb));
    else show();
  };

  const close = () => {
    if (!dlg.open || closing) return;
    if (root.classList.contains("vt-open")) { closeAfter = true; return; }   // the picture is still flying in (see travel)
    closing = true;
    // after moving through entries, bring the card of the entry being closed into view behind the sheet
    const card = cardButton(current);
    if (card) instantly(() => card.closest("li").scrollIntoView({ block: "nearest" }));
    const img = morphs() && inner.querySelector(".d-img img"), thumb = img && thumbOf(current);
    if (thumb && inView(img, inner, .9)) {
      sheet.style.viewTransitionName = "sheet";   // the sheet sinks away on its own while the picture flies home
      // the page stays locked (no scrollbar) until the picture has landed: travel() unlocks it
      travel("vt-close", img, () => { sheet.style.viewTransitionName = ""; dlg.close(); }, () => thumb, focusOf(thumb));
      return;
    }
    // the exit starts from wherever the entrance has got to, so closing straight after opening never jumps
    const now = getComputedStyle(dlg);
    dlg.style.setProperty("--o", now.opacity);
    dlg.style.setProperty("--t", now.transform);
    dlg.style.setProperty("--bo", getComputedStyle(dlg, "::backdrop").opacity);
    if (wide.matches) aimAt(current);   // it shrinks back toward the card (another one, after moving through entries)
    dlg.classList.add("closing");
    closeTimer = setTimeout(() => dlg.close(), motion.matches ? 160 : 260);   // matches the closing animations in style.css
  };

  // one clean-up path, however the dialog was closed (button, Esc, backdrop, or by the browser itself)
  dlg.addEventListener("close", () => {
    clearTimeout(closeTimer);
    closing = closeAfter = false;
    dlg.classList.remove("closing", "morph");
    for (const p of ["--o", "--t", "--bo"]) dlg.style.removeProperty(p);
    if (!root.classList.contains("vt-close")) lockScroll(false);   // during the picture's flight home, travel() unlocks
    // the cards may have been re-rendered (language switch) while the sheet was open: find the same card again
    const back = opener && document.contains(opener) ? opener : cardButton(current);
    current = -1;
    if (back) back.focus();
  });

  $("cards").addEventListener("click", ev => {
    const card = ev.target.closest(".card");
    const b = card && card.querySelector("button[data-i]");
    if (b) open(Number(b.dataset.i), b);
  });
  $("close").addEventListener("click", close);
  $("d-done").addEventListener("click", close);
  dlg.addEventListener("cancel", ev => { ev.preventDefault(); close(); });   // Esc
  // A click outside the sheet closes it, but only when the press also started outside (so a text selection
  // dragged past the edge doesn't) and not straight after opening (so a double-click on a card doesn't).
  dlg.addEventListener("pointerdown", ev => { downOnBackdrop = ev.target === dlg; });
  dlg.addEventListener("click", ev => {
    const outside = ev.target === dlg && downOnBackdrop;
    downOnBackdrop = false;
    if (outside && performance.now() - openedAt > 400) close();
  });
  // a hairline appears under the sheet's top bar once the text scrolls beneath it
  inner.addEventListener("scroll", () => sheet.classList.toggle("scrolled", inner.scrollTop > 4), { passive: true });
  inner.addEventListener("blur", () => inner.classList.remove("quiet"));   // tabbing back to the text shows its ring again

  // move the open sheet to the entry before (d = -1) or after (d = 1): the text slides a little out and the next slides in
  let target = -1, stepping = null;   // the entry the sheet is moving to, and the slide-out under way
  const go = d => {
    const i = (target >= 0 ? target : current) + d;
    if (!dlg.open || closing || !entries[i] || root.classList.contains("vt-open")) return;   // not while a picture is still flying in
    if (motion.matches || !inner.animate) { open(i); return; }
    target = i;
    if (stepping) return;   // a quick second press: the slide under way lands on the newer entry
    stepping = inner.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-d * 16}px)` }],
      { duration: 140, easing: "ease-in", fill: "forwards" });
    stepping.finished.then(() => {
      const out = stepping, to = target, dir = Math.sign(to - current) || d;   // the way the reader really went (quick presses may reverse it)
      stepping = null; target = -1;
      if (dlg.open && !closing) {
        open(to);
        inner.animate([{ opacity: 0, transform: `translateX(${dir * 16}px)` }, { opacity: 1, transform: "none" }],
          { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
        out.cancel();
      } else if (dlg.open) dlg.addEventListener("close", () => out.cancel(), { once: true });   // closing meanwhile: the text stays faded while the sheet leaves
      else out.cancel();
    }, () => { stepping = null; target = -1; });
  };
  $("d-nav").addEventListener("click", ev => {
    const b = ev.target.closest(".d-step");
    if (b) go(Number(b.dataset.step));
  });
  // the Left / Right arrow keys step through the entries too (Alt+Left stays the browser's Back)
  dlg.addEventListener("keydown", ev => {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.isComposing) return;
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    ev.preventDefault();
    go(ev.key === "ArrowRight" ? 1 : -1);
  });

  // phones: drag the sheet down by its top bar to put it away, as with any bottom sheet; a short drag springs back
  {
    const grip = sheet.querySelector(".sheet-bar");
    let y0 = null, dy = 0, t0 = 0;
    grip.addEventListener("pointerdown", ev => {
      if (wide.matches || ev.pointerType === "mouse" || ev.target.closest("button") || closing) return;
      y0 = ev.clientY; dy = 0; t0 = performance.now();
      grip.setPointerCapture(ev.pointerId);
    });
    grip.addEventListener("pointermove", ev => {
      if (y0 === null) return;
      dy = Math.max(0, ev.clientY - y0);
      dlg.style.transform = `translateY(${dy}px)`;   // the sheet follows the finger
    });
    const release = () => {
      if (y0 === null) return;
      y0 = null;
      if (dy > 96 || (dy > 24 && dy / (performance.now() - t0) > .45)) close();   // far enough, or flicked: away it goes, from where it is
      else if (dy && !motion.matches) dlg.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.2,.7,.2,1)" });
      dlg.style.transform = "";
    };
    grip.addEventListener("pointerup", release);
    grip.addEventListener("pointercancel", release);
  }

  // printing with an entry open prints just that entry, in full: a copy of it goes into the page for the printer
  // (an open dialog can't flow onto a second sheet of paper), and style.css hides everything else
  window.addEventListener("beforeprint", () => {
    if (!dlg.open || current < 0) return;
    const copy = document.createElement("article");
    copy.className = "print-entry";
    copy.append($("d-no").cloneNode(true), ...[...inner.children].filter(el => !el.matches(".d-nav, .d-done")).map(el => el.cloneNode(true)));
    for (const el of copy.querySelectorAll("[id]")) el.removeAttribute("id");
    document.body.append(copy);
    root.classList.add("print-one");
  });
  window.addEventListener("afterprint", () => {
    root.classList.remove("print-one");
    for (const el of document.querySelectorAll(".print-entry")) el.remove();
  });

  // ---- language ----
  const apply = () => { renderText(); renderCards(); renderDetail(); };

  // The web-font stylesheet loads without holding up the page (see index.html). Font requests wait until it has
  // arrived (or failed): before then the browser doesn't know the fonts exist.
  const webfonts = $("webfonts");
  const cssReady = new Promise(r => {
    if (!webfonts || webfonts.media !== "print") return r();   // already arrived, or index.html loads it the old way
    webfonts.addEventListener("load", r, { once: true });
    webfonts.addEventListener("error", r, { once: true });
  });

  // the text on screen in language l (the page's own by default)
  const screenText = (l = lang) => {
    const was = lang, e = entries[current];
    lang = l;
    try {
      return [
        ...Object.keys(TEXT).map(k => t(k)),
        ...groups.map(gName),
        ...entries.map(x => f(x, "title") + cardText(x).text),
        e ? f(e, "image_caption") + paras(f(e, "body")).join("") : ""
      ].join("") || " ";
    } finally { lang = was; }
  };

  // Resolve when the glyphs for the text on screen have loaded, or after maxWait ms.
  // document.fonts.load(font, text) downloads only the font files that cover `text`.
  const fontsReady = (maxWait = 1200) => {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const sample = screenText();
    const faces = lang === "zh" ? ['400 17px "Noto Serif SC"'] : ['400 19px "EB Garamond"', 'italic 400 19px "EB Garamond"'];
    const load = cssReady.then(() => {
      const jobs = faces.map(face => document.fonts.load(face, sample));
      // the sources keep EB Garamond on the Chinese page too
      const refs = sources.join("");
      if (refs) jobs.push(document.fonts.load('400 17px "EB Garamond"', refs), document.fonts.load('italic 400 17px "EB Garamond"', refs));
      return Promise.all(jobs);
    }).catch(() => {});
    return Promise.race([load, new Promise(r => setTimeout(r, maxWait))]);
  };
  // afterwards, quietly fetch the Chinese glyphs of every entry's full text, so opening an entry never flashes a fallback font
  const warmBodies = () => {
    if (lang !== "zh" || !document.fonts || !document.fonts.load) return;
    const text = entries.map(e => paras(f(e, "body")).join("") + f(e, "image_caption")).join("");
    if (text) cssReady.then(() => document.fonts.load('400 17px "Noto Serif SC"', text)).catch(() => {});
  };
  // the first switch to Chinese waits for its glyphs: start fetching them as soon as the reader points at (or tabs to) 中文
  const warmZh = () => {
    if (lang === "zh" || !document.fonts || !document.fonts.load) return;
    const text = screenText("zh");
    cssReady.then(() => document.fonts.load('400 17px "Noto Serif SC"', text)).catch(() => {});
  };
  for (const b of document.querySelectorAll('.lang-opt[data-l="zh"]'))
    for (const type of ["pointerenter", "focus"]) b.addEventListener(type, warmZh, { once: true });

  // keep the card, group caption or sources (below the cards) the reader is looking at in the same place on screen across a language switch
  const keepPlace = () => {
    if (window.scrollY < 1) return () => {};
    const items = () => [...$("cards").querySelectorAll(".group-h, .cards > li"), $("sources")].filter(Boolean);
    const i = items().findIndex(el => el.getBoundingClientRect().bottom > 90);   // first one below the sticky header (a hidden one measures 0)
    if (i < 0) return () => {};
    const before = items()[i].getBoundingClientRect().top;
    return () => { const el = items()[i]; if (el) instantly(() => window.scrollBy(0, el.getBoundingClientRect().top - before)); };
  };

  let swapToken = 0, swapping = false;

  const setLang = next => {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ }
    syncToggles();                                   // the underline moves at once; the text follows the fade
    $("cards").classList.add("settled");             // re-rendered cards don't replay the entrance
    const token = ++swapToken;
    const ready = fontsReady();                      // font downloads overlap the fade-out
    const done = () => {
      const restore = keepPlace();
      apply();
      restore();
      setTimeout(warmBodies, 800);
    };
    swapping = true;                                 // also without the fade, so opening an entry meanwhile finishes the switch
    if (motion.matches) { ready.then(() => { if (token === swapToken) { swapping = false; done(); } }); return; }
    document.body.classList.add("swapping");
    Promise.all([ready, new Promise(r => setTimeout(r, 220))]).then(() => {
      if (token !== swapToken) return;               // a newer switch took over
      done();
      swapping = false;
      // let the new text lay out, then fade back in
      requestAnimationFrame(() => requestAnimationFrame(() => { if (token === swapToken) document.body.classList.remove("swapping"); }));
    });
  };

  // opening an entry in the middle of a language fade finishes the switch at once (called from open() above)
  const settleSwap = () => {
    if (!swapping) return;
    swapToken++;
    swapping = false;
    const restore = keepPlace();   // the page stays put behind the sheet
    apply();
    restore();
    document.body.classList.remove("swapping");
  };

  // one switch in the header and one inside the detail sheet (the page behind an open sheet can't be clicked)
  for (const g of document.querySelectorAll("[data-lang-group]")) {
    g.addEventListener("click", ev => {
      const b = ev.target.closest(".lang-opt");
      if (b) setLang(b.dataset.l === "zh" ? "zh" : "en");
    });
  }

  // ---- header: draw its rule and paper only once the page scrolls under it ----
  const bar = document.querySelector(".top");
  const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 4);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.addEventListener("touchstart", () => {}, { passive: true });   // lets iOS Safari show :active on tap

  // ---- start ----
  renderSources();
  apply();

  if (!SITE) {
    const n = document.createElement("p");
    n.className = "notice";
    n.lang = "en";   // English, with a Chinese line below it, whichever language is chosen
    n.setAttribute("role", "alert");
    n.innerHTML = "<strong>data.js could not be read.</strong> There is a typing slip in it, usually a missing comma, bracket or quotation mark near the last change, or a Chinese comma （，） or quotation mark （“ ”） typed outside the text. Press F12 and open the Console tab to see the line number."
      + '<span lang="zh-Hans">无法读取 data.js：通常是最近修改处漏了逗号、括号或引号，或在文字以外误用了中文标点（，“ ”）。按 F12 打开“控制台”（Console）可查看出错的行号。</span>';
    $("cards").before(n);
  }

  // fade the page in once, already in the right language and font (style.css has a failsafe if this never runs)
  fontsReady(1500).then(() => {
    root.classList.add("ready");
    // the entrance animation plays once; later re-renders (language switch) don't replay it
    setTimeout(() => $("cards").classList.add("settled"), 700 + Math.min(entries.length, 9) * 70);
  });
  setTimeout(warmBodies, 1500);
}

/* Site behaviour: table-of-contents scroll spy, sidebar drawer and search. */
(() => {
  "use strict";

  const scriptSrc = document.currentScript && document.currentScript.src;
  const topbar = document.querySelector(".topbar");
  const topbarHeight = () => (topbar ? topbar.offsetHeight : 0);

  /* Table of contents: highlight the section the reader is in. */
  function initToc() {
    const lists = document.querySelectorAll(".toc__list");
    if (!lists.length) return;

    const byId = new Map();
    lists.forEach((list) => {
      list.querySelectorAll('a[href^="#"]').forEach((link) => {
        const id = decodeURIComponent(link.hash.slice(1));
        if (!document.getElementById(id)) return;
        if (!byId.has(id)) byId.set(id, []);
        byId.get(id).push(link);
      });
    });
    const ids = [...byId.keys()];
    if (!ids.length) return;

    let active;
    let queued = false;

    function update() {
      queued = false;
      const scroller = document.scrollingElement;
      const bottom = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const readingLine = topbarHeight() + 32;
      let current = ids[0];

      for (const id of ids) {
        if (document.getElementById(id).getBoundingClientRect().top <= readingLine) current = id;
      }
      const last = ids[ids.length - 1];
      if (bottom > 0 && bottom - scroller.scrollTop <= 2 && document.getElementById(last).getBoundingClientRect().top < innerHeight) {
        current = last;
      }

      if (current === active) return;
      if (active) byId.get(active).forEach((link) => link.removeAttribute("aria-current"));
      byId.get(current).forEach((link) => link.setAttribute("aria-current", "location"));
      active = current;
    }

    function schedule() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }

    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("hashchange", schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    schedule();
  }

  /* Sidebar drawer for narrow screens. */
  function initDrawer() {
    const menu = document.querySelector(".topbar__menu");
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.querySelector(".sidebar__backdrop");
    if (!menu || !sidebar || !backdrop) return;

    const rest = document.querySelectorAll(".content, .toc, .footer");
    const narrow = matchMedia("(max-width: 1023px)");
    let open = false;

    function set(next) {
      open = next;
      sidebar.classList.toggle("is-open", open);
      backdrop.hidden = !open;
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "关闭目录" : "打开目录");
      document.body.classList.toggle("is-locked", open);
      rest.forEach((el) => el.toggleAttribute("inert", open));
      if (open) {
        const first = sidebar.querySelector("a, summary");
        if (first) first.focus();
      } else {
        menu.focus();
      }
    }

    menu.addEventListener("click", () => set(!open));
    backdrop.addEventListener("click", () => set(false));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && open) set(false);
    });
    sidebar.addEventListener("click", (event) => {
      if (open && event.target.closest("a")) set(false);
    });
    narrow.addEventListener("change", () => {
      if (!narrow.matches && open) set(false);
    });
  }

  /* Search: build an index from the site's own pages on first use, then match substrings. */
  function initSearch() {
    const box = document.querySelector(".search");
    const input = box && box.querySelector(".search__input");
    const panel = box && box.querySelector(".search__panel");
    if (!box || !input || !panel || !scriptSrc) return;
    if (location.protocol === "file:") {
      box.hidden = true;
      return;
    }

    const base = new URL("../", scriptSrc);
    const slugs = ["filelens", "qingying", "fetchdock", "gamefixkit"];
    const pages = ["index.html", "projects/index.html", "docs/index.html", "tech/index.html"].concat(
      slugs.flatMap((slug) => [`projects/${slug}.html`, `docs/${slug}.html`, `tech/${slug}.html`]),
    );
    const cacheKey = "shanhaiguanwu-search-v1";
    const hint = "输入关键词开始搜索，例如：断点续传、SHA-256、清影";
    const blockSelector = "p, li, td, th, pre, dd, dt, blockquote, figcaption";

    let index = null;
    let loading = null;
    let dismissed = false;

    async function readPage(path) {
      const response = await fetch(new URL(path, base));
      if (!response.ok) throw new Error(path);
      const doc = new DOMParser().parseFromString(await response.text(), "text/html");
      const main = doc.querySelector("main") || doc.body;
      const crumbEl = main.querySelector(".crumbs");
      const crumb = crumbEl
        ? [...crumbEl.querySelectorAll("li")].map((item) => item.textContent.replace(/\s+/g, " ").trim()).join(" / ")
        : "";
      main.querySelectorAll("script, style, nav, .toc-inline, .pager, .sr-only").forEach((node) => node.remove());

      const heading = main.querySelector("h1");
      const pageTitle = (heading || doc.querySelector("title")).textContent.replace(/\s+/g, " ").trim();
      const entries = [];
      let current = { page: path, pageTitle, crumb, heading: pageTitle, id: "", text: "" };

      main.querySelectorAll(`h2, h3, h4, ${blockSelector}`).forEach((el) => {
        if (el.querySelector(blockSelector)) return;
        const text = el.textContent.replace(/\s+/g, " ").trim();
        if (!text) return;
        if (el.tagName === "H2") {
          if (current.text || current.id) entries.push(current);
          const owner = el.closest("[id]");
          current = { page: path, pageTitle, crumb, heading: text, id: el.id || (owner ? owner.id : ""), text: "" };
        } else {
          current.text += (current.text ? " " : "") + text;
        }
      });
      if (current.text || current.id) entries.push(current);
      return entries;
    }

    async function loadIndex() {
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch (error) {
        /* storage unavailable: fall through to a fresh index */
      }
      const data = (await Promise.all(pages.map(readPage))).flat();
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(data));
      } catch (error) {
        /* index stays in memory only */
      }
      return data;
    }

    function ensureIndex() {
      if (!loading) {
        loading = loadIndex().then((data) => {
          index = data;
        });
      }
      return loading;
    }

    function search(query) {
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      const results = [];
      for (const entry of index) {
        const heading = entry.heading.toLowerCase();
        const title = entry.pageTitle.toLowerCase();
        const text = entry.text.toLowerCase();
        let score = 0;
        let matchedAll = true;
        for (const term of terms) {
          if (!heading.includes(term) && !title.includes(term) && !text.includes(term)) {
            matchedAll = false;
            break;
          }
          if (title.includes(term)) score += 6;
          if (heading.includes(term)) score += 4;
          let hits = 0;
          for (let at = text.indexOf(term); at >= 0 && hits < 3; at = text.indexOf(term, at + term.length)) hits += 1;
          score += hits;
        }
        if (matchedAll) results.push({ entry, score });
      }
      return results.sort((a, b) => b.score - a.score).slice(0, 12);
    }

    function snippet(text, terms) {
      const lower = text.toLowerCase();
      let at = -1;
      for (const term of terms) {
        const found = lower.indexOf(term);
        if (found >= 0 && (at < 0 || found < at)) at = found;
      }
      if (at < 0) return text.slice(0, 110) + (text.length > 110 ? "…" : "");
      const start = Math.max(0, at - 36);
      const end = Math.min(text.length, at + 84);
      return (start ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
    }

    function highlight(node, text, terms) {
      const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
      let last = 0;
      for (const match of text.matchAll(pattern)) {
        if (match.index > last) node.append(text.slice(last, match.index));
        const mark = document.createElement("mark");
        mark.textContent = match[0];
        node.append(mark);
        last = match.index + match[0].length;
      }
      node.append(text.slice(last));
    }

    function status(text) {
      const p = document.createElement("p");
      p.className = "search__status";
      p.textContent = text;
      panel.replaceChildren(p);
    }

    function render(query) {
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      const results = search(query);
      if (!results.length) {
        status(`没有找到与“${query}”相关的内容`);
        return;
      }
      const list = document.createElement("ul");
      list.className = "hits";
      for (const { entry } of results) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className = "hit";
        link.href = new URL(entry.page + (entry.id ? `#${entry.id}` : ""), base).href;

        const crumb = document.createElement("span");
        crumb.className = "hit__crumb";
        crumb.textContent = entry.crumb || entry.pageTitle;
        const title = document.createElement("strong");
        title.className = "hit__title";
        title.textContent = entry.heading;
        const text = document.createElement("span");
        text.className = "hit__text";
        highlight(text, snippet(entry.text, terms), terms);

        link.append(crumb, title, text);
        item.append(link);
        list.append(item);
      }
      panel.replaceChildren(list);
    }

    function open() {
      panel.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    function close() {
      panel.hidden = true;
      input.setAttribute("aria-expanded", "false");
    }

    input.addEventListener("focus", () => {
      dismissed = false;
      open();
      if (!input.value.trim()) status(hint);
    });

    input.addEventListener("input", () => {
      const query = input.value.trim();
      // Escape closed the panel; a browser that clears the field on Escape must not reopen it.
      if (dismissed && !query) return;
      dismissed = false;
      open();
      if (!query) {
        status(hint);
        return;
      }
      status("正在搜索…");
      ensureIndex()
        .then(() => {
          if (input.value.trim() === query) render(query);
        })
        .catch(() => status("搜索索引加载失败，请稍后重试。"));
    });

    input.addEventListener("keydown", (event) => {
      const items = [...panel.querySelectorAll(".hit")];
      if (event.key === "ArrowDown" && items.length) {
        event.preventDefault();
        items[0].focus();
      } else if (event.key === "Enter" && items.length && document.activeElement === input) {
        event.preventDefault();
        location.href = items[0].href;
      } else if (event.key === "Escape") {
        if (!panel.hidden) {
          event.preventDefault();
          dismissed = true;
          close();
        }
      }
    });

    panel.addEventListener("keydown", (event) => {
      const items = [...panel.querySelectorAll(".hit")];
      const at = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown" && items.length) {
        event.preventDefault();
        items[(at + 1) % items.length].focus();
      } else if (event.key === "ArrowUp" && items.length) {
        event.preventDefault();
        if (at <= 0) input.focus();
        else items[at - 1].focus();
      } else if (event.key === "Escape") {
        close();
        input.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!box.contains(event.target)) close();
    });

    document.addEventListener("keydown", (event) => {
      const el = document.activeElement;
      const typing = el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
      if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  /* Copy buttons for code blocks: one button per <pre> in the article body. */
  function initCodeCopy() {
    const pres = document.querySelectorAll(".prose pre");
    if (!pres.length) return;

    function legacyCopy(text) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      area.remove();
      return ok;
    }

    pres.forEach((pre) => {
      const code = pre.querySelector("code") || pre;
      if (!pre.parentElement || pre.parentElement.classList.contains("code-block")) return;

      const wrap = document.createElement("div");
      wrap.className = "code-block";
      pre.replaceWith(wrap);
      wrap.append(pre);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy";
      button.textContent = "复制";
      button.setAttribute("aria-label", "复制代码");

      const status = document.createElement("span");
      status.className = "sr-only";
      status.setAttribute("role", "status");

      wrap.append(button, status);

      let timer;
      button.addEventListener("click", async () => {
        const text = code.textContent.replace(/\s+$/, "");
        let ok = false;
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(text);
            ok = true;
          } catch (error) {
            ok = false;
          }
        }
        if (!ok) ok = legacyCopy(text);

        button.textContent = ok ? "已复制" : "复制失败";
        button.setAttribute("aria-label", ok ? "已复制" : "复制失败");
        button.dataset.copied = ok ? "true" : "false";
        status.textContent = ok ? "已复制到剪贴板" : "复制失败";
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.textContent = "复制";
          button.setAttribute("aria-label", "复制代码");
          delete button.dataset.copied;
          status.textContent = "";
        }, 1800);
      });
    });
  }

  initToc();
  initDrawer();
  initSearch();
  initCodeCopy();
})();

// Progressive enhancement for the pre-rendered catalogue: search, filter chips and ordering.
// Without this script the page is a complete, static document.
//
// The usual faceted search: the search narrows the entries; within Category, Type or Tags, choosing
// several shows entries of any of them; across groups, entries must match each. Each chip counts
// the entries it would show with everything else as it is.

(() => {
  "use strict";

  const FILTERS = ["category", "type", "tag"];  // checkboxes: choose any number
  const DEFAULT_SORT = "category";              // radios: By category, by date added or by name

  // Helpers

  const normalise = (text) =>
    text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  // State: the search, the chosen chips of each filter, the order.

  const emptyState = () => ({ query: "", category: [], type: [], tag: [], sort: DEFAULT_SORT });
  const state = emptyState();

  // DOM

  const dom = {
    root: document.documentElement,
    searchBar: document.getElementById("search_bar"),
    form: document.getElementById("filters"),
    query: document.getElementById("filter_query"),
    status: document.getElementById("filter_status"),
    toggle: document.getElementById("filters_toggle"),
    active: document.getElementById("filters_active"),
    groups: document.getElementById("filter_groups"),
    actions: document.getElementById("filter_actions"),
    done: document.getElementById("filters_done"),
    clear: document.getElementById("filters_clear"),
    reset: document.getElementById("filter_reset"),
    empty: document.getElementById("empty_state"),
    catalogue: document.getElementById("catalogue"),
    sections: [...document.querySelectorAll(".catalogue > .category:not(#flat_results)")],
    flat: document.getElementById("flat_results"),
    flatList: document.getElementById("flat_list"),
  };

  if (!dom.form || !dom.searchBar) return;

  // Search reads what an entry shows: name, type, description, labelled lines, tags and address. Not the words only
  // screen readers hear ("Type:", "Tags:", "GitHub:"), nor the Added date and Copy permalink, which
  // every entry has.
  const searchText = (el) => {
    const copy = el.cloneNode(true);
    copy.querySelectorAll(".visually-hidden, .entry-added, .entry-copy").forEach((node) => node.remove());
    return copy.textContent;
  };

  const entries = [...document.querySelectorAll(".entry")].map((el) => ({
    el,
    home: el.parentElement,
    name: normalise(el.querySelector(".entry-title").textContent),
    text: normalise(searchText(el)),
    category: el.dataset.category,
    facets: el.dataset.facets.split("|"),
    tags: (el.dataset.tags ?? "").split("|").filter(Boolean),
    added: el.dataset.added ?? "",  // YYYY-MM-DD, or "" where the date is not known
  }));

  // Orders other than By category: one list. By date, entries without a date come last; entries of
  // the same day, and those without a date, go A–Z.
  const byName = [...entries].sort((a, b) => a.name.localeCompare(b.name));
  const byDate = (direction) => [...byName].sort((a, b) =>
    !a.added || !b.added ? Boolean(b.added) - Boolean(a.added) : direction * a.added.localeCompare(b.added));
  const ORDERS = {
    newest: byDate(-1),
    oldest: byDate(1),
    name: byName,
    "name-desc": [...byName].reverse(),
  };
  const total = entries.length;
  const topicLinks = [...document.querySelectorAll(".topics a")];

  const inputsOf = (name) => [...dom.form.querySelectorAll(`input[name="${name}"]`)];
  const chips = FILTERS.flatMap((name) =>
    inputsOf(name).map((input) => ({
      name,
      input,
      label: input.closest(".filter-chip"),
      count: input.closest(".filter-chip").querySelector(".chip-count"),
    })),
  );

  const narrowScreen = matchMedia("(max-width: 47.99em)");
  const touchScreen = matchMedia("(pointer: coarse)");

  // Feature logic

  const searchTerms = () => normalise(state.query).split(/\s+/).filter(Boolean);
  const matchesSearch = (entry, terms) => terms.every((term) => entry.text.includes(term));

  // An entry's values for a filter: its category, its types or its tags.
  const valuesOf = (entry, name) =>
    name === "category" ? [entry.category] : name === "type" ? entry.facets : entry.tags;

  const passes = (entry, name, chosen) =>
    !chosen.length || chosen.some((value) => valuesOf(entry, name).includes(value));

  const matches = (entry, terms) =>
    matchesSearch(entry, terms) && FILTERS.every((name) => passes(entry, name, state[name]));

  const activeCount = () => FILTERS.reduce((sum, name) => sum + state[name].length, 0);

  // Highlighting: each search word is marked where a shown entry shows it (name, type, description,
  // tags, address), with the CSS Custom Highlight API, so the page's HTML is not changed. Browsers without
  // it show no marks; the search works the same. Matching ignores case and accents, as the search
  // does, so each text is indexed character by character to find the original positions.
  const canHighlight = typeof Highlight === "function" && "highlights" in CSS;
  const textIndex = new Map();  // entry element -> [{ node, norm, starts, ends }]

  const indexEntry = (el) => {
    if (textIndex.has(el)) return textIndex.get(el);
    const indexed = [];
    for (const part of el.querySelectorAll(".entry-title, .entry-type, .entry-warning, .entry-description, .entry-note, .entry-tags, .entry-links a:not(.entry-copy)")) {
      const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement.closest(".visually-hidden")) continue;
        let norm = "";
        const starts = [];
        const ends = [];
        let offset = 0;
        for (const char of node.data) {
          const folded = normalise(char);
          for (let k = 0; k < folded.length; k += 1) {
            starts.push(offset);
            ends.push(offset + char.length);
          }
          norm += folded;
          offset += char.length;
        }
        if (norm.trim()) indexed.push({ node, norm, starts, ends });
      }
    }
    textIndex.set(el, indexed);
    return indexed;
  };

  const highlightTerms = (terms) => {
    if (!canHighlight) return;
    if (!terms.length) {
      CSS.highlights.delete("search");
      return;
    }
    const ranges = [];
    for (const entry of entries) {
      if (entry.el.hidden) continue;
      for (const { node, norm, starts, ends } of indexEntry(entry.el)) {
        for (const term of terms) {
          for (let at = norm.indexOf(term); at !== -1; at = norm.indexOf(term, at + term.length)) {
            const range = new Range();
            range.setStart(node, starts[at]);
            range.setEnd(node, ends[at + term.length - 1]);
            ranges.push(range);
          }
        }
      }
    }
    CSS.highlights.set("search", new Highlight(...ranges));
  };

  // URL: ?q=…&category=a&category=b&type=…&tag=…&sort=newest. Values that no longer exist are dropped.
  const readUrl = () => {
    const params = new URLSearchParams(location.search);
    Object.assign(state, emptyState());
    state.query = params.get("q") ?? "";
    for (const name of FILTERS) {
      const known = inputsOf(name).map((input) => input.value);
      state[name] = [...new Set(params.getAll(name))].filter((value) => known.includes(value));
    }
    const sort = params.get("sort");
    if (inputsOf("sort").some((input) => input.value === sort)) state.sort = sort;
  };

  const writeUrl = () => {
    const params = new URLSearchParams();
    if (state.query) params.set("q", state.query);
    for (const name of FILTERS) for (const value of state[name]) params.append(name, value);
    if (state.sort !== DEFAULT_SORT) params.set("sort", state.sort);
    const search = params.toString();
    history.replaceState(null, "", `${location.pathname}${search ? `?${search}` : ""}${location.hash}`);
  };

  // Rendering

  // By date added: a heading above each day, built like a category's, with a count of its entries.
  const BY_DATE = ["newest", "oldest"];
  const days = new Map();  // YYYY-MM-DD, or "" where the date is not known → { el, count, entries }
  for (const entry of entries) {
    if (!days.has(entry.added)) {
      const title = Object.assign(document.createElement("h2"), {
        className: "category-title",
        textContent: entry.el.querySelector(".entry-added time")?.textContent ?? "Date not known",
      });
      const count = Object.assign(document.createElement("p"), { className: "count" });
      const el = Object.assign(document.createElement("li"), { className: "category-heading day-heading" });
      el.setAttribute("role", "presentation");
      el.append(title, count);
      days.set(entry.added, { el, count, entries: [] });
    }
    days.get(entry.added).entries.push(entry);
  }

  const placeEntries = () => {
    for (const day of days.values()) day.el.remove();
    if (state.sort in ORDERS) {
      const dated = BY_DATE.includes(state.sort);
      let previous = null;
      const items = [];
      for (const entry of ORDERS[state.sort]) {
        if (dated && entry.added !== previous) items.push(days.get(entry.added).el);
        previous = entry.added;
        items.push(entry.el);
      }
      dom.flatList.append(...items);
    } else {
      // Restore source order; appending in document order rebuilds each list.
      for (const entry of entries) entry.home.append(entry.el);
    }
  };

  // Category pages: the link to search the whole archive carries the current search.
  const searchAllLinks = [...document.querySelectorAll(".search-all")];

  const render = () => {
    const terms = searchTerms();
    let visible = 0;
    for (const link of searchAllLinks) {
      link.href = `../${state.query ? `?q=${encodeURIComponent(state.query)}` : ""}#catalogue`;
    }

    for (const entry of entries) {
      const show = matches(entry, terms);
      entry.el.hidden = !show;
      if (show) visible += 1;
    }
    highlightTerms(terms);

    // Categories: hidden when nothing in them matches; the count under the title says how many do.
    const flat = state.sort in ORDERS;
    for (const section of dom.sections) {
      const all = section.querySelectorAll(".entry").length;
      const shown = section.querySelectorAll(".entry:not([hidden])").length;
      section.hidden = flat || shown === 0;
      const count = section.querySelector(".category-heading .count-text") ?? section.querySelector(".category-heading .count");
      if (count) count.textContent = shown === all ? plural(all, "entry", "entries") : `${shown} of ${all} entries`;
    }
    for (const day of days.values()) {
      const all = day.entries.length;
      const shown = day.entries.filter((entry) => !entry.el.hidden).length;
      day.el.hidden = shown === 0;
      day.count.textContent = shown === all ? plural(all, "entry", "entries") : `${shown} of ${all} entries`;
    }
    dom.flat.hidden = !flat || visible === 0;
    dom.empty.hidden = visible > 0;

    // Each chip: the entries it would show with the search and the other filters as they are.
    for (const chip of chips) {
      const n = entries.filter((entry) =>
        matchesSearch(entry, terms) &&
        FILTERS.every((name) => name === chip.name || passes(entry, name, state[name])) &&
        passes(entry, chip.name, [chip.input.value]),
      ).length;
      chip.count.textContent = n;
      chip.label.classList.toggle("is-empty", n === 0 && !chip.input.checked);
    }

    // Filters button (narrow screens), Show results and Clear all.
    const active = activeCount();
    if (dom.toggle) {
      dom.active.textContent = active || "";
      dom.toggle.setAttribute("aria-label", active ? `Filters, ${active} active` : "Filters");
      dom.done.textContent = `Show ${plural(visible, "result", "results")}`;
      dom.clear.hidden = active === 0;
      dom.actions.hidden = !narrowScreen.matches && active === 0;
    }

    // "Showing 9 of 158 entries"; narrow screens show "9 of 158" (styles.css), the words stay for
    // screen readers.
    if (terms.length || active) {
      const words = (text) => Object.assign(document.createElement("span"), {
        className: "filter-status-words",
        textContent: text,
      });
      dom.status.replaceChildren(words("Showing "), `${visible} of ${total}`, words(` ${total === 1 ? "entry" : "entries"}`));
    } else {
      dom.status.textContent = plural(total, "entry", "entries");
    }

    // A category's topic is current while the filters are exactly that category and that tag.
    for (const link of topicLinks) {
      const params = new URL(link.href).searchParams;
      const current = !state.query && !state.type.length &&
        state.category.join() === (params.get("category") ?? "") && state.tag.join() === params.get("tag");
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  };

  const syncControls = () => {
    dom.query.value = state.query;
    for (const name of FILTERS) {
      for (const input of inputsOf(name)) input.checked = state[name].includes(input.value);
    }
    for (const input of inputsOf("sort")) input.checked = input.value === state.sort;
  };

  const update = (changes) => {
    const sortChanged = "sort" in changes && changes.sort !== state.sort;
    Object.assign(state, changes);
    if (sortChanged) placeEntries();
    render();
    writeUrl();
  };

  // A permalink or contents link to something the filters hide: clear them so it is reachable.
  const revealTarget = (scroll) => {
    let id = "";
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const target = id && document.getElementById(id);
    if (!target || target === dom.catalogue) return;
    if (target.hidden || target.closest("[hidden]")) {
      const isEntry = target.classList.contains("entry");
      update({ ...emptyState(), sort: isEntry ? state.sort : DEFAULT_SORT });
      syncControls();
      scroll = true;
    }
    if (scroll) target.scrollIntoView();
  };

  // The Filters button of narrow screens (styles.css): aria-expanded is its state, which CSS reads.
  const setOpen = (open) => dom.toggle.setAttribute("aria-expanded", String(open));
  const isOpen = () => dom.toggle.getAttribute("aria-expanded") === "true";

  // Event wiring

  dom.form.addEventListener("submit", (event) => event.preventDefault());

  // Enter, or the Search key of a phone's keyboard: show the results. On a touch screen this also
  // closes the on-screen keyboard; with a real keyboard the field keeps focus, to go on typing.
  dom.searchBar.addEventListener("submit", (event) => {
    event.preventDefault();
    update({ query: dom.query.value });
    if (touchScreen.matches) dom.query.blur();
    dom.catalogue.scrollIntoView({ block: "start" });
  });
  dom.query.addEventListener("input", () => update({ query: dom.query.value }));

  dom.form.addEventListener("change", (event) => {
    const { name, value } = event.target;
    if (FILTERS.includes(name)) {
      update({ [name]: inputsOf(name).filter((input) => input.checked).map((input) => input.value) });
    } else if (name === "sort") {
      update({ sort: value });
    }
  });

  // Clear all: the filters, not the search or the order. Focus goes to the first chip, as the
  // button itself disappears.
  dom.clear?.addEventListener("click", () => {
    update(Object.fromEntries(FILTERS.map((name) => [name, []])));
    syncControls();
    inputsOf(FILTERS[0])[0]?.focus();
  });

  // No results: clear the search and the filters.
  dom.reset.addEventListener("click", () => {
    update({ ...emptyState(), sort: state.sort });
    syncControls();
    dom.query.focus();
  });

  if (dom.toggle) {
    dom.toggle.addEventListener("click", () => setOpen(!isOpen()));

    // Fold the filters, then go to the results; focus moves there too, as the button disappears.
    dom.done.addEventListener("click", () => {
      setOpen(false);
      dom.catalogue.focus({ preventScroll: true });
      dom.catalogue.scrollIntoView({ block: "start" });
    });

    // Escape inside the open filters folds them and returns to the button.
    dom.groups.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !narrowScreen.matches || !isOpen()) return;
      setOpen(false);
      dom.toggle.focus();
    });

    // Crossing the breakpoint: the actions row depends on it; and a window made narrow while focus
    // is in the filters keeps them open rather than folding them away from under the focus.
    narrowScreen.addEventListener("change", (event) => {
      if (event.matches && dom.groups.contains(document.activeElement)) setOpen(true);
      render();
    });
  }

  // Copy permalink on an entry: copies the entry's address on this page (without the filters), says
  // "Copied" for a moment, and tells screen readers. It is a link to the entry, so without this
  // script, or where the clipboard is refused, it goes to the entry and the address bar holds it.
  const copyStatus = Object.assign(document.createElement("p"), { className: "visually-hidden" });
  copyStatus.setAttribute("role", "status");
  document.body.append(copyStatus);
  const copyTimers = new WeakMap();

  dom.catalogue.addEventListener("click", (event) => {
    const link = event.target.closest(".entry-copy");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!navigator.clipboard?.writeText) return;  // the link's own jump
    event.preventDefault();
    const address = `${location.origin}${location.pathname}${link.hash}`;
    navigator.clipboard.writeText(address).then(
      () => {
        const text = link.querySelector(".entry-copy-text");
        text.textContent = "Copied";
        copyStatus.textContent = "Permalink copied";
        clearTimeout(copyTimers.get(link));
        copyTimers.set(link, setTimeout(() => {
          text.textContent = "Copy permalink";
          copyStatus.textContent = "";
        }, 2000));
      },
      () => {
        location.hash = link.hash;
      },
    );
  });

  document.addEventListener("keydown", (event) => {
    const typing = event.target.closest(
      'textarea, select, [contenteditable]:not([contenteditable="false"]), ' +
      'input:not([type="radio"], [type="checkbox"], [type="button"], [type="submit"], [type="reset"])',
    );
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      dom.query.focus();
      dom.query.select();
    } else if (event.key === "Escape" && event.target === dom.query && dom.query.value) {
      update({ query: "" });
      syncControls();
    }
  });

  // Links that set the filters or the order (the masthead's new entries, a category's topics):
  // applied in place, as the controls would be, instead of loading the page again. The order of
  // the page stays as chosen unless the link sets one.
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a.state-link");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // A current topic clicked again: clear it, as its chips would be.
    if (link.getAttribute("aria-current")) {
      update({ ...emptyState(), sort: state.sort });
      syncControls();
      return;
    }
    const params = new URL(link.href).searchParams;
    const changes = emptyState();
    for (const name of FILTERS) {
      const known = inputsOf(name).map((input) => input.value);
      changes[name] = params.getAll(name).filter((value) => known.includes(value));
    }
    const sort = params.get("sort");
    changes.sort = inputsOf("sort").some((input) => input.value === sort) ? sort : state.sort;
    update(changes);
    syncControls();
    history.replaceState(null, "", `${location.pathname}${location.search}${link.hash}`);
    document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView();
  });

  window.addEventListener("hashchange", () => revealTarget(false));

  // The search bar's height, so jumps to an entry stop below it (scroll-padding in styles.css).
  const setSearchBarHeight = () =>
    dom.root.style.setProperty("--search-bar-height", `${Math.ceil(dom.searchBar.offsetHeight)}px`);
  if ("ResizeObserver" in window) new ResizeObserver(setSearchBarHeight).observe(dom.searchBar);

  // Initialisation

  readUrl();
  syncControls();
  dom.searchBar.hidden = false;
  dom.form.hidden = false;
  setSearchBarHeight();
  placeEntries();
  render();
  writeUrl();  // drops values from the address that no longer exist
  revealTarget(false);
})();

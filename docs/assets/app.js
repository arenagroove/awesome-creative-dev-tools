// Progressive enhancement for the pre-rendered catalogue: search, filters and
// A–Z ordering. Without this script the page is a complete, static document.

(() => {
  "use strict";

  const PARAMS = { query: "q", category: "category", type: "type", sort: "sort" };
  const DEFAULT_STATE = { query: "", category: "", type: "", sort: "category" };

  // Helpers

  const normalise = (text) =>
    text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  // State

  const state = { ...DEFAULT_STATE };

  // DOM

  const dom = {
    root: document.documentElement,
    form: document.getElementById("filters"),
    query: document.getElementById("filter_query"),
    category: document.getElementById("filter_category"),
    type: document.getElementById("filter_type"),
    sort: document.getElementById("filter_sort"),
    status: document.getElementById("filter_status"),
    reset: document.getElementById("filter_reset"),
    empty: document.getElementById("empty_state"),
    sections: [...document.querySelectorAll("main > .category:not(#flat_results)")],
    flat: document.getElementById("flat_results"),
    flatList: document.getElementById("flat_list"),
  };

  if (!dom.form) return;

  const entries = [...document.querySelectorAll(".entry")].map((el) => ({
    el,
    home: el.parentElement,
    name: normalise(el.querySelector(".entry-name").textContent),
    text: normalise(el.textContent),
    category: el.dataset.category,
    facets: el.dataset.facets.split("|"),
  }));
  const byName = [...entries].sort((a, b) => a.name.localeCompare(b.name));
  const total = entries.length;
  const totalLabel = `${total} ${total === 1 ? "entry" : "entries"}`;

  // Feature logic

  const matches = (entry, terms) =>
    (!state.category || entry.category === state.category) &&
    (!state.type || entry.facets.includes(state.type)) &&
    terms.every((term) => entry.text.includes(term));

  const readUrl = () => {
    const params = new URLSearchParams(location.search);
    for (const [key, param] of Object.entries(PARAMS)) {
      state[key] = params.get(param) ?? DEFAULT_STATE[key];
    }
    // Ignore values that no longer exist in the catalogue.
    for (const key of ["category", "type", "sort"]) {
      const select = dom[key];
      if (![...select.options].some((o) => o.value === state[key])) {
        state[key] = DEFAULT_STATE[key];
      }
    }
  };

  const writeUrl = () => {
    const params = new URLSearchParams();
    for (const [key, param] of Object.entries(PARAMS)) {
      if (state[key] !== DEFAULT_STATE[key]) params.set(param, state[key]);
    }
    const search = params.toString();
    const url = `${location.pathname}${search ? `?${search}` : ""}${location.hash}`;
    history.replaceState(null, "", url);
  };

  // Rendering

  const placeEntries = () => {
    const flat = state.sort === "name";
    dom.flat.hidden = !flat;
    if (flat) {
      dom.flatList.append(...byName.map((entry) => entry.el));
    } else {
      // Restore source order; appending in document order rebuilds each list.
      for (const entry of entries) entry.home.append(entry.el);
    }
  };

  const render = () => {
    const terms = normalise(state.query).split(/\s+/).filter(Boolean);
    let visible = 0;

    for (const entry of entries) {
      const show = matches(entry, terms);
      entry.el.hidden = !show;
      if (show) visible += 1;
    }

    const flat = state.sort === "name";
    for (const section of dom.sections) {
      section.hidden = flat || !section.querySelector(".entry:not([hidden])");
    }
    if (flat) dom.flat.hidden = visible === 0;

    dom.empty.hidden = visible > 0;
    const filtered = terms.length || state.category || state.type;
    dom.status.textContent = filtered ? `Showing ${visible} of ${totalLabel}` : totalLabel;
  };

  const syncControls = () => {
    dom.query.value = state.query;
    dom.category.value = state.category;
    dom.type.value = state.type;
    dom.sort.value = state.sort;
  };

  const update = (changes) => {
    const sortChanged = "sort" in changes && changes.sort !== state.sort;
    Object.assign(state, changes);
    if (sortChanged) placeEntries();
    render();
    writeUrl();
  };

  // Event wiring

  dom.form.addEventListener("submit", (event) => event.preventDefault());
  dom.query.addEventListener("input", () => update({ query: dom.query.value }));
  dom.category.addEventListener("change", () => update({ category: dom.category.value }));
  dom.type.addEventListener("change", () => update({ type: dom.type.value }));
  dom.sort.addEventListener("change", () => update({ sort: dom.sort.value }));

  dom.reset.addEventListener("click", () => {
    update({ ...DEFAULT_STATE, sort: state.sort });
    syncControls();
    dom.query.focus();
  });

  document.addEventListener("keydown", (event) => {
    const typing = event.target.closest("input, select, textarea, [contenteditable]");
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      dom.query.focus();
      dom.query.select();
    } else if (event.key === "Escape" && event.target === dom.query && dom.query.value) {
      update({ query: "" });
      syncControls();
    }
  });

  // Keep in-page anchors clear of the sticky filter bar.
  const setFiltersHeight = (height) =>
    dom.root.style.setProperty("--filters-height", `${Math.ceil(height)}px`);

  new ResizeObserver(([entry]) => {
    setFiltersHeight(entry.borderBoxSize?.[0]?.blockSize ?? dom.form.offsetHeight);
  }).observe(dom.form);

  // Initialisation

  readUrl();
  syncControls();
  dom.form.hidden = false;
  placeEntries();
  render();

  // A permalink or contents link to something the filters currently hide:
  // clear the filters so the target is reachable.
  const revealTarget = (scroll) => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target) return;
    if (target.hidden || target.closest("[hidden]")) {
      update({ ...DEFAULT_STATE, sort: target.classList.contains("entry") ? state.sort : "category" });
      syncControls();
      scroll = true;
    }
    if (scroll) target.scrollIntoView();
  };

  window.addEventListener("hashchange", () => revealTarget(false));

  // The browser's own jump to the fragment ran before the filter bar existed,
  // so measure the bar and repeat the jump with the correct offset.
  setFiltersHeight(dom.form.offsetHeight);
  revealTarget(true);
})();

// Progressive enhancement for the pre-rendered catalogue: search, filter chips and A–Z ordering.
// Without this script the page is a complete, static document.

(() => {
  "use strict";

  const PARAMS = { query: "q", category: "category", type: "type", sort: "sort" };
  const DEFAULT_STATE = { query: "", category: "", type: "", sort: "category" };
  const RADIO_GROUPS = ["category", "type", "sort"];

  // Helpers

  const normalise = (text) =>
    text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  // State

  const state = { ...DEFAULT_STATE };

  // DOM

  const dom = {
    root: document.documentElement,
    searchBar: document.getElementById("search_bar"),
    form: document.getElementById("filters"),
    query: document.getElementById("filter_query"),
    status: document.getElementById("filter_status"),
    reset: document.getElementById("filter_reset"),
    empty: document.getElementById("empty_state"),
    catalogue: document.getElementById("catalogue"),
    sections: [...document.querySelectorAll(".catalogue > .category:not(#flat_results)")],
    flat: document.getElementById("flat_results"),
    flatList: document.getElementById("flat_list"),
  };

  if (!dom.form || !dom.searchBar) return;

  const entries = [...document.querySelectorAll(".entry")].map((el) => ({
    el,
    home: el.parentElement,
    name: normalise(el.querySelector(".entry-title").textContent),
    text: normalise(el.textContent),
    category: el.dataset.category,
    facets: el.dataset.facets.split("|"),
  }));
  const byName = [...entries].sort((a, b) => a.name.localeCompare(b.name));
  const total = entries.length;
  const totalLabel = `${total} ${total === 1 ? "entry" : "entries"}`;

  // A radio group's values, to ignore URL values that no longer exist.
  const optionsOf = (group) =>
    [...dom.form.elements[group]].map((input) => input.value);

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
    for (const group of RADIO_GROUPS) {
      if (!optionsOf(group).includes(state[group])) state[group] = DEFAULT_STATE[group];
    }
  };

  const writeUrl = () => {
    const params = new URLSearchParams();
    for (const [key, param] of Object.entries(PARAMS)) {
      if (state[key] !== DEFAULT_STATE[key]) params.set(param, state[key]);
    }
    const search = params.toString();
    history.replaceState(null, "", `${location.pathname}${search ? `?${search}` : ""}${location.hash}`);
  };

  // Rendering

  const placeEntries = () => {
    const flat = state.sort === "name";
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
    dom.flat.hidden = !flat || visible === 0;
    dom.empty.hidden = visible > 0;

    const filtered = terms.length || state.category || state.type;
    dom.status.textContent = filtered ? `Showing ${visible} of ${totalLabel}` : totalLabel;
  };

  const syncControls = () => {
    dom.query.value = state.query;
    for (const group of RADIO_GROUPS) dom.form.elements[group].value = state[group];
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
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target || target === dom.catalogue) return;
    if (target.hidden || target.closest("[hidden]")) {
      const isEntry = target.classList.contains("entry");
      update({ ...DEFAULT_STATE, sort: isEntry ? state.sort : "category" });
      syncControls();
      scroll = true;
    }
    if (scroll) target.scrollIntoView();
  };

  // Event wiring

  dom.form.addEventListener("submit", (event) => event.preventDefault());
  dom.query.addEventListener("input", () => update({ query: dom.query.value }));

  dom.form.addEventListener("change", (event) => {
    const { name, value } = event.target;
    if (RADIO_GROUPS.includes(name)) update({ [name]: value });
  });

  dom.reset.addEventListener("click", () => {
    update({ ...DEFAULT_STATE, sort: state.sort });
    syncControls();
    dom.query.focus();
  });

  // A type chip on an entry filters by that type, then brings the filters into view.
  dom.catalogue.addEventListener("click", (event) => {
    const link = event.target.closest(".chip-link[data-type]");
    if (!link) return;
    event.preventDefault();
    update({ type: link.dataset.type });
    syncControls();
    dom.form.scrollIntoView({ block: "start" });
  });

  document.addEventListener("keydown", (event) => {
    const typing = event.target.closest("input, textarea, [contenteditable]");
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      dom.query.focus();
      dom.query.select();
    } else if (event.key === "Escape" && event.target === dom.query && dom.query.value) {
      update({ query: "" });
      syncControls();
    }
  });

  window.addEventListener("hashchange", () => revealTarget(false));

  // The search bar's height, so jumps to an entry stop below it (scroll-padding in styles.css).
  const setSearchBarHeight = () =>
    dom.root.style.setProperty("--search-bar-height", `${Math.ceil(dom.searchBar.offsetHeight)}px`);
  new ResizeObserver(setSearchBarHeight).observe(dom.searchBar);

  // Initialisation

  readUrl();
  syncControls();
  dom.searchBar.hidden = false;
  dom.form.hidden = false;
  setSearchBarHeight();
  placeEntries();
  render();
  revealTarget(false);
})();

import { DEALS } from "./data.js";
import { list, deal, missing, pct } from "./views.js";

const root = document.getElementById("app");
const state = { q: "", cat: "All categories", store: "All stores", min: 0, sort: "discount" };
const cats = ["All categories", ...new Set(DEALS.map((d) => d.category))];
const stores = ["All stores", ...new Set(DEALS.map((d) => d.store))];

function shown() {
  const q = state.q.trim().toLowerCase();
  let out = DEALS.filter((d) =>
    (state.cat === "All categories" || d.category === state.cat) &&
    (state.store === "All stores" || d.store === state.store) &&
    pct(d) >= state.min &&
    (q === "" || `${d.title} ${d.store} ${d.category} ${d.note}`.toLowerCase().includes(q)));
  if (state.sort === "discount") out.sort((a, b) => pct(b) - pct(a));
  if (state.sort === "price-asc") out.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") out.sort((a, b) => b.price - a.price);
  if (state.sort === "save") out.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  return out;
}

function render() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const d = DEALS.find((x) => x.id === decodeURIComponent(m[1]));
    root.innerHTML = d ? deal(d) : missing();
    window.scrollTo(0, 0);
    return;
  }
  root.innerHTML = list(DEALS, cats, stores, state, shown());
  const bind = (id, key, num) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => { state[key] = num ? Number(el.value) : el.value; render(); const n = document.getElementById(id); if (n && id === "q") { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } });
  };
  bind("q", "q"); bind("cat", "cat"); bind("store", "store"); bind("min", "min", true); bind("sort", "sort");
}
window.addEventListener("hashchange", render);
render();

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
export const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const day = (iso) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";
const signalLabel = { strong: "Strong deal", ok: "Fair price", weak: "Weak discount" };

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="badge">${pct(d)}% off</span><span class="signal ${d.signal}">${signalLabel[d.signal]}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="waslabel">${escape(d.wasLabel)}</span></p>
  <p class="save">Save ${usd(d.was - d.price)} · Checked 2026-11-28</p>
  <p class="actions"><a class="btn" href="#/deal/${encodeURIComponent(d.id)}">Why this signal?</a> <a class="btn ghost" href="${escape(d.url)}" rel="noopener">At ${escape(d.store)}</a></p>
</article>`;
}

export function list(deals, cats, stores, state, shown) {
  const opts = (vals, cur) => vals.map((v) => `<option value="${escape(v)}"${v === cur ? " selected" : ""}>${escape(v)}</option>`).join("");
  const strong = deals.filter((d) => d.signal === "strong").length;
  const best = Math.max(...deals.map(pct));
  return `<header class="hero">
  <p class="kicker">Black Friday · Cyber Monday</p>
  <h1>Real deals, checked by hand</h1>
  <p class="lede">${deals.length} deals across ${stores.length - 1} stores, every price read on the store's own page on <strong>2026-11-28</strong>. Prices can change or sell out — the store page is the final word.</p>
  <div class="stats"><div><strong>${deals.length}</strong><span>deals checked</span></div><div><strong>${strong}</strong><span>strong signals</span></div><div><strong>${best}%</strong><span>deepest cut</span></div><div><strong>${usd(deals.reduce((a,d)=>a+(d.was-d.price),0))}</strong><span>combined savings</span></div></div>
  <div class="picks"><span>Top picks:</span> ${[...deals].filter((d)=>d.signal==="strong").sort((a,b)=>pct(b)-pct(a)).slice(0,3).map((d)=>`<a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title.split("(")[0].trim())} · ${usd(d.price)}</a>`).join("")}</div>
</header>
<section class="filters" aria-label="Filters">
  <label>Search <input type="search" id="q" value="${escape(state.q)}" placeholder="TV, mixer, SSD…"></label>
  <label>Category <select id="cat">${opts(cats, state.cat)}</select></label>
  <label>Store <select id="store">${opts(stores, state.store)}</select></label>
  <label>Min. discount <select id="min">${[0,25,40,50].map((v) => `<option value="${v}"${v === state.min ? " selected" : ""}>${v === 0 ? "Any" : v + "%+"}</option>`).join("")}</select></label>
  <label>Sort <select id="sort">${[["discount","Biggest discount"],["price-asc","Price: low to high"],["price-desc","Price: high to low"],["save","Biggest saving"]].map(([v,l]) => `<option value="${v}"${v === state.sort ? " selected" : ""}>${l}</option>`).join("")}</select></label>
</section>
<p class="count">${shown.length} of ${deals.length} deals shown. Signal key: <span class="signal strong">Strong deal</span> deep cut against a verifiable usual price · <span class="signal ok">Fair price</span> real but routine or with a catch · <span class="signal weak">Weak discount</span> shallow cut, listed for honesty.</p>
<div class="grid">${shown.length ? shown.map(card).join("") : '<p class="empty">No deal matches those filters. Loosen the minimum discount or clear the search.</p>'}</div>
<footer><p>How this list was made: each price was read on the retailer's own product or listing page, or in the retailer's official Black Friday release, on 2026-11-28. The usual price is the figure that page printed (Comp. Value, Reg, Was or Regular). No affiliate links, no invented ratings or stock claims.</p></footer>`;
}

export function deal(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="badge">${pct(d)}% off</span><span class="signal ${d.signal}">${signalLabel[d.signal]}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="waslabel">${escape(d.wasLabel)} · save ${usd(d.was - d.price)}</span></p>
  <h2>Why this signal?</h2><p>${escape(d.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)} (${escape(d.wasLabel)}, as printed by the store)</dd>
    <dt>Discount</dt><dd>${pct(d)}% off</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="btn" href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)}</a></p>
  <p class="fine">Checked on 2026-11-28. Prices, colors and stock can change; confirm on the store page before buying.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

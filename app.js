function priceTier(w) {
  if (w.price < 200) return "under200";
  if (w.price <= 500) return "200-500";
  if (w.price <= 1000) return "500-1000";
  return "over1000";
}

function sizeTier(w) {
  if (w.caseDiameter < 38) return "small";
  if (w.caseDiameter <= 42) return "medium";
  return "large";
}

function populateBrandFilter() {
  const sel = document.getElementById("brandFilter");
  if (!sel) return;
  BRANDS.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    sel.appendChild(opt);
  });
}

function applyFilters() {
  const q = (document.getElementById("searchInput").value || "").toLowerCase().trim();
  const price = document.getElementById("priceFilter").value;
  const size = document.getElementById("sizeFilter").value;
  const mov = document.getElementById("movementFilter").value;
  const brand = document.getElementById("brandFilter").value;
  return WATCHES.filter((w) => {
    if (q && !(w.brand.toLowerCase().includes(q) || w.model.toLowerCase().includes(q))) return false;
    if (price !== "all" && priceTier(w) !== price) return false;
    if (size !== "all" && sizeTier(w) !== size) return false;
    if (mov !== "all" && w.movement !== mov) return false;
    if (brand !== "all" && w.brand !== brand) return false;
    return true;
  });
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;
  const list = applyFilters();
  grid.innerHTML = "";
  list.forEach((w) => {
    const card = document.createElement("article");
    card.className = "card";
    const checked = SELECTED.has(w.id) ? "checked" : "";
    card.innerHTML = `
      <div class="brand">${w.brand}</div>
      <h3>${w.model}</h3>
      <div class="price">${w.price} €</div>
      <ul class="specs">
        <li><span class="label">Cassa</span><span>${w.caseDiameter} mm</span></li>
        <li><span class="label">Spessore</span><span>${w.thickness} mm</span></li>
        <li><span class="label">Attacco</span><span>${w.lugWidth} mm</span></li>
        <li><span class="label">Movimento</span><span>${w.movement}</span></li>
        <li><span class="label">Vetro</span><span>${w.crystal}</span></li>
        <li><span class="label">Imperm.</span><span>${w.waterResistance} m</span></li>
        <li><span class="label">Peso</span><span>${w.weight} g</span></li>
      </ul>
      <label class="compare-check">
        <input type="checkbox" data-compare="${w.id}" ${checked} aria-label="Confronta ${w.brand} ${w.model}">
        Confronta
      </label>
    `;
    grid.appendChild(card);
  });
  const countEl = document.getElementById("resultsCount");
  if (countEl) countEl.textContent = `Risultati: ${list.length} di ${WATCHES.length}`;
  document.querySelectorAll('input[data-compare]').forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const id = parseInt(e.target.getAttribute("data-compare"), 10);
      toggleCompare(id, e.target.checked);
      document.querySelectorAll(`input[data-compare="${id}"]`).forEach((x) => { x.checked = e.target.checked && SELECTED.has(id); });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  populateBrandFilter();
  renderCatalog();
  ["searchInput", "priceFilter", "sizeFilter", "movementFilter", "brandFilter"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", renderCatalog);
    if (el) el.addEventListener("change", renderCatalog);
  });
});

const SELECTED = new Set();

function updateCompareButton() {
  const btn = document.getElementById("compareBtn");
  const count = SELECTED.size;
  if (btn) {
    btn.disabled = count < 2;
    btn.textContent = `Confronta selezionati (${count})`;
  }
}

function toggleCompare(id, checked) {
  if (checked) {
    if (SELECTED.size >= 3) {
      const cb = document.querySelector(`input[data-compare="${id}"]`);
      if (cb) cb.checked = false;
      return;
    }
    SELECTED.add(id);
  } else {
    SELECTED.delete(id);
  }
  updateCompareButton();
}

function clearCompare() {
  SELECTED.clear();
  document.querySelectorAll('input[data-compare]').forEach((cb) => { cb.checked = false; });
  updateCompareButton();
  const wrap = document.getElementById("compareTableWrap");
  if (wrap) wrap.innerHTML = "";
}

function renderCompareTable() {
  const wrap = document.getElementById("compareTableWrap");
  if (!wrap) return;
  const ids = Array.from(SELECTED);
  if (ids.length < 2) {
    wrap.innerHTML = "<p>Seleziona almeno 2 orologi per confrontarli.</p>";
    return;
  }
  const items = ids.map((id) => WATCHES.find((w) => w.id === id)).filter(Boolean);
  const rows = [
    { label: "Marca", key: "brand" },
    { label: "Modello", key: "model" },
    { label: "Prezzo (€)", key: "price", suffix: " €" },
    { label: "Diametro cassa (mm)", key: "caseDiameter", suffix: " mm" },
    { label: "Spessore (mm)", key: "thickness", suffix: " mm" },
    { label: "Attacco cinturino (mm)", key: "lugWidth", suffix: " mm" },
    { label: "Movimento", key: "movement" },
    { label: "Vetro", key: "crystal" },
    { label: "Impermeabilità (m)", key: "waterResistance", suffix: " m" },
    { label: "Peso (g)", key: "weight", suffix: " g" }
  ];
  let html = "<table class='compare-table'><thead><tr><th>Caratteristica</th>";
  items.forEach((w) => { html += `<th>${w.brand} ${w.model}</th>`; });
  html += "</tr></thead><tbody>";
  rows.forEach((r) => {
    const vals = items.map((w) => w[r.key]);
    const allSame = vals.every((v) => v === vals[0]);
    html += `<tr><td class="row-label">${r.label}</td>`;
    items.forEach((w) => {
      const v = w[r.key];
      const cls = allSame ? "" : "diff";
      html += `<td class="${cls}">${v}${r.suffix || ""}</td>`;
    });
    html += "</tr>";
  });
  html += "</tbody></table>";
  wrap.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("compareBtn");
  const clear = document.getElementById("clearCompareBtn");
  if (btn) btn.addEventListener("click", renderCompareTable);
  if (clear) clear.addEventListener("click", clearCompare);
  updateCompareButton();
});

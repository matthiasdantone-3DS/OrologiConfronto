function renderBestChoices() {
  const grid = document.getElementById("bestGrid");
  if (!grid || typeof WATCHES === "undefined") return;
  grid.innerHTML = "";
  (typeof BEST_CHOICES !== "undefined" ? BEST_CHOICES : []).forEach((b) => {
    const w = WATCHES.find((x) => x.id === b.pickId);
    if (!w) return;
    const card = document.createElement("article");
    card.className = "card best-card";
    card.innerHTML = `
      <span class="badge">${b.tier}</span>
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
      <div class="reason">${b.reason.replace(/\n/g, "<br>")}</div>
    `;
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", renderBestChoices);

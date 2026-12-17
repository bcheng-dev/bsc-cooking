const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

const palette = ["#c8553d", "#588157", "#d4a373", "#6d597a", "#e09f3e", "#457b9d"];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function media(d, i) {
  if (d.image) return `<img src="${esc(d.image)}" alt="${esc(d.title)}" loading="lazy" />`;
  const c = palette[i % palette.length];
  return `<div class="placeholder" style="--c:${c}"><span>${esc(d.title.charAt(0))}</span></div>`;
}

function render(cat) {
  const list = DISHES.map((d, i) => ({ d, i })).filter(({ d }) => cat === "All" || d.category === cat);
  grid.innerHTML = list.map(({ d, i }) => `
    <article class="card" tabindex="0" data-i="${i}">
      <div class="card-media">${media(d, i)}</div>
      <div class="card-body">
        <span class="tag">${esc(d.category)}</span>${d.wip ? '<span class="wip">WIP</span>' : ""}
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.summary)}</p>
        <div class="meta">⏱ ${esc(d.time)}${d.serves ? ` · 🍽 Serves ${esc(d.serves)}` : ""}</div>
      </div>
    </article>`).join("");
}

const cats = ["All", ...new Set(DISHES.map((d) => d.category))];
filters.innerHTML = cats.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
filters.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b));
  render(b.dataset.cat);
});

function open(i) {
  const d = DISHES[i];
  modalBody.innerHTML = `
    <div class="modal-media">${media(d, i)}</div>
    <div class="modal-content">
      <span class="tag">${esc(d.category)}</span>${d.wip ? '<span class="wip">WIP</span>' : ""}
      <h2>${esc(d.title)}</h2>
      <p class="lede">${esc(d.summary)}</p>
      <div class="meta">⏱ ${esc(d.time)}${d.serves ? ` · 🍽 Serves ${esc(d.serves)}` : ""}</div>
      <div class="recipe">
        <div><h4>Ingredients</h4><ul>${d.ingredients.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><h4>Method</h4><ol>${d.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div>
      </div>
    </div>`;
  modal.showModal();
}

grid.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) open(+c.dataset.i); });
grid.addEventListener("keydown", (e) => { const c = e.target.closest(".card"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+c.dataset.i); } });
modal.querySelector(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

document.getElementById("year").textContent = new Date().getFullYear();
render("All");

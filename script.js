const images = [
  {src:"images/nature-1.svg",cat:"nature",title:"nature 1"},
  {src:"images/nature-2.svg",cat:"nature",title:"nature 2"},
  {src:"images/nature-3.svg",cat:"nature",title:"nature 3"},
  {src:"images/city-1.svg",cat:"city",title:"city 1"},
  {src:"images/city-2.svg",cat:"city",title:"city 2"},
  {src:"images/city-3.svg",cat:"city",title:"city 3"},
  {src:"images/abstract-1.svg",cat:"abstract",title:"abstract 1"},
  {src:"images/abstract-2.svg",cat:"abstract",title:"abstract 2"},
  {src:"images/abstract-3.svg",cat:"abstract",title:"abstract 3"}
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");
let visible = [];   // indexes of images currently shown by the filter
let current = 0;    // position within `visible`

images.forEach((img, i) => {
  const d = document.createElement("div");
  d.className = "item";
  d.dataset.cat = img.cat;
  d.innerHTML = `<img src="${img.src}" alt="${img.title}"><div class="label">${img.title}</div>`;
  d.addEventListener("click", () => openLightbox(visible.indexOf(i)));
  gallery.appendChild(d);
});

function applyFilter(f) {
  visible = [];
  document.querySelectorAll(".item").forEach((el, i) => {
    const show = f === "all" || el.dataset.cat === f;
    el.classList.toggle("hide", !show);
    if (show) visible.push(i);
  });
}
document.getElementById("filters").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  applyFilter(e.target.dataset.filter);
});
applyFilter("all");

function show() {
  const img = images[visible[current]];
  lbImg.src = img.src;
  lbImg.alt = img.title;
  caption.textContent = `${img.title} (${current + 1}/${visible.length})`;
}
function openLightbox(pos) {
  current = pos;
  show();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
function move(step) {
  current = (current + step + visible.length) % visible.length;
  show();
}
document.getElementById("next").onclick = () => move(1);
document.getElementById("prev").onclick = () => move(-1);
document.getElementById("close").onclick = closeLightbox;
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
});

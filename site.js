// Contact details
const CONTACT = {
  e: "bW9jLmduaWtyb3dkb293bW90c3VjaGNydWJAZGl2YWQ=",
  p: "MjgwMTA4MzcxNA==",
};
const read = (v) => (v ? atob(v).split("").reverse().join("") : "");

const EMAIL_SUBJECT = "Project inquiry from the Burch Custom Woodworking website";
const EMAIL_BODY = [
  "Hi,",
  "",
  "I'm interested in a custom piece.",
  "",
  "What I'd like built:",
  "Rough size / space:",
  "Wood or finish in mind:",
  "Timeline:",
  "My town:",
  "Best way to reach me:",
  "",
  "Thanks!",
].join("\n");

// Contact links
const address = read(CONTACT.e);
if (address) {
  document.getElementById("email-link").href =
    `mailto:${address}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;
  document.getElementById("email-text").textContent = address;
}
const digits = read(CONTACT.p);
if (digits) {
  document.getElementById("phone-link").href = `tel:+1${digits}`;
  const pretty = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  document.getElementById("phone-text").textContent = pretty;
  const bar = document.getElementById("call-bar");
  bar.href = `tel:+1${digits}`;
  document.getElementById("call-text").textContent = `Call ${pretty}`;
  bar.hidden = false;
}

document.getElementById("year").textContent = new Date().getFullYear();

// Gallery
const gallery = document.querySelector(".gallery");
const filters = document.querySelector(".filters");
const lightbox = document.querySelector(".lightbox");
const lbImg = lightbox.querySelector(".lightbox-img");
const lbCap = lightbox.querySelector("figcaption");
const lbCount = lightbox.querySelector(".lightbox-count");
const lbPrev = lightbox.querySelector(".lightbox-prev");
const lbNext = lightbox.querySelector(".lightbox-next");
const lbHint = lightbox.querySelector(".lightbox-hint");

// Every project becomes a list of { file, label } photos
const photosOf = (item) =>
  (item.photos || (item.file ? [item.file] : [])).map((p) => (typeof p === "string" ? { file: p } : p));
const src = (file) => `images/gallery/${file}`;

function tile(item, i) {
  const photos = photosOf(item);
  const fig = document.createElement("figure");
  fig.className = "tile";
  fig.dataset.category = item.category;
  const media = document.createElement("button");
  media.className = "tile-media";
  media.setAttribute("aria-label", `View ${item.title}`);
  if (photos.length) {
    const start = Math.min(item.cover || 0, photos.length - 1);
    const img = document.createElement("img");
    img.src = src(photos[start].file);
    img.alt = item.title;
    img.loading = "lazy";
    if (item.position) img.style.objectPosition = item.position;
    media.append(img);
    const tags = photos.some((p) => p.label) ? "Before & after" : photos.length > 1 ? `${photos.length} photos` : "";
    if (tags) media.insertAdjacentHTML("beforeend", `<span class="tile-badge">${tags}</span>`);
    media.addEventListener("click", () => openLightbox(item, start));
  } else {
    media.classList.add("ph", `wood-${(i % 4) + 1}`);
    media.innerHTML = `<span>${item.title}</span>`;
  }
  const cap = document.createElement("figcaption");
  cap.innerHTML = `<strong></strong><small></small>`;
  cap.querySelector("strong").textContent = item.title;
  cap.querySelector("small").textContent = item.note || item.category;
  fig.append(media, cap);
  return fig;
}

let current = null;
let index = 0;

function showPhoto(n) {
  const photos = photosOf(current);
  index = (n + photos.length) % photos.length;
  const p = photos[index];
  lbImg.innerHTML = "";
  const img = document.createElement("img");
  img.src = src(p.file);
  img.alt = p.label ? `${current.title}, ${p.label.toLowerCase()}` : current.title;
  lbImg.classList.remove("zoomed", "can-zoom");
  lbHint.hidden = true;
  // A wide photo on a narrow phone shows up small, so let a tap zoom it to full height
  img.addEventListener("load", () => {
    const box = window.innerWidth / (window.innerHeight * 0.7);
    if (img.naturalWidth / img.naturalHeight > box * 1.4) {
      lbImg.classList.add("can-zoom");
      lbHint.hidden = false;
    }
  });
  img.addEventListener("click", () => {
    if (!lbImg.classList.contains("can-zoom")) return;
    const on = lbImg.classList.toggle("zoomed");
    lbHint.textContent = on ? "Slide to look around. Tap again to zoom out" : "Tap the photo to zoom in";
    if (on) lbImg.scrollLeft = (lbImg.scrollWidth - lbImg.clientWidth) / 2;
  });
  lbHint.textContent = "Tap the photo to zoom in";
  lbImg.append(img);
  if (p.label) lbImg.insertAdjacentHTML("beforeend", `<span class="photo-label">${p.label}</span>`);
  const many = photos.length > 1;
  lbPrev.hidden = lbNext.hidden = lbCount.hidden = !many;
  lbCount.textContent = `Photo ${index + 1} of ${photos.length}`;
  lbCap.textContent = current.note ? `${current.title}: ${current.note}` : current.title;
  // Load the next photo early so the arrows feel instant
  if (many) new Image().src = src(photos[(index + 1) % photos.length].file);
}

function openLightbox(item, start = 0) {
  current = item;
  showPhoto(start);
  lightbox.showModal();
}

lbPrev.addEventListener("click", () => showPhoto(index - 1));
lbNext.addEventListener("click", () => showPhoto(index + 1));
lightbox.addEventListener("keydown", (e) => {
  if (lbNext.hidden) return;
  if (e.key === "ArrowRight") showPhoto(index + 1);
  if (e.key === "ArrowLeft") showPhoto(index - 1);
});
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null || lbNext.hidden || lbImg.classList.contains("zoomed")) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showPhoto(index + (dx < 0 ? 1 : -1));
  touchX = null;
});
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });

GALLERY.forEach((item, i) => gallery.append(tile(item, i)));

const used = CATEGORIES.filter((c) => GALLERY.some((g) => g.category === c));
["All", ...used].forEach((name, i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.setAttribute("aria-pressed", i === 0);
  b.addEventListener("click", () => {
    filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    gallery.querySelectorAll(".tile").forEach((t) => {
      t.hidden = name !== "All" && t.dataset.category !== name;
    });
  });
  filters.append(b);
});

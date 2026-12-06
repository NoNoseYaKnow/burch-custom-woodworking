// Contact details
const CONTACT = {
  e: "bW9jLmduaWtyb3dkb293cmVkbG9oZWNhbHBAcmVkbG9oZWNhbHA=",
  p: "MjgwMTA4MzcxNA==",
};
const read = (v) => (v ? atob(v).split("").reverse().join("") : "");

const EMAIL_SUBJECT = "Project inquiry from the Burch Woodworking website";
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

function tile(item, i) {
  const fig = document.createElement("figure");
  fig.className = "tile";
  fig.dataset.category = item.category;
  const media = document.createElement("button");
  media.className = "tile-media";
  media.setAttribute("aria-label", `View ${item.title}`);
  if (item.file) {
    const img = document.createElement("img");
    img.src = `images/gallery/${item.file}`;
    img.alt = item.title;
    img.loading = "lazy";
    media.append(img);
  } else {
    media.classList.add("ph", `wood-${(i % 4) + 1}`);
    media.innerHTML = `<span>${item.title}</span>`;
  }
  media.addEventListener("click", () => openLightbox(item, i));
  const cap = document.createElement("figcaption");
  cap.innerHTML = `<strong></strong><small></small>`;
  cap.querySelector("strong").textContent = item.title;
  cap.querySelector("small").textContent = item.note || item.category;
  fig.append(media, cap);
  return fig;
}

function openLightbox(item, i) {
  const box = lightbox.querySelector(".lightbox-img");
  box.className = "lightbox-img";
  box.innerHTML = "";
  if (item.file) {
    const img = document.createElement("img");
    img.src = `images/gallery/${item.file}`;
    img.alt = item.title;
    box.append(img);
  } else {
    box.classList.add("ph", `wood-${(i % 4) + 1}`);
    box.innerHTML = `<span>${item.title}</span>`;
  }
  lightbox.querySelector("figcaption").textContent = item.note ? `${item.title}: ${item.note}` : item.title;
  lightbox.showModal();
}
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

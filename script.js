const photos = [
  "photos/IMG-20260613-WA0047~2.jpg",
  "photos/Susan with cake.jpg",
  "photos/Fred Susan zither.jpg",
  "photos/20260613_152842 (Large).jpg",
  "photos/20260613_152351 (Large).jpg",
  "photos/20260613_142010 (Large).jpg",
  "photos/IMG-20260613-WA0015(1) (Large).jpg",
  "photos/IMG-20260613-WA0017 (Large).jpg",
  "photos/IMG-20260613-WA0018 (Large).jpg",
];

const grid = document.getElementById("photoGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

photos.forEach((src) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "Birthday party photo";
  img.loading = "lazy";

  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
  });

  grid.appendChild(img);
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target === lightboxImg) {
    lightbox.classList.remove("active");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("active");
});

for (const card of document.querySelectorAll(".catalog-card")) {
  const gallery = card.querySelector(".catalog-card-gallery");
  const slides = [...gallery.querySelectorAll('.catalog-card-slide:has(img[src]:not([src=""]))')];
  const controls = card.querySelector(".catalog-card-gallery-controls");
  if (slides.length < 2 || !controls) continue;

  let activeIndex = Math.max(0, slides.findIndex((slide) => !slide.hidden));

  function switchImage(step) {
    slides[activeIndex].hidden = true;
    activeIndex = (activeIndex + step + slides.length) % slides.length;
    slides[activeIndex].hidden = false;
  }

  controls.querySelector(".catalog-card-prev").addEventListener("click", () => switchImage(-1));
  controls.querySelector(".catalog-card-next").addEventListener("click", () => switchImage(1));

  controls.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    switchImage(event.key === "ArrowLeft" ? -1 : 1);
  });

  onHorizontalSwipe(gallery, switchImage);

  controls.hidden = false;
}

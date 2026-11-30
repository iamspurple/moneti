const heroSlider = document.querySelector(".hero .slider");

if (heroSlider) {
  const track = heroSlider.querySelector(".slider-track");
  const controls = heroSlider.querySelector(".slider-controls");
  const slides = [...track.querySelectorAll(".slider-item")];
  const buttons = [...controls.querySelectorAll(".slider-dot")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover)");
  let activeIndex = 0;
  let timer;

  function showSlide(index) {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === activeIndex) return;

    const restoreFocus = slides[activeIndex].contains(document.activeElement);
    slides[activeIndex].inert = true;
    buttons[activeIndex].removeAttribute("aria-current");
    slides[nextIndex].inert = false;
    buttons[nextIndex].setAttribute("aria-current", "true");
    activeIndex = nextIndex;

    if (restoreFocus) buttons[activeIndex].focus({ preventScroll: true });
  }

  function scheduleAdvance() {
    clearTimeout(timer);

    const isReading = (canHover.matches && track.matches(":hover")) || heroSlider.contains(document.activeElement);
    const shouldRotate = !reducedMotion.matches && !document.hidden && !isReading;
    track.setAttribute("aria-live", shouldRotate ? "off" : "polite");

    if (shouldRotate) {
      timer = setTimeout(() => {
        showSlide(activeIndex + 1);
        scheduleAdvance();
      }, 5000);
    }
  }

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      track.setAttribute("aria-live", "polite");
      showSlide(index);
      scheduleAdvance();
    });
  });

  controls.addEventListener("keydown", (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    const buttonIndex = buttons.indexOf(event.target);
    if (!direction || buttonIndex === -1) return;

    event.preventDefault();
    showSlide(buttonIndex + direction);
    buttons[activeIndex].focus();
    scheduleAdvance();
  });

  track.addEventListener("mouseenter", scheduleAdvance);
  track.addEventListener("mouseleave", scheduleAdvance);
  heroSlider.addEventListener("focusin", scheduleAdvance);
  heroSlider.addEventListener("focusout", () => queueMicrotask(scheduleAdvance));
  document.addEventListener("visibilitychange", scheduleAdvance);
  reducedMotion.addEventListener("change", scheduleAdvance);

  onHorizontalSwipe(track, (step) => {
    track.setAttribute("aria-live", "polite");
    showSlide(activeIndex + step);
    scheduleAdvance();
  });

  controls.hidden = false;
  scheduleAdvance();
}

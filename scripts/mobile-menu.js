const mobileMenuToggle = document.querySelector(".header-menu-toggle");
const mobileMenu = document.querySelector("#header-menu");
const mobileHeader = window.matchMedia("(max-width: 1023px)");

if (mobileMenuToggle && mobileMenu) {
  const header = mobileMenu.closest(".header");
  const viewport = window.visualViewport;
  const isOpen = () => mobileMenuToggle.getAttribute("aria-expanded") === "true";

  const updateMenuHeight = () => {
    if (!isOpen()) return;

    const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
    const availableHeight = Math.max(0, viewportBottom - header.getBoundingClientRect().bottom);
    mobileMenu.style.setProperty("--header-menu-height", `${availableHeight}px`);
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) mobileMenuToggle.focus();
  };

  mobileMenuToggle.addEventListener("click", () => {
    mobileMenuToggle.setAttribute("aria-expanded", String(!isOpen()));
    updateMenuHeight();
  });

  document.addEventListener("click", (event) => {
    if (!isOpen() || mobileMenuToggle.contains(event.target) || mobileMenu.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen() || event.defaultPrevented) return;
    event.preventDefault();
    closeMenu({ restoreFocus: true });
  });

  mobileMenu.addEventListener("click", (event) => {
    if (isOpen() && event.target.closest("a")) closeMenu();
  });

  mobileHeader.addEventListener("change", () => closeMenu());
  window.addEventListener("scroll", updateMenuHeight, { passive: true });
  window.addEventListener("resize", updateMenuHeight);
  viewport?.addEventListener("scroll", updateMenuHeight, { passive: true });
  viewport?.addEventListener("resize", updateMenuHeight);
}

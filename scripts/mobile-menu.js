const mobileMenuToggle = document.querySelector(".header-menu-toggle");
const mobileMenu = document.querySelector("#header-menu");
const mobileHeader = window.matchMedia("(max-width: 1023px)");

if (mobileMenuToggle && mobileMenu) {
  const isOpen = () => mobileMenuToggle.getAttribute("aria-expanded") === "true";

  const closeMenu = ({ restoreFocus = false } = {}) => {
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) mobileMenuToggle.focus();
  };

  mobileMenuToggle.addEventListener("click", () => {
    mobileMenuToggle.setAttribute("aria-expanded", String(!isOpen()));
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
}

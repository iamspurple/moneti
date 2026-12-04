const accountMenuToggle = document.querySelector(".account-menu-toggle");
const accountNav = document.querySelector(".account-nav");
const accountMenuClose = accountNav.querySelector(".account-menu-close");
const accountMenuTitle = accountNav.querySelector(".account-nav-title");
const accountMobileMenu = window.matchMedia("(max-width: 1023px)");
let accountMenuScroll = 0;

function isAccountMenuOpen() {
  return accountMenuToggle.getAttribute("aria-expanded") === "true";
}

function closeAccountMenu(restoreFocus = true) {
  accountMenuToggle.setAttribute("aria-expanded", "false");
  if (!restoreFocus) return;

  window.scrollTo(0, accountMenuScroll);
  accountMenuToggle.focus({ preventScroll: true });
}

accountMenuToggle.addEventListener("click", () => {
  if (!accountMobileMenu.matches || isAccountMenuOpen()) return;

  accountMenuScroll = window.scrollY;
  accountMenuToggle.setAttribute("aria-expanded", "true");
  window.scrollTo(0, 0);
  accountMenuTitle.focus({ preventScroll: true });
});

accountMenuClose.addEventListener("click", () => closeAccountMenu());

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || event.defaultPrevented || !isAccountMenuOpen()) return;

  event.preventDefault();
  closeAccountMenu();
});

accountMobileMenu.addEventListener("change", () => {
  if (!accountMobileMenu.matches && isAccountMenuOpen()) closeAccountMenu(false);
});

accountNav.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !isAccountMenuOpen()) return;

  closeAccountMenu(false);
  const section = document.querySelector(link.hash);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});

const accountOrderFilters = document.querySelector(".account-order-filters");

if (accountOrderFilters) {
  const buttons = accountOrderFilters.querySelectorAll("[data-order-filter]");
  const orders = document.querySelectorAll("[data-order-status]");
  const status = document.querySelector("[data-order-filter-status]");

  accountOrderFilters.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-order-filter]");
    if (!filter || filter.getAttribute("aria-pressed") === "true") return;

    const selected = filter.dataset.orderFilter;
    let visible = 0;

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === filter));
    }

    for (const order of orders) {
      const matches = selected === "all" || order.dataset.orderStatus === selected;
      order.hidden = !matches;
      if (matches) visible++;
    }

    status.textContent = `Показано заказов: ${visible}`;
  });
}

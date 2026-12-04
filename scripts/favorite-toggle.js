const favoriteButtons = document.querySelectorAll(
  ".catalog-card-favorite:not([data-remove-favorite]), .product-gallery-favorite, .cart-favorite",
);

for (const button of favoriteButtons) {
  const icon = button.querySelector("img");

  button.addEventListener("click", () => {
    const pressed = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(pressed));

    if (icon) {
      icon.src = pressed ? "assets/icons/heart-full.svg" : "assets/icons/heart-empty.svg";
    }
  });
}

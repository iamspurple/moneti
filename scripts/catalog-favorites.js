{
  const products = [...document.querySelectorAll(".catalog-item")].flatMap((card) => {
    const button = card.querySelector(".catalog-card-favorite");
    const id = card.dataset.favoriteCoin ?? card.id.replace(/^catalog-/, "");
    return button && id ? [{ button, id }] : [];
  });

  function renderFavorites(state) {
    for (const { button, id } of products) {
      button.setAttribute("aria-pressed", String(state.favorites.includes(id)));
    }
    storefrontState.syncHeaderCart(state);
  }

  for (const { button, id } of products) {
    button.addEventListener("click", () => renderFavorites(storefrontState.toggleFavorite(id)));
  }

  renderFavorites(storefrontState.read());
  storefrontState.onChange(renderFavorites);
}

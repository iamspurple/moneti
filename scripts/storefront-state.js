const storefrontState = (() => {
  const key = "moneti-product-state";
  const empty = () => ({ cart: {}, favorites: [] });
  let memory = empty();

  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      memory = value && Array.isArray(value.favorites) && value.cart && typeof value.cart === "object"
        ? value
        : empty();
    } catch {
      return memory;
    }
    return memory;
  }

  function update(change) {
    const state = read();
    change(state);
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Retain the current page's changes when storage is disabled.
    }
    return state;
  }

  function toggleFavorite(id) {
    return update((state) => {
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter((favorite) => favorite !== id)
        : [...state.favorites, id];
    });
  }

  function addToCart(id, quantity) {
    return update((state) => {
      state.cart[id] = (state.cart[id] ?? 0) + quantity;
    });
  }

  function onChange(render) {
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) render(read());
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) render(read());
    });
  }

  function syncHeaderCart(state) {
    const count = Object.values(state.cart).reduce((sum, amount) => sum + amount, 0);
    const forms = { one: "товар", few: "товара", many: "товаров" };
    const plural = new Intl.PluralRules("ru-RU").select(count);
    const cart = document.querySelector(".header-cart");
    const badge = cart.querySelector(".header-cart-count");
    badge.textContent = count;
    badge.toggleAttribute("data-has-items", count > 0);
    cart.setAttribute("aria-label", `Корзина, ${count} ${forms[plural]}`);
  }

  return { read, update, toggleFavorite, addToCart, onChange, syncHeaderCart };
})();

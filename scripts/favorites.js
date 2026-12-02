{
  const products = {
    gatchina: {
      title: "10 рублей · Гатчина", shortTitle: "Гатчина", price: 2500,
      details: "Россия · Города воинской славы", shortDetails: "10 рублей · 2016",
      tag: "Россия", secondTag: "10 ₽", grade: "UNC", metal: "",
      badge: "Новинка", image: "gatchina.png", size: [917, 917],
    },
    "nikolai-i": {
      title: "5 рублей 1841 · СПБ", shortTitle: "Николай I", price: 67000,
      details: "Российская империя · Серебро", shortDetails: "5 рублей · 1841",
      tag: "Серебро", secondTag: "", grade: "XF", metal: "Серебро",
      badge: "Распродажа", badgeClass: "sale", image: "nikolai1.png", size: [550, 550],
    },
    "nikolai-ii": {
      title: "Николай II · Золотая монета", shortTitle: "Николай II", price: 74500,
      details: "Российская империя · Золото", shortDetails: "10 рублей · 1899",
      tag: "Золото", secondTag: "Империя", grade: "XF 45", metal: "Золото",
      badge: "Сертификат", badgeClass: "certificate", image: "nikolai.png", size: [1920, 1892],
    },
    "georgiy-gold": {
      title: "Георгий Победоносец · Золото", shortTitle: "Георгий Победоносец", price: 67000,
      details: "Россия · Инвестиционная монета", shortDetails: "50 рублей · 2022",
      tag: "Золото", secondTag: "Россия", grade: "UNC", metal: "Au 999",
      badge: "Новинка", image: "georgiy.png", size: [1762, 1900], href: "product.html",
      cartId: "georgiy-gold-unc",
    },
    "georgiy-silver": {
      title: "Георгий Победоносец · Серебро", shortTitle: "Георгий Победоносец", price: 8800,
      details: "Россия · Инвестиционная монета", shortDetails: "3 рубля · 2022",
      tag: "Серебро", secondTag: "Россия", grade: "Proof", metal: "Серебро",
      badge: "Коллекционная", image: "georgiy1.png", size: [400, 197],
    },
  };
  const page = document.querySelector(".favorites-page");
  const empty = page.querySelector(".favorites-empty");
  const filled = page.querySelector(".favorites-filled");
  const list = page.querySelector(".favorites-list");
  const sort = page.querySelector(".favorites-sort");
  const clear = page.querySelector(".favorites-clear");
  const title = page.querySelector("[data-favorites-title]");
  const description = page.querySelector("[data-favorites-description]");
  const breadcrumb = page.querySelector("[data-favorites-breadcrumb]");
  const status = page.querySelector(".favorites-status");
  const template = page.querySelector("#favorite-card-template");
  const currency = new Intl.NumberFormat("ru-RU");
  const plurals = new Intl.PluralRules("ru-RU");
  const preview = new URLSearchParams(location.search).get("preview");
  let previewIds = preview === "filled" ? ["gatchina", "nikolai-ii", "nikolai-i", "gatchina"] : [];
  const isPreview = preview === "filled" || preview === "empty";

  function createCard(id, index) {
    const product = products[id];
    const card = template.content.firstElementChild.cloneNode(true);
    const href = product.href ?? "catalog.html";
    const badge = card.querySelector(".catalog-card-badge");
    const gallery = card.querySelector(".catalog-card-gallery");
    const image = gallery.querySelector("img");
    const remove = card.querySelector("[data-remove-favorite]");
    const add = card.querySelector("[data-add-favorite-to-cart]");

    badge.textContent = product.badge;
    if (product.badgeClass) badge.classList.add(`favorites-badge--${product.badgeClass}`);
    if (product.badgeClass === "certificate") {
      const icon = document.createElement("img");
      icon.src = "assets/icons/certificate.svg";
      icon.width = 16;
      icon.height = 16;
      icon.alt = "";
      badge.prepend(icon);
    }

    gallery.href = href;
    gallery.setAttribute("aria-label", product.title);
    image.src = `assets/images/${product.image}`;
    [image.width, image.height] = product.size;
    card.querySelector(".catalog-card-title a").href = href;

    for (const [selector, value] of [
      [".catalog-card-grade.favorites-desktop", product.tag],
      [".catalog-card-grade.favorites-mobile", product.grade],
      [".catalog-card-metal.favorites-desktop", product.secondTag],
      [".catalog-card-metal.favorites-mobile", product.metal],
      [".catalog-card-title .favorites-desktop", product.title],
      [".catalog-card-title .favorites-mobile", product.shortTitle],
      [".catalog-card-meta .favorites-desktop", product.details],
      [".catalog-card-meta .favorites-mobile", product.shortDetails],
    ]) {
      const element = card.querySelector(selector);
      element.textContent = value;
      element.hidden = !value;
    }

    card.querySelector(".catalog-card-price").textContent = `${currency.format(product.price)} ₽`;
    remove.setAttribute("aria-label", `Убрать из избранного — ${product.shortTitle}`);
    remove.dataset.removeFavorite = id;
    remove.dataset.index = index;
    add.setAttribute("aria-label", `Добавить в корзину — ${product.shortTitle}`);
    add.dataset.addFavoriteToCart = product.cartId ?? id;
    return card;
  }

  function render(state) {
    const entries = (isPreview ? previewIds : state.favorites)
      .map((id, index) => ({ id, index }))
      .filter(({ id }) => Object.hasOwn(products, id));
    if (sort.value === "newest") entries.reverse();

    const count = entries.length;
    const forms = { one: "монета, к которой", few: "монеты, к которым", many: "монет, к которым" };
    title.textContent = count ? "Избранное" : "Сохраните то, что понравилось";
    breadcrumb.textContent = count ? "Избранное" : "Избранное / пусто";
    description.textContent = count ? `${count} ${forms[plurals.select(count)]} хочется вернуться.` : "";
    description.hidden = count === 0;
    empty.hidden = count !== 0;
    filled.hidden = count === 0;
    list.replaceChildren(...entries.map(({ id, index }) => createCard(id, index)));
    storefrontState.syncHeaderCart(state);
  }

  sort.addEventListener("change", () => render(storefrontState.read()));
  clear.addEventListener("click", () => {
    if (isPreview) previewIds = [];
    const state = isPreview ? storefrontState.read() : storefrontState.update((data) => {
      data.favorites = [];
    });
    render(state);
    empty.querySelector("a").focus();
    status.textContent = "Избранное очищено";
  });

  list.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove-favorite]");
    const add = event.target.closest("[data-add-favorite-to-cart]");

    if (remove) {
      const position = [...list.querySelectorAll("[data-remove-favorite]")].indexOf(remove);
      const id = remove.dataset.removeFavorite;
      if (isPreview) previewIds.splice(Number(remove.dataset.index), 1);
      const state = isPreview ? storefrontState.read() : storefrontState.update((data) => {
        data.favorites = data.favorites.filter((favorite) => favorite !== id);
      });
      render(state);
      const remaining = list.querySelectorAll("[data-remove-favorite]");
      (remaining[Math.min(position, remaining.length - 1)] ?? empty.querySelector("a")).focus();
      status.textContent = "Монета удалена из избранного";
    }

    if (add) {
      if (!isPreview) storefrontState.syncHeaderCart(storefrontState.addToCart(add.dataset.addFavoriteToCart, 1));
      status.textContent = isPreview ? "Демонстрационная карточка" : "Монета добавлена в корзину";
    }
  });

  render(storefrontState.read());
  storefrontState.onChange(render);
}

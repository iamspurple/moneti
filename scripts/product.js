{
  const page = document.querySelector(".product-page");
  const gallery = page.querySelector(".product-gallery");
  const galleryImage = gallery.querySelector("[data-gallery-image]");
  const image = galleryImage.querySelector("img");
  const thumbs = [...gallery.querySelectorAll(".product-gallery-thumbs button")];
  const photoCount = gallery.querySelector(".product-gallery-count");
  const purchase = page.querySelector(".product-purchase");
  const offers = purchase.querySelector(".product-offers");
  const price = purchase.querySelector(".product-price");
  const grades = page.querySelectorAll("[data-product-grade]");
  const quantityValue = purchase.querySelector(".product-quantity-value");
  const quantityDown = purchase.querySelector('[data-quantity-step="-1"]');
  const quantityUp = purchase.querySelector('[data-quantity-step="1"]');
  const tabs = [...page.querySelectorAll(".product-tabs [role=tab]")];
  const favorites = [...page.querySelectorAll("[data-favorite]")];
  const status = page.querySelector(".product-status");
  const currency = new Intl.NumberFormat("ru-RU");
  const quantityLimit = 99;
  let photoIndex = 0;
  let quantity = 1;
  let statusTimer;

  function showStatus(message) {
    clearTimeout(statusTimer);
    status.textContent = message;
    statusTimer = setTimeout(() => {
      status.textContent = "";
    }, 3500);
  }

  function selectPhoto(index) {
    photoIndex = (index + thumbs.length) % thumbs.length;
    const thumbnail = thumbs[photoIndex].querySelector("img");
    image.src = thumbnail.getAttribute("src");
    image.width = Number(thumbnail.getAttribute("width"));
    image.height = Number(thumbnail.getAttribute("height"));
    thumbs.forEach((button, position) => {
      button.setAttribute("aria-pressed", String(position === photoIndex));
    });
    photoCount.textContent = `${photoIndex + 1} / ${thumbs.length}`;
  }

  thumbs.forEach((button, index) => button.addEventListener("click", () => selectPhoto(index)));

  gallery.querySelectorAll("[data-gallery-step]").forEach((button) => {
    button.addEventListener("click", () => selectPhoto(photoIndex + Number(button.dataset.galleryStep)));
  });

  gallery.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    selectPhoto(photoIndex + (event.key === "ArrowLeft" ? -1 : 1));
    if (thumbs.includes(event.target)) thumbs[photoIndex].focus();
  });

  onHorizontalSwipe(galleryImage, (step) => selectPhoto(photoIndex + step));

  function syncOffer() {
    const offer = offers.querySelector("input:checked");
    price.textContent = `${currency.format(offer.dataset.price)} ₽`;
    grades.forEach((grade) => (grade.textContent = offer.dataset.grade));
  }

  function changeQuantity(step) {
    quantity = Math.max(1, Math.min(quantity + step, quantityLimit));
    quantityValue.value = quantity;
    quantityDown.disabled = quantity === 1;
    quantityUp.disabled = quantity === quantityLimit;
  }

  offers.addEventListener("change", syncOffer);
  syncOffer();
  quantityDown.addEventListener("click", () => changeQuantity(-1));
  quantityUp.addEventListener("click", () => changeQuantity(1));

  function selectTab(activeTab) {
    tabs.forEach((tab) => {
      const selected = tab === activeTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      const nextIndex = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (nextIndex === undefined) return;
      event.preventDefault();
      selectTab(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });

  function syncFavorites(state) {
    favorites.forEach((button) => {
      const selected = state.favorites.includes(button.dataset.favorite);
      button.setAttribute("aria-pressed", String(selected));
      button.querySelector("img").src = selected
        ? "assets/icons/heart-full.svg"
        : "assets/icons/heart-empty.svg";
    });
  }

  favorites.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.favorite;
      const state = storefrontState.toggleFavorite(id);
      syncFavorites(state);
      showStatus(state.favorites.includes(id) ? "Монета добавлена в избранное" : "Монета удалена из избранного");
    });
  });

  function addToCart(id, amount) {
    storefrontState.syncHeaderCart(storefrontState.addToCart(id, amount));
    showStatus(`Добавлено в корзину · ${amount} шт.`);
  }

  purchase.querySelector(".product-add").addEventListener("click", () => {
    addToCart(`georgiy-gold-${offers.querySelector("input:checked").value}`, quantity);
  });

  page.querySelectorAll("[data-cart]").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.cart, 1));
  });

  function renderState(state) {
    syncFavorites(state);
    storefrontState.syncHeaderCart(state);
  }

  renderState(storefrontState.read());
  storefrontState.onChange(renderState);
}

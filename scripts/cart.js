{
  const page = document.querySelector(".cart-page");
  const list = page.querySelector(".cart-list");
  const empty = page.querySelector("[data-cart-empty]");
  const filled = page.querySelector("[data-cart-filled]");
  const title = page.querySelector("[data-cart-title]");
  const emptyTitle = page.querySelector("[data-cart-empty-title]");
  const description = page.querySelector("[data-cart-description]");
  const selectedLabel = page.querySelector("[data-cart-selected]");
  const bulkRemove = page.querySelector(".cart-remove-selected");
  const status = page.querySelector("[data-cart-status]");
  const countLabel = page.querySelector("[data-cart-count]");
  const moneyFields = page.querySelectorAll("[data-cart-subtotal], [data-cart-total]");
  const headerCart = document.querySelector(".header-cart");
  const badge = headerCart.querySelector(".header-cart-count");
  const currency = new Intl.NumberFormat("ru-RU");
  const plurals = new Intl.PluralRules("ru-RU");
  const forms = { one: "товар", few: "товара", many: "товаров" };

  function countText(count) {
    return `${count} ${forms[plurals.select(count)]}`;
  }

  function selectedRows() {
    return [...list.querySelectorAll(".cart-select:checked")].map((input) => input.closest(".cart-item"));
  }

  function updateSummary() {
    const selected = selectedRows();
    const total = selected.reduce((sum, row) => sum + Number(row.dataset.price), 0);
    selectedLabel.textContent = `Выбрано ${selected.length} из ${list.children.length}`;
    countLabel.textContent = countText(selected.length);
    moneyFields.forEach((field) => (field.textContent = `${currency.format(total)} ₽`));
  }

  function updateAfterRemoval() {
    const count = list.children.length;
    const isEmpty = count === 0;
    empty.hidden = emptyTitle.hidden = !isEmpty;
    filled.hidden = title.hidden = description.hidden = isEmpty;
    description.textContent = `${countText(count)} · проверьте состав вашей следующей коллекции.`;
    badge.textContent = count;
    badge.toggleAttribute("data-has-items", !isEmpty);
    headerCart.setAttribute("aria-label", `Корзина, ${countText(count)}`);
    updateSummary();
  }

  function removeItems(items, index) {
    if (!items.length) return;
    items.forEach((item) => item.remove());
    updateAfterRemoval();
    const next = list.children[Math.min(index, list.children.length - 1)];
    (next?.querySelector(".cart-remove") ?? empty.querySelector("a")).focus();
    status.textContent = items.length === 1 ? "Товар удалён из корзины" : "Выбранные товары удалены из корзины";
  }

  list.addEventListener("change", (event) => {
    if (event.target.matches(".cart-select")) updateSummary();
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest(".cart-remove");
    if (!button) return;
    const row = button.closest(".cart-item");
    removeItems([row], [...list.children].indexOf(row));
  });

  bulkRemove.addEventListener("click", () => removeItems(selectedRows(), 0));

  if (new URLSearchParams(location.search).get("preview") === "empty") {
    list.replaceChildren();
    updateAfterRemoval();
  }
}

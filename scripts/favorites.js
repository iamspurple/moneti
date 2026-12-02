{
  const page = document.querySelector(".favorites-page");
  const empty = page.querySelector(".favorites-empty");
  const filled = page.querySelector(".favorites-filled");
  const list = page.querySelector(".favorites-list");
  const clear = page.querySelector(".favorites-clear");
  const title = page.querySelector("[data-favorites-title]");
  const emptyTitle = page.querySelector("[data-favorites-empty-title]");
  const description = page.querySelector("[data-favorites-description]");
  const status = page.querySelector(".favorites-status");
  const plurals = new Intl.PluralRules("ru-RU");
  const forms = { one: "монета, к которой", few: "монеты, к которым", many: "монет, к которым" };

  function updateAfterRemoval() {
    const count = list.children.length;
    const isEmpty = count === 0;
    empty.hidden = emptyTitle.hidden = !isEmpty;
    filled.hidden = title.hidden = description.hidden = isEmpty;
    description.textContent = `${count} ${forms[plurals.select(count)]} хочется вернуться.`;
  }

  clear.addEventListener("click", () => {
    list.replaceChildren();
    updateAfterRemoval();
    empty.querySelector("a").focus();
    status.textContent = "Избранное очищено";
  });

  list.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove-favorite]");
    if (!remove) return;
    const card = remove.closest(".catalog-item");
    const next = card.nextElementSibling ?? card.previousElementSibling;
    card.remove();
    updateAfterRemoval();
    (next?.querySelector("[data-remove-favorite]") ?? empty.querySelector("a")).focus();
    status.textContent = "Монета удалена из избранного";
  });

  if (new URLSearchParams(location.search).get("preview") === "empty") {
    list.replaceChildren();
    updateAfterRemoval();
  }
}

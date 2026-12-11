const catalogResults = document.querySelector(".catalog-results");

if (catalogResults) {
  const form = catalogResults.querySelector(".catalog-filters");
  const list = catalogResults.querySelector(".catalog-list");
  const cards = [...list.children];
  const sort = catalogResults.querySelector(".catalog-sort");
  const showMore = catalogResults.querySelector(".catalog-show-more");
  const moreItems = catalogResults.querySelector("#catalog-more-items");
  const more = form.querySelector(".catalog-filter-more");
  const extra = form.querySelector(".catalog-filter-extra");
  const filters = [...form.querySelectorAll(".catalog-filter")].map((button) => ({
    button,
    panel: document.getElementById(button.getAttribute("aria-controls")),
  }));
  const categoryInputs = [...form.querySelectorAll('[name="category"]')];
  const metalInputs = [...form.querySelectorAll('[name="metal"]')];
  const yearFrom = form.elements["year-from"];
  const yearTo = form.elements["year-to"];
  const yearFromField = form.elements["year-from-field"];
  const yearToField = form.elements["year-to-field"];
  const yearOutputs = [...form.querySelectorAll(".catalog-year-values output")];
  const params = new URL(location.href).searchParams;
  const initialCategories = params.getAll("category");
  const initialMetals = params.getAll("metal");
  let openFilter;

  categoryInputs.forEach((input) => {
    input.checked = initialCategories.includes(input.value);
  });
  metalInputs.forEach((input) => {
    input.checked = initialMetals.includes(input.value) || initialCategories.includes(input.value);
  });

  function updateFilterControls() {
    yearOutputs[0].value = yearFrom.value;
    yearOutputs[1].value = yearTo.value;

    filters.forEach(({ button, panel }) => {
      const active = [...panel.querySelectorAll("input")].some((input) => (
        input.type === "checkbox" ? input.checked : input.value !== ""
      ));
      button.classList.toggle("is-filtered", active);
    });
  }

  sort.addEventListener("change", () => {
    const compare = {
      "price-asc": (a, b) => a.dataset.price - b.dataset.price,
      "price-desc": (a, b) => b.dataset.price - a.dataset.price,
      newest: (a, b) => b.dataset.year - a.dataset.year,
    }[sort.value];
    const ordered = [...cards];
    if (compare) ordered.sort(compare);
    list.append(...ordered);
  });

  if (showMore && moreItems?.children.length) {
    const pageSize = 5;
    // The static catalog reuses its demo cards for the next page.
    const remainingCards = [...moreItems.children].map((card) => {
      const nextCard = card.cloneNode(true);
      nextCard.removeAttribute("id");
      nextCard.hidden = true;
      return nextCard;
    });

    moreItems.append(...remainingCards);
    showMore.hidden = false;

    showMore.addEventListener("click", () => {
      const nextCards = remainingCards.splice(0, pageSize);
      nextCards.forEach((card) => { card.hidden = false; });
      showMore.hidden = remainingCards.length === 0;
      nextCards[0]?.querySelector(".catalog-card-title a")?.focus();
    });
  }

  more.addEventListener("click", () => {
    extra.hidden = !extra.hidden;
    more.setAttribute("aria-expanded", String(!extra.hidden));
  });

  function closeFilter() {
    if (!openFilter) return;
    openFilter.panel.hidden = true;
    openFilter.button.setAttribute("aria-expanded", "false");
    openFilter = undefined;
  }

  filters.forEach((filter) => {
    filter.button.addEventListener("click", () => {
      const wasOpen = openFilter === filter;
      closeFilter();
      if (wasOpen) return;
      openFilter = filter;
      filter.panel.hidden = false;
      filter.button.setAttribute("aria-expanded", "true");
    });
  });

  document.addEventListener("click", (event) => {
    if (openFilter && !openFilter.button.contains(event.target) && !openFilter.panel.contains(event.target)) {
      closeFilter();
    }
  });

  form.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.target === yearFromField || event.target === yearToField)) {
      event.preventDefault();
      updateYearField(event.target);
      event.target.blur();
    }
    if (event.key !== "Escape" || !openFilter) return;
    openFilter.button.focus();
    closeFilter();
  });

  form.addEventListener("submit", (event) => event.preventDefault());

  form.addEventListener("input", (event) => {
    const input = event.target;
    if (input === yearFromField || input === yearToField) return;
    if (input === yearFrom || input === yearTo) {
      if (Number(yearFrom.value) > Number(yearTo.value)) {
        input.value = input === yearFrom ? yearTo.value : yearFrom.value;
      }
      yearFromField.value = yearFrom.value;
      yearToField.value = yearTo.value;
    }

    updateFilterControls();
  });

  function updateYearField(field) {
    const isFrom = field === yearFromField;
    const range = isFrom ? yearFrom : yearTo;
    const min = Number(isFrom ? yearFrom.min : yearFrom.value);
    const max = Number(isFrom ? yearTo.value : yearTo.max);
    const value = Number.isNaN(field.valueAsNumber) ? (isFrom ? min : max) : field.valueAsNumber;
    range.value = Math.min(max, Math.max(min, value));
    field.value = range.value;
    updateFilterControls();
  }

  yearFromField.addEventListener("change", () => updateYearField(yearFromField));
  yearToField.addEventListener("change", () => updateYearField(yearToField));

  form.addEventListener("reset", () => {
    setTimeout(updateFilterControls, 0);
  });

  updateFilterControls();
}

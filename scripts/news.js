const newsFilters = document.querySelectorAll("[data-news-filter]");
const newsSort = document.querySelector(".news-sort");
const newsGrid = document.querySelector(".news-grid");
const newsCards = Array.from(newsGrid.children);
const newsBreadcrumb = document.querySelector("[data-news-breadcrumb]");
const newsMore = document.querySelector(".news-more");
const newsEnd = document.querySelector(".news-end");
const newsPageSize = 6;

let newsCategory = "all";
let newsLimit = newsPageSize;

function renderNews() {
  const oldestFirst = newsSort.value === "oldest";
  const orderedCards = oldestFirst ? [...newsCards].reverse() : newsCards;
  let matchingCount = 0;

  for (const card of orderedCards) {
    const matches = newsCategory === "all" || card.dataset.newsCategory === newsCategory;
    if (matches) matchingCount++;
    card.hidden = !matches || matchingCount > newsLimit;
    newsGrid.append(card);
  }

  const allShown = matchingCount <= newsLimit;
  newsMore.hidden = allShown && (newsCategory !== "all" || newsLimit > newsPageSize);
  newsEnd.hidden = !allShown || newsLimit === newsPageSize;
}

for (const filter of newsFilters) {
  filter.addEventListener("click", () => {
    newsCategory = filter.dataset.newsFilter;
    newsLimit = newsPageSize;

    for (const button of newsFilters) {
      button.setAttribute("aria-pressed", String(button === filter));
    }

    newsBreadcrumb.textContent = newsCategory === "all"
      ? "Новости"
      : `Новости / ${filter.textContent}`;
    renderNews();
  });
}

newsSort.addEventListener("change", renderNews);

newsMore.addEventListener("click", () => {
  newsLimit += newsPageSize;
  renderNews();
  if (!newsEnd.hidden) newsEnd.focus();
});

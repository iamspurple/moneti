{
  const notice = document.createElement("aside");
  notice.className = "cookie-notice";
  notice.setAttribute("aria-labelledby", "cookie-notice-title");
  notice.innerHTML = `
    <div class="cookie-notice-copy">
      <p class="cookie-notice-title" id="cookie-notice-title">Наш сайт использует cookie</p>
      <p>Cookie помогают сайту запоминать ваши настройки и сохранять товары в корзине.</p>
    </div>
    <button class="cookie-notice-dismiss" type="button">Понятно</button>
  `;

  notice.querySelector(".cookie-notice-dismiss").addEventListener("click", () => {
    notice.remove();
  });
  document.body.append(notice);
}

const sellCoinForm = document.querySelector(".sell-coin-form");

if (sellCoinForm) {
  const banner = sellCoinForm.closest(".sell-coin");
  const disclosure = banner.querySelector(".sell-coin-disclosure");
  const summary = disclosure.querySelector("summary");
  const trigger = banner.querySelector(".sell-coin-mobile-trigger");
  const assessmentLinks = document.querySelectorAll('a[href="#sell-coin"]');
  const dialog = banner.querySelector(".sell-coin-dialog");
  const close = dialog.querySelector(".sell-coin-dialog-close");
  const mobile = window.matchMedia("(max-width: 1023px)");
  const input = sellCoinForm.elements.photos;
  const files = sellCoinForm.querySelector(".sell-coin-files");
  const count = files.querySelector(".sell-coin-file-count");
  const list = files.querySelector(".sell-coin-file-list");
  const clear = files.querySelector(".sell-coin-clear");
  const submit = sellCoinForm.querySelector(".sell-coin-submit");
  const status = sellCoinForm.querySelector(".sell-coin-status");
  const plural = new Intl.PluralRules("ru");
  const fileForms = { one: "файл", few: "файла", many: "файлов" };
  let previews = [];

  function syncLayout() {
    summary.inert = mobile.matches;
    if (mobile.matches) {
      disclosure.open = false;
      dialog.append(sellCoinForm);
      return;
    }

    const wasOpen = dialog.open;
    if (wasOpen) dialog.close();
    disclosure.append(sellCoinForm);
    if (wasOpen) {
      disclosure.open = true;
      summary.focus({ preventScroll: true });
    }
  }

  function showFiles() {
    previews.forEach((url) => URL.revokeObjectURL(url));
    previews = [];
    list.replaceChildren();
    const total = input.files.length;
    files.toggleAttribute("data-has-files", total > 0);
    clear.hidden = list.hidden = total === 0;
    count.textContent = `Прикреплено: ${total} ${fileForms[plural.select(total)]}`;

    for (const file of input.files) {
      const entry = document.createElement("li");
      if (["image/jpeg", "image/png"].includes(file.type)) {
        const image = document.createElement("img");
        image.alt = "";
        image.src = URL.createObjectURL(file);
        previews.push(image.src);
        entry.append(image);
      }
      const name = document.createElement("span");
      name.textContent = file.name;
      name.title = file.name;
      entry.append(name);
      list.append(entry);
    }
  }

  input.addEventListener("change", showFiles);
  clear.addEventListener("click", () => {
    input.value = "";
    showFiles();
    input.focus();
  });

  sellCoinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Отправка заявки пока недоступна.";
  });

  function openDialog(event) {
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
  }

  trigger.addEventListener("click", openDialog);
  assessmentLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      if (mobile.matches) {
        openDialog(event);
        return;
      }

      disclosure.open = true;
      sellCoinForm.focus({ preventScroll: true });
      sellCoinForm.scrollIntoView({ block: "start" });
    });
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });

  mobile.addEventListener("change", syncLayout);
  syncLayout();
  trigger.disabled = false;
  submit.disabled = false;
}

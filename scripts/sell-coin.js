const sellCoinDialog = document.querySelector("#sell-coin-dialog");

if (sellCoinDialog) {
  const sellCoinForm = sellCoinDialog.querySelector(".sell-coin-form");
  const triggers = document.querySelectorAll('button[aria-controls="sell-coin-dialog"]');
  const close = sellCoinDialog.querySelector(".sell-coin-dialog-close");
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
    sellCoinDialog.showModal();
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", openDialog);
    trigger.disabled = false;
  });
  close.addEventListener("click", () => sellCoinDialog.close());
  sellCoinDialog.addEventListener("click", (event) => {
    if (event.target !== sellCoinDialog) return;

    const { left, right, top, bottom } = sellCoinDialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      sellCoinDialog.close();
    }
  });

  submit.disabled = false;
}

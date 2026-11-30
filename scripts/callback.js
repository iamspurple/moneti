const callbackDialog = document.querySelector("#callback-dialog");
const callbackTrigger = document.querySelector(".footer-callback");

if (callbackDialog && callbackTrigger) {
  const callbackForm = callbackDialog.querySelector(".callback-form");
  const callbackStatus = callbackDialog.querySelector(".callback-status");

  callbackTrigger.addEventListener("click", () => callbackDialog.showModal());
  callbackDialog.querySelector(".callback-close").addEventListener("click", () => callbackDialog.close());

  callbackDialog.addEventListener("click", (event) => {
    if (event.target !== callbackDialog) return;

    const { left, right, top, bottom } = callbackDialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      callbackDialog.close();
    }
  });

  callbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    callbackStatus.textContent = "Отправка заявки пока недоступна.";
  });

  callbackDialog.addEventListener("close", () => {
    callbackStatus.textContent = "";
  });

  callbackForm.querySelector(".callback-submit").disabled = false;
  callbackTrigger.disabled = false;
}

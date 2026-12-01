const callbackDialog = document.querySelector("#callback-dialog");
const callbackTriggers = document.querySelectorAll('button[aria-controls="callback-dialog"]');

if (callbackDialog && callbackTriggers.length) {
  const callbackForm = callbackDialog.querySelector(".callback-form");
  const callbackStatus = callbackDialog.querySelector(".callback-status");

  callbackTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      trigger.focus({ preventScroll: true });
      callbackDialog.showModal();
    });
    trigger.disabled = false;
  });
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
}

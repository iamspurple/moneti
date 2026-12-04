const codeForm = document.querySelector(".login-code-form");
const codeInputs = [...codeForm.querySelectorAll(".login-code input")];
const confirmCode = codeForm.querySelector('button[type="submit"]');

function updateCodeConfirmation() {
  confirmCode.disabled = !codeInputs.every((input) => input.value.length > 0);
}

for (const [index, input] of codeInputs.entries()) {
  input.addEventListener("input", (event) => {
    if (event.isComposing) return;

    updateCodeConfirmation();
    const next = codeInputs[index + 1];
    if (input.value && next) {
      next.focus();
      next.select();
    }
  });
}

codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.assign(codeForm.action);
});

window.addEventListener("pageshow", updateCodeConfirmation);
updateCodeConfirmation();

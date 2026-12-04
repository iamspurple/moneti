const personalForm = document.querySelector(".account-personal-form");
const personalStatus = personalForm.querySelector(".account-personal-status");
const editContacts = personalForm.querySelectorAll("[data-profile-edit]");

for (const button of editContacts) {
  const field = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    field.readOnly = false;
    field.focus();
  });
  button.disabled = false;
}

personalForm.addEventListener("submit", (event) => {
  event.preventDefault();

  for (const button of editContacts) {
    document.getElementById(button.getAttribute("aria-controls")).readOnly = true;
  }

  personalStatus.textContent = "Изменения применены до перезагрузки страницы.";
});

personalForm.addEventListener("input", () => {
  personalStatus.textContent = "";
});

personalForm.querySelector('button[type="submit"]').disabled = false;

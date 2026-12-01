const deliveryCityForm = document.querySelector(".delivery-city");

if (deliveryCityForm) {
  const city = deliveryCityForm.elements.city;
  const action = deliveryCityForm.querySelector("button");
  let savedCity = city.value;

  function stopEditing() {
    city.value = savedCity;
    city.readOnly = true;
    action.textContent = "Изменить";
    action.focus();
  }

  deliveryCityForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (city.readOnly) {
      city.readOnly = false;
      action.textContent = "Сохранить";
      city.focus();
      city.select();
      return;
    }

    city.value = city.value.trim();
    if (!city.reportValidity()) return;

    savedCity = city.value;
    stopEditing();
  });

  deliveryCityForm.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || city.readOnly) return;
    event.preventDefault();
    stopEditing();
  });

  action.disabled = false;
}

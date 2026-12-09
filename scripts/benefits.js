document.querySelectorAll(".benefits-inner").forEach((block) => {
  const toggle = block.querySelector(".benefits-toggle");
  const descriptions = block.querySelectorAll(".benefits-description");

  function setExpanded(expanded) {
    const state = String(expanded);
    block.dataset.expanded = state;
    toggle.setAttribute("aria-expanded", state);
    toggle.setAttribute("aria-label", expanded ? "Свернуть преимущества" : "Развернуть преимущества");
    descriptions.forEach((description) => description.setAttribute("aria-hidden", String(!expanded)));
  }

  setExpanded(false);
  toggle.hidden = false;
  toggle.addEventListener("click", () => setExpanded(toggle.getAttribute("aria-expanded") === "false"));
});

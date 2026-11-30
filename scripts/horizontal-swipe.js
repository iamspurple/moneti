function onHorizontalSwipe(element, onSwipe) {
  let start;
  let suppressClick = false;

  element.addEventListener("pointerdown", (event) => {
    suppressClick = false;
    if (event.pointerType !== "touch" || !event.isPrimary) return;

    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });

  element.addEventListener("pointercancel", (event) => {
    if (start?.id === event.pointerId) start = undefined;
  });

  element.addEventListener("pointerup", (event) => {
    if (start?.id !== event.pointerId) return;

    const distanceX = event.clientX - start.x;
    const distanceY = event.clientY - start.y;
    start = undefined;

    if (Math.abs(distanceX) >= 45 && Math.abs(distanceX) > Math.abs(distanceY)) {
      suppressClick = true;
      onSwipe(distanceX < 0 ? 1 : -1);
    }
  });

  element.addEventListener("click", (event) => {
    if (suppressClick && event.detail > 0) {
      event.preventDefault();
      suppressClick = false;
    }
  }, true);
}

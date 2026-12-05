// Arraste as galerias com o dedo no celular ou com o mouse no computador.
document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  gallery.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") return;
    isDown = true;
    startX = event.clientX;
    scrollStart = gallery.scrollLeft;
    gallery.setPointerCapture(event.pointerId);
  });

  gallery.addEventListener("pointermove", (event) => {
    if (!isDown) return;
    gallery.scrollLeft = scrollStart - (event.clientX - startX);
  });

  const stopDragging = () => { isDown = false; };
  gallery.addEventListener("pointerup", stopDragging);
  gallery.addEventListener("pointercancel", stopDragging);
  gallery.addEventListener("lostpointercapture", stopDragging);
});

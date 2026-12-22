"use strict";
function setView(mode) {
  if (!["auto", "desktop", "mobile"].includes(mode)) return;
  document.documentElement.dataset.view = mode;
  document.querySelector(".hero").style.maxWidth = mode === "mobile" ? "540px" : "1920px";
  document.querySelectorAll(".tools [data-view]").forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.view === mode));
  });
}

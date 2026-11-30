/* ==========================================================================
   1. MOBILE NAVIGATION MENU
   ========================================================================== */

   const menuButton = document.querySelector(".menu-toggle");
const menuIcon = menuButton.querySelector("span");

// Keep links visible without JavaScript; enable the closed menu once it runs.
menuButton.setAttribute("aria-expanded", "false");
document.body.classList.add("js-enabled");

menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuIcon.textContent = isOpen ? "☰" : "×";
});
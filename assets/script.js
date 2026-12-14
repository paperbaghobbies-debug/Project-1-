/* ==========================================================================
   1. MOBILE NAVIGATION MENU
   ========================================================================== */

   const menuButton = document.querySelector(".menu-toggle");
const menuIcon = menuButton.querySelector("span");
const sharedHeader = document.querySelector(".shared-header");

function updateHeaderScrollOffset() {
    const isSticky = getComputedStyle(sharedHeader).position === "sticky";
    const offset = isSticky ? sharedHeader.getBoundingClientRect().height + 8 : 0;
    document.documentElement.style.setProperty("--header-scroll-offset", `${offset}px`);
}

// Keep links visible without JavaScript; enable the closed menu once it runs.
menuButton.setAttribute("aria-expanded", "false");
document.body.classList.add("js-enabled");

menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuIcon.textContent = isOpen ? "☰" : "×";
    sharedHeader.classList.toggle("menu-open", !isOpen);
    updateHeaderScrollOffset();
});

updateHeaderScrollOffset();
window.addEventListener("resize", updateHeaderScrollOffset);
if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderScrollOffset).observe(sharedHeader);
}
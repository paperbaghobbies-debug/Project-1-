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

/* Home hero slideshow */
const hero = document.querySelector(".hero");

if (hero) {
    const slides = hero.querySelectorAll(".hero-slide");
    const controls = hero.querySelector(".hero-controls");
    const previous = hero.querySelector(".hero-previous");
    const pause = hero.querySelector(".hero-pause");
    const next = hero.querySelector(".hero-next");
    const status = hero.querySelector(".hero-status");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let current = 0;
    let timer = null;

    function showSlide(index, announce = false) {
        slides[current].hidden = true;
        current = (index + slides.length) % slides.length;
        slides[current].hidden = false;

        if (announce) {
            status.textContent =
                `Slide ${current + 1} of ${slides.length}: ${slides[current].alt}`;
        }
    }

    function startRotation() {
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 8000);
        pause.textContent = "⏸";
        pause.setAttribute("aria-label", "Pause slideshow");
    }

    function stopRotation() {
        clearInterval(timer);
        timer = null;
        pause.textContent = "▶";
        pause.setAttribute("aria-label", "Play slideshow");
    }

    hero.addEventListener("focusin", (event) => {
        if (!hero.contains(event.relatedTarget) &&
            event.target.matches(":focus-visible") && timer !== null) {
            stopRotation();
        }
    });

    previous.addEventListener("click", () => {
        showSlide(current - 1, true);
        if (timer !== null) startRotation();
    });

    next.addEventListener("click", () => {
        showSlide(current + 1, true);
        if (timer !== null) startRotation();
    });

    pause.addEventListener("click", () => {
        if (timer === null) {
            startRotation();
        } else {
            stopRotation();
        }
    });

    reducedMotion.addEventListener("change", (event) => {
        if (event.matches) stopRotation();
    });

    controls.hidden = false;

    if (reducedMotion.matches) {
        stopRotation();
    } else {
        startRotation();
    }
}
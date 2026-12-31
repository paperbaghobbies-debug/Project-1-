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

/* Home review carousel */
const reviewCarousel = document.querySelector(".reviews-section");

if (reviewCarousel) {
    const slides = reviewCarousel.querySelectorAll(".review-slide");
    const controls = reviewCarousel.querySelector(".review-controls");
    const pause = reviewCarousel.querySelector(".review-pause");
    const dots = reviewCarousel.querySelectorAll(".review-dot");
    const status = reviewCarousel.querySelector(".review-status");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let current = 0;
    let timer = null;

    function showReview(index, direction = 1, animate = true, announce = false) {
        const outgoing = slides[current];
        current = (index + slides.length) % slides.length;
        const incoming = slides[current];

        slides.forEach((slide, slideIndex) => {
            slide.setAttribute("aria-hidden", String(slideIndex !== current));
            slide.inert = slideIndex !== current;
            slide.classList.remove("is-active", "is-before", "is-after");
        });

        if (animate) {
            outgoing.classList.add(direction > 0 ? "is-before" : "is-after");
            incoming.classList.add(direction > 0 ? "is-after" : "is-before");
            incoming.getBoundingClientRect();
        }

        incoming.classList.remove("is-before", "is-after");
        incoming.classList.add("is-active");
        dots.forEach((dot, dotIndex) => {
            if (dotIndex === current) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (announce) {
            const quote = slides[current].querySelector("blockquote").textContent.trim();
            const client = slides[current].querySelector("figcaption").textContent.trim();
            status.textContent =
                `Review ${current + 1} of ${slides.length}. ` +
                `${quote} ${client}`;
        }
    }

    function startRotation() {
        clearInterval(timer);
        timer = setInterval(() => showReview(current + 1), 10000);
        pause.textContent = "⏸";
        pause.setAttribute("aria-label", "Pause review carousel");
    }

    function stopRotation() {
        clearInterval(timer);
        timer = null;
        pause.textContent = "▶";
        pause.setAttribute("aria-label", "Play review carousel");
    }

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const selected = Number(dot.dataset.review);
            const direction = selected > current ? 1 : -1;
            showReview(selected, direction, true, true);
            if (timer !== null) startRotation();
        });
    });

    pause.addEventListener("click", () => {
        if (timer === null) {
            startRotation();
        } else {
            stopRotation();
        }
    });

    reviewCarousel.addEventListener("focusin", (event) => {
        if (!reviewCarousel.contains(event.relatedTarget) &&
            event.target.matches(":focus-visible") &&
            timer !== null) {
            stopRotation();
        }
    });

    controls.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            const direction = event.key === "ArrowRight" ? 1 : -1;
            showReview(current + direction, direction, true, true);
            dots[current].focus();
            if (timer !== null) startRotation();
        }
    });

    reducedMotion.addEventListener("change", (event) => {
        if (event.matches) stopRotation();
    });

    document.body.classList.add("reviews-js");
    showReview(0, 1, false);
    controls.hidden = false;

    if (reducedMotion.matches) {
        stopRotation();
    } else {
        startRotation();
    }
}
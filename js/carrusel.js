(() => {
    const carousel = document.querySelector("#inicio.carrusel-inicio");
    if (!carousel) return;

    const slides = [...carousel.querySelectorAll(".diapositiva")];
    const indicators = [...carousel.querySelectorAll(".indicador")];
    const previousButton = carousel.querySelector(".carrusel-anterior");
    const nextButton = carousel.querySelector(".carrusel-siguiente");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const interval = 3000;

    let currentIndex = 0;
    let timer = null;
    let pointerInside = false;
    let focusInside = false;

    const stopTimer = () => {
        window.clearInterval(timer);
        timer = null;
    };

    const shouldPause = () =>
        pointerInside || focusInside || reducedMotion.matches || document.hidden;

    const startTimer = () => {
        stopTimer();
        if (slides.length < 2 || shouldPause()) return;
        timer = window.setInterval(() => showSlide(currentIndex + 1), interval);
    };

    const showSlide = (requestedIndex) => {
        currentIndex = (requestedIndex + slides.length) % slides.length;

        slides.forEach((slide, index) => {
            const active = index === currentIndex;
            slide.classList.toggle("activa", active);
            slide.setAttribute("aria-hidden", String(!active));
            slide.inert = !active;
        });

        indicators.forEach((indicator, index) => {
            const active = index === currentIndex;
            indicator.classList.toggle("activo", active);
            if (active) indicator.setAttribute("aria-current", "true");
            else indicator.removeAttribute("aria-current");
        });
    };

    indicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => {
            showSlide(index);
            startTimer();
        });
    });

    previousButton.addEventListener("click", () => {
        showSlide(currentIndex - 1);
        startTimer();
    });

    nextButton.addEventListener("click", () => {
        showSlide(currentIndex + 1);
        startTimer();
    });

    carousel.addEventListener("pointerenter", () => {
        pointerInside = true;
        stopTimer();
    });

    carousel.addEventListener("pointerleave", () => {
        pointerInside = false;
        startTimer();
    });

    carousel.addEventListener("focusin", () => {
        focusInside = true;
        stopTimer();
    });

    carousel.addEventListener("focusout", (event) => {
        if (!carousel.contains(event.relatedTarget)) {
            focusInside = false;
            startTimer();
        }
    });

    document.addEventListener("visibilitychange", startTimer);
    reducedMotion.addEventListener?.("change", startTimer);

    showSlide(0);
    startTimer();
})();

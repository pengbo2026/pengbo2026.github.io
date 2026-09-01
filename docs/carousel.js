(() => {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector(".carousel-track");
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const dots = [...carousel.querySelectorAll("[data-carousel-dot]")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timer;

  console.assert(slides.length === dots.length, "Carousel slides and controls must match.");

  const show = (index) => {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, position) => {
      const active = position === current;
      slide.tabIndex = active ? 0 : -1;
      slide.setAttribute("aria-hidden", String(!active));
      dots[position].setAttribute("aria-current", String(active));
    });
  };

  const stop = () => window.clearInterval(timer);
  const start = () => {
    stop();
    if (!reducedMotion) timer = window.setInterval(() => show(current + 1), 5000);
  };

  carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => {
    show(current - 1);
    start();
  });
  carousel.querySelector("[data-carousel-next]").addEventListener("click", () => {
    show(current + 1);
    start();
  });
  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    show(index);
    start();
  }));

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());

  show(0);
  start();
})();

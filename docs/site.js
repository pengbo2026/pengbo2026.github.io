(() => {
  const nav = document.querySelector(".site-nav");
  const list = nav?.querySelector("ul");
  const links = [...(nav?.querySelectorAll("a") ?? [])];
  const active = nav?.querySelector('[aria-current="page"]');
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!nav || !list || !active) return;

  const indicator = document.createElement("span");
  indicator.className = "nav-indicator";
  indicator.setAttribute("aria-hidden", "true");
  list.append(indicator);
  nav.classList.add("has-indicator");

  const moveIndicator = (link, instant = false) => {
    if (instant) indicator.style.transition = "none";
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.parentElement.offsetLeft}px)`;
    if (instant) requestAnimationFrame(() => indicator.style.removeProperty("transition"));
  };

  links.forEach((link, index) => {
    link.addEventListener("mouseenter", () => moveIndicator(link));
    link.addEventListener("focus", () => moveIndicator(link));
    link.addEventListener("click", (event) => {
      const target = new URL(link.href, location.href);
      if (target.protocol !== "file:" && target.origin !== location.origin) return;
      if (target.pathname === location.pathname) return;
      event.preventDefault();
      moveIndicator(link);
      if (reducedMotion) {
        location.href = target.href;
        return;
      }
      const currentIndex = links.indexOf(active);
      document.body.style.setProperty("--page-exit-x", index > currentIndex ? "-12px" : "12px");
      document.body.classList.add("page-leaving");
      window.setTimeout(() => location.href = target.href, 220);
    });
  });

  nav.addEventListener("mouseleave", () => moveIndicator(active));
  nav.addEventListener("focusout", (event) => {
    if (!nav.contains(event.relatedTarget)) moveIndicator(active);
  });
  window.addEventListener("resize", () => moveIndicator(active, true));
  window.addEventListener("pageshow", () => document.body.classList.remove("page-leaving"));

  moveIndicator(active, true);
})();

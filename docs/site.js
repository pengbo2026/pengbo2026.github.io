(() => {
  document.body.classList.add('js-ready');
  const nav = document.querySelector('.site-nav');
  const list = nav?.querySelector('ul');
  const links = [...(nav?.querySelectorAll('a') ?? [])];
  const active = nav?.querySelector('[aria-current="page"]');
  const toggle = document.querySelector('.nav-toggle');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  if (nav && list && active) {
    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    list.append(indicator);
    const moveIndicator = (link, instant = false) => {
      if (instant) indicator.style.transition = 'none';
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.transform = `translateX(${link.parentElement.offsetLeft}px)`;
      if (instant) requestAnimationFrame(() => indicator.style.removeProperty('transition'));
    };
    links.forEach(link => {
      link.addEventListener('mouseenter', () => moveIndicator(link));
      link.addEventListener('focus', () => moveIndicator(link));
    });
    nav.addEventListener('mouseleave', () => moveIndicator(active));
    nav.addEventListener('focusout', event => {
      if (!nav.contains(event.relatedTarget)) moveIndicator(active);
    });
    window.addEventListener('resize', () => moveIndicator(active, true));
    moveIndicator(active, true);
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  }
})();

// Highlights the current section in the case-study table of contents.
(() => {
  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove('active'));
      byId.get(e.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();

// Scroll reveal: cards and section titles fade up as they enter the screen.
(() => {
  const root = document.documentElement;
  const items = document.querySelectorAll(
    '.section-head, .stat, .case, .bug, .project, .principle, .kpi, .layer, .callout, .prose h2'
  );
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('js-reveal');
  items.forEach((el) => {
    // small stagger between siblings of the same group (max 4 steps)
    const i = [...el.parentElement.children].indexOf(el) % 4;
    el.style.setProperty('--d', `${i * 90}ms`);
    el.classList.add('reveal');
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.addEventListener('transitionend', () => e.target.style.setProperty('--d', '0ms'), { once: true });
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach((el) => io.observe(el));
})();

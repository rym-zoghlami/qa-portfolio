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

// v3 "test report" theme -------------------------------------------------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero terminal: types the command, then each suite goes RUNS -> PASS.
(() => {
  const term = document.querySelector('.term');
  if (!term || reduceMotion) return;
  const cmd = term.querySelector('.t-cmd');
  const lines = [...term.querySelectorAll('.t-line')];
  const full = cmd.textContent;
  cmd.textContent = '';
  term.classList.add('typing');
  lines.forEach((l) => l.classList.add('wait'));
  let i = 0;
  const type = () => {
    if (i <= full.length) { cmd.textContent = full.slice(0, i++); setTimeout(type, 22 + Math.random() * 38); return; }
    term.classList.remove('typing');
    lines.forEach((l, k) => setTimeout(() => {
      const badge = l.querySelector('.t-badge');
      if (badge) { badge.textContent = 'RUNS'; badge.classList.add('runs'); }
      l.classList.remove('wait');
      if (badge) setTimeout(() => { badge.textContent = 'PASS'; badge.classList.remove('runs'); }, 380);
    }, 250 + k * 230));
  };
  setTimeout(type, 700);
})();

// Section titles get a suite label: "PASS 03 · case-studies.spec".
(() => {
  const heads = [...document.querySelectorAll('main section:not(.band) h2[id]')];
  const tags = heads.map((h, n) => {
    const slug = h.textContent.trim().toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const tag = document.createElement('span');
    tag.className = 'suite-tag';
    tag.setAttribute('aria-hidden', 'true');
    const fail = h.id === 'bugs-h'; // the bug section is where the tests found failures
    if (fail) tag.classList.add('fail');
    tag.innerHTML = `<b>${fail ? 'FAIL' : 'PASS'}</b><span class="t">${String(n + 1).padStart(2, '0')} · <i>${slug}</i>.spec${fail ? ' · 3 bugs found' : ''}</span>`;
    h.before(tag);
    return tag;
  });
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const b = e.target.querySelector('b');
    e.target.classList.add('runs'); b.textContent = 'RUNS';
    setTimeout(() => { e.target.classList.remove('runs'); b.textContent = e.target.classList.contains('fail') ? 'FAIL' : 'PASS'; }, 650);
    io.unobserve(e.target);
  }), { threshold: 1 });
  tags.forEach((t) => io.observe(t));
})();

// Project pills count up from 0 ("● 33 / 33 passing") when the card appears.
(() => {
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const pills = [...document.querySelectorAll('.project .pill.ok')];
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, text = el.textContent, m = text.match(/(\d+) \/ (\d+)/);
    if (!m) return;
    const total = +m[2], start = performance.now(), dur = 900;
    const step = (t) => {
      const v = Math.round(total * Math.min(1, (t - start) / dur));
      el.textContent = text.replace(m[0], `${v} / ${total}`);
      if (v < total) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  pills.forEach((p) => io.observe(p));
})();

// "Coverage" bar under the top bar = how far down the page you are.
(() => {
  const bar = document.querySelector('.coverage');
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', `${max > 0 ? (scrollY / max) * 100 : 0}%`);
  };
  addEventListener('scroll', update, { passive: true });
  update();
})();

// Footer: run time, like a test runner's summary.
(() => {
  const t = document.querySelector('.run-time');
  if (t) addEventListener('load', () => { t.textContent = ` in ${(performance.now() / 1000).toFixed(2)} s`; });
})();

// Illustrations: stop SVG (SMIL) motion when the user asked for less motion.
if (reduceMotion) document.querySelectorAll('.illu svg').forEach((s) => s.pauseAnimations && s.pauseAnimations());

// How I work: the green dot runs around the loop and lights the matching step card.
(() => {
  const svg = document.querySelector('.principles-cycle svg');
  if (!svg) return;
  const track = svg.querySelector('.track'), dot = svg.querySelector('.runner');
  const nodes = [...svg.querySelectorAll('.node')];
  const steps = [...document.querySelectorAll('.step')];
  const light = (n) => {
    nodes.forEach((g) => g.classList.toggle('on', g.dataset.step === n));
    steps.forEach((c) => c.classList.toggle('on', c.dataset.step === n));
  };
  // hover / focus on a card lights its node, even with reduced motion
  let hover = null;
  steps.forEach((c) => {
    c.addEventListener('mouseenter', () => { hover = c.dataset.step; light(hover); });
    c.addEventListener('mouseleave', () => { hover = null; light(null); });
  });
  if (reduceMotion) { dot.style.display = 'none'; return; }
  const L = track.getTotalLength(), period = 12000;
  const pos = nodes.map((g) => { const m = g.transform.baseVal.consolidate().matrix; return { x: m.e, y: m.f, n: g.dataset.step }; });
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(svg);
  const tick = (t) => {
    if (visible) {
      const p = track.getPointAtLength(((t % period) / period) * L);
      dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
      if (!hover) {
        const near = pos.find((q) => Math.abs(q.x - p.x) < 80 && Math.abs(q.y - p.y) < 6);
        light(near ? near.n : null);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

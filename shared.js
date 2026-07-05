/* ===================== SHARED JS ===================== */

// ---- Lamp Navbar ----
function initLampNav() {
  const nav = document.querySelector('.lamp-nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[data-nav]')];
  const pill = nav.querySelector('.lamp-pill');
  const glow = nav.querySelector('.lamp-glow');

  function moveTo(el) {
    const navRect = nav.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const left = rect.left - navRect.left;
    pill.style.left = left + 'px';
    pill.style.width = rect.width + 'px';
    glow.style.left = left + 'px';
    glow.style.width = rect.width + 'px';
    links.forEach(l => l.classList.remove('active'));
    el.classList.add('active');
  }

  // set initial
  const current = links.find(l => l.href === location.href) || links[0];
  setTimeout(() => moveTo(current), 50);

  links.forEach(l => {
    l.addEventListener('click', () => setTimeout(() => moveTo(l), 10));
    l.addEventListener('mouseenter', () => moveTo(l));
  });
  nav.addEventListener('mouseleave', () => {
    const active = links.find(l => l.classList.contains('active')) || current;
    moveTo(active);
  });

  // past-hero detection
  const hero = document.querySelector('.hero-video-wrap');
  if (hero) {
    const obs = new IntersectionObserver(([e]) => {
      document.body.classList.toggle('past-hero', !e.isIntersecting);
    }, { threshold: 0.1 });
    obs.observe(hero);
  } else {
    document.body.classList.add('past-hero');
  }
}

// ---- Scroll reveal ----
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ---- Toast ----
let _toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ---- Newsletter form ----
function initForms() {
  const nf = document.getElementById('newsletterForm');
  if (nf) nf.addEventListener('submit', e => {
    e.preventDefault(); nf.reset();
    showToast("Thanks! We'll be in touch.");
  });
}

// ---- Footer year ----
function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  initLampNav();
  initReveal();
  initForms();
  initYear();
  // re-run reveal for dynamically added items
  setTimeout(initReveal, 100);
});

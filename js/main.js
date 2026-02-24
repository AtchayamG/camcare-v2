/* camcare® — main.js */

// ── Navbar: scroll effect + mobile drawer ──────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileDrawer = document.getElementById('mobileDrawer');

// Scroll: add .scrolled class
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });
// Always start scrolled on inner pages
if (document.body.dataset.page === 'inner') {
  navbar.classList.add('scrolled');
}

// Hamburger toggle
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileDrawer.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close drawer on link click
mobileDrawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
    hamburger.classList.remove('open');
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── Scroll Reveal ──────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('vis'), i * 60);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Auto-tag grid children for reveal
document.querySelectorAll(
  '.svc-grid > *, .testi-grid > *, .feat-grid > *, .sol-grid > *, .prod-grid > *, .cam-show-grid > *, .sol-detail-grid > *, .team-grid > *, .values-grid > *, .certs-grid > *, .stat-cards > *, .price-cards > *, .svc-rows > *'
).forEach(el => {
  el.classList.add('reveal');
  revealObs.observe(el);
});
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── Contact form ───────────────────────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Sent! We\'ll be in touch.';
    btn.style.cssText = 'background:#00e5a0;color:#07101e;pointer-events:none';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.cssText = '';
      form.reset();
    }, 4000);
  });
}

// ── Real-time clock on dashboard ──────────────────────────────
const tsEl = document.getElementById('dashTs');
if (tsEl) {
  function updateTs() {
    const now = new Date();
    tsEl.textContent = now.toLocaleTimeString('en-GB') + '  ' + now.toLocaleDateString('en-GB');
  }
  updateTs();
  setInterval(updateTs, 1000);
}

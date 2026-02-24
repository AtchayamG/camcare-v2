/* camcare® — components.js  (injected before main.js) */
(function () {
  const isInner = document.body.dataset.page === 'inner';
  const base = isInner ? '../' : '';
  const pages = [
    { href: base + 'index.html',           label: 'Home',      icon: 'fa-house' },
    { href: base + 'pages/services.html',  label: 'Services',  icon: 'fa-camera' },
    { href: base + 'pages/solutions.html', label: 'Solutions', icon: 'fa-layer-group' },
    { href: base + 'pages/about.html',     label: 'About',     icon: 'fa-circle-info' },
    { href: base + 'pages/contact.html',   label: 'Contact',   icon: 'fa-envelope' },
  ];

  const cur = window.location.pathname.split('/').pop() || 'index.html';

  function makeLinks(items, cls) {
    return items.map(p => {
      const active = cur === p.href.split('/').pop() ? 'active' : '';
      return `<a href="${p.href}" class="${active} ${cls||''}">${cls ? `<i class="fas ${p.icon}"></i>` : ''}${p.label}</a>`;
    }).join('');
  }

  // ── Navbar ──────────────────────────────────────────────────
  const nav = document.createElement('header');
  nav.className = 'navbar';
  nav.id = 'navbar';
  nav.innerHTML = `
    <div class="container nav-wrap">
      <a href="${base}index.html" class="nav-logo" aria-label="camcare home">
        <img src="${base}images/camecare.png" alt="camcare logo">
      </a>
      <nav class="nav-links" aria-label="main navigation">
        ${makeLinks(pages)}
      </nav>
      <div class="nav-actions">
        <a href="tel:+18001234567" class="nav-phone"><i class="fas fa-phone"></i> +1 800 123 4567</a>
        <a href="${base}pages/contact.html" class="btn btn-primary">Get a Quote</a>
      </div>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;
  document.body.prepend(nav);

  // ── Mobile Drawer ────────────────────────────────────────────
  const drawer = document.createElement('div');
  drawer.id = 'mobileDrawer';
  drawer.className = 'mobile-drawer';
  drawer.setAttribute('aria-hidden', 'true');
  drawer.innerHTML = `
    <nav class="drawer-links">
      ${makeLinks(pages, 'drawer-link')}
    </nav>
    <div class="drawer-divider"></div>
    <div class="drawer-contact">
      <a href="tel:+18001234567"><i class="fas fa-phone"></i> +1 800 123 4567</a>
      <a href="mailto:info@camcare.com"><i class="fas fa-envelope"></i> info@camcare.com</a>
    </div>
    <div class="drawer-cta">
      <a href="${base}pages/contact.html" class="btn btn-primary btn-full">Get Free Quote <i class="fas fa-arrow-right"></i></a>
      <a href="${base}pages/contact.html" class="btn btn-ghost btn-full">Book Site Assessment</a>
    </div>
  `;
  document.body.insertBefore(drawer, nav.nextSibling);

  // ── Footer ───────────────────────────────────────────────────
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-brand">
        <a href="${base}index.html" class="nav-logo">
          <img src="${base}images/camecare.png" alt="camcare">
        </a>
        <p>Professional CCTV installation, network security &amp; 24/7 monitoring trusted by thousands of businesses nationwide.</p>
        <div class="footer-social">
          <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="#" aria-label="Twitter"><i class="fab fa-x-twitter"></i></a>
          <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
      <div class="footer-cols">
        <div class="footer-col">
          <h5>Services</h5>
          <a href="${base}pages/services.html">CCTV Installation</a>
          <a href="${base}pages/services.html">Network Security</a>
          <a href="${base}pages/services.html">Remote Monitoring</a>
          <a href="${base}pages/services.html">AI Analytics</a>
          <a href="${base}pages/services.html">Cloud Storage</a>
        </div>
        <div class="footer-col">
          <h5>Solutions</h5>
          <a href="${base}pages/solutions.html">Retail</a>
          <a href="${base}pages/solutions.html">Commercial</a>
          <a href="${base}pages/solutions.html">Healthcare</a>
          <a href="${base}pages/solutions.html">Education</a>
          <a href="${base}pages/solutions.html">Construction</a>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <a href="${base}pages/about.html">About Us</a>
          <a href="${base}pages/about.html#team">Our Team</a>
          <a href="${base}pages/contact.html">Contact</a>
          <a href="#">Careers</a>
          <a href="#">Privacy Policy</a>
        </div>
        <div class="footer-col">
          <h5>Contact Us</h5>
          <p><i class="fas fa-phone"></i> +1 800 123 4567</p>
          <p><i class="fas fa-envelope"></i> info@camcare.com</p>
          <p><i class="fas fa-location-dot"></i> 123 Security Blvd, Dallas TX 75201</p>
          <p><i class="fas fa-clock"></i> 24/7 Emergency Support</p>
        </div>
      </div>
    </div>
    <div class="footer-bot">
      <div class="container">
        <p>© ${new Date().getFullYear()} camcare®. All rights reserved.</p>
        <div class="footer-bot-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
})();

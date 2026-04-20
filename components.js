// ============================================================
// EagleSight — Shared Components (Navbar + Footer)
// Injected into every page via: renderNavbar() + renderFooter()
// ============================================================

const LOGO_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="44" height="31" viewBox="0 0 1739 1225" style="shape-rendering:geometricPrecision">
  <defs><style>.l1{fill:#00ACC3}.l2{fill:#04315F}.l3{fill:#B89E6B}.l4{fill:#1A1A1A}.l5{fill:white}</style></defs>
  <circle class="l1" cx="874" cy="604" r="225"/>
  <path class="l2" d="M1403 561c14,7 23,20 35,31 -12,25 -102,103 -126,120 -45,33 -93,65 -151,93 -100,48 -263,98 -392,95 -133,-4 -224,-6 -349,-60 -13,-6 -28,-14 -40,-18 36,27 89,55 138,77 283,123 601,55 853,-100 44,-27 86,-59 126,-89 20,-16 39,-34 58,-51 14,-11 47,-41 55,-53 -19,-24 -20,-19 -33,-34 -54,-65 -196,-160 -271,-201 -284,-155 -576,-138 -854,19 -31,17 -54,32 -84,50 -56,36 -106,73 -161,110l-78 58c17,18 109,81 130,94 132,87 357,182 521,144 -12,-6 -58,-9 -76,-13 -73,-16 -139,-42 -205,-72 -128,-59 -202,-138 -221,-149 20,-37 189,-137 236,-161 261,-131 530,-133 776,26 23,15 101,65 113,84z"/>
  <path class="l3" d="M769 900c129,3 292,-47 392,-95 58,-28 106,-60 151,-93 24,-17 114,-95 126,-120 -12,-11 -21,-24 -35,-31 -69,92 -149,157 -263,223 -187,110 -353,106 -371,116z"/>
  <path class="l4" d="M913 401c43,0 82,15 114,39 -8,-4 -18,-6 -28,-6 -35,0 -64,29 -64,65 0,36 29,65 64,65 36,0 65,-29 65,-65 0,-10 -2,-19 -6,-28 25,32 40,72 40,115 0,102 -83,185 -185,185 -102,0 -185,-83 -185,-185 0,-102 83,-185 185,-185z"/>
  <circle class="l5" cx="999" cy="499" r="65"/>
</svg>`;

const NAV_LINKS = [
  { label: 'Home',     href: 'index.html' },
  { label: 'About',    href: 'about.html' },
  { label: 'Services', href: 'services.html' },
  { label: 'Contact',  href: 'contact.html' },
];

const SOCIALS = [
  { label: 'Facebook',  href: 'https://www.facebook.com/eaglesight.opticals', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>` },
  { label: 'WhatsApp',  href: 'https://wa.me/2348068559408', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>` },
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/company/eaglesight-opticals-and-eye-clinic/', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>` },
  { label: 'Instagram', href: 'https://www.instagram.com/eagle_sight_clinic/', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>` },
];

function renderNavbar(activePage) {
  const navLinksHTML = NAV_LINKS.map(l =>
    `<button class="nav-link${activePage === l.label ? ' active' : ''}" onclick="navigate('${l.href}')">${l.label}</button>`
  ).join('');

  const socialsHTML = SOCIALS.map(s =>
    `<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" class="nav-social-icon">${s.icon}</a>`
  ).join('');

  const mobileSocialsHTML = SOCIALS.map(s =>
    `<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" class="mobile-social-icon">${s.icon}</a>`
  ).join('');

  const mobileNavHTML = NAV_LINKS.map(l =>
    `<button class="mobile-nav-link" onclick="navigate('${l.href}')">${l.label}</button>`
  ).join('');

  document.getElementById('navbar').innerHTML = `
    <div class="container">
      <div class="nav-inner">
        <button class="nav-logo" onclick="navigate('index.html')" aria-label="Go to homepage">
          ${LOGO_SVG}
          <div class="nav-logo-text">
            <div class="name">EagleSight</div>
            <div class="tagline">Opticals & Eye Clinic</div>
          </div>
        </button>
        <nav class="nav-links">${navLinksHTML}</nav>
        <div class="nav-right">
          <div class="nav-socials">${socialsHTML}</div>
          <button class="btn-primary" onclick="navigate('contact.html')">Book Appointment</button>
        </div>
        <button class="hamburger" onclick="toggleMenu()" aria-label="Toggle menu">
          <svg id="menu-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      <div class="container">
        <div class="mobile-menu-inner">
          ${mobileNavHTML}
          <div class="mobile-socials">${mobileSocialsHTML}</div>
          <button class="btn-primary" style="margin-top:8px;justify-content:center;" onclick="navigate('contact.html')">Book Appointment</button>
        </div>
      </div>
    </div>
  `;

  // Scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
}

function renderFooter() {
  const footerSocialsHTML = SOCIALS.map(s =>
    `<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" class="footer-social-icon">${s.icon}</a>`
  ).join('');

  document.getElementById('footer').innerHTML = `
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div style="display:flex;align-items:center;gap:12px">
              ${LOGO_SVG}
              <div>
                <div style="font-weight:700;font-size:1rem;color:#FAF8F3;line-height:1.1">EagleSight</div>
                <div style="font-size:.65rem;color:#C9A96E;letter-spacing:.12em;text-transform:uppercase">Opticals & Eye Clinic</div>
              </div>
            </div>
            <p>See the world clearly, don't be told.</p>
            <button class="btn-gold" onclick="navigate('contact.html')">Book Appointment</button>
            <div class="footer-socials">${footerSocialsHTML}</div>
          </div>

          <div>
            <div class="footer-heading">Quick Links</div>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Our Services</div>
            <ul class="footer-links">
              <li><span>Computerised Eye Exams</span></li>
              <li><span>Glasses & Designer Frames</span></li>
              <li><span>Contact Lenses</span></li>
              <li><span>Anti-Blue & Photochromic Lenses</span></li>
              <li><span>Children's Eye Care</span></li>
              <li><span>Low Vision Aids</span></li>
              <li><span>Surgery Referrals</span></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Contact Us</div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>73, Benin Agbor Road,<br>By First Upstairs Bustop,<br>Ikpoba Hill, Edo, Nigeria</span>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>08058158064<br>WhatsApp: 08068559408</span>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>eaglesighteyeclinicbenin@gmail.com</span>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Mon–Fri: 8:00 AM – 5:30 PM<br>Sat: 8:00 AM – 4:00 PM<br>Sun: Closed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="container">
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} EagleSight Opticals and Eye Clinic. All rights reserved.</p>
        <p>Clarity. Precision. Care.</p>
      </div>
    </div>
  `;
}

function navigate(href) {
  window.location.href = href;
}

function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
}

// Reveal on scroll
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initReveal);

/* ============================================================
   PORTFOLIO JAVASCRIPT — Achanta Dhanush
   Handles: Navbar, Cursor, Typing, Scroll Animations, Skills
   ============================================================ */

'use strict';

/* ── 1. CURSOR GLOW ───────────────────────────────────────── */
const cursorGlow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', (e) => {
  // Use requestAnimationFrame for smooth performance
  requestAnimationFrame(() => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  });
});

/* ── 2. STICKY NAVBAR ─────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveLink();
});

/* ── 3. MOBILE HAMBURGER ──────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // Animate hamburger bars
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

/* ── 4. ACTIVE NAV LINK ON SCROLL ─────────────────────────── */
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const id   = section.getAttribute('id');
    const top  = section.offsetTop;
    const bot  = top + section.offsetHeight;
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;
    if (scrollPos >= top && scrollPos < bot) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* ── 5. TYPING ANIMATION ──────────────────────────────────── */
const typedEl   = document.getElementById('typed-text');
const phrases   = [
  'Full Stack Apps',
  'ML Solutions',
  'Predictive Models',
  'Scalable Backends',
  'Smart Algorithms',
];
let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
let typingDelay = 100;

function type() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    // Remove a character
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typingDelay = 55;
  } else {
    // Add a character
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typingDelay = 110;
  }

  if (!isDeleting && charIndex === current.length) {
    // Pause at end
    isDeleting  = true;
    typingDelay = 1800;
  } else if (isDeleting && charIndex === 0) {
    // Move to next phrase
    isDeleting  = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingDelay = 400;
  }

  setTimeout(type, typingDelay);
}

// Start typing after page load
setTimeout(type, 1000);

/* ── 6. INTERSECTION OBSERVER — REVEAL ANIMATIONS ─────────── */
const revealEls = document.querySelectorAll(
  '.reveal-up, .reveal-left, .reveal-right'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      // Once revealed, stop observing
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ── 7. SKILL BAR ANIMATION ───────────────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = fill.getAttribute('data-width');
      fill.style.width = width + '%';
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.4 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ── 8. ACCURACY BAR ANIMATION ────────────────────────────── */
const accuracyFills = document.querySelectorAll('.accuracy-fill');

const accuracyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = fill.getAttribute('data-width');
      fill.style.width = width + '%';
      accuracyObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

accuracyFills.forEach(fill => accuracyObserver.observe(fill));

/* ── 9. SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ── 10. DOWNLOAD RESUME (placeholder) ────────────────────── */
const downloadBtn = document.getElementById('downloadBtn');
downloadBtn.addEventListener('click', (e) => {
  e.preventDefault();
  // Show a toast notification since there's no real resume file
  showToast('Resume download coming soon! Reach out via email for now. 📧');
});

/* ── 11. TOAST NOTIFICATION ───────────────────────────────── */
function showToast(message) {
  // Remove existing toast if any
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;

  // Inline styles for toast (avoids extra CSS)
  Object.assign(toast.style, {
    position:     'fixed',
    bottom:       '32px',
    left:         '50%',
    transform:    'translateX(-50%) translateY(20px)',
    background:   'rgba(20,20,30,0.97)',
    border:       '1px solid rgba(245,184,67,0.3)',
    color:        '#f5b843',
    padding:      '14px 26px',
    borderRadius: '100px',
    fontSize:     '14px',
    fontFamily:   "'DM Sans', sans-serif",
    fontWeight:   '500',
    zIndex:       '9999',
    backdropFilter: 'blur(20px)',
    boxShadow:    '0 8px 32px rgba(0,0,0,0.4)',
    display:      'flex',
    alignItems:   'center',
    gap:          '10px',
    opacity:      '0',
    transition:   'opacity 0.4s ease, transform 0.4s ease',
    whiteSpace:   'nowrap',
  });

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
  });

  // Animate out and remove
  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3800);
}

/* ── 12. PARALLAX ORBS ON SCROLL ──────────────────────────── */
const orbs = document.querySelectorAll('.orb');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  orbs.forEach((orb, i) => {
    const speed = 0.04 + i * 0.015;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });

/* ── 13. STAT COUNTER ANIMATION ───────────────────────────── */
const statNumbers = document.querySelectorAll('.stat-num');

function animateCounter(el, target, decimals = 0, suffix = '') {
  const duration  = 2000;
  const start     = performance.now();
  const startVal  = 0;

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out
    const eased    = 1 - Math.pow(1 - progress, 4);
    const current  = startVal + (target - startVal) * eased;
    el.textContent = decimals
      ? current.toFixed(decimals) + suffix
      : Math.floor(current) + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = decimals ? target.toFixed(decimals) + suffix : target + suffix;
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el   = entry.target;
    const text = el.textContent;

    if (text.includes('8.23')) animateCounter(el, 8.23, 2);
    else if (text.includes('2+')) { el.textContent = '2+'; }
    else if (text.includes('90')) animateCounter(el, 90, 0, '%');

    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

/* ── 14. PROJECT CARD TILT EFFECT ─────────────────────────── */
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) *  4;

    card.style.transform     = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transformOrigin = 'center center';
    card.style.transition    = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
  });
});

/* ── 15. HERO SECTION ENTRANCE ANIMATION ──────────────────── */
// Trigger hero animations on load
window.addEventListener('load', () => {
  // Hero elements already use CSS with reveal classes
  // Force trigger for visible elements above fold
  const heroReveal = document.querySelectorAll('#hero .reveal-up, #hero .reveal-right');
  heroReveal.forEach(el => {
    // Small delay to ensure CSS transition fires
    setTimeout(() => el.classList.add('revealed'), 50);
  });
});

/* ── 16. PAGE PROGRESS BAR ────────────────────────────────── */
// Create progress bar
const progressBar = document.createElement('div');
Object.assign(progressBar.style, {
  position:   'fixed',
  top:        '0',
  left:       '0',
  height:     '2px',
  width:      '0%',
  background: 'linear-gradient(90deg, #f5b843, #2de2c0)',
  zIndex:     '9999',
  transition: 'width 0.1s linear',
  pointerEvents: 'none',
});
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const docH    = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  progressBar.style.width = scrolled + '%';
}, { passive: true });

/* ── 17. SECTION LABEL TYPING EFFECT ──────────────────────── */
const sectionLabels = document.querySelectorAll('.section-label');

const labelObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el   = entry.target;
    const text = el.textContent;
    el.textContent = '';
    let i = 0;
    const interval = setInterval(() => {
      el.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 40);
    labelObserver.unobserve(el);
  });
}, { threshold: 0.8 });

sectionLabels.forEach(el => labelObserver.observe(el));

/* ── 18. CONSOLE EASTER EGG ───────────────────────────────── */
console.log(
  '%c👋 Hey Recruiter!',
  'color: #f5b843; font-size: 22px; font-weight: bold; font-family: Syne;'
);
console.log(
  '%cThanks for checking out Dhanush\'s portfolio!\nFeel free to reach out: dhanushachanta17@gmail.com',
  'color: #2de2c0; font-size: 14px; font-family: DM Sans;'
);

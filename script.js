/**
 * GESTIONNA – Creative Lab | script.js
 * Interactions: Navbar, Particles, Flip Cards (mobile),
 * Scroll Reveal, Animated Counters, Smooth Scroll, Mobile Menu
 */

/* =====================================================
   UTILITIES
   ===================================================== */
function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/* =====================================================
   NAVBAR – sticky with backdrop blur on scroll
   ===================================================== */
const navbar = document.getElementById('navbar');

const handleScroll = debounce(() => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, 10);

window.addEventListener('scroll', handleScroll, { passive: true });

/* =====================================================
   MOBILE MENU
   ===================================================== */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
    mobileMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* =====================================================
   PARTICLE SYSTEM – 50 floating particles
   ===================================================== */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = window.innerWidth > 768 ? 50 : 18;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      opacity: ${0.2 + Math.random() * 0.5};
      animation-delay: ${Math.random() * 20}s;
      animation-duration: ${15 + Math.random() * 12}s;
    `;
    container.appendChild(particle);
  }
}

createParticles();

/* =====================================================
   SCROLL REVEAL – Intersection Observer
   ===================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger cards within the same parent grid
        const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
        siblings.forEach((el, index) => {
          setTimeout(() => {
            el.classList.add('visible');
          }, index * 100);
        });
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.08,
    rootMargin: '0px 0px -80px 0px',
  }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =====================================================
   ANIMATED COUNTERS
   ===================================================== */
function animateCounter(el, target, duration = 1800, suffix = '') {
  const start = performance.now();
  const isDecimal = !Number.isInteger(target);

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = current;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

// Observer for counters
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

// Hero stat numbers
document.querySelectorAll('.stat-number[data-target]').forEach(el => counterObserver.observe(el));
// Result section counters
document.querySelectorAll('.counter[data-target]').forEach(el => counterObserver.observe(el));

/* =====================================================
   FLIP CARDS – tap to flip on mobile
   ===================================================== */
function isTouchDevice() {
  return window.matchMedia('(max-width: 768px)').matches;
}

document.querySelectorAll('.service-card-flip').forEach(card => {
  card.addEventListener('click', () => {
    if (isTouchDevice()) {
      card.classList.toggle('flipped');
    }
  });

  // Keyboard accessibility
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Ver detalles del servicio');

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('flipped');
    }
  });
});

/* =====================================================
   SMOOTH SCROLL for anchor links
   ===================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 16;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =====================================================
   PARALLAX – subtle background orbs
   ===================================================== */
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');

const handleParallax = debounce(() => {
  const scrolled = window.scrollY;
  if (orb1) orb1.style.transform = `translateY(${scrolled * 0.15}px)`;
  if (orb2) orb2.style.transform = `translateY(${scrolled * -0.1}px)`;
}, 16);

window.addEventListener('scroll', handleParallax, { passive: true });

/* =====================================================
   ACTIVE NAV LINK – highlight on scroll
   ===================================================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--primary-400)' : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));

/* =====================================================
   INIT – on DOMContentLoaded
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Trigger initial scroll check
  handleScroll();

  // Add subtle hover glow to glass cards
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });

  console.log('🚀 GESTIONNA Creative Lab – Landing page loaded');
});

/* =============================================
   CUSTOM CURSOR
   ============================================= */
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Grow cursor on hover over interactive elements
const hoverTargets = document.querySelectorAll('a, button, .product-card, .work-item');
hoverTargets.forEach((el) => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});


/* =============================================
   PARTICLES (HERO BACKGROUND)
   ============================================= */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 40;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 2.5 + 1;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.opacity = Math.random() * 0.4 + 0.05;
    p.style.animationDuration = (Math.random() * 20 + 18) + 's';
    p.style.animationDelay = (Math.random() * -30) + 's';

    container.appendChild(p);
  }
}

initParticles();


/* =============================================
   SCROLL REVEAL
   ============================================= */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Slight stagger for sibling elements
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const index = siblings.indexOf(entry.target);
        const delay = index * 80;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach((el) => observer.observe(el));
}

initScrollReveal();


/* =============================================
   NAVBAR SCROLL STATE
   ============================================= */
function initNavScroll() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

initNavScroll();


/* =============================================
   ACTIVE NAV LINK (SCROLL SPY)
   ============================================= */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4
  });

  sections.forEach((section) => observer.observe(section));
}

initScrollSpy();


/* =============================================
   THEME TOGGLE
   ============================================= */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  let isLight = false;

  // Check saved preference
  if (localStorage.getItem('theme') === 'light') {
    isLight = true;
    document.body.classList.add('light');
    btn.textContent = '☀';
  }

  btn.addEventListener('click', () => {
    isLight = !isLight;
    document.body.classList.toggle('light', isLight);
    btn.textContent = isLight ? '☀' : '☽';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

initThemeToggle();
/* ==========================================================================
   Shravya Shree P T — Portfolio
   script.js — modular vanilla JS. Each feature is an IIFE / init function
   so sections can be reused or removed independently.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCustomCursor();
  initParticles();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initScrollSpy();
  initTypingEffect();
  initTerminalAnimation();
  initScrollAnimations();
  initCounters();
  initSkillBars();
  initProjectFilter();
  initContactForm();
  initBackToTop();
  initFooterYear();
});

/* ---------------------------------------------------------------------- */
/* Loading Screen                                                         */
/* ---------------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loaderText');
  if (!loader || !loaderText) return;

  const lines = ['booting environment...', 'connecting to shravya-Shree P T.dev...', 'ready.'];
  let lineIndex = 0, charIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) {
      setTimeout(() => loader.classList.add('hidden'), 300);
      return;
    }
    const current = lines[lineIndex];
    if (charIndex <= current.length) {
      loaderText.textContent = current.slice(0, charIndex);
      charIndex++;
      setTimeout(typeLine, 28);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeLine, 260);
    }
  }
  typeLine();

  // Safety: never block the page for more than 4s
  setTimeout(() => loader.classList.add('hidden'), 4000);
}

/* ---------------------------------------------------------------------- */
/* Custom Cursor + Hover Glow                                             */
/* ---------------------------------------------------------------------- */
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || window.matchMedia('(hover: none)').matches) return;

  let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const interactiveSelectors = 'a, button, .glass-card, input, textarea, .skill-card, .project-card';
  document.querySelectorAll(interactiveSelectors).forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
}

/* ---------------------------------------------------------------------- */
/* Particle Background (mouse-reactive glow field)                       */
/* ---------------------------------------------------------------------- */
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height, particles;
  const mouse = { x: null, y: null };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.body.scrollHeight;
  }

  function createParticles() {
    const count = Math.min(70, Math.floor((width * height) / 28000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.15,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (mouse.x !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x += dx / dist * 0.6;
          p.y += dy / dist * 0.6;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
      ctx.fill();
    });
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => { resize(); createParticles(); });
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY + window.scrollY; });
  window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
}

/* ---------------------------------------------------------------------- */
/* Scroll Progress Bar                                                    */
/* ---------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* ---------------------------------------------------------------------- */
/* Sticky Navbar background on scroll                                     */
/* ---------------------------------------------------------------------- */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const toggle = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

/* ---------------------------------------------------------------------- */
/* Mobile Menu                                                            */
/* ---------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('mobile-open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('mobile-open');
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Scroll Spy — highlight active nav link                                 */
/* ---------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------------------- */
/* Hero Typing Effect                                                     */
/* ---------------------------------------------------------------------- */
function initTypingEffect() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const roles = [
    'Junior Software Engineer',
    'DevOps Enthusiast',
    'CI/CD Pipeline Builder',
    'Cloud & Container Explorer',
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 70);
  }
  tick();
}

/* ---------------------------------------------------------------------- */
/* Hero Terminal — simulated deploy pipeline                              */
/* ---------------------------------------------------------------------- */
function initTerminalAnimation() {
  const body = document.getElementById('terminalBody');
  if (!body) return;

  const commands = [
    { cmd: 'git push origin main', out: 'Enumerating objects, done.' },
    { cmd: 'docker build -t app:latest .', out: 'Successfully built image ✔' },
    { cmd: 'kubectl apply -f deployment.yaml', out: 'deployment.apps/app configured ✔' },
    { cmd: 'kubectl rollout status deployment/app', out: 'rollout complete ✔' },
  ];

  let i = 0;
  body.innerHTML = '';

  function runNext() {
    if (i >= commands.length) {
      setTimeout(() => { body.innerHTML = ''; i = 0; runNext(); }, 2200);
      return;
    }
    const { cmd, out } = commands[i];
    const cmdLine = document.createElement('div');
    cmdLine.innerHTML = `<span class="line-prompt">$</span> `;
    body.appendChild(cmdLine);

    let charIndex = 0;
    const typeCmd = setInterval(() => {
      charIndex++;
      cmdLine.innerHTML = `<span class="line-prompt">$</span> ${cmd.slice(0, charIndex)}`;
      if (charIndex >= cmd.length) {
        clearInterval(typeCmd);
        setTimeout(() => {
          const outLine = document.createElement('div');
          outLine.className = 'line-ok';
          outLine.textContent = out;
          body.appendChild(outLine);
          i++;
          setTimeout(runNext, 500);
        }, 250);
      }
    }, 28);
  }
  runNext();
}

/* ---------------------------------------------------------------------- */
/* Scroll-triggered fade/slide animations                                 */
/* ---------------------------------------------------------------------- */
function initScrollAnimations() {
  const targets = document.querySelectorAll('[data-animate]');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const siblingDelay = Array.from(el.parentElement.children).indexOf(el) * 60;
        setTimeout(() => el.classList.add('in-view'), Math.min(siblingDelay, 300));
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------- */
/* Animated Counters (About stats)                                        */
/* ---------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------- */
/* Animated Skill Bars                                                    */
/* ---------------------------------------------------------------------- */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      requestAnimationFrame(() => { el.style.width = `${el.dataset.width}%`; });
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  bars.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------- */
/* Project Filter                                                         */
/* ---------------------------------------------------------------------- */
function initProjectFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach((card) => {
        const categories = card.dataset.category.split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hide', !show);
      });
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Contact Form Validation (client-side only, no backend)                 */
/* ---------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const success = document.getElementById('formSuccess');

  const fields = {
    name: { el: document.getElementById('name'), error: document.getElementById('nameError') },
    email: { el: document.getElementById('email'), error: document.getElementById('emailError') },
    subject: { el: document.getElementById('subject'), error: document.getElementById('subjectError') },
    message: { el: document.getElementById('message'), error: document.getElementById('messageError') },
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(key) {
    const { el, error } = fields[key];
    let message = '';

    if (!el.value.trim()) {
      message = 'This field is required.';
    } else if (key === 'email' && !emailRegex.test(el.value.trim())) {
      message = 'Please enter a valid email address.';
    } else if (key === 'message' && el.value.trim().length < 10) {
      message = 'Message should be at least 10 characters.';
    }

    error.textContent = message;
    el.closest('.form-group').classList.toggle('invalid', Boolean(message));
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].el.addEventListener('blur', () => validateField(key));
    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.closest('.form-group').classList.contains('invalid')) {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const allValid = Object.keys(fields).map(validateField).every(Boolean);

    if (allValid) {
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    } else {
      success.classList.remove('show');
    }
  });
}

/* ---------------------------------------------------------------------- */
/* Back to Top Button                                                     */
/* ---------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------------------- */
/* Footer Year                                                            */
/* ---------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

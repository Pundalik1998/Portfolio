/* Small DOM helpers */
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

/* NAV: mobile toggle */
const navToggle = $('#nav-toggle');
const mainNav = $('#main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
}

/* Close mobile nav on link click */
$$('.nav-link').forEach(a => a.addEventListener('click', () => {
  if (mainNav && mainNav.classList.contains('open')) {
    mainNav.classList.remove('open');
    navToggle && navToggle.classList.remove('open');
    navToggle && navToggle.setAttribute('aria-expanded','false');
  }
}));

/* DARK mode with persistence */
const darkToggle = $('#dark-toggle');
const stored = localStorage.getItem('theme');
if (stored === 'dark') {
  document.documentElement.setAttribute('data-theme','dark');
  if (darkToggle) darkToggle.textContent = '☀️';
}
darkToggle && darkToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.removeItem('theme');
    darkToggle.textContent = '🌙';
  } else {
    document.documentElement.setAttribute('data-theme','dark');
    localStorage.setItem('theme','dark');
    darkToggle.textContent = '☀️';
  }
});

/* Fade-in observer */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.18 });
$$('.fade, .delay, .delay-more').forEach(el => fadeObserver.observe(el));

/* Active nav link highlighting */
const navLinks = $$('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  });
}, { threshold: 0.45 });
$$('section[id]').forEach(s => sectionObserver.observe(s));

/* TYPING effect (unchanged) */
const typedEl = document.querySelector('.typed');
const typedWords = ['Pundalik Masurkar', 'Senior Webflow Developer', 'React • JavaScript developer'];
let ti = 0, ci = 0, deleting = false;
function typeTick() {
  if (!typedEl) return;
  const word = typedWords[ti];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typeTick, 1100); return; }
    setTimeout(typeTick, 80);
  } else {
    typedEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ti = (ti + 1) % typedWords.length; setTimeout(typeTick, 300); return; }
    setTimeout(typeTick, 50);
  }
}
typeTick();

/* SKILL BARS animate when visible */
const skillBars = $$('.skill-bar span');
const skillObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const width = el.getAttribute('data-width') || '0%';
      setTimeout(() => el.style.width = width, 80);
      obs.unobserve(el);
    }
  });
}, { threshold: 0.4 });
skillBars.forEach(s => skillObserver.observe(s));

/* keyboard focus outlines */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') document.body.classList.add('show-focus');
});
document.addEventListener('mousedown', () => document.body.classList.remove('show-focus'));

/* Smooth anchor scroll fallback */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

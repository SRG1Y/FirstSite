const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const toTopButton = document.querySelector('.to-top');
const revealItems = document.querySelectorAll('.reveal');
const counterWrap = document.querySelector('[data-counter]');
const counters = document.querySelectorAll('.stat');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('[data-section]');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-links');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('theme-dark');
  themeToggle.querySelector('.theme-toggle__icon').textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('theme-dark');
  const isDark = body.classList.contains('theme-dark');
  themeToggle.querySelector('.theme-toggle__icon').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(navMenu.classList.contains('open')));
});

toTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => revealObserver.observe(item));

let counterStarted = false;
const startCounters = () => {
  if (counterStarted) return;
  counterStarted = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 45));

    const tick = () => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        return;
      }
      counter.textContent = current;
      requestAnimationFrame(tick);
    };

    tick();
  });
};

if (counterWrap) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounters();
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.35 }
  );

  counterObserver.observe(counterWrap);
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href?.startsWith('#')) return;

    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
      });
    });
  },
  { threshold: 0.5 }
);

sections.forEach((section) => sectionObserver.observe(section));

const typingEl = document.querySelector('.typing');
if (typingEl) {
  const roles = (typingEl.dataset.roles || '').split(',').map((role) => role.trim()).filter(Boolean);
  let index = 0;

  if (roles.length > 0) {
    setInterval(() => {
      index = (index + 1) % roles.length;
      typingEl.textContent = roles[index];
    }, 2000);
  }
}
const themeToggle = document.querySelector('.theme-toggle');
const toTopButton = document.querySelector('.to-top');
const revealItems = document.querySelectorAll('.reveal');
const counterWrap = document.querySelector('[data-counter]');
const counters = document.querySelectorAll('.stat');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('theme-dark');
  themeToggle.querySelector('.theme-toggle__icon').textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
  const isDark = document.body.classList.contains('theme-dark');
  themeToggle.querySelector('.theme-toggle__icon').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

toTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

let counterStarted = false;

const startCounters = () => {
  if (counterStarted) return;
  counterStarted = true;
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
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
    { threshold: 0.4 }
  );

  counterObserver.observe(counterWrap);
}

const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
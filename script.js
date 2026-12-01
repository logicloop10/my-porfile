// Theme toggle (initial theme is set by the inline script in <head>)
const root = document.documentElement;
const themeBtn = document.querySelector('.theme');

function showThemeLabel() {
  themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
}
showThemeLabel();
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
  showThemeLabel();
});

// Mobile menu
const menu = document.getElementById('menu');
const menuBtn = document.querySelector('.menu-btn');

menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Mark the nav link of the section in view
const links = [...menu.querySelectorAll('a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((s) => observer.observe(s));

// Contact form validation
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const message = document.getElementById('message');
const count = document.getElementById('count');

const rules = {
  name: (v) => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email, like name@example.com.',
  message: (v) => v.trim().length >= 10 || 'Write at least 10 characters.'
};

function check(field) {
  const result = rules[field.name](field.value);
  field.parentElement.querySelector('.err').textContent = result === true ? '' : result;
  field.setAttribute('aria-invalid', String(result !== true));
  return result === true;
}

form.querySelectorAll('input, textarea').forEach((f) => {
  f.addEventListener('blur', () => check(f));
  f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
});
message.addEventListener('input', () => { count.textContent = message.value.length + '/500'; });

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = [...form.elements].filter((f) => rules[f.name]);
  const allValid = fields.map(check).every(Boolean);
  if (allValid) {
    status.textContent = 'Message checked. Connect a form service to actually send it.';
    form.reset();
    count.textContent = '0/500';
  } else {
    status.textContent = '';
    fields.find((f) => f.getAttribute('aria-invalid') === 'true').focus();
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

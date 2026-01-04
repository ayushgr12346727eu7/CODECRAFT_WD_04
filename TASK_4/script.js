// ---------- THEME ----------
const toggle = document.getElementById('themeToggle');
const html   = document.documentElement;

const saved = localStorage.getItem('theme');
if (saved) html.setAttribute('data-theme', saved);

toggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  toggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// ---------- AUTO-TYPE HEADLINE ----------
const txt = "Your Name";
let i = 0;
const span = document.querySelector('.hero-text h1 span');
function type() {
  if (i < txt.length) { span.textContent += txt.charAt(i); i++; setTimeout(type, 120); }
  else { span.style.opacity = 1; animateRest(); }
}
window.addEventListener('load', () => { span.textContent = ''; type(); });

function animateRest() {
  const rest = document.querySelectorAll('.hero-text p, .hero-img img');
  rest.forEach((el, idx) => {
    setTimeout(() => { el.style.opacity = 1; el.style.transform = 'translateY(0) scale(1)'; }, idx * 150);
  });
}

// ---------- SCROLL FADE-IN ----------
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  },
  { threshold: 0.25 }
);
sections.forEach(s => observer.observe(s));
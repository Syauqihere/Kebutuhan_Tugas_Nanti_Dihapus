/* Icons (skipped safely if the CDN is unreachable) */
if (window.lucide) lucide.createIcons();

/* ----- Fit the hero name to the full width ----- */
const heroName = document.getElementById('hero-name');

function fitName() {
  const box = heroName.parentElement;
  box.style.fontSize = '100px';
  const width = heroName.getBoundingClientRect().width;
  const size = (100 * box.clientWidth) / width;
  box.style.fontSize = `${Math.min(size, window.innerHeight * 0.42)}px`;
  box.style.textAlign = 'center';

  // keep the intro text just below the name on narrow or tall screens
  const stacked = window.matchMedia('(max-width: 900px), (max-aspect-ratio: 1/1)').matches;
  document.querySelectorAll('.hero__text').forEach((el) => {
    el.style.top = stacked ? `${box.offsetTop + box.offsetHeight + 24}px` : '';
  });

  // ...and keep the portrait from covering that text
  const portrait = document.querySelector('.hero__portrait');
  const text = document.querySelector('.hero__text--left');
  portrait.style.maxHeight = stacked
    ? `${box.closest('.hero').clientHeight - text.offsetTop - text.offsetHeight}px`
    : '';
}

fitName();
document.fonts.ready.then(fitName);
window.addEventListener('resize', fitName);

/* ----- Mobile menu ----- */
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('nav-menu');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ----- Active navigation state ----- */
const links = [...menu.querySelectorAll('a')];

function setActive(id) {
  links.forEach((link) => {
    const on = link.hash === `#${id}`;
    link.classList.toggle('is-active', on);
    if (on) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

// a section is "current" when it crosses the middle of the screen
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
}, { rootMargin: '-50% 0px -50% 0px' });

document.querySelectorAll('main > section').forEach((s) => spy.observe(s));

// the footer belongs to Contact (short last sections never reach the middle)
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive('contact');
}, { passive: true });

/* ----- Fade-in on scroll ----- */
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    reveal.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .card').forEach((el) => {
  el.classList.add('reveal');
  reveal.observe(el);
});

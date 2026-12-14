const loader = document.querySelector('#loader');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

function hideLoader() {
  loader?.classList.add('is-hidden');
  window.setTimeout(() => loader?.remove(), 500);
}

if (document.readyState === 'complete') {
  window.setTimeout(hideLoader, 1200);
} else {
  window.addEventListener('load', () => window.setTimeout(hideLoader, 1200), { once: true });
}
window.setTimeout(hideLoader, 2100);

function closeMenu() {
  if (!menuButton || !nav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  nav.classList.remove('is-open');
}

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  nav?.classList.toggle('is-open', !open);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const form = document.querySelector('#project-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

  const data = new FormData(form);
  const services = data.getAll('service');
  const lines = [
    'Hello Hybernax',
    '',
    'I would like to talk about a project.',
    '',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Organisation: ${data.get('organisation') || 'Not provided'}`,
    `Services: ${services.length ? services.join(', ') : 'Not selected yet'}`,
    `Timeline: ${data.get('timeline')}`,
    `Estimated budget: ${data.get('budget')}`,
    '',
    'Project details:',
    String(data.get('brief')),
  ];
  const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`);
  const body = encodeURIComponent(lines.join('\n'));
  if (status) status.textContent = 'Your project brief is ready. Your email app should open now — review it and press send when you’re ready.';
  window.location.href = `mailto:hello@hybernax.tech?subject=${subject}&body=${body}`;
});

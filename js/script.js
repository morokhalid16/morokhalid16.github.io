// Mobile menu
const header = document.querySelector('.header');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => {
  const open = header.classList.toggle('show-nav');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
document.querySelectorAll('.navbar a').forEach((a) => a.addEventListener('click', () => {
  header.classList.remove('show-nav');
  burger.setAttribute('aria-expanded', 'false');
}));

// Project filters
const buttons = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.project');
buttons.forEach((btn) => btn.addEventListener('click', () => {
  buttons.forEach((b) => b.classList.toggle('active', b === btn));
  const f = btn.dataset.filter;
  projects.forEach((p) => p.classList.toggle('hide', f !== 'all' && p.dataset.category !== f));
}));

// Project details (native <dialog>)
document.querySelectorAll('[data-open]').forEach((btn) => btn.addEventListener('click', () => {
  document.getElementById(btn.dataset.open).showModal();
}));
document.querySelectorAll('.modal').forEach((modal) => {
  modal.querySelector('.modal__close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
});

document.getElementById('year').textContent = new Date().getFullYear();

// NusaStats router: hash routes render into #app, the nav marks the current
// page, and the home page's indicator search filters its table live. No
// network, no framework — the whole site is these files.

import { renderRoute } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return hash.startsWith('/') ? hash : '/' + hash;
}

function render() {
  const route = currentRoute();
  app.innerHTML = renderRoute(route);
  for (const link of navLinks) {
    const target = link.getAttribute('href').replace(/^#/, '') || '/';
    link.classList.toggle('active', target === route);
    if (target === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

// The indicator search lives on the home page: each row carries its searchable
// text in data-text, so typing filters rows without re-rendering anything.
app.addEventListener('input', (event) => {
  if (event.target.id !== 'indicator-search') return;
  const query = event.target.value.trim().toLowerCase();
  const rows = app.querySelectorAll('#indicator-table tbody tr');
  let shown = 0;
  for (const row of rows) {
    const match = query === '' || row.dataset.text.includes(query);
    row.style.display = match ? '' : 'none';
    if (match) shown += 1;
  }
  const count = document.getElementById('indicator-count');
  if (count) count.textContent = query === '' ? `${rows.length} indicators` : `${shown} of ${rows.length} indicators match “${event.target.value.trim()}”`;
});

window.addEventListener('hashchange', render);
render();

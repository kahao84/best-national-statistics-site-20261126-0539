// Kira — Malaysia in Numbers: routing and search.
// Hash routes: #/ (overview), #/population, #/economy, #/prices, #/trade,
// #/states, #/sources. The search box matches a small index of topics and
// jumps to the page that answers the question.

import { SEARCH_INDEX } from './data.js';
import { viewOverview, viewPopulation, viewEconomy, viewPrices, viewTrade, viewStates, viewSources } from './views.js';

const ROUTES = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/prices': viewPrices,
  '/trade': viewTrade,
  '/states': viewStates,
  '/sources': viewSources,
};

const NAV = [
  ['/', 'Overview'],
  ['/population', 'Population'],
  ['/economy', 'Economy'],
  ['/prices', 'Prices & jobs'],
  ['/trade', 'Trade'],
  ['/states', 'States'],
  ['/sources', 'Sources'],
];

const mount = document.getElementById('view');

function render() {
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  const view = ROUTES[path] || ROUTES['/'];
  mount.replaceChildren(view());
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
    if (path === '/' && a.getAttribute('href') === '#/') a.classList.add('active');
  });
  window.scrollTo(0, 0);
}

function buildNav() {
  const nav = document.querySelector('.nav');
  for (const [path, label] of NAV) {
    const a = document.createElement('a');
    a.href = `#${path}`;
    a.textContent = label;
    nav.appendChild(a);
  }
}

function buildSearch() {
  const input = document.getElementById('search');
  const box = document.getElementById('search-results');
  const close = () => { box.replaceChildren(); box.hidden = true; };
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { close(); return; }
    const words = q.split(/\s+/);
    const hits = SEARCH_INDEX.filter((item) => words.every((w) => item.terms.includes(w))).slice(0, 6);
    box.replaceChildren();
    if (hits.length === 0) {
      const li = document.createElement('li');
      li.className = 'no-hit';
      li.textContent = 'No matching topic — try population, GDP, inflation or trade.';
      box.appendChild(li);
    } else {
      for (const hit of hits) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = hit.route;
        a.textContent = hit.label;
        a.addEventListener('click', () => { close(); input.value = ''; });
        li.appendChild(a);
        box.appendChild(li);
      }
    }
    box.hidden = false;
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = box.querySelector('a');
      if (first) { location.hash = first.getAttribute('href'); close(); input.value = ''; }
    } else if (e.key === 'Escape') { close(); input.blur(); }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) close();
  });
}

buildNav();
buildSearch();
window.addEventListener('hashchange', render);
render();

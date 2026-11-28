// Kira — Malaysia in Numbers: the pages.
// Each view builds real DOM from data.js and charts.js. Every control on a
// page works: toggles re-render their chart, the state picker fills its card,
// table headers sort, and the search box jumps to a matching page.

import { HEADLINE, POPULATION, GDP_GROWTH, GDP_NOMINAL, GDP_SECTORS, CPI, UNEMPLOYMENT, TRADE, ETHNIC, STATES, NATIONAL, TRADE_FACTS } from './data.js';
import { barChart, lineChart, donutChart, hbarList, groupedBarChart } from './charts.js';

export function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

function sourceLine(text) {
  return h('p', { class: 'source' }, 'Source: ', text);
}

function card(title, sub, body) {
  return h('section', { class: 'card' },
    h('h2', {}, title),
    sub ? h('p', { class: 'card-sub' }, sub) : null,
    body);
}

function kpiGrid() {
  const grid = h('div', { class: 'kpi-grid' });
  for (const k of HEADLINE) {
    grid.appendChild(h('article', { class: 'kpi' },
      h('p', { class: 'kpi-label' }, k.label),
      h('p', { class: 'kpi-value' }, k.value),
      h('p', { class: 'kpi-change' }, k.change),
      h('p', { class: 'kpi-note' }, k.note)));
  }
  return grid;
}

// ---- Overview -------------------------------------------------------------
export function viewOverview() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'hero' },
    h('p', { class: 'eyebrow' }, 'Malaysia · Latest release: 2024'),
    h('h1', {}, 'Malaysia in numbers'),
    h('p', { class: 'lede' }, 'Population, economy, prices, jobs and trade — the figures that describe a country of 34.1 million people, from the Department of Statistics Malaysia, kept in one plain place.')));
  root.appendChild(kpiGrid());

  // GDP growth chart with a working range toggle.
  const chartCard = card('How fast the economy grew', 'Real GDP growth, % year on year', null);
  const holder = h('div', { class: 'chart-holder' });
  const toggle = h('div', { class: 'toggle', role: 'group', 'aria-label': 'Year range' });
  const render = (from) => {
    const idx = GDP_GROWTH.years.map((y, i) => [y, i]).filter(([y]) => y >= from);
    const labels = idx.map(([y]) => String(y));
    const values = idx.map(([, i]) => GDP_GROWTH.values[i]);
    holder.replaceChildren(barChart(labels, values, { format: (v) => `${v.toFixed(1)}%`, aria: 'GDP growth by year' }));
    toggle.querySelectorAll('button').forEach((b) => b.classList.toggle('active', Number(b.dataset.from) === from));
  };
  for (const [label, from] of [['2019–2024', 2019], ['2021–2024', 2021]]) {
    toggle.appendChild(h('button', { type: 'button', 'data-from': from, onclick: () => render(from) }, label));
  }
  chartCard.append(toggle, holder, sourceLine('DOSM, Gross Domestic Product 2024. 2020 fell 5.5% in the pandemic year; 2022 rebounded 8.7%.'));
  root.appendChild(chartCard);

  // Trade at a glance.
  const trade = card('Trade at a glance', 'External trade, 2024', null);
  const facts = h('dl', { class: 'facts' });
  for (const f of TRADE_FACTS.slice(0, 4)) {
    facts.append(h('div', {}, h('dt', {}, f.label), h('dd', {}, f.value), h('dd', { class: 'fact-note' }, f.note)));
  }
  trade.append(facts, h('p', {}, h('a', { href: '#/trade' }, 'See the full trade page →')));
  root.appendChild(trade);

  // What is new: a short list of the latest releases, each linking onward.
  const news = card('Latest releases', 'What DOSM published most recently', null);
  news.appendChild(h('ul', { class: 'releases' },
    h('li', {}, h('a', { href: '#/population' }, 'Current Population Estimates 2025'), ' — population 34.2 million (31 July 2025)'),
    h('li', {}, h('a', { href: '#/economy' }, 'Gross Domestic Product 2024'), ' — economy grew 5.1%, GDP RM1.93 trillion (16 May 2025)'),
    h('li', {}, h('a', { href: '#/trade' }, 'External Trade Statistics 2024'), ' — total trade RM2.88 trillion, a record (29 July 2025)'),
    h('li', {}, h('a', { href: '#/prices' }, 'Consumer Price Index 2024'), ' — inflation 1.8%, down from 2.5% (January 2025)')));
  root.appendChild(news);
  render(2019);
  return root;
}

// ---- Population -----------------------------------------------------------
export function viewPopulation() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'page-head' },
    h('h1', {}, 'Population'),
    h('p', { class: 'lede' }, '34.1 million people at mid-2024 — 90.0% citizens and 10.0% non-citizens — growing 1.9% on the year before.')));
  const chartCard = card('Population, 2019–2024', 'Mid-year estimates, million people', null);
  const holder = h('div', { class: 'chart-holder' });
  const toggle = h('div', { class: 'toggle', role: 'group', 'aria-label': 'What to show' });
  const render = (mode) => {
    if (mode === 'level') {
      holder.replaceChildren(lineChart(POPULATION.years.map(String), POPULATION.values, { format: (v) => v.toFixed(2), aria: 'Population by year' }));
    } else {
      const growth = POPULATION.values.map((v, i) => (i === 0 ? null : ((v - POPULATION.values[i - 1]) / POPULATION.values[i - 1]) * 100));
      holder.replaceChildren(barChart(POPULATION.years.slice(1).map(String), growth.slice(1), { format: (v) => `${v.toFixed(1)}%`, aria: 'Annual population growth by year' }));
    }
    toggle.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  };
  toggle.append(
    h('button', { type: 'button', 'data-mode': 'level', onclick: () => render('level') }, 'Total population'),
    h('button', { type: 'button', 'data-mode': 'growth', onclick: () => render('growth') }, 'Annual growth'));
  chartCard.append(toggle, holder, sourceLine('DOSM, Current Population Estimates, Malaysia, 2024. Figures are modelled estimates from the 2020 census base, not a fresh headcount.'));
  root.appendChild(chartCard);

  const ethnic = card('Who lives in Malaysia', 'Share of citizens by ethnic group, 2024', null);
  ethnic.appendChild(donutChart(ETHNIC, { centre: '30.7m', centreSub: 'citizens, 2024', aria: 'Citizens by ethnic group' }));
  ethnic.appendChild(sourceLine('DOSM, Current Population Estimates, Malaysia, 2024.'));
  root.appendChild(ethnic);

  const states = card('Most populous states', 'Population, 2024', null);
  const top = [...STATES].sort((a, b) => b.pop - a.pop).slice(0, 6).map((s) => ({ label: s.name, value: s.pop, display: `${(s.pop / 1000).toFixed(2)}m` }));
  states.appendChild(hbarList(top));
  states.appendChild(h('p', {}, h('a', { href: '#/states' }, 'Compare all 16 states & territories →')));
  root.appendChild(states);
  render('level');
  return root;
}

// ---- Economy --------------------------------------------------------------
export function viewEconomy() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'page-head' },
    h('h1', {}, 'Economy'),
    h('p', { class: 'lede' }, 'GDP of RM1.93 trillion in 2024, growing 5.1% — Services and Manufacturing together make up 82.5% of it.')));
  const chartCard = card('The economy, three ways', 'Pick an indicator — the chart and the note change with it', null);
  const holder = h('div', { class: 'chart-holder' });
  const note = h('p', { class: 'chart-note' });
  const toggle = h('div', { class: 'toggle', role: 'group', 'aria-label': 'Indicator' });
  const render = (mode) => {
    if (mode === 'growth') {
      holder.replaceChildren(barChart(GDP_GROWTH.years.map(String), GDP_GROWTH.values, { format: (v) => `${v.toFixed(1)}%`, aria: 'Real GDP growth by year' }));
      note.textContent = 'Real growth: the 2020 pandemic drop of 5.5%, the 2022 rebound of 8.7%, and 5.1% in 2024.';
    } else if (mode === 'nominal') {
      holder.replaceChildren(lineChart(GDP_NOMINAL.years.map(String), GDP_NOMINAL.values, { format: (v) => `RM${v.toLocaleString('en-US')}b`, aria: 'Nominal GDP by year' }));
      note.textContent = 'Nominal GDP at current prices: RM1.93 trillion in 2024, up from RM1.82 trillion in 2023.';
    } else {
      holder.replaceChildren(donutChart(GDP_SECTORS, { centre: 'RM1.93t', centreSub: 'GDP, 2024', aria: 'GDP by sector' }));
      note.textContent = 'Services 59.5% and Manufacturing 23.0% dominate; Agriculture, Mining and Construction share the rest.';
    }
    toggle.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  };
  for (const [label, mode] of [['GDP growth', 'growth'], ['GDP value', 'nominal'], ['By sector', 'sector']]) {
    toggle.appendChild(h('button', { type: 'button', 'data-mode': mode, onclick: () => render(mode) }, label));
  }
  chartCard.append(toggle, holder, note, sourceLine('DOSM, Gross Domestic Product 2024.'));
  root.appendChild(chartCard);

  const pc = card('GDP per capita by state', 'RM per person, 2024 — the five states above the national level', null);
  pc.appendChild(hbarList(
    [...STATES].filter((s) => s.gdpPc !== null).sort((a, b) => b.gdpPc - a.gdpPc)
      .map((s) => ({ label: s.name, value: s.gdpPc, display: `RM${s.gdpPc.toLocaleString('en-US')}` }))
      .concat([{ label: 'Malaysia (national)', value: NATIONAL.gdpPerCapita, display: `RM${NATIONAL.gdpPerCapita.toLocaleString('en-US')}` }]),
    { color: '#d97706' }));
  pc.appendChild(sourceLine('DOSM, Gross Domestic Product (GDP) by State, 2024. National GDP per capita RM56,734.'));
  root.appendChild(pc);
  render('growth');
  return root;
}

// ---- Prices & jobs --------------------------------------------------------
export function viewPrices() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'page-head' },
    h('h1', {}, 'Prices & jobs'),
    h('p', { class: 'lede' }, 'Inflation eased to 1.8% in 2024 while unemployment fell to 3.2% — the labour market at its strongest since the pandemic.')));
  const chartCard = card('Prices and jobs, 2019–2024', 'Pick an indicator', null);
  const holder = h('div', { class: 'chart-holder' });
  const note = h('p', { class: 'chart-note' });
  const toggle = h('div', { class: 'toggle', role: 'group', 'aria-label': 'Indicator' });
  const render = (mode) => {
    if (mode === 'cpi') {
      holder.replaceChildren(barChart(CPI.years.map(String), CPI.values, { format: (v) => `${v.toFixed(1)}%`, aria: 'CPI inflation by year' }));
      note.textContent = 'Inflation peaked at 3.3% in 2022, then fell two years running to 1.8% in 2024. Prices fell 1.2% in 2020.';
    } else {
      holder.replaceChildren(barChart(UNEMPLOYMENT.years.map(String), UNEMPLOYMENT.values, { format: (v) => `${v.toFixed(1)}%`, color: '#d97706', aria: 'Unemployment rate by year' }));
      note.textContent = 'Unemployment jumped to 4.6% in 2021 and has fallen every year since, to 3.2% in 2024.';
    }
    toggle.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  };
  toggle.append(
    h('button', { type: 'button', 'data-mode': 'cpi', onclick: () => render('cpi') }, 'Inflation (CPI)'),
    h('button', { type: 'button', 'data-mode': 'unemp', onclick: () => render('unemp') }, 'Unemployment'));
  chartCard.append(toggle, holder, note, sourceLine('DOSM, Consumer Price Index and Labour Force Survey.'));
  root.appendChild(chartCard);

  const income = card('Households', 'Income and poverty', null);
  const facts = h('dl', { class: 'facts' });
  facts.append(
    h('div', {}, h('dt', {}, 'Median household income'), h('dd', {}, 'RM6,338 / month'), h('dd', { class: 'fact-note' }, '2022, Household Income & Expenditure Survey')),
    h('div', {}, h('dt', {}, 'Absolute poverty'), h('dd', {}, '5.1%'), h('dd', { class: 'fact-note' }, '2024, down from 6.2% in 2022')),
    h('div', {}, h('dt', {}, 'Labour force participation'), h('dd', {}, '70.6%'), h('dd', { class: 'fact-note' }, '2024; labour force 16.9 million people')),
    h('div', {}, h('dt', {}, 'Land area'), h('dd', {}, '330,345 km²'), h('dd', { class: 'fact-note' }, 'Peninsular Malaysia, Sabah and Sarawak')));
  income.appendChild(facts);
  income.appendChild(sourceLine('DOSM, Household Income & Expenditure Survey 2022; My Local Stats 2024.'));
  root.appendChild(income);
  render('cpi');
  return root;
}

// ---- Trade ----------------------------------------------------------------
export function viewTrade() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'page-head' },
    h('h1', {}, 'Trade'),
    h('p', { class: 'lede' }, 'Total trade hit a record RM2.88 trillion in 2024 — exports RM1.51 trillion, imports RM1.37 trillion, a surplus for the 27th year running.')));
  const chartCard = card('Exports and imports', 'RM billion, 2021–2024', null);
  chartCard.appendChild(groupedBarChart(
    TRADE.years.map(String),
    [
      { name: 'Exports', values: TRADE.exports, color: '#0f5257' },
      { name: 'Imports', values: TRADE.imports, color: '#d97706' },
    ],
    { format: (v) => `RM${v.toLocaleString('en-US')}b`, aria: 'Exports and imports by year' }));
  chartCard.appendChild(h('p', { class: 'legend-line' },
    h('span', { class: 'swatch', style: 'background:#0f5257' }, ''), ' Exports  ',
    h('span', { class: 'swatch', style: 'background:#d97706' }, ''), ' Imports'));
  chartCard.appendChild(sourceLine('DOSM, External Trade Statistics, Malaysia, 2024. Exports rose 5.8% in 2024; imports 13.1%.'));
  root.appendChild(chartCard);

  const factsCard = card('Trade facts', '2024', null);
  const facts = h('dl', { class: 'facts' });
  for (const f of TRADE_FACTS) {
    facts.append(h('div', {}, h('dt', {}, f.label), h('dd', {}, f.value), h('dd', { class: 'fact-note' }, f.note)));
  }
  factsCard.appendChild(facts);
  root.appendChild(factsCard);
  return root;
}

// ---- States ---------------------------------------------------------------
function stateDetail(state) {
  const rows = [
    ['Capital', state.capital],
    ['Population (2024)', `${state.pop.toLocaleString('en-US')} thousand`],
    ['Annual growth (2024)', `${state.growth.toFixed(1)}%`],
    ['Population density', `${state.density.toLocaleString('en-US')} people / km²`],
    ['Sex ratio', state.sexRatio === null ? '—' : `${state.sexRatio} males per 100 females`],
    ['Median age', state.medianAge === null ? '—' : `${state.medianAge.toFixed(1)} years`],
    ['GDP per capita (2024)', state.gdpPc === null ? 'Below the national RM56,734 — DOSM lists only the five states above it' : `RM${state.gdpPc.toLocaleString('en-US')}`],
  ];
  const dl = h('dl', { class: 'facts' });
  for (const [k, v] of rows) dl.append(h('div', {}, h('dt', {}, k), h('dd', {}, v)));
  return dl;
}

export function viewStates() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'page-head' },
    h('h1', {}, 'States & territories'),
    h('p', { class: 'lede' }, 'Selangor alone holds 7.4 million people — 21.6% of the country. Pick a state to see its figures, or sort the table.')));
  const pickerCard = card('Pick a state', 'Population, growth, density and more', null);
  const select = h('select', { id: 'state-select', 'aria-label': 'Choose a state' });
  for (const s of STATES) select.appendChild(h('option', { value: s.name }, s.name));
  const detail = h('div', { class: 'state-detail' });
  const show = (name) => {
    const s = STATES.find((x) => x.name === name) || STATES[0];
    detail.replaceChildren(h('h3', {}, s.name), stateDetail(s));
  };
  select.addEventListener('change', () => show(select.value));
  pickerCard.append(select, detail);
  root.appendChild(pickerCard);

  const tableCard = card('All states & territories, 2024', 'Click a column heading to sort', null);
  const table = h('table', { class: 'data-table' });
  const thead = h('thead', {}, h('tr', {}));
  const columns = [
    ['name', 'State / territory'],
    ['pop', 'Population (’000)'],
    ['growth', 'Growth %'],
    ['density', 'Density / km²'],
    ['sexRatio', 'Sex ratio'],
    ['medianAge', 'Median age'],
  ];
  let sortKey = 'pop';
  let sortDir = -1;
  const tbody = h('tbody', {});
  const draw = () => {
    const rows = [...STATES].sort((a, b) => {
      const av = a[sortKey] ?? -Infinity;
      const bv = b[sortKey] ?? -Infinity;
      if (av === bv) return a.name.localeCompare(b.name);
      return (av > bv ? 1 : -1) * sortDir;
    });
    tbody.replaceChildren(...rows.map((s) => h('tr', {},
      h('td', {}, s.name),
      h('td', { class: 'num' }, s.pop.toLocaleString('en-US')),
      h('td', { class: 'num' }, s.growth.toFixed(1)),
      h('td', { class: 'num' }, s.density.toLocaleString('en-US')),
      h('td', { class: 'num' }, s.sexRatio === null ? '—' : String(s.sexRatio)),
      h('td', { class: 'num' }, s.medianAge === null ? '—' : s.medianAge.toFixed(1)))));
    thead.querySelectorAll('th').forEach((th) => {
      th.textContent = th.dataset.label + (th.dataset.key === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
    });
  };
  for (const [key, label] of columns) {
    const th = h('th', { 'data-key': key, 'data-label': label, scope: 'col' }, label);
    th.addEventListener('click', () => {
      if (sortKey === key) sortDir *= -1;
      else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
      draw();
    });
    thead.querySelector('tr').appendChild(th);
  }
  table.append(thead, tbody);
  const scroll = h('div', { class: 'table-scroll' }, table);
  tableCard.append(scroll, sourceLine('DOSM, Current Population Estimates, Malaysia, 2024. Population is the mid-year estimate.'));
  root.appendChild(tableCard);
  show(STATES[0].name);
  draw();
  return root;
}

// ---- Sources --------------------------------------------------------------
export function viewSources() {
  const root = h('div', { class: 'view' });
  root.appendChild(h('header', { class: 'page-head' },
    h('h1', {}, 'Sources & methods'),
    h('p', { class: 'lede' }, 'Every figure on this site comes from a published release of the Department of Statistics Malaysia (DOSM). Nothing is estimated by this site.')));
  const list = card('Releases used', 'All figures are for 2024 unless the release says otherwise', null);
  list.appendChild(h('ol', { class: 'source-list' },
    h('li', {}, h('strong', {}, 'Current Population Estimates, Malaysia, 2024'), ' (31 July 2024) — population 34.1 million, growth 1.9%, state populations, sex ratio, density, median age, ethnic composition.'),
    h('li', {}, h('strong', {}, 'Gross Domestic Product 2024'), ' (16 May 2025) — GDP RM1.93 trillion at current prices, growth 5.1%, GNI per capita RM54,793.'),
    h('li', {}, h('strong', {}, 'Gross Domestic Product (GDP) by State, 2024'), ' (1 July 2025) — GDP per capita by state; national RM56,734.'),
    h('li', {}, h('strong', {}, 'Consumer Price Index, Malaysia, 2024'), ' — annual inflation 1.8% (2023: 2.5%, 2022: 3.3%).'),
    h('li', {}, h('strong', {}, 'Labour Force Survey / State Socioeconomic Report 2025'), ' — unemployment 3.2% in 2024, labour force 16.9 million, participation 70.6%.'),
    h('li', {}, h('strong', {}, 'External Trade Statistics, Malaysia, 2024'), ' (29 July 2025) — total trade RM2.88 trillion, exports RM1,509.3 billion, imports RM1,370.2 billion, surplus RM139.1 billion.'),
    h('li', {}, h('strong', {}, 'Household Income & Expenditure Survey 2022'), ' — median household income RM6,338 a month.'),
    h('li', {}, h('strong', {}, 'My Local Stats (Malaysia, Negeri & Daerah Pentadbiran) 2024'), ' — absolute poverty 5.1% in 2024, down from 6.2% in 2022.')));
  root.appendChild(list);
  const methods = card('Methods & notes', 'How to read the numbers', null);
  methods.appendChild(h('ul', { class: 'notes' },
    h('li', {}, 'Population figures are mid-year modelled estimates built on the 2020 Population and Housing Census, not a fresh headcount.'),
    h('li', {}, 'GDP growth is real growth at constant 2015 prices; nominal GDP is at current prices.'),
    h('li', {}, 'State populations may not add exactly to the national total because of rounding.'),
    h('li', {}, 'This site is an independent presentation of public statistics. It is not affiliated with DOSM or the Government of Malaysia.')));
  root.appendChild(methods);
  return root;
}

// Kira — Malaysia in Numbers: hand-drawn SVG charts.
// No chart library, no network: every chart is plain SVG built from data.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#1c2b2a';
const MUTED = '#5d6f6d';
const TEAL = '#0f5257';
const AMBER = '#d97706';
const GRID = '#dfe6e3';
const PALETTE = ['#0f5257', '#d97706', '#2e7d6b', '#8a6d3b', '#4a7fa5', '#9c5b7a'];

function el(name, attrs = {}, text = null) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== null) node.textContent = text;
  return node;
}

function fmt(n, decimals = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function niceMax(values) {
  const max = Math.max(...values.map(Math.abs));
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / pow) * pow;
}

// A vertical bar chart. opts: {labels, values, format, color, height, baseline}
// Negative values draw below the zero line.
export function barChart(labels, values, opts = {}) {
  const w = 640;
  const h = opts.height || 300;
  const padL = 46;
  const padB = 28;
  const padT = 18;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const zeroY = padT + (max / span) * plotH;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.aria || 'Bar chart' });
  const bw = plotW / values.length;
  const barW = Math.min(44, bw * 0.62);

  // Gridlines at 0, 25, 50, 75, 100% of the span.
  for (let i = 0; i <= 4; i++) {
    const v = min + (span * i) / 4;
    const y = padT + ((max - v) / span) * plotH;
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - 12, y2: y, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, opts.format ? opts.format(v) : fmt(v, 0)));
  }
  svg.appendChild(el('line', { x1: padL, y1: zeroY, x2: w - 12, y2: zeroY, stroke: INK, 'stroke-width': 1 }));

  values.forEach((v, i) => {
    const x = padL + bw * i + (bw - barW) / 2;
    const y = v >= 0 ? padT + ((max - v) / span) * plotH : zeroY;
    const bh = Math.abs(v) / span * plotH;
    const rect = el('rect', {
      x, y, width: barW, height: Math.max(bh, 1.5),
      fill: v < 0 ? AMBER : (opts.color || TEAL), rx: 2,
    });
    const tip = el('title', {}, `${labels[i]}: ${opts.format ? opts.format(v) : fmt(v)}`);
    rect.appendChild(tip);
    svg.appendChild(rect);
    svg.appendChild(el('text', {
      x: x + barW / 2, y: v >= 0 ? y - 5 : y + bh + 14,
      'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: INK,
    }, opts.format ? opts.format(v) : fmt(v)));
    svg.appendChild(el('text', {
      x: padL + bw * i + bw / 2, y: h - 8,
      'text-anchor': 'middle', 'font-size': 11, fill: MUTED,
    }, labels[i]));
  });
  return svg;
}

// A line chart with dots and value labels.
export function lineChart(labels, values, opts = {}) {
  const w = 640;
  const h = opts.height || 300;
  const padL = 46;
  const padB = 28;
  const padT = 20;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.15;
  const hi = max + (max - min) * 0.15;
  const span = hi - lo || 1;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.aria || 'Line chart' });
  const xs = (i) => padL + (plotW * i) / (values.length - 1);
  const ys = (v) => padT + ((hi - v) / span) * plotH;

  for (let i = 0; i <= 4; i++) {
    const v = lo + (span * i) / 4;
    const y = ys(v);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - 12, y2: y, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, opts.format ? opts.format(v) : fmt(v)));
  }

  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(' ');
  svg.appendChild(el('path', { d: path, fill: 'none', stroke: opts.color || TEAL, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  values.forEach((v, i) => {
    const dot = el('circle', { cx: xs(i), cy: ys(v), r: 4.5, fill: '#fff', stroke: opts.color || TEAL, 'stroke-width': 2.5 });
    dot.appendChild(el('title', {}, `${labels[i]}: ${opts.format ? opts.format(v) : fmt(v)}`));
    svg.appendChild(dot);
    svg.appendChild(el('text', {
      x: xs(i), y: ys(v) - 10, 'text-anchor': 'middle',
      'font-size': 11, 'font-weight': 600, fill: INK,
    }, opts.format ? opts.format(v) : fmt(v)));
    svg.appendChild(el('text', {
      x: xs(i), y: h - 8, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED,
    }, labels[i]));
  });
  return svg;
}

// A donut chart with a centre label and a legend list beside it.
export function donutChart(items, opts = {}) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const thick = 34;
  const total = items.reduce((s, it) => s + it.share, 0);
  const wrap = document.createElement('div');
  wrap.className = 'donut-wrap';
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts.aria || 'Donut chart', class: 'donut' });
  let angle = -90;
  items.forEach((it, i) => {
    const frac = it.share / total;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + frac * 360) * Math.PI) / 180;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const seg = el('path', {
      d: `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      fill: 'none', stroke: PALETTE[i % PALETTE.length], 'stroke-width': thick,
    });
    seg.appendChild(el('title', {}, `${it.name}: ${fmt(it.share)}%`));
    svg.appendChild(seg);
    angle += frac * 360;
  });
  svg.appendChild(el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: INK }, opts.centre || ''));
  svg.appendChild(el('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', 'font-size': 12, fill: MUTED }, opts.centreSub || ''));
  wrap.appendChild(svg);
  const legend = document.createElement('ul');
  legend.className = 'donut-legend';
  items.forEach((it, i) => {
    const li = document.createElement('li');
    const sw = document.createElement('span');
    sw.className = 'swatch';
    sw.style.background = PALETTE[i % PALETTE.length];
    li.appendChild(sw);
    li.appendChild(document.createTextNode(`${it.name} — ${fmt(it.share)}%`));
    legend.appendChild(li);
  });
  wrap.appendChild(legend);
  return wrap;
}

// A grouped bar chart: two series side by side per label.
export function groupedBarChart(labels, series, opts = {}) {
  const w = 640;
  const h = opts.height || 300;
  const padL = 46;
  const padB = 28;
  const padT = 18;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const all = series.flatMap((s) => s.values);
  const max = niceMax(all);
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.aria || 'Grouped bar chart' });
  for (let i = 0; i <= 4; i++) {
    const v = (max * i) / 4;
    const y = padT + (1 - i / 4) * plotH;
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - 12, y2: y, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, opts.format ? opts.format(v) : fmt(v, 0)));
  }
  const groupW = plotW / labels.length;
  const barW = Math.min(34, groupW * 0.32);
  labels.forEach((lab, i) => {
    series.forEach((s, j) => {
      const v = s.values[i];
      const bh = (v / max) * plotH;
      const x = padL + groupW * i + (groupW - barW * series.length) / 2 + j * barW;
      const rect = el('rect', { x, y: padT + plotH - bh, width: barW, height: Math.max(bh, 1.5), fill: s.color, rx: 2 });
      rect.appendChild(el('title', {}, `${lab} ${s.name}: ${opts.format ? opts.format(v) : fmt(v, 0)}`));
      svg.appendChild(rect);
    });
    svg.appendChild(el('text', { x: padL + groupW * i + groupW / 2, y: h - 8, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, lab));
  });
  return svg;
}

// A horizontal bar list, used for state rankings.
export function hbarList(items, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'hbar-list';
  const max = Math.max(...items.map((it) => it.value));
  items.forEach((it) => {
    const row = document.createElement('div');
    row.className = 'hbar-row';
    const lab = document.createElement('span');
    lab.className = 'hbar-label';
    lab.textContent = it.label;
    const track = document.createElement('span');
    track.className = 'hbar-track';
    const fill = document.createElement('span');
    fill.className = 'hbar-fill';
    fill.style.width = `${(it.value / max) * 100}%`;
    fill.style.background = opts.color || TEAL;
    track.appendChild(fill);
    const val = document.createElement('span');
    val.className = 'hbar-value';
    val.textContent = it.display;
    row.append(lab, track, val);
    wrap.appendChild(row);
  });
  return wrap;
}

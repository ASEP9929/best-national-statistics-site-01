// NusaStats charts: small, dependency-free SVG charts drawn from the data in
// data.js. Bar charts for levels, line charts for rates. Every bar and point
// carries a <title> so a visitor can read the exact figure, and every value is
// labelled on the chart itself — no hidden numbers.

const INK = '#1d2b2b';
const MUTED = '#5d6f6a';
const TEAL = '#14635e';
const TEAL_DARK = '#0f4c4c';
const AMBER = '#e8a33d';
const CORAL = '#d96c4f';
const GRID = '#e3ddd0';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(max) {
  if (max <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(max));
  const scaled = max / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return step * power;
}

// A vertical bar chart. `values` is [[label, number], ...]; `format` turns a
// number into its on-bar label and `axisFormat` (default: `format`) into its
// grid-line label, so long values can keep a short axis.
export function barChart(values, { width = 640, height = 300, format = (v) => String(v), axisFormat = format, highlightLast = true } = {}) {
  const padL = 58;
  const padR = 14;
  const padT = 30;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const nums = values.map(([, v]) => v);
  const max = niceMax(Math.max(...nums, 0));
  const min = Math.min(0, ...nums);
  const span = max - min;
  const y = (v) => padT + innerH - ((v - min) / span) * innerH;
  const slot = innerW / values.length;
  const barW = Math.min(56, slot * 0.62);
  const gridLines = [0, 0.5, 1].map((f) => min + span * f);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg">`;
  for (const g of gridLines) {
    out += `<line x1="${padL}" y1="${y(g)}" x2="${width - padR}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(g) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(axisFormat(g))}</text>`;
  }
  out += `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1.2"/>`;
  values.forEach(([label, v], i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(v, 0));
    const bottom = y(Math.min(v, 0));
    const last = highlightLast && i === values.length - 1;
    const color = v < 0 ? CORAL : last ? AMBER : TEAL;
    out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${color}"><title>${esc(label)}: ${esc(format(v))}</title></rect>`;
    const labelY = v < 0 ? bottom + 16 : top - 8;
    out += `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(format(v))}</text>`;
    out += `<text x="${cx.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// A line chart with dots and value labels.
export function lineChart(values, { width = 640, height = 300, format = (v) => String(v), axisFormat = format } = {}) {
  const padL = 58;
  const padR = 20;
  const padT = 30;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const nums = values.map(([, v]) => v);
  const max = niceMax(Math.max(...nums));
  const min = Math.min(0, ...nums);
  const span = max - min;
  const x = (i) => padL + (values.length === 1 ? innerW / 2 : (i / (values.length - 1)) * innerW);
  const y = (v) => padT + innerH - ((v - min) / span) * innerH;
  const gridLines = [0, 0.5, 1].map((f) => min + span * f);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" xmlns="http://www.w3.org/2000/svg">`;
  for (const g of gridLines) {
    out += `<line x1="${padL}" y1="${y(g)}" x2="${width - padR}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(g) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(axisFormat(g))}</text>`;
  }
  out += `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1.2"/>`;
  const points = values.map(([, v], i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${TEAL_DARK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach(([label, v], i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5" fill="${AMBER}" stroke="#fff" stroke-width="2"><title>${esc(label)}: ${esc(format(v))}</title></circle>`;
    const above = i % 2 === 0;
    out += `<text x="${x(i).toFixed(1)}" y="${(y(v) + (above ? -12 : 22)).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(format(v))}</text>`;
    out += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// A horizontal "share" bar: parts of a whole, each labelled with its share.
export function shareBar(parts, { width = 640, height = 64 } = {}) {
  const total = parts.reduce((sum, [, v]) => sum + v, 0);
  const colors = [TEAL, AMBER, CORAL, '#7ba7a3', '#c9a86a'];
  let x = 0;
  let bars = '';
  let legend = '';
  parts.forEach(([label, v], i) => {
    const w = (v / total) * width;
    bars += `<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="34" rx="4" fill="${colors[i % colors.length]}"><title>${esc(label)}: ${esc(v)}% of the population</title></rect>`;
    if (w > 46) {
      bars += `<text x="${(x + w / 2).toFixed(1)}" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${esc(v)}%</text>`;
    }
    legend += `<span class="legend-item"><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(label)} — ${esc(v)}%</span>`;
    x += w;
  });
  return `<svg viewBox="0 0 ${width} 40" role="img" aria-label="Shares of the population" xmlns="http://www.w3.org/2000/svg">${bars}</svg><div class="legend">${legend}</div>`;
}

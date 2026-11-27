// NusaStats views: one renderer per route. Each page is built from the figures
// in data.js and the charts in charts.js, so every number on screen traces to a
// named source. Text is written for a visitor looking up the country, not for
// statisticians: what the number is, what changed, and what it means.

import { CHECKED_ON, HEADLINES, INDICATORS, RELEASES, SERIES, SOURCES, sourceById } from './data.js';
import { barChart, lineChart, shareBar } from './charts.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sourceTag(id) {
  const s = sourceById(id);
  return `<span class="src">Source: ${esc(s.name)}</span>`;
}

function chartCard(title, chartHtml, note, sourceId) {
  return `<section class="card chart-card"><h2>${esc(title)}</h2><div class="chart">${chartHtml}</div><p class="note">${esc(note)}</p>${sourceTag(sourceId)}</section>`;
}

function factList(rows) {
  return '<dl class="facts">' + rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('') + '</dl>';
}

function dataTable(headers, rows) {
  const head = headers.map((h) => `<th>${esc(h)}</th>`).join('');
  const body = rows.map((r) => '<tr>' + r.map((c) => `<td>${esc(c)}</td>`).join('') + '</tr>').join('');
  return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function seriesRows(seriesKey, format) {
  return SERIES[seriesKey].values.map(([label, v]) => [String(label), format(v)]);
}

function kpiCard(h) {
  return `<article class="kpi"><p class="kpi-label">${esc(h.label)}</p><p class="kpi-value">${esc(h.value)}</p><p class="kpi-detail">${esc(h.detail)}</p><p class="kpi-change">${esc(h.change)} <span>${esc(h.changeUnit)}</span></p><p class="kpi-src">${esc(sourceById(h.source).name)} · ${h.year}</p></article>`;
}

function intro(title, lede) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p class="lede">${esc(lede)}</p></div>`;
}

function checkedLine() {
  return `<p class="checked">All figures checked against their sources on ${esc(CHECKED_ON)}.</p>`;
}

function overview() {
  const kpis = HEADLINES.map(kpiCard).join('');
  const indicatorRows = INDICATORS.map((row) =>
    `<tr data-topic="${esc(row.topic)}" data-text="${esc((row.indicator + ' ' + row.topic + ' ' + row.value).toLowerCase())}"><td>${esc(row.indicator)}</td><td class="num">${esc(row.value)}</td><td>${row.year}</td><td>${esc(sourceById(row.source).name)}</td></tr>`,
  ).join('');
  const releases = RELEASES.map((r) =>
    `<li><p class="release-date">${esc(r.date)}</p><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></li>`,
  ).join('');
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · Official statistics, in plain language</p>
    <h1>Indonesia in numbers.</h1>
    <p class="lede">How many people live here, how the economy is doing, what prices, jobs and
    living standards look like — every figure with its source and its year, checked
    on ${esc(CHECKED_ON)}.</p>
    <p class="hero-links"><a class="button" href="#/economy">See the economy</a>
    <a class="button ghost" href="#/sources">Where the numbers come from</a></p>
  </section>
  <section class="kpi-grid">${kpis}</section>
  <div class="two-col">
    ${chartCard('The economy keeps growing near 5% a year', barChart(SERIES.gdpGrowth.values, { format: (v) => v.toFixed(2) + '%', axisFormat: (v) => v.toFixed(0) + '%' }), SERIES.gdpGrowth.note, SERIES.gdpGrowth.source)}
    ${chartCard('More people every year', lineChart(SERIES.population.values, { format: (v) => v.toFixed(1) + 'm', axisFormat: (v) => v.toFixed(0) + 'm' }), SERIES.population.note, SERIES.population.source)}
  </div>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="releases">${releases}</ul>
  </section>
  <section class="card">
    <h2>Every indicator on this site</h2>
    <p class="note">Type to filter the table — try “poverty”, “trade” or “school”.</p>
    <p><label class="search-label" for="indicator-search">Filter indicators</label>
    <input id="indicator-search" type="search" placeholder="Filter by word or topic…" autocomplete="off"></p>
    <p class="result-count" id="indicator-count">${INDICATORS.length} indicators</p>
    <div class="table-wrap"><table id="indicator-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${indicatorRows}</tbody>
    </table></div>
    <p><a class="button ghost" href="data.csv" download>Download all figures as CSV</a></p>
  </section>
  ${checkedLine()}`;
}

function population() {
  return `
  ${intro('People', 'Indonesia is the world’s fourth most populous country. 281.6 million people lived here at the end of 2024, and the population is still growing by about 3 million a year — but more slowly than it used to.')}
  <div class="two-col">
    ${chartCard('Population, 2020–2024', barChart(SERIES.population.values, { format: (v) => v.toFixed(1) + 'm', axisFormat: (v) => v.toFixed(0) + 'm' }), SERIES.population.note, SERIES.population.source)}
    <section class="card"><h2>Who lives here</h2>
      ${shareBar([['Children, 0–14', 24.6], ['Working age, 15–64', 68.1], ['Older, 65+', 7.3]])}
      <p class="note">Age shares, 2024. About one Indonesian in four is a child, and about seven in a hundred are 65 or older. The working-age share is the demographic dividend: more earners than dependants.</p>
      ${sourceTag('world-bank')}
    </section>
  </div>
  <section class="card"><h2>The people, in brief</h2>
    ${factList([
      ['Median age', '30.1 years (2024, UN)'],
      ['Children per woman', '2.11 (2024, UN) — near replacement level'],
      ['Living in towns and cities', '58.8% of people (2024, UN)'],
      ['People per square kilometre', '156 (2024, UN)'],
      ['Net migration', '−38,469 people in 2024 — more leave than arrive'],
      ['Largest province', 'West Java, 50.76 million people (mid-2025, BPS)'],
      ['Where people live', 'Java holds 55.65% of the population (BPS, SUPAS 2025)'],
      ['Working-age share', '68.94% of people (BPS, SUPAS 2025)'],
    ])}
  </section>
  <section class="card"><h2>Population by year</h2>
    ${dataTable(['Year', 'Population (million)'], seriesRows('population', (v) => v.toFixed(1)))}
    <p class="note">${esc(SERIES.population.note)}</p>${sourceTag('bps')}
  </section>
  ${checkedLine()}`;
}

function economy() {
  return `
  ${intro('Economy', 'Indonesia is Southeast Asia’s largest economy and the world’s 16th largest by GDP. It grew 5.03% in 2024 and 5.11% in 2025, and the average Indonesian now produces about Rp78.6 million of output a year.')}
  <div class="two-col">
    ${chartCard('Real GDP growth', barChart(SERIES.gdpGrowth.values, { format: (v) => v.toFixed(2) + '%', axisFormat: (v) => v.toFixed(0) + '%' }), SERIES.gdpGrowth.note, SERIES.gdpGrowth.source)}
    ${chartCard('GDP at current prices', barChart(SERIES.gdpNominal.values, { format: (v) => 'Rp' + v.toLocaleString('en-US') + 'tn', axisFormat: (v) => 'Rp' + (v / 1000).toFixed(0) + 'k tn' }), SERIES.gdpNominal.note, SERIES.gdpNominal.source)}
  </div>
  <div class="two-col">
    ${chartCard('Exports of goods', barChart(SERIES.exports.values, { format: (v) => '$' + v.toFixed(1) + 'bn', axisFormat: (v) => '$' + v.toFixed(0) + 'bn' }), SERIES.exports.note, SERIES.exports.source)}
    ${chartCard('Imports of goods', barChart(SERIES.imports.values, { format: (v) => '$' + v.toFixed(1) + 'bn', axisFormat: (v) => '$' + v.toFixed(0) + 'bn' }), SERIES.imports.note, SERIES.imports.source)}
  </div>
  ${chartCard('Trade surplus — still large, but narrowing', barChart(SERIES.tradeBalance.values, { format: (v) => '$' + v.toFixed(1) + 'bn', axisFormat: (v) => '$' + v.toFixed(0) + 'bn' }), SERIES.tradeBalance.note, SERIES.tradeBalance.source)}
  <section class="card"><h2>The economy, in brief</h2>
    ${factList([
      ['GDP per person', 'Rp78.62 million in 2024 — US$4,960.33'],
      ['GDP in US dollars', 'US$1.40 trillion (2024)'],
      ['GDP at purchasing power parity', 'US$4.67 trillion (2024)'],
      ['GNI per capita', 'US$4,910 (2024, World Bank) — upper-middle income'],
      ['Average exchange rate', 'Rp15,855 per US$ (2024)'],
      ['Current account', '−US$8.47 billion in 2024 — a small deficit'],
      ['Biggest exporting province', 'West Java, 14.31% of exports (2024)'],
      ['Growth in 2025', '5.11% — a little faster than 2024'],
    ])}
  </section>
  <section class="card"><h2>Growth by year</h2>
    ${dataTable(['Year', 'Real GDP growth (%)'], seriesRows('gdpGrowth', (v) => v.toFixed(2)))}
    <p class="note">${esc(SERIES.gdpGrowth.note)}</p>${sourceTag('bps')}
  </section>
  ${checkedLine()}`;
}

function prices() {
  return `
  ${intro('Prices', 'Prices rose 1.57% in 2024 — the slowest inflation in years, and comfortably inside Bank Indonesia’s 2.5% ± 1 point target. The spike of 2022, when inflation hit 5.51%, has unwound.')}
  ${chartCard('Consumer price inflation', lineChart(SERIES.inflation.values, { format: (v) => v.toFixed(2) + '%', axisFormat: (v) => v.toFixed(0) + '%' }), SERIES.inflation.note, SERIES.inflation.source)}
  <section class="card"><h2>What the numbers mean</h2>
    ${factList([
      ['Inflation in 2024', '1.57% — inside the 2.5% ± 1 point target'],
      ['Inflation in 2025', '2.92% — back near the middle of the target'],
      ['The 2022 spike', '5.51%, driven by fuel prices and food'],
      ['Who sets the target', 'Bank Indonesia, with the government'],
      ['What it means for a household', 'At 1.57%, something that cost Rp100,000 a year earlier cost about Rp101,570'],
    ])}
  </section>
  <section class="card"><h2>Inflation by year</h2>
    ${dataTable(['Year', 'CPI inflation (%)'], seriesRows('inflation', (v) => v.toFixed(2)))}
    <p class="note">${esc(SERIES.inflation.note)}</p>${sourceTag('bps')}
  </section>
  ${checkedLine()}`;
}

function jobs() {
  return `
  ${intro('Jobs', 'Unemployment has fallen every year since the pandemic: 4.9% in August 2024, down from 6.5% in 2021. About 145 million Indonesians are in work — but most of them, 58%, work informally, without a contract or social protection.')}
  ${chartCard('Open unemployment rate', lineChart(SERIES.unemployment.values, { format: (v) => v.toFixed(1) + '%', axisFormat: (v) => v.toFixed(0) + '%' }), SERIES.unemployment.note, SERIES.unemployment.source)}
  <section class="card"><h2>Work, in brief</h2>
    ${factList([
      ['People in work', '145 million (2024) — up from 91 million in 2001'],
      ['Unemployment, Aug 2024', '4.9% of the labour force'],
      ['Unemployment, Aug 2025', '4.8%'],
      ['Informal workers', '58% of all workers (2024)'],
      ['Women in the labour force', '56.4% of working-age women (2024)'],
      ['Typical pay', 'Median real monthly earnings just above Rp2 million (2024)'],
      ['Peak unemployment', '11.2% in 2005'],
    ])}
  </section>
  <section class="card"><h2>Unemployment by year</h2>
    ${dataTable(['Year (August survey)', 'Unemployment rate (%)'], seriesRows('unemployment', (v) => v.toFixed(1)))}
    <p class="note">${esc(SERIES.unemployment.note)}</p>${sourceTag('bps')}
  </section>
  ${checkedLine()}`;
}

function people() {
  return `
  ${intro('People’s lives', 'Indonesians are living longer, staying in school longer, and fewer are poor. The Human Development Index reached 75.02 in 2024 — “high” by the UN’s bands — and 75.90 in 2025. Poverty fell to 8.07% in March 2026.')}
  <div class="two-col">
    ${chartCard('Human Development Index', lineChart(SERIES.hdi.values, { format: (v) => v.toFixed(2), axisFormat: (v) => v.toFixed(0) }), SERIES.hdi.note, SERIES.hdi.source)}
    ${chartCard('Poverty rate', lineChart(SERIES.poverty.values, { format: (v) => v.toFixed(2) + '%', axisFormat: (v) => v.toFixed(0) + '%' }), SERIES.poverty.note, SERIES.poverty.source)}
  </div>
  <section class="card"><h2>Health and learning, in brief</h2>
    ${factList([
      ['Life expectancy at birth', '74.15 years (2024); 74.47 years (2025)'],
      ['Expected years of schooling', '13.21 years (2024); 13.3 years (2025)'],
      ['Mean years of schooling, age 25+', '8.85 years (2024); 9.07 years (2025)'],
      ['Adjusted real spending per person', 'Rp12,341,000 a year (2024)'],
      ['People in poverty', '22.93 million (March 2026)'],
      ['Poverty line', 'Rp669,235 per person a month (March 2026)'],
      ['Urban poverty', '6.66% (Sep 2024) — rural poverty 11.34%'],
      ['Inequality (Gini ratio)', '0.379 (March 2024) — lower is more equal'],
    ])}
  </section>
  <section class="card"><h2>Life expectancy by year</h2>
    ${dataTable(['Year', 'Life expectancy at birth (years)'], [['2020', '73.37'], ['2021', '73.46'], ['2022', '73.70'], ['2023', '73.93'], ['2024', '74.15']])}
    <p class="note">From the BPS Human Development Index 2024 release: life expectancy rose 0.78 years between 2020 and 2024.</p>${sourceTag('bps-hdi')}
  </section>
  ${checkedLine()}`;
}

function sources() {
  const items = SOURCES.map((s) => `<li><h3>${esc(s.name)}</h3><p>${esc(s.note)}</p><p><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a></p></li>`).join('');
  return `
  ${intro('Sources & method', 'A statistics site is only as good as its sources. Every figure on NusaStats comes from the publications below, and each page names its source next to the number. Nothing here is modelled, forecast or estimated by this site.')}
  <section class="card"><h2>Where every number comes from</h2>
    <ul class="sources">${items}</ul>
  </section>
  <section class="card"><h2>How this site works</h2>
    <ul class="method">
      <li>Figures are copied from the source publication and shown with the year they describe — not the year they were published.</li>
      <li>Where two respected sources disagree — for example BPS counts 281.6 million people at year-end 2024 while the UN counts 283.5 million at mid-year — both are shown and the reason for the gap is explained.</li>
      <li>Series are rounded to one decimal for display; the tables give the same figures the chart shows.</li>
      <li>All figures were last checked against their sources on ${esc(CHECKED_ON)}.</li>
      <li>The whole dataset can be downloaded as a file: <a href="data.csv" download>data.csv</a>.</li>
    </ul>
  </section>
  <section class="card"><h2>About NusaStats</h2>
    <p>NusaStats is an independent site built to make Indonesia’s official statistics easy to find and understand. It is not affiliated with BPS — Statistics Indonesia, the United Nations, the World Bank or Bank Indonesia, and it copies no other site’s brand, text or images. “Nusa” is an old word for island; Indonesia is an archipelago of more than 17,000 of them.</p>
  </section>
  ${checkedLine()}`;
}

export const VIEWS = {
  '/': overview,
  '/population': population,
  '/economy': economy,
  '/prices': prices,
  '/jobs': jobs,
  '/people': people,
  '/sources': sources,
};

export function renderRoute(route) {
  const view = VIEWS[route] ?? VIEWS['/'];
  return view();
}

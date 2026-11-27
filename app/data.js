// NusaStats data: every figure on this site, with its source and the year it
// describes. All figures were checked live against the sources named on
// 27 November 2026. Figures come from BPS — Statistics Indonesia unless a
// second source is named. Nothing here is estimated by this site: where a
// series is rounded for display, the note says so.

export const CHECKED_ON = '27 November 2026';
export const COUNTRY = 'Indonesia';

export const SOURCES = [
  {
    id: 'bps',
    name: 'BPS — Statistics Indonesia',
    url: 'https://www.bps.go.id',
    note: 'National statistical office. Population, GDP, inflation, labour, poverty and HDI releases.',
  },
  {
    id: 'bps-hdi',
    name: 'BPS, Human Development Index 2024',
    url: 'https://www.bps.go.id',
    note: 'HDI 2024 release (Official Statistics News No. 85/11/Th. XXVII, 15 Nov 2024): HDI 75.02, life expectancy 74.15 years, expected schooling 13.21 years, mean schooling 8.85 years.',
  },
  {
    id: 'bps-trade',
    name: 'BPS, Exports and Imports of Indonesia, November 2024 (No. 91/12/Th. XXVII, 16 Dec 2024)',
    url: 'https://www.bps.go.id',
    note: 'Monthly trade release; cumulative January–November 2024 exports US$241.25 billion.',
  },
  {
    id: 'un-wpp',
    name: 'United Nations, World Population Prospects 2024 Revision',
    url: 'https://population.un.org/wpp/',
    note: 'Mid-year population estimates: 283.5 million (2024), median age 30.1, fertility 2.11, urban share 58.8%.',
  },
  {
    id: 'world-bank',
    name: 'World Bank, World Development Indicators',
    url: 'https://data.worldbank.org/country/indonesia',
    note: 'GDP in current US$, GNI per capita, age structure and Gini index, as compiled from national sources.',
  },
  {
    id: 'bi',
    name: 'Bank Indonesia, inflation target corridor',
    url: 'https://www.bi.go.id',
    note: 'CPI inflation target 2.5% ± 1 percentage point for 2024 and 2025.',
  },
  {
    id: 'antara-gdp',
    name: 'ANTARA, “Indonesia’s GDP per capita rises to Rp78.62 million in 2024” (5 Feb 2025)',
    url: 'https://en.antaranews.com',
    note: 'Reports the BPS release: nominal GDP Rp22,138.96 trillion, growth 5.03%, GDP per capita Rp78.62 million (US$4,960.33).',
  },
  {
    id: 'antara-hdi25',
    name: 'ANTARA, “Indonesia’s Human Development Index rose to 75.90 in 2025” (5 Nov 2025)',
    url: 'https://en.antaranews.com',
    note: 'Reports the BPS release: HDI 2025 75.90, life expectancy 74.47 years, mean schooling 9.07 years.',
  },
];

// Headline indicators shown on the home page. `change` is the move from the
// previous year in the same series, in the unit named by `changeUnit`.
export const HEADLINES = [
  { label: 'Population', value: '281.6m', detail: 'people, end of 2024', source: 'bps', year: 2024, change: '+2.9m', changeUnit: 'on 2023' },
  { label: 'Economy (GDP)', value: 'Rp22,139tn', detail: 'nominal, 2024', source: 'bps', year: 2024, change: '+5.03%', changeUnit: 'real growth' },
  { label: 'GDP per person', value: 'Rp78.6m', detail: 'US$4,960 in 2024', source: 'bps', year: 2024, change: '+4.8%', changeUnit: 'on 2023' },
  { label: 'Inflation', value: '1.57%', detail: 'annual, 2024', source: 'bps', year: 2024, change: '−1.04 pp', changeUnit: 'from 2.61% in 2023' },
  { label: 'Unemployment', value: '4.9%', detail: 'open rate, Aug 2024', source: 'bps', year: 2024, change: '−0.4 pp', changeUnit: 'from 5.3% in Aug 2023' },
  { label: 'Poverty rate', value: '8.57%', detail: 'Sep 2024', source: 'bps', year: 2024, change: '−0.46 pp', changeUnit: 'from 9.03% in Mar 2024' },
  { label: 'Human Development Index', value: '75.02', detail: 'high category, 2024', source: 'bps-hdi', year: 2024, change: '+0.63', changeUnit: 'on 74.39 in 2023' },
  { label: 'Life expectancy', value: '74.15 yrs', detail: 'at birth, 2024', source: 'bps-hdi', year: 2024, change: '+0.22 yrs', changeUnit: 'on 2023' },
];

// Yearly series. `values` are [year, value] pairs; `unit` is the axis unit.
export const SERIES = {
  population: {
    title: 'Population of Indonesia',
    unit: 'million people',
    source: 'bps',
    values: [[2020, 270.2], [2021, 272.7], [2022, 275.7], [2023, 278.7], [2024, 281.6]],
    note: 'BPS year-end population. The UN mid-year estimate for 2024 is 283.5 million; the two differ because one counts at year-end and the other at mid-year.',
  },
  gdpGrowth: {
    title: 'Real GDP growth',
    unit: '% per year',
    source: 'bps',
    values: [[2020, -2.07], [2021, 3.7], [2022, 5.31], [2023, 5.05], [2024, 5.03], [2025, 5.11]],
    note: 'Annual change in GDP at constant prices. 2020 is the pandemic contraction; growth has held near 5% since 2022.',
  },
  gdpNominal: {
    title: 'GDP at current prices',
    unit: 'Rp trillion',
    source: 'bps',
    values: [[2023, 20892.4], [2024, 22139.0], [2025, 23821.1]],
    note: 'Nominal GDP. 2024 equals about US$1.40 trillion at the year’s average exchange rate.',
  },
  inflation: {
    title: 'Consumer price inflation',
    unit: '% per year',
    source: 'bps',
    values: [[2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57], [2025, 2.92]],
    note: 'Annual average CPI inflation. Bank Indonesia’s target corridor is 2.5% ± 1 point, so 2024 sat inside it and 2022 sat above it.',
  },
  unemployment: {
    title: 'Open unemployment rate',
    unit: '% of labour force',
    source: 'bps',
    values: [[2021, 6.5], [2022, 5.9], [2023, 5.3], [2024, 4.9], [2025, 4.8]],
    note: 'August survey (Sakernas) each year, rounded to one decimal. The rate peaked at 11.2% in 2005.',
  },
  poverty: {
    title: 'Poverty rate',
    unit: '% of population',
    source: 'bps',
    values: [['Mar 2024', 9.03], ['Sep 2024', 8.57], ['Mar 2025', 8.47], ['Sep 2025', 8.25], ['Mar 2026', 8.07]],
    note: 'Share of people below the national poverty line. In March 2026 that was 22.93 million people; the poverty line was Rp669,235 per person per month.',
  },
  hdi: {
    title: 'Human Development Index',
    unit: 'index, 0–100',
    source: 'bps-hdi',
    values: [[2020, 72.81], [2023, 74.39], [2024, 75.02], [2025, 75.9]],
    note: 'BPS HDI. Above 70 is the “high” category. The 2025 figure (75.90) was released in November 2025.',
  },
  exports: {
    title: 'Exports of goods',
    unit: 'US$ billion',
    source: 'bps',
    values: [[2021, 231.5], [2022, 292.0], [2023, 258.8], [2024, 264.7]],
    note: 'Customs (FOB) merchandise exports. 2024 rose 2.3% on 2023; West Java was the largest exporting province at 14.31% of the total.',
  },
  imports: {
    title: 'Imports of goods',
    unit: 'US$ billion',
    source: 'bps',
    values: [[2021, 196.2], [2022, 237.4], [2023, 221.9], [2024, 233.7]],
    note: 'Customs (CIF) merchandise imports. 2024 rose 5.3% on 2023, faster than exports, so the surplus narrowed.',
  },
  tradeBalance: {
    title: 'Merchandise trade balance',
    unit: 'US$ billion',
    source: 'bps',
    values: [[2021, 35.3], [2022, 54.5], [2023, 37.0], [2024, 31.0]],
    note: 'Exports minus imports of goods. The 2022 surplus of US$54.5 billion is the record in this series.',
  },
};

// The searchable "every indicator" table on the home page.
export const INDICATORS = [
  { indicator: 'Total population', value: '281.6 million', year: 2024, source: 'bps', topic: 'Population' },
  { indicator: 'Population growth', value: '1.08% a year', year: 2025, source: 'bps', topic: 'Population' },
  { indicator: 'Median age', value: '30.1 years', year: 2024, source: 'un-wpp', topic: 'Population' },
  { indicator: 'Fertility rate', value: '2.11 children per woman', year: 2024, source: 'un-wpp', topic: 'Population' },
  { indicator: 'Urban population', value: '58.8% of people', year: 2024, source: 'un-wpp', topic: 'Population' },
  { indicator: 'Population density', value: '156 people per km²', year: 2024, source: 'un-wpp', topic: 'Population' },
  { indicator: 'Working-age share (15–64)', value: '68.9% of people', year: 2025, source: 'bps', topic: 'Population' },
  { indicator: 'Children (0–14)', value: '24.6% of people', year: 2024, source: 'world-bank', topic: 'Population' },
  { indicator: 'Older people (65+)', value: '7.3% of people', year: 2024, source: 'world-bank', topic: 'Population' },
  { indicator: 'Largest province (West Java)', value: '50.76 million people', year: 2025, source: 'bps', topic: 'Population' },
  { indicator: 'Nominal GDP', value: 'Rp22,138.96 trillion', year: 2024, source: 'bps', topic: 'Economy' },
  { indicator: 'GDP in US dollars', value: 'US$1.40 trillion', year: 2024, source: 'world-bank', topic: 'Economy' },
  { indicator: 'GDP at purchasing power parity', value: 'US$4.67 trillion', year: 2024, source: 'world-bank', topic: 'Economy' },
  { indicator: 'Real GDP growth', value: '5.03%', year: 2024, source: 'bps', topic: 'Economy' },
  { indicator: 'GDP per capita', value: 'Rp78.62 million (US$4,960)', year: 2024, source: 'bps', topic: 'Economy' },
  { indicator: 'GNI per capita', value: 'US$4,910', year: 2024, source: 'world-bank', topic: 'Economy' },
  { indicator: 'Exports of goods', value: 'US$264.7 billion', year: 2024, source: 'bps', topic: 'Economy' },
  { indicator: 'Imports of goods', value: 'US$233.7 billion', year: 2024, source: 'bps', topic: 'Economy' },
  { indicator: 'Trade surplus (goods)', value: 'US$31.0 billion', year: 2024, source: 'bps', topic: 'Economy' },
  { indicator: 'Current-account balance', value: '−US$8.47 billion', year: 2024, source: 'world-bank', topic: 'Economy' },
  { indicator: 'Average exchange rate', value: 'Rp15,855 per US$', year: 2024, source: 'world-bank', topic: 'Economy' },
  { indicator: 'Consumer price inflation', value: '1.57%', year: 2024, source: 'bps', topic: 'Prices' },
  { indicator: 'Inflation target (Bank Indonesia)', value: '2.5% ± 1 point', year: 2024, source: 'bi', topic: 'Prices' },
  { indicator: 'Open unemployment rate', value: '4.9%', year: 2024, source: 'bps', topic: 'Jobs' },
  { indicator: 'People in work', value: '145 million', year: 2024, source: 'bps', topic: 'Jobs' },
  { indicator: 'Informal workers', value: '58% of workers', year: 2024, source: 'bps', topic: 'Jobs' },
  { indicator: 'Female labour-force participation', value: '56.4%', year: 2024, source: 'bps', topic: 'Jobs' },
  { indicator: 'Median real monthly earnings', value: 'just above Rp2 million', year: 2024, source: 'bps', topic: 'Jobs' },
  { indicator: 'Poverty rate', value: '8.57%', year: 2024, source: 'bps', topic: 'People' },
  { indicator: 'People in poverty', value: '22.93 million', year: 2026, source: 'bps', topic: 'People' },
  { indicator: 'Poverty line', value: 'Rp669,235 per person a month', year: 2026, source: 'bps', topic: 'People' },
  { indicator: 'Gini ratio (inequality)', value: '0.379', year: 2024, source: 'bps', topic: 'People' },
  { indicator: 'Human Development Index', value: '75.02', year: 2024, source: 'bps-hdi', topic: 'People' },
  { indicator: 'Life expectancy at birth', value: '74.15 years', year: 2024, source: 'bps-hdi', topic: 'People' },
  { indicator: 'Expected years of schooling', value: '13.21 years', year: 2024, source: 'bps-hdi', topic: 'People' },
  { indicator: 'Mean years of schooling (age 25+)', value: '8.85 years', year: 2024, source: 'bps-hdi', topic: 'People' },
];

// Latest releases: what changed most recently, in plain words.
export const RELEASES = [
  { date: '5 Nov 2025', title: 'HDI rises to 75.90 in 2025', text: 'BPS reported the Human Development Index at 75.90, up 0.88 points on 2024, with life expectancy at 74.47 years and mean schooling at 9.07 years.' },
  { date: '5 Aug 2026', title: 'Poverty falls to 8.07% in March 2026', text: 'BPS reported 22.93 million people below the poverty line, down from 8.25% in September 2025. The poverty line was Rp669,235 per person per month.' },
  { date: '5 Feb 2026', title: 'Economy grows 5.11% in 2025', text: 'BPS reported full-year 2025 growth of 5.11%, up from 5.03% in 2024. Nominal GDP reached Rp23,821.1 trillion and GDP per capita Rp83.7 million.' },
  { date: '15 Nov 2024', title: 'HDI 2024: 75.02, life expectancy 74.15 years', text: 'BPS reported the 2024 HDI at 75.02, up 0.63 points on 2023, with expected schooling at 13.21 years and adjusted real spending per person at Rp12,341,000 a year.' },
];

export function sourceById(id) {
  return SOURCES.find((s) => s.id === id) ?? SOURCES[0];
}

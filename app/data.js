// Kira — Malaysia in Numbers: the site's data.
// Every figure below is a published figure from the Department of Statistics
// Malaysia (DOSM), cited with its release in sources.js's companion page.
// Years run 2019-2024 unless a note says otherwise. Nothing here is estimated
// by this site: where DOSM publishes a rounded value, the rounded value is used.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Headline indicators for the overview page (all 2024, DOSM).
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '34.1m', change: '+1.9% on 2023', note: '90.0% citizens, 10.0% non-citizens' },
  { key: 'gdp', label: 'GDP, current prices', value: 'RM1.93t', change: '+5.1% real growth', note: 'RM1.65t at constant 2015 prices' },
  { key: 'gni', label: 'GNI per capita', value: 'RM54,793', change: '+3.5% on 2023', note: '2023: RM52,942' },
  { key: 'cpi', label: 'Inflation (CPI)', value: '1.8%', change: 'down from 2.5% in 2023', note: 'Annual average, 2024' },
  { key: 'unemployment', label: 'Unemployment rate', value: '3.2%', change: 'down from 3.4% in 2023', note: 'Labour force 16.9m people' },
  { key: 'trade', label: 'Trade surplus', value: 'RM139.1b', change: '27th straight year', note: 'Total trade RM2.88t, +9.2%' },
];

// Population, millions (DOSM Current Population Estimates, mid-year).
export const POPULATION = {
  years: YEARS,
  values: [32.52, 32.37, 32.58, 32.70, 33.40, 34.06],
  unit: 'million people',
  source: 'DOSM, Current Population Estimates, Malaysia, 2024',
};

// Real GDP growth, % year on year (DOSM Gross Domestic Product).
export const GDP_GROWTH = {
  years: YEARS,
  values: [4.4, -5.5, 3.3, 8.7, 3.5, 5.1],
  unit: '%',
  source: 'DOSM, Gross Domestic Product 2024',
};

// Nominal GDP, RM billion at current prices (DOSM Gross Domestic Product).
export const GDP_NOMINAL = {
  years: YEARS,
  values: [1512.7, 1418.5, 1553.2, 1796.7, 1822.9, 1929.9],
  unit: 'RM billion',
  source: 'DOSM, Gross Domestic Product 2024',
};

// GDP by kind of economic activity, share of GDP 2024 (DOSM).
// Services + Manufacturing = 82.5% of GDP, as DOSM reports.
export const GDP_SECTORS = [
  { name: 'Services', share: 59.5 },
  { name: 'Manufacturing', share: 23.0 },
  { name: 'Agriculture', share: 6.4 },
  { name: 'Mining & quarrying', share: 6.3 },
  { name: 'Construction', share: 4.0 },
  { name: 'Import duties', share: 0.8 },
];

// Consumer Price Index inflation, % year on year (DOSM CPI).
export const CPI = {
  years: YEARS,
  values: [0.7, -1.2, 2.5, 3.3, 2.5, 1.8],
  unit: '%',
  source: 'DOSM, Consumer Price Index, Malaysia, 2024',
};

// Unemployment rate, % (DOSM Labour Force Survey).
export const UNEMPLOYMENT = {
  years: YEARS,
  values: [3.3, 4.5, 4.6, 3.9, 3.4, 3.2],
  unit: '%',
  source: 'DOSM, Labour Force Survey / State Socioeconomic Report 2025',
};

// External trade, RM billion (DOSM External Trade Statistics).
export const TRADE = {
  years: [2021, 2022, 2023, 2024],
  exports: [1241.0, 1550.0, 1426.2, 1509.3],
  imports: [987.3, 1294.0, 1211.0, 1370.2],
  source: 'DOSM, External Trade Statistics, Malaysia, 2024',
};

// Citizens by ethnic group, share of citizens 2024 (DOSM).
export const ETHNIC = [
  { name: 'Bumiputera', share: 70.1 },
  { name: 'Chinese', share: 22.6 },
  { name: 'Indian', share: 6.6 },
  { name: 'Others', share: 0.7 },
];

// States and federal territories, 2024 (DOSM Current Population Estimates
// 2024 and GDP by State 2024). Population in thousands; density per sq km;
// sex ratio is males per 100 females; median age in years. GDP per capita is
// shown only for the five states DOSM lists above the national level.
export const STATES = [
  { name: 'Selangor', capital: 'Shah Alam', pop: 7363.4, growth: 2.1, density: 927, sexRatio: 115, medianAge: 33.3, gdpPc: 65907 },
  { name: 'Johor', capital: 'Johor Bahru', pop: 4186.3, growth: 1.9, density: 218, sexRatio: 116, medianAge: 30.6, gdpPc: null },
  { name: 'Sabah', capital: 'Kota Kinabalu', pop: 3742.2, growth: 4.0, density: 51, sexRatio: 109, medianAge: 27.4, gdpPc: null },
  { name: 'Perak', capital: 'Ipoh', pop: 2569.6, growth: 1.1, density: 122, sexRatio: 110, medianAge: 31.8, gdpPc: null },
  { name: 'Sarawak', capital: 'Kuching', pop: 2518.1, growth: 0.6, density: 20, sexRatio: 107, medianAge: 32.3, gdpPc: 73426 },
  { name: 'Kedah', capital: 'Alor Setar', pop: 2217.5, growth: 1.3, density: 233, sexRatio: 104, medianAge: 29.3, gdpPc: null },
  { name: 'W.P. Kuala Lumpur', capital: 'Kuala Lumpur', pop: 2067.5, growth: 3.0, density: 8518, sexRatio: 117, medianAge: 35.3, gdpPc: 136365 },
  { name: 'Kelantan', capital: 'Kota Bharu', pop: 1888.5, growth: 1.5, density: 126, sexRatio: 101, medianAge: 25.6, gdpPc: null },
  { name: 'Pulau Pinang', capital: 'George Town', pop: 1809.4, growth: 1.6, density: 1746, sexRatio: 105, medianAge: 33.2, gdpPc: 76033 },
  { name: 'Pahang', capital: 'Kuantan', pop: 1668.2, growth: 1.5, density: 46, sexRatio: 114, medianAge: 29.7, gdpPc: null },
  { name: 'Terengganu', capital: 'Kuala Terengganu', pop: 1233.9, growth: 1.8, density: 95, sexRatio: 106, medianAge: 27.1, gdpPc: null },
  { name: 'Negeri Sembilan', capital: 'Seremban', pop: 1240.1, growth: 1.2, density: 185, sexRatio: 108, medianAge: 30.9, gdpPc: null },
  { name: 'Melaka', capital: 'Melaka City', pop: 1047.1, growth: 1.8, density: 596, sexRatio: 113, medianAge: 30.5, gdpPc: null },
  { name: 'Perlis', capital: 'Kangar', pop: 296.8, growth: 1.3, density: 364, sexRatio: 99, medianAge: 29.8, gdpPc: null },
  { name: 'W.P. Labuan', capital: 'Victoria', pop: 99.5, growth: 1.8, density: 1082, sexRatio: null, medianAge: null, gdpPc: 87003 },
  { name: 'W.P. Putrajaya', capital: 'Putrajaya', pop: 120.3, growth: 1.2, density: 2440, sexRatio: 98, medianAge: 27.7, gdpPc: null },
];

export const NATIONAL = {
  population: 34.06, // million
  gdpPerCapita: 56734,
  areaSqKm: 330345,
  medianIncome2022: 6338, // RM per month, HIES 2022
  poverty2024: 5.1, // %, down from 6.2% in 2022
  lfpr2024: 70.6, // %
};

// Trade facts that need no invented partner values (DOSM).
export const TRADE_FACTS = [
  { label: 'Total trade 2024', value: 'RM2.88 trillion', note: '+9.2% on 2023, an all-time high' },
  { label: 'Exports 2024', value: 'RM1,509.3 billion', note: '+5.8%; above RM1t for a fourth straight year' },
  { label: 'Imports 2024', value: 'RM1,370.2 billion', note: '+13.1%; above RM1t for a third straight year' },
  { label: 'Trade surplus 2024', value: 'RM139.1 billion', note: 'Surplus every year since 1998 — 27 years' },
  { label: 'Largest trading partner', value: 'China', note: 'Largest partner for a 16th consecutive year' },
  { label: 'ASEAN share of trade', value: '26.5%', note: 'ASEAN is Malaysia’s largest regional bloc partner' },
];

// Search index: short phrases visitors type, each pointing at a route.
export const SEARCH_INDEX = [
  { terms: 'population people citizens residents how many', label: 'Population — 34.1 million people', route: '#/population' },
  { terms: 'gdp economy growth nominal per capita', label: 'Economy — GDP RM1.93 trillion, +5.1%', route: '#/economy' },
  { terms: 'inflation cpi prices cost of living', label: 'Prices & jobs — inflation 1.8%', route: '#/prices' },
  { terms: 'unemployment jobs labour force lfpr employment', label: 'Prices & jobs — unemployment 3.2%', route: '#/prices' },
  { terms: 'exports imports trade surplus china asean', label: 'Trade — RM2.88 trillion total trade', route: '#/trade' },
  { terms: 'states selangor johor sabah sarawak penang kl', label: 'States — population by state', route: '#/states' },
  { terms: 'income household median poverty', label: 'Prices & jobs — median income RM6,338 (2022)', route: '#/prices' },
  { terms: 'sources dosm where data from methodology', label: 'Sources & methods', route: '#/sources' },
  { terms: 'sectors services manufacturing agriculture mining', label: 'Economy — GDP by sector', route: '#/economy' },
  { terms: 'ethnic bumiputera chinese indian', label: 'Population — who lives in Malaysia', route: '#/population' },
];

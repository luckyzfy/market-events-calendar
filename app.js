const categories = {
  economics: { label: "Inflation & Economic Data", short: "Economics" },
  fed: { label: "Federal Reserve", short: "Fed" },
  earnings: { label: "Earnings", short: "Earnings" },
  mechanical: { label: "Technical / Mechanics Dates", short: "Technical / Mechanics" },
  geopolitics: { label: "Geopolitics & War Risk", short: "Geopolitics" }
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const defaultCompanies = [
  { ticker: "GOOGL", name: "Alphabet", lens: "Cloud capex, Search AI demand, YouTube ads" },
  { ticker: "AMZN", name: "Amazon", lens: "AWS growth, retail margin, AI infrastructure capex" },
  { ticker: "MSFT", name: "Microsoft", lens: "Azure AI, Copilot adoption, data center spend" },
  { ticker: "META", name: "Meta Platforms", lens: "Ad growth, AI infrastructure, Reality Labs burn" },
  { ticker: "ORCL", name: "Oracle", lens: "OCI backlog, cloud database, AI training demand" },
  { ticker: "IBM", name: "IBM", lens: "Consulting demand, hybrid cloud, enterprise AI" },
  { ticker: "MU", name: "Micron", lens: "HBM, DRAM/NAND pricing, AI server memory" },
  { ticker: "SNDK", name: "SanDisk", lens: "NAND pricing and storage cycle" },
  { ticker: "INTC", name: "Intel", lens: "Foundry progress, PC/server demand, AI chips" },
  { ticker: "NVDA", name: "NVIDIA", lens: "Data center revenue, hyperscaler demand, supply" },
  { ticker: "NOK", name: "Nokia", lens: "Telecom capex, network equipment demand" }
];

const companyDirectory = [
  ...defaultCompanies,
  { ticker: "AMD", name: "Advanced Micro Devices", lens: "AI GPUs, server CPU share, data center demand", nextEarnings: "2026-08-04" },
  { ticker: "AVGO", name: "Broadcom", lens: "AI networking, custom silicon, VMware cash flow", nextEarnings: "2026-09-03" },
  { ticker: "TSM", name: "Taiwan Semiconductor", lens: "AI accelerator foundry demand, leading-edge capacity", nextEarnings: "2026-07-16" },
  { ticker: "ASML", name: "ASML", lens: "EUV demand, foundry capex, memory capex recovery", nextEarnings: "2026-07-15" },
  { ticker: "ARM", name: "Arm Holdings", lens: "AI edge licensing, data center CPU adoption", nextEarnings: "2026-08-05" },
  { ticker: "AAPL", name: "Apple", lens: "Device demand, services, AI upgrade cycle", nextEarnings: "2026-07-30" },
  { ticker: "TSLA", name: "Tesla", lens: "EV demand, autonomy, energy storage margin", nextEarnings: "2026-07-22" },
  { ticker: "DELL", name: "Dell Technologies", lens: "AI server orders, enterprise refresh cycle", nextEarnings: "2026-08-27" },
  { ticker: "SMCI", name: "Super Micro Computer", lens: "AI server demand, margin, supply chain execution", nextEarnings: "2026-08-04" },
  { ticker: "PLTR", name: "Palantir", lens: "Commercial AI platform adoption, government growth", nextEarnings: "2026-08-03" },
  { ticker: "CRM", name: "Salesforce", lens: "Enterprise software demand, AI agent monetization", nextEarnings: "2026-08-26" },
  { ticker: "ADBE", name: "Adobe", lens: "Creative AI adoption, enterprise software demand", nextEarnings: "2026-09-10" }
];

const eventTemplates = [
  { key: "cpi", label: "Next CPI inflation report", category: "economics", match: ["CPI -"], sentiment: "neutral", title: "CPI note", impact: "high" },
  { key: "ppi", label: "Next PPI producer inflation report", category: "economics", match: ["PPI -"], sentiment: "neutral", title: "PPI note", impact: "high" },
  { key: "jobs", label: "Next jobs report", category: "economics", match: ["Employment Situation"], sentiment: "neutral", title: "Jobs report note", impact: "high" },
  { key: "pce", label: "Next GDP / PCE update", category: "economics", match: ["GDP", "Personal Income/Outlays"], sentiment: "neutral", title: "GDP / PCE note", impact: "high" },
  { key: "fomc", label: "Next Fed decision", category: "fed", match: ["FOMC decision"], sentiment: "neutral", title: "Fed decision note", impact: "high" },
  { key: "minutes", label: "Next Fed minutes", category: "fed", match: ["FOMC minutes"], sentiment: "neutral", title: "Fed minutes note", impact: "medium" },
  { key: "monthly-options", label: "Next monthly options expiration", category: "mechanical", match: ["Monthly options expiration"], sentiment: "mixed", title: "Options expiration note", impact: "medium" },
  { key: "triple-witching", label: "Next triple witching", category: "mechanical", match: ["Triple witching"], sentiment: "mixed", title: "Triple witching note", impact: "high" },
  { key: "geopolitics", label: "Geopolitics / war-risk note", category: "geopolitics", match: [], sentiment: "negative", title: "Geopolitics risk note", impact: "medium" }
];

const seedEvents = [
  {
    id: "jobs-2026-06",
    date: "2026-06-05",
    title: "Employment Situation - May result",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "result",
    summary: "Payrolls rose 172,000 and unemployment stayed at 4.3%. Growth looked steady, but not hot enough to erase Fed caution.",
    takeaways: [
      "Labor demand remained resilient, with gains in leisure and hospitality, local government, and health care.",
      "Average hourly earnings rose 0.3% month over month and 3.4% year over year.",
      "For VOO/QQQ: growth support was constructive, but wage firmness kept rate-cut enthusiasm contained."
    ],
    source: "https://www.bls.gov/news.release/empsit.nr0.htm"
  },
  {
    id: "cpi-2026-06",
    date: "2026-06-10",
    title: "CPI - May result",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "mixed",
    status: "result",
    summary: "Headline CPI rose 0.5% month over month and 4.2% year over year. Core CPI was cooler at 0.2%, while energy carried much of the headline pressure.",
    takeaways: [
      "Energy was the dominant inflation pressure, especially gasoline.",
      "Core CPI rising 0.2% helped the quality of the report, but headline inflation stayed uncomfortable.",
      "For SOXL/QQQ: mixed setup. Lower core is supportive, but oil-linked inflation can keep yields jumpy."
    ],
    source: "https://www.bls.gov/news.release/cpi.nr0.htm"
  },
  {
    id: "ppi-2026-06",
    date: "2026-06-11",
    title: "PPI - May result",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "negative",
    status: "result",
    summary: "Final demand PPI rose 1.1% month over month and 6.5% year over year. Goods and energy were the main pressure points.",
    takeaways: [
      "Final demand goods rose 2.8%, with energy up 10.7%.",
      "Core final demand less food, energy, and trade services rose 0.8%, a hot signal for pipeline inflation.",
      "For equities: a negative rate-sensitivity signal, especially for high-duration tech."
    ],
    source: "https://www.bls.gov/news.release/ppi.nr0.htm"
  },
  {
    id: "fomc-2026-06",
    date: "2026-06-17",
    title: "FOMC decision - June result",
    category: "fed",
    time: "2:00 PM ET",
    impact: "high",
    sentiment: "negative",
    status: "result",
    summary: "The Fed held the target range at 3.50% to 3.75% and emphasized elevated inflation tied partly to energy supply shocks.",
    takeaways: [
      "The statement kept a price-stability message front and center.",
      "The Fed described economic activity as solid despite uncertainty related to Middle East conflict.",
      "For QQQ/SOXL: the hold itself was expected, but the inflation language was hawkish."
    ],
    source: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260617a.htm"
  },
  {
    id: "jobs-2026-07-02",
    date: "2026-07-02",
    title: "Employment Situation - June",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Jobs, unemployment, wage growth, and revisions. Watch whether labor strength gives the Fed more room to stay restrictive.",
    takeaways: ["Focus on payroll trend, unemployment rate, average hourly earnings, and prior-month revisions."],
    source: "https://www.bls.gov/schedule/news_release/empsit.htm"
  },
  {
    id: "trade-2026-07-07",
    date: "2026-07-07",
    title: "U.S. International Trade - May",
    category: "economics",
    time: "8:30 AM ET",
    impact: "medium",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Trade balance can affect GDP tracking and dollar-sensitive sectors.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "cpi-2026-07-14",
    date: "2026-07-14",
    title: "CPI - June",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Main inflation print. Watch headline versus core and how much oil/gas is driving the gap.",
    takeaways: ["Prep: compare core services, shelter, used cars, gasoline, and market-implied rate expectations."],
    source: "https://www.bls.gov/schedule/news_release/cpi.htm"
  },
  {
    id: "ppi-2026-07-15",
    date: "2026-07-15",
    title: "PPI - June",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Pipeline inflation print. Useful for judging whether producer costs are feeding into CPI/PCE.",
    source: "https://www.bls.gov/schedule/news_release/ppi.htm"
  },
  {
    id: "fomc-2026-07-29",
    date: "2026-07-29",
    title: "FOMC decision",
    category: "fed",
    time: "2:00 PM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Rate decision and press conference. Watch wording on inflation persistence, oil, labor, and financial conditions.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "gdp-pce-2026-07-30",
    date: "2026-07-30",
    title: "GDP advance Q2 and Personal Income/Outlays",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "GDP growth and PCE inflation land together. This is a major macro checkpoint for VOO and QQQ.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "jobs-2026-08-07",
    date: "2026-08-07",
    title: "Employment Situation - July",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Jobs report and wage data for July.",
    source: "https://www.bls.gov/schedule/news_release/empsit.htm"
  },
  {
    id: "cpi-2026-08-12",
    date: "2026-08-12",
    title: "CPI - July",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Inflation checkpoint before the September Fed meeting.",
    source: "https://www.bls.gov/schedule/news_release/cpi.htm"
  },
  {
    id: "ppi-2026-08-13",
    date: "2026-08-13",
    title: "PPI - July",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Producer inflation and margin-pressure signal.",
    source: "https://www.bls.gov/schedule/news_release/ppi.htm"
  },
  {
    id: "fomc-minutes-2026-08-19",
    date: "2026-08-19",
    title: "FOMC minutes - July meeting",
    category: "fed",
    time: "2:00 PM ET",
    impact: "medium",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Minutes are usually released three weeks after the policy decision. Watch disagreement and inflation-risk wording.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "gdp-pce-2026-08-26",
    date: "2026-08-26",
    title: "GDP second estimate and Personal Income/Outlays",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Growth revision and PCE inflation update.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "jobs-2026-09-04",
    date: "2026-09-04",
    title: "Employment Situation - August",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Labor-market checkpoint before September FOMC.",
    source: "https://www.bls.gov/schedule/news_release/empsit.htm"
  },
  {
    id: "ppi-2026-09-10",
    date: "2026-09-10",
    title: "PPI - August",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Producer inflation before CPI.",
    source: "https://www.bls.gov/schedule/news_release/ppi.htm"
  },
  {
    id: "cpi-2026-09-11",
    date: "2026-09-11",
    title: "CPI - August",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Last CPI before the September FOMC decision.",
    source: "https://www.bls.gov/schedule/news_release/cpi.htm"
  },
  {
    id: "fomc-2026-09-16",
    date: "2026-09-16",
    title: "FOMC decision with projections",
    category: "fed",
    time: "2:00 PM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Decision, dot plot, economic projections, and press conference.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "gdp-pce-2026-09-30",
    date: "2026-09-30",
    title: "GDP third estimate and Personal Income/Outlays",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Final Q2 GDP estimate and August PCE inflation.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "jobs-2026-10-02",
    date: "2026-10-02",
    title: "Employment Situation - September",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Jobs and wage data.",
    source: "https://www.bls.gov/schedule/news_release/empsit.htm"
  },
  {
    id: "fomc-minutes-2026-10-07",
    date: "2026-10-07",
    title: "FOMC minutes - September meeting",
    category: "fed",
    time: "2:00 PM ET",
    impact: "medium",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Minutes following the September projection meeting.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "cpi-2026-10-14",
    date: "2026-10-14",
    title: "CPI - September",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Inflation print for September.",
    source: "https://www.bls.gov/schedule/news_release/cpi.htm"
  },
  {
    id: "ppi-2026-10-15",
    date: "2026-10-15",
    title: "PPI - September",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Producer inflation for September.",
    source: "https://www.bls.gov/schedule/news_release/ppi.htm"
  },
  {
    id: "fomc-2026-10-28",
    date: "2026-10-28",
    title: "FOMC decision",
    category: "fed",
    time: "2:00 PM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Rate decision and press conference.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "gdp-pce-2026-10-29",
    date: "2026-10-29",
    title: "GDP advance Q3 and Personal Income/Outlays",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Q3 growth and September PCE inflation.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "jobs-2026-11-06",
    date: "2026-11-06",
    title: "Employment Situation - October",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Labor-market report.",
    source: "https://www.bls.gov/schedule/news_release/empsit.htm"
  },
  {
    id: "cpi-2026-11-10",
    date: "2026-11-10",
    title: "CPI - October",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Inflation print for October.",
    source: "https://www.bls.gov/schedule/news_release/cpi.htm"
  },
  {
    id: "ppi-2026-11-13",
    date: "2026-11-13",
    title: "PPI - October",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Producer inflation for October.",
    source: "https://www.bls.gov/schedule/news_release/ppi.htm"
  },
  {
    id: "fomc-minutes-2026-11-18",
    date: "2026-11-18",
    title: "FOMC minutes - October meeting",
    category: "fed",
    time: "2:00 PM ET",
    impact: "medium",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Minutes from the October meeting.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "gdp-pce-2026-11-25",
    date: "2026-11-25",
    title: "GDP second estimate and Personal Income/Outlays",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Q3 growth revision and October PCE inflation.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "jobs-2026-12-04",
    date: "2026-12-04",
    title: "Employment Situation - November",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Labor-market report ahead of December FOMC.",
    source: "https://www.bls.gov/schedule/news_release/empsit.htm"
  },
  {
    id: "fomc-2026-12-09",
    date: "2026-12-09",
    title: "FOMC decision with projections",
    category: "fed",
    time: "2:00 PM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Decision, dot plot, economic projections, and press conference.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  },
  {
    id: "cpi-2026-12-10",
    date: "2026-12-10",
    title: "CPI - November",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Inflation print one day after the December Fed decision.",
    source: "https://www.bls.gov/schedule/news_release/cpi.htm"
  },
  {
    id: "ppi-2026-12-15",
    date: "2026-12-15",
    title: "PPI - November",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Producer inflation for November.",
    source: "https://www.bls.gov/schedule/news_release/ppi.htm"
  },
  {
    id: "gdp-pce-2026-12-23",
    date: "2026-12-23",
    title: "GDP third estimate and Personal Income/Outlays",
    category: "economics",
    time: "8:30 AM ET",
    impact: "high",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Final Q3 GDP estimate and November PCE inflation.",
    source: "https://www.bea.gov/news/schedule"
  },
  {
    id: "fomc-minutes-2026-12-30",
    date: "2026-12-30",
    title: "FOMC minutes - December meeting",
    category: "fed",
    time: "2:00 PM ET",
    impact: "medium",
    sentiment: "neutral",
    status: "scheduled",
    summary: "Minutes from the December projection meeting.",
    source: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  }
];

const earningsSeeds = [
  ["2026-07-16", "NOK", "Nokia", "Estimated Q2 earnings window", "Telco capex, network demand, gross margin, order commentary"],
  ["2026-07-22", "IBM", "IBM", "Estimated Q2 earnings window", "Consulting bookings, software growth, free cash flow, AI client demand"],
  ["2026-07-24", "INTC", "Intel", "Estimated Q2 earnings window", "Foundry losses, server CPU share, AI accelerator roadmap, gross margin"],
  ["2026-07-29", "GOOGL", "Alphabet", "Estimated Q2 earnings window", "Google Cloud growth, capex, AI search monetization, ad demand"],
  ["2026-07-29", "META", "Meta Platforms", "Estimated Q2 earnings window", "Ad growth, AI capex, engagement, Reality Labs spending"],
  ["2026-07-30", "MSFT", "Microsoft", "Estimated fiscal Q4 earnings window", "Azure AI growth, Copilot adoption, commercial bookings, capex"],
  ["2026-07-30", "AMZN", "Amazon", "Estimated Q2 earnings window", "AWS growth, AI demand, retail margin, fulfillment costs"],
  ["2026-08-13", "SNDK", "SanDisk", "Estimated earnings window", "NAND pricing, enterprise SSD demand, inventory normalization"],
  ["2026-08-26", "NVDA", "NVIDIA", "Estimated fiscal Q2 earnings window", "Data center revenue, gross margin, supply constraints, hyperscaler orders"],
  ["2026-09-10", "ORCL", "Oracle", "Estimated fiscal Q1 earnings window", "OCI growth, remaining performance obligations, AI training demand"],
  ["2026-09-23", "MU", "Micron", "Estimated fiscal Q4 earnings window", "HBM supply, DRAM pricing, NAND recovery, capex"]
].map(([date, ticker, name, title, watch], index) => ({
  id: `earnings-seed-${ticker}-${index}`,
  date,
  title: `${ticker} earnings - ${title}`,
  category: "earnings",
  time: "After close / TBA",
  impact: ["NVDA", "MSFT", "AMZN", "GOOGL", "META", "MU"].includes(ticker) ? "high" : "medium",
  sentiment: "neutral",
  status: "estimate",
  estimate: true,
  tickers: [ticker],
  summary: `${name} earnings date is an editable estimate until confirmed by investor relations.`,
  takeaways: [`AI demand lens: ${watch}.`]
}));

let current = getTodayParts();
let selectedDate = toISO(current.year, current.month, current.day);
let activeCategories = new Set(Object.keys(categories));
let query = "";

const customEventsKey = "marketCalendar.customEvents.v1";
const customCompaniesKey = "marketCalendar.customCompanies.v1";

const els = {
  prevMonth: document.querySelector("#prevMonth"),
  nextMonth: document.querySelector("#nextMonth"),
  todayButton: document.querySelector("#todayButton"),
  monthSelect: document.querySelector("#monthSelect"),
  yearInput: document.querySelector("#yearInput"),
  calendarTitle: document.querySelector("#calendarTitle"),
  calendarGrid: document.querySelector("#calendarGrid"),
  categoryFilters: document.querySelector("#categoryFilters"),
  searchInput: document.querySelector("#searchInput"),
  selectedDateLabel: document.querySelector("#selectedDateLabel"),
  selectedCount: document.querySelector("#selectedCount"),
  selectedEvents: document.querySelector("#selectedEvents"),
  companyForm: document.querySelector("#companyForm"),
  eventForm: document.querySelector("#eventForm"),
  eventTemplate: document.querySelector('#eventForm select[name="template"]'),
  eventDate: document.querySelector('#eventForm input[name="date"]'),
  companySuggestions: document.querySelector("#companySuggestions"),
  companyLookupNote: document.querySelector("#companyLookupNote"),
  eventLookupNote: document.querySelector("#eventLookupNote"),
  watchlist: document.querySelector("#watchlist"),
  monthRiskLabel: document.querySelector("#monthRiskLabel"),
  monthRiskCount: document.querySelector("#monthRiskCount"),
  monthRiskText: document.querySelector("#monthRiskText"),
  nextWindowCount: document.querySelector("#nextWindowCount"),
  resetButton: document.querySelector("#resetButton"),
  pulseCanvas: document.querySelector("#pulseCanvas")
};

function init() {
  monthNames.forEach((name, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = name;
    els.monthSelect.appendChild(option);
  });

  Object.entries(categories).forEach(([key, category]) => {
    const row = document.createElement("label");
    row.className = "filter-row";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = true;
    input.dataset.category = key;
    input.addEventListener("change", () => {
      if (input.checked) activeCategories.add(key);
      else activeCategories.delete(key);
      render();
    });
    const label = document.createElement("span");
    label.className = "filter-name";
    label.innerHTML = `<span><span class="category-swatch category-${key}"></span>${category.short}</span><span data-filter-count="${key}">0</span>`;
    row.append(input, label);
    els.categoryFilters.appendChild(row);
  });

  companyDirectory.forEach((company) => {
    const option = document.createElement("option");
    option.value = `${company.ticker} - ${company.name}`;
    els.companySuggestions.appendChild(option);
  });

  eventTemplates.forEach((template) => {
    const option = document.createElement("option");
    option.value = template.key;
    option.textContent = template.label;
    els.eventTemplate.appendChild(option);
  });

  els.prevMonth.addEventListener("click", () => shiftMonth(-1));
  els.nextMonth.addEventListener("click", () => shiftMonth(1));
  els.todayButton.addEventListener("click", goToday);
  els.monthSelect.addEventListener("change", () => {
    current.month = Number(els.monthSelect.value);
    render();
  });
  els.yearInput.addEventListener("change", () => {
    current.year = Number(els.yearInput.value);
    render();
  });
  els.searchInput.addEventListener("input", () => {
    query = els.searchInput.value.trim().toLowerCase();
    render();
  });
  els.companyForm.addEventListener("submit", handleCompanySubmit);
  els.eventForm.addEventListener("submit", handleEventSubmit);
  els.resetButton.addEventListener("click", resetLocalData);

  setDefaultFormDates();
  render();
}

function allEvents() {
  return [
    ...seedEvents,
    ...earningsSeeds,
    ...mechanicalEventsForYear(current.year),
    ...loadCustomEvents()
  ].sort((a, b) => a.date.localeCompare(b.date) || (a.time || "").localeCompare(b.time || ""));
}

function visibleEvents() {
  return allEvents().filter((event) => {
    if (!activeCategories.has(event.category)) return false;
    if (!query) return true;
    const haystack = [
      event.title,
      event.summary,
      event.time,
      event.status,
      event.sentiment,
      categories[event.category]?.label,
      ...(event.tickers || []),
      ...(event.takeaways || [])
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  });
}

function render() {
  els.monthSelect.value = String(current.month);
  els.yearInput.value = String(current.year);
  els.calendarTitle.textContent = `${monthNames[current.month]} ${current.year}`;
  els.monthRiskLabel.textContent = `${monthNames[current.month]} ${current.year}`;

  renderCalendar();
  renderSelectedDay();
  renderWatchlist();
  renderCountsAndPulse();
}

function renderCalendar() {
  els.calendarGrid.replaceChildren();
  const first = new Date(current.year, current.month, 1);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());
  const today = getTodayParts();
  const todayISO = toISO(today.year, today.month, today.day);
  const events = visibleEvents();

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const iso = toISO(date.getFullYear(), date.getMonth(), date.getDate());
    const dayEvents = events.filter((event) => event.date === iso);

    const cell = document.createElement("div");
    cell.className = "day-cell";
    if (date.getMonth() !== current.month) cell.classList.add("outside");
    if (iso === todayISO) cell.classList.add("today");
    if (iso === selectedDate) cell.classList.add("selected");

    const dayButton = document.createElement("button");
    dayButton.type = "button";
    dayButton.className = "day-button";
    dayButton.addEventListener("click", () => {
      selectedDate = iso;
      render();
    });

    const number = document.createElement("span");
    number.textContent = String(date.getDate());
    const count = document.createElement("span");
    count.className = "day-count";
    count.textContent = dayEvents.length ? String(dayEvents.length) : "";
    dayButton.append(number, count);

    const list = document.createElement("div");
    list.className = "event-list";
    dayEvents.slice(0, 4).forEach((event) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `event-pill category-${event.category}`;
      pill.title = event.title;
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        selectedDate = event.date;
        render();
      });
      const dot = document.createElement("span");
      dot.className = "event-dot";
      const title = document.createElement("span");
      title.textContent = compactTitle(event);
      pill.append(dot, title);
      list.appendChild(pill);
    });
    if (dayEvents.length > 4) {
      const more = document.createElement("span");
      more.className = "more-pill";
      more.textContent = `+${dayEvents.length - 4} more`;
      list.appendChild(more);
    }

    cell.append(dayButton, list);
    els.calendarGrid.appendChild(cell);
  }
}

function renderSelectedDay() {
  const events = visibleEvents().filter((event) => event.date === selectedDate);
  els.selectedDateLabel.textContent = formatLongDate(selectedDate);
  els.selectedCount.textContent = String(events.length);
  els.selectedEvents.replaceChildren();

  if (!events.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No visible events for this day.";
    els.selectedEvents.appendChild(empty);
    return;
  }

  events.forEach((event) => {
    const card = document.createElement("article");
    card.className = "detail-card";

    const heading = document.createElement("h3");
    heading.textContent = event.title;

    const meta = document.createElement("div");
    meta.className = "detail-meta";
    meta.append(
      makeTag(categories[event.category]?.short || event.category, `sentiment-dot category-${event.category}`),
      makeTag(event.time || "TBA"),
      makeTag(capitalize(event.impact || "medium")),
      makeTag(capitalize(event.status || "scheduled")),
      makeTag(capitalize(event.sentiment || "neutral"), `sentiment-dot sentiment-${event.sentiment || "neutral"}`)
    );
    if (event.estimate) meta.append(makeTag("Date estimate"));

    const summary = document.createElement("p");
    summary.textContent = event.summary || "";

    card.append(heading, meta, summary);

    if (event.takeaways?.length) {
      const list = document.createElement("ul");
      event.takeaways.forEach((takeaway) => {
        const item = document.createElement("li");
        item.textContent = takeaway;
        list.appendChild(item);
      });
      card.appendChild(list);
    }

    if (event.source) {
      const source = document.createElement("p");
      const link = document.createElement("a");
      link.href = event.source;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "Source";
      source.appendChild(link);
      card.appendChild(source);
    }

    if (event.userCreated) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "text-button danger";
      remove.textContent = "Remove";
      remove.addEventListener("click", () => removeCustomEvent(event.id));
      card.appendChild(remove);
    }

    els.selectedEvents.appendChild(card);
  });
}

function renderWatchlist() {
  els.watchlist.replaceChildren();
  const companies = [...defaultCompanies, ...loadCustomCompanies()];
  companies.forEach((company) => {
    const item = document.createElement("div");
    item.className = "watch-item";
    const ticker = document.createElement("div");
    ticker.className = "ticker";
    ticker.textContent = company.ticker;
    const copy = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = company.name;
    const lens = document.createElement("span");
    lens.textContent = company.lens;
    copy.append(name, lens);
    item.append(ticker, copy);
    els.watchlist.appendChild(item);
  });
}

function renderCountsAndPulse() {
  const events = allEvents();
  const monthPrefix = `${current.year}-${pad(current.month + 1)}-`;
  const monthEvents = events.filter((event) => event.date.startsWith(monthPrefix));
  const filteredMonth = visibleEvents().filter((event) => event.date.startsWith(monthPrefix));
  const highImpact = monthEvents.filter((event) => event.impact === "high").length;
  const earnings = monthEvents.filter((event) => event.category === "earnings").length;
  const fed = monthEvents.filter((event) => event.category === "fed").length;

  els.monthRiskCount.textContent = `${highImpact} high-impact events`;
  els.monthRiskText.textContent = `${earnings} earnings windows, ${fed} Fed items, ${filteredMonth.length} visible items after filters.`;

  const today = getTodayParts();
  const todayDate = new Date(today.year, today.month, today.day);
  const windowEnd = new Date(todayDate);
  windowEnd.setDate(todayDate.getDate() + 14);
  const next14 = events.filter((event) => {
    const eventDate = fromISO(event.date);
    return eventDate >= todayDate && eventDate <= windowEnd;
  }).length;
  els.nextWindowCount.textContent = String(next14);

  Object.keys(categories).forEach((key) => {
    const countEl = document.querySelector(`[data-filter-count="${key}"]`);
    if (countEl) countEl.textContent = String(monthEvents.filter((event) => event.category === key).length);
  });

  drawPulse(filteredMonth);
}

function drawPulse(events) {
  const canvas = els.pulseCanvas;
  const context = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#15231f";
  context.fillRect(0, 0, width, height);

  const days = new Date(current.year, current.month + 1, 0).getDate();
  const dayScores = Array.from({ length: days }, () => 2);
  events.forEach((event) => {
    const day = Number(event.date.slice(8, 10)) - 1;
    const impact = event.impact === "high" ? 12 : event.impact === "medium" ? 7 : 4;
    dayScores[day] = Math.min(20, dayScores[day] + impact);
  });

  context.strokeStyle = "rgba(255,255,255,0.16)";
  context.lineWidth = 1;
  for (let y = 20; y < height; y += 20) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  context.beginPath();
  dayScores.forEach((score, index) => {
    const x = (index / Math.max(1, days - 1)) * width;
    const y = height - 10 - score * 2.8 + Math.sin(index * 0.9) * 4;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.strokeStyle = "#76d09b";
  context.lineWidth = 3;
  context.stroke();

  events.filter((event) => event.impact === "high").forEach((event) => {
    const day = Number(event.date.slice(8, 10)) - 1;
    const x = (day / Math.max(1, days - 1)) * width;
    context.fillStyle = event.category === "earnings" ? "#70c176" : event.category === "fed" ? "#a891d6" : "#79b1f0";
    context.fillRect(x - 2, 14, 4, 52);
  });
}

function handleCompanySubmit(event) {
  event.preventDefault();
  const form = new FormData(els.companyForm);
  const query = String(form.get("query")).trim();
  const company = resolveCompany(query);
  if (!company) return;

  const companies = loadCustomCompanies();
  const allCompanies = [...defaultCompanies, ...companies];
  if (!allCompanies.some((item) => item.ticker === company.ticker)) {
    companies.push({ ticker: company.ticker, name: company.name, lens: company.lens });
    saveCustomCompanies(companies);
  }

  const customEvents = loadCustomEvents();
  const firstDate = company.nextEarnings || nextSeedEarningsDate(company.ticker) || estimateNextEarningsDate();
  const reminders = [0, 3, 6, 9];
  reminders.forEach((offset, index) => {
    const reminderDate = addMonthsISO(firstDate, offset);
    const duplicate = customEvents.some((item) => item.date === reminderDate && item.tickers?.includes(company.ticker));
    if (duplicate) return;
    customEvents.push({
      id: `user-earnings-${company.ticker}-${Date.now()}-${index}`,
      date: reminderDate,
      title: `${company.ticker} earnings reminder`,
      category: "earnings",
      time: "Estimated / TBA",
      impact: "medium",
      sentiment: "neutral",
      status: "estimate",
      estimate: true,
      tickers: [company.ticker],
      summary: `${company.name} earnings reminder. Date is estimated until investor relations confirms it.`,
      takeaways: [`Demand lens: ${company.lens}.`],
      userCreated: true
    });
  });
  saveCustomEvents(customEvents);
  selectedDate = firstDate;
  const parts = parseISO(firstDate);
  current.year = parts.year;
  current.month = parts.month;
  els.companyForm.reset();
  setDefaultFormDates();
  els.companyLookupNote.textContent = `${company.ticker} added. Next estimated earnings: ${formatLongDate(firstDate)}.`;
  render();
}

function handleEventSubmit(event) {
  event.preventDefault();
  const form = new FormData(els.eventForm);
  const template = eventTemplates.find((item) => item.key === String(form.get("template"))) || eventTemplates[0];
  const dateOverride = String(form.get("date"));
  const matchedEvent = dateOverride ? null : findNextTemplateEvent(template);
  const date = dateOverride || matchedEvent?.date || selectedDate || toISO(current.year, current.month, 1);
  const sentiment = String(form.get("sentiment")) || template.sentiment;
  const takeaway = String(form.get("takeaway")).trim();

  const customEvents = loadCustomEvents();
  customEvents.push({
    id: `user-event-${Date.now()}`,
    date,
    title: matchedEvent ? `${matchedEvent.title} - note` : template.title,
    category: template.category,
    time: matchedEvent?.time || "Custom",
    impact: template.impact,
    sentiment,
    status: takeaway ? "result" : "scheduled",
    summary: takeaway || matchedEvent?.summary || `${template.label} reminder.`,
    takeaways: takeaway ? [takeaway] : [],
    userCreated: true
  });
  saveCustomEvents(customEvents);
  selectedDate = date;
  const parts = parseISO(date);
  current.year = parts.year;
  current.month = parts.month;
  els.eventForm.reset();
  setDefaultFormDates();
  els.eventLookupNote.textContent = `Added to ${formatLongDate(date)}.`;
  render();
}

function removeCustomEvent(id) {
  saveCustomEvents(loadCustomEvents().filter((event) => event.id !== id));
  render();
}

function resetLocalData() {
  if (!window.confirm("Reset companies and events you added in this browser?")) return;
  localStorage.removeItem(customEventsKey);
  localStorage.removeItem(customCompaniesKey);
  render();
}

function mechanicalEventsForYear(year) {
  const events = [];
  for (let month = 0; month < 12; month += 1) {
    const expiry = thirdFriday(year, month);
    events.push({
      id: `monthly-options-${year}-${month}`,
      date: expiry,
      title: "Monthly options expiration",
      category: "mechanical",
      time: "Market close",
      impact: "medium",
      sentiment: "neutral",
      status: "scheduled",
      summary: "Standard monthly options expiration. Can create pinning, hedging flow, and short-term swings.",
      takeaways: ["Watch large open-interest strikes in QQQ, SPY/VOO exposure, SOXL, and single-name positions."]
    });

    if ([2, 5, 8, 11].includes(month)) {
      events.push({
        id: `triple-witching-${year}-${month}`,
        date: expiry,
        title: "Triple witching",
        category: "mechanical",
        time: "Market close",
        impact: "high",
        sentiment: "mixed",
        status: "scheduled",
        summary: "Quarterly equity options, index options, and futures expiration. Often higher volume and volatility.",
        takeaways: ["Watch liquidity, rebalance-on-close flow, and possible intraday reversals."]
      });
      events.push({
        id: `sp-rebalance-${year}-${month}`,
        date: expiry,
        title: "S&P quarterly rebalance window",
        category: "mechanical",
        time: "After close",
        impact: "medium",
        sentiment: "neutral",
        status: "scheduled",
        summary: "S&P index changes can affect VOO-linked flow and single-name volume near the close.",
        takeaways: ["Check official S&P Dow Jones announcements during the week."]
      });
    }
  }

  const decemberExpiry = thirdFriday(year, 11);
  events.push({
    id: `nasdaq-annual-${year}`,
    date: decemberExpiry,
    title: "Nasdaq-100 annual reconstitution window",
    category: "mechanical",
    time: "After close",
    impact: "high",
    sentiment: "mixed",
    status: "scheduled",
    summary: "Nasdaq-100 composition changes can affect QQQ flow. Watch announced additions/removals before effective date.",
    takeaways: ["Useful for QQQ and mega-cap tech positioning into December."]
  });
  return events;
}

function thirdFriday(year, month) {
  const date = new Date(year, month, 1);
  const firstFridayOffset = (5 - date.getDay() + 7) % 7;
  date.setDate(1 + firstFridayOffset + 14);
  return toISO(date.getFullYear(), date.getMonth(), date.getDate());
}

function shiftMonth(delta) {
  current.month += delta;
  if (current.month < 0) {
    current.month = 11;
    current.year -= 1;
  }
  if (current.month > 11) {
    current.month = 0;
    current.year += 1;
  }
  render();
}

function goToday() {
  current = getTodayParts();
  selectedDate = toISO(current.year, current.month, current.day);
  render();
}

function compactTitle(event) {
  if (event.tickers?.length) return `${event.tickers[0]} ${categories[event.category].short}`;
  return event.title.replace("Employment Situation", "Jobs").replace("Personal Income/Outlays", "PCE");
}

function resolveCompany(query) {
  const normalized = String(query).trim().toLowerCase();
  if (!normalized) return null;
  const ticker = cleanTicker(normalized.split(" - ")[0]);
  const company = companyDirectory.find((item) =>
    item.ticker.toLowerCase() === normalized ||
    item.ticker === ticker ||
    item.name.toLowerCase() === normalized ||
    `${item.ticker} - ${item.name}`.toLowerCase() === normalized
  );
  if (company) return company;

  const fallbackTicker = ticker || cleanTicker(query);
  if (!fallbackTicker) return null;
  return {
    ticker: fallbackTicker,
    name: fallbackTicker,
    lens: "Manual watchlist item; verify company details and earnings date",
    nextEarnings: estimateNextEarningsDate()
  };
}

function findNextTemplateEvent(template) {
  const today = getTodayParts();
  const todayISO = toISO(today.year, today.month, today.day);
  const candidates = [
    ...seedEvents,
    ...earningsSeeds,
    ...mechanicalEventsForYear(current.year),
    ...mechanicalEventsForYear(current.year + 1)
  ].filter((event) => {
    if (event.date < todayISO) return false;
    if (event.category !== template.category) return false;
    if (!template.match.length) return false;
    return template.match.some((pattern) => event.title.includes(pattern));
  });
  return candidates.sort((a, b) => a.date.localeCompare(b.date))[0];
}

function nextSeedEarningsDate(ticker) {
  const today = getTodayParts();
  const todayISO = toISO(today.year, today.month, today.day);
  return earningsSeeds
    .filter((event) => event.tickers?.includes(ticker) && event.date >= todayISO)
    .sort((a, b) => a.date.localeCompare(b.date))[0]?.date;
}

function estimateNextEarningsDate() {
  const today = getTodayParts();
  const date = new Date(today.year, today.month, today.day);
  date.setDate(date.getDate() + 45);
  return toISO(date.getFullYear(), date.getMonth(), date.getDate());
}

function makeTag(text, dotClass) {
  const tag = document.createElement("span");
  tag.className = "tag";
  if (dotClass) {
    const dot = document.createElement("span");
    dot.className = dotClass;
    tag.appendChild(dot);
  }
  tag.append(document.createTextNode(text));
  return tag;
}

function setDefaultFormDates() {
  els.eventDate.value = "";
}

function loadCustomEvents() {
  return readJSON(customEventsKey, []);
}

function saveCustomEvents(events) {
  localStorage.setItem(customEventsKey, JSON.stringify(events));
}

function loadCustomCompanies() {
  return readJSON(customCompaniesKey, []);
}

function saveCustomCompanies(companies) {
  localStorage.setItem(customCompaniesKey, JSON.stringify(companies));
}

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getTodayParts() {
  const today = new Date();
  return { year: today.getFullYear(), month: today.getMonth(), day: today.getDate() };
}

function toISO(year, month, day) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function fromISO(iso) {
  const parts = parseISO(iso);
  return new Date(parts.year, parts.month, parts.day);
}

function parseISO(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: month - 1, day };
}

function addMonthsISO(iso, months) {
  const parts = parseISO(iso);
  const date = new Date(parts.year, parts.month + months, 1);
  const maxDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(parts.day, maxDay));
  return toISO(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatLongDate(iso) {
  const parts = parseISO(iso);
  const date = new Date(parts.year, parts.month, parts.day);
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function capitalize(value) {
  return String(value).charAt(0).toUpperCase() + String(value).slice(1);
}

function cleanTicker(value) {
  return String(value).trim().toUpperCase().replace(/[^A-Z0-9.-]/g, "");
}

function labelForLens(value) {
  const labels = {
    cloud: "Cloud or AI capex",
    semis: "Semiconductor cycle",
    memory: "Memory and storage",
    software: "Enterprise software",
    networking: "Networking and telco"
  };
  return labels[value] || value;
}

init();

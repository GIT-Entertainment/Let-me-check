// The rules for the news: which news sites we use, and which headlines belong to
// which stock, ETF or GIC. Two things use this file: the details page (news.js), and
// the collector that saves new headlines every hour (collect-headlines.js).


// ---------- 1. NEWS SITES WE SHOW ----------
// To add one, write its address and its name on a new line.
const newsSites = {
  "reuters.com": "Reuters",
  "apnews.com": "Associated Press",
  "bloomberg.com": "Bloomberg",
  "bnnbloomberg.ca": "BNN Bloomberg",
  "cnbc.com": "CNBC",
  "wsj.com": "Wall Street Journal",
  "ft.com": "Financial Times",
  "marketwatch.com": "MarketWatch",
  "barrons.com": "Barron's",
  "yahoo.com": "Yahoo",
  "finance.yahoo.com": "Yahoo Finance",
  "ca.finance.yahoo.com": "Yahoo Finance Canada",
  "businessinsider.com": "Business Insider",
  "forbes.com": "Forbes",
  "fortune.com": "Fortune",
  "morningstar.com": "Morningstar",
  "morningstar.ca": "Morningstar Canada",
  "investors.com": "Investor's Business Daily",
  "kiplinger.com": "Kiplinger",
  "bankrate.com": "Bankrate",
  "cbc.ca": "CBC",
  "ctvnews.ca": "CTV News",
  "globalnews.ca": "Global News",
  "theglobeandmail.com": "The Globe and Mail",
  "financialpost.com": "Financial Post",
  "nationalpost.com": "National Post",
  "thestar.com": "Toronto Star",
  "moneysense.ca": "MoneySense",
  "advisor.ca": "Advisor.ca",
  "investmentexecutive.com": "Investment Executive",
  "bbc.com": "BBC",
  "bbc.co.uk": "BBC",
  "theguardian.com": "The Guardian",
  "cnn.com": "CNN",
  "cbsnews.com": "CBS News",
  "nbcnews.com": "NBC News",
  "npr.org": "NPR",
  "nytimes.com": "New York Times",
  "washingtonpost.com": "Washington Post",
  "usatoday.com": "USA Today",
  "techcrunch.com": "TechCrunch",
  "theverge.com": "The Verge",
  "mashable.com": "Mashable",
  "investinglive.com": "investingLive",
  "ibtimes.com": "International Business Times",
  // These mostly publish one writer's view, so the page says so.
  "fool.com": "The Motley Fool (opinion)",
  "fool.ca": "The Motley Fool Canada (opinion)",
  "seekingalpha.com": "Seeking Alpha (opinion)",
  "247wallst.com": "24/7 Wall St. (opinion)",
  // These are from Asia. They are used for companies only, because their market and
  // interest rate news is about other countries.
  "channelnewsasia.com": "Channel NewsAsia",
  "businesstimes.com.sg": "The Business Times",
  "livemint.com": "Mint",
  "business-standard.com": "Business Standard",
  "thehindubusinessline.com": "BusinessLine",
  // These carry announcements written by the companies themselves.
  "globenewswire.com": "GlobeNewswire (company announcement)",
  "businesswire.com": "Business Wire (company announcement)",
  "prnewswire.com": "PR Newswire (company announcement)",
  "newswire.ca": "Cision (company announcement)",
};


const asianSites = ["livemint.com", "business-standard.com", "thehindubusinessline.com", "channelnewsasia.com", "businesstimes.com.sg"];


// ---------- 2. WHAT TO LOOK FOR ----------
// The names newspapers use, when they differ from the company's full name.
const newsNames = {
  "Alphabet": ["Alphabet", "Google"],
  "Royal Bank of Canada": ["Royal Bank of Canada", "RBC"],
  "Toronto-Dominion Bank": ["TD Bank", "Toronto-Dominion"],
  "Bank of Montreal": ["Bank of Montreal", "BMO"],
  "Canadian Imperial Bank of Commerce": ["CIBC"],
  "Canadian National Railway": ["CN Rail", "Canadian National Railway"],
  "Canadian Pacific Kansas City": ["CPKC", "Canadian Pacific"],
  "Restaurant Brands International": ["Restaurant Brands", "Tim Hortons"],
  "RioCan Real Estate Investment Trust": ["RioCan"],
  "BCE": ["BCE", "Bell Canada"],
  "Telus": ["Telus", "TELUS"],
  "Rogers Communications": ["Rogers Communications", "Rogers"],
  "Suncor Energy": ["Suncor"],
  "Canadian Tire": ["Canadian Tire"],
  "T-Mobile US": ["T-Mobile"],
  "Southern": ["Southern Company", "Southern Co"],
  "JPMorgan Chase": ["JPMorgan", "JPMorgan Chase"],
  "UnitedHealth Group": ["UnitedHealth"],
  "Simon Property Group": ["Simon Property"],
  "Merck": ["Merck"],
  "The Coca-Cola": ["Coca-Cola"],
  "Loblaw": ["Loblaw"],
  "Reitmans Canada": ["Reitmans"],
  "ExxonMobil": ["Exxon Mobil", "ExxonMobil", "Exxon"],
  "Eli Lilly and": ["Eli Lilly"],
};

// Every fund belongs to a topic, found from its name and our short note about it.
// The first match wins, so the special topics come before the general ones.
// "about" makes the title, such as "Cybersecurity news". "story" is a TradingView feed
// that fits. Leave it out if none does: general market stories don't belong there.
const fundTopics = [
  { words: /cyber/i, about: "Cybersecurity", search: ["cybersecurity stocks", "cybersecurity", "ransomware", "cyberattack", "cyber attack", "hackers", "CrowdStrike", "Palo Alto Networks", "Fortinet", "Zscaler"] },
  { words: /semiconductor|computer chips|\bchips?\b/i, about: "Computer chip", search: ["chip stocks", "semiconductor", "semiconductors", "chipmaker", "chipmakers", "Nvidia", "TSMC"] },
  { words: /bitcoin|ether|crypto|blockchain|solana/i, about: "Crypto", search: ["Bitcoin", "Ethereum", "crypto"], story: "BITSTAMP:BTCUSD" },
  { words: /silver/i, about: "Silver", search: ["silver prices", "silver price", "price of silver", "silver"], story: "TVC:SILVER" },
  { words: /\bgold\b/i, about: "Gold", search: ["gold prices", "gold price", "price of gold", "gold miners", "gold"], story: "TVC:GOLD" },
  { words: /uranium|nuclear/i, about: "Nuclear power", search: ["uranium", "nuclear power", "nuclear energy", "reactors", "Cameco"] },
  { words: /clean|solar|\bwind\b|renewable/i, about: "Clean energy", search: ["clean energy", "renewable energy", "solar", "wind power", "wind farm"] },
  { words: /commodit|natural resources|materials|metals|mining|copper/i, about: "Raw materials", search: ["commodity prices", "commodities", "copper prices", "copper", "oil prices"] },
  { words: /energy|\boil\b|natural gas|pipeline|MLP/i, about: "Oil and energy", search: ["oil prices", "energy stocks", "crude oil", "OPEC", "natural gas prices"], story: "TVC:USOIL" },
  { words: /reit|real estate/i, about: "Real estate", search: ["REIT", "REITs", "real estate stocks", "commercial real estate", "housing market"] },
  { words: /homebuild|construction|infrastructure/i, about: "Building and housing", search: ["homebuilders", "housing market", "infrastructure", "home sales"] },
  { words: /bond|treasury|fixed income|aggregate|muni|mortgage|\bMBS\b|t-bill|\bTIPS\b|floating|money market|credit|high yield|duration|investment grade|preferred|ultrashort|short term|loan|\bCLO\b|conservative income|debt/i, about: "Bond and interest rate", search: ["bond yields", "Treasury yields", "bond market", "interest rates", "interest rate", "rate hike", "rate cut"] },
  { words: /health|biotech|pharma|medical|genomic/i, about: "Health care", search: ["healthcare stocks", "biotech stocks", "drugmakers", "drugmaker", "biotech", "drug prices"] },
  { words: /defen[cs]e(?!d)|aerospace|space\b/i, about: "Defence and space", search: ["defense stocks", "defence stocks", "defense spending", "defence spending", "Lockheed Martin", "Northrop Grumman", "SpaceX", "Pentagon"] },
  { words: /utilit/i, about: "Power and utilities", search: ["utility stocks", "utilities stocks", "electricity prices", "power grid", "power demand"] },
  { words: /consumer|retail/i, about: "Shopping", search: ["retailers", "retail sales", "consumer spending", "holiday sales"] },
  { words: /industrial(?! average)|transport|airline|jets/i, about: "Industry and transport", search: ["manufacturing", "airlines", "railroads", "factory", "industrial stocks"] },
  { words: /\bbanks?\b|financials?\b|insurance/i, about: "Bank", search: ["bank stocks", "big banks", "bank earnings", "Wall Street banks"] },
  { words: /tech|nasdaq|QQQ|FANG|\bAI\b|artificial intelligence|robot|innovation|software|internet|cloud/i, about: "Technology", search: ["tech stocks", "Nasdaq", "Big Tech", "AI stocks"], story: "NASDAQ:NDX" },
  { words: /dividend/i, about: "Dividend", search: ["dividend stocks", "dividends", "dividend stock", "dividend"] },
  { words: /canad|tsx/i, about: "Canadian market", search: ["TSX", "Canadian stocks", "Bay Street", "Bank of Canada"] },
  { words: /emerging|china|india|korea|taiwan|brazil/i, about: "Growing economies", search: ["emerging markets", "Asian stocks", "Chinese stocks", "China's economy"] },
  { words: /europe|EAFE|international|\bintl\b|ex-us|overseas|developed|japan|germany|nikkei/i, about: "World market", search: ["European stocks", "Asian stocks", "global stocks", "Nikkei", "FTSE 100"] },
  { words: /world|global|all-equity|all equity|equity etf portfolio/i, about: "World market", search: ["European stocks", "Asian stocks", "global stocks", "Nikkei", "FTSE 100"] },
  { words: /./, about: "Stock market", search: ["S&P 500", "Wall Street", "stock market"], story: "SP:SPX" },
];

// Companies are sorted into the same groups as on the Stocks page. If a company has
// few headlines of its own, the page adds news about its group.
const groupTopics = {
  "AI": ["AI stocks", "AI chips", "AI spending", "artificial intelligence"],
  "Cybersecurity": ["cybersecurity stocks", "cybersecurity", "ransomware"],
  "Oil and minerals": ["oil prices", "crude oil", "OPEC", "copper prices", "uranium", "mining stocks"],
  "Medicine": ["healthcare stocks", "biotech stocks", "drugmakers", "drugmaker", "drug prices"],
  "Space": ["space stocks", "satellites", "rocket launch", "SpaceX"],
  "Banks and finance": ["bank stocks", "big banks", "bank earnings", "Wall Street banks"],
  "Technology": ["tech stocks", "Nasdaq", "Big Tech"],
  "Shopping and brands": ["retailers", "retail sales", "consumer spending", "holiday sales"],
  "Food and drink": ["food prices", "grocery prices", "restaurant chains", "restaurant stocks", "grocers"],
  "Cars and transport": ["automakers", "auto sales", "airlines", "railways", "railroads", "electric vehicles"],
  "Real estate": ["REIT", "REITs", "real estate stocks", "commercial real estate", "housing market"],
  "Phone and internet": ["telecom stocks", "telecom", "wireless carriers", "broadband"],
  "Power and utilities": ["utility stocks", "utilities stocks", "electricity prices", "power grid", "power demand"],
  "Small companies": ["TSX Venture", "TSXV", "small-cap stocks", "small caps", "junior miners", "junior mining"],
};

const rateTopics = {
  Canada: ["GIC rates", "GIC rate", "GICs", "Bank of Canada"],
  US: ["CD rates", "savings rates", "savings rate", "Federal Reserve", "Fed rate"],
};

// These names mean something else too, so the headline must also say stock, shares and so on.
// "Metro" alone brought in trains in Delhi, "Target" price targets, and "Williams" everyone with that name.
const doubleMeaning = ["Visa", "Fortis", "Apple", "Ford", "Metro", "Target", "Empire", "Williams", "New York Times", "Quantum Computing", "High Tide", "Hot Chili"];

// "Suncor Energy Inc." becomes "Suncor Energy", which is how newspapers write it.
function plainName(name) {
  return name.replace(/["()]/g, " ").replace(/,? (Inc|Corp|Corporation|Company|Companies|Co|Ltd|Limited|plc|N\.V|S\.A)\b\.?/gi, "")
    .replace(/ &$/, "").replace(/\s+/g, " ").trim();
}

// "Royal Bank of Canada" becomes "royal-bank-of-canada", the name of a file.
function fileName(kind, name) {
  return kind + "-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// The kinds of search. "file" is where the collector saves the headlines.
// "strict" is for a name that is also an everyday word.
function companySearch(fullName, symbols, known) {
  const name = plainName(fullName);
  return {
    file: fileName("company", name), words: newsNames[name] || [name], symbols: symbols, company: true,
    strict: doubleMeaning.includes(name) || (!known && !name.includes(" ")),
  };
}

// News about one fund itself, such as "CIBR ETF" or "(CIBR)". A fund with the same symbol in
// Toronto and New York shares its news.
const knownFunds = ["XEQT", "VEQT", "VFV", "XIC", "XIU", "SPY", "VOO", "VTI", "QQQ", "SCHD", "VYM", "VXUS", "VWO", "XQQ", "ZSP", "GLD", "SLV", "TLT", "SMH", "VGT", "XLK", "VNQ"];
function oneFundSearch(symbol, name) {
  const plain = symbol.replace(/\.[A-Z]$/, "");
  return {
    file: fileName("etf", plain), symbols: [plain], company: true,
    words: [plain + " ETF", ...(name ? [name.replace(/ \(.*\)$/, "")] : []), ...(knownFunds.includes(plain) ? [plain] : [])],
  };
}

function topicOf(text) {
  return fundTopics.find(function (one) { return one.words.test(text); }) || fundTopics.at(-1);
}

function fundSearch(topic) {
  return { file: fileName("fund", topic.about), words: topic.search };
}

function groupSearch(group) {
  return { file: fileName("group", group), words: groupTopics[group] };
}

function bankSearch(bank) {
  const name = plainName(banks[bank]);
  const words = bank === "Marcus" ? ["Goldman Sachs"] :
    ["Meridian", "Alliant"].includes(bank) ? [name] : // the short names are common words
    [bank, ...(newsNames[name] || [name])];
  return { file: fileName("bank", bank), words: bank === "TD" ? ["TD Bank", "Toronto-Dominion"] : words, symbols: [], company: true };
}

function rateSearch(country) {
  return { file: fileName("rates", country), words: rateTopics[country] };
}

function safe(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Turns a search into one pattern that a headline must match.
function headlinePattern(search) {
  const names = "(?:" + search.words.map(safe).join("|") + ")";
  // A symbol counts only in brackets, such as (NVDA) or (NASDAQ:NVDA).
  const symbols = (search.symbols || []).length > 0 ? "|\\((?:[A-Z]+: ?)?(?:" + search.symbols.map(safe).join("|") + ")\\)" : "";
  const start = "(?<![\\w&-])(?<!Taco )(?<![Tt]he (?=Amazon))(?!Quantum [Ss]tocks?)"; // Taco Bell Canada is not Bell Canada, and the Amazon is a river
  if (search.strict) {
    return new RegExp(start + names + "(?:['’]s)?,? (?:Inc|Corp|Motor|[Ss]tocks?|[Ss]hares|[Ee]arnings|[Pp]rofit|[Rr]evenue|CEO)\\b" + symbols);
  }
  // Topics match in capitals or small letters. Company names must be written as a name.
  // "Bank of Canada" must not match "Royal Bank of Canada".
  const before = search.words.includes("Bank of Canada") ? "(?<!Royal |National )" : "";
  return new RegExp(start + before + names + "(?![\\w&]|-(?!Dominion))" + symbols, search.company ? "" : "i");
}

function siteOf(address) {
  return address.toLowerCase().replace(/^(www|m|amp)\./, "");
}

// Law firms pay to publish adverts on the announcement sites, looking for people who want
// to sue a company. They look like news but aren't, so we leave them out. This looks only
// at the announcement sites, so real news about a lawsuit still shows.
const lawFirmNames = "\\bLLP\\b|\\blaw (?:firm|offices|group)\\b|SBS Law|Kaskela Law|SueWallSt|Shareholders Foundation|Kahn Swick|" +
  "Berger Montague|Hagens Berman|Halper Sadeh|Levi & Korsinsky|Class Action Firm";
const lawFirmWords = "(?:investor|shareholder|stock|lawsuit|equity|securities|investigation|deadline) (?:alert|notice|deadline|action reminder|investigation)\\b|" +
  "lead plaintiff|class action (?:lawsuit|deadline|notice|investigation)|(?:filing of a|securities|fraud) class action|" +
  "investors? .*(?:opportunity to lead|seek to lead|encouraged to contact|losses)|securities (?:fraud|law violations)|insiders breach their|scrutinized over";
const lawFirmPattern = new RegExp(lawFirmNames + "|" + lawFirmWords, "i");

function isLawFirmAdvert(story) {
  return (newsSites[story.site] || "").includes("company announcement") && lawFirmPattern.test(story.title);
}

// Each story once, at most 4 from one site, the newest first, and no adverts.
function bestStories(stories, most) {
  const seen = new Set();
  const perSite = {};
  return stories.sort(function (a, b) { return b.date.localeCompare(a.date); }).filter(function (story) {
    if (isLawFirmAdvert(story)) return false;
    const start = story.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").slice(0, 60);
    if (seen.has(start)) return false;
    seen.add(start);
    perSite[story.site] = (perSite[story.site] || 0) + 1;
    return perSite[story.site] <= 4;
  }).slice(0, most);
}

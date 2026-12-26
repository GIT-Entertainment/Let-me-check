// This file brings the latest news to the page of one stock, ETF or GIC.
// Headlines come from three places:
//   1. GDELT, a free service that searches news sites all over the world.
//      It allows any use, as long as the page says where the headlines come from.
//   2. TradingView's own stories.
//   3. The Bank of Canada's announcements, for GICs.
// Only news sites from the list below are shown, so you always know who wrote it.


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
  "aol.com": "AOL",
  "investinglive.com": "investingLive",
  "ibtimes.com": "International Business Times",
  "channelnewsasia.com": "Channel NewsAsia",
  "businesstimes.com.sg": "The Business Times",
  "livemint.com": "Mint",
  "business-standard.com": "Business Standard",
  "thehindubusinessline.com": "BusinessLine",
  // These mostly publish one writer's view, so the page says so.
  "fool.com": "The Motley Fool (opinion)",
  "fool.ca": "The Motley Fool Canada (opinion)",
  "seekingalpha.com": "Seeking Alpha (opinion)",
  "247wallst.com": "24/7 Wall St. (opinion)",
  // These carry announcements written by the companies themselves.
  "globenewswire.com": "GlobeNewswire (company announcement)",
  "businesswire.com": "Business Wire (company announcement)",
  "prnewswire.com": "PR Newswire (company announcement)",
  "newswire.ca": "Cision (company announcement)",
};


// ---------- 2. WHAT TO SEARCH FOR ----------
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
  "Merck": ["Merck"],
  "The Coca-Cola": ["Coca-Cola"],
  "Loblaw": ["Loblaw"],
  "ExxonMobil": ["Exxon Mobil", "ExxonMobil", "Exxon"],
  "Eli Lilly and": ["Eli Lilly"],
};

// A fund has little news of its own, so we look for news about what is inside it.
// "words" is looked for in the fund's name and in our short note about it. The first match wins.
// "story" is what TradingView shows stories about.
const fundTopics = [
  { words: /cyber/i, about: "cybersecurity", search: ["cybersecurity stocks", "cybersecurity company", "cybersecurity firm", "cybersecurity"], story: "SP:SPX" },
  { words: /semiconductor|computer chips/i, about: "computer chips", search: ["chip stocks", "semiconductor", "chipmaker", "chipmakers"], story: "NASDAQ:NDX" },
  { words: /bitcoin/i, about: "Bitcoin", search: ["Bitcoin"], story: "BITSTAMP:BTCUSD" },
  { words: /silver/i, about: "silver", search: ["silver prices", "silver price", "price of silver"], story: "TVC:SILVER" },
  { words: /gold/i, about: "gold", search: ["gold prices", "gold price", "price of gold", "gold miners"], story: "TVC:GOLD" },
  { words: /commodit/i, about: "raw materials", search: ["commodity prices", "commodities", "oil prices"], story: "TVC:USOIL" },
  { words: /energy|\boil\b/i, about: "oil and energy", search: ["oil prices", "energy stocks", "crude oil"], story: "TVC:USOIL" },
  { words: /bond|treasury|fixed income/i, about: "bonds and interest rates", search: ["bond yields", "Treasury yields", "bond market", "interest rates"], story: "SP:SPX" },
  { words: /reit|real estate/i, about: "real estate companies", search: ["REIT", "REITs", "real estate stocks", "commercial real estate"], story: "SP:SPX" },
  { words: /health|biotech|pharma/i, about: "health care companies", search: ["healthcare stocks", "biotech stocks", "drugmakers", "biotech"], story: "SP:SPX" },
  { words: /bank|financ/i, about: "banks", search: ["bank stocks", "big banks", "bank earnings"], story: "SP:SPX" },
  { words: /tech|nasdaq|\bAI\b|artificial intelligence|robot/i, about: "technology companies", search: ["tech stocks", "Nasdaq"], story: "NASDAQ:NDX" },
  { words: /dividend/i, about: "dividends", search: ["dividend stocks", "dividends", "dividend"], story: "SP:SPX" },
  { words: /canad|tsx/i, about: "the Canadian stock market", search: ["TSX", "Canadian stocks", "Bay Street"], story: "SP:SPX" },
  { words: /emerging|china|india/i, about: "stock markets in growing economies", search: ["emerging markets", "Asian stocks", "Chinese stocks"], story: "SP:SPX" },
  { words: /europe|EAFE|international|ex-us/i, about: "stock markets outside North America", search: ["European stocks", "Asian stocks", "global stocks"], story: "SP:SPX" },
  { words: /world|global|all-equity|equity etf portfolio/i, about: "stock markets around the world", search: ["global stocks", "world stocks", "stock markets", "Wall Street"], story: "SP:SPX" },
  { words: /./, about: "the stock market", search: ["S&P 500", "Wall Street", "stock market"], story: "SP:SPX" },
];

// What each TradingView feed is called on the page.
const storyNames = {
  "SP:SPX": "the US stock market", "NASDAQ:NDX": "the Nasdaq", "BITSTAMP:BTCUSD": "Bitcoin",
  "TVC:SILVER": "silver", "TVC:GOLD": "gold", "TVC:USOIL": "oil",
};

// TradingView has no stories, or only very old ones, for most companies.
// These had stories from this year when we checked all of ours on December 26, 2026.
// Every other page gets stories about the market instead of an empty box.
const hasStories = [
  "NASDAQ:NVDA", "NASDAQ:GOOGL", "NASDAQ:AMD", "NASDAQ:PLTR", "NASDAQ:MSFT", "NASDAQ:RKLB", "NASDAQ:SPCX",
  "NASDAQ:AAPL", "NASDAQ:AMZN", "NASDAQ:INTC", "NASDAQ:WMT", "NASDAQ:TSLA", "NASDAQ:SBUX",
  "NYSE:NET", "NYSE:PL", "NYSE:BRK.B", "NYSE:CRM", "NYSE:IBM", "NYSE:NKE",
];

// "Suncor Energy Inc." becomes "Suncor Energy", which is how newspapers write it.
function plainName(name) {
  return name.replace(/["()]/g, " ").replace(/,? (Inc|Corp|Corporation|Company|Companies|Co|Ltd|Limited|plc|N\.V|S\.A)\b\.?/gi, "")
    .replace(/ &$/, "").replace(/\s+/g, " ").trim();
}

// Decides what this page's news is about.
function newsPlan() {
  if (gic) {
    const name = plainName(banks[gic.bank] || gic.bank);
    const american = (isBank ? starterGics.find(function (one) { return one.bank === id; })?.currency : gicCurrency(gic)) === "USD";
    const bankNames = gic.bank === "Marcus" ? ["Marcus by Goldman Sachs"] : [plainName(gic.bank), ...(newsNames[name] || [])];
    const rates = american ? ["CD rates", "savings rates"] : ["GIC rates", "GIC rate", "GICs", "Bank of Canada"];
    return {
      title: "Latest news on " + gic.bank + " and interest rates",
      search: [...bankNames, ...rates], context: "", american: american,
      links: "\"" + gic.bank + "\" " + (american ? "CD rates" : "GIC rates"),
    };
  }
  if (isFund) {
    const topic = fundTopics.find(function (one) {
      return one.words.test((knownName() || "") + " " + (shortNotes[id] || ""));
    });
    const own = symbol.length > 3 && !symbol.includes(".") ? [symbol] : [];
    return {
      title: "Latest news on " + topic.about, note: "A fund makes little news itself, so this is news about what it holds.",
      search: [...own, ...topic.search], context: "", story: topic.story, links: symbol + " ETF",
    };
  }
  const name = plainName(knownName() || symbol);
  const story = [id, otherVersions[id]].find(function (one) { return hasStories.includes(one); });
  return {
    title: "Latest news", search: newsNames[name] || [name], context: "(stock OR shares OR investors OR earnings)",
    story: story || "SP:SPX", links: name + " stock",
  };
}


// ---------- 3. GETTING THE HEADLINES ----------
// GDELT answers one question every 5 seconds, so a second try has to wait.
async function askGdelt(plan) {
  const words = [...new Set(plan.search)].map(function (word) { return '"' + word + '"'; });
  const question = (words.length > 1 ? "(" + words.join(" OR ") + ")" : words[0]) + " " + plan.context + " sourcelang:english";
  const address = "https://api.gdeltproject.org/api/v2/doc/doc?" + new URLSearchParams({
    query: question, mode: "artlist", format: "json", maxrecords: 250, timespan: "30d", sort: "hybridrel",
  });
  for (let turn = 1; turn <= 2; turn++) {
    try {
      const answer = await fetch(address, { signal: AbortSignal.timeout(15000) });
      const text = await answer.text();
      if (answer.ok && text.trim().startsWith("{")) return JSON.parse(text).articles || [];
    } catch (error) {
      // Too busy or too slow. Try once more below.
    }
    if (turn === 1) await new Promise(function (done) { setTimeout(done, 6000); });
  }
  throw new Error("No answer from GDELT");
}

// Keeps the headlines worth showing: from a news site we know, with the
// name or topic in the headline itself, each story once, and the newest first.
function pickHeadlines(articles, plan) {
  const words = plan.search.map(function (word) { return word.replace(/[^A-Za-z0-9]+/g, " ").trim().toLowerCase(); });
  const seen = new Set();
  return articles.map(function (article) {
    const site = article.domain.replace(/^(www|m|amp)\./, "");
    const day = article.seendate.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d).*/, "$1-$2-$3T$4:$5Z");
    return { title: tidy(article.title).replace(/ ([.,:;!?%’'])/g, "$1").replace(/(\d)\. (\d)/g, "$1.$2"), link: article.url, from: Object.hasOwn(newsSites, site) ? newsSites[site] : "", date: new Date(day) };
  }).filter(function (story) {
    if (!story.from || !/^https?:\/\//.test(story.link)) return false;
    const plain = " " + story.title.replace(/[’']s\b/g, "").replace(/[^A-Za-z0-9]+/g, " ").toLowerCase() + " ";
    if (!words.some(function (word) { return plain.includes(" " + word + " "); })) return false;
    const start = plain.slice(0, 60);
    if (seen.has(start)) return false;
    seen.add(start);
    return true;
  }).sort(function (a, b) { return b.date - a.date; }).slice(0, 15);
}

// The Bank of Canada sets the rate that GIC rates follow.
async function askBankOfCanada() {
  const answer = await fetch("https://www.bankofcanada.ca/content_type/press-releases/feed/", { signal: AbortSignal.timeout(15000) });
  if (!answer.ok) throw new Error("No answer from the Bank of Canada");
  const feed = new DOMParser().parseFromString(await answer.text(), "text/xml");
  return [...feed.getElementsByTagName("item")].map(function (item) {
    const read = function (tag) { return item.getElementsByTagName(tag)[0]?.textContent || ""; };
    return { title: tidy(read("title")), link: read("link"), from: "Bank of Canada", date: new Date(read("dc:date")) };
  }).filter(function (story) {
    return story.link.startsWith("https://www.bankofcanada.ca/") && /rate|inflation|monetary/i.test(story.title);
  }).slice(0, 8);
}


// ---------- 4. SHOWING THE NEWS ----------
function storyList(stories) {
  const list = make("ul");
  list.className = "headlines";
  for (const story of stories) {
    const item = make("li");
    const link = outsideLink(story.title, story.link).firstChild;
    const day = isNaN(story.date) ? "" : " · " + story.date.toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
    item.append(link, make("small", story.from + day));
    list.append(item);
  }
  return list;
}

// Other good places to look. These open the right page on each site.
function moreSources(plan) {
  const google = "https://news.google.com/search?q=" + encodeURIComponent(plan.links + " when:30d");
  if (gic) {
    return [
      ["Google News", "Headlines about this bank and its rates", google],
      ...(plan.american ? [
        ["Federal Reserve", "Decisions about US interest rates", "https://www.federalreserve.gov/newsevents/pressreleases.htm"],
        ["FDIC", "How savings in US banks are protected", "https://www.fdic.gov/resources/deposit-insurance/"],
      ] : [
        ["Bank of Canada", "Decisions about interest rates", "https://www.bankofcanada.ca/press/press-releases/"],
        ["CDIC", "How savings in Canadian banks are protected", "https://www.cdic.ca/"],
      ]),
    ];
  }
  const canadian = /^TSX/.test(id);
  const sources = [
    ["Google News", "Headlines from many news sites", google],
    ["Yahoo Finance", "News, numbers and discussion", yahooLink("", "news").firstChild.href],
  ];
  if (canadian) {
    sources.push(["The Globe and Mail", "Canadian business news", "https://www.theglobeandmail.com/investing/"]);
    sources.push(["SEDAR+", "Official documents that Canadian companies and funds must publish", "https://www.sedarplus.ca/"]);
  } else {
    sources.push(["CNBC", "News and numbers", "https://www.cnbc.com/quotes/" + encodeURIComponent(symbol)]);
    sources.push(["SEC", "Official documents that US companies and funds must publish",
      "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=" + encodeURIComponent(symbol.replace(".", "-"))]);
  }
  return sources;
}

// Puts all the news on the page. "news" is the box beside the chart.
async function showNews() {
  const plan = newsPlan();
  const news = addBox(plan.title);
  news.className = "box news";
  news.append(make("p", "Looking for the latest headlines…"));

  // The second box: TradingView's stories, or the Bank of Canada for a GIC.
  const second = addBox("");
  const secondTitle = second.previousSibling;
  const fillSecond = async function (box, title) {
    if (gic && !plan.american) {
      title.textContent = "From the Bank of Canada";
      box.className = "box news";
      box.replaceChildren(make("p", "Loading…"));
      const stories = await askBankOfCanada().catch(function () { return []; });
      box.replaceChildren(stories.length > 0 ? storyList(stories) : make("p", "The announcements could not load. Refresh the page in a minute."));
      return;
    }
    const story = plan.story || "SP:SPX";
    title.textContent = "TradingView stories about " + (storyNames[story] || knownName() || symbol);
    box.className = "box";
    box.replaceChildren();
    showWidget(box, "timeline", { feedMode: "symbol", symbol: story, displayMode: "regular" });
  };

  // The third box: other places to look.
  const places = addBox("More places to look");
  places.className = "box fit";
  const list = make("ul");
  list.className = "headlines";
  for (const [name, about, address] of moreSources(plan)) {
    const item = make("li");
    item.append(outsideLink(name, address).firstChild, make("small", about));
    list.append(item);
  }
  places.append(list);

  let stories = [];
  const secondReady = fillSecond(second, secondTitle);
  try {
    stories = pickHeadlines(await askGdelt(plan), plan);
  } catch (error) {
    // Handled below, the same way as finding nothing.
  }
  await secondReady;
  if (stories.length > 0) {
    news.replaceChildren(...(plan.note ? [make("p", plan.note)] : []), storyList(stories));
    return;
  }
  // No headlines? Move the second box up here, so this one is never empty.
  second.parentElement.remove();
  fillSecond(news, news.previousSibling);
}

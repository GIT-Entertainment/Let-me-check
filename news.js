// This file shows the latest news on the page of one stock, ETF or GIC.
// Headlines come from three places:
//   1. The headlines we collect several times an hour from the news sites in news-rules.js.
//      They are found by GDELT, a free project that reads news sites all over the world.
//   2. TradingView's own stories.
//   3. The Bank of Canada's announcements, for GICs.


// ---------- 1. WHAT THIS PAGE'S NEWS IS ABOUT ----------
// What each TradingView feed is called on the page.
const storyNames = {
  "SP:SPX": "US stock market", "NASDAQ:NDX": "Nasdaq", "BITSTAMP:BTCUSD": "Bitcoin",
  "TVC:SILVER": "Silver", "TVC:GOLD": "Gold", "TVC:USOIL": "Oil",
};

// TradingView has no stories, or only very old ones, for most companies.
// These had stories from this year when we checked all of ours on December 26, 2026.
// Other pages leave that box out, so nobody sees an empty one.
const hasStories = [
  "NASDAQ:NVDA", "NASDAQ:GOOGL", "NASDAQ:AMD", "NASDAQ:PLTR", "NASDAQ:MSFT", "NASDAQ:RKLB", "NASDAQ:SPCX",
  "NASDAQ:AAPL", "NASDAQ:AMZN", "NASDAQ:INTC", "NASDAQ:WMT", "NASDAQ:TSLA", "NASDAQ:SBUX",
  "NYSE:NET", "NYSE:PL", "NYSE:BRK.B", "NYSE:CRM", "NYSE:IBM", "NYSE:NKE",
];

// "own" is news about the item itself. "sector" is news about what it belongs to.
// The box beside the chart shows its own news. If there is none, it shows the sector.
function newsPlan() {
  if (gic) {
    const american = (isBank ? bankGics.find(function (one) { return one.bank === id; })?.currency : gicCurrency(gic)) === "USD";
    return {
      own: Object.hasOwn(banks, gic.bank) ? bankSearch(gic.bank) : null, ownTitle: "News about " + gic.bank,
      sector: rateSearch(american ? "US" : "Canada"), sectorTitle: "Interest rate news",
      american: american, links: "\"" + gic.bank + "\" " + (american ? "CD rates" : "GIC rates"),
    };
  }
  if (type === "market") {
    const topic = topicOf(marketPages[id].news); // the Canadian market, or the stock market
    return { own: null, ownTitle: "", sector: fundSearch(topic), sectorTitle: topic.about + " news", links: marketPages[id].index };
  }
  if (isFund) {
    // Some funds hold one company only, such as "Harvest SpaceX Enhanced High Income Shares ETF".
    const fund = knownName() || "";
    const single = Object.values(stockLists).flat().map(companyName).find(function (name) {
      return /shares|yield|covered|leveraged|daily|\dx/i.test(fund) && (" " + fund + " ").includes(" " + plainName(name) + " ");
    });
    const topic = topicOf(fund + " " + (shortNotes[id] || ""));
    return {
      own: oneFundSearch(symbol, ""), ownTitle: "News about " + symbol,
      sector: single ? companySearch(single, [], true) : fundSearch(topic), sectorTitle: (single ? plainName(single) : topic.about) + " news",
      story: single ? "" : topic.story, links: symbol + " ETF",
    };
  }
  const name = plainName(knownName() || symbol);
  const group = Object.keys(stockLists).find(function (one) { return stockLists[one].includes(id); }) || (listed && listed.category);
  return {
    own: companySearch(name, [], true), ownTitle: "News about " + name,
    sector: Object.hasOwn(groupTopics, group || "") ? groupSearch(group) : fundSearch(topicOf("")), sectorTitle: (group || "Stock market") + " news",
    story: [id, otherVersions[id]].find(function (one) { return hasStories.includes(one); }), links: name + " stock",
  };
}


// ---------- 2. GETTING THE HEADLINES ----------
const savedNews = "https://raw.githubusercontent.com/GIT-Entertainment/Let-me-check/headlines/";

// Gets one saved file. A company without headlines has no file.
async function getSaved(file) {
  const answer = await fetch(savedNews + file + ".json", { signal: AbortSignal.timeout(8000) });
  if (answer.status === 404) return null;
  if (!answer.ok) throw new Error("No answer from the saved headlines");
  return answer.json();
}

async function getStories(search) {
  const oldest = new Date(Date.now() - 45 * 86400000);
  return ((await getSaved(search.file)) || []).filter(function (story) {
    return !isLawFirmAdvert(story);
  }).map(function (story) {
    return { title: story.title, link: story.link, from: newsSites[story.site] || "", about: story.about, date: new Date(story.date) };
  }).filter(function (story) {
    return story.from && /^https?:\/\//.test(story.link) && story.date > oldest;
  });
}

// The Bank of Canada sets the rate that GIC rates follow.
async function askBankOfCanada() {
  const answer = await fetch("https://www.bankofcanada.ca/content_type/press-releases/feed/", { signal: AbortSignal.timeout(15000) });
  if (!answer.ok) throw new Error("No answer from the Bank of Canada");
  const feed = new DOMParser().parseFromString(await answer.text(), "text/xml");
  return [...feed.getElementsByTagName("item")].map(function (item) {
    const read = function (tag) { return item.getElementsByTagName(tag)[0]?.textContent || ""; };
    return { title: tidy(read("title")), link: read("link"), from: "Bank of Canada", about: tidy(read("description")), date: new Date(read("dc:date")) };
  }).filter(function (story) {
    return story.link.startsWith("https://www.bankofcanada.ca/") && /rate|inflation|monetary/i.test(story.title);
  }).slice(0, 8);
}


// News reports come first. Sites marked "(opinion)" in news-rules.js mostly publish one writer's
// view, and their headlines can read like tips, so they always come after the reports. Inside each
// group the order stays as it was: newest first.
function reportsFirst(stories) {
  const isOpinion = function (story) { return /\(opinion\)/.test(story.from); };
  return [...stories.filter(function (story) { return !isOpinion(story); }), ...stories.filter(isOpinion)];
}

// A headline without capitals, marks or the site's name at its end, to see if two are the same story.
function headlineKey(story) {
  return story.title.toLowerCase().replace(/\s+[|–—-]\s+[^|–—-]{0,40}$/, "").replace(/[^a-z0-9]+/g, " ").trim();
}

// Leaves out the stories that "shown" has already, so no headline is on the page twice.
function withoutRepeats(stories, shown) {
  const links = new Set(shown.map(function (story) { return story.link; }));
  const titles = new Set(shown.map(headlineKey));
  return stories.filter(function (story) { return !links.has(story.link) && !titles.has(headlineKey(story)); });
}


// ---------- 3. SHOWING THE NEWS ----------
function storyList(stories) {
  const list = make("ul");
  list.className = "headlines";
  for (const story of stories) {
    const item = make("li");
    const link = outsideLink(story.title, story.link).firstChild;
    const day = isNaN(story.date) ? "" : " · " + story.date.toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
    item.append(link, make("small", story.from + day));
    // See story-box.js
    if (story.about) opensHere(link, { title: story.title, address: story.link, from: story.from, day: day.slice(3), getText: function () { return story.about; } });
    item.className = "with-summary"; // see summary.js
    item.append(story.about ? summaryButton(story.title, story.from, function () { return story.about; }) : sourceLink(story.title, story.link));
    list.append(item);
  }
  return list;
}

// Other good places to look. These open the right page on each site.
// "covered": our own headlines show and are fresh, so Google News and Yahoo are left out.
function moreSources(plan, covered) {
  const google = "https://news.google.com/search?q=" + encodeURIComponent(plan.links + " when:30d");
  if (gic) {
    return [
      ...(covered ? [] : [["Google News", "Headlines about this bank and its rates", google]]),
      ...(plan.american ? [
        ["Federal Reserve", "Decisions about US interest rates", "https://www.federalreserve.gov/newsevents/pressreleases.htm"],
        creditUnionProtection[gic.bank] || ["FDIC", "How savings in US banks are protected", "https://www.fdic.gov/resources/deposit-insurance/"],
      ] : [
        ["Bank of Canada", "Decisions about interest rates", "https://www.bankofcanada.ca/press/press-releases/"],
        creditUnionProtection[gic.bank] || ["CDIC", "How savings in Canadian banks are protected", "https://www.cdic.ca/"],
      ]),
    ];
  }
  const canadian = /^TSX/.test(id);
  const sources = covered ? [] : [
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

// Adds a titled box with a list of stories.
function addStories(title, stories) {
  const box = addBox(title);
  box.className = "box news";
  box.append(storyList(stories));
  allHeadlines(box);
  return box;
}

// On a phone a box shows its first 5 headlines, so the news doesn't scroll inside a page that
// scrolls too. This button shows the others. style.css hides the button on a computer.
function allHeadlines(box) {
  if (box.querySelectorAll(".headlines > li").length <= 5) return;
  const button = make("button", "All headlines");
  button.type = "button";
  button.className = "all-headlines";
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", function () {
    const place = button.getBoundingClientRect().top;
    const open = box.classList.toggle("expanded");
    button.textContent = (open ? "Fewer" : "All") + " headlines";
    button.setAttribute("aria-expanded", open);
    // The page got shorter, so move it to keep the button where you pressed it.
    if (!open) scrollBy({ top: button.getBoundingClientRect().top - place, behavior: "instant" });
  });
  box.after(button);
}

// Puts all the news on the page.
async function showNews() {
  const plan = newsPlan();
  const news = addBox("Latest news");
  news.className = "box news";
  news.append(make("p", "Loading the latest headlines…"));

  let failed = false;
  const get = function (search) {
    return search ? getStories(search).catch(function () { failed = true; return []; }) : [];
  };
  const [ownFound, sectorFound, updated, bank] = await Promise.all([
    get(plan.own), get(plan.sector), getSaved("updated").catch(function () { return null; }),
    gic && !plan.american ? askBankOfCanada().catch(function () { return []; }) : [],
  ]);

  const own = reportsFirst(ownFound);
  const sector = reportsFirst(withoutRepeats(sectorFound, own));

  // Beside the chart: news about this one, or else news about its sector.
  const first = own.length > 0 ? own : sector;
  if (first.length > 0) {
    news.previousSibling.textContent = own.length > 0 ? plan.ownTitle : plan.sectorTitle;
    news.replaceChildren(storyList(first));
    if (updated) {
      const time = new Date(updated.time).toLocaleString("en-CA", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
      news.append(make("p", "Last checked " + endDot(time)));
    }
    allHeadlines(news);
  } else {
    news.replaceChildren(make("p", failed ? "The headlines could not load. Refresh the page in a minute, or use the links below." :
      "No headlines from the last few weeks. The links below may have more."));
  }

  if (own.length > 0 && sector.length > 0) addStories(plan.sectorTitle, sector);
  if (bank.length > 0) addStories("From the Bank of Canada", bank);

  const places = addBox("More places to look");
  places.className = "box fit";
  const list = make("ul");
  list.className = "headlines";
  const fresh = updated && Date.now() - new Date(updated.time) < 24 * 60 * 60 * 1000; // headlines are collected all day
  for (const [name, about, address] of moreSources(plan, own.length > 0 && fresh)) {
    const item = make("li");
    item.append(outsideLink(name, address).firstChild, make("small", about));
    list.append(item);
  }
  places.append(list);

  if (plan.story) {
    const box = addBox((storyNames[plan.story] || knownName() || symbol) + " stories");
    showWidget(box, "timeline", { feedMode: "symbol", symbol: plan.story, displayMode: "regular" });
  }
}

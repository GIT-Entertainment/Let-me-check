// This file runs the page for one stock, ETF or GIC.
// Lines that start with // are notes for you. The browser skips them.


// ---------- 1. WHAT SHOULD THIS PAGE SHOW? ----------
// The web address ends with something like ?type=stock&id=TSX:RY
// A company with its own page, such as stocks/nvidia, has it written in <body> instead.
const address = new URLSearchParams(location.search);
const onOwnPage = Boolean(document.body.dataset.id);
const pressed = address.get("tvwidgetsymbol"); // a company someone clicked in a list on the page of a market
const type = document.body.dataset.type || (pressed ? "stock" : address.get("type")); // "stock", "etf", "gic" or "market"
const id = document.body.dataset.id || pressed || address.get("id") || "";

// An old link to something that has its own page now goes there.
if (!onOwnPage && Object.hasOwn(ownPages, id)) location.replace(ownPages[id]);

// For a GIC, the id is a place in your own list, such as 0, or the name of a bank.
const isBank = type === "gic" && Object.hasOwn(banks, id);
const gic = isBank ? { bank: id } : type === "gic" && /^\d+$/.test(id) ? loadGics()[id] : null;
const isFund = type === "etf";
const symbol = type === "gic" ? "" : id.split(":")[1];


// The name is in the top twice: the big one, and the one in the slim line after you scroll.
function showName(name) {
  find("name").textContent = name;
  find("slim-name").textContent = name;
}


// Puts the logo in front of the name. logos.js says which logos there are. A fund shows the
// logo of the company that runs it, and a GIC shows the logo of its bank.
function showLogo(name) {
  let tries = [id, otherVersion(id)];
  if (gic) tries = ["bank " + shortBankName(gic.bank)];
  if (isFund) tries = Object.keys(logos).filter(function (one) { return ("fund " + name).startsWith(one + " "); });
  const key = tries.find(function (one) { return Object.hasOwn(logos, one); });
  if (!key) return;

  const wide = Math.abs(logos[key]); // how many times wider than tall
  const picture = make("img");
  picture.alt = ""; // the name is right beside it
  const show = function (yes) {
    find("logo").hidden = !yes;
    find("report").classList.toggle("has-logo", yes);
  };
  picture.addEventListener("error", function () { show(false); });
  picture.src = logoFile(key);
  find("report").style.setProperty("--wide", wide);
  find("logo").classList.toggle("dark", logos[key] < 0); // a white logo needs a dark tile
  find("logo").replaceChildren(picture);
  show(true);
}


// ---------- 2. FINDING THE COMPANY ON WIKIPEDIA ----------
// Asks a website for information and waits for the answer.
async function ask(start, settings) {
  // Wikipedia asks websites to say who they are.
  const headers = start === wikipedia ? { "Api-User-Agent": "LetMeCheck/1.0 (https://letmecheck.ca)" } : {};
  const answer = await fetch(start + new URLSearchParams(settings), { headers: headers });
  if (!answer.ok) throw new Error("No answer from " + start);
  return answer.json();
}

const wikipedia = "https://en.wikipedia.org/w/api.php?";

// Lets the browser and Wikipedia reuse an answer for a day (86,400 seconds),
// so many visitors don't mean many requests.
const reuse = { maxage: 86400, smaxage: 86400 };

// Finds the title of the right Wikipedia page, or "" if there is none.
async function findTitle() {
  if (gic) {
    if (Object.hasOwn(banks, gic.bank)) return banks[gic.bank];
    const found = await ask(wikipedia, {
      action: "query", list: "search", srsearch: gic.bank + " bank Canada", srlimit: 1, format: "json", origin: "*", ...reuse,
    });
    return found.query.search.length > 0 ? found.query.search[0].title : "";
  }
  if (Object.hasOwn(wikipediaPages, id)) return wikipediaPages[id];
  if (!listed) return "";
  if (isFund) {
    // The first word of a fund's name says who runs it.
    return fundCompanies[listed.name.split(" ")[0]] || "";
  }
  const found = await ask(wikipedia, {
    action: "query", list: "search", srsearch: listed.name, srlimit: 1, format: "json", origin: "*", ...reuse,
  });
  return found.query.search.length > 0 ? found.query.search[0].title : "";
}

const fundCompanies = {
  iShares: "BlackRock", Vanguard: "The Vanguard Group", BMO: "Bank of Montreal", TD: "Toronto-Dominion Bank",
  RBC: "Royal Bank of Canada", Invesco: "Invesco", SPDR: "State Street Corporation", State: "State Street Corporation", Schwab: "Charles Schwab Corporation",
  Fidelity: "Fidelity Investments", VanEck: "VanEck", JPMorgan: "JPMorgan Chase", Dimensional: "Dimensional Fund Advisors",
  WisdomTree: "WisdomTree", ProShares: "ProShares", ARK: "Ark Invest", CIBC: "Canadian Imperial Bank of Commerce",
};

// Is this really the company's page? Its fact box should show the same symbol.
// Better no background than the background of another company.
function isSameCompany(page) {
  const symbols = [listed.us, listed.toronto].filter(Boolean).map(function (stock) {
    return stock.split(":")[1];
  });
  const words = factRow(page, /^traded as$/i).join(" ").split(/[^A-Z0-9.]+/);
  return symbols.some(function (one) { return words.includes(one); });
}

// Gets the whole Wikipedia page, so the buttons can pick parts from it.
async function getCompany() {
  const title = await findTitle();
  if (!title) return null;
  const answer = await ask(wikipedia, {
    action: "parse", page: title, prop: "text", redirects: 1, format: "json", formatversion: 2, origin: "*", ...reuse,
  });
  const page = new DOMParser().parseFromString(answer.parse.text, "text/html");
  if (!gic && !isFund && !Object.hasOwn(wikipediaPages, id) && !isSameCompany(page)) return null;
  // Take out footnotes, edit links and other bits we don't want to read.
  page.querySelectorAll("sup, style, .geo-inline, .mw-editsection, .hatnote, .noprint").forEach(function (part) {
    part.remove();
  });
  return {
    title: answer.parse.title,
    name: title.replace(/ \(.*\)$/, ""), // "Target (store)" becomes "Target"
    page: page,
    link: "https://en.wikipedia.org/wiki/" + encodeURIComponent(answer.parse.title.replaceAll(" ", "_")),
  };
}

// Turns line breaks and odd spaces into single normal spaces.
function tidy(text) {
  return text.replace(/\s+/g, " ").trim();
}

// Some names and times already end with a dot, such as "EQB Inc." and "8:30 p.m.", so they don't get a second one.
function endDot(name) {
  return name.endsWith(".") ? name : name + ".";
}

// Reads one row of the fact box at the side of a Wikipedia page.
function factRow(page, label) {
  for (const row of page.querySelectorAll(".infobox tr")) {
    const heading = row.querySelector("th");
    const value = row.querySelector("td");
    if (heading && value && label.test(tidy(heading.textContent))) {
      // Each line or list item becomes one entry.
      const copy = value.cloneNode(true);
      copy.querySelectorAll("br").forEach(function (br) { br.replaceWith("\n"); });
      copy.querySelectorAll("li, div").forEach(function (part) { part.append("\n"); });
      const lines = copy.textContent.split("\n").map(tidy).filter(Boolean);
      // A line such as "(Chairman)" belongs to the name on the line before it.
      return lines.reduce(function (entries, line) {
        if (line.startsWith("(") && entries.length > 0) entries[entries.length - 1] += " " + line;
        else entries.push(line);
        return entries;
      }, []);
    }
  }
  return [];
}

// Finds the parts of a Wikipedia page whose heading matches, and copies the start of each.
function matchingParts(page, words) {
  const parts = [];
  for (const heading of page.querySelectorAll("h2, h3, h4")) {
    if (!words.test(heading.textContent)) continue;
    const paragraphs = [];
    const items = [];
    // Walk down the page until the next heading.
    let next = (heading.closest(".mw-heading") || heading).nextElementSibling;
    while (next && !next.matches(".mw-heading, h2, h3, h4")) {
      if (next.matches("p") && tidy(next.textContent)) paragraphs.push(tidy(next.textContent));
      for (const item of next.querySelectorAll("li")) items.push(tidy(item.textContent));
      next = next.nextElementSibling;
    }
    if (paragraphs.length + items.length > 0) {
      parts.push({
        heading: tidy(heading.textContent),
        paragraphs: paragraphs.slice(0, 2),
        items: items.slice(0, 15),
        anchor: heading.id,
      });
    }
  }
  return parts.slice(0, 5);
}


// Cuts a paragraph into sentences. The browser thinks a sentence ends after "U.S."
// or "Inc.", so those pieces are joined again.
function sentencesOf(text) {
  const splitter = new Intl.Segmenter("en", { granularity: "sentence" });
  const sentences = [];
  let joinNext = false;
  for (const { segment } of splitter.segment(text)) {
    if (joinNext) sentences[sentences.length - 1] += segment;
    else sentences.push(segment);
    joinNext = /\b(U\.S|U\.K|Inc|Corp|Co|Ltd|No|vs?|Dr|Mr|Mrs|Ms|Jr|Sr|St)\.\s*$/.test(segment);
  }
  return sentences;
}

// Finds sentences anywhere on the page that mention certain words, newest first.
// A paragraph counts as new if it mentions a recent year.
function mentions(page, words) {
  const thisYear = new Date().getFullYear();
  const found = [];
  for (const paragraph of page.querySelectorAll("p")) {
    const text = tidy(paragraph.textContent);
    if (!words.test(text)) continue;
    const years = (text.match(/\b(19|20)\d\d\b/g) || []).map(Number).filter(function (year) {
      return year <= thisYear;
    });
    const matching = sentencesOf(text).filter(function (sentence) { return words.test(sentence); }).map(function (sentence) {
      if (!sentence.trim().endsWith(":")) return sentence;
      // "The largest shareholders were:" means nothing without the list below it.
      const next = paragraph.nextElementSibling;
      if (!next || !next.matches("ul, ol")) return "";
      return sentence.trim() + " " + [...next.querySelectorAll("li")].slice(0, 10).map(function (item) { return tidy(item.textContent); }).join("; ") + ".";
    }).filter(Boolean);
    if (matching.length > 0 && years.length > 0) found.push({ text: matching.join(" "), year: Math.max(...years) });
  }
  found.sort(function (a, b) { return b.year - a.year; });
  return found.slice(0, 6).map(function (item) { return item.text; });
}


// ---------- 3. THE SIX BUTTONS ----------
// Earnings, Dividends and Interest are in money.js. The other four read the Wikipedia page:
// "words" finds the right parts of the Wikipedia page by their headings.
// "mentions" finds sentences anywhere on the page.
// "news" is what gets added to the news search.
const topics = {
  Lawsuits: {
    title: "Lawsuits and controversies",
    words: /lawsuit|litigation|legal|antitrust|controvers|criticism|settlement|fraud/i,
    mentions: /\b(lawsuits?|sued|class action|antitrust|fined)\b/i,
    news: "lawsuit",
    factsOf: function () { return type === "stock" ? exactSymbol() : ""; }, // the official summaries, only for stocks
  },
  Investments: {
    title: "Where the company is investing",
    factsOf: function () { return type === "stock" ? exactSymbol() : ""; },
    mentions: /\b(invested|invests|investing|to invest|acquired|acquires|to acquire|acquisition of|stake in|joint venture)\b/i,
    fact: /^(subsidiaries|divisions)$/i,
    factTitle: "Companies and divisions it owns",
    news: "invests OR acquisition OR stake",
  },
  Investors: {
    title: "Who is investing in the company",
    factsOf: function () { return type === "stock" ? exactSymbol() : ""; },
    words: /ownership|shareholder|investors/i,
    mentions: /\b(shareholders?|stockholders?|investors include|invested in the company|funding round|public offering|venture capital)\b/i,
    fact: /^owners?$/i,
    factTitle: "Main owners",
    news: "shareholders OR investors",
  },
  CEO: {
    title: "CEO and board",
    words: /leadership|management|board of directors|governance|executives/i,
    fact: /^key people$/i,
    factTitle: "Key people",
    news: "CEO OR board",
  },
  Earnings: { title: "Earnings reports", parts: earningsParts },
  // A GIC pays interest, not dividends.
  ...(gic ? { Interest: { title: "Interest", parts: interestParts } } :
    { Dividends: { title: isFund ? "Dividends and distributions" : "Dividends", parts: dividendParts, factsOf: function () { return isFund ? exactSymbol() : companyBehind().stock; } } }),
};

// Companies and funds that are not in lists.js are looked up in our search lists,
// to get the name and the version in the other currency.
let listed = null;

async function lookUp() {
  if (gic || type === "market" || !symbol || (Object.hasOwn(shortNotes, id) && !Object.hasOwn(moreNames, id))) return;
  try {
    listed = await findListed(id, isFund ? "etf" : "stock");
  } catch (error) {
    // The page still works. It shows the symbol instead of the name.
  }
  if (!listed) return;
  const other = id.startsWith("TSX") ? listed.us : listed.toronto;
  if (other) otherVersions[id] = other;
}

const listedPromise = lookUp();

// One without its own page gets an address such as letmecheck.ca/go/nyse-nio in the browser. Behind it is
// a small page with the name in it (make-pages.js), so a link you share shows the company or fund.
function showShareAddress() {
  if (onOwnPage || Object.hasOwn(ownPages, id) || (!listed && !isBank && !Object.hasOwn(shortNotes, id))) return;
  let real = id; // the version in our lists: "US:B" has no page, "NYSE:B" does
  if (listed && listed.toronto !== id) real = listed.us;
  const place = "/go/" + ((isBank ? "gic-" : "") + real).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  if (location.protocol === "https:" || location.hostname === "localhost") history.replaceState(history.state, "", place);
}
// The official background, if we have it (background.js). Otherwise null, and the page asks Wikipedia.
const backgroundPromise = listedPromise.then(async function () {
  if (isFund) return whoRuns(await loadFacts("fund-companies"), knownName());
  if (gic) return whoRuns(await loadFacts("banks"), shortBankName(gic.bank) || gic.bank);
  if (type === "market") return null; // a market is not a company: we keep no facts file for it
  const facts = await loadFacts(exactSymbol());
  return facts.background || null;
}).catch(function () { return null; });

// Asks Wikipedia the first time something needs it. With an official background, that is only
// when you open Investments, Investors or Lawsuits.
let companyPromise = null;
function askForCompany() {
  companyPromise = companyPromise || listedPromise.then(getCompany).catch(function () { return "problem"; });
  return companyPromise;
}

// A link that opens in a new tab.
function outsideLink(text, href) {
  const link = make("a", text);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  const line = make("p");
  line.append(link);
  return line;
}

// "when:90d" means: only news from the last 90 days.
function newsLink(text, search) {
  return outsideLink(text, "https://news.google.com/search?q=" + encodeURIComponent(search + " when:90d"));
}

// Yahoo Finance adds letters to Canadian symbols: SU on the TSX is SU.TO.
function yahooLink(text, part) {
  const ending = { TSX: ".TO", TSXV: ".V" }[id.split(":")[0]] || "";
  const yahooSymbol = symbol.replace(".", "-") + ending;
  return outsideLink(text, "https://finance.yahoo.com/quote/" + encodeURIComponent(yahooSymbol) + "/" + part + "/");
}

let openTopic = "";

async function showTopic(name) {
  openTopic = name;
  showTopicButtons();
  const box = find("topic");
  box.hidden = name === "";
  if (name === "") return;

  const topic = topics[name];
  // On its own page, the official lawsuit summary is already in the page, so it shows right away.
  const written = name === "Lawsuits" ? document.querySelector("#written [data-topic=Lawsuits]") : null;
  box.replaceChildren(make("h2", topic.title), ...(written ? written.cloneNode(true).children : []), make("p", "Loading…"));
  let facts = {};
  if (topic.factsOf) {
    await listedPromise; // for the company's exact symbol
    facts = await loadFacts(topic.factsOf()); // see facts.js
  }
  if (openTopic !== name) return;
  if (facts === "problem") {
    box.replaceChildren(make("h2", topic.title), make("p", "This part could not load. Check your internet connection, then open it again."), closeButton());
    return;
  }
  if (topic.parts) {
    await listedPromise; // for the company's name
    if (openTopic !== name) return;
    box.replaceChildren(make("h2", topic.title), ...topic.parts(facts), closeButton());
    return;
  }
  // The official summaries are part of this site, so they show before Wikipedia answers.
  const official = name === "Lawsuits" ? lawsuitParts(facts.lawsuits) : name === "Investments" ? [...purchaseParts(facts.purchases), ...stakeParts(facts.owners)] : [];
  const owners = name === "Investors" ? ownerParts(facts.owners) : [];
  if (owners.length > 0) {
    await listedPromise; // for the company's name
    if (openTopic !== name) return;
    const elsewhere = checkedLately("owners", exactSymbol()) ? [] : [newsLink("Latest news: " + knownName() + " investors", '"' + knownName() + '" (' + topic.news + ")"),
      yahooLink("See the biggest shareholders on Yahoo Finance", "holders")]; // see regular-checks.js
    box.replaceChildren(make("h2", topic.title), ...elsewhere, ...owners, closeButton());
    return;
  }
  if (official.length > 0) {
    box.replaceChildren(make("h2", topic.title), ...official, make("p", "Loading more…"));
  }
  const background = await backgroundPromise;
  if (openTopic !== name) return; // you clicked another button while waiting
  if (name === "CEO" && background && background.ceo) {
    const person = background.ceo[0].replace(/ \([^)]*\)/, "");
    const elsewhere = checkedLately("leaders", exactSymbol()) ? [] : [newsLink("News about " + person, '"' + person + '" ' + knownName())]; // see regular-checks.js
    box.replaceChildren(make("h2", topic.title), ...elsewhere, ...leaderParts(background), closeButton());
    return;
  }
  const company = await askForCompany();
  if (openTopic !== name) return;

  const found = company && company !== "problem" ? company : null;
  const who = found ? found.name : gic ? gic.bank : knownName() || symbol + (isFund ? " ETF" : " stock");
  const parts = [make("h2", topic.title), ...official];

  if (company === "problem") {
    parts.push(make("p", (official.length > 0 ? "Wikipedia" : "The company facts") + " could not load. Check your internet connection, wait a minute, then refresh."));
  } else if (!found) {
    parts.push(make("p", "No Wikipedia page was found for this one, so here are news links instead."));
  } else if (type !== "stock") {
    parts.push(make("p", "This is about " + (isFund ? found.name + ", the company that runs this fund." : endDot(found.name))));
  }

  // News first, because it is the newest.
  parts.push(newsLink("Latest news: " + who + " " + name.toLowerCase().replace("ceo", "CEO and board"), '"' + who + '" (' + topic.news + ")"));
  if (name === "Investors" && type === "stock") parts.push(yahooLink("See the biggest shareholders on Yahoo Finance", "holders"));
  // The biggest holdings come from our own fund numbers, unless those are missing or too old (see fund.js).
  const numbers = name === "Investments" && isFund ? trustedNumbers(id) : null;
  if (numbers?.holdings) {
    const list = make("ul");
    for (const [what, share] of numbers.holdings) list.append(make("li", what + ": " + share.toFixed(1) + "%"));
    const checked = make("p", "Checked on " + shortDay(numbers.checked) + ".");
    checked.className = "hint";
    parts.push(make("h3", "Biggest holdings of this fund" + (numbers.held ? " (" + shortDay(numbers.held) + ")" : "")), list,
      outsideLink("The fund's own page, by " + numbers.source[0], numbers.source[1]), checked);
  } else if (name === "Investments" && isFund) parts.push(yahooLink("See what is inside this fund on Yahoo Finance", "holdings"));

  // What Wikipedia says. With an official summary above it, it stays closed until you ask.
  const allParts = parts;
  if (found) {
    const parts = official.length > 0 ? [] : allParts;
    if (official.length > 0 || name === "Lawsuits") parts.push(make("p", "The rest comes from Wikipedia. We have not checked it against official records."));
    const facts = topic.fact ? factRow(found.page, topic.fact) : [];
    if (facts.length > 0) {
      parts.push(make("h3", topic.factTitle));
      const list = make("ul");
      for (const fact of facts.slice(0, 12)) {
        const item = make("li", fact);
        if (name === "CEO") {
          // "Jensen Huang (president and CEO)" becomes just "Jensen Huang".
          const person = fact.split(/[(,]/)[0].trim();
          const link = newsLink("News about " + person, '"' + person + '" ' + who).firstChild;
          item.append(" · ", link);
        }
        list.append(item);
      }
      parts.push(list);
    }
    const sentences = topic.mentions ? mentions(found.page, topic.mentions) : [];
    if (sentences.length > 0) {
      parts.push(make("h3", "What Wikipedia mentions, newer items first"));
      const list = make("ul");
      for (const text of sentences) list.append(make("li", text));
      parts.push(list, outsideLink("Read the whole Wikipedia page", found.link));
    }
    const sections = topic.words ? matchingParts(found.page, topic.words) : [];
    for (const section of sections) {
      parts.push(make("h3", section.heading));
      for (const text of section.paragraphs) parts.push(make("p", text));
      if (section.items.length > 0) {
        const list = make("ul");
        for (const text of section.items) list.append(make("li", text));
        parts.push(list);
      }
      parts.push(outsideLink("Read more on Wikipedia", found.link + "#" + encodeURIComponent(section.anchor)));
    }
    if (facts.length + sections.length + sentences.length === 0) {
      parts.push(make("p", "Wikipedia has nothing about this for " + endDot(who) + " The links above are the best place to look."));
    }
    if (official.length > 0) {
      const more = make("details");
      more.append(make("summary", name === "Lawsuits" ? "More from Wikipedia, including older cases" : "More from Wikipedia, not checked by us"), ...parts);
      allParts.push(more);
    }
  }

  box.replaceChildren(...allParts, closeButton());
}

function closeButton() {
  const close = make("button", "Close");
  close.className = "close";
  close.type = "button";
  close.addEventListener("click", function () {
    showTopic("");
    window.scrollTo(0, 0);
  });
  return close;
}

function showTopicButtons() {
  const buttons = Object.keys(topics).map(function (name) {
    const button = make("button", name);
    button.type = "button";
    button.setAttribute("aria-pressed", name === openTopic);
    button.addEventListener("click", function () {
      showTopic(name === openTopic ? "" : name); // a second click closes it
      window.scrollTo(0, 0); // it opens at the start of the page
    });
    return button;
  });
  find("topic-buttons").replaceChildren(...buttons);
}


// ---------- 4. THE BOXES ----------
// Adds a titled box to the page and gives it back, so it can be filled.
function addBox(title) {
  const part = make("div");
  const box = make("div");
  box.className = "box";
  part.append(make("h3", title), box);
  find("boxes").append(part);
  return box;
}

let priceBox;

function showStockOrFund() {
  showName(knownName() || symbol);
  showLogo(knownName());
  priceBox = addBox("Price over time");

  showNews(); // see news.js

  if (isFund) showFundNumbers(exactSymbol()); // see fund.js
  showPrice();
}

// The price line, and the lines under the name.
function showPrice() {
  const version = versionFor(id) || id; // no version in that market? Show the one there is.
  const currency = currencyOf(version);
  // This page has no CAD / USD switch, so it says which currency you are seeing.
  // It follows what you picked on the Stocks, ETFs or GICs page.
  const notes = [buyIn(id) + ".", "The price below is in " + (chosen.money || currency) + "."];
  if (!versionFor(id)) {
    notes.push("We have no " + (chosen.market === "toronto" ? "Toronto" : "New York") + " version, so this is the " + currency + " one.");
  }
  if (currency === "CAD" && currencyOf(id) === "USD" && !isFund) {
    notes.push("This is the Toronto version, usually called a CDR. It stands for a small part of one share, so its price is lower.");
  }
  if (needsConverting(currency)) {
    notes.push("It is converted from " + currency + " with " + convertedWith + ", because you chose " + chosen.money + " as your currency. For converted prices, TradingView's month covers about 4 weeks.");
  }
  find("company").textContent = niceName(version) + (shortNotes[id] ? " · " + shortNotes[id] : "");
  find("currency-note").textContent = notes.join(" ");
  find("short-line").textContent = symbol + " · " + (chosen.money || currency);

  showPeriods(version);
  window.addExchange?.(currency, priceBox); // see exchange.js. "?." because a page kept from before doesn't load it
  showRatios(version); // see ratios.js
}

// How far back the price line can go. After the | is how often it has a point:
// "1w|15" is one week with a point every 15 minutes, and 1D, 1W and 1M are a day, week and month.
const periods = {
  "1 day": "1d|1",
  "1 week": "1w|15",
  "1 month": "1m|60",
  "3 months": "3m|1D",
  "6 months": "6m|1D",
  "This year": "ytd|1D",
  "1 year": "12m|1D",
  "5 years": "60m|1W",
  "All": "all|1M",
};

// False in the first days of January, until the market has opened in the new year.
function tradedThisYear(version) {
  const state = marketState(marketOf(version));
  return !state || state.pricesFrom.slice(0, 4) === exchangeTime(new Date()).day.slice(0, 4);
}

let pickedPeriod = ""; // the time button the visitor pressed, for the full screen (see trader.js)

// The buttons above the price line. They are our own, because TradingView's don't fit on a phone.
function showPeriods(version) {
  const converted = needsConverting(currencyOf(version));
  const row = make("div");
  row.className = "choice periods";
  row.classList.toggle("eight", converted); // without "1 day", so that style.css can make even rows
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", "How far back the price goes");
  for (const name in periods) {
    let range = periods[name];
    if (converted) {
      // A converted price has only one point a day, so one day would be empty.
      if (name === "1 day") continue;
      range = range.replace(/\|\d+$/, "|1D");
    }
    // Before the first trading day of a new year, TradingView shows the last day of the old year here.
    if (name === "This year" && !tradedThisYear(version)) {
      row.classList.add("eight");
      continue;
    }
    const button = make("button", name);
    button.type = "button";
    button.addEventListener("click", function () {
      for (const other of row.children) other.setAttribute("aria-pressed", other === button);
      showPriceLine(version, range);
      pickedPeriod = name;
    });
    row.append(button);
  }
  priceBox.before(row);
  priceBox.parentElement.classList.add("with-periods");
  [...row.children].find(function (button) { return button.textContent === "1 year"; }).click(); // the one it starts with
  pickedPeriod = ""; // that was us, not the visitor
}

function showPriceLine(version, range) {
  const converted = needsConverting(currencyOf(version));
  const onTop = !(converted && innerWidth < 600); // where the price you point at shows
  const draw = function () {
    const settings = {
      symbols: [[symbol, convertedSymbol(version) + "|" + range.split("|")[0].toUpperCase()]],
      dateRanges: [range],
      hideDateRanges: true,
      chartType: "area",
      ...lineColors,
      scalePosition: "right",
      // A dot on the line shows where you point. Its price and date replace the big price on
      // top ("3"). With a mouse the latest price comes back when the pointer leaves. After a
      // touch it comes back with one tap on the graph: TradingView has no setting for that.
      // A converted price has a long name that doesn't fit on top on a phone: there the price
      // and date of the dot show at the right and bottom edge ("0").
      valuesTracking: onTop ? "3" : "0",
      gridLineColor: "rgba(165, 212, 255, 0.28)", // dotted lines across, one at every price on the right
      scaleMode: chartChoice("scale") === "percent" ? "Percentage" : "Normal",
    };
    if (!converted && chartChoice("shape") === "candles") {
      Object.assign(settings, { chartType: "candlesticks" }, candleColors);
      // One candle for every minute would be too thin to read. The other periods keep the steps
      // of the line, because other steps give a slightly different change under the name.
      if (range === "1d|1") settings.dateRanges = ["1d|5"];
    }
    if (!converted && chartChoice("shares") === "yes") settings.showVolume = true;
    showWidget(chart, "symbol-overview", settings, "Loading prices…");
    if (onTop && matchMedia("(hover: none)").matches) {
      showTipAfterTouch(chart, settings.chartType === "candlesticks" ? "candles" : "", draw);
    }
  };
  const chart = make("div");
  chart.className = "chart";
  priceBox.classList.add("chart-box");
  priceBox.replaceChildren(chartButtons(version, converted, draw), chart);
  window.placeExchange?.(priceBox); // see exchange.js
  draw();
}

// A touch leaves an older price on top of the graph. Then this button appears, which
// draws the graph again with the latest price. TradingView's graph doesn't tell our page about
// touches or prices, so two signs from the browser have to do:
// - "pressed" (:active): an iPhone gives it as soon as a finger is on the graph, and keeps it on
//   after the finger is gone. So only the first touch can be noticed, and nothing tells later if
//   the finger moved the dot or scrolled the page (tried on a real iPhone). The button comes at
//   that first touch: a button too many is better than an old price without one.
// - "just used" (userActivation): given when the finger lifts, for up to 5 seconds. Chrome only has
//   this one. If nothing outside the graph was used, it was the graph.
function showTipAfterTouch(chart, kind, drawAgain) {
  const graph = chart.firstElementChild; // a new one comes with every change of the buttons
  let ours = performance.now(); // when something outside the graph was last used
  let wasUsed = Boolean(navigator.userActivation?.isActive);
  const note = function () { ours = performance.now(); };
  // An iPhone only gives "pressed" on a page that listens to touchstart.
  const events = ["touchstart", "pointerdown", "pointerup", "touchend", "click", "keydown", "scroll"];
  const stop = function () {
    clearInterval(timer);
    for (const name of events) removeEventListener(name, note, true);
  };
  for (const name of events) addEventListener(name, note, { capture: true, passive: true });

  const show = function () {
    stop();
    // Only this small button lies over the graph, never anything bigger: the next slide must work.
    const tip = make("button", "Tap here for the current price");
    tip.type = "button";
    tip.className = "touch-tip " + kind; // candles have more numbers on top, so less room
    tip.addEventListener("click", drawAgain);
    chart.append(tip);
  };

  const timer = setInterval(function () {
    if (!graph.isConnected) return stop();
    const now = performance.now();
    const frame = graph.querySelector("iframe");
    const used = Boolean(navigator.userActivation?.isActive);
    const lifted = used && (now - ours > 5500 || (!wasUsed && now - ours > 500));
    wasUsed = used;
    if (document.fullscreenElement) return;
    if (frame?.matches(":active")) return show();
    if (lifted) {
      // Another box of TradingView on the screen could be the one that was touched.
      const seen = [...document.querySelectorAll("iframe")].filter(function (other) {
        const place = other.getBoundingClientRect();
        return place.height > 0 && place.bottom > 0 && place.top < innerHeight;
      });
      if (seen.length === 1 && seen[0] === frame) show();
    }
  }, 80);
}

// ---------- THE BUTTONS INSIDE THE CHART ----------
// What you pick stays picked on the next page, and the next time you visit.
const candleColors = {
  upColor: "#3ddc97", borderUpColor: "#3ddc97", wickUpColor: "#3ddc97",
  downColor: "#ff6b7d", borderDownColor: "#ff6b7d", wickDownColor: "#ff6b7d",
};

// Each group: its name in the browser's storage, what it is for, and its buttons. A button has
// the value that is saved, the text on it, and what it does. The first one is where it starts.
const chartGroups = [
  ["shape", "How the price is drawn", [["line", "Line", "The closing price as a line"], ["candles", "Candles", "Each candle shows the first, last, highest and lowest price"]]],
  ["scale", "The numbers on the right", [["price", id === "TSX:TSX" ? "Pts" : "$", "Show the price"], ["percent", "%", "Show the change in percent since the start"]]],
  ["shares", "Shares traded", [["yes", "Shares traded", "Bars at the bottom: how many shares were bought and sold"]]],
];

function chartChoice(name) {
  return readSetting("chart-" + name);
}

function chartButtons(version, converted, draw) {
  const row = make("div");
  row.className = "chart-buttons";
  for (const [name, label, buttons] of chartGroups) {
    // A converted price has no exact highs, lows and share counts, so it is always a line.
    if (converted && name !== "scale") continue;
    const single = buttons.length === 1; // a button to switch on and off
    const group = make("div");
    group.className = "choice";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", label);
    const show = function () {
      const now = chartChoice(name) || (single ? "" : buttons[0][0]);
      [...group.children].forEach(function (button, place) {
        button.setAttribute("aria-pressed", buttons[place][0] === now);
      });
    };
    for (const [value, text, meaning] of buttons) {
      const button = make("button", text);
      button.type = "button";
      button.title = meaning;
      if (text.length === 1) button.setAttribute("aria-label", meaning);
      button.addEventListener("click", function () {
        if (!single && button.getAttribute("aria-pressed") === "true") return; // already so
        saveSetting("chart-" + name, single && chartChoice(name) === value ? "" : value);
        show();
        draw();
      });
      group.append(button);
    }
    show();
    row.append(group);
  }
  // Not on an iPhone: Safari has no full screen for a part of a page there.
  if (document.fullscreenEnabled) row.append(fullScreenButton(version));
  return row;
}

// Fills the whole screen with a bigger graph that has more tools (trader.js). Esc also closes it.
// The graph on the page stays as it was underneath, and is back right away.
function fullScreenButton(version) {
  const button = make("button", "Full screen");
  button.type = "button";
  button.className = "full-screen";
  const place = priceBox.parentElement;
  button.addEventListener("click", function () {
    place.requestFullscreen().catch(function () {}); // the browser said no
  });
  place.onfullscreenchange = function () {
    const open = document.fullscreenElement === place;
    place.querySelector(".trader")?.remove();
    place.classList.toggle("trading", open);
    if (!open) return button.focus({ preventScroll: true });
    const close = make("button", "Close full screen");
    close.type = "button";
    close.className = "close-full";
    close.addEventListener("click", () => document.exitFullscreen());
    place.append(showTraderChart(version, pickedPeriod, close));
    pickedPeriod = ""; // from here on, the full screen remembers its own last choice
  };
  return button;
}

// News and company facts need the real exchange, such as "NYSE:B" and not "US:B".
function exactSymbol() {
  return id.startsWith("US:") && listed ? listed.us : tradingViewSymbol(id);
}

// The best name we have for this company or fund.
function knownName() {
  if (isFund && Object.hasOwn(fundNames, id)) return fundNames[id];
  return (listed && listed.name) || savedName() || (isFund ? "" : companyName(id));
}

// The name saved when you added this one by searching.
function savedName() {
  return (readSaved("names") || {})[id];
}

// Takes out the "how to say it" part, such as (/ɛn.ˈvɪd.i.ə/, en-VID-ee-ə).
function withoutPronunciation(text) {
  return text.replace(/ \((?=[^)]*[ˈəɪɛː])[^)]*\)/, "");
}

// Makes one line of a row of the fact box, without its hidden dates and repeats.
function tidyFact(lines, places) {
  let text = "";
  for (const line of lines) {
    // Two head offices, such as "Montreal, Quebec, Canada" and "Toronto, Ontario, Canada"
    const newPlace = places && /, \w+( \w+)?$/.test(text) && line.includes(",");
    text += (text && (newPlace ? "; " : " ")) + line;
  }
  return tidy(text.replace(/\((\d{4})(-\d\d)*\)/g, function (all, year, rest, start) {
    return rest || text.slice(0, start).includes(year) ? "" : all;
  })).replace(/ ([,;])/g, "$1");
}

const backgroundTitle = isFund ? "Who runs this fund" : gic ? "About the bank" : "What this company does";

// The start of the Wikipedia page, and a few quick facts from its fact box.
function showBackground(company) {
  const story = make("div");
  const quickFacts = make("div");

  // Real paragraphs of the introduction, which ends at the first heading.
  const intro = [];
  for (const part of company.page.querySelectorAll("p, .mw-heading, h2")) {
    if (!part.matches("p")) break;
    if (!part.closest("table") && tidy(part.textContent)) intro.push(withoutPronunciation(tidy(part.textContent)));
  }
  for (const text of intro.slice(0, isFund || gic ? 1 : 2)) story.append(make("p", text));

  const facts = [
    ["Started", /^founded$/i],
    ["Head office", /^headquarters$/i],
    ["People working there", /^number of employees$/i],
  ];
  const list = make("ul");
  for (const [label, words] of facts) {
    const lines = factRow(company.page, words);
    if (lines.length === 0) continue;
    const item = make("li");
    item.append(make("strong", label + ": "), tidyFact(lines, label === "Head office"));
    list.append(item);
  }
  if (list.hasChildNodes()) quickFacts.append(list);
  quickFacts.append(outsideLink("Read more on Wikipedia", company.link));
  placeBackground(backgroundTitle, story, quickFacts);
}

// The same, from official reports and the company's own pages. See aboutParts in facts.js.
function showOfficialBackground(background) {
  const parts = aboutParts(background);
  const story = make("div");
  const quickFacts = make("div");
  story.append(...parts.story);
  quickFacts.append(...parts.quickFacts);
  placeBackground(backgroundTitle, story, quickFacts);
}

function placeBackground(title, story, quickFacts) {
  const box = find("background");
  // On a computer the facts sit beside the text, like the two parts of an opened section.
  // A bank's text is already beside its rate, so there they stay under each other.
  const both = make("div");
  if (!isBank) both.className = "side-by-side";
  both.append(story, quickFacts);
  box.replaceChildren(make("h2", title), both);
  box.hidden = false;
}

// Makes a table from rows of text. The first row is the headings.
function makeTable(rows) {
  const table = make("table");
  rows.forEach(function (texts, place) {
    const row = make("tr");
    for (const text of texts) row.append(make(place === 0 ? "th" : "td", text));
    table.append(row);
  });
  return table;
}

// The page about a bank, which opens from the search box on the GICs page.
function showBank() {
  const example = bankGics.find(function (one) { return one.bank === id; });
  const offers = usDollarBanks.includes(id) ? "CAD and USD" : example ? example.currency : "CAD";
  find("company").textContent = "Offers GICs in " + offers + ".";
  find("short-line").textContent = offers;
  const box = addBox("Rates");
  box.className = "box fit";
  const terms = example ? gicTerms.map(function (years) { return gicFor(example, years); }) : [];
  if (terms.some(isFresh)) {
    // One line for each length. Each has its own day, because they are checked one by one.
    box.append(makeTable([["Length", "Rate", "Checked"], ...terms.map(function (one) {
      return [termText(one.years), one.missing ? "Not shown" : rateText(one), isFresh(one) ? niceDate(new Date(one.checked + "T12:00")) : "–"];
    })]), make("p", "Yearly rates in " + example.currency + ", from the bank's own page. A bank can change its rate at any time."),
      make("p", example.note));
  } else {
    box.append(make("p", example?.unread ? "We can't check this rate, because the bank's website does not let our checks read it. Please see it on the bank's own page." :
      example ? "We could not confirm the rate at our last check. Please see it on the bank's own page." :
      "We don't check this bank's rates yet. Please look them up on the bank's own website."));
  }
  box.append(example ? outsideLink("See today's rate at " + id, example.page) :
    outsideLink("Search for " + id + " GIC rates", "https://www.google.com/search?q=" + encodeURIComponent(banks[id] + " GIC rates")));
  const back = make("a", "Work out what a GIC would pay you");
  back.href = "gics.html#gic-form";
  const line = make("p");
  line.append(back);
  box.append(line);
  if (offers === "USD") window.addExchange?.("USD", box); // see exchange.js
  else find("exchange-help")?.remove();
}

async function showGic() {
  if (chosen.money !== "") await loadRate();
  const currency = gicCurrency(gic);
  find("currency-note").textContent = conversionNote() || "Amounts are in " + currency + ".";
  find("short-line").textContent = chosen.money || currency;
  const end = endDate(gic);
  const worth = worthAtEnd(gic);
  const paid = gic.interest === "paid";

  // What the bank offers today, if we filled in its rate and it has changed since. Your GIC keeps its own rate.
  const today = gic.rateFrom === "bank" && gicLength(gic).unit === "years" ? gicOf(shortBankName(gic.bank) || gic.bank, gicLength(gic).length) : null;
  const offer = today && isFresh(today) && today.currency === gicCurrency(gic) && today.rate !== gic.rate ? today : null;

  const growth = [["After", "Worth", "Interest so far"]];
  const { years, days } = gicYears(gic);
  for (let year = 1; year <= years; year++) {
    const value = worthAfter(gic, year);
    growth.push([year + (year === 1 ? " year" : " years"), showMoney(value, currency), showMoney(value - gic.amount, currency)]);
  }
  // A GIC that doesn't end after whole years gets one more line, for its end.
  if (days > 0) growth.push([lengthText(gic), showMoney(worth, currency), showMoney(worth - gic.amount, currency)]);
  const growthBox = addBox("How it grows");
  const factsBox = addBox("The details");
  growthBox.className = "box fit";
  factsBox.className = "box fit facts";
  if (currency === "USD") window.addExchange?.("USD", factsBox); // see exchange.js
  else find("exchange-help")?.remove();
  growthBox.append(makeTable(growth));
  factsBox.append(makeTable([
    ["What", "Yours"],
    ["This bank offers", gicBuyIn(gic)],
    ["Amount", showMoney(gic.amount, currency)],
    ["Rate", gic.rate.toFixed(2) + "% a year"],
    ...(gic.rateFrom === "bank" ? [["Rate from", "The bank, " + niceDate(new Date(gic.rateChecked + "T12:00"))]] :
      gic.rateFrom === "typed" ? [["Rate from", "Typed by you"]] : []),
    ...(offer ? [["Bank's rate now", offer.rate.toFixed(2) + "%, " + niceDate(new Date(offer.checked + "T12:00"))]] : []),
    ["Length", lengthText(gic)],
    ["Interest", paid ? "Paid out yearly" : "Stays in the GIC"],
    ...(gic.added ? [["Added on", niceDate(new Date(gic.added + "T12:00"))]] : []),
    ["Starts on", niceDate(new Date(gic.start + "T12:00"))],
    ["Ends on", niceDate(end)],
    ["Days left", String(daysLeft(end) || "Finished")],
    ["Worth at the end", showMoney(worth, currency)],
    ["Earned", showMoney(worth - gic.amount, currency)],
  ]));
  growthBox.after(make("p", (paid ? "This counts the interest that the bank pays out to you every year. It is not added to the GIC." :
    "This assumes interest is added once a year and stays in the GIC.") + " Your bank's terms may differ."));
}


// ---------- 5. ADDING THIS ONE TO YOUR LIST ----------
// The plus at the right end of the top. It is the same one as in the search box (my-lists.js).
async function showPlus() {
  if (gic && !isBank) {
    // One of your own GICs, so it is always in your list.
    const check = make("span");
    check.className = "plus done";
    check.title = "In your list";
    check.append(logoCheck());
    find("add-button").replaceChildren(check);
    return;
  }
  if (isBank) {
    if (!gicOf(id)) return; // no GIC of this bank to add
    find("add-button").replaceChildren(makePlus({ type: "gic", name: id }));
    return;
  }
  await listedPromise;
  const other = otherVersion(id);
  const versions = [id, other].filter(Boolean);
  const item = {
    type: type,
    name: knownName() || symbol,
    us: versions.find(function (one) { return !one.startsWith("TSX"); }) || "",
    toronto: versions.find(function (one) { return one.startsWith("TSX"); }) || "",
    category: await categoryFor(),
  };
  find("add-button").replaceChildren(makePlus(item, id));
}

// The list this one fits best. ETFs outside the starting lists have no category,
// so those go to the ETF list you looked at last.
async function categoryFor() {
  const lists = startingListsOf[type];
  const starting = Object.keys(lists).find(function (name) { return lists[name].includes(id); });
  if (starting) return starting;
  try {
    const found = listed || await findListed(id, type);
    if (found && found.category) return found.category;
    return sessionStorage.getItem(categoryStorageName(type)) || "";
  } catch (error) {
    return ""; // then it goes to the first list
  }
}

whenListsChange(showPlus);


// The Back button. If you came from a page of this website, it goes back there, to the same
// place on that page. If you opened this page from a link somewhere else, it opens the list
// this one belongs to.
function setBackButton() {
  if (type === "market") find("back").href = "news.html";
  if (gic || type === "etf") find("back").href = find("menu-" + type).href;
  find("back").addEventListener("click", function (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // opens in a new tab
    if (onOwnPage && document.referrer.includes("/info.html")) return; // came through an old link
    if (document.referrer.includes("/go/")) return; // came through a link that someone shared
    if (history.length < 2 || !document.referrer.startsWith(location.origin + "/")) return;
    event.preventDefault();
    history.back();
  });
}


// ---------- THE REPORT AT A GLANCE ----------
// Four short answers under the name, from the facts we have checked: each with its date, and a click
// opens the full section. Nothing is shown for a fact we have not checked, and the row stays away
// when fewer than two answers are known. It sits under the graph on every device, so the price,
// the graph and the first news keep their room.
function glanceDay(date) {
  return niceDate(new Date(date + "T12:00"));
}

// Each answer is [label, answer, small line, the button it opens].
function stockGlance(facts) {
  const tiles = [];
  const paid = facts.dividends;
  if (paid) {
    const today = new Date().toLocaleDateString("en-CA");
    const one = paid.pays && paid.payments[0];
    const amount = one && (paid.money === "JPY" ? "¥" + one[1] :
      "$" + one[1].toFixed(Math.max(2, String(one[1]).split(".")[1]?.length || 0))) + " " + paid.money;
    tiles.push(["Dividends", paid.pays ? "Pays one" : "Pays none",
      one ? (one[0] > today ? "Next " : "Last ") + amount + ", " + glanceDay(one[0]) : "Checked " + glanceDay(paid.checked), "Dividends"]);
  }
  const legal = facts.lawsuits;
  if (legal) {
    const count = legal.cases.length;
    tiles.push(["Lawsuits", count > 0 ? count + " in its report" : "None named",
      "Report of " + glanceDay(legal.filed), "Lawsuits"]);
  }
  const about = facts.background;
  if (about && about.ceo) {
    tiles.push(["CEO", about.ceo[0].replace(/ \([^)]*\)/, ""), "Checked " + glanceDay(about.checked), "CEO"]);
  }
  const owners = facts.owners && facts.owners.owners;
  if (owners && owners.length > 0) {
    const [name, share, date] = owners[0];
    // "Biggest" only when every line is a plain share of the company and the first is the largest.
    const parts = owners.map(function (one) { return /^([\d.]+)% of the shares$/.exec(one[1]); });
    const biggest = parts.every(Boolean) && parts.every(function (part) { return Number(part[1]) <= Number(parts[0][1]); });
    tiles.push([biggest ? "Biggest owner listed" : "A main owner", name, share + ", " + glanceDay(date), "Investors"]);
  }
  return tiles;
}

function fundGlance(facts) {
  const tiles = [];
  const known = trustedNumbers(exactSymbol()); // see fund.js: nothing older than 30 days
  const percent = function (number) { return number.toFixed(Math.max(2, String(number).split(".")[1]?.length || 0)) + "%"; };
  if (known) {
    tiles.push(["Yearly fee", percent(known.fee), "$" + (known.fee * 10).toFixed(2) + " a year on $1,000", ""]);
    if (known.size) tiles.push(["Fund size", bigMoney(known.size[0], known.money), "" + glanceDay(known.size[1]), ""]);
    if (known.holdings) tiles.push(["Biggest holding", known.holdings[0][0], known.holdings[0][1].toFixed(1) + "% of the fund" + (known.held ? ", " + glanceDay(known.held) : ""), ""]);
  }
  const paid = facts.dividends;
  if (paid) {
    const today = new Date().toLocaleDateString("en-CA");
    const one = paid.pays && paid.payments[0];
    tiles.push(["Payments", paid.pays ? "Pays them" : "Pays none",
      one ? (one[0] > today ? "Next $" : "Last $") + one[1].toFixed(Math.max(2, String(one[1]).split(".")[1]?.length || 0)) + " " + paid.money + ", " + glanceDay(one[0]) : "Checked " + glanceDay(paid.checked), "Dividends"]);
  }
  return tiles.slice(0, 4);
}

async function showGlance() {
  if (gic || type === "market") return;
  const facts = await loadFacts(exactSymbol());
  if (facts === "problem") return;
  const tiles = isFund ? fundGlance(facts) : stockGlance(facts);
  if (tiles.length < 2) return;
  const row = find("glance");
  if (!row) return; // an own page made before this row existed
  row.replaceChildren(...tiles.map(function ([label, answer, line, opens]) {
    const tile = make(opens ? "button" : "div");
    tile.className = "glance-tile";
    if (opens) {
      tile.type = "button";
      tile.addEventListener("click", function () {
        showTopic(opens);
        window.scrollTo(0, 0);
      });
    } else {
      // The fund numbers have no button at the top: this opens them where they are.
      tile.tabIndex = 0;
      tile.setAttribute("role", "button");
      const open = function () {
        const numbers = document.querySelector("#boxes ~ details");
        if (!numbers) return;
        numbers.open = true;
        numbers.scrollIntoView({ block: "center" });
      };
      tile.addEventListener("click", open);
      tile.addEventListener("keydown", function (event) { if (event.key === "Enter") open(); });
    }
    const small = make("span", label);
    small.className = "glance-label";
    const big = make("strong", answer);
    big.title = answer; // a long name is cut short, so pointing at it shows all of it
    const under = make("span", line);
    under.className = "glance-line";
    // The answer and its date share one line on a computer, so the row stays slim.
    const main = make("span");
    main.className = "glance-main";
    main.append(big, under);
    tile.append(small, main);
    return tile;
  }));
  row.dataset.count = tiles.length;
  // Under the graph, above "Key ratios and risk", on every device: the first screen keeps the
  // price, the graph and the news, and this row takes no room from them.
  const ratios = document.querySelector("#boxes .ratios");
  if (ratios) ratios.before(row);
  else find("boxes").append(row);
  row.hidden = false;
  if (restingCompanies.includes(exactSymbol())) { // see the end of lists.js
    const note = make("p", "We are not checking this company regularly for now, so there may be newer facts. The dates show when we last looked.");
    note.className = "notice";
    row.append(note); // a line of its own, under the answers
  }
}


// ---------- 6. START ----------
setBackButton();
if (type === "market") {
  showMarket(); // see market.js
} else if (gic || ((type === "stock" || isFund) && /^[A-Z]+:[A-Z0-9.-]+$/.test(id))) {
  find("menu-" + type).setAttribute("aria-current", "page");
  showTopicButtons();
  showPlus();
  if (gic) {
    find("chart-help").remove(); // there is no chart here
    find("dividends-help").replaceChildren(make("strong", "Interest:"), " what a GIC pays you, and typical rates of past years.");
    showName(gic.bank + (isBank ? " GICs" : " GIC"));
    showLogo();
    // On a bank's page, the text about the bank sits beside its rate.
    if (isBank) find("boxes").append(find("background"));
    if (isBank) showBank();
    else showGic();
    showNews(); // see news.js
  } else {
    listedPromise.then(function () {
      showStockOrFund();
      showGlance();
      if (!onOwnPage) document.title = find("name").textContent + " | Let Me Check";
      showShareAddress();
    });
  }
  if (gic && !onOwnPage) document.title = find("name").textContent + " | Let Me Check";
  if (gic) showShareAddress();

  // The chart loads out of sight until the background text above it is there, or for 3
  // seconds at most. Text that arrives even later goes under the chart. So the chart never
  // moves down while someone is looking at it.
  const boxes = find("boxes");
  // On a phone the price comes first: nothing waits, and the text goes under the graph and the news.
  const priceFirst = !isBank && matchMedia("(max-width: 800px), (max-width: 1000px) and (max-height: 500px)").matches;
  // True while new text can't push away what someone is reading.
  const early = function () {
    return priceFirst ? scrollY < 100 : boxes.classList.contains("waiting");
  };
  const note = make("p", "Loading…");
  note.className = "hint loading-note";
  if (!priceFirst) {
    boxes.classList.add("waiting");
    boxes.before(note);
  }
  const showBoxes = function () {
    boxes.classList.remove("waiting");
    note.remove();
  };
  setTimeout(showBoxes, 3000);

  backgroundPromise.then(async function (background) {
    const company = background ? null : await askForCompany();
    if (background || (company && company !== "problem")) {
      const ratios = boxes.querySelector(".ratios");
      if (priceFirst && ratios && early()) ratios.nextElementSibling.after(find("background")); // after the first news
      else if (priceFirst || !early()) (isBank ? boxes : boxes.parentElement).append(find("background"));
      if (background) showOfficialBackground(background);
      else showBackground(company);
    }
    // No Wikipedia page? TradingView has a short description too.
    else if (!gic) {
      const about = addBox(isFund ? "About this fund" : "About the company");
      // Always after the chart, the ratios and the first news, even if the news was quicker to load.
      if (early()) boxes.querySelector(".ratios").nextElementSibling.after(about.parentElement);
      showWidget(about, "symbol-profile", { symbol: exactSymbol() });
    }
    showBoxes();
  });
} else {
  showName("Nothing to show here");
  find("company").textContent = "Go back to Stocks, ETFs or GICs in the menu and click one.";
}

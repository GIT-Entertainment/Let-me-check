// The checked facts of one company or fund: its past dividends, its lawsuits and its background.
// They are kept in dividends.js, lawsuits.js, background.js, owners.js and purchases.js, and make-pages.js puts each
// company's part in its own small file, such as facts/nasdaq-nvda.json. So a visitor only loads
// the company they look at, and the page stays as quick when there are thousands of them.

const loadedFacts = {};

// Gives { dividends, lawsuits, background, owners, purchases }, with only the parts we have checked. It is empty when we
// have checked nothing yet, and "problem" when the file could not load.
function loadFacts(stock) {
  if (!stock) return Promise.resolve({});
  if (!loadedFacts[stock]) {
    loadedFacts[stock] = getFacts(stock).catch(function () {
      delete loadedFacts[stock]; // so that opening the section again tries again
      return "problem";
    });
  }
  return loadedFacts[stock];
}

async function getFacts(stock) {
  // The same code after "?v=" as the other files, so nobody sees old facts after a change.
  const code = document.querySelector('script[src*="facts.js"]').getAttribute("src").split("?")[1];
  const answer = await fetch("/" + factsFile(stock) + (code ? "?" + code : ""));
  if (answer.status === 404) return {}; // we have no file for this one
  if (!answer.ok) throw new Error("The facts did not load.");
  return answer.json();
}

// "NYSE:BRK.B" becomes "facts/nyse-brk-b.json".
function factsFile(stock) {
  return "facts/" + stock.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
}


// ---------- LAWSUITS ----------
// After this many days the page says how old the report is. Yearly reports can take longer than
// quarterly ones, so an old report can still be the newest. We look for new ones every day.
const reportIsOldAfter = 100;
const yearlyReportIsOldAfter = 400;

// The official part of the Lawsuits section, or an empty list if we have no summary yet.
// "official" is this company's part of lawsuits.js.
function lawsuitParts(official) {
  if (!official) return [];
  const filed = new Date(official.filed + "T12:00");

  const parts = [make("h3", "From the company's official report")];
  parts.push(make("p", "Report from " + niceDate(filed) + ", for the period that ended on " +
    niceDate(new Date(official.through + "T12:00")) + ". Claims in a lawsuit are not proven facts."));
  const oldAfter = official.yearly ? yearlyReportIsOldAfter : reportIsOldAfter;
  if (new Date() - filed > oldAfter * 24 * 60 * 60 * 1000) {
    parts.push(make("p", "This report is more than " + (official.yearly ? "a year" : "3 months") + " old, so some of this may have changed."));
  }
  if (official.opening) parts.push(make("p", official.opening));
  if (official.cases.length > 0) {
    const list = make("ul");
    for (const [title, status, about] of official.cases) {
      const item = make("li");
      item.append(make("strong", title + ": "), make("strong", status + "."), " " + about);
      item.children[1].className = "status";
      list.append(item);
    }
    parts.push(list);
  }
  parts.push(make("p", "Companies can leave out smaller cases, and a report gives the company's own side."));
  parts.push(outsideLink("Read the official report (look for “Legal Proceedings” or “Contingencies”)", official.report));
  return parts;
}


// ---------- BACKGROUND ----------
// "background" is this company's part of background.js.

// What the company does: the story, and the quick facts that go beside it.
function aboutParts(background) {
  const story = background.about.map(function (text) { return make("p", text); });
  const list = make("ul");
  for (const [label, text] of [["Started", background.started], ["Head office", background.office], ["People working there", background.employees]]) {
    if (!text) continue;
    const item = make("li");
    item.append(make("strong", label + ": "), text);
    list.append(item);
  }
  return { story: story, quickFacts: [list, ...sourceParts(background)] };
}

// Who runs a fund, or what a bank is, from the lists at the end of background.js. "all" is the whole
// list and "name" the full name of the fund, or the short name of the bank. Null when it isn't in there.
function whoRuns(all, name) {
  const key = Object.keys(all).sort(function (a, b) { return b.length - a.length; }).find(function (start) {
    return name === start || name.startsWith(start + " ");
  });
  return key ? all[key] : null;
}

// The big owners, for the Investors button. "owners" is this company's part of owners.js.
function ownerParts(owners) {
  if (!owners || !owners.owners) return [];
  return [make("h3", "The biggest owners, from official documents"), shareList(owners.owners),
    make("p", "A company lists its owners of more than about 5%, so smaller ones are usually missing. Fund companies hold most of their shares for the people who own their funds. Some numbers are older than the document, because an owner reports again only after a big enough change."),
    checkedLine(owners)];
}

// The parts of other public companies it owns, for the Investments button.
function stakeParts(owners) {
  if (!owners || !owners.stakes) return [];
  return [make("h3", "Parts of other public companies it owns, from official documents"), shareList(owners.stakes),
    make("p", "A company must report this when it owns more than 5% of another public company in the US. Smaller parts and private companies are not in this list."),
    checkedLine(owners)];
}

// What it bought lately, for the Investments button. "purchases" is this company's part of purchases.js.
function purchaseParts(purchases) {
  if (!purchases) return [];
  const texts = purchases.bought.map(function ([, text]) { return text; }).join(" ");
  const inUsDollars = texts.includes("$") && !/\b(CAD|USD)\b/.test(texts);
  const list = make("ul");
  for (const [name, text] of purchases.bought) {
    const item = make("li");
    item.append(make("strong", name), ", " + text);
    list.append(item);
  }
  return [make("h3", "What it bought lately, from the company's official reports"), list,
    make("p", "A company names only the purchases that matter most in its reports, so smaller ones can be missing." + (inUsDollars ? " Amounts are in US dollars." : "")),
    ...sourceParts(purchases)];
}

function shareList(rows) {
  const list = make("ul");
  for (const [name, share, date, place] of rows) {
    const item = make("li");
    const source = outsideLink(niceDate(new Date(date + "T12:00")), "https://www.sec.gov/Archives/edgar/data/" + place).children[0];
    item.append(make("strong", name + ": "), share + " (", source, ")");
    list.append(item);
  }
  return list;
}

function checkedLine(owners) {
  const line = make("p", "Each date opens the official document. Checked on " + niceDate(new Date(owners.checked + "T12:00")) + ".");
  line.className = "hint";
  return line;
}

// Who leads the company, for the CEO button.
function leaderParts(background) {
  const [name, title, since] = background.ceo;
  const first = make("p");
  // A longer note, such as "Resigned on…", is a sentence of its own.
  first.append(make("strong", name), ", " + title + (!since ? "." : /^(January|February|March|April|May|June|July|August|September|October|November|December) /.test(since) ? ", since " + since + "." : ". " + since + "."));
  const parts = [make("h3", "CEO, from the company's official reports"), first];
  // Not said twice when the CEO also leads the board.
  if (background.chair && !/^Chair/.test(title)) {
    const chair = make("p");
    chair.append(make("strong", "Chair of the board: "), background.chair + (background.chair.endsWith(".") ? "" : "."));
    parts.push(chair);
  }
  if (background.leaders.length > 0) {
    const list = make("ul");
    for (const [who, job] of background.leaders) {
      const item = make("li");
      item.append(make("strong", who), ", " + job);
      list.append(item);
    }
    parts.push(make("h3", "Other top managers"), list);
  }
  return [...parts, ...sourceParts(background)];
}

// Where it comes from, and when we last looked.
function sourceParts(background) {
  // A news report is not an official document, so then the word "official" is left out.
  const withNews = background.sources.some(function ([name]) { return name.startsWith("News report"); });
  const line = make("p", withNews ? "Sources: " : "Official sources: ");
  background.sources.forEach(function ([name, link, date], place) {
    const source = outsideLink(name + ", " + niceDate(new Date(date + "T12:00")), link).children[0];
    line.append(place > 0 ? "; " : "", source);
  });
  line.append(". Checked on " + niceDate(new Date(background.checked + "T12:00")) + ".");
  line.className = "hint";
  return [line];
}

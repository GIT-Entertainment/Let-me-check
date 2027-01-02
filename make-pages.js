// Makes the pages that search engines can find by name, such as stocks/nvidia.html, and the list of
// all pages for them (sitemap.xml). Which ones: ownPages in lists.js. Run it with: node make-pages.js
// GitHub also runs it after every change and once a day (.github/workflows/pages.yml), so the
// pages always follow info.html, lawsuits.js, dividends.js, background.js, owners.js, purchases.js, fund-numbers.js and lists.js.
// It also puts the checked facts of each company and fund in a small file of its own (the folder facts).
//
// "node make-pages.js --next" first gives twenty more their own page (newPagesADay below): the next ones in
// next-pages.json, which has the names people in Canada search for most at the top. GitHub does that once a day.
//
// A page is a copy of info.html with its own name, title and description, and with the checked
// facts already written in it. Everything that is live, such as the price and the news, still
// loads when someone opens the page. Never edit the made pages by hand: the next run replaces them.
process.env.TZ = "America/Toronto"; // so "today" is the same everywhere
const fs = require("fs");
const vm = require("vm");

const website = "https://letmecheck.ca/";
const read = function (file) { return fs.readFileSync(file, "utf8"); };


// ---------- 1. THE WEBSITE'S OWN FUNCTIONS ----------
// The facts are written by the same functions that show them when someone clicks a button. So the
// text can't differ. Those functions make parts of a page, and this is all they need for it here.
const safe = function (text) { return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };

class Part {
  constructor(tag, text) { this.tag = tag; this.inside = text ? [text] : []; this.attributes = {}; }
  get children() { return this.inside.filter(function (one) { return one instanceof Part; }); }
  append(...parts) { this.inside.push(...parts); }
  setAttribute(name, value) { this.attributes[name] = value; }
  querySelector(tag) {
    for (const child of this.children) {
      const found = child.tag === tag ? child : child.querySelector(tag);
      if (found) return found;
    }
    return null;
  }
  toString() {
    let start = "<" + this.tag;
    if (this.className) start += ' class="' + safe(this.className) + '"';
    for (const name of ["href", "target", "rel"]) if (this[name]) start += " " + name + '="' + safe(this[name]) + '"';
    for (const name in this.attributes) start += " " + name + '="' + safe(this.attributes[name]) + '"';
    return start + ">" + this.inside.map(function (one) { return one instanceof Part ? String(one) : safe(one); }).join("") + "</" + this.tag + ">";
  }
}

// Copies one function out of a file. It ends at the first line that is only a "}".
function take(file, name) {
  const found = read(file).match(new RegExp("^function " + name + "\\([^]*?^}$", "m"));
  if (!found) throw new Error(file + " has no function " + name + " any more. Change make-pages.js too.");
  return found[0];
}

const code = [
  read("lists.js"), read("lawsuits.js"), read("dividends.js"), read("background.js"), read("owners.js"), read("purchases.js"), read("fund-numbers.js"),
  read("facts.js").match(/^const (?:yearlyR|r)eportIsOldAfter.*$/mg).join("\n"),
  read("shared.js").match(/^const places = \{[^]*?^\};$/m)[0],
  read("fund.js").match(/^const daysTrusted.*$/m)[0],
  ...["niceName", "companyName", "niceDate", "isFresh"].map(function (name) { return take("shared.js", name); }),
  ...["gicFor", "termText", "rateText"].map(function (name) { return take("my-lists.js", name); }),
  ...["outsideLink", "makeTable"].map(function (name) { return take("info.js", name); }),
  take("facts.js", "whoRuns"), take("facts.js", "lawsuitParts"), take("facts.js", "aboutParts"), take("facts.js", "leaderParts"), ...["ownerParts", "stakeParts", "purchaseParts", "shareList", "checkedLine"].map(function (name) { return take("facts.js", name); }), take("facts.js", "sourceParts"), take("facts.js", "factsFile"), take("shared.js", "moneyAmount"), take("money.js", "historyParts"),
  ...["shortDay", "bigMoney", "trustedNumbers", "fundTables", "fundTable"].map(function (name) { return take("fund.js", name); }),
  "const isFund = type === 'etf'; const listed = null;",
].join("\n");

const torontoStock = function (symbol) { return symbol && (symbol.includes(":") ? symbol : "TSX:" + symbol); }; // the same as in search.js

// The name of one that is not on the starting lists, from the lists of the search box
function searchName(type, id) {
  const found = JSON.parse(read(type === "etf" ? "funds.json" : "companies.json")).find(function (one) {
    return one[1] === id || (type === "stock" && one[2] && torontoStock(one[2]) === id);
  });
  return found ? found[0] : "";
}

// Runs those functions for one stock, ETF or bank.
function factsOf(type, id) {
  const make = function (tag, text) { return new Part(tag, text); };
  const room = vm.createContext({ type: type, id: id, make: make, searchName: searchName(type, id), sizeButton: function () { return ""; }, console: console });
  return vm.runInContext(code + `
    // Some fund companies and banks borrow the facts of a company, or of another name of the same company.
    const filled = function (list) {
      return Object.fromEntries(Object.entries(list).map(function ([name, one]) {
        if (one.same) one = list[one.same];
        if (!one.of) return [name, one];
        const { about, started, office, employees, sources, checked } = companyBackground[one.of];
        return [name, { about: one.about ? [...one.about, about[0]] : about, started, office, employees, sources, checked }];
      }));
    };
    const fundCompanyList = filled(fundCompanyFacts), bankList = filled(bankFacts);
    const background = type === "etf" ? whoRuns(fundCompanyList, fundNames[id] || searchName) : type === "gic" ? whoRuns(bankList, id) :
      companyBackground[id] || companyBackground[otherVersions[id]];
    ;({ about: () => background ? [...aboutParts(background).story, ...aboutParts(background).quickFacts] : [], leaders: () => background ? leaderParts(background) : [],
      owners: () => ownerParts(officialOwners[id] || officialOwners[otherVersions[id]]), stakes: () => stakeParts(officialOwners[id] || officialOwners[otherVersions[id]]),
      purchases: () => purchaseParts(officialPurchases[id] || officialPurchases[otherVersions[id]]),
      lawsuits: () => lawsuitParts(officialLawsuits[id]), dividends: () => historyParts(dividendHistory[id]), fund: () => fundTables(id),
      hasLawsuits: Object.hasOwn(officialLawsuits, id), hasDividends: Object.hasOwn(dividendHistory, id),
      hasFund: Boolean(trustedNumbers(id)), name: fundNames[id] || companyName(id) || searchName, note: shortNotes[id] || "",
      fundCompanyList, bankList, niceName, niceDate, isFresh, termText, makeTable, rateText, gic: bankGics.find((one) => one.bank === id),
      gicRates: gicTerms.map((years) => bankGics.find((one) => one.bank === id) && gicFor(bankGics.find((one) => one.bank === id), years)) })`, room);
}


// ---------- 2. ONE PAGE ----------
// Changes one piece of info.html, and stops if that piece isn't there exactly once.
function swap(page, old, fresh) {
  if (page.split(old).length !== 2) throw new Error("info.html changed, and this is not in it once: " + old);
  return page.replace(old, function () { return fresh; });
}

function swapMeta(page, start, text) {
  const line = page.split("\n").find(function (one) { return one.trim().startsWith("<meta " + start); });
  if (!line) throw new Error("info.html has no <meta " + start);
  return swap(page, line, "  <meta " + start + ' content="' + safe(text) + '">');
}

function makePage(id, place, isNew) {
  const type = { stocks: "stock", etfs: "etf", gics: "gic" }[place.split("/")[0]];
  if (!type || !/^\w+\/[a-z0-9-]+$/.test(place)) throw new Error("The address " + place + " is not like stocks/nvidia");
  const facts = factsOf(type, id);
  const symbol = id.split(":")[1];
  let name = facts.name;
  let line, title, description, written;

  // A page needs facts of its own. Search engines leave out pages that are nearly empty.
  if (type === "gic") {
    if (!facts.gic) throw new Error(id + " is not in bankGics");
    const { currency, note } = facts.gic;
    name = id + " GICs";
    line = "";
    title = id + " GIC rate, interest and news | Let Me Check";
    description = "The 1, 2, 3 and 5-year GIC rates at " + id + ", when they were last checked, interest over the years and news about the bank, in plain words.";
    written = [new Part("h2", "GIC rates at " + id), ...(facts.gicRates.some(facts.isFresh) ?
      [facts.makeTable([["Length", "Rate", "Checked"], ...facts.gicRates.map(function (one) {
        return [facts.termText(one.years), one.missing ? "Not shown" : facts.rateText(one), facts.isFresh(one) ? facts.niceDate(new Date(one.checked + "T12:00")) : "–"];
      })]), new Part("p", "Yearly rates in " + currency + ", from the bank's own page. A bank can change its rate at any time.")] :
      [new Part("p", "We could not confirm the rate at our last check. Please see it on the bank's own page.")]), new Part("p", note)];
    if (facts.about().length > 0) written.push(new Part("h2", "About the bank"), ...facts.about());
  } else {
    if (!name) throw new Error(id + " has no name in lists.js, companies.json or funds.json");
    if (!facts.hasDividends) throw new Error(id + " has no checked dividends");
    line = facts.niceName(id) + (facts.note ? " · " + facts.note : "");
    const dividends = [new Part("h2", (type === "etf" ? "Dividends and distributions of " : "Dividends of ") + name), section("Dividends", facts.dividends())];
    if (type === "stock") {
      if (!facts.hasLawsuits) throw new Error(id + " has no checked lawsuit summary");
      const called = id === "NASDAQ:GOOGL" ? "Google" : name; // the name people search for
      title = called + " (" + symbol + ") stock: lawsuits, dividends and news | Let Me Check";
      description = "See " + called + "'s price, dividend history, earnings and lawsuits in plain words, before you invest.";
      const about = facts.about();
      written = [new Part("h2", name + " lawsuits and investigations"), section("Lawsuits", facts.lawsuits()), ...dividends];
      if (about.length > 0) written.unshift(new Part("h2", "What " + name + " does"), section("About", about), new Part("h2", "Who leads " + name), section("CEO", facts.leaders()));
      if (facts.owners().length > 0) written.push(new Part("h2", "Who owns big parts of " + name), section("Investors", facts.owners()));
      if (facts.purchases().length > 0) written.push(new Part("h2", "Companies that " + name + " bought"), section("Investments", facts.purchases()));
      if (facts.stakes().length > 0) written.push(new Part("h2", "Companies that " + name + " owns parts of"), section("Investments", facts.stakes()));
    } else {
      // Later, numbers that got too old are left out, and the page says so, like info.html does.
      if (isNew && !facts.hasFund) throw new Error(id + " has no fund numbers checked in the last 30 days");
      title = symbol + " ETF: fee, holdings, dividends and news | Let Me Check";
      description = "See the price, yearly fee, biggest holdings and past payments of " + name + " (" + symbol + ") in plain words, before you invest.";
      written = [new Part("h2", "Fund numbers of " + name), section("Fund", facts.fund()), ...dividends];
      if (facts.about().length > 0) written.push(new Part("h2", "Who runs this fund"), ...facts.about());
    }
  }

  return fillPage({ type, id, place, name, line, title, description, written });
}

function makeMarket(id, market) {
  const words = [new Part("h2", "What this market is"), ...market.about.map(function (text) { return new Part("p", text); })];
  let page = fillPage({ type: "market", id: id, place: market.page, name: market.name, line: market.line, title: market.title, description: market.description, written: words });
  // Only these pages need market.js. It gets the same code after "?v=" as the other files.
  const last = page.match(/  <script src="info\.js(\?v=\w+)?"/);
  if (!last) throw new Error("info.html has no info.js");
  const help = page.match(/<ul>\s*<li><strong>Lawsuits:[^]*?<\/ul>[^]*?A green check means it is there\.<\/p>/);
  if (!help) throw new Error("the help in info.html changed");
  const exchange = page.match(/\s*<p id="exchange-help">[^]*?<\/p>/); // a whole market has no currency button
  if (!exchange) throw new Error("the exchange help in info.html changed");
  page = swap(page, exchange[0], "");
  return swap(swap(swap(page, last[0], '  <script src="market.js' + (last[1] || "") + '" defer></script>\n' + last[0]), help[0],
    "<p>The buttons at the top go from one market to the other. In the lists, click a company to open its page.</p>"),
    "This page brings together what is worth knowing about one company, fund or bank before you invest.",
    "This page shows how a whole stock market is doing: its graph, its biggest companies and the latest news.");
}

// Puts everything about one page in a copy of info.html.
function fillPage({ type, id, place, name, line, title, description, written }) {
  let page = read("info.html");
  // This line makes every link and file work from inside a folder, such as stocks/.
  if (!page.includes('<base href="/">')) throw new Error("info.html has no <base> any more");
  page = swap(page, '<meta charset="utf-8">', '<meta charset="utf-8">\n  <!-- make-pages.js made this page from info.html. Don\'t edit it here. -->');
  if (!/http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' /.test(page)) throw new Error("The safety rule in info.html is broken");
  page = swap(page, "<title>Details | Let Me Check</title>", "<title>" + safe(title) + "</title>\n  <link rel=\"canonical\" href=\"" + website + place + "\">");
  page = swapMeta(page, 'name="description"', description);
  page = swapMeta(page, 'property="og:title"', title.replace(" | Let Me Check", ""));
  page = swapMeta(page, 'property="og:description"', description);
  page = swap(page, '  <meta property="og:type"', '  <meta property="og:url" content="' + website + place + '">\n  <meta property="og:type"');
  page = swap(page, '<body class="details">', '<body class="details" data-type="' + type + '" data-id="' + safe(id) + '">');
  page = swap(page, '<h1 id="name"></h1>', '<h1 id="name">' + safe(name) + "</h1>");
  page = swap(page, '<p id="company"></p>', '<p id="company">' + safe(line) + "</p>");
  page = swap(page, "    <!-- The background, in plain words.", "    <!-- The checked facts. The same text shows when someone opens these parts with the buttons. -->\n" +
    '    <div id="written" hidden>\n' + written.map(function (part) { return "      " + part + "\n"; }).join("") + "    </div>\n\n    <!-- The background, in plain words.");
  return page;
}

function section(topic, parts) {
  const part = new Part("section");
  part.setAttribute("data-topic", topic);
  part.append(...parts);
  return part;
}


// ---------- 3. ONE MORE PAGE ----------
// The next one gets its line under ownPages in lists.js. One without enough checked facts keeps
// its place in the line and is tried again the next day.
function addNext() {
  const line = JSON.parse(read("next-pages.json"));
  const place = line.findIndex(function ([id, address]) {
    try {
      makePage(id, address, true);
      return true;
    } catch {
      return false; // its facts are not checked yet
    }
  });
  if (place < 0) {
    console.log(line.length + " are waiting for checked facts");
    return false;
  }
  const [[id, address]] = line.splice(place, 1);
  const lists = read("lists.js");
  const all = lists.match(/^const ownPages = \{\n[^]*?(?=^\};$)/m)[0];
  fs.writeFileSync("lists.js", lists.replace(all, function () { return all + "  " + JSON.stringify(id) + ": " + JSON.stringify(address) + ",\n"; }));
  fs.writeFileSync("next-pages.json", "[\n" + line.map(function (one) { return "  " + JSON.stringify(one); }).join(",\n") + "\n]\n");
  console.log("new: " + address);
  newCode();
  return true;
}

// Changes the code after "?v=" in every page, because lists.js changed. So visitors get the new one.
function newCode() {
  const files = fs.readdirSync(".").filter(function (file) { return file.endsWith(".js") || file === "style.css"; }).sort();
  const sum = require("crypto").createHash("sha256");
  for (const file of files) sum.update(fs.readFileSync(file));
  const code = sum.digest("hex").slice(0, 8);
  for (const file of fs.readdirSync(".").filter(function (one) { return one.endsWith(".html"); })) {
    fs.writeFileSync(file, read(file).replace(/((?:src|href)="\/?[\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, '$1?v=' + code + '"'));
  }
}

const newPagesADay = 20;
if (process.argv.includes("--next")) for (let count = 0; count < newPagesADay && addNext(); count++);


// ---------- 4. ALL PAGES ----------
const ownPages = vm.runInNewContext(read("lists.js") + ";ownPages");
let failed = false;
const save = function (file, text) {
  if (fs.existsSync(file) && read(file) === text) return;
  fs.writeFileSync(file, text);
  console.log("made " + file);
};

// The Stocks page has two addresses: letmecheck.ca and letmecheck.ca/stocks. So stocks.html is a copy
// of index.html. Search engines know that it is the same page, from the line with "canonical".
save("stocks.html", read("index.html"));

// The two pages about a whole market (market.js)
const markets = vm.runInNewContext(read("market.js").match(/^const marketPages = [^]*?^};$/m)[0] + ";marketPages");
for (const id in markets) {
  try {
    fs.mkdirSync("markets", { recursive: true });
    save(markets[id].page + ".html", makeMarket(id, markets[id]));
  } catch (error) {
    failed = true;
    console.log("::error::" + markets[id].page + " was not remade: " + error.message);
  }
}

for (const id in ownPages) {
  try {
    const page = makePage(id, ownPages[id]);
    fs.mkdirSync(ownPages[id].split("/")[0], { recursive: true });
    save(ownPages[id] + ".html", page);
  } catch (error) {
    // The page from last time stays, the others are still made, and GitHub reports the problem.
    failed = true;
    console.log("::error::" + ownPages[id] + " was not remade: " + error.message);
  }
}

// Pages that are off for now lead to the Stocks page (see smallCompaniesOn in lists.js)
const restingPages = vm.runInNewContext(read("lists.js") + ";restingPages");
for (const id in restingPages) {
  save(restingPages[id] + ".html", `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <!-- make-pages.js made this page. Don't edit it here. -->
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; base-uri 'none'">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="robots" content="noindex">
  <title>Stocks | Let Me Check</title>
  <script src="/go.js" defer></script>
</head>
<body><a href="/index.html">Go to Stocks</a></body>
</html>
`);
}

// The checked facts, one small file for each company and fund (see facts.js). Both versions of a company
// get its lawsuits and background, but each only gets its own payments, because those differ.
const source = vm.runInNewContext(code.replace(/^const isFund.*$/m, "") + ";({ dividendHistory, officialLawsuits, companyBackground, officialOwners, officialPurchases, otherVersions, factsFile })");
const versions = {}; // the same company under its other symbol
const sameCompany = function (one, other) {
  (versions[one] ||= new Set([one])).add(other);
  (versions[other] ||= new Set([other])).add(one);
};
for (const one in source.otherVersions) sameCompany(one, source.otherVersions[one]);
for (const [, us, toronto] of JSON.parse(read("companies.json"))) if (us && toronto) sameCompany(us, torontoStock(toronto));
const withFacts = new Set();
for (const list of [source.officialLawsuits, source.companyBackground, source.officialOwners, source.officialPurchases]) for (const id in list) for (const one of versions[id] || [id]) withFacts.add(one);
for (const id in source.dividendHistory) withFacts.add(id);
fs.mkdirSync("facts", { recursive: true });
const factFiles = new Set();
for (const id of withFacts) {
  const shared = function (list) { return list[[...(versions[id] || [id])].find(function (one) { return Object.hasOwn(list, one); })]; };
  const file = source.factsFile(id);
  if (factFiles.has(file)) throw new Error("Two symbols want the file " + file);
  factFiles.add(file);
  save(file, JSON.stringify({ dividends: source.dividendHistory[id], lawsuits: shared(source.officialLawsuits), background: shared(source.companyBackground), owners: shared(source.officialOwners), purchases: shared(source.officialPurchases) }) + "\n");
}
// The newest facts of all of them in one small file, for "What's new" (see whats-new.js). Payments: the newest
// one, and every one from the last month or still to come.
const factsKey = vm.runInNewContext(take("whats-new.js", "factsKey") + ";factsKey");
const newest = {};
const monthAgo = new Date(Date.now() - 31 * 86400000).toLocaleDateString("en-CA");
for (const id of [...withFacts].sort()) {
  const shared = function (list) { return list[[...(versions[id] || [id])].find(function (one) { return Object.hasOwn(list, one); })]; };
  const paid = source.dividendHistory[id], lawsuits = shared(source.officialLawsuits), background = shared(source.companyBackground);
  const one = {};
  if (paid) Object.assign(one, { money: paid.money, checked: paid.checked, paid: [...paid.payments].sort(function (a, b) { return b[0].localeCompare(a[0]); }).filter(function (payment, place) { return place === 0 || payment[0] >= monthAgo; }) });
  if (lawsuits) one.filed = lawsuits.filed;
  if (background && background.ceo) one.ceo = [background.ceo[0], background.sources.map(function (from) { return from[2]; }).sort().pop()];
  if (Object.keys(one).length > 0) newest[factsKey(id)] = one;
}
save("whats-new.json", "{\n" + Object.keys(newest).map(function (key) { return JSON.stringify(key) + ":" + JSON.stringify(newest[key]); }).join(",\n") + "\n}\n");

// Who runs each fund, and what each bank is. These are short lists, so each is one file.
for (const [name, list] of [["fund-companies", "fundCompanyList"], ["banks", "bankList"]]) {
  const file = source.factsFile(name);
  factFiles.add(file);
  save(file, JSON.stringify(factsOf("stock", "NASDAQ:NVDA")[list]) + "\n");
}
for (const name of fs.readdirSync("facts")) if (!factFiles.has("facts/" + name)) fs.unlinkSync("facts/" + name);

// The small pages for sharing, in the folder "go": one for every company, fund and bank of the search box.
// Most names have no page of their own. Their address in the browser is go/nyse-nio, so that an app such
// as WhatsApp can show the name. go.js sends people on to the real page. Search engines leave these out.
function shareAddress(type, id) { // the same as in info.js
  return "go/" + ((type === "gic" ? "gic-" : "") + id).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function makeSharePage(type, id, name) {
  const symbol = id.split(":")[1];
  let title = name + " (" + symbol + ") stock: price, earnings and news";
  let description = "See the price, earnings, news and background of " + name + " in plain words, before you invest.";
  if (type === "etf") {
    title = symbol + " ETF: price, background and news";
    description = "See the price, news and background of " + name + " (" + symbol + ") in plain words, before you invest.";
  }
  if (type === "gic") {
    title = id + " GICs: interest and news";
    description = "Interest over the years and news about " + id + " in plain words, before you invest.";
  }
  if (Object.hasOwn(ownPages, id) && fs.existsSync(ownPages[id] + ".html")) { // the same words as its own page
    const page = read(ownPages[id] + ".html");
    const words = function (start) { return page.split("<meta " + start + ' content="')[1].split('"')[0].replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); };
    title = words('property="og:title"');
    description = words('property="og:description"');
  }
  const goesTo = Object.hasOwn(ownPages, id) ? "/" + ownPages[id] : "/info.html?type=" + type + "&id=" + encodeURIComponent(id);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <!-- make-pages.js made this page. Don't edit it here. -->
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; base-uri 'none'">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="robots" content="noindex">
  <title>${safe(title)} | Let Me Check</title>
  <meta name="description" content="${safe(description)}">
  <meta property="og:title" content="${safe(title)}">
  <meta property="og:description" content="${safe(description)}">
  <meta property="og:url" content="${website}${shareAddress(type, id)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Let Me Check">
  <meta property="og:image" content="${website}share-picture.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <script src="/go.js" defer></script>
</head>
<body><a href="${safe(goesTo)}">${safe(name)}</a></body>
</html>
`;
}

const startingFunds = vm.runInNewContext(read("lists.js") + ";fundNames");
const shared = new Map();
for (const [name, us, toronto] of JSON.parse(read("companies.json"))) {
  if (us) shared.set(us, ["stock", name]);
  if (toronto) shared.set(torontoStock(toronto), ["stock", name]);
}
for (const [name, id] of JSON.parse(read("funds.json"))) shared.set(id, ["etf", name]);
for (const id in ownPages) if (!shared.has(id) && id.includes(":")) shared.set(id, [ownPages[id].startsWith("etfs/") ? "etf" : "stock", factsOf(ownPages[id].startsWith("etfs/") ? "etf" : "stock", id).name]);
for (const id of Object.keys(vm.runInNewContext(read("lists.js") + ";banks"))) shared.set(id, ["gic", id + " GICs"]);
for (const id of Object.keys(vm.runInNewContext(read("lists.js") + ";shortNotes"))) { // the starting lists
  const type = Object.hasOwn(startingFunds, id) ? "etf" : "stock";
  if (!shared.has(id)) shared.set(id, [type, factsOf(type, id).name]);
}
fs.mkdirSync("go", { recursive: true });
let madeToShare = 0;
for (const [id, [type, name]] of shared) {
  const file = shareAddress(type, id) + ".html";
  const page = makeSharePage(type, id, name);
  if (fs.existsSync(file) && read(file) === page) continue;
  fs.writeFileSync(file, page);
  madeToShare++;
}
if (madeToShare) console.log("made " + madeToShare + " small pages for sharing");

// ---------- ALL COMPANIES AND FUNDS ----------
// One plain page with a link to every own page (all.html), from A to Z. The lists on Stocks, ETFs and
// GICs are drawn by code, so without this page a search engine finds no link to the own pages on the
// website itself, only in sitemap.xml. It is made from about.html, so it has the same top and footer.
function makeAllPage() {
  const groups = { stocks: [], etfs: [], gics: [] };
  for (const id in ownPages) {
    const place = ownPages[id];
    if (!fs.existsSync(place + ".html")) continue;
    const name = (read(place + ".html").match(/<h1 id="name">([^<]+)<\/h1>/) || [])[1]; // already safe for a page
    if (!name || !groups[place.split("/")[0]]) continue;
    groups[place.split("/")[0]].push([name, id.includes(":") ? id.split(":")[1] : "", place]);
  }
  const part = function (title, list, words) {
    list.sort(function (one, other) { return one[0].localeCompare(other[0], "en", { sensitivity: "base" }); });
    return '    <section class="wide">\n      <h2>' + title + " (" + list.length + ")</h2>\n      <p>" + words + '</p>\n      <ul class="all-names">\n' +
      list.map(function ([name, symbol, place]) {
        return '        <li><a href="' + place + '">' + name + "</a>" + (symbol ? " <span>" + safe(symbol) + "</span>" : "") + "</li>\n";
      }).join("") + "      </ul>\n    </section>\n";
  };
  let page = read("about.html");
  page = swap(page, "<title>About, contact and privacy | Let Me Check</title>", "<title>All companies, funds and banks | Let Me Check</title>");
  page = swapMeta(page, 'name="description"', "Every company, ETF and bank with its own page on Let Me Check, from A to Z: lawsuits, dividends, fees, rates and news in plain words.");
  page = swap(page, 'href="https://letmecheck.ca/about.html"', 'href="' + website + 'all.html"');
  page = swap(page, '<meta charset="utf-8">', '<meta charset="utf-8">\n  <!-- make-pages.js made this page from about.html. Don\'t edit it here. -->');
  const start = page.indexOf("  <main>");
  const end = page.indexOf("  </main>");
  if (start < 0 || end < start) throw new Error("about.html has no <main> any more");
  return page.slice(0, start) + "  <main>\n    <h1>All companies, funds and banks</h1>\n\n    <div class=\"about-parts\">\n" +
    part("Stocks", groups.stocks, "Companies with their own page, from A to Z. The search box on <a href=\"index.html\">Stocks</a> finds thousands more.") +
    part("ETFs", groups.etfs, "Funds with their own page, from A to Z. The search box on <a href=\"etfs.html\">ETFs</a> finds many more.") +
    part("GICs", groups.gics, "Banks whose GIC or CD rates we check. <a href=\"gics.html\">GICs</a> compares them.") +
    "    </div>\n" + page.slice(end);
}
try {
  save("all.html", makeAllPage());
} catch (error) {
  failed = true;
  console.log("::error::all.html was not remade: " + error.message);
}

// The list of pages for search engines
const places = ["", "etfs.html", "gics.html", "news.html", "about.html", "all.html", ...Object.values(markets).map(function (one) { return one.page; }), ...Object.values(ownPages)];
save("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  places.map(function (place) { return "  <url><loc>" + website + place + "</loc></url>\n"; }).join("") + "</urlset>\n");

// Cloudflare needs to be told that stocks/nvidia is the file stocks/nvidia.html. GitHub knows it.
save("_redirects", read("_redirects").split("# Pages made by make-pages.js")[0] + "# Pages made by make-pages.js\n" +
  [...Object.values(markets).map(function (one) { return one.page; }), ...Object.values(ownPages), ...Object.values(restingPages)].map(function (place) { return "/" + place + " /" + place + ".html 200\n"; }).join("") +
  // This rule has a star, and Cloudflare counts every rule after the first one with a star as a "dynamic" rule,
  // of which it allows only 100. So it must stay the last line, or Cloudflare refuses the whole website.
  "# The small pages for sharing. Keep this rule last.\n/go/* /go/:splat.html 200\n");

if (failed) process.exitCode = 1;

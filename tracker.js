// This file runs the Stocks page and the ETFs page.
// Lines that start with // are notes for you. The browser skips them.


// ---------- 1. WHICH PAGE IS THIS? ----------
// index.html says <body class="stocks">, etfs.html says <body class="etfs">.
const isStocksPage = document.body.classList.contains("stocks");
const startingLists = isStocksPage ? stockLists : etfLists;

let category = startCategory();
let stocks = loadList();
const names = loadNames();


// Each page remembers its own category.
function categoryStorageName() {
  return isStocksPage ? "category" : "etf-category";
}

// Opens the category you looked at last, so coming back from a company's page
// brings you to the same place. On a first visit it is the first category.
// It is remembered until you close the tab.
function startCategory() {
  let last = "";
  try {
    last = sessionStorage.getItem(categoryStorageName());
  } catch (error) {
    // Nothing remembered, so start with the first one.
  }
  return Object.keys(startingLists).includes(last) ? last : Object.keys(startingLists)[0];
}


// ---------- 2. REMEMBERING YOUR LISTS ----------
// The browser keeps your edits in its own storage, on this computer only.
// Both pages have a "Technology" list, so the ETF ones get a different name.
// "list-ETFs" is from before ETFs had categories, so older edits are kept.
function storageName() {
  if (isStocksPage) return "list-" + category;
  return category === "Popular" ? "list-ETFs" : "list-etf-" + category;
}

function loadList() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageName()));
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch (error) {
    // Nothing usable was saved, so carry on with the starting list.
  }
  return [...startingLists[category]];
}

// Names of companies you added by searching, such as "TSX:SHOP": "Shopify".
function loadNames() {
  try {
    return JSON.parse(localStorage.getItem("names")) || {};
  } catch (error) {
    return {};
  }
}

// Saves the list, tells you what happened, and draws the page again.
function finishChange(text) {
  try {
    localStorage.setItem(storageName(), JSON.stringify(stocks));
    localStorage.setItem("names", JSON.stringify(names));
  } catch (error) {
    text += " Your browser could not save this change.";
  }
  showEverything();
  find("message").textContent = text;
}


// ---------- 3. SMALL HELPERS ----------
function makeButton(text, whenClicked) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.addEventListener("click", whenClicked);
  return button;
}


// ---------- 4. DRAWING THE PAGE ----------
function chooseCategory(name) {
  category = name;
  try {
    sessionStorage.setItem(categoryStorageName(), name);
  } catch (error) {
    // The category still opens. It just won't be remembered.
  }
  stocks = loadList();
  find("message").textContent = "";
  showEverything();
}

// Computers show a row of buttons. Phones show a menu instead, because that
// many buttons would fill the screen. style.css picks which one you see.
function showCategories() {
  find("category-menu").value = category;
  const buttons = Object.keys(startingLists).map(function (name) {
    const button = makeButton(name, function () {
      chooseCategory(name);
    });
    button.setAttribute("aria-pressed", name === category);
    return button;
  });
  find("category-buttons").replaceChildren(...buttons);
}

// One card for each stock. Click a card to open that stock's own page.
function showCards() {
  find("list-name").textContent = category;
  if (!isStocksPage) find("list-note").textContent = etfCategoryNotes[category];
  const cards = [];
  const missing = [];

  for (const stock of stocks) {
    // Show the company's name if lists.js has it. For a fund that name is
    // the company that runs it, so ETFs show their symbol instead.
    const name = names[stock] || (isStocksPage && companyName(stock)) || niceName(stock);

    const version = versionFor(stock);
    if (!version) {
      missing.push(name);
      continue;
    }

    const card = make("div");
    card.className = "card";

    // The link is stretched over the whole card in style.css, except the
    // corner with TradingView's logo, which must stay clickable.
    const link = make("a", name);
    link.href = "info.html?type=" + (isStocksPage ? "stock" : "etf") + "&id=" + encodeURIComponent(stock);

    const label = make("span", buyIn(stock));
    label.className = "label";

    const price = make("div");
    price.className = "price";
    if (needsConverting(currencyOf(version))) {
      card.classList.add("converted");
      // Only this kind of TradingView box can convert a price.
      showWidget(price, "symbol-overview", {
        symbols: [[name, convertedSymbol(version) + "|1M"]],
        chartType: "area",
        dateRanges: ["1m|1D"], // one month, one point a day
        hideDateRanges: true,
        scalePosition: "no",
        fontSize: "10",
        headerFontSize: "small",
      });
    } else {
      showWidget(price, "mini-symbol-overview", {
        symbol: tradingViewSymbol(version),
        dateRange: "1M", // the small line shows one month. Try "12M".
      });
    }

    card.append(link, make("p", shortNotes[stock] || ""), label, price);
    cards.push(card);
  }

  find("cards").replaceChildren(...cards);
  const place = chosen.market === "toronto" ? "Toronto" : "New York";
  find("hidden-note").textContent = missing.length === 0 ? "" :
    "Not shown, because we have no " + place + " version for " + (missing.length === 1 ? "it: " : "them: ") + missing.join(", ").replace(/\.$/, "") + ".";
}

// The part that opens with the Edit List button: each stock with a Remove button.
function showEditor() {
  find("count").textContent = stocks.length + " of " + maximum + " places used.";
  const rows = stocks.map(function (stock) {
    const row = document.createElement("li");
    const button = makeButton("Remove", function () {
      removeStock(stock);
    });
    button.setAttribute("aria-label", "Remove " + niceName(stock));
    button.disabled = stocks.length === 1; // always keep at least one
    row.append((names[stock] || (isStocksPage && companyName(stock)) || "") + " " + niceName(stock), button);
    return row;
  });
  find("edit-list").replaceChildren(...rows);
}

function showEverything() {
  showCategories();
  showCards();
  showEditor();
}


// ---------- 5. EDITING A LIST ----------
function removeStock(stock) {
  stocks = stocks.filter(function (other) {
    return other !== stock;
  });
  finishChange("Removed " + niceName(stock) + ".");
}

// Remembers that "US:SHOP" and "TSX:SHOP" are the same company.
function saveOtherVersion(stock, other) {
  try {
    const saved = JSON.parse(localStorage.getItem("other-versions")) || {};
    saved[stock] = other;
    localStorage.setItem("other-versions", JSON.stringify(saved));
  } catch (error) {
    // Then only one version is shown.
  }
}

// Adds a stock, or says why it can't. The name and the other version are optional.
function addStock(stock, name, other) {
  const symbol = stock.split(":")[1];
  // "US:MSFT" and "NASDAQ:MSFT" are the same stock.
  const same = stocks.some(function (other) {
    return other.split(":")[1] === symbol && places[other.split(":")[0]] === places[stock.split(":")[0]];
  });
  let problem = "";

  if (!/^[A-Z0-9.-]+$/.test(symbol)) {
    problem = "Type just the symbol, such as TSLA.";
  } else if (same) {
    problem = (name || symbol) + " is already on this list.";
  } else if (stocks.length >= maximum) {
    problem = "This list is full (" + maximum + "). Remove one first, then add " + (name || symbol) + ".";
  }

  if (problem) {
    find("message").textContent = problem;
    return;
  }

  stocks.push(stock);
  if (name) names[stock] = name;
  if (other) saveOtherVersion(stock, other);
  finishChange("Added " + (name || symbol).replace(/\.$/, "") + ". If its card is empty or shows the wrong company, remove it and check the symbol.");
}

find("add-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  addStock(find("new-exchange").value + ":" + find("new-symbol").value.trim().toUpperCase());
});


// ---------- 6. SEARCHING BY NAME ----------
// companies.json is our own list of about 3,500 companies that trade in New York
// or Toronto, made from Wikidata on December 26, 2026. Searching it happens on the
// visitor's own device, so it keeps working however many people search at once.
// Each line is: name, New York symbol, Toronto symbol, other names (if any).
let companyList = null;

async function loadCompanies() {
  if (companyList) return companyList;
  const answer = await fetch("companies.json");
  if (!answer.ok) throw new Error("No company list");
  companyList = await answer.json();
  return companyList;
}

// "Loblaw's" and "LOBLAWS" both become "loblaws", so small differences don't matter.
function plain(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

// Best matches first: the same name or symbol, then names that start with the
// words, then names that have them further on. The list has famous companies first.
async function searchCompanies(text) {
  const wanted = plain(text);
  if (!wanted) return [];
  const groups = [[], [], []];
  for (const [name, us, toronto, otherNames] of await loadCompanies()) {
    const names = [name, ...(otherNames || "").split(", ")].map(plain);
    const company = { name: name, us: us, toronto: toronto };
    if (names.includes(wanted) || plain(us) === wanted || plain(toronto) === wanted) groups[0].push(company);
    else if (names.some(function (one) { return one.startsWith(wanted); })) groups[1].push(company);
    else if (names.some(function (one) { return (" " + one).includes(" " + wanted); })) groups[2].push(company);
  }
  return groups.flat().slice(0, 5);
}

// For companies that are not in our list, this asks Wikidata, Wikipedia's fact
// list. The Q codes are its names for the exchanges.
async function searchWikidata(text) {
  const query = `SELECT DISTINCT ?company ?name ?symbol ?place ?fame WHERE {
    SERVICE wikibase:mwapi {
      bd:serviceParam wikibase:endpoint "www.wikidata.org"; wikibase:api "EntitySearch";
        mwapi:search ${JSON.stringify(text)}; mwapi:language "en"; mwapi:limit "20".
      ?company wikibase:apiOutputItem mwapi:item.
    }
    VALUES (?exchange ?place) { (wd:Q82059 "us") (wd:Q13677 "us") (wd:Q818723 "toronto") }
    ?company p:P414 ?listing; wikibase:sitelinks ?fame.
    ?listing ps:P414 ?exchange; pq:P249 ?symbol.
    OPTIONAL { ?company rdfs:label ?english. FILTER(LANG(?english) = "en") }
    OPTIONAL { ?company rdfs:label ?anyLanguage. FILTER(LANG(?anyLanguage) = "mul") }
    BIND(COALESCE(?english, ?anyLanguage) AS ?name)
    FILTER(BOUND(?name))
    FILTER NOT EXISTS { ?listing pq:P582 ?ended }
  } ORDER BY DESC(?fame) LIMIT 6`;
  const answer = await fetch("https://query.wikidata.org/sparql?" + new URLSearchParams({ format: "json", query: query }),
    { signal: AbortSignal.timeout(15000) }); // stop waiting after 15 seconds
  if (!answer.ok) throw new Error("No answer from Wikidata");
  // Each row is one symbol, so put the rows of the same company together.
  const companies = {};
  for (const row of (await answer.json()).results.bindings) {
    companies[row.company.value] ??= { name: row.name.value, us: "", toronto: "" };
    companies[row.company.value][row.place.value] ||= row.symbol.value.toUpperCase();
  }
  return Object.values(companies);
}

// The ETFs page has no search box, because these lists know few funds.
if (find("search-form")) {
  find("search-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    const text = find("search-name").value.trim();
    const results = find("search-results");
    results.replaceChildren(make("p", "Searching…"));
    try {
      let companies = await searchCompanies(text);
      if (companies.length === 0) companies = await searchWikidata(text);
      if (find("search-name").value.trim() !== text) return; // something else was typed
      if (companies.length === 0) {
        results.replaceChildren(make("p", "Nothing found for " + text + ". Try the full company name, or add it by symbol below."));
        return;
      }
      // One button for each country the company trades in.
      const buttons = [];
      for (const company of companies) {
        const us = company.us && "US:" + company.us;
        const toronto = company.toronto && "TSX:" + company.toronto;
        for (const [stock, other] of [[us, toronto], [toronto, us]]) {
          if (!stock) continue;
          buttons.push(makeButton("Add " + company.name + " (" + niceName(stock) + ")", function () {
            addStock(stock, company.name, other);
          }));
        }
      }
      results.replaceChildren(...buttons);
    } catch (error) {
      results.replaceChildren(make("p", "The search did not work. Wait a minute and try again, or add it by symbol below."));
    }
  });
}

find("reset").addEventListener("click", function () {
  stocks = [...startingLists[category]];
  finishChange("The starting list is back.");
});


// The Edit List button opens and closes the part where you change the list.
find("edit-button").addEventListener("click", function () {
  const editor = find("editor");
  editor.hidden = !editor.hidden;
  find("edit-button").setAttribute("aria-expanded", !editor.hidden);
  find("edit-button").textContent = editor.hidden ? "Edit List" : "Done";
});


// ---------- 7. START ----------
find("category-menu").append(...Object.keys(startingLists).map(function (name) {
  return new Option(name);
}));
find("category-menu").addEventListener("change", function () {
  chooseCategory(find("category-menu").value);
});
addChoice("Sold in", "market", marketChoices, showCards);
addChoice("Show all prices in", "money", moneyChoices, showCards);
showEverything();

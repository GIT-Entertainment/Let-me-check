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

// Marks the button of the open category. On a phone the buttons slide sideways,
// so this also slides to it if it is out of sight.
function showCategories() {
  const row = find("category-buttons");
  for (const button of row.children) {
    const isOpen = button.textContent === category;
    button.setAttribute("aria-pressed", isOpen);
    if (!isOpen) continue;
    const left = button.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + button.offsetWidth > row.scrollLeft + row.clientWidth) row.scrollLeft = left;
  }
}

// A price line loads only when its card comes into view, so a long list opens fast.
const waiting = new Map();
const seen = new IntersectionObserver(function (changes) {
  for (const change of changes) {
    if (!change.isIntersecting) continue;
    seen.unobserve(change.target);
    waiting.get(change.target)?.();
    waiting.delete(change.target);
  }
}, { rootMargin: "300px" });

function showPriceLine(box, name, version) {
  if (needsConverting(currencyOf(version))) {
    // Only this kind of TradingView box can convert a price.
    showWidget(box, "symbol-overview", {
      symbols: [[name, convertedSymbol(version) + "|1M"]],
      chartType: "area",
      dateRanges: ["1m|1D"], // one month, one point a day
      hideDateRanges: true,
      scalePosition: "no",
      fontSize: "10",
      headerFontSize: "small",
    });
  } else {
    showWidget(box, "mini-symbol-overview", {
      symbol: tradingViewSymbol(version),
      dateRange: "1M", // the small line shows one month. Try "12M".
    });
  }
}

// One card for each stock. Click a card to open that stock's own page.
function showCards() {
  find("list-name").textContent = category;
  if (!isStocksPage) find("list-note").textContent = etfCategoryNotes[category];
  const cards = [];
  const missing = [];
  waiting.clear();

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
    if (needsConverting(currencyOf(version))) card.classList.add("converted");
    waiting.set(price, function () {
      showPriceLine(price, name, version);
    });

    card.append(link, make("p", shortNotes[stock] || ""), label, price);
    cards.push(card);
  }

  find("cards").replaceChildren(...cards);
  scrollIfLong(find("cards"), cards.length, category + " list");
  find("scroll-note").textContent = cards.length > scrollAfter ? "Scroll inside the list to see all " + cards.length + "." : "";
  seen.disconnect();
  for (const price of waiting.keys()) seen.observe(price);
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
  scrollIfLong(find("edit-list"), rows.length, "Items you can remove");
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

// "US:MSFT" and "NASDAQ:MSFT" are the same stock.
function isOnList(stock) {
  const [exchange, symbol] = stock.split(":");
  return stocks.some(function (other) {
    return other.split(":")[1] === symbol && places[other.split(":")[0]] === places[exchange];
  });
}

// Adds a stock, or says why it can't. The name and the other version are optional.
function addStock(stock, name, other) {
  const symbol = stock.split(":")[1];
  let problem = "";

  if (!/^[A-Z0-9.-]+$/.test(symbol)) {
    problem = "Type just the symbol, such as TSLA.";
  } else if (isOnList(stock)) {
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
  // The new one is last, so bring it into view if the list scrolls.
  find("cards").scrollTop = find("cards").scrollHeight;
  find("edit-list").scrollTop = find("edit-list").scrollHeight;
}

find("add-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  addStock(find("new-exchange").value + ":" + find("new-symbol").value.trim().toUpperCase());
});


// ---------- 6. SEARCHING BY NAME ----------
// The lists and the searching are in search.js, which the box at the top uses too.
// suggest.js shows the matches under the box.
async function findMatches(text) {
  if (!plain(text)) return [];
  find("message").textContent = "";
  let found;
  try {
    found = await searchEverything(text);
  } catch (error) {
    find("message").textContent = "The search could not load. Check your internet connection and try again.";
    return [];
  }
  if (find("search-name").value !== text) return []; // more was typed while we waited
  const elsewhere = found.find(function (item) {
    return item.type === (isStocksPage ? "etf" : "stock");
  });
  found = found.filter(function (item) {
    return item.type === (isStocksPage ? "stock" : "etf");
  });
  if (found.length === 0) {
    find("message").textContent = "Nothing found for " + text.trim() + ". " + (elsewhere ?
      elsewhere.name + (isStocksPage ? " is an ETF, so add it on the ETFs page." : " is a stock, so add it on the Stocks page.") :
      "Check the spelling, or add it by its symbol.");
  }

  // One line for each country it trades in.
  const rows = [];
  for (const item of found.slice(0, 8)) {
    for (const [stock, other] of [[item.us, item.toronto], [item.toronto, item.us]]) {
      if (!stock) continue;
      rows.push({
        name: item.name,
        note: niceName(stock) + (isOnList(stock) ? " · already on this list" : ""),
        pick: function () {
          find("search-name").value = "";
          addStock(stock, item.name, other);
        },
      });
    }
  }
  return rows;
}
suggest(find("search-name"), findMatches);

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
find("category-buttons").append(...Object.keys(startingLists).map(function (name) {
  return makeButton(name, function () {
    chooseCategory(name);
  });
}));
addChoice("Sold in", "market", marketChoices, showCards);
addChoice("Show all prices in", "money", moneyChoices, showCards);
showEverything();

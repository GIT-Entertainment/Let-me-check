// This file runs the Stocks page and the ETFs page.
// Lines that start with // are notes for you. The browser skips them.


// ---------- 1. WHICH PAGE IS THIS? ----------
// index.html says <body class="stocks">, etfs.html says <body class="etfs">.
const isStocksPage = document.body.classList.contains("stocks");
const pageKind = isStocksPage ? "stock" : "etf";
const startingListsOf = { stock: stockLists, etf: etfLists };
const startingLists = startingListsOf[pageKind];

let category = startCategory();
let stocks = loadList();
const names = loadNames();


// Each page remembers its own category.
function categoryStorageName(type = pageKind) {
  return type === "stock" ? "category" : "etf-category";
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
function storageName(type = pageKind, name = category) {
  if (type === "stock") return "list-" + name;
  return name === "Popular" ? "list-ETFs" : "list-etf-" + name;
}

// With nothing in the brackets, this is the list that is open now.
function loadList(type = pageKind, name = category) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageName(type, name)));
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch (error) {
    // Nothing usable was saved, so carry on with the starting list.
  }
  return [...startingListsOf[type][name]];
}

// Names of companies you added by searching, such as "TSX:SHOP": "Shopify".
function loadNames() {
  try {
    return JSON.parse(localStorage.getItem("names")) || {};
  } catch (error) {
    return {};
  }
}

function saveList(place, list) {
  try {
    localStorage.setItem(place, JSON.stringify(list));
  } catch (error) {
    // The browser doesn't allow saving. finishChange() tells you.
  }
}

// Saves the open list, tells you what happened, and draws the page again.
function finishChange(text) {
  try {
    localStorage.setItem(storageName(), JSON.stringify(stocks));
    localStorage.setItem("names", JSON.stringify(names));
  } catch (error) {
    text += "Your browser could not save this change.";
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
function isOnList(stock, list = stocks) {
  const [exchange, symbol] = stock.split(":");
  return list.some(function (other) {
    return other.split(":")[1] === symbol && places[other.split(":")[0]] === places[exchange];
  });
}

// The category for something from the search lists that belongs in another section:
// one that has it already, or else the one that fits best.
function bestCategory(item, stock) {
  const all = Object.keys(startingListsOf[item.type]);
  return all.find(function (name) {
    return isOnList(stock, loadList(item.type, name));
  }) || (all.includes(item.category) ? item.category : all[0]); // for ETFs, the first is Popular
}

const listNames = { stock: "Stock list", etf: "ETF list" };

// Puts a stock or ETF in the right list. The answer is "added", "there" or "full".
function putInList(item, stock) {
  // lists.js may have the same one with a description. Then use that.
  stock = idFromLists(stock, item.type) || stock;
  const isOpenList = item.type === pageKind;
  const name = isOpenList ? category : bestCategory(item, stock);
  const list = isOpenList ? stocks : loadList(item.type, name);
  let answer = "added";
  if (isOnList(stock, list)) answer = "there";
  else if (list.length >= maximum) answer = "full";
  else {
    list.push(stock);
    if (!Object.hasOwn(shortNotes, stock)) names[stock] = item.name; // lists.js names the others
    const other = stock.startsWith("TSX") ? item.us : item.toronto;
    if (other) saveOtherVersion(stock, other);
  }
  return { answer: answer, stock: stock, category: name, list: list };
}

// Adds something you picked, and tells you which list it went to.
function addItem(item, stock) {
  const result = putInList(item, stock);
  const listName = listNames[item.type];
  let title = { added: "Added to ", there: "Already in " }[result.answer] + listName;
  let text = item.name + " (" + niceName(result.stock) + ") is in " + result.category + ".";
  if (result.answer === "full") {
    title = listName + " is full";
    text = result.category + " has " + maximum + " already. Remove one there first, then add " + item.name.replace(/\.$/, "") + ".";
  }
  if (result.answer === "added") {
    if (item.type !== pageKind) saveList(storageName(item.type, result.category), result.list);
    finishChange("");
    if (item.type === pageKind) showNewest();
  }
  showPopup(title, text, item.type === pageKind ? null : { type: item.type, category: result.category });
}

// The new one is last, so bring it into view if the list scrolls.
function showNewest() {
  find("cards").scrollTop = find("cards").scrollHeight;
  find("edit-list").scrollTop = find("edit-list").scrollHeight;
}

// A small message at the bottom of the window. It goes away by itself.
// other is for a list on the other page. Then there is a link to open it.
let popupTimer;

function showPopup(title, text, other) {
  const box = find("popup");
  box.replaceChildren(make("strong", title), make("span", text));
  if (other) {
    const link = make("a", "Open that list");
    link.href = other.type === "stock" ? "index.html" : "etfs.html";
    link.addEventListener("click", function () {
      try {
        sessionStorage.setItem(categoryStorageName(other.type), other.category);
      } catch (error) {
        // The page still opens, with its first list.
      }
    });
    box.append(link);
  }
  box.classList.add("showing");
  clearTimeout(popupTimer);
  popupTimer = setTimeout(function () {
    box.classList.remove("showing");
  }, 8000);
}

// Finds a symbol in the search lists. It tries the country you chose first, and this
// page's kind first. So XEQT is found in Toronto even if you left United States on.
async function findSymbol(symbol, exchange) {
  const wantsToronto = exchange === "TSX";
  const matches = [];
  for (const item of await loadSearchLists()) {
    if (item.type === "gic") continue;
    for (const stock of [item.us, item.toronto]) {
      if (!stock || stock.split(":")[1] !== symbol) continue;
      const points = (stock.startsWith("TSX") === wantsToronto ? 2 : 0) + (item.type === pageKind ? 1 : 0);
      matches.push({ item: item, stock: stock, points: points });
    }
  }
  matches.sort(function (a, b) { return b.points - a.points; });
  return matches[0];
}

find("add-form").addEventListener("submit", async function (event) {
  event.preventDefault(); // stops the page from reloading
  const symbol = find("new-symbol").value.trim().toUpperCase().replace("-", ".");
  const exchange = find("new-exchange").value;
  const message = find("message");
  message.textContent = "";
  if (!/^[A-Z0-9.]+$/.test(symbol)) {
    message.textContent = "Type just the symbol, such as " + (isStocksPage ? "TSLA." : "VTI.");
    return;
  }

  // Small Canadian companies (TSXV) are not in our lists, so there is nothing to look up.
  let match;
  try {
    if (exchange !== "TSXV") match = await findSymbol(symbol, exchange);
  } catch (error) {
    message.textContent = "The lists could not load. Check your internet connection and try again.";
    return;
  }
  if (match) {
    addItem(match.item, match.stock);
    find("new-symbol").value = "";
    return;
  }

  // Not in our lists. It may be a very small company, or a typing mistake, so ask first.
  message.textContent = "We can't find " + symbol + " in our lists, so we can't check it. Is the symbol right? ";
  message.append(makeButton("Add it anyway", function () {
    addUnknown(exchange + ":" + symbol);
  }));
});

// Adds a symbol that is not in our lists to the list that is open now.
function addUnknown(stock) {
  const listName = listNames[pageKind];
  if (isOnList(stock)) {
    showPopup("Already in " + listName, niceName(stock) + " is in " + category + ".");
  } else if (stocks.length >= maximum) {
    showPopup(listName + " is full", category + " has " + maximum + " already. Remove one first.");
  } else {
    stocks.push(stock);
    names[stock] = stock.split(":")[1]; // a name also tells tidyLists() to leave it alone
    finishChange("");
    showNewest();
    showPopup("Added to " + listName, niceName(stock) + " is in " + category + ". If its card is empty, remove it and check the symbol.");
  }
  find("message").textContent = "";
  find("new-symbol").value = "";
}

// Before December 26, 2026 a symbol was saved without looking it up, so an ETF could end
// up in a Stocks list, or with the wrong country. This moves those to the right list, once.
async function tidyLists() {
  const wrong = [];
  for (const type of ["stock", "etf"]) {
    for (const name of Object.keys(startingListsOf[type])) {
      for (const stock of loadList(type, name)) {
        if (/^(US|TSX):/.test(stock) && !names[stock] && !Object.hasOwn(shortNotes, stock)) wrong.push({ type, name, stock });
      }
    }
  }
  if (wrong.length === 0) return;

  const moved = [];
  for (const { type, name, stock } of wrong) {
    const [exchange, symbol] = stock.split(":");
    const all = (await loadSearchLists()).filter(function (item) { return item.type !== "gic"; });
    const inCountry = all.filter(function (item) {
      return exchange === "US" ? item.us.split(":")[1] === symbol : item.toronto === stock;
    });
    // "United States" was already chosen in the form, so it may just have been left on.
    const elsewhere = exchange === "US" ? all.filter(function (item) { return item.toronto === "TSX:" + symbol; }) : [];
    const item = inCountry.find(function (one) { return one.type === type; }) || inCountry[0] || elsewhere[0];
    if (!item) continue;
    const right = inCountry.includes(item) && exchange === "US" ? item.us : item.toronto;

    // Take it out of the wrong place, then put it in the right one.
    const isRightList = item.type === type;
    const goodId = idFromLists(right, item.type) || right;
    let list = loadList(type, name);
    const without = list.filter(function (one) { return one !== stock; });
    if (isRightList && !isOnList(goodId, without)) {
      list = list.map(function (one) { return one === stock ? goodId : one; });
    } else {
      list = without;
    }
    if (!isRightList) {
      const target = bestCategory(item, goodId);
      const targetList = loadList(item.type, target);
      if (!isOnList(goodId, targetList)) {
        if (targetList.length >= maximum) continue; // no room, so leave it where it is
        saveList(storageName(item.type, target), [...targetList, goodId]);
      }
      moved.push({ item: item, stock: goodId, category: target });
    }
    saveList(storageName(type, name), list);
    if (!Object.hasOwn(shortNotes, goodId)) names[goodId] = item.name;
    const other = goodId.startsWith("TSX") ? item.us : item.toronto;
    if (other) saveOtherVersion(goodId, other);
  }
  saveList("names", names);
  stocks = loadList();
  showEverything();
  if (moved.length === 0) return;
  const { item, stock, category: target } = moved[0];
  showPopup("Moved to " + listNames[item.type],
    moved.length > 1 ? moved.length + " items were in the wrong section, so we moved them." :
      item.name + " (" + niceName(stock) + ") is in " + target + ".",
    item.type === pageKind ? null : { type: item.type, category: target });
}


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
  // Banks can't go in these lists. ETFs and stocks can, and each goes to its own section.
  const { own, others } = splitMatches(found.filter(function (item) {
    return item.type !== "gic";
  }), pageKind, text);
  found = [...own.slice(0, 8), ...others.slice(0, 4)];
  if (found.length === 0) {
    find("message").textContent = "Nothing found for " + text.trim() + ". Check the spelling, or add it by its symbol.";
  }

  // One line for each country it trades in.
  const rows = [];
  for (const item of found) {
    for (const stock of [item.us, item.toronto]) {
      if (!stock) continue;
      rows.push({
        name: item.name,
        note: niceName(stock) + (item.type !== pageKind ? " · goes to your " + listNames[item.type] : isOnList(stock) ? " · already on this list" : ""),
        pick: function () {
          find("search-name").value = "";
          addItem(item, stock);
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
// The "New here?" panel on the ETFs page says what each category means.
if (!isStocksPage) {
  for (const name in etfCategoryNotes) {
    const line = make("li");
    line.append(make("strong", name + ": "), etfCategoryNotes[name]);
    find("category-notes").append(line);
  }
}
addChoice("Sold in", "market", marketChoices, showCards);
addChoice("Show all prices in", "money", moneyChoices, showCards);
showEverything();
tidyLists().catch(function () {
  // The search lists could not load. It tries again next time.
});

// This file runs the Stocks page and the ETFs page.
// Lines that start with // are notes for you. The browser skips them.


// ---------- 1. WHICH PAGE IS THIS? ----------
// pageKind is in my-lists.js. It is "stock" here on the Stocks page and "etf" on the ETFs page.
const isStocksPage = pageKind === "stock";
const startingLists = startingListsOf[pageKind];

let category = startCategory();
let stocks = loadList();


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


// ---------- 2. SAVING A CHANGE ----------
// Reading and saving the lists is in my-lists.js, because the search box needs it too.
// Saves the open list, tells you what happened, and draws the page again.
function finishChange(text) {
  if (!keepSaved(storageName(), stocks) || !keepSaved("names", names)) text += "Your browser could not save this change.";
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
  showStarterLine();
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

// A price line loads only when its card comes near the screen, so a long list opens fast. Once the
// card is far away again its line is taken out, or 24 of them fill the memory of a phone. Its box
// keeps its height, so nothing on the page moves, and the line comes back when the card does.
const priceLines = new Map(); // for each box: what draws its line
const near = new Set();
const emptied = new Map(); // for each box without its line: the address of the line
const seen = new IntersectionObserver(function (changes) {
  for (const change of changes) {
    const box = change.target;
    if (!change.isIntersecting) {
      near.delete(box);
      continue;
    }
    near.add(box);
    // Cards you scroll past quickly don't load.
    setTimeout(function () {
      if (!near.has(box)) return;
      if (!box.hasChildNodes()) priceLines.get(box)?.();
      else if (emptied.has(box)) {
        openInFrame(box, emptied.get(box));
        emptied.delete(box);
      }
    }, window.scrollY > 0 ? 150 : 0);
  }
}, { rootMargin: "300px" });
const farAway = new IntersectionObserver(function (changes) {
  for (const change of changes) {
    const box = change.target;
    const frame = box.querySelector("iframe");
    if (change.isIntersecting || !frame || emptied.has(box)) continue;
    emptied.set(box, frame.src);
    openInFrame(box, "about:blank");
  }
}, { rootMargin: "1000px" });

// TradingView's frame stays and only shows another page: a browser doesn't give the memory back
// when the frame is taken away. "replace" keeps the Back button working.
function openInFrame(box, address) {
  box.querySelector("iframe").contentWindow.location.replace(address);
}

// Every card uses the same kind of TradingView box with the same settings, so all cards
// look the same. It is the only kind that has a line and can also convert a price.
function showPriceLine(box, version) {
  // A converted price has only one point a day. So once you choose CAD or USD, every
  // card shows the past month. Without that choice, every card shows the latest day.
  const wholeMonth = chosen.money !== "";
  showWidget(box, "symbol-overview", {
    symbols: [["Price", convertedSymbol(version) + (wholeMonth ? "|1M" : "|1D")]],
    ...(wholeMonth && { dateRanges: ["1m|1D"] }), // one month, one point a day
    hideDateRanges: true,
    chartType: "area",
    ...lineColors,
    hideSymbolLogo: true, // TradingView has no company logo for a converted price
    hideMarketStatus: true, // the line above the cards says if the market is open
    headerFontSize: "small",
    scalePosition: "no",
    // TradingView's logo sits at the bottom left, on top of the dates. Large, invisible
    // dates leave an empty strip there, so the logo covers nothing.
    fontSize: "20",
    fontColor: "rgba(0, 0, 0, 0)",
  }, "Loading prices…");

  // Inside its box, TradingView's logo gets wider under the mouse, and in Safari it then
  // sometimes stays wide. So the mouse doesn't reach the box (see style.css), and this link
  // on top of the logo opens the same website.
  box.append(tradingViewLink());
}

function tradingViewLink() {
  const logoLink = make("a");
  logoLink.className = "logo-link";
  logoLink.href = "https://www.tradingview.com/";
  logoLink.target = "_blank";
  logoLink.rel = "noopener nofollow";
  logoLink.setAttribute("aria-label", "TradingView");
  return logoLink;
}

// True for a US stock while the US market is closed: its line goes on into after-hours
// trading. Toronto has no price changes after closing.
function hasAfterHours(version) {
  return chosen.money === "" && isClosed("us") && marketOf(version) === "us";
}

// Until you change a list, it holds our picks and not yours. This line says so.
// The small companies always have a line about what they are, also in a list of your own.
function showStarterLine() {
  const isSmall = category === "Small companies" && isStocksPage;
  document.body.classList.toggle("small-list", isSmall); // style.css keeps the line above the cards on phones
  if (isSmall) {
    find("starter-line").textContent = "Smaller and newer companies from Canada's TSX Venture market. Their prices often move more than those of large companies.";
    find("starter-line").hidden = false;
    return;
  }
  find("starter-line").textContent = "Most actively traded, until you edit the list.";
  find("starter-line").hidden = JSON.stringify(stocks) !== JSON.stringify(startingLists[category]);
}

// ---------- CARDS OR A LIST? ----------
// The switch beside "My Watch List". The choice is remembered in this browser, for Stocks and ETFs.
let asList = readSetting("view") === "list";

const viewIcons = {
  cards: "M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z",
  list: "M2 3.5h12M2 8h12M2 12.5h12",
};

function addViewSwitch() {
  const group = make("div");
  group.className = "view-switch";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Show as");
  for (const view in viewIcons) {
    const button = makeButton("", function () {
      asList = view === "list";
      saveSetting("view", asList ? "list" : "");
      showPressed();
      showCards();
    });
    button.title = view === "list" ? "Show as a list" : "Show as cards";
    button.setAttribute("aria-label", button.title);
    button.dataset.view = view;
    button.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + viewIcons[view] + '"/></svg>';
    group.append(button);
  }
  function showPressed() {
    for (const button of group.children) {
      button.setAttribute("aria-pressed", (button.dataset.view === "list") === asList);
    }
  }
  showPressed();
  find("edit-button").before(group);
}

// How many columns the list has: 1 on a phone, 2 on a tablet, 3 on a computer.
const columnWidths = [matchMedia("(min-width: 700px)"), matchMedia("(min-width: 1200px)")];
for (const width of columnWidths) {
  width.addEventListener("change", function () {
    if (asList) showCards();
  });
}

// The list: one TradingView box for each column, so a long list loads much faster than cards.
// Each row in that box is exactly 60px tall, also for a symbol that TradingView doesn't know, and
// our links lie on top of the rows. If TradingView ever changes that, change rowTall too.
const rowTall = 60;
const roomForCredit = 52; // under the rows, where TradingView's logo is

function makeColumns(rows) {
  const howMany = 1 + columnWidths.filter(function (width) { return width.matches; }).length;
  const perColumn = Math.ceil(rows.length / howMany);
  const columns = [];
  for (let first = 0; first < rows.length; first += perColumn) {
    const part = rows.slice(first, first + perColumn);
    const column = make("div");
    column.className = "list-column";
    const box = make("div");
    box.className = "list-prices";
    box.style.height = part.length * rowTall + roomForCredit + 32 + "px"; // 32: the line "Data by TradingView"
    showWidget(box, "market-overview", {
      showChart: false,
      showSymbolLogo: true,
      dateRange: "1D",
      // The currency comes first, so a long name never pushes it out.
      tabs: [{ title: "Prices", symbols: part.map(function (row) {
        return { s: tradingViewSymbol(row.version), d: currencyOf(row.version) + " \u00b7 " + row.name };
      }) }],
    }, "Loading prices\u2026");
    const links = make("ul");
    for (const row of part) {
      const line = make("li");
      const link = make("a");
      link.href = row.address;
      link.setAttribute("aria-label", row.name);
      line.append(link);
      links.append(line);
    }
    column.append(box, links, tradingViewLink());
    columns.push(column);
  }
  return columns;
}

// One card for each stock, or one row in the list. Click a card to open that stock's own page.
function showCards() {
  find("list-name").textContent = ": " + category;
  if (find("editor").hidden) showStarterLine(); // not while you edit, or the page would jump
  const cards = [];
  const rows = [];
  const missing = [];
  const versions = [];
  priceLines.clear();
  near.clear();
  emptied.clear();

  for (const stock of stocks) {
    // Show the company's name if lists.js has it. For a fund that name is
    // the company that runs it, so ETFs show their symbol instead.
    const name = names[stock] || (isStocksPage && companyName(stock)) || niceName(stock);

    const version = versionFor(stock);
    if (!version) {
      missing.push(name);
      continue;
    }

    versions.push(version);

    if (asList) {
      // For a fund, the few words about it say more than its symbol, which is there already.
      rows.push({
        name: isStocksPage ? name : shortNotes[stock] || name,
        version: version,
        address: detailsAddress(isStocksPage ? "stock" : "etf", stock),
      });
      continue;
    }

    const card = make("div");
    card.className = "card";

    // The link is stretched over the whole card in style.css, except the
    // place with TradingView's logo, which must stay clickable.
    const link = make("a", name);
    link.href = detailsAddress(isStocksPage ? "stock" : "etf", stock);

    const label = make("span", buyIn(stock));
    label.className = "label";

    const price = make("div");
    price.className = "price";
    card.classList.toggle("night", isClosed(marketOf(version)));
    priceLines.set(price, function () {
      showPriceLine(price, version);
    });

    // How much time the line shows. See showPriceLine above.
    // TradingView's month starts a few days later for a converted price (checked on January 2, 2027:
    // on December 4, and on November 30 for the others), so those cards don't say "1 month".
    const period = make("span", chosen.money === "" ? "1 day" : needsConverting(currencyOf(version)) ? "4 weeks" : "1 month");
    period.className = "label period";

    card.append(link, make("p", shortNotes[stock] || ""), label, price, period);
    cards.push(card);
  }

  if (stocks.length === 0) cards.push(emptyLine(isStocksPage ? "a company" : "an ETF"));
  cards.push(...makeColumns(rows));
  find("cards").classList.toggle("as-list", rows.length > 0);
  find("cards").replaceChildren(...cards);
  showMarketLine(versions);
  find("after-hours").hidden = asList || !versions.some(hasAfterHours);
  // Both notes never show together: a converted price has no after-hours line.
  // The list doesn't convert: TradingView's change of the day is wrong for a converted price when
  // one of the two markets is closed, such as in the evening or on a weekend.
  find("converted-line").textContent = asList ?
    "The list shows each price in its own currency. Cards can show them all in " + chosen.money + "." :
    "Converted prices use " + convertedWith + ", and cover about 4 weeks instead of 1 month.";
  find("converted-line").hidden = !versions.some(function (version) { return needsConverting(currencyOf(version)); });
  seen.disconnect();
  farAway.disconnect();
  for (const price of priceLines.keys()) {
    seen.observe(price);
    farAway.observe(price);
  }
  const place = chosen.market === "toronto" ? "Toronto" : "New York";
  find("hidden-note").textContent = missing.length === 0 ? "" :
    "Not shown, because we have no " + place + " version for " + (missing.length === 1 ? "it: " : "them: ") + missing.join(", ").replace(/\.$/, "") + ".";
}

// The part that opens with the Edit button: each stock with a Remove button.
function showEditor() {
  find("count").textContent = stocks.length + " of " + maximum + " places used.";
  find("remove-all").disabled = stocks.length === 0;
  const rows = stocks.map(function (stock) {
    const row = document.createElement("li");
    const button = makeButton("Remove", function () {
      removeStock(stock);
    });
    button.setAttribute("aria-label", "Remove " + niceName(stock));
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
  window.showWhatsNew?.(); // your lists may have changed. See whats-new.js
}


// ---------- 5. EDITING A LIST ----------
function removeStock(stock) {
  stocks = stocks.filter(function (other) {
    return other !== stock;
  });
  finishChange("Removed " + niceName(stock) + ".");
}

// Empties the open list. Undo puts everything back, also if you opened another list since.
find("remove-all").addEventListener("click", function () {
  const name = category;
  const before = stocks;
  stocks = [];
  finishChange("");
  showPopup("Removed all from " + name, before.length + (before.length === 1 ? " item." : " items.") + " Your other lists are the same as before.", null, function () {
    keepSaved(storageName(pageKind, name), before);
    chooseCategory(name);
  });
});

// The new one is last, so bring it into view if the list scrolls.
function showNewest() {
  find("cards").scrollTop = find("cards").scrollHeight;
  find("edit-list").scrollTop = find("edit-list").scrollHeight;
}

// Finds a symbol in the search lists. It tries the country you chose first, and this
// page's kind first. So XEQT is found in Toronto even if you left United States on.
async function findSymbol(symbol, exchange) {
  const wantsToronto = exchange.startsWith("TSX");
  const matches = [];
  for (const item of await loadSearchLists()) {
    if (item.type === "gic") continue;
    for (const stock of [item.us, item.toronto]) {
      if (!stock || stock.split(":")[1] !== symbol) continue;
      const points = (stock.startsWith(exchange + ":") ? 4 : 0) + (stock.startsWith("TSX") === wantsToronto ? 2 : 0) + (item.type === pageKind ? 1 : 0);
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

  let match;
  try {
    match = await findSymbol(symbol, exchange);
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
        keepSaved(storageName(item.type, target), [...targetList, goodId]);
      }
      moved.push({ item: item, stock: goodId, category: target });
    }
    keepSaved(storageName(type, name), list);
    if (!Object.hasOwn(shortNotes, goodId)) names[goodId] = item.name;
    const other = goodId.startsWith("TSX") ? item.us : item.toronto;
    if (other) saveOtherVersion(goodId, other);
  }
  keepSaved("names", names);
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
  const guessed = found.guessed;
  // Banks can't go in these lists. ETFs and stocks can, and each goes to its own section.
  const listed = found.filter(function (item) { return item.type !== "gic"; });
  listed.guessed = guessed;
  const { own, others } = splitMatches(listed, pageKind, text);
  found = [...own.slice(0, 8), ...others.slice(0, 4)];
  // One line for each country it trades in.
  const rows = [];
  if (found.length === 0) {
    rows.note = "Nothing found for \u201c" + text.trim() + "\u201d. Check the spelling, or add it by its symbol.";
  } else if (guessed) {
    rows.note = "Nothing found for \u201c" + text.trim() + "\u201d. These are spelled almost the same.";
  }
  for (const item of found) {
    for (const stock of [item.us, item.toronto]) {
      if (!stock) continue;
      rows.push({
        name: item.name,
        note: niceName(stock) + (item.type !== pageKind ? " · goes to your " + listNames[item.type] : ""),
        plus: makePlus(item, stock, true),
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


// The Edit button opens and closes the part where you change the list.
find("edit-button").addEventListener("click", function () {
  const editor = find("editor");
  editor.hidden = !editor.hidden;
  if (editor.hidden) showStarterLine();
  find("edit-button").setAttribute("aria-expanded", !editor.hidden);
  find("edit-button").textContent = editor.hidden ? "Edit" : "Done";
  find("edit-button").setAttribute("aria-label", find("edit-button").textContent + ": My Watch List");
  remindToSave(!editor.hidden); // see my-lists.js
});

// ---------- 7. START ----------
find("category-buttons").append(...Object.keys(startingLists).map(function (name) {
  return makeButton(name, function () {
    chooseCategory(name);
  });
}));
addSlideBar(find("category-buttons"), find("categories"));
addViewSwitch();
keepRowAtTop(find("list-title"), find("list-head").parentElement, find("list-head"));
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

// Draws the cards again when a market opens or closes while the page is open.
document.addEventListener("market-change", function () {
  const place = find("cards").scrollTop;
  showCards();
  find("cards").scrollTop = place;
});

// A list that changed on another page. See my-lists.js.
whenListsChange(function () {
  const newest = loadList();
  if (JSON.stringify(newest) === JSON.stringify(stocks)) return;
  stocks = newest;
  showEverything();
});

tidyLists().catch(function () {
  // The search lists could not load. It tries again next time.
});

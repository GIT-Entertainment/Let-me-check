// Your own lists of stocks, ETFs and GICs: reading them, saving them and adding to them.
// The Stocks, ETFs and GICs pages all use this, so the search box can add to a list
// from any of them. The details page uses it for its plus button.


// ---------- 1. WHICH PAGE IS THIS? ----------
// index.html says <body class="stocks">, etfs.html says <body class="etfs">.
// info.html, the details page, says <body class="details">. No list is open there.
const pageKind = document.body.classList.contains("stocks") ? "stock" :
  document.body.classList.contains("etfs") ? "etf" :
  document.body.classList.contains("gics") ? "gic" : "details";
const startingListsOf = { stock: stockLists, etf: etfLists };

// The small companies are off for now (see lists.js). Someone who made their own list of them keeps
// it, with its button. Only the starting list is empty.
function keepSmallList(list) {
  if (!smallCompaniesOn && Array.isArray(list) && list.length > 0) stockLists["Small companies"] ||= [];
}
keepSmallList(readSaved("list-Small companies"));

// Each page remembers its own category.
function categoryStorageName(type = pageKind) {
  return type === "stock" ? "category" : "etf-category";
}


// ---------- 2. REMEMBERING YOUR LISTS ----------
// The reading and saving itself is in saved.js. This says under which name each list is kept.
// Both pages have a "Technology" list, so the ETF ones get a different name.
// "list-ETFs" is from before ETFs had categories, and the "Most active" list still uses it
// (it was called "Popular" until December 2026), so older edits are kept.
function storageName(type = pageKind, name = category) {
  if (type === "stock") return "list-" + name;
  return name === "Most active" ? "list-ETFs" : "list-etf-" + name;
}

// With nothing in the brackets, this is the list that is open now.
function loadList(type = pageKind, name = category) {
  const saved = readSaved(storageName(type, name));
  if (Array.isArray(saved)) return saved; // it can be empty, after Remove all
  return [...startingListsOf[type][name]];
}

// Names of companies you added by searching, such as "TSX:SHOP": "Shopify".
function loadNames() {
  return readSaved("names") || {};
}

const names = loadNames();


// ---------- 3. ADDING TO A LIST ----------
// Remembers that "US:SHOP" and "TSX:SHOP" are the same company.
function saveOtherVersion(stock, other) {
  // If the browser doesn't allow saving, only one version is shown.
  keepSaved("other-versions", { ...readSaved("other-versions"), [stock]: other });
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
  }) || [item.category, lastCategory(item.type), all[0]].find(function (name) { return all.includes(name); });
}

// The list you looked at last, for something that fits none of them, such as a small company
function lastCategory(type) {
  try {
    return sessionStorage.getItem(categoryStorageName(type)) || "";
  } catch (error) {
    return "";
  }
}

const listNames = { stock: "Stock watch list", etf: "ETF watch list" };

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

// The version of something that is already in your list: the American one, the
// Toronto one, or "" if neither is. For this page's own kind only the open list
// counts, because that is where a new one goes.
function versionInList(item) {
  const lists = item.type === pageKind ? [stocks] : Object.keys(startingListsOf[item.type]).map(function (name) {
    return loadList(item.type, name);
  });
  return [item.us, item.toronto].filter(Boolean).find(function (stock) {
    return lists.some(function (list) { return isOnList(stock, list); });
  }) || "";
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
  if (result.answer === "added") countAdded(result.stock);
  if (result.answer === "added" && item.type === pageKind) {
    finishChange(""); // tracker.js saves the open list and draws the page again
    showNewest();
  } else if (result.answer === "added") {
    const saved = keepSaved("names", names) && keepSaved(storageName(item.type, result.category), result.list);
    if (!saved) {
      title = "Not added";
      text = "Your browser does not allow this website to save your list.";
    }
  }
  showPopup(title, text, item.type === pageKind ? null : { type: item.type, category: result.category });
}

// Counting what is added: this tells the website's owner which stocks and ETFs are added
// most, so those get dividends and lawsuit summaries first. Only the symbols are sent, never
// who you are. The program that counts them is in the folder "counter".
// Nothing is sent until you leave the page, and the page never waits for an answer.
const toCount = new Set();

function countAdded(stock) {
  // Not while testing: only on the real website, and not for a browser run by a program.
  if (location.hostname === "letmecheck.ca" && !navigator.webdriver) toCount.add(stock);
}

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState !== "hidden" || toCount.size === 0) return;
  try {
    // This browser remembers what it sent, so adding the same one again doesn't count twice.
    const counted = JSON.parse(localStorage.getItem("counted")) || [];
    const fresh = [...toCount].filter(function (stock) { return !counted.includes(stock); }).slice(0, 20);
    toCount.clear();
    if (fresh.length > 0 && navigator.sendBeacon(counterAddress, JSON.stringify(fresh))) {
      localStorage.setItem("counted", JSON.stringify([...counted, ...fresh]));
    }
  } catch (error) {
    // Then it isn't counted. Your list works the same.
  }
});


// ---------- 4. YOUR LISTS OF GICS ----------
// There are two, one for each currency. Each is a list of bank names from lists.js.
const gicListNames = { CAD: "Canadian GIC watch list", USD: "American GIC watch list" };

let gicTerm = gicTerms[0]; // the length that shows now, in years. Only the GICs page changes it, in gics.js.

// A bank's GIC of another length. It looks just like one from lists.js, with the rate and the day
// it was checked for that length. "missing" means the bank shows no rate for this length.
function gicFor(gic, years) {
  if (years === 1) return gic;
  const found = gic.longer?.[years];
  return { ...gic, years: years, rate: found ? found[0] : null, checked: found ? found[1] : "", missing: !found && !gic.unread };
}

function termText(years) {
  return years + (years === 1 ? " year" : " years");
}

function gicOf(bank, years = gicTerm) {
  const gic = bankGics.find(function (one) { return one.bank === bank; });
  return gic && gicFor(gic, years);
}

function gicsNow() {
  return bankGics.map(function (gic) { return gicFor(gic, gicTerm); });
}

// Highest rate first. A rate that is not confirmed is never ranked, so it goes last.
// Banks with the same rate are in alphabetical order.
function highestFirst(list) {
  return [...list].sort(function (a, b) {
    return (isFresh(b) ? b.rate : 0) - (isFresh(a) ? a.rate : 0) || a.bank.localeCompare(b.bank);
  });
}

// The banks with the highest rates right now. They change by themselves when the rates do.
// If fewer than 3 rates are confirmed, the other places show "rate not checked".
function startingGicList(currency) {
  return highestFirst(gicsNow().filter(function (gic) { return gic.currency === currency && !gic.unread; }))
    .slice(0, startingGicCount).map(function (gic) { return gic.bank; });
}

function loadGicList(currency) {
  const saved = readSaved("gic-list-" + currency);
  if (Array.isArray(saved)) {
    // Leave out a bank that is no longer in lists.js.
    const known = saved.filter(function (bank) { return gicOf(bank)?.currency === currency; });
    if (known.length > 0 || saved.length === 0) return known; // it can be empty, after Remove all
  }
  return startingGicList(currency);
}

function isOnGicList(bank) {
  return loadGicList(gicOf(bank).currency).includes(bank);
}

// Adds a bank to the list for its currency, and tells you.
function addGic(bank) {
  const gic = gicOf(bank);
  const list = loadGicList(gic.currency);
  let title = "Added to " + gicListNames[gic.currency];
  let text = bank + ": " + rateText(gic) + (isFresh(gic) ? " for " + termText(gic.years) + "." : ".");
  if (list.includes(bank)) title = "Already in " + gicListNames[gic.currency];
  else if (list.length >= maximum) {
    title = gicListNames[gic.currency] + " is full";
    text = "It has " + maximum + " already. Remove one there first.";
  } else if (!keepSaved("gic-list-" + gic.currency, [...list, bank])) {
    title = "Not added";
    text = "Your browser does not allow this website to save your list.";
  }
  if (pageKind === "gic") showStarters(bank); // in gics.js
  showPopup(title, text, pageKind === "gic" ? null : { type: "gic" });
}

function rateText(gic) {
  return isFresh(gic) ? gic.rate.toFixed(2) + "%" : gic.missing ? "no " + gic.years + "-year rate" : "rate not checked";
}

// The rate at the right end of a line in a list of matches
function addRate(line, text) {
  const rate = make(text.endsWith("%") ? "strong" : "span", text);
  rate.classList.add("row-rate");
  line.classList.add("with-rate");
  line.append(rate);
}

// The GICs that match what someone typed, highest rate first. An empty box gives them all.
// "GIC" and "CD" are in every name, so those words don't count.
// A bank whose rate we can't read shows up only when you type its name.
function matchingGics(text, currency = "") {
  const words = plain(text).split(" ").filter(function (word) {
    return word && !["gi", "gic", "gics", "cd", "cds"].includes(word);
  });
  return highestFirst(gicsNow().filter(function (gic) {
    const name = " " + plain(gic.bank + " " + banks[gic.bank]);
    return (currency === "" || gic.currency === currency) && (!gic.unread || words.length > 0) &&
      words.every(function (word) { return name.includes(" " + word); });
  }));
}


// ---------- 5. THE PLUS BUTTON ----------
// The search box, Edit and the details pages all use it.
// The check from the website's logo, in the same shape as in the pages.
function logoCheck() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 48 48");
  svg.setAttribute("aria-hidden", "true");
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  line.setAttribute("d", "M5 26l12 13L40 9M26 8h15v15");
  svg.append(line);
  return svg;
}

// The plus button. It turns into the logo's check once the item is in your list.
// stock is the version to add, such as "TSX:SHOP". Edit has a line for each version,
// so there onlyThis is true, and the check shows only if that version is in your list.
function makePlus(item, stock, onlyThis = false) {
  const toFind = onlyThis ? { type: item.type, us: stock } : item;
  const button = make("button");
  button.type = "button";
  button.className = "plus";
  function show() {
    const isIn = item.type === "gic" ? isOnGicList(item.name) : versionInList(toFind) !== "";
    button.classList.toggle("done", isIn);
    button.replaceChildren(isIn ? logoCheck() : "+");
    button.title = isIn ? "In your list" : "Add to my list";
    button.setAttribute("aria-label", item.name + (isIn ? " is in your list" : ": add to my list"));
  }
  button.addEventListener("click", function () {
    if (item.type === "gic") {
      addGic(item.name);
    } else {
      addItem(item, versionInList(toFind) || stock);
    }
    show();
  });
  show();
  return button;
}

// Your lists can also change on another page: in a second tab, or on a details page before
// you press Back. This runs "then" when that happens, so an old list is never shown or saved.
function whenListsChange(then) {
  function update() {
    Object.assign(names, loadNames());
    then();
  }
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) update(); // Back or Forward to a page the browser had kept
  });
  window.addEventListener("storage", function (event) {
    if (event.key === null || /^(gic-)?list-/.test(event.key)) update();
  });
}


// ---------- 6. SAVING YOUR LISTS AS A LINK ----------
// Your lists live in this browser only, and a browser can clear what a website saved, for example
// Safari when you haven't visited for a while. A link keeps them safe: the lists are written in the
// link itself, after "#lists=". Opening the link offers to put them back, on any device.
// The part of an address after # is never sent to a website, so we don't receive your lists.

// Everything you changed: your Stocks and ETFs lists by category, and both GIC lists.
// A list you never changed is left out, so the link stays short.
function listsToSave() {
  const all = { s: {}, e: {}, g: {}, n: {}, o: {} };
  const others = readSaved("other-versions") || {};
  for (const [letter, type] of [["s", "stock"], ["e", "etf"]]) {
    for (const name of Object.keys(startingListsOf[type])) {
      if (!wasSaved(storageName(type, name))) continue;
      all[letter][name] = loadList(type, name);
      for (const stock of all[letter][name]) {
        if (names[stock]) all.n[stock] = names[stock];
        if (others[stock]) all.o[stock] = others[stock];
      }
    }
  }
  for (const currency of ["CAD", "USD"]) {
    if (wasSaved("gic-list-" + currency)) all.g[currency] = loadGicList(currency);
  }
  return all;
}

// Letters and numbers only, so a chat app or an email doesn't break the link.
function makeListLink() {
  const bytes = new TextEncoder().encode(JSON.stringify(listsToSave()));
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  const page = { stock: "stocks", etf: "etfs", gic: "gics" }[pageKind];
  return "https://letmecheck.ca/" + page + "#lists=" + btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Reads the lists from a link. Anyone can write a link, so every part is checked: only our own
// categories, only things that look like a symbol, only banks we know, and never more than a list holds.
// The answer is null if the link is broken.
function readListLink(text) {
  let found;
  try {
    if (text.length > 60000) return null;
    const letters = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
    found = JSON.parse(new TextDecoder().decode(Uint8Array.from(letters, function (letter) { return letter.charCodeAt(0); })));
  } catch (error) {
    return null;
  }
  if (!found || typeof found !== "object") return null;
  const isSymbol = function (stock) {
    return typeof stock === "string" && /^[A-Z]{2,6}:[A-Z0-9.]{1,12}$/.test(stock) && Object.hasOwn(places, stock.split(":")[0]);
  };
  const part = function (letter) { return found[letter] && typeof found[letter] === "object" ? found[letter] : {}; };
  const all = { s: {}, e: {}, g: {}, n: {}, o: {} };
  keepSmallList(part("s")["Small companies"]);
  for (const [letter, type] of [["s", "stock"], ["e", "etf"]]) {
    for (const name of Object.keys(startingListsOf[type])) {
      const list = part(letter)[name];
      if (!Array.isArray(list)) continue;
      all[letter][name] = [...new Set(list.filter(isSymbol))].slice(0, maximum);
      for (const stock of all[letter][name]) {
        const known = part("n")[stock];
        const other = part("o")[stock];
        if (typeof known === "string" && known.trim()) all.n[stock] = known.trim().slice(0, 80);
        if (isSymbol(other)) all.o[stock] = other;
      }
    }
  }
  for (const currency of ["CAD", "USD"]) {
    const list = part("g")[currency];
    if (!Array.isArray(list)) continue;
    all.g[currency] = [...new Set(list.filter(function (bank) {
      return typeof bank === "string" && gicOf(bank)?.currency === currency;
    }))].slice(0, maximum);
  }
  return all;
}

// Makes the lists in this browser the same as the ones in the link. A list that is not in the
// link goes back to its starting list. Gives back false if the browser doesn't allow saving.
function useListsFrom(all) {
  const put = function (place, list) { return list ? keepSaved(place, list) : forgetSaved(place); };
  for (const [letter, type] of [["s", "stock"], ["e", "etf"]]) {
    for (const name of Object.keys(startingListsOf[type])) {
      if (!put(storageName(type, name), all[letter][name])) return false;
    }
  }
  for (const currency of ["CAD", "USD"]) {
    if (!put("gic-list-" + currency, all.g[currency])) return false;
  }
  return keepSaved("names", { ...loadNames(), ...all.n }) &&
    keepSaved("other-versions", { ...readSaved("other-versions"), ...all.o });
}

// "2 Stocks lists, 1 ETFs list and 1 GICs list"
function countLists(all) {
  const parts = [["Stocks", all.s], ["ETFs", all.e], ["GICs", all.g]].map(function ([word, lists]) {
    const count = Object.keys(lists).length;
    return count === 0 ? "" : count + " " + word + (count === 1 ? " list" : " lists");
  }).filter(Boolean);
  return parts.length < 2 ? parts.join("") : parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

// A box in the middle of the window, with a title, lines of text and buttons. It stays until
// you press a button or Escape. "extra" is placed between the text and the buttons.
function showLinkBox(title, lines, buttons, extra) {
  find("link-box")?.remove();
  const cover = make("div");
  cover.id = "link-box";
  const box = make("div");
  box.className = "glass";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "link-box-title");
  const heading = make("h2", title);
  heading.id = "link-box-title";
  const row = make("div");
  row.className = "link-buttons";
  const close = function () { cover.remove(); };
  for (const [text, whenClicked, main] of buttons) {
    const button = make("button", text);
    button.type = "button";
    if (main) button.className = "main";
    button.addEventListener("click", function () { whenClicked(close, button); });
    row.append(button);
  }
  box.append(heading, ...lines.map(function (line) { return make("p", line); }), ...(extra ? [extra] : []), row);
  cover.append(box);
  cover.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close();
  });
  document.body.append(cover);
  row.lastChild.focus();
}

// One reminder for life, when you press Done after changing a list: a list lives in this browser only.
// Not for someone who already made a link. The Edit buttons call this (tracker.js and gics.js).
let listsBefore = ""; // as they were when you pressed Edit
function remindToSave(editorIsOpen) {
  const now = JSON.stringify(listsToSave());
  if (editorIsOpen) {
    listsBefore = now;
    return;
  }
  if (now === listsBefore || readSetting("link-reminder") || countLists(listsToSave()) === "") return;
  saveSetting("link-reminder", "shown");
  if (!readSetting("link-reminder")) return; // this browser remembers nothing, so it would ask every time
  showLinkBox("Keep your list safe", [
    "Your list is saved in this browser only. Some browsers, such as Safari, can erase it when you don't use this website for a week.",
    "A link with your lists brings them back, on this device or another one. We only remind you once. The button is always under Edit.",
  ], [
    ["Not now", function (close) { close(); }],
    ["Save my lists as a link", function () { saveAsLink(); }, true],
  ]);
}

// The button "Save my lists as a link" in each Edit part.
function saveAsLink() {
  saveSetting("link-reminder", "shown"); // you know about it now
  const all = listsToSave();
  if (countLists(all) === "") {
    showLinkBox("Nothing to save yet", ["You haven't changed a list in this browser. Add or remove something first, then save."],
      [["Close", function (close) { close(); }, true]]);
    return;
  }
  const field = make("input");
  field.readOnly = true;
  field.value = makeListLink();
  field.setAttribute("aria-label", "The link with your lists");
  field.addEventListener("focus", function () { field.select(); });
  showLinkBox("Your lists as a link", [
    "This link holds " + countLists(all) + ": every list you changed on Stocks, ETFs and GICs. Keep it in your notes or bookmarks. Opening it brings these lists back, on this device or another one.",
    "Anyone who gets the link can see these lists. Make a new link after you change a list.",
  ], [
    ["Close", function (close) { close(); }],
    ["Copy link", async function (close, button) {
      try {
        await navigator.clipboard.writeText(field.value);
        button.textContent = "Copied";
      } catch (error) {
        field.focus(); // selects it, so you can copy it yourself
        button.textContent = "Select and copy it above";
      }
    }, true],
  ], field);
}
for (const button of document.querySelectorAll(".save-link")) button.addEventListener("click", saveAsLink);

// Opening a link with lists: ask first, because it replaces the lists in this browser.
// If they are the same already, there is nothing to ask.
function offerListsFromLink() {
  if (!listsInLink || pageKind === "details") return;
  const all = readListLink(listsInLink);
  const close = function (done) { done(); };
  if (!all || countLists(all) === "") {
    showLinkBox("This link has no lists", ["It may have been cut off when it was copied. Your lists in this browser are unchanged."], [["Close", close, true]]);
    return;
  }
  const mine = listsToSave();
  const same = ["s", "e", "g"].every(function (letter) { return JSON.stringify(mine[letter]) === JSON.stringify(all[letter]); });
  if (same) return;
  const hasOwn = countLists(mine) !== "";
  showLinkBox("Use the lists from this link?", [
    "The link holds " + countLists(all) + ".",
    hasOwn ? "They would replace the lists you changed in this browser. That can't be undone." : "You haven't changed a list in this browser yet.",
  ], [
    [hasOwn ? "Keep my lists" : "No, thanks", close],
    ["Use the link's lists", function () {
      if (useListsFrom(all)) location.reload(); // the page starts again with the new lists
      else showLinkBox("Not saved", ["Your browser does not allow this website to save your lists."], [["Close", close, true]]);
    }, true],
  ]);
}
offerListsFromLink();


// ---------- 7. THE SMALL MESSAGE ----------
// A small message at the bottom of the window. It goes away by itself.
// other is for a list on the other page. Then there is a link to open it.
// undo is a function that takes back what you just did. Then there is an Undo button,
// and the message stays longer.
let popupTimer;

function showPopup(title, text, other, undo) {
  const box = find("popup");
  box.replaceChildren(make("strong", title), make("span", text));
  if (other) {
    const link = make("a", "Open that list");
    link.href = { stock: "index.html", etf: "etfs.html", gic: "gics.html" }[other.type];
    link.addEventListener("click", function () {
      if (other.type === "gic") return; // the GICs page has no categories
      try {
        sessionStorage.setItem(categoryStorageName(other.type), other.category);
      } catch (error) {
        // The page still opens, with its first list.
      }
    });
    box.append(link);
  }
  if (undo) {
    const button = make("button", "Undo");
    button.type = "button";
    button.addEventListener("click", function () {
      box.classList.remove("showing");
      undo();
    });
    box.append(button);
  }
  box.classList.add("showing");
  clearTimeout(popupTimer);
  popupTimer = setTimeout(function () {
    box.classList.remove("showing");
  }, undo ? 20000 : 8000);
}

// The line that shows in place of the cards when a list is empty
function emptyLine(what) {
  const line = make("p", "This list is empty. Press Edit to add " + what + ", or use the plus in the search box.");
  line.className = "empty";
  return line;
}

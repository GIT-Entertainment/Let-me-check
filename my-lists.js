// Your own lists of stocks and ETFs: reading them, saving them and adding to them.
// The Stocks, ETFs and GICs pages all use this, so the search box can add to a list
// from any of them.


// ---------- 1. WHICH PAGE IS THIS? ----------
// index.html says <body class="stocks">, etfs.html says <body class="etfs">.
const pageKind = document.body.classList.contains("stocks") ? "stock" :
  document.body.classList.contains("etfs") ? "etf" : "gic";
const startingListsOf = { stock: stockLists, etf: etfLists };

// Each page remembers its own category.
function categoryStorageName(type = pageKind) {
  return type === "stock" ? "category" : "etf-category";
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

// Gives back false if the browser doesn't allow saving.
function saveList(place, list) {
  try {
    localStorage.setItem(place, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

const names = loadNames();


// ---------- 3. ADDING TO A LIST ----------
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
  if (result.answer === "added" && item.type === pageKind) {
    finishChange(""); // tracker.js saves the open list and draws the page again
    showNewest();
  } else if (result.answer === "added") {
    const saved = saveList(storageName(item.type, result.category), result.list) && saveList("names", names);
    if (!saved) {
      title = "Not added";
      text = "Your browser does not allow this website to save your list.";
    }
  }
  showPopup(title, text, item.type === pageKind ? null : { type: item.type, category: result.category });
}


// ---------- 4. THE SMALL MESSAGE ----------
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

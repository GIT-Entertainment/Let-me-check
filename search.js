// The search box at the top of every page.
// Lines that start with // are notes for you. The browser skips them.
//
// It looks in two lists that are saved with the website, so the searching happens
// on the visitor's own device and keeps working however many people use it:
// - companies.json: about 4,300 companies. Each line is: name, US exchange and symbol,
//   Toronto symbol, other names (if any).
// - funds.json: about 1,400 ETFs. Each line is: name, exchange and symbol.
// Both have the biggest ones first. Checked December 26, 2026.

let searchLists = null;

async function getList(file) {
  const answer = await fetch(file);
  if (!answer.ok) throw new Error("No list");
  return answer.json();
}

// Gets both lists once, and remembers them while the page is open.
function loadSearchLists() {
  searchLists ??= Promise.all([getList("companies.json"), getList("funds.json")]).then(function ([companies, funds]) {
    return [
      ...companies.map(function ([name, us, toronto, otherNames]) {
        return listItem("stock", name, us, toronto, otherNames);
      }),
      ...funds.map(function ([name, stock]) {
        const [exchange, symbol] = stock.split(":");
        return exchange === "TSX" ? listItem("etf", name, "", symbol) : listItem("etf", name, stock, "");
      }),
    ];
  }).catch(function (error) {
    searchLists = null; // so the next try starts again
    throw error;
  });
  return searchLists;
}

function listItem(type, name, us, toronto, otherNames) {
  return {
    type: type,
    name: name,
    us: us,
    toronto: toronto && "TSX:" + toronto,
    symbols: [us.split(":").pop(), toronto].filter(Boolean).map(plain),
    names: [name, ...(otherNames ? otherNames.split(", ") : [])].map(plain),
  };
}

// "Loblaw's" and "LOBLAWS" both become "loblaws", so small differences don't matter.
function plain(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

// Best matches first: the same symbol or name, then names that start with the words,
// then symbols that start with them, then names that have all the words somewhere.
async function searchEverything(text) {
  const wanted = plain(text);
  if (!wanted) return [];
  const words = wanted.split(" ");
  const groups = [[], [], [], []];
  for (const item of await loadSearchLists()) {
    if (item.symbols.includes(wanted) || item.names.includes(wanted)) groups[0].push(item);
    else if (item.names.some(function (name) { return name.startsWith(wanted); })) groups[1].push(item);
    else if (item.symbols.some(function (symbol) { return symbol.startsWith(wanted); })) groups[2].push(item);
    else if (item.names.some(function (name) {
      return words.every(function (word) { return (" " + name).includes(" " + word); });
    })) groups[3].push(item);
  }
  return groups.flat();
}

// The same stock in lists.js, if it is there, because that one has a description.
function idFromLists(stock, type) {
  const symbol = stock.split(":")[1];
  return Object.keys(shortNotes).find(function (one) {
    return one.split(":")[1] === symbol && places[one.split(":")[0]] === places[stock.split(":")[0]] &&
      Object.hasOwn(fundNames, one) === (type === "etf");
  }) || "";
}

// The line in the search lists for one stock or fund, or undefined.
async function findListed(stock, type) {
  const [exchange, symbol] = stock.split(":");
  if (exchange === "TSXV") return undefined;
  return (await loadSearchLists()).find(function (item) {
    return item.type === type && 
      (exchange === "TSX" ? item.toronto === stock : item.us.split(":")[1] === symbol);
  });
}

// The page for one search result
function resultAddress(item) {
  const all = [item.us, item.toronto].filter(Boolean);
  const known = all.map(function (stock) { return idFromLists(stock, item.type); }).find(Boolean);
  return "info.html?type=" + item.type + "&id=" + encodeURIComponent(known || all[0]);
}


// ---------- THE BOX ITSELF ----------
const findBox = find("find-box");
const findResults = find("find-results");

function closeResults() {
  findResults.hidden = true;
}

async function showResults() {
  const text = findBox.value;
  const message = find("find-message");
  if (!plain(text)) {
    closeResults();
    message.textContent = "";
    return;
  }
  let found;
  try {
    found = (await searchEverything(text)).slice(0, 7);
  } catch (error) {
    message.textContent = "The search could not load. Check your internet connection and try again.";
    return;
  }
  if (findBox.value !== text) return; // more was typed while we waited
  findResults.replaceChildren(...found.map(function (item) {
    const link = make("a");
    link.href = resultAddress(item);
    const symbols = [item.us, item.toronto].filter(Boolean).map(function (stock) {
      return stock.split(":")[1] + " (" + places[stock.split(":")[0]] + ")";
    }).join(", ");
    link.append(make("strong", item.name), make("span", (item.type === "etf" ? "ETF" : "Stock") + " · " + symbols));
    return link;
  }));
  findResults.hidden = found.length === 0;
  message.textContent = found.length > 0 ? "" :
    "Nothing found. Check the spelling, or try the symbol. Some companies are private, so nobody can buy their stock, and very small ones are not in our list.";
}

// Get the lists as soon as someone clicks the box, so the first answer is quick.
findBox.addEventListener("focus", function () {
  loadSearchLists().catch(function () {});
  if (findBox.value) showResults();
});
findBox.addEventListener("input", showResults);

// Enter opens the first result.
find("find-form").addEventListener("submit", async function (event) {
  event.preventDefault();
  await showResults();
  const first = findResults.querySelector("a");
  if (first && !findResults.hidden) first.click();
});

// The arrow keys move through the results, and Escape closes them.
find("find-form").addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeResults();
    findBox.focus();
  }
  if ((event.key !== "ArrowDown" && event.key !== "ArrowUp") || findResults.hidden) return;
  event.preventDefault();
  const stops = [findBox, ...findResults.querySelectorAll("a")];
  const step = event.key === "ArrowDown" ? 1 : -1;
  stops[(stops.indexOf(document.activeElement) + step + stops.length) % stops.length].focus();
});

document.addEventListener("click", function (event) {
  if (!event.composedPath().includes(find("find-form"))) closeResults();
});

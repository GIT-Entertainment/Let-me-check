// Finds companies, ETFs and banks. The search box (search-box.js), the Edit List button
// and the details page all use this file.
// Lines that start with // are notes for you. The browser skips them.
//
// It looks in two lists that are saved with the website, so the searching happens
// on the visitor's own device and keeps working however many people use it:
// - companies.json: about 4,300 companies. Each line is: name, US exchange and symbol,
//   Toronto symbol, other names (if any), and the category that fits it best.
// - funds.json: about 1,400 ETFs. Each line is: name, exchange and symbol.
// The banks come from lists.js.
// Both lists have the biggest ones first. Checked December 26, 2026.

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
      ...companies.map(function ([name, us, toronto, otherNames, category]) {
        return { ...listItem("stock", name, us, toronto, otherNames), category: category };
      }),
      ...funds.map(function ([name, stock]) {
        const [exchange, symbol] = stock.split(":");
        return exchange === "TSX" ? listItem("etf", name, "", symbol) : listItem("etf", name, stock, "");
      }),
      ...Object.keys(banks).map(function (name) {
        // So "RBC", "Royal Bank", "RBC GIC" and just "GIC" all find RBC.
        return listItem("gic", name, "", "", [banks[name], name + " GIC", name + " Bank GIC", banks[name] + " GIC", "GIC", "CD"].join(", "));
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

// True when someone typed the whole name or symbol.
function isExact(item, text) {
  return item.symbols.includes(plain(text)) || item.names.includes(plain(text));
}

// Best matches first: the same symbol or name, then names that start with the words,
// then symbols that start with them, then names that have all the words somewhere.
async function searchEverything(text) {
  const wanted = plain(text);
  if (!wanted) return [];
  const words = wanted.split(" ");
  const groups = [[], [], [], []];
  for (const item of await loadSearchLists()) {
    if (isExact(item, wanted)) groups[0].push(item);
    else if (item.names.some(function (name) { return name.startsWith(wanted); })) groups[1].push(item);
    else if (item.symbols.some(function (symbol) { return symbol.startsWith(wanted); })) groups[2].push(item);
    else if (item.names.some(function (name) {
      return words.every(function (word) { return (" " + name).includes(" " + word); });
    })) groups[3].push(item);
  }
  return groups.flat();
}

// Splits matches into the kind this page is about, and the rest. The rest shows only
// if this page has no match, or if someone typed the whole name or symbol, such as
// VFV on the Stocks page. One or two letters match too many symbols to count.
function splitMatches(found, type, text) {
  const own = found.filter(function (item) { return item.type === type; });
  let others = found.filter(function (item) { return item.type !== type; });
  const exact = function (item) { return isExact(item, text); };
  if (own.length > 0) others = own.some(exact) || plain(text).length < 3 ? [] : others.filter(exact);
  return { own: own, others: others };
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
  if (item.type === "gic") return "info.html?type=gic&id=" + encodeURIComponent(item.name);
  return "info.html?type=" + item.type + "&id=" + encodeURIComponent(resultStock(item));
}

// Some companies trade in both countries. This picks the version from lists.js if
// it is there, or else the American one.
function resultStock(item) {
  const all = [item.us, item.toronto].filter(Boolean);
  const known = all.map(function (stock) { return idFromLists(stock, item.type); }).find(Boolean);
  return known || all[0];
}

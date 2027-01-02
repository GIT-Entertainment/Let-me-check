// Finds companies, ETFs and banks. The search box (search-box.js), the Edit List button
// and the details page all use this file.
// Lines that start with // are notes for you. The browser skips them.
//
// It looks in two lists that are saved with the website, so the searching happens
// on the visitor's own device and keeps working however many people use it:
// - companies.json: about 4,500 companies. Each line is: name, US exchange and symbol,
//   Toronto symbol, other names (if any), and the category that fits it best. A small company of
//   Toronto's TSX Venture market has its whole symbol there, such as "TSXV:PNG".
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

// "RY" in companies.json is "TSX:RY". Small companies have their market in front already: "TSXV:PNG".
function torontoStock(symbol) {
  return symbol && (symbol.includes(":") ? symbol : "TSX:" + symbol);
}

function listItem(type, name, us, toronto, otherNames) {
  return {
    type: type,
    name: name,
    us: us,
    toronto: torontoStock(toronto),
    symbols: [us.split(":").pop(), toronto.split(":").pop()].filter(Boolean).map(plain),
    names: [name, ...(otherNames ? otherNames.split(", ") : [])].map(plain),
  };
}

// "Loblaw's" and "LOBLAWS" both become "loblaws", so small differences don't matter.
function plain(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

// The same words without spaces, so "brk-b" finds BRK.B and "cocacola" finds Coca-Cola.
function joined(text) {
  return plain(text).replaceAll(" ", "");
}

// True when someone typed the whole name or symbol.
function isExact(item, text) {
  return item.symbols.includes(joined(text)) || item.names.includes(plain(text));
}

// Best matches first: the same symbol or name, then names that start with the words,
// then symbols that start with them, then names that have all the words somewhere.
// If nothing fits, it looks for names that are spelled almost the same.
async function searchEverything(text) {
  const wanted = plain(text);
  if (!wanted) return [];
  const words = wanted.split(" ");
  const together = joined(text);
  const groups = [[], [], [], []];
  const everything = await loadSearchLists();
  for (const item of everything) {
    if (isExact(item, wanted)) groups[0].push(item);
    else if (item.names.some(function (name) { return name.startsWith(wanted); })) groups[1].push(item);
    else if (item.symbols.some(function (symbol) { return symbol.startsWith(wanted); })) groups[2].push(item);
    else if (item.names.some(function (name) {
      return words.every(function (word) { return (" " + name).includes(" " + word); });
    }) || (together.length > 3 && item.names.some(function (name) {
      return name.replaceAll(" ", "").startsWith(together);
    }))) groups[3].push(item);
  }
  const found = groups.flat();
  return found.length > 0 ? found : closestNames(everything, words);
}

// How many letters are wrong, missing, extra or swapped between two words.
// It stops counting at 3, because then it is another word.
function lettersWrong(typed, word) {
  if (Math.abs(typed.length - word.length) > 2) return 3;
  let before = [];
  let last = Array.from({ length: word.length + 1 }, function (_, place) { return place; });
  for (let i = 1; i <= typed.length; i++) {
    const row = [i];
    for (let j = 1; j <= word.length; j++) {
      const same = typed[i - 1] === word[j - 1];
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (same ? 0 : 1));
      // Two letters in the wrong order, such as "telsa", count as one mistake.
      if (i > 1 && j > 1 && typed[i - 1] === word[j - 2] && typed[i - 2] === word[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = last;
    last = row;
  }
  return Math.min(3, last[word.length]);
}

// Names spelled almost like the words someone typed, such as "nvidea" for Nvidia.
// One mistake is fine, or two in a word of 8 letters or more. The first letter must be right.
function closestNames(everything, words) {
  const near = [];
  if (words.every(function (word) { return word.length < 4; })) return near;
  for (const item of everything) {
    let best = Infinity;
    for (const name of item.names) {
      const parts = name.split(" ");
      let wrong = 0;
      for (const typed of words) {
        const allowed = typed.length < 4 ? 0 : typed.length < 8 ? 1 : 2;
        const least = Math.min(...parts.map(function (part) { return part[0] === typed[0] ? lettersWrong(typed, part) : 3; }));
        wrong += least <= allowed ? least : Infinity;
      }
      // A name that starts with the word goes before one that has it further on.
      if (parts[0][0] !== words[0][0]) wrong += 0.5;
      best = Math.min(best, wrong);
    }
    if (best < Infinity) near.push({ item: item, wrong: best });
  }
  const found = near.sort(function (a, b) { return a.wrong - b.wrong; }).map(function (one) { return one.item; });
  found.guessed = true; // so the page can say that these are guesses
  return found;
}

// Splits matches into the kind this page is about, and the rest. The rest shows only
// if this page has no match, or if someone typed the whole name or symbol, such as
// VFV on the Stocks page. One or two letters match too many symbols to count.
function splitMatches(found, type, text) {
  const own = found.filter(function (item) { return item.type === type; });
  let others = found.filter(function (item) { return item.type !== type; });
  const exact = function (item) { return isExact(item, text); };
  // A guess at a misspelled name: the best one shows, whichever section it is in.
  if (own.length > 0 && found.guessed && found[0].type !== type) return { own: own, others: others };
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
  return (await loadSearchLists()).find(function (item) {
    return item.type === type && 
      (exchange.startsWith("TSX") ? item.toronto === stock : item.us.split(":")[1] === symbol);
  });
}

// The page for one search result
function resultAddress(item) {
  return detailsAddress(item.type, item.type === "gic" ? item.name : resultStock(item));
}

// Some companies trade in both countries. This picks the version from lists.js if
// it is there, or else the American one.
function resultStock(item) {
  const all = [item.us, item.toronto].filter(Boolean);
  const known = all.map(function (stock) { return idFromLists(stock, item.type); }).find(Boolean);
  return known || all[0];
}

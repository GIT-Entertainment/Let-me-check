// The search box at the top of the Stocks, ETFs and GICs pages.
// It uses the lists and the searching in search.js.
// The details page (info.html) has no search box, so it doesn't load this file.

// Each page finds its own kind of thing first.
const pageType = document.body.classList.contains("stocks") ? "stock" :
  document.body.classList.contains("etfs") ? "etf" : "gic";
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
  let own;
  let others;
  try {
    const found = await searchEverything(text);
    own = found.filter(function (item) { return item.type === pageType; });
    others = found.filter(function (item) { return item.type !== pageType; });
  } catch (error) {
    message.textContent = "The search could not load. Check your internet connection and try again.";
    return;
  }
  if (findBox.value !== text) return; // more was typed while we waited

  // Something in another section shows only if this page has no match for it,
  // or if someone typed its whole name or symbol, such as VFV on the Stocks page.
  // One or two letters match too many symbols, so those don't count.
  const exactHere = own.some(function (item) { return isExact(item, text); });
  if (own.length > 0) {
    others = exactHere || plain(text).length < 3 ? [] : others.filter(function (item) { return isExact(item, text); });
  }
  others = others.slice(0, 4);
  if (pageType !== "gic") own = own.slice(0, 7); // there are only a few banks, so show them all

  const rows = own.map(makeResult);
  if (others.length > 0) {
    const note = make("p", (own.length === 0 ? nothingHere(text.trim()) + " " : "") + "Found in another section:");
    rows.push(note, ...others.map(makeResult));
  }
  findResults.replaceChildren(...rows);
  findResults.scrollTop = 0;
  findResults.hidden = rows.length === 0;
  message.textContent = rows.length > 0 ? "" : nothingHere(text.trim()) + " " + {
    stock: "Check the spelling, or try the symbol. Some companies are private, so nobody can buy their stock, and very small ones are not in our list.",
    etf: "Check the spelling, or try the symbol. Very small funds are not in our list.",
    gic: "We only cover " + Object.keys(banks).length + " banks so far. You can still add a GIC from any bank yourself, further down this page.",
  }[pageType];
}

function nothingHere(text) {
  return "No " + { stock: "company", etf: "ETF", gic: "bank" }[pageType] + " found for \u201c" + text + "\u201d.";
}

// One line in the list of matches. Clicking it opens the page about it.
function makeResult(item) {
  const link = make("a");
  link.href = resultAddress(item);
  let about = "GIC · " + banks[item.name];
  if (item.type !== "gic") {
    const symbols = [item.us, item.toronto].filter(Boolean).map(function (stock) {
      return stock.split(":")[1] + " (" + places[stock.split(":")[0]] + ")";
    });
    about = (item.type === "etf" ? "ETF" : "Stock") + " · " + symbols.join(", ");
  }
  link.append(make("strong", item.name), make("span", about));
  return link;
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

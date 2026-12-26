// The search box at the top of the Stocks, ETFs and GICs pages.
// It uses the lists and the searching in search.js.
// The details page (info.html) has no search box, so it doesn't load this file.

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

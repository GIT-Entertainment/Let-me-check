// The search box at the top of the Stocks, ETFs and GICs pages.
// It uses the lists and the searching in search.js.
// The details page (info.html) has no search box, so it doesn't load this file.

// Each page finds its own kind of thing first. pageKind is in my-lists.js.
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
    ({ own, others } = splitMatches(await searchEverything(text), pageKind, text));
  } catch (error) {
    message.textContent = "The search could not load. Check your internet connection and try again.";
    return;
  }
  if (findBox.value !== text) return; // more was typed while we waited

  others = others.slice(0, 4);
  if (pageKind !== "gic") own = own.slice(0, 7); // there are only a few banks, so show them all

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
  }[pageKind];
}

function nothingHere(text) {
  return "No " + { stock: "company", etf: "ETF", gic: "bank" }[pageKind] + " found for \u201c" + text + "\u201d.";
}

// One line in the list of matches. Clicking it opens the page about it, and the
// plus at the end adds it to your list.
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
  const row = make("div");
  row.className = "result";
  row.append(link, makePlus(item));
  return row;
}

// The plus button. It turns into a check mark once the item is in your list.
function makePlus(item) {
  const button = make("button");
  button.type = "button";
  button.className = "plus";
  function show() {
    const isIn = item.type !== "gic" && versionInList(item) !== "";
    button.classList.toggle("done", isIn);
    button.textContent = isIn ? "\u2713" : "+";
    button.title = isIn ? "In your list" : "Add to my list";
    button.setAttribute("aria-label", item.name + (isIn ? " is in your list" : ": add to my list"));
  }
  button.addEventListener("click", function () {
    if (item.type === "gic") {
      addBank(item.name);
      return;
    }
    addItem(item, versionInList(item) || resultStock(item));
    show();
  });
  show();
  return button;
}

// A GIC needs an amount, so the plus opens the form on the GICs page with the
// bank already filled in.
function addBank(name) {
  if (pageKind !== "gic") {
    location.href = "gics.html?add=" + encodeURIComponent(name);
    return;
  }
  closeResults();
  findBox.value = "";
  fillForm(name); // in gics.js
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

// Up and down move through the results, right goes to the plus, left goes back,
// and Escape closes them.
find("find-form").addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeResults();
    findBox.focus();
  }
  const row = document.activeElement.closest(".result");
  if (row && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
    event.preventDefault();
    row.querySelector(event.key === "ArrowRight" ? ".plus" : "a").focus();
  }
  if ((event.key !== "ArrowDown" && event.key !== "ArrowUp") || findResults.hidden) return;
  event.preventDefault();
  const stops = [findBox, ...findResults.querySelectorAll("a")];
  const step = event.key === "ArrowDown" ? 1 : -1;
  stops[(stops.indexOf(row ? row.querySelector("a") : findBox) + step + stops.length) % stops.length].focus();
});

document.addEventListener("click", function (event) {
  if (!event.composedPath().includes(find("find-form"))) closeResults();
});

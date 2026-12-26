// This file runs the GICs page.
// Lines that start with // are notes for you. The browser skips them.


// ---------- 1. BANK OF CANADA RATES ----------
// The Bank of Canada publishes these every week, free, for anyone to use.
// The long codes are its names for the 1, 3 and 5 year GIC rates.
const rateCodes = { 1: "V80691339", 3: "V80691340", 5: "V80691341" };

async function showRates() {
  try {
    const codes = Object.values(rateCodes).join(",");
    const answer = await fetch("https://www.bankofcanada.ca/valet/observations/" + codes + "/json?recent=1");
    if (!answer.ok) throw new Error("The Bank of Canada did not answer.");
    const latest = (await answer.json()).observations[0];
    for (const years in rateCodes) {
      find("rate-" + years).textContent = latest[rateCodes[years]].v + "%";
    }
    find("rates-note").textContent =
      "Posted rates from the Bank of Canada for " + latest.d + ". Smaller or online banks may offer different rates.";
  } catch (error) {
    for (const years in rateCodes) find("rate-" + years).textContent = "–";
    find("rates-note").textContent = "The rates could not load. Check your internet connection, then refresh.";
  }
}


// ---------- 2. REMEMBERING YOUR GICS ----------
let gics = loadGics();

function finishChange(text) {
  try {
    localStorage.setItem("my-gics", JSON.stringify(gics));
  } catch (error) {
    text += " Your browser could not save this change.";
  }
  showGics();
  find("message").textContent = text;
}


// ---------- 3. DRAWING THE TABLE ----------
async function showGics() {
  if (chosen.money !== "") await loadRate();
  find("conversion-note").textContent = conversionNote();
  const rows = gics.map(function (gic, place) {
    // Leave out GICs in the currency you filtered away.
    if (chosen.gicCurrency !== "" && gicCurrency(gic) !== chosen.gicCurrency) return null;
    const end = endDate(gic);
    const row = document.createElement("tr");

    // The bank's name is a link to the page for this GIC.
    const link = make("a", gic.bank);
    link.href = "info.html?type=gic&id=" + place;
    const firstCell = make("td");
    firstCell.append(link);
    row.append(firstCell);

    // Clicking anywhere else on the row opens it too, except the Remove button.
    row.className = "clickable";
    row.addEventListener("click", function (event) {
      if (!event.target.closest("a, button")) link.click();
    });

    const currency = gicCurrency(gic);
    const texts = [
      gicBuyIn(gic),
      showMoney(gic.amount, currency),
      gic.rate + "%",
      niceDate(end),
      daysLeft(end) || "Finished",
      showMoney(worthAfter(gic, gic.years), currency),
    ];
    for (const text of texts) {
      const cell = document.createElement("td");
      cell.textContent = text;
      row.append(cell);
    }

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Remove";
    button.setAttribute("aria-label", "Remove " + gic.bank + " GIC");
    button.addEventListener("click", function () {
      gics = gics.filter(function (other) {
        return other !== gic;
      });
      finishChange("Removed the " + gic.bank + " GIC.");
    });
    const lastCell = document.createElement("td");
    lastCell.append(button);
    row.append(lastCell);
    return row;
  });

  const shown = rows.filter(Boolean);
  if (shown.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 8;
    cell.textContent = gics.length === 0 ? "None yet. Add your first one below." : "None in " + chosen.gicCurrency + ". Choose All at the top to see the others.";
    row.append(cell);
    shown.push(row);
  }
  find("gic-rows").replaceChildren(...shown);
  scrollIfLong(document.querySelector(".table-scroll"), shown.length, "My GICs");
}


// ---------- 4. ADDING A GIC ----------
find("gic-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  const bank = find("bank").value.trim();
  if (!bank) {
    find("message").textContent = "Type the name of the bank.";
    return;
  }
  if (gics.length >= maximum) {
    find("message").textContent = "Your list is full (" + maximum + "). Remove one first, then add this one.";
    return;
  }
  gics.push({
    bank: bank,
    amount: Number(find("amount").value),
    currency: find("currency").value,
    rate: Number(find("rate").value),
    start: find("start").value,
    years: Number(find("years").value),
  });
  event.target.reset();
  finishChange("Added the " + bank + " GIC.");
});


// Fills in what we know about a bank's GIC, so only a few boxes are left to type.
// The cards and the plus button in the search box use it.
function fillForm(bank) {
  const known = starterGics.find(function (gic) {
    return gic.bank === bank && isFresh(gic);
  });
  find("gic-form").reset();
  find("bank").value = bank;
  find("start").value = new Date().toLocaleDateString("en-CA"); // today, as 2026-12-31
  if (known) {
    find("currency").value = known.currency;
    find("rate").value = known.rate;
    find("years").value = known.years;
  }
  find("message").textContent = "Type an amount " + (known ? "" : "and the rate ") + "for " + bank + ", then press Add GIC.";
  find("gic-form").scrollIntoView({ block: "center" });
  find("amount").focus({ preventScroll: true });
}


// ---------- 5. POPULAR GICS TO START WITH ----------
// Draws the cards from the list in lists.js.
async function showStarters() {
  if (chosen.money !== "") await loadRate();
  for (const currency of ["CAD", "USD"]) {
    const group = find("starters-" + currency.toLowerCase());
    group.hidden = chosen.gicCurrency !== "" && chosen.gicCurrency !== currency;
    const cards = starterGics.filter(function (gic) {
      return gic.currency === currency;
    }).map(makeStarterCard);
    group.querySelector(".cards").replaceChildren(...cards);
  }
}

// A card like the ones on the Stocks and ETFs pages. Click it to open the bank's page.
function makeStarterCard(gic) {
  const card = make("div");
  card.className = "card";

  const link = make("a", gic.bank);
  link.href = "info.html?type=gic&id=" + encodeURIComponent(gic.bank);

  const label = make("span", "Buy in " + gic.currency);
  label.className = "label";

  // The small link at the bottom of the card goes to the bank's own website.
  const source = make("a", "See today's rate at " + gic.bank);
  source.className = "source";
  source.href = gic.page;
  source.target = "_blank";
  source.rel = "noopener";

  const price = make("div");
  price.className = "price";
  card.append(link, make("p", gic.note), label, price);
  if (!isFresh(gic)) {
    price.append(make("p", "We could not confirm today's rate. Please see it on the bank's own page."), source);
    return card;
  }

  const rate = make("strong", gic.rate.toFixed(2) + "%");
  const pays = make("p", showMoney(1000, gic.currency) + " becomes " + showMoney(worthAfter({ ...gic, amount: 1000 }, gic.years), gic.currency) + " after 1 year.");
  const checked = make("p", "Checked " + niceDate(new Date(gic.checked + "T12:00")) + ".");

  // Fills in the form further down, so you can try your own amount.
  const button = make("button", "Try my own amount");
  button.type = "button";
  button.setAttribute("aria-label", "Try my own amount with " + gic.bank);
  button.addEventListener("click", function () {
    fillForm(gic.bank);
  });

  price.append(rate, pays, checked, button, source);
  return card;
}

function showAllGics() {
  showStarters();
  showGics();
}


// ---------- 6. START ----------
// Banks that match what is typed in the Bank box. An empty box shows them all.
// Any other name is fine too, for a bank that isn't in lists.js.
suggest(find("bank"), function (text) {
  const wanted = plain(text);
  return Object.keys(banks).filter(function (name) {
    return (" " + plain(name + " " + banks[name])).includes(" " + wanted) && plain(name) !== wanted;
  }).map(function (name) {
    return {
      name: name,
      note: banks[name] === name ? "" : banks[name],
      pick: function () {
        find("bank").value = name;
      },
    };
  });
});
addChoice("GICs in", "gicCurrency", gicChoices, showAllGics);
addChoice("Show all amounts in", "money", moneyChoices, showAllGics);
showRates();
showAllGics();

// The plus button on the Stocks and ETFs pages opens gics.html?add=RBC.
const bankToAdd = new URLSearchParams(location.search).get("add");
if (Object.hasOwn(banks, bankToAdd)) {
  history.replaceState(null, "", "gics.html"); // so a refresh doesn't fill it in again
  fillForm(bankToAdd);
}

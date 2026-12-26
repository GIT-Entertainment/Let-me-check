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
}


// ---------- 4. ADDING A GIC ----------
find("gic-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  const bank = find("bank").value.trim();
  if (!bank) {
    find("message").textContent = "Type the name of the bank.";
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


// ---------- 5. START ----------
for (const name in banks) {
  const option = make("option");
  option.value = name;
  find("bank-names").append(option);
}
addChoice("GICs in", "gicCurrency", gicChoices, showGics);
addChoice("Show all amounts in", "money", moneyChoices, showGics);
showRates();
showGics();

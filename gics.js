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
      "Posted rates from the Bank of Canada for " + niceDate(new Date(latest.d + "T12:00")) + ". Smaller or online banks may offer different rates.";
  } catch (error) {
    for (const years in rateCodes) find("rate-" + years).textContent = "–";
    find("rates-note").textContent = "The rates could not load. Check your internet connection, then refresh.";
  }
}


// ---------- 2. REMEMBERING YOUR GICS ----------
let gics = loadGics();

function finishChange(text) {
  if (!keepSaved("my-gics", gics)) text += " Your browser could not save this change.";
  showGics();
  find("message").textContent = text;
}


// ---------- 3. DRAWING THE TABLE ----------
// The bank's logo on a white tile. A bank we have no logo for gets its first letter,
// so all names in the table start at the same place.
function bankLogo(bank) {
  const tile = make("span");
  tile.className = "bank-logo";
  tile.setAttribute("aria-hidden", "true"); // the name is right beside it
  const showLetter = function () {
    tile.classList.add("letter");
    tile.textContent = bank[0].toUpperCase();
  };
  const key = "bank " + shortBankName(bank);
  if (!Object.hasOwn(logos, key)) {
    showLetter();
    return tile;
  }
  const picture = make("img");
  picture.alt = "";
  picture.addEventListener("error", showLetter);
  picture.src = logoFile(key);
  tile.append(picture);
  return tile;
}

// GICs of the same bank are together, where the first of them is in your list. In such a group
// the biggest amount is on top. Amounts in CAD and USD can't be compared, so each currency
// is together too. "place" is the GIC's place in the saved list, which its page needs.
function gicsByBank() {
  const groups = {};
  gics.forEach(function (gic, place) {
    const bank = shortBankName(gic.bank) || gic.bank.toLowerCase();
    const currencies = groups["bank " + bank] ||= {};
    (currencies[gicCurrency(gic)] ||= []).push({ gic: gic, place: place });
  });
  return Object.values(groups).flatMap(Object.values).flatMap(function (some) {
    return some.sort(function (a, b) { return b.gic.amount - a.gic.amount; });
  });
}

// The rate, and where it comes from: a green tag for the bank's rate that we filled in, with the
// day it is from (it never changes, because a GIC keeps its rate), and a grey one for a rate that you typed.
function rateCell(gic) {
  const cell = make("td");
  const number = make("span", gic.rate.toFixed(2) + "%");
  number.className = "rate-number";
  cell.append(number);
  const tag = make("span", { bank: "Bank's rate", typed: "Typed by you" }[gic.rateFrom] || "Source not saved");
  tag.className = "rate-tag";
  tag.classList.toggle("from-bank", gic.rateFrom === "bank");
  cell.append(tag);
  if (gic.rateFrom === "bank") cell.append(make("small", "Rate from " + niceDate(new Date(gic.rateChecked + "T12:00"))));
  return cell;
}

// What you have at the end. The small line is the interest in it, and says when the bank pays it out to you every year.
// Its currency is on the line above.
function worthCell(gic, currency) {
  const worth = worthAtEnd(gic);
  const cell = make("td", showMoney(worth, currency));
  cell.append(make("small", "Earned " + showMoney(worth - gic.amount, currency).split(" ")[0] + (gic.interest === "paid" ? ", paid out" : "")));
  return cell;
}

// The day the GIC starts. The small line says when you added it to this table. We began saving that
// day on December 28, 2026, so older rows don't have the line.
function startCell(gic) {
  const cell = make("td", niceDate(new Date(gic.start + "T12:00")));
  if (gic.added) cell.append(make("small", "Added " + niceDate(new Date(gic.added + "T12:00"))));
  return cell;
}

async function showGics() {
  if (chosen.money !== "") await loadRate();
  find("conversion-note").textContent = conversionNote();
  const rows = gicsByBank().map(function ({ gic, place }) {
    // Leave out GICs in the currency you filtered away.
    if (chosen.gicCurrency !== "" && gicCurrency(gic) !== chosen.gicCurrency) return null;
    const end = endDate(gic);
    const row = document.createElement("tr");

    // The bank's name is a link to the page for this GIC.
    const link = make("a", gic.bank);
    link.href = "info.html?type=gic&id=" + place;
    link.className = "bank-name";
    link.prepend(bankLogo(gic.bank));
    const firstCell = make("td");
    firstCell.append(link);
    row.append(firstCell);

    // Clicking anywhere else on the row opens it too, except the two circles.
    row.className = "clickable";
    row.addEventListener("click", function (event) {
      if (!event.target.closest("a, button")) link.click();
    });

    const currency = gicCurrency(gic);
    const texts = [
      gicBuyIn(gic),
      showMoney(gic.amount, currency),
      rateCell(gic),
      startCell(gic),
      niceDate(end),
      daysLeft(end) || "Finished",
      worthCell(gic, currency),
    ];
    for (const text of texts) {
      row.append(text instanceof Node ? text : make("td", text));
    }

    // The circle in front of the logo removes the row.
    const button = make("button");
    button.type = "button";
    button.className = "row-circle remove-circle";
    button.setAttribute("aria-label", "Remove " + gic.bank + " GIC");
    button.addEventListener("click", function () {
      if (gic === editing) find("gic-form").reset(); // which stops the editing
      gics = gics.filter(function (other) {
        return other !== gic;
      });
      finishChange("Removed the " + gic.bank + " GIC.");
    });
    const removeCell = make("td");
    removeCell.append(button);

    // The circle with a pencil puts the row's details in the form, to change them.
    const editButton = make("button");
    editButton.type = "button";
    editButton.className = "row-circle edit-circle";
    editButton.setAttribute("aria-label", "Edit " + gic.bank + " GIC");
    editButton.addEventListener("click", function () { startEditing(gic); });
    removeCell.append(editButton);
    row.classList.toggle("being-edited", gic === editing);
    row.prepend(removeCell);
    return row;
  });

  const shown = rows.filter(Boolean);
  if (shown.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 9;
    cell.textContent = gics.length === 0 ? "None yet. Add your first one below." : "None in " + chosen.gicCurrency + ". Choose All at the top to see the others.";
    row.append(cell);
    shown.push(row);
  }
  find("gic-rows").replaceChildren(...shown);
  scrollIfLong(document.querySelector(".table-scroll"), shown.length, "My GICs");
}


// "Days left" must be right too when the page stayed open past midnight.
let shownOn = new Date().toDateString();
document.addEventListener("visibilitychange", function () {
  if (document.hidden || shownOn === new Date().toDateString()) return;
  shownOn = new Date().toDateString();
  showGics();
});


// ---------- 4. ADDING A GIC ----------
// The arrows of the amount go up and down by $1,000, and you can type any amount.
// The browser counts its steps from "min". So min follows what you typed: with 2,500.50
// it is 500.50, and the arrows go to 3,500.50 or 1,500.50, but never below zero.
function checkAmount() {
  const box = find("amount");
  const dot = box.value.indexOf(".");
  if (dot >= 0 && box.value.length > dot + 3) box.value = box.value.slice(0, dot + 3); // only cents
  const amount = Number(box.value);
  box.min = amount > 0 ? (amount % 1000).toFixed(2) : 0;
  box.setCustomValidity(box.value !== "" && amount < 1 ? "Type an amount of $1 or more." : "");
}
find("amount").addEventListener("input", checkAmount);

// The longest GIC you can type is 10 years, also when you count in months or days.
function checkLength() {
  find("length").max = { days: 3650, months: 120, years: 10 }[find("unit").value];
}
find("unit").addEventListener("change", checkLength);
find("gic-form").addEventListener("reset", function () {
  setTimeout(function () { // after the browser has emptied the boxes
    checkAmount();
    checkLength();
  });
  if (editing) showEditing(null);
});

find("gic-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  const bank = find("bank").value.trim();
  if (!bank) {
    find("message").textContent = "Type the name of the bank.";
    return;
  }
  if (!editing && gics.length >= maximum) {
    find("message").textContent = "Your list is full (" + maximum + "). Remove one first, then add this one.";
    return;
  }
  // The rate is the bank's only if we filled it in and nothing it belongs to was changed.
  // It is the rate for a GIC that starts now, not for one from last year.
  const ours = filledIn && filledIn.bank === bank && filledIn.currency === find("currency").value &&
    filledIn.years === Number(find("length").value) && find("unit").value === "years" && filledIn.rate === Number(find("rate").value) &&
    startFitsRate(find("start").value, filledIn.checked);
  const typed = {
    bank: bank,
    amount: Number(find("amount").value),
    currency: find("currency").value,
    rate: Number(find("rate").value),
    start: find("start").value,
    length: Number(find("length").value),
    unit: find("unit").value,
    interest: find("interest").value,
  };

  if (editing) {
    // The row keeps its place and the day it was added. Its rate stays the bank's only if you
    // changed nothing that the rate belongs to.
    const same = typed.bank === editing.bank && typed.currency === gicCurrency(editing) &&
      lengthText(typed) === lengthText(editing) && typed.rate === editing.rate &&
      (editing.rateFrom !== "bank" || typed.start === editing.start || startFitsRate(typed.start, editing.rateChecked));
    if (!same) {
      typed.rateFrom = "typed";
      delete editing.rateChecked;
    }
    delete editing.years; // from before you could choose days or months
    Object.assign(editing, typed);
    event.target.reset(); // this stops the editing too
    finishChange("Saved your changes to the " + bank + " GIC.");
    return;
  }

  gics.push({
    ...typed,
    added: new Date().toLocaleDateString("en-CA"), // today, as 2026-12-31
    rateFrom: ours ? "bank" : "typed",
    ...(ours ? { rateChecked: filledIn.checked } : {}), // stays with this rate, also when the bank's rate changes later
  });
  filledIn = null;
  event.target.reset();
  finishChange("Added the " + bank + " GIC.");
});


// True when a GIC starts on the day we checked the rate, or in the 5 days after it.
function startFitsRate(start, checked) {
  const days = (Date.parse(start) - Date.parse(checked)) / (1000 * 60 * 60 * 24);
  return days >= 0 && days <= 5;
}

let editing = null; // the GIC of the table that is in the form to be changed

// Marks the row that you edit, and gives the form the buttons for it. With null it stops.
function showEditing(gic) {
  editing = gic;
  find("gic-form").querySelector("[type=submit]").textContent = gic ? "Save" : "Add GIC";
  find("stop-editing").hidden = !gic;
  find("message").textContent = gic ? "Change what you like for " + gic.bank + ", then press Save." : "";
  showGics();
}

function startEditing(gic) {
  find("gic-form").reset();
  filledIn = null;
  for (const name of ["bank", "amount", "rate", "start"]) find(name).value = gic[name];
  find("length").value = gicLength(gic).length;
  find("unit").value = gicLength(gic).unit;
  find("interest").value = gic.interest || "stays";
  checkLength();
  find("currency").value = gicCurrency(gic);
  showEditing(gic);
  find("gic-form").scrollIntoView({ block: "center" });
  find("amount").focus({ preventScroll: true });
}

let filledIn = null; // the bank's GIC whose rate we put in the form

// Fills in what we know about a bank's GIC, so only a few boxes are left to type.
// The button on each card uses it.
function fillForm(gic) {
  find("gic-form").reset();
  find("bank").value = gic.bank;
  find("currency").value = gic.currency;
  find("length").value = gic.years;
  find("start").value = new Date().toLocaleDateString("en-CA"); // today, as 2026-12-31
  filledIn = isFresh(gic) ? gic : null;
  if (filledIn) find("rate").value = gic.rate;
  find("message").textContent = "Type an amount " + (isFresh(gic) ? "" : "and the rate ") + "for " + gic.bank + ", then press Add GIC.";
  find("gic-form").scrollIntoView({ block: "center" });
  find("amount").focus({ preventScroll: true });
}


// ---------- 5. THE TWO LISTS OF GICS ----------
// The row of buttons above the lists: 1, 2, 3 or 5 years. It works like the categories on Stocks and
// ETFs: it is remembered until you close the window, so coming back from a bank's page brings you to
// the same place.
function startTerms() {
  try {
    const last = Number(sessionStorage.getItem("gic-term"));
    if (gicTerms.includes(last)) gicTerm = last;
  } catch (error) {
    // Then it starts with 1 year.
  }
  find("category-buttons").append(...gicTerms.map(function (years) {
    const button = make("button", termText(years));
    button.type = "button";
    button.addEventListener("click", function () {
      gicTerm = years;
      try {
        sessionStorage.setItem("gic-term", years);
      } catch (error) {
        // The length still changes. It just won't be remembered.
      }
      showTerm();
      showStarters();
    });
    return button;
  }));
  showTerm();
}

// Marks the button of the length that is open, and puts it in the words above the cards.
function showTerm() {
  [...find("category-buttons").children].forEach(function (button, place) {
    button.setAttribute("aria-pressed", gicTerms[place] === gicTerm);
  });
  for (const place of document.querySelectorAll(".term")) place.textContent = termText(gicTerm);
}

// Reading and saving these lists is in my-lists.js, because the search box needs it too.
// Draws the cards and the Edit panels, highest rate first.
// newest is a bank that was just added, so its card can be brought into view.
async function showStarters(newest = "") {
  if (chosen.money !== "") await loadRate();
  for (const currency of ["CAD", "USD"]) {
    const group = find("starters-" + currency.toLowerCase());
    group.hidden = chosen.gicCurrency !== "" && chosen.gicCurrency !== currency;
    const list = highestFirst(loadGicList(currency).map(function (bank) { return gicOf(bank); }));
    const box = group.querySelector(".cards");
    box.replaceChildren(...(list.length > 0 ? list.map(makeStarterCard) : [emptyLine("a GIC")]));
    scrollIfLong(box, list.length, gicListNames[currency]);
    fitLongList(box);
    const place = list.findIndex(function (gic) { return gic.bank === newest; });
    if (place >= 0) box.scrollTop = box.children[place].offsetTop - box.children[0].offsetTop;
    showGicEditor(group, currency, list);
  }
}

// A list with more than 6 cards scrolls. It must look just like the short list beside it, so
// it shows two whole rows, and its scroll bar is outside the cards and takes no room from them.
function fitLongList(box) {
  const more = box.parentElement.querySelector(".more-below");
  const cards = [...box.children];
  const long = box.classList.contains("scrolls");
  const inRow = cards.filter(function (card) { return card.offsetTop === cards[0].offsetTop; }).length;
  const last = cards[inRow * 2 - 1];
  box.style.maxHeight = long && inRow > 1 && last ? last.offsetTop + last.offsetHeight - cards[0].offsetTop + "px" : "";
  box.style.marginRight = long ? box.clientWidth - box.offsetWidth + "px" : ""; // 0 or less: the width of the bar

  // The button under the list says how many cards are still below.
  const bottom = box.getBoundingClientRect().bottom;
  const below = cards.filter(function (card) { return card.getBoundingClientRect().bottom > bottom + 4; }).length;
  more.hidden = !long;
  more.textContent = below > 0 ? below + " more below" : "Back to the top";
  more.classList.toggle("at-end", below === 0);
}

for (const box of document.querySelectorAll(".gic-lists .cards")) {
  const more = make("button");
  more.type = "button";
  more.className = "more-below";
  more.hidden = true;
  more.addEventListener("click", function () {
    const down = !more.classList.contains("at-end");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: down ? box.scrollTop + box.clientHeight + 16 : 0, behavior: calm ? "auto" : "smooth" });
  });
  box.after(more);
  const fit = function () { fitLongList(box); };
  box.addEventListener("scroll", fit, { passive: true });
  new ResizeObserver(fit).observe(box.parentElement); // another window size, or a turned phone
}

// The part that opens with the Edit button: each bank with a Remove button.
function showGicEditor(group, currency, list) {
  const all = bankGics.filter(function (gic) { return gic.currency === currency && (!gic.unread || list.some(function (one) { return one.bank === gic.bank; })); });
  group.querySelector(".count").textContent = list.length + " of " + all.length + " GICs on your list.";
  group.querySelector(".remove-all").disabled = list.length === 0;
  const rows = list.map(function (gic) {
    const row = make("li", gic.bank + " · " + rateText(gic));
    const button = make("button", "Remove");
    button.type = "button";
    button.setAttribute("aria-label", "Remove " + gic.bank);
    button.addEventListener("click", function () {
      saveGicList(group, currency, loadGicList(currency).filter(function (bank) { return bank !== gic.bank; }), "Removed " + gic.bank + ".");
    });
    row.append(button);
    return row;
  });
  group.querySelector(".edit-list").replaceChildren(...rows);
  scrollIfLong(group.querySelector(".edit-list"), rows.length, "Items you can remove");
}

function saveGicList(group, currency, list, text) {
  const saved = keepSaved("gic-list-" + currency, list);
  group.querySelector(".edit-message").textContent = saved ? text : "Your browser could not save this change.";
  showStarters();
}

// Makes the button, the search box and the reset button of one list work.
function startGicEditor(currency) {
  const group = find("starters-" + currency.toLowerCase());
  const button = group.querySelector(".edit-button");
  const editor = group.querySelector(".editor");
  const box = group.querySelector(".search-bank");
  const message = group.querySelector(".edit-message");
  button.setAttribute("aria-label", "Edit: " + gicListNames[currency]);

  button.addEventListener("click", function () {
    editor.hidden = !editor.hidden;
    button.setAttribute("aria-expanded", !editor.hidden);
    button.textContent = editor.hidden ? "Edit" : "Done";
    button.setAttribute("aria-label", button.textContent + ": " + gicListNames[currency]);
    remindToSave(!editor.hidden); // see my-lists.js
  });

  suggest(box, function (text) {
    const found = matchingGics(text, currency);
    message.textContent = "";
    const rows = found.map(function (gic) {
      return {
        name: gic.bank,
        note: gic.note,
        rate: rateText(gic),
        plus: makePlus({ type: "gic", name: gic.bank }, ""),
        pick: function () {
          box.value = "";
          addGic(gic.bank);
        },
      };
    });
    if (found.length === 0) rows.note = "No bank found for \u201c" + text.trim() + "\u201d in this list.";
    return rows;
  });

  // Empties this list. Undo puts everything back.
  group.querySelector(".remove-all").addEventListener("click", function () {
    const before = loadGicList(currency);
    saveGicList(group, currency, [], "");
    showPopup("Removed all from " + gicListNames[currency], before.length + (before.length === 1 ? " GIC." : " GICs."), null, function () {
      saveGicList(group, currency, before, "");
    });
  });

  group.querySelector(".reset").addEventListener("click", function () {
    // Without a saved list, the highest rates show again.
    group.querySelector(".edit-message").textContent = forgetSaved("gic-list-" + currency) ?
      "The starting list is back." : "Your browser could not save this change.";
    showStarters();
  });
}

// A card like the ones on the Stocks and ETFs pages. Click it to open the bank's page.
function makeStarterCard(gic) {
  const card = make("div");
  card.className = "card";
  card.classList.toggle("night", isClosed("toronto")); // the same night look as the other pages

  const link = make("a", gic.bank);
  link.href = detailsAddress("gic", gic.bank);

  const label = make("span", "Buy in " + gic.currency);
  label.className = "label";

  // The small link at the bottom of the card goes to the bank's own website.
  const source = make("a", "See today's rate");
  source.setAttribute("aria-label", "See today's rate at " + gic.bank);
  source.className = "source";
  source.href = gic.page;
  source.target = "_blank";
  source.rel = "noopener";

  const price = make("div");
  price.className = "price";
  card.append(link, make("p", gic.note), label, price);

  // Fills in the form further down, so you can try your own amount.
  const button = make("button", "Try my own amount");
  button.type = "button";
  button.setAttribute("aria-label", "Try my own amount with " + gic.bank);
  button.addEventListener("click", function () {
    fillForm(gic);
  });

  if (isFresh(gic)) {
    price.append(
      make("strong", rateText(gic)),
      make("p", "Checked " + niceDate(new Date(gic.checked + "T12:00")) + "."),
      make("p", showMoney(1000, gic.currency) + " becomes " + showMoney(worthAfter({ ...gic, amount: 1000 }, gic.years), gic.currency) + " after " + termText(gic.years) + "."));
  } else {
    price.append(make("p", gic.missing ? "This bank's page shows no " + gic.years + "-year rate. Try another length." :
      "Rate not checked. Please see it on the bank's own page."));
  }

  // The bank's own page about this GIC, where it says how to get one.
  const buy = make("a", "Where to buy");
  buy.className = "button-link";
  buy.href = gic.buy || gic.page;
  buy.target = "_blank";
  buy.rel = "noopener";
  buy.setAttribute("aria-label", "Where to buy: " + gic.bank + "'s own website");

  const buttons = make("div");
  buttons.className = "card-buttons";
  buttons.append(button, buy);
  price.append(buttons, source);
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
startTerms();
startGicEditor("CAD");
startGicEditor("USD");
// The first row chooses which GICs you see. The second only changes the currency of the
// dollar amounts, so its buttons have a dollar sign. style.css hides the words in front of
// the buttons here; they are for people who use a screen reader.
addChoice("Show GICs", "gicCurrency", gicChoices, showAllGics);
addChoice("Show all amounts in", "money", moneyChoices, showAllGics);
for (const title of document.querySelectorAll(".gic-lists .group-head")) keepRowAtTop(title, title.closest("section")); // see shared.js
showRates();
showAllGics();

// A list that changed on another page. See my-lists.js.
whenListsChange(function () { showStarters(); });

// The cards change their look when the Toronto market opens or closes.
function showNight() {
  for (const card of document.querySelectorAll(".card")) card.classList.toggle("night", isClosed("toronto"));
}
showNight();
document.addEventListener("market-change", showNight);

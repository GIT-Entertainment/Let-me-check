// The button "CAD to USD" in the corner of the price box, on the pages of stocks, ETFs and American GICs.
// It opens a small box: you type an amount and see what it is in the other currency. The switch
// "$ CAD / $ USD" on the list pages is something else: that one changes the prices themselves.
// The rate is the Bank of Canada's daily average. It gets a new one every business day.

const exchangeArrows = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/></svg>';

// Behind the "?" in the box. Only facts, no advice.
const exchangeHelp = [
  ["What you see:", "about how much an amount is in the other currency, at the rate of the day above."],
  ["Why it matters:", "if a price is not in your own currency, your money usually has to be exchanged when you buy, and again when you sell. Banks and brokers usually charge extra for that."],
  ["The rate moves too:", "so what you get back in your own currency can go up or down, even if the price stays the same."],
];

// Makes the button with its box. "priced" is the currency you need to have: on a page with a price in
// USD, someone with Canadian dollars wants to go from CAD to USD.
function makeExchange(priced) {
  let to = priced;
  const other = function () { return to === "CAD" ? "USD" : "CAD"; };

  const part = make("div");
  part.className = "exchange";
  const open = make("button");
  open.type = "button";
  open.className = "exchange-open";
  open.setAttribute("aria-expanded", "false");
  open.setAttribute("aria-controls", "exchange-box");
  const openText = make("span");
  open.innerHTML = exchangeArrows;
  open.append(openText);

  const box = make("div");
  box.className = "exchange-box";
  box.id = "exchange-box";
  box.hidden = true;
  box.setAttribute("role", "group");
  const title = make("h4");
  title.id = "exchange-title";
  box.setAttribute("aria-labelledby", title.id);

  const row = make("div");
  row.className = "exchange-row";
  const from = make("label");
  const fromText = make("span");
  const amount = make("input");
  amount.type = "number";
  amount.inputMode = "decimal";
  amount.min = "0";
  amount.max = "999999999";
  amount.step = "any";
  amount.value = "1000";
  from.append(fromText, amount);
  const swap = make("button");
  swap.type = "button";
  swap.className = "exchange-swap";
  swap.title = "Swap the two currencies";
  swap.setAttribute("aria-label", swap.title);
  swap.innerHTML = exchangeArrows;
  const result = make("div");
  const resultText = make("span");
  const answer = make("output");
  result.append(resultText, answer);
  row.append(from, swap, result);

  const rate = make("p");
  rate.setAttribute("role", "status");
  const warning = make("p", "Banks and brokers set their own rate and usually charge extra, so the amount you get will differ.");
  warning.className = "quiet";
  // The "?" shows why this matters, in the place of the small print, so the box stays small.
  const ask = make("button", "?");
  ask.type = "button";
  ask.className = "exchange-ask";
  ask.title = "What is this, and why does it matter?";
  ask.setAttribute("aria-label", ask.title);
  ask.setAttribute("aria-controls", "exchange-help-text");
  const help = make("div");
  help.id = "exchange-help-text";
  for (const [name, text] of exchangeHelp) {
    const line = make("p");
    line.append(make("strong", name + " "), text);
    help.append(line);
  }
  const small = make("div");
  small.append(warning);
  const showHelp = function (yes) {
    help.hidden = !yes;
    small.hidden = yes;
    ask.setAttribute("aria-expanded", yes);
  };
  ask.addEventListener("click", function () { showHelp(help.hidden); });
  showHelp(false);
  box.append(title, ask, row, rate, small, help);
  // Then the price on this page is converted too, but with another rate (see convertedWith in shared.js).
  if (type !== "gic" && needsConverting(priced)) {
    const two = make("p", "The price on this page is converted with " + convertedWith + ", which can be slightly different.");
    two.className = "quiet";
    small.append(two);
  }
  part.append(open, box);

  const show = function () {
    openText.textContent = title.textContent = other() + " to " + to;
    fromText.textContent = "You have (" + other() + ")";
    resultText.textContent = "About (" + to + ")";
    answer.setAttribute("aria-label", resultText.textContent);
    const typed = amount.value === "" || !amount.validity.valid ? NaN : Number(amount.value);
    if (usDollarInCad > 0 && !Number.isNaN(typed)) {
      const sum = to === "CAD" ? typed * usDollarInCad : typed / usDollarInCad;
      answer.textContent = "$" + sum.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else {
      answer.textContent = "–";
    }
  };

  const load = async function () {
    if (usDollarInCad === 0) rate.textContent = "Loading the exchange rate…";
    if (await loadRate()) { // see shared.js
      rate.replaceChildren("1 USD = " + usDollarInCad.toFixed(4) + " CAD on " + niceDate(new Date(rateDate + "T12:00")) + ". Daily average from the ",
        outsideLink("Bank of Canada", "https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/").querySelector("a"), ".");
    } else {
      rate.textContent = "The exchange rate could not load. Check your internet connection, then close this box and open it again.";
    }
    show();
  };

  const setOpen = function (yes) {
    box.hidden = !yes;
    open.setAttribute("aria-expanded", yes);
    showHelp(false); // it always starts without the help
    if (yes) load();
  };
  open.addEventListener("click", function () { setOpen(box.hidden); });
  amount.addEventListener("input", show);
  swap.addEventListener("click", function () {
    to = other();
    show();
  });

  // It closes like the panels at the top: with Escape, or a click somewhere else.
  document.addEventListener("click", function (event) {
    if (!box.hidden && !event.composedPath().includes(part)) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || box.hidden) return;
    setOpen(false);
    open.focus();
  });
  // A click on TradingView's graph only tells us that the page lost its focus.
  window.addEventListener("blur", function () {
    if (!box.hidden && document.activeElement?.tagName === "IFRAME") setOpen(false);
  });

  show();
  return part;
}


// ---------- WHERE IT GOES ----------
// With a graph: in the row of buttons on the graph, before "Full screen". On a phone that row is
// full, so there it goes beside the heading, like on the pages of GICs.
const smallPhone = matchMedia("(max-width: 599px)");
let exchange = null;

function addExchange(priced, inBox) {
  exchange = makeExchange(priced);
  placeExchange(inBox);
  smallPhone.addEventListener("change", function () { placeExchange(inBox); });
}

// The row on the graph is made again with every change of the graph, so info.js calls this each time.
function placeExchange(inBox) {
  if (!exchange) return; // the pages of whole markets don't have it
  const row = inBox.querySelector(".chart-buttons");
  if (row && !smallPhone.matches) {
    row.insertBefore(exchange, row.querySelector(".full-screen"));
  } else if (exchange.parentElement !== inBox.parentElement) {
    inBox.parentElement.classList.add("with-exchange");
    inBox.before(exchange);
  }
}

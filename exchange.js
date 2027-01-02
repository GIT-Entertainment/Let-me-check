// The button "CAD to USD" in the corner of the price box, on the pages of stocks, ETFs and American GICs.
// It opens a small box: you type an amount and see what it is in the other currency. The switch
// "$ CAD / $ USD" on the list pages is something else: that one changes the prices themselves.
// The rate is the Bank of Canada's daily average. It gets a new one every business day.

const exchangeArrows = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/></svg>';

// Always in the box, under the amounts. Only facts, no advice.
const exchangeHelp = [
  ["What you see:", "about how much an amount is in the other currency, at the rate of the day above."],
  ["Why it matters:", "if a price is not in your own currency, your money usually has to be exchanged when you buy, and again when you sell. Banks and brokers set their own rate and usually charge extra, so the amount you get will differ."],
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
  open.setAttribute("aria-haspopup", "dialog");
  const openText = make("span");
  open.innerHTML = exchangeArrows;
  open.append(openText);

  const box = make("dialog");
  box.className = "exchange-box";
  box.id = "exchange-box";
  box.tabIndex = -1;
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
  amount.enterKeyHint = "done";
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
  // The result changes while you type, so this button only closes the box.
  const done = make("button");
  done.type = "button";
  done.className = "exchange-done";
  done.setAttribute("aria-label", "Done, close this box");
  done.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
  done.append("Done");
  const top = make("div");
  top.className = "exchange-top";
  top.append(title, done);
  box.append(top, row, rate);
  for (const [name, text] of exchangeHelp) {
    const line = make("p");
    line.className = "quiet";
    line.append(make("strong", name + " "), text);
    box.append(line);
  }
  // Then the price on this page is converted too, but with another rate (see convertedWith in shared.js).
  if (type !== "gic" && needsConverting(priced)) {
    const two = make("p", "The price on this page is converted with " + convertedWith + ", which can be slightly different.");
    two.className = "quiet";
    box.append(two);
  }
  part.append(open);
  document.body.append(box); // not in the graph's box, which would cut it off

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

  // Under the button and level with its right side. No room there? Then higher, so all of it is in
  // view. In a very low window (a phone held sideways) you can slide the text inside the box.
  // The place is chosen when it opens, and again only when the phone is turned. So it stays still
  // when a phone's browser makes its bar smaller or bigger.
  let start = 0;
  let width = 0;
  let pageAt = 0; // how far the page was scrolled
  let typing = false; // a phone's keyboard is open
  const place = function () {
    if (!box.hasAttribute("open")) return;
    if (innerWidth !== width) {
      width = innerWidth;
      const button = open.getBoundingClientRect();
      const wide = document.documentElement.clientWidth;
      start = Math.min(button.bottom + 8, innerHeight - box.offsetHeight - 10);
      box.style.left = Math.max(10, Math.min(button.right, wide - 10) - box.offsetWidth) + "px";
    }
    box.classList.toggle("only-amount", typing && isSideways()); // see shared.js
    let top = Math.max(10, Math.min(start, innerHeight - box.offsetHeight - 10));
    if (typing) {
      // The keyboard covers the lower half, so the amount and Done go to the upper part.
      if (isSideways()) top = 0;
      else if (top + row.offsetTop + row.offsetHeight > innerHeight * 0.45) top = 10;
      const seen = window.visualViewport;
      if (seen && seen.scale < 1.05) top += seen.offsetTop; // the phone slid the screen itself
    }
    box.style.top = top + "px";
  };

  // showModal makes a real window of it: until it is closed, a touch beside it does nothing at all,
  // so nobody opens something by accident. Escape closes it, the browser does that.
  const openBox = function () {
    if (box.showModal) box.showModal();
    else box.setAttribute("open", ""); // Safari from before 2022
    open.setAttribute("aria-expanded", "true");
    box.scrollTop = 0;
    pageAt = scrollY;
    width = 0;
    place();
    box.focus({ preventScroll: true }); // not the amount, or a phone's keyboard would cover the text
    load().then(place); // the line with the rate can be longer now
  };
  const stopTyping = function () {
    if (!typing) return;
    typing = false;
    if (Math.abs(scrollY - pageAt) > 1) scrollTo({ top: pageAt, behavior: "instant" }); // some phones move the page
    place();
  };
  const closed = function () {
    open.setAttribute("aria-expanded", "false");
    stopTyping();
  };
  const closeBox = function () {
    if (box.close) box.close();
    else box.removeAttribute("open");
    closed();
  };
  box.addEventListener("close", closed); // after Escape
  done.addEventListener("click", closeBox);
  open.addEventListener("click", function () {
    if (box.hasAttribute("open")) closeBox();
    else openBox();
  });
  // The button itself is under the window too. A press there still closes it.
  box.addEventListener("click", function (event) {
    if (event.target !== box) return;
    const button = open.getBoundingClientRect();
    if (event.clientX >= button.left && event.clientX <= button.right && event.clientY >= button.top && event.clientY <= button.bottom) closeBox();
  });
  window.addEventListener("resize", place); // such as a phone that is turned
  window.visualViewport?.addEventListener("resize", place);
  window.visualViewport?.addEventListener("scroll", place);

  // While the box is open, the page behind it stays still: a finger or a mouse wheel only moves the
  // text in the box, and only if it doesn't fit. Two fingers still make everything bigger.
  const holdPage = function (event) {
    if (!event.cancelable || event.touches?.length > 1 || event.ctrlKey) return;
    const at = event.touches ? event.touches[0] : event;
    const around = box.getBoundingClientRect();
    const inside = event.target !== box || (at.clientX >= around.left && at.clientX <= around.right && at.clientY >= around.top && at.clientY <= around.bottom);
    if (!inside || box.scrollHeight <= box.clientHeight) event.preventDefault();
  };
  box.addEventListener("touchmove", holdPage, { passive: false });
  box.addEventListener("wheel", holdPage, { passive: false });
  box.addEventListener("keydown", function (event) {
    const moves = [" ", "PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"];
    if (event.target === box && moves.includes(event.key) && box.scrollHeight <= box.clientHeight) event.preventDefault();
  });

  // Typing on a phone: the box goes to its place above the keyboard first, and only then the
  // keyboard opens. Otherwise the phone moves the page its own way.
  if (matchMedia("(pointer: coarse)").matches) {
    amount.addEventListener("touchend", function (event) {
      if (document.activeElement === amount) return;
      event.preventDefault();
      typing = true;
      place();
      amount.focus({ preventScroll: true });
    });
    amount.addEventListener("focus", function () {
      typing = true;
      place();
    });
    amount.addEventListener("blur", function () {
      setTimeout(function () { // first let the tap that closed the keyboard do its work
        if (document.activeElement !== amount) stopTyping();
      }, 200);
    });
  }
  amount.addEventListener("keydown", function (event) {
    if (event.key === "Enter") amount.blur(); // puts a phone's keyboard away
  });
  amount.addEventListener("input", show);
  swap.addEventListener("click", function () {
    to = other();
    show();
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

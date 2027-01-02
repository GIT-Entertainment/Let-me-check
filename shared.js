// Small helpers that more than one page uses.

// The address bar shows letmecheck.ca/stocks and letmecheck.ca/news, without "index.html" or ".html",
// which are only the names of the files. The page itself stays as it is. stocks.html is a copy of
// index.html (make-pages.js), so change only index.html.
if (location.protocol === "https:" || location.hostname === "localhost") {
  const short = location.pathname.replace(/^\/index\.html$/, "/stocks").replace(/^\/(news|stocks|etfs|gics)\.html$/, "/$1");
  if (short !== location.pathname) history.replaceState(history.state, "", short + location.search + location.hash);
}

// A link that holds saved lists ends with "#lists=" and the lists (see my-lists.js). They are taken
// out of the address bar at once, before anything else runs, so the address that is counted as a
// visit never contains them.
let listsInLink = "";
if (location.hash.startsWith("#lists=")) {
  listsInLink = location.hash.slice(7);
  history.replaceState(history.state, "", location.pathname + location.search);
}

// Finds a part of the page by its id.
function find(id) {
  return document.getElementById(id);
}

// Makes a new piece of the page, such as make("p", "Hello").
function make(tag, text) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  return element;
}

// The address of the page about one stock, ETF or GIC. Some have their own page (ownPages in lists.js).
function detailsAddress(type, id) {
  if (Object.hasOwn(ownPages, id)) return ownPages[id];
  return "info.html?type=" + type + "&id=" + encodeURIComponent(id);
}

// "TSX:SU" becomes "SU · Toronto", which is nicer to read.
const places = {
  US: "United States",
  NASDAQ: "United States",
  NYSE: "United States",
  AMEX: "United States",
  CBOE: "United States",
  TSX: "Toronto",
  TSXV: "TSX Venture",
};

function niceName(stock) {
  const [exchange, symbol] = stock.split(":");
  return symbol + " · " + (places[exchange] || exchange);
}

// The company's name from lists.js. Some Wikipedia titles end with a note in
// brackets, such as "Amazon (company)", and this leaves the note out.
function companyName(stock) {
  return (wikipediaPages[stock] || moreNames[stock] || "").replace(/ \(.*\)$/, "");
}

// Stocks you add from the United States are saved as "US:TSLA".
// BATS is an American price feed that covers stocks from every US exchange,
// so nobody has to know which exchange a stock is on.
function tradingViewSymbol(stock) {
  return stock.replace(/^US:/, "BATS:");
}


// ---------- THE BUTTONS AT THE TOP ----------
// What you choose is remembered in this browser and used on every page.
function readSetting(name) {
  try {
    return localStorage.getItem(name) || "";
  } catch (error) {
    return "";
  }
}

function saveSetting(name, value) {
  try {
    localStorage.setItem(name, value);
  } catch (error) {
    // The choice still works on this page. It just won't be remembered.
  }
}

const chosen = {
  market: readSetting("market"), // "" (all), "toronto" or "us"
  gicCurrency: readSetting("gicCurrency"), // "" (all), "CAD" or "USD"
  money: readSetting("money"), // the master switch: "" (off), "CAD" or "USD"
};

const marketChoices = { "": "All", toronto: "Toronto (TSX)", us: "New York (NYSE, Nasdaq)" };
const gicChoices = { "": "All", CAD: "Canadian", USD: "American" };
const moneyChoices = { "": "Original currency", CAD: "$ CAD", USD: "$ USD" };

// Adds one row of buttons, such as All / Toronto / New York.
function addChoice(label, setting, choices, whenChanged) {
  const group = make("div");
  group.className = "choice";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", label);
  group.append(make("span", label));
  for (const value in choices) {
    const button = make("button", choices[value]);
    // Only the main CAD / USD switch gets flags: flag-cad.svg and flag-usd.svg.
    if (setting === "money" && value !== "") {
      const flag = make("img");
      flag.src = "flag-" + value.toLowerCase() + ".svg";
      flag.alt = ""; // the word next to it already says which currency
      button.prepend(flag);
    }
    // On the GICs page, Canadian and American take as much room as Toronto and New York do
    // on Stocks and ETFs, so no button moves when you switch pages. See style.css.
    if (setting === "gicCurrency" && value !== "") {
      button.dataset.room = value === "CAD" ? marketChoices.toronto : marketChoices.us;
    }
    button.type = "button";
    button.setAttribute("aria-pressed", chosen[setting] === value);
    button.addEventListener("click", function () {
      chosen[setting] = value;
      saveSetting(setting, value);
      for (const other of group.querySelectorAll("button")) {
        other.setAttribute("aria-pressed", other === button);
      }
      whenChanged();
    });
    group.append(button);
  }
  find("controls").append(group);
}


// ---------- CANADIAN OR US DOLLARS? ----------
// A Toronto symbol that ends in .U, such as ZSP.U, is priced in US dollars.
function currencyOf(stock) {
  return stock.startsWith("TSX") && !stock.endsWith(".U") ? "CAD" : "USD";
}

// The other version of a stock, from lists.js or saved when you searched for it.
function otherVersion(stock) {
  if (Object.hasOwn(otherVersions, stock)) return otherVersions[stock];
  return (readSaved("other-versions") || {})[stock] || "";
}

// The version that matches the market you chose, or "" if there is none.
function versionFor(stock) {
  if (chosen.market === "") {
    // A Canadian company that is also sold in New York has a real price in USD there,
    // for the same share, so nothing needs converting.
    const other = Object.hasOwn(otherVersions, stock) ? otherVersions[stock] : "";
    const inNewYork = stock.startsWith("TSX") && other && !other.startsWith("TSX");
    return chosen.money === "USD" && inNewYork ? other : stock;
  }
  return [stock, otherVersion(stock)].find(function (version) {
    return version && version.startsWith("TSX") === (chosen.market === "toronto");
  }) || "";
}

// The label that says which currency you can buy it in.
function buyIn(stock) {
  if (otherVersion(stock)) return "Buy in CAD or USD";
  const currency = currencyOf(stock);
  // For stocks you added yourself, only one version has been looked at.
  if (!Object.hasOwn(shortNotes, stock)) return "Buy in " + currency + " (" + (currency === "CAD" ? "USD" : "CAD") + " not checked)";
  return "Buy in " + currency + " only";
}

// True when the master switch asks for a different currency.
function needsConverting(currency) {
  return chosen.money !== "" && chosen.money !== currency;
}

// Whose rate that is, in the same words everywhere. TradingView doesn't tell our page how high the
// rate is or from which moment, so we don't say that either. GICs use the Bank of Canada's rate.
const convertedWith = "TradingView's exchange rate";

// TradingView can do the sum itself: a price times, or divided by,
// how many Canadian dollars one US dollar costs.
function convertedSymbol(stock) {
  const symbol = tradingViewSymbol(stock);
  if (!needsConverting(currencyOf(stock))) return symbol;
  return symbol + (chosen.money === "CAD" ? "*" : "/") + "FX_IDC:USDCAD";
}

// For GICs we do the sum here, with the Bank of Canada's daily rate.
let usDollarInCad = 0;
let rateDate = "";

// Gets the rate once. Gives back false if it could not be loaded.
async function loadRate() {
  if (usDollarInCad > 0) return true;
  try {
    const answer = await fetch("https://www.bankofcanada.ca/valet/observations/FXUSDCAD/json?recent=1");
    const latest = (await answer.json()).observations[0];
    usDollarInCad = Number(latest.FXUSDCAD.v) || 0;
    rateDate = latest.d;
  } catch (error) {
    // Amounts then stay in their own currency.
  }
  return usDollarInCad > 0;
}

// Writes an amount, such as "$1,000.00 CAD", converted if the switch asks for it.
function showMoney(amount, currency) {
  let shown = currency;
  if (needsConverting(currency) && usDollarInCad > 0) {
    shown = chosen.money;
    amount = shown === "CAD" ? amount * usDollarInCad : amount / usDollarInCad;
  }
  return "$" + amount.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + shown;
}

// One line that explains where converted GIC amounts come from.
function conversionNote() {
  if (chosen.money === "") return "";
  if (usDollarInCad === 0) return "The exchange rate could not load, so amounts are in their own currency. Refresh to try again.";
  return "Amounts are shown in " + chosen.money + ", using the Bank of Canada rate for " + niceDate(new Date(rateDate + "T12:00")) + ": 1 USD = " + usDollarInCad + " CAD. The rate changes, so the end value in " + chosen.money + " can change too.";
}

// Gives a list its own scroll bar once it has more than 6 items (see lists.js).
// The rest of the page then stays still while you scroll inside the list.
function scrollIfLong(box, howMany, label) {
  const long = howMany > scrollAfter;
  box.classList.toggle("scrolls", long);
  if (long) {
    // Lets people who use a keyboard step into the list and scroll it.
    box.tabIndex = 0;
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", label);
  } else {
    for (const name of ["tabindex", "role", "aria-label"]) box.removeAttribute(name);
  }
}

// ---------- LIGHT AND DARK ----------
// theme.js picks the look before the page is drawn, and style.css has the colors of our own parts.
// This part is about TradingView's boxes, which have a light and a dark look of their own.
//
// Every setting we give TradingView is written for the dark look. For the light look, each color is
// swapped for its twin in this list. Giving TradingView a new color? Add a line here.
const lookTwins = [
  ['"colorTheme":"dark"', '"colorTheme":"light"'],
  ['"theme":"dark"', '"theme":"light"'], // the full screen graph says it this way
  ["#7cc0ff", "#1a73d6"], // the price line
  ["rgba(124, 192, 255, 0.3)", "rgba(26, 115, 214, 0.2)"], // the soft color under it, at the top
  ["rgba(124, 192, 255, 0)", "rgba(26, 115, 214, 0)"], // and at the bottom
  ["rgba(165, 212, 255, 0.28)", "rgba(20, 40, 80, 0.2)"], // the dotted lines across the graph
  ["#3ddc97", "#129c68"], // candles that went up
  ["#ff6b7d", "#dc4257"], // candles that went down
  ["#0b1930", "#f4f6fa"], // behind the full screen graph, the same as --deep in style.css
  ["rgba(165, 212, 255, 0.12)", "rgba(20, 40, 80, 0.1)"], // its grid
];

// The settings for one look. "text" is the settings as TradingView reads them.
// A page kept by the browser from before the light look has no theme.js. It stays dark, and shows
// no button for the look.
const hasLooks = typeof lookNow === "function";
if (!hasLooks) {
  window.lookNow = function () { return "dark"; };
  window.lookChoice = function () { return "dark"; };
  window.chooseLook = function () {};
}

function inLook(text, look) {
  for (const [dark, light] of lookTwins) {
    text = look === "light" ? text.replaceAll(dark, light) : text.replaceAll(light, dark);
  }
  return text;
}

// When the look changes, every box of TradingView on the page loads again in the new look. Its
// settings are in its address, after the #. Nothing else on the page moves or loads again.
document.addEventListener("lookchange", function () {
  const look = lookNow();
  for (const frame of document.querySelectorAll('iframe[src*="tradingview"]')) {
    const at = frame.src.indexOf("#");
    if (at < 0) continue;
    const before = decodeURIComponent(frame.src.slice(at + 1));
    const settings = inLook(before, look);
    if (settings === before) continue; // it already has this look
    // The extra word in the address makes the browser load the box again.
    const start = frame.src.slice(0, at).replace(/[?&]look=\w+/, "");
    frame.src = start + (start.includes("?") ? "&" : "?") + "look=" + look + "#" + encodeURIComponent(settings);
  }
});

// One color for every price line. Up and down are already said by the green or red change.
const lineColors = { lineColor: "#7cc0ff", topColor: "rgba(124, 192, 255, 0.3)", bottomColor: "rgba(124, 192, 255, 0)" };

// Puts one TradingView widget (a ready-made chart, price or news list) in a box.
// loadingText is optional: a short note that fills the box until TradingView's part arrives.
function showWidget(box, widgetName, settings, loadingText) {
  const container = make("div");
  container.className = "tradingview-widget-container";

  const inner = make("div");
  inner.className = "tradingview-widget-container__widget";

  const note = loadingText && make("p", loadingText);

  const script = make("script");
  script.src = "https://s3.tradingview.com/external-embedding/embed-widget-" + widgetName + ".js";
  script.async = true;
  script.textContent = inLook(JSON.stringify({
    width: "100%",
    height: "100%",
    locale: "en",
    colorTheme: "dark",
    isTransparent: true,
    ...settings,
  }), lookNow());
  script.onerror = function () {
    note?.remove();
    const problem = make("p", "This part could not load. Check your internet connection or ad blocker, then refresh.");
    problem.className = "problem";
    container.replaceChildren(problem);
  };

  // TradingView's boxes are free as long as this credit and their logo stay.
  const credit = make("div");
  credit.className = "tradingview-widget-copyright";
  const link = make("a", "Data by TradingView");
  link.href = "https://www.tradingview.com/";
  link.target = "_blank";
  link.rel = "noopener nofollow";
  credit.append(link);

  container.append(inner, credit, script);
  box.replaceChildren(container);

  if (note) {
    note.className = "loading";
    box.append(note);
    // The price is drawn a moment after TradingView's frame has loaded.
    container.addEventListener("load", function (event) {
      if (event.target.tagName === "IFRAME") setTimeout(() => note.remove(), 400);
    }, true);
  }
}


// ---------- BOXES THAT SLIDE SIDEWAYS ----------
// Phones hide their scroll bars. So a box that is wider than the screen gets a small bar
// of our own at the bottom, which shows that there is more to the left or right.
// The bar goes inside the box, unless you name another place for it.
function addSlideBar(view, place = view) {
  const bar = make("span");
  bar.className = "slide-bar";
  bar.setAttribute("aria-hidden", "true"); // it is only a picture of where you are
  const handle = make("span");
  bar.append(handle);
  place.append(bar);

  function draw() {
    const hasOwnBar = view.offsetHeight - view.clientHeight > 4; // a computer that shows real scroll bars
    bar.hidden = view.scrollWidth <= view.clientWidth + 1 || hasOwnBar;
    handle.style.width = 100 * view.clientWidth / view.scrollWidth + "%";
    handle.style.marginLeft = 100 * Math.max(0, view.scrollLeft) / view.scrollWidth + "%";
  }
  view.addEventListener("scroll", draw, { passive: true });
  new ResizeObserver(draw).observe(view); // also when a phone is turned
}


// ---------- GICs ----------
function gicCurrency(gic) {
  return gic.currency || "CAD"; // GICs saved before this choice existed were in CAD
}

function gicBuyIn(gic) {
  if (usDollarBanks.includes(gic.bank)) return "CAD or USD";
  return gicCurrency(gic) + " (other not checked)";
}

// True when the rate was confirmed in the last 5 days. Older rates are hidden. We check on Mondays
// and Thursdays, so a rate is at most 4 days old, and there is one day for a check that is late.
function isFresh(gic) {
  const daysOld = Math.floor((Date.now() - Date.parse(gic.checked)) / (1000 * 60 * 60 * 24));
  return gic.rate !== null && daysOld <= 5;
}

// The browser keeps your GICs in its own storage, on this computer only.
function loadGics() {
  const saved = readSaved("my-gics");
  return Array.isArray(saved) ? saved : []; // nothing usable was saved, so start with an empty list
}

// How long a GIC is, such as 18 and "months". GICs saved before you could choose have only years.
function gicLength(gic) {
  return { length: gic.length || gic.years, unit: gic.unit || "years" };
}

function lengthText(gic) {
  const { length, unit } = gicLength(gic);
  return length + " " + (length === 1 ? unit.slice(0, -1) : unit);
}

// The start date with some months added to it.
function monthsLater(gic, months) {
  const [year, month, day] = gic.start.split("-").map(Number);
  const end = new Date(year, month - 1 + months, day);
  // Some months have no 29th, 30th or 31st, so use their last day instead.
  if (end.getDate() !== day) end.setDate(0);
  return end;
}

function endDate(gic) {
  const { length, unit } = gicLength(gic);
  if (unit !== "days") return monthsLater(gic, unit === "years" ? length * 12 : length);
  const [year, month, day] = gic.start.split("-").map(Number);
  return new Date(year, month - 1, day + length);
}

// One payment with its currency, such as "$0.25 USD" or "461.11 KRW". Yen have no cents. The $ stands only for US and Canadian dollars.
function moneyAmount(amount, money) {
  if (money === "JPY") return "¥" + amount + " JPY";
  return (["USD", "CAD"].includes(money) ? "$" : "") + amount.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: amount < 1000 ? 8 : 2 }) + " " + money;
}

function niceDate(date) {
  return date.toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
}

function daysLeft(end) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((end - today) / (1000 * 60 * 60 * 24)));
}

// What the amount and its interest are worth after some whole years, and maybe some days more.
// Interest is added once a year. With "paid" the bank sends it to you, so the GIC earns
// interest on the first amount only. We count in cents, and round each interest to a whole cent.
function worthAfter(gic, years, days = 0) {
  const start = Math.round(gic.amount * 100);
  const rate = Math.round(gic.rate * 1000); // 4.25% is 4250
  let cents = start;
  for (let year = 1; year <= years; year++) {
    cents += Math.round((gic.interest === "paid" ? start : cents) * rate / 100000);
  }
  if (days > 0) {
    // Part of a year. Canadian banks pay the rate for the share of the year that passed.
    // American banks name a rate that already counts interest on interest (APY).
    const american = gicCurrency(gic) === "USD" && !usDollarBanks.includes(shortBankName(gic.bank));
    const part = american ? (1 + rate / 100000) ** (days / 365) - 1 : rate / 100000 * days / 365;
    cents += Math.round((gic.interest === "paid" ? start : cents) * part);
  }
  return cents / 100;
}

// How many whole years fit in a GIC, and how many days are left after them.
function gicYears(gic) {
  const end = endDate(gic);
  let years = 0;
  while (monthsLater(gic, 12 * (years + 1)) <= end) years++;
  return { years: years, days: Math.round((end - monthsLater(gic, 12 * years)) / (1000 * 60 * 60 * 24)) };
}

function worthAtEnd(gic) {
  const { years, days } = gicYears(gic);
  return worthAfter(gic, years, days);
}


// ---------- THE FIXED TOP ----------
// The top stays in place. Scroll down and it gets smaller, with the menu next to the logo.
// It shrinks exactly as far as you scroll, so it moves together with the page, and it grows
// back the same way. This only says how far it is, from 0 (big) to 1 (small). All the sizes
// are in style.css, where they use --p.
const pageTop = document.querySelector(".top");
const report = pageTop.querySelector(".report"); // only on the details pages
const corner = pageTop.querySelector(".corner");
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");

// The round button in the corner that changes between the light and the dark look. It shows a sun
// in the light look and a moon in the dark one. A phone has no room for it in the corner: there the
// same choice is in the weather menu (weather.js), where every device also has "Auto".
const lookButton = make("button");
if (corner && hasLooks) {
  lookButton.type = "button";
  lookButton.className = "look-button";
  const drawings = {
    sun: "M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8zM12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M5.1 18.9l1.7-1.7M17.2 6.8l1.7-1.7",
    moon: "M20.2 14.1A8.4 8.4 0 0 1 9.9 3.8a8.4 8.4 0 1 0 10.3 10.3z",
  };
  for (const name in drawings) {
    const drawing = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    drawing.setAttribute("viewBox", "0 0 24 24");
    drawing.setAttribute("aria-hidden", "true");
    drawing.setAttribute("class", name);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", drawings[name]);
    drawing.append(line);
    lookButton.append(drawing);
  }
  lookButton.addEventListener("click", function () {
    chooseLook(lookNow() === "light" ? "dark" : "light");
  });
  const nameLookButton = function () {
    const words = lookNow() === "light" ? "Switch to the dark look" : "Switch to the light look";
    lookButton.setAttribute("aria-label", words);
    lookButton.title = words;
  };
  document.addEventListener("lookchange", nameLookButton);
  nameLookButton();
  corner.prepend(lookButton);
}
// On the News page, in a low window, such as a phone held sideways, the top is always small.
const lowNewsPage = matchMedia("(max-height: 560px)");
let shrinkBy = 85; // how many pixels shorter the small top is
let smallTop = 57; // how tall the small top is
let measuredFor = "";
let partNow = -1;

// Moves the top to where it belongs for how far you scrolled.
function moveTop() {
  let part = Math.min(1, Math.max(0, window.scrollY / shrinkBy));
  if (lowNewsPage.matches && document.body.classList.contains("news-page")) part = 1;
  if (lessMotion.matches) part = Math.floor(part); // for people who asked for no movement
  // While a menu is open, or the steps aren't ready yet, the browser places everything again and again.
  const glide = part < 1 && steps.length > 0 && !lessMotion.matches && !pageTop.querySelector("details[open]");
  if (glide !== gliding) setGliding(glide);
  if (!glide) setPart(part);
  else if (!scrollClock) for (const step of steps) step.motion.currentTime = part * 1000;
}

function setPart(part) {
  if (part === partNow) return;
  partNow = part;
  pageTop.style.setProperty("--p", part.toFixed(3));
}

// Measures the big top and the small one. The browser shows nothing of this, because
// moveTop() puts everything back before it draws.
function measureTop() {
  const setSize = document.documentElement.style;
  forgetSteps(); // they are made again for the new sizes
  setPart(0);
  if (report) {
    pageTop.style.setProperty("--name-height", report.querySelector(".name-lines").offsetHeight + "px");
    // The rest of the page starts right below the row with the name.
    const space = parseFloat(getComputedStyle(report).marginTop);
    setSize.setProperty("--report-height", report.offsetHeight + space + "px");
  }
  const big = pageTop.offsetHeight;
  setSize.setProperty("--big-top", big + "px");
  setPart(1);
  smallTop = pageTop.offsetHeight;
  setSize.setProperty("--small-top", smallTop + "px"); // style.css puts the second row there
  shrinkBy = Math.max(1, big - smallTop);
  moveTop();
  makeStepsSoon();
}

// Measures again only if the window or the words changed, and not while the top moves.
function measureIfNew() {
  if (window.visualViewport?.scale > 1.01) return; // zoomed in with two fingers: nothing really changed
  const now = window.innerWidth + (report ? report.textContent : "");
  if (now === measuredFor) return;
  measuredFor = now;
  measureTop();
}

// ---------- THE FIXED TOP, BUTTER SMOOTH ----------
// Giving words and buttons a new size many times a second is slow work, and the words shake a little.
// So the browser does that work once, before anyone scrolls: makeSteps() puts the top in 21 positions
// from big to small, and writes down where each piece is. After that, scrolling only moves and scales
// pictures of those pieces, which the graphics chip does. style.css still decides how it all looks:
// change a size there, and the movement follows. "gliding" on .top means that the pictures are used.
const stepCount = 20;
let steps = []; // one for each moving piece: { motion, effect }
let gliding = false;
let stepsTimer;
let cornerSizes = ["", ""]; // how wide the corner is in the big top and in the small one
let rowSlide = 0; // how far the row of section buttons is slid sideways in the small top

// Newer browsers can tie a movement to the scrolling itself, so it never runs behind your finger.
let scrollClock = null;
try {
  if (window.ScrollTimeline && CSS.supports("animation-range", "0px 10px")) scrollClock = new ScrollTimeline({ source: document.documentElement, axis: "block" });
} catch (error) {
  // An older browser. Then moveTop() moves the pieces.
}

function setGliding(yes) {
  const row = pageTop.querySelector("#topic-buttons");
  gliding = yes;
  pageTop.classList.toggle("gliding", yes);
  if (yes) setPart(0);
  if (yes && row) row.scrollLeft = 0; // the pictures are slid sideways instead
  for (const step of steps) step.motion.effect = yes ? step.effect : null;
  if (cornerSizes[0]) pageTop.style.setProperty("--corner-width", cornerSizes[yes ? 0 : 1]);
  if (!yes && row && window.scrollY >= shrinkBy) {
    setPart(1);
    // From here on the row slides sideways by itself. On an iPhone its buttons could stay invisible after
    // a slow scroll, so the browser throws away its pictures of the row and draws it again.
    row.style.display = "none";
    row.getBoundingClientRect();
    row.style.display = "";
    row.scrollLeft = rowSlide;
  }
}

function forgetSteps() {
  if (gliding) setGliding(false);
  for (const step of steps) step.motion.cancel();
  steps = [];
}

function makeStepsSoon() {
  clearTimeout(stepsTimer);
  stepsTimer = setTimeout(makeSteps, 120);
}

// Puts the words of a button in a box of their own, so they can keep their shape while the button changes.
function wordsOf(button) {
  let words = button.querySelector(":scope > .words-box");
  if (!words) {
    words = make("span");
    words.className = "words-box";
    words.append(...button.childNodes);
    button.append(words);
  }
  return words;
}

// The background of a piece, as a piece of its own. style.css only shows it while the top glides.
function backOf(element) {
  let back = element.querySelector(":scope > .back-box");
  if (!back) {
    back = make("i");
    back.className = "back-box";
    back.setAttribute("aria-hidden", "true");
    element.prepend(back);
  }
  return back;
}

// All the moving pieces. "size" says what a piece does besides moving: "box" also gets another size, and
// "words" follow the size of their letters. "back" is a second picture behind it: its background.
// "inside" is a piece that this one lies in. "from" is the spot that is followed: 0.5 is the middle,
// and "right" is the right edge.
function findPieces() {
  const pieces = [];
  const add = function (element, options) {
    if (!element || !element.getClientRects().length) return null;
    const piece = { element, from: 0, places: [], ...options };
    pieces.push(piece);
    return piece;
  };
  const one = (selector) => pageTop.querySelector(selector);
  add(one(".site-name svg"), { size: "box" });
  add(one(".site-name span"), { size: "words" });
  for (const button of pageTop.querySelectorAll(".corner summary, .look-button")) add(button, { from: 0.5, back: true });
  add(one("nav"), { onlyBack: true, back: true, lineOnly: true });
  for (const link of pageTop.querySelectorAll("nav a")) {
    const words = wordsOf(link);
    const button = add(link, { from: 0.5, back: true });
    add(words, { from: 0.5, size: "words", inside: button });
  }
  if (!report) return pieces;
  add(report, { onlyBack: true, back: true });
  add(one("#back"), { size: "box" });
  add(one("#logo"), { size: "box" });
  const name = add(one(".report-name"), {});
  add(one(".name-lines"), { inside: name });
  add(one("#slim-line"), { inside: name });
  const row = add(one("#topic-buttons"), { right: true }); // so it never covers the plus
  for (const button of one("#topic-buttons").children) {
    const words = wordsOf(button);
    const piece = add(button, { from: 0.5, back: true, inside: row, slides: true });
    add(words, { from: 0.5, size: "words", inside: piece });
  }
  add(one("#add-button .plus"), { size: "box" });
  return pieces;
}

// Where a piece is now, how big its letters are, and how well you can see it.
function lookAt(piece) {
  const box = piece.element.getBoundingClientRect();
  let seen = 1;
  for (let part = piece.element; part !== pageTop; part = part.parentElement) seen *= getComputedStyle(part).opacity;
  const style = getComputedStyle(piece.element);
  if (piece.lineOnly) { // the thin line above the menu fades by its color
    const color = style.borderTopColor.match(/[\d.]+/g);
    seen = color.length > 3 ? color[3] / 0.2 : 1;
  }
  return {
    x: box.left + box.width * (piece.right ? 1 : piece.from), left: box.left, y: box.top + box.height * piece.from,
    width: box.width, height: box.height, letters: parseFloat(style.fontSize), seen: seen,
  };
}

function makeAllSteps() {
  if (lessMotion.matches || !pageTop.animate || document.hidden || !pageTop.offsetHeight) return;
  const row = pageTop.querySelector("#topic-buttons");
  const wasSlid = row ? row.scrollLeft : 0;
  const pieces = findPieces();
  const heights = [];
  const slides = []; // how far the row can slide at every step
  for (let i = 0; i <= stepCount; i++) {
    setPart(i / stepCount);
    // On a phone the menu keeps clear of the corner, and the corner gets smaller too.
    if (corner) pageTop.style.setProperty("--corner-width", corner.offsetWidth + "px");
    if (i === 0) cornerSizes[0] = pageTop.style.getPropertyValue("--corner-width");
    if (row) row.scrollLeft = 0;
    heights.push(pageTop.offsetHeight);
    slides.push(row ? row.scrollWidth - row.clientWidth : 0);
    for (const piece of pieces) piece.places.push(lookAt(piece));
  }
  cornerSizes[1] = pageTop.style.getPropertyValue("--corner-width");
  if (report) pageTop.style.setProperty("--slim-width", report.querySelector("#slim-line").offsetWidth + "px");

  // If a section is open, the row slides until its button is in sight.
  const pressed = report && document.body.dataset.type !== "market" && row.querySelector('[aria-pressed="true"]');
  rowSlide = wasSlid;
  if (pressed && slides[stepCount] > 1) {
    const [button, box] = [pressed.getBoundingClientRect(), row.getBoundingClientRect()];
    rowSlide = button.right > box.right ? button.left - box.left - 6 : 0;
  }
  rowSlide = Math.max(0, Math.min(rowSlide, slides[stepCount]));
  if (row) row.scrollLeft = rowSlide;

  const move = function (element, frames, sliding) {
    // Only what really changes, because every extra change is work for the browser.
    if (frames.every((frame) => frame.opacity === frames[0].opacity)) for (const frame of frames) delete frame.opacity;
    if (!sliding && frames.every((frame) => frame.transform === frames[0].transform && !("opacity" in frame))) return;
    const effect = new KeyframeEffect(element, frames, { duration: scrollClock ? "auto" : 1000, fill: "both" });
    const motion = new Animation(effect, scrollClock || document.timeline);
    if (scrollClock) {
      motion.rangeStart = "0px";
      motion.rangeEnd = shrinkBy + "px";
      motion.play();
    } else {
      motion.pause();
    }
    steps.push({ motion, effect, sliding });
  };
  const put = (x, y, wide = 1, tall = 1) => "translate(" + x.toFixed(2) + "px, " + y.toFixed(2) + "px) scale(" + wide.toFixed(4) + ", " + tall.toFixed(4) + ")";

  for (const piece of pieces) {
    const { places, inside, from } = piece;
    const first = places[0];
    const frames = (slide) => places.map(function (now, i) {
      const x = now.x - first.x - (inside ? inside.places[i].x - inside.places[0].x : 0) - (piece.slides ? Math.min(slide, slides[i]) : 0);
      const y = now.y - first.y - (inside ? inside.places[i].y - inside.places[0].y : 0);
      const size = piece.size === "box" ? [now.width / first.width, now.height / first.height] : piece.size === "words" ? [now.letters / first.letters, now.letters / first.letters] : [];
      const frame = { transform: put(x, y, ...size), opacity: inside?.element.matches("nav a, button") ? 1 : now.seen };
      // Buttons that were slid sideways stay out of sight behind the name.
      if (piece.right && slide >= 1) frame.clipPath = "inset(0 0 0 " + Math.max(0, now.left - now.x - first.left + first.x).toFixed(1) + "px)";
      return frame;
    });
    if (!piece.onlyBack) {
      piece.element.style.transformOrigin = from ? "50% 50%" : "0 0";
      move(piece.element, frames(rowSlide), (piece.slides || piece.right) && frames);
    }
    if (piece.back) {
      move(backOf(piece.element), places.map((now) => piece.onlyBack
        ? { transform: put(now.x - first.x, now.y - first.y, now.width / first.width, piece.lineOnly ? 1 : now.height / first.height), opacity: piece.lineOnly ? now.seen : 1 }
        : { transform: put(0, 0, now.width / first.width, now.height / first.height) }));
    }
  }
  // The sky behind it all is cut off at the bottom: its box moves up, and what is in it moves down as much.
  const sky = pageTop.querySelector(".top-sky");
  if (sky) {
    const down = heights.map((height) => ({ transform: put(0, heights[0] - height) }));
    move(sky, heights.map((height) => ({ transform: put(0, height - heights[0]) })));
    move(sky.querySelector("canvas"), down);
    move(backOf(sky), down); // the soft blend at the top
  }
  for (const step of steps) step.motion.effect = null; // moveTop() switches them on when they are needed
}

function makeSteps() {
  forgetSteps();
  try {
    makeAllSteps();
  } catch (error) {
    forgetSteps(); // a browser that can't do this: the top still shrinks, a little less smoothly
  }
  watchWords.takeRecords(); // the changes above were ours
  partNow = -1;
  moveTop();
}

// New words, such as the temperature or a company's name, have another size.
const watchWords = new MutationObserver(makeStepsSoon);
watchWords.observe(pageTop, { childList: true, characterData: true, subtree: true });
pageTop.addEventListener("load", makeStepsSoon, true); // a logo arrived
pageTop.addEventListener("toggle", moveTop, true); // "New here?" or the weather opened or closed
document.addEventListener("visibilitychange", function () {
  if (!document.hidden && !steps.length) makeStepsSoon();
});
lessMotion.addEventListener?.("change", makeStepsSoon);

// When someone slid the row of buttons sideways, it goes back from there as the top grows.
pageTop.querySelector("#topic-buttons")?.addEventListener("scroll", function () {
  if (gliding || partNow !== 1 || Math.abs(this.scrollLeft - rowSlide) < 1) return;
  rowSlide = this.scrollLeft;
  for (const step of steps) if (step.sliding) step.effect.setKeyframes(step.sliding(rowSlide));
}, { passive: true });

window.addEventListener("scroll", moveTop, { passive: true });
window.addEventListener("resize", measureIfNew);
lowNewsPage.addEventListener?.("change", measureTop);
if (report) {
  const watch = new ResizeObserver(measureIfNew);
  watch.observe(report);
  watch.observe(report.querySelector(".name-lines")); // the name can arrive later
}
document.fonts.ready.then(measureTop);
window.addEventListener("load", measureTop); // by then style.css is surely there
measureIfNew();

// On a phone the menu moves in between the logo and the corner, so it needs to know how
// wide the corner is. That changes when the weather loads.
if (corner) {
  new ResizeObserver(function () {
    const width = corner.offsetWidth + "px";
    if (pageTop.style.getPropertyValue("--corner-width") === width) return;
    pageTop.style.setProperty("--corner-width", width);
    makeStepsSoon();
  }).observe(corner);
}


// ---------- ONE ROW THAT STAYS ----------
// On every device, only two slim things stay at the top while you scroll: the small top, and one row
// under it: the name of the list you are in, with its Edit button. "part" is the list it belongs
// to. The browser itself keeps the row there ("sticky" in style.css) and lets the next list push it
// out, so that is as smooth as the scrolling. This only gives the row its slim look, with extra
// space under it, so nothing on the page jumps. "wide": on a computer the row with everything beside
// the name sticks, because the browser keeps the name inside that one.
const rowHeight = 46; // about as tall as in style.css
const partsWithRow = [];

function keepRowAtTop(name, part, wide = name) {
  partsWithRow.push(part);
  let row, under; // under: how far the row is from the start of the list
  const start = () => part.getBoundingClientRect().top + under;
  const look = function () {
    const stay = start() < smallTop - 1;
    if (stay === row.classList.contains("stays")) return;
    // What comes after the row must not move, so the space under it makes up for the slim look.
    let after = row;
    do {
      while (!after.nextElementSibling) after = after.parentElement;
      after = after.nextElementSibling;
    } while (!after.getClientRects().length && part.contains(after));
    const place = () => after.getBoundingClientRect().top - part.getBoundingClientRect().top;
    const was = place();
    row.style.marginBottom = "";
    row.classList.toggle("stays", stay);
    if (!stay) return;
    row.style.marginBottom = "100px"; // more than enough, and then less by what is too much
    row.style.marginBottom = Math.max(0, 100 - (place() - was)) + "px";
  };
  const measure = function () { // also when a phone is turned
    if (row) {
      row.classList.remove("sticks", "stays");
      row.style.marginBottom = "";
    }
    row = getComputedStyle(wide).display === "contents" ? name : wide;
    under = row.getBoundingClientRect().top - part.getBoundingClientRect().top;
    row.classList.add("sticks");
    look();
  };
  measure();
  addEventListener("scroll", look, { passive: true });
  addEventListener("resize", measure);
  addEventListener("load", measure);
  // A line above the name can arrive later.
  new ResizeObserver(function () { if (!row.classList.contains("stays")) measure(); }).observe(part);
  // Edit opens at the start of the list, so go there.
  name.addEventListener("click", function (event) {
    if (!event.target.closest("button") || !row.classList.contains("stays")) return;
    scrollTo(0, scrollY + start() - smallTop - 8);
  });
}


// ---------- TYPING ON A PHONE ----------
// A phone's keyboard covers half of the screen, and the phone then moves the page by itself,
// again and again. This keeps the page still: one tap on a search box brings it right under
// the top, so there is room for the matches, and after that only a finger moves the page.
//
// Sideways, only a strip about as tall as one button is left above the keyboard. So there
// the box goes into that strip while someone types, with the matches beside it, and the top
// of the page waits until they are done. The page itself doesn't move at all.
// style.css has the look, under "typing-sideways".
function isSideways() {
  const sideways = screen.orientation ? screen.orientation.type.startsWith("landscape") : matchMedia("(orientation: landscape)").matches;
  return sideways && Math.min(screen.width, screen.height) < 500; // a phone, not a tablet
}

// Every other box, such as Amount: sideways the top would cover it, so the top waits too.
document.addEventListener("focusin", function (event) {
  const box = event.target.closest("main input:not([type=date]), main select, .news-page .tools input");
  document.body.classList.toggle("no-top", Boolean(box) && matchMedia("(pointer: coarse)").matches && isSideways());
});
document.addEventListener("focusout", function (event) {
  if (!event.relatedTarget) document.body.classList.remove("no-top");
});

// input: the box people type in. list: the matches that show under it.
function typeCalmly(input, list) {
  if (!matchMedia("(pointer: coarse)").matches) return; // a computer has no keyboard on the screen
  const area = list.parentElement; // the box and its matches together
  let startX = 0;
  let startY = 0;

  function useStrip(yes) {
    area.classList.toggle("strip", yes);
    document.body.classList.toggle("typing-sideways", yes);
    fitList();
  }

  input.addEventListener("touchstart", function (event) {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });

  input.addEventListener("touchend", function (event) {
    const end = event.changedTouches[0];
    const slid = Math.abs(end.clientX - startX) + Math.abs(end.clientY - startY) > 10;
    if (slid || document.activeElement === input) return;
    event.preventDefault(); // or the phone moves the page its own way
    if (isSideways()) {
      useStrip(true);
      input.focus({ preventScroll: true });
      return;
    }
    input.focus({ preventScroll: true });
    if (input.closest(".top")) return; // the top is always in sight
    const space = input.closest("label") ? 34 : 18; // a box with a word above it needs more
    // In a list, the row that stays at the top needs room too.
    const under = partsWithRow.some(function (part) { return part.contains(input); }) ? rowHeight : 0;
    const goal = window.scrollY + input.getBoundingClientRect().top - smallTop - under - space;
    window.scrollTo({ top: Math.max(0, goal), behavior: lessMotion.matches ? "auto" : "smooth" });
  });

  // Pressing a match or its plus keeps the keyboard and the strip, so you can add more.
  list.addEventListener("mousedown", function (event) {
    if (area.classList.contains("strip")) event.preventDefault();
  });
  input.addEventListener("blur", function () {
    setTimeout(function () {
      if (document.activeElement !== input) useStrip(false);
    }, 200); // first let the tap that closed the keyboard do its work
  });
  screen.orientation?.addEventListener("change", function () {
    if (document.activeElement === input) useStrip(isSideways());
  });

  // The matches end above the keyboard and the small bar on top of it. If there are more,
  // the list scrolls inside.
  const seen = window.visualViewport;
  function fitList() {
    if (area.classList.contains("strip")) list.style.maxHeight = "";
    if (list.hidden || !seen || area.classList.contains("strip")) return;
    const room = seen.offsetTop + seen.height - list.getBoundingClientRect().top - 60;
    list.style.maxHeight = Math.min(420, Math.max(120, room)) + "px";
  }
  seen?.addEventListener("resize", fitList);
  window.addEventListener("scroll", fitList, { passive: true });
  new MutationObserver(fitList).observe(list, { attributes: true, attributeFilter: ["hidden"] });
}


// ---------- "NEW HERE?" ----------
// Closes the small panel when you click somewhere else or press Escape.
const intro = document.querySelector(".intro");
if (intro) {
  document.addEventListener("click", function (event) {
    if (!intro.contains(event.target)) intro.open = false;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !intro.open) return;
    intro.open = false;
    intro.querySelector("summary").focus();
  });
}


// ---------- NOTHING JUMPS WHILE THE PAGE LOADS ----------
// This moment comes when every file has run and the page has all its parts. Until then
// style.css keeps the page out of sight.
document.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("ready");
});


// ---------- BACK TO THE SAME PLACE ----------
// Stocks, ETFs and GICs remember how far you had scrolled, on the page and inside the lists.
// When you come back with Back, you see the same place again. Many browsers do this by
// themselves, but not always, and never for the lists.
if (document.querySelector(".tools")) {
  const placeName = "place " + (location.pathname === "/" ? "/stocks" : location.pathname);

  window.addEventListener("pagehide", function () {
    const lists = [...document.querySelectorAll(".cards")].map(function (list) { return list.scrollTop; });
    try {
      sessionStorage.setItem(placeName, JSON.stringify({ page: window.scrollY, lists: lists }));
    } catch (error) {
      // Then you start at the top.
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    if (performance.getEntriesByType("navigation")[0]?.type !== "back_forward") return;
    try {
      const place = JSON.parse(sessionStorage.getItem(placeName));
      document.querySelectorAll(".cards").forEach(function (list, number) {
        list.scrollTop = place.lists[number] || 0;
      });
      window.scrollTo(0, place.page);
    } catch (error) {
      // Nothing was remembered, so you start at the top.
    }
  });
}


// ---------- ALWAYS THE NEWEST PAGE ----------
// Browsers keep a page for up to 10 minutes, so right after an update one page could
// be new and another one old. This asks the website for the page again. If the code
// after "style.css?v=" is different, it opens the new page once.
async function checkForNewPage() {
  const started = Date.now();
  const codeOf = function (text) { return (text.match(/style\.css\?v=(\w+)/) || [])[1]; };
  const answer = await fetch(location.pathname, { cache: "no-cache" });
  if (!answer.ok) return;
  const newest = codeOf(await answer.text());
  const mine = codeOf(document.querySelector("link[rel=stylesheet]").getAttribute("href"));
  const note = "opened " + location.pathname; // so it can't go round in circles
  if (!newest || newest === mine || sessionStorage.getItem(note) === newest) return;
  if (Date.now() - started > 3000) return; // you may be reading by now, so don't interrupt
  sessionStorage.setItem(note, newest);
  location.reload();
}
checkForNewPage().catch(function () {
  // No connection, or the browser doesn't allow it. The page works as it is.
});


// ---------- COUNTING VISITS ----------
// Coming here after being away for 30 minutes or more is one visit, also when the tab was still
// open. Moving between pages or refreshing is not a new visit. Only the word "visit" and the kind of
// device are sent, such as "visit phone", to the small program in the folder "counter". The first
// time, "new" is added, so each device is counted once. The time you were last here stays in your browser.
const counterAddress = "https://letmecheck-counter.letmecheck.workers.dev/"; // my-lists.js uses it too
const newVisitAfter = 30 * 60 * 1000;

// A browser that keeps nothing only counts someone who comes from somewhere else.
let lastHere = document.referrer.startsWith(location.origin) ? Date.now() : 0;

// A browser can't say if a computer is a laptop or a desktop. An iPad says that it is a Mac, but
// a Mac has no touch screen.
function deviceKind() {
  const browser = navigator.userAgent;
  if (/iPhone|iPod|Android.*Mobile/.test(browser)) return "phone";
  if (/iPad|Android/.test(browser)) return "tablet";
  const touch = navigator.maxTouchPoints > 1 && (/Macintosh/.test(browser) || matchMedia("(pointer: coarse)").matches);
  if (!touch) return "computer";
  return Math.min(screen.width, screen.height) < 600 ? "phone" : "tablet"; // a phone can ask for the computer version
}

function sendVisit() {
  let isNew = false;
  try {
    isNew = !localStorage.getItem("device-counted");
    if (isNew) localStorage.setItem("device-counted", "yes");
  } catch (error) {
    // A browser that keeps nothing would be new every time, so it only counts as a visit.
    isNew = false;
  }
  navigator.sendBeacon(counterAddress, JSON.stringify("visit " + deviceKind() + (isNew ? " new" : "")));
}

function noteVisit() {
  // Not while testing: only on the real website, and not for a browser run by a program.
  if (location.hostname !== "letmecheck.ca" || navigator.webdriver) return;
  try {
    lastHere = Number(localStorage.getItem("last-here"));
    localStorage.setItem("last-here", Date.now());
  } catch (error) {
    // Then lastHere above is used.
  }
  // A page that a browser loads early, before you open it, waits until you see it.
  if (document.visibilityState === "visible" && Date.now() - lastHere >= newVisitAfter) {
    sendVisit();
  }
  lastHere = Date.now();
}
if (document.visibilityState === "visible") noteVisit();
document.addEventListener("visibilitychange", noteVisit); // leaving saves the time, coming back checks it

// Cloudflare counts how often each page is opened, from which country and on what kind of
// device. It uses no cookies and doesn't say who you are. The owner sees the numbers in
// Cloudflare, under Web Analytics. The code below is not a secret: every visitor's browser gets it.
// It starts after everything else has loaded, so the page never waits for it.
window.addEventListener("load", function () {
  // Not while testing: only on the real website, and not for a browser run by a program.
  if (location.hostname !== "letmecheck.ca" || navigator.webdriver) return;
  const counter = make("script");
  counter.type = "module";
  counter.src = "https://static.cloudflareinsights.com/beacon.min.js";
  counter.dataset.cfBeacon = JSON.stringify({ token: "3e538faaa3994b5ca09cd8c321352c25" });
  document.body.append(counter);
});

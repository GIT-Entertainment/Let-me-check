// The Earnings, Dividends and Interest buttons on the page of one stock, ETF or GIC.
// The numbers come straight from TradingView's own boxes, so they are never typed in
// here and can't get old. Words around them explain what each number means.


// ---------- 1. WHOSE NUMBERS ARE THESE? ----------
// For a stock it is the company itself. For an ETF's earnings and for a GIC it is the
// company behind it. companyStocks in lists.js says where that company's stock trades.
function companyBehind() {
  if (type === "stock") return { name: knownName() || symbol, stock: exactSymbol() };
  let title = "";
  if (gic) title = Object.hasOwn(banks, gic.bank) ? banks[gic.bank] : "";
  else title = wikipediaPages[id] || fundCompanies[(knownName() || "").split(" ")[0]] || "";
  const known = Object.hasOwn(companyStocks, title) ? companyStocks[title] : null;
  if (known) return { name: known.name, stock: known.stock, owns: known.owns };
  return { name: title.replace(/^The /, "") || (gic ? gic.bank : ""), stock: "" };
}


// ---------- 2. THE NUMBERS ----------
// The next earnings day, the profit per share and the price.
// On a wide screen it all fits. On a phone it is split in two: the logo and names at the
// top stay still, and only the numbers under them slide sideways.
function quickNumbers(stock) {
  const box = make("div");
  box.className = "box quick";
  let split = null;
  // This also runs when a phone is turned.
  new ResizeObserver(function () {
    if (box.clientWidth === 0 || split === box.clientWidth < 560) return;
    split = box.clientWidth < 560;
    box.classList.toggle("split", split);
    if (split) box.replaceChildren(...stillAndSliding(stock));
    else showWidget(box, "symbol-info", { symbol: stock });
  }).observe(box);
  return box;
}

// Two copies of the same TradingView box: we show only the top of the first one and only
// the bottom of the second one. TradingView makes its frame as tall as what is inside, and
// the part from the price down is always equally tall. So the rest is the top part, also
// when a long name needs more lines.
function stillAndSliding(stock) {
  const priceDown = 154; // the height from the price down, when the box is narrow
  const priceDownWide = 140; // the same in the wide box that slides

  const still = make("div");
  still.className = "still";
  const top = make("div");
  still.append(top);
  showWidget(top, "symbol-info", { symbol: stock });
  whenSized(top, function (height) {
    still.style.height = height - priceDown + "px";
  });

  const slides = make("div");
  slides.className = "slides";
  slides.tabIndex = 0; // lets people who use a keyboard slide it
  slides.setAttribute("role", "region");
  slides.setAttribute("aria-label", "Price and main numbers from TradingView");
  const numbers = make("div");
  if (hasExtraPrice(stock)) numbers.className = "with-extra-price";
  slides.append(numbers);
  showWidget(numbers, "symbol-info", { symbol: stock });
  whenSized(numbers, function (height) {
    numbers.firstElementChild.style.top = priceDownWide - height + "px";
  });
  addSlideBar(slides);
  return [still, slides];
}

// Calls "use" with the height of the TradingView frame in a box, each time it changes.
function whenSized(box, use) {
  box.addEventListener("load", function (event) {
    const frame = event.target;
    if (frame.tagName !== "IFRAME") return;
    new ResizeObserver(function () {
      if (frame.offsetHeight > 0) use(frame.offsetHeight);
    }).observe(frame);
  }, true);
}

// Before and after US trading hours, TradingView adds a second price to the row, so the
// row needs more room. That is 4:00 to 9:30 AM and 4:00 to 8:00 PM in New York,
// and from 1:00 PM on days when the market closes early.
function hasExtraPrice(stock) {
  if (stock.startsWith("TSX")) return false;
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const minute = now.getHours() * 60 + now.getMinutes();
  const weekend = now.getDay() === 0 || now.getDay() === 6;
  return !weekend && (minute >= 240 && minute < 570 || minute >= 780 && minute < 1215);
}

// TradingView's table is long, so it sits in a small window that shows one part of it.
function tableWindow(stock, name) {
  const view = make("div");
  view.className = "box numbers";
  view.tabIndex = 0; // lets people who use a keyboard scroll it
  view.setAttribute("role", "region");
  view.setAttribute("aria-label", name + " numbers from TradingView");
  const table = make("div");
  view.append(table);
  showWidget(table, "financials", { symbol: stock, displayMode: "regular" });
  return view;
}

// Under Earnings the window starts at Income Statement. All numbers shows the rest. On a
// computer you can also scroll inside it. On a phone style.css turns that off, so that
// moving your finger up or down always moves the page.
function earningsTable(stock) {
  const view = tableWindow(stock, "Earnings");
  addSlideBar(view);
  function showPart() {
    view.scrollTop = 400;
  }
  requestAnimationFrame(showPart); // it can only scroll once it is on the page
  return [view, sizeButton(view, "numbers", showPart)];
}

// Under Dividends the window starts with only the dividend lines, which are at the bottom
// right of the table. All numbers shows the whole table, like under Earnings.
function dividendTable(stock) {
  const view = tableWindow(stock, "Dividend");
  view.classList.add("dividend-lines");
  addSlideBar(view);
  // style.css moves the table up to the right lines. So when it closes, nothing may stay scrolled.
  return [view, sizeButton(view, "numbers", function () {
    view.scrollTo(0, 0);
  })];
}

// Side by side on a computer, the two boxes under Dividends end at the same height.
// style.css keeps the payments box at least as tall as the numbers box. Here the numbers
// box grows if the payments box is taller. All payments doesn't change the numbers box.
function endLevel(numbers, payments) {
  const watcher = new ResizeObserver(function () {
    if (payments.classList.contains("expanded")) return;
    const button = payments.nextElementSibling;
    const tall = payments.offsetHeight + (button?.matches("button") ? button.offsetHeight : 0); // 0 if hidden
    const sideBySide = matchMedia("(min-width: 1000px)").matches;
    // 250 is the numbers box with its button, see .dividend-lines in style.css
    numbers.style.setProperty("--extra", (sideBySide ? Math.max(0, tall - 250) : 0) + "px");
  });
  watcher.observe(payments);
  if (payments.nextElementSibling?.matches("button")) watcher.observe(payments.nextElementSibling);
}

// The strip at the bottom of a table. "All numbers" shows the whole table, and
// "Fewer numbers" goes back to the size it started with. It hides when everything fits.
function sizeButton(view, what, whenSmaller) {
  const button = make("button", "All " + what);
  button.type = "button";
  button.hidden = true;
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", function () {
    const place = button.getBoundingClientRect().top;
    const expanded = view.classList.toggle("expanded");
    button.textContent = (expanded ? "Fewer " : "All ") + what;
    button.setAttribute("aria-expanded", expanded);
    if (expanded) return;
    whenSmaller();
    // The page got shorter, so move it to keep the button where you pressed it.
    scrollBy({ top: button.getBoundingClientRect().top - place, behavior: "instant" });
  });
  // Looks again each time the size changes, such as when a phone is turned.
  new ResizeObserver(function () {
    if (view.classList.contains("expanded")) return;
    const inside = view.querySelector(".tradingview-widget-container, table");
    button.hidden = !inside || inside.offsetHeight <= view.clientHeight + 1;
  }).observe(view);
  return button;
}

// The table on the left and the meaning of its words on the right. On a phone the
// words go under the table. "above" goes on the right before the words, and "below" goes
// under the table on the left, or at the very end on a phone.
function sideBySide(table, words, note, above = [], below = []) {
  const list = make("ul");
  for (const [word, meaning] of words) {
    const item = make("li");
    item.append(make("strong", word + ": "), meaning);
    list.append(item);
  }
  const left = make("div");
  left.append(make("h3", "The latest numbers"), ...table);
  const right = make("div");
  right.append(...above, make("h3", "What the words mean"), list, make("p", note));
  const both = make("div");
  both.className = "side-by-side";
  both.append(left, right);
  if (below.length > 0) {
    const end = make("div");
    end.append(...below);
    both.append(end);
  }
  return both;
}


// ---------- 3. WHERE TO CHECK THEM ----------
// "NASDAQ:MSFT" is NASDAQ-MSFT in TradingView's web addresses.
function tradingViewPage(text, stock, page) {
  return outsideLink(text, "https://www.tradingview.com/symbols/" + stock.replace(":", "-") + "/" + page + "/");
}

// Companies must send their reports to the government, where anyone can read them.
function officialReports(stock, who) {
  if (stock.startsWith("TSX")) {
    return outsideLink("Official reports: search for " + who + " on SEDAR+, where Canadian companies must publish them", "https://www.sedarplus.ca/");
  }
  return outsideLink("Official reports from " + who + " on the website of the SEC, the US regulator",
    "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=" + encodeURIComponent(stock.split(":")[1].replace(".", "-")));
}


// ---------- 4. EARNINGS AND DIVIDENDS ----------
const dashNote = "A dash (\u2014) means TradingView has no number for it.";

// If you chose CAD or USD on a list page, this says that these numbers don't follow it.
// It gives back a list with one line, or an empty list when nothing needs saying.
function currencyLine(stock, hasPrice) {
  const currency = currencyOf(stock);
  if (!needsConverting(currency)) return [];
  const note = make("p", "You chose " + chosen.money + " as your currency, but the numbers here are not converted." + (hasPrice ? " The price is in " + currency + "." : ""));
  note.className = "notice";
  return [note];
}

function earningsParts() {
  const company = companyBehind();
  const who = company.name;
  const parts = [make("p", "An earnings report is where a company says how much money came in and how much was left as profit. Most companies publish one every 3 months.")];
  if (isFund) parts.push(make("p", "A fund is a basket of investments, so it has no earnings report of its own." + (company.stock ? " These numbers are for " + who + ", the company that runs this fund." : "")));
  if (gic && company.stock) parts.push(make("p", company.owns ? company.owns + " These numbers are for " + endDot(who) : "These numbers are for " + who + ", the company behind this GIC."));
  if (!company.stock) return [...parts, ...noStock(who, "earnings")];

  parts.push(
    ...currencyLine(company.stock, true),
    quickNumbers(company.stock),
    sideBySide(earningsTable(company.stock), [
      ["Upcoming earnings", "the day the next report is expected. The company can change it."],
      ["Total revenue", "all the money that came in, before paying any costs. For a bank, TradingView also counts interest before the bank pays its savers, so it is higher than the number the bank reports."],
      ["Net income", "the profit, which is what was left after paying every cost. A minus sign means a loss."],
      ["EPS", "short for earnings per share, which is the profit divided by the number of shares."],
      ["Net margin", "how much of every $100 of sales is left as profit. 20% means $20."],
      ["Market capitalization", "what the whole company is worth, which is the price of one share times the number of shares."],
      ["P/E ratio", "the share price compared with a year of profit per share. A high number means people pay a lot for each dollar of profit."],
      ["TTM", "the last 12 months."],
      ["FQ", "the last 3 months that were reported."],
      ["M, B and T", "million, billion and trillion."],
    ], dashNote),
    make("h3", "Look further"),
    tradingViewPage("Past results, one report at a time, on TradingView", company.stock, "financials-earnings"),
    officialReports(company.stock, who),
    newsLink("Latest news: " + who + " earnings", '"' + who + '" (earnings OR "quarterly results")'),
  );
  return parts;
}

function dividendParts(facts) {
  const company = isFund ? { name: knownName() || symbol + " ETF", stock: exactSymbol() } : companyBehind();
  const who = company.name;
  const parts = [make("p", isFund ?
    "A fund collects dividends and interest from what it holds, and pays them out to you. The payments are often called distributions." :
    "A dividend is money a company pays you for each share you own. Not every company pays one, and it can be raised, cut or stopped at any time.")];
  if (!company.stock) return [...parts, ...noStock(who, "dividend")];

  const numbers = dividendTable(company.stock);
  const payments = historyParts(facts.dividends);
  requestAnimationFrame(function () {
    endLevel(numbers[0], payments[1]); // [1] is the box, after its title
  });
  parts.push(
    ...currencyLine(company.stock, false),
    sideBySide(numbers, [
      ["Dividend yield", "what a year of payments adds up to, compared with the price. 2% means about $2 a year for every $100 of " + (isFund ? "the fund" : "stock") + "."],
      ...(isFund ? [] : [["Dividends per share (FY)", "what was paid for one share over the company's last full financial year. 0.00 means it paid no dividend that year."]]),
      ["Next or last payment amount", "what one " + (isFund ? "unit of the fund" : "share") + " gets in one payment."],
      ...(isFund ? [] : [["Dividend payout ratio", "how much of the profit is paid out. 40% means $40 of every $100 of profit."]]),
    ], dashNote + " The next payment date is often only on TradingView's own page, linked under Look further." + (isFund ? "" : " No dividend yield and 0.00 per share together mean the company pays no dividend."), payments, [
      make("h3", "Look further"),
      tradingViewPage("How often it pays, the next dates and past payments, on TradingView", company.stock, isFund ? "analysis" : "financials-dividends"),
      newsLink("Latest news: " + who + (isFund ? " distributions" : " dividend"), '"' + who + '" ' + (isFund ? "(distribution OR distributions)" : "dividend")),
    ]),
  );
  return parts;
}

// YES or NO, and under it a list of past payments that scrolls inside its own box.
// "known" is this one's part of dividends.js, or nothing if we have not checked it yet.
function historyParts(known) {
  const title = make("h3", "Dividends: ");
  const answer = make("span", !known ? "not confirmed yet" : known.pays ? "YES" : "NO");
  if (known) answer.className = known.pays ? "yes" : "no";
  title.append(answer);
  const box = make("div");
  box.className = "box history";
  if (!known) {
    box.append(make("p", "We haven't checked the past payments of this one yet. TradingView's page under Look further shows them."));
    return [title, box];
  }

  const day = function (date) {
    return new Date(date + "T12:00").toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
  };
  if (known.pays) {
    const table = make("table");
    const head = make("tr");
    head.append(make("th", "Date paid"), make("th", isFund ? "Per unit" : "Per share"));
    table.append(head);
    const today = new Date().toLocaleDateString("en-CA"); // such as 2026-12-31
    for (const [date, amount] of known.payments) {
      const row = make("tr");
      row.append(make("td", day(date) + (date > today ? " (coming up)" : "")),
        make("td", known.money === "JPY" ? "¥" + amount + " JPY" : // yen have no cents
          "$" + amount.toFixed(Math.max(2, String(amount).split(".")[1]?.length || 0)) + " " + known.money));
      table.append(row);
    }
    box.append(table);
    box.tabIndex = 0; // lets people who use a keyboard scroll it
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Past payments");
  } else {
    box.append(make("p", "No payments to show."));
  }

  const from = make("p", "From the announcements of ");
  from.className = "hint";
  from.append(outsideLink(known.source[0], known.source[1]).querySelector("a"), ". Checked " + day(known.checked) + ".");
  const button = sizeButton(box, "payments", function () { box.scrollTop = 0; });
  return [title, box, button, from, ...(known.note ? [make("p", known.note)] : [])];
}

// Some companies are private, so nobody outside gets to see these numbers.
function noStock(who, word) {
  return [
    make("p", (who ? "We know of no stock you can buy in " + who : "We don't know which company is behind this one") +
      ", so there are no " + word + " numbers to show. Private companies and credit unions don't have to publish them the same way."),
    newsLink("Search the news" + (who ? " for " + who + " " + word : ""), '"' + (who || knownName() || gic.bank) + '" ' + word),
  ];
}


// ---------- 5. INTEREST ----------
// Only for GICs, in place of Dividends. No official source has the past rates of each bank,
// so the table shows typical rates, and says so.

// American: what the FDIC, which protects bank savings, says a 1-year CD paid on average in
// the whole country. The last number it published in each year, and the newest one of all.
// The Canadian ones load by themselves, from the Bank of Canada.
const usInterest = {
  newest: "2026-12-01",
  rates: { 2026: 1.84, 2025: 1.63, 2024: 1.83, 2023: 1.86, 2022: 1.07, 2021: 0.13, 2020: 0.16, 2019: 0.48, 2018: 0.61, 2017: 0.29, 2016: 0.22 },
};

// The last rate of each year, from the Bank of Canada: { newest: "2026-12-23", rates: {...} }
async function canadianInterest() {
  const code = "V80691339"; // its name for the 1-year GIC rate
  const from = new Date().getFullYear() - 10 + "-12-01";
  const answer = await fetch("https://www.bankofcanada.ca/valet/observations/" + code + "/json?start_date=" + from);
  if (!answer.ok) throw new Error("The Bank of Canada did not answer.");
  const found = { newest: "", rates: {} };
  for (const week of (await answer.json()).observations) { // oldest first
    if (!week[code]?.v) continue;
    found.newest = week.d;
    found.rates[week.d.slice(0, 4)] = Number(week[code].v);
  }
  if (!found.newest) throw new Error("The Bank of Canada sent no rates.");
  return found;
}

function interestParts() {
  const checked = bankGics.find(function (one) { return one.bank === gic.bank; });
  const american = checked ? checked.currency === "USD" : gic.currency === "USD" && !usDollarBanks.includes(gic.bank);
  const product = american ? "CD" : "GIC";
  const rate = isBank ? (checked && isFresh(checked) ? checked.rate : null) : gic.rate;
  const example = rate === null ? "A rate of 3% means $30 a year for every $1,000." :
    "At " + rate.toFixed(2) + "%" + (isBank ? " (checked " + niceDate(new Date(checked.checked + "T12:00")) + ")" : "") + ", every $1,000 earns $" + (rate * 10).toFixed(2) + " in a year.";
  return [
    make("p", "Interest is what the bank pays you for leaving your money with it. " + example),
    make("p", "The table shows " + (american ? "the average of banks in the United States" : "what the big Canadian banks typically post") +
      ", not " + gic.bank + "'s own past rates. We know of no official list of those."),
    ...rateHistory(american, product),
  ];
}

// The table on the left and the meaning of the words on the right. On a phone the table comes first.
function rateHistory(american, product) {
  const box = make("div");
  box.className = "box history";
  box.append(make("p", "Loading the rates…"));
  const from = make("p");
  from.className = "hint";

  (american ? Promise.resolve(usInterest) : canadianInterest()).then(function (found) {
    const table = make("table");
    const head = make("tr");
    head.append(make("th", "Year end"), make("th", "Rate for 1 year"));
    table.append(head);
    const day = new Date(found.newest + "T12:00");
    const thisYear = String(new Date().getFullYear());
    const years = Object.keys(found.rates).sort().reverse().slice(0, 11); // this year and 10 full ones
    for (const year of years) {
      const row = make("tr");
      row.append(make("td", year + (year === thisYear ? " (so far)" : "")), make("td", found.rates[year].toFixed(2) + "%"));
      table.append(row);
    }
    box.replaceChildren(table);
    box.tabIndex = 0; // lets people who use a keyboard scroll it
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Typical rates of past years");
    box.after(sizeButton(box, "years", function () { box.scrollTop = 0; }));
    endWithWords(box, right, from);
    from.append("From the ", american ? "FDIC, through " : "",
      (american ? outsideLink("the Federal Reserve Bank of St. Louis", "https://fred.stlouisfed.org/series/NDR12MCD") :
        outsideLink("Bank of Canada", "https://www.bankofcanada.ca/rates/banking-and-financial-statistics/posted-interest-rates-offered-by-chartered-banks/")).querySelector("a"),
      ". Newest rate: " + (american ? day.toLocaleDateString("en-CA", { year: "numeric", month: "long" }) : niceDate(day)) + "." +
      (american ? " The FDIC changed how it works out the average in April 2021, so compare older years with care." : ""));
  }).catch(function () {
    box.replaceChildren(make("p", "The rates could not load. Check your internet connection, then refresh."));
  });

  const words = make("ul");
  for (const [word, meaning] of [
    ["Fixed rate", "the rate you get on the first day stays the same until the end, even if rates change."],
    ["When you are paid", "with most 1-year " + product + "s, you get all the interest at the end. Longer ones may pay it every year. Ask the bank before you start."],
    ["Compound interest", "the interest is added to your money, so the next year you earn interest on that too."],
    ...(american ? [["APY", "what you earn in a full year, with compound interest already counted."]] :
      [["Posted rate", "the rate a bank shows to everyone. It may offer you a better one if you ask."]]),
    ["Why rates move", "banks mostly follow the key interest rate of the " + (american ? "Federal Reserve, the American central bank." : "Bank of Canada.")],
    ["Tax", "interest usually counts as income" + (american ? "." : ", unless your GIC is inside a TFSA, RRSP or another registered account.")],
  ]) {
    const item = make("li");
    item.append(make("strong", word + ": "), meaning);
    words.append(item);
  }
  const left = make("div");
  left.append(make("h3", "Typical 1-year " + product + " rates"), box);
  const right = make("div");
  right.append(make("h3", "What the words mean"), words,
    newsLink("Latest news: " + product + " rates", american ? '"CD rates"' : '"GIC rates" Canada'));
  const both = make("div");
  both.className = "side-by-side";
  both.append(left, right);
  return [both, from];
}

// Side by side on a computer, the table ends level with the last line on the right. It shows
// as many whole years as fit there, and the rows share the room that is left.
function endWithWords(box, right, from) {
  const rows = box.querySelectorAll("tr").length;
  const strip = 44; // the All years button
  const smallest = 42; // the least height for a row
  new ResizeObserver(function () {
    if (box.classList.contains("expanded")) return;
    const sideBySide = matchMedia("(min-width: 1000px)").matches;
    box.classList.toggle("level", sideBySide);
    // Where the rates come from: right under the table on a phone, under both parts on a computer.
    if (sideBySide) right.parentElement.after(from);
    else box.parentElement.append(from);
    if (!sideBySide) return;
    const room = right.lastElementChild.getBoundingClientRect().bottom - box.getBoundingClientRect().top;
    const allFit = rows * smallest + 2 <= room; // 2 for the lines around the table
    const tall = allFit ? room : room - strip;
    const seen = allFit ? rows : Math.floor((tall - 1) / smallest);
    box.style.setProperty("--tall", tall + "px");
    box.style.setProperty("--row", (tall - (allFit ? 2 : 1)) / seen + "px");
  }).observe(right);
}

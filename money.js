// The Earnings and Dividends buttons on the page of one stock, ETF or GIC.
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
function quickNumbers(stock) {
  const box = make("div");
  box.className = "box quick";
  showWidget(box, "symbol-info", { symbol: stock });
  return box;
}

// TradingView's table is long, so it sits in a small window that starts at the right
// part. You can scroll inside it, or drag its bottom line down, to see the rest.
// Each part's place: how far down, and on which side when the window is narrow.
const tableParts = { Earnings: { down: 400, right: false }, Dividends: { down: 704, right: true } };

function numbersTable(stock, name) {
  const view = make("div");
  view.className = "box numbers";
  view.tabIndex = 0; // lets people who use a keyboard scroll it
  view.setAttribute("role", "region");
  view.setAttribute("aria-label", name + " numbers from TradingView");
  const table = make("div");
  view.append(table);
  showWidget(table, "financials", { symbol: stock, displayMode: "regular" });
  // It can only scroll once it is on the page.
  requestAnimationFrame(function () {
    view.scrollTop = tableParts[name].down;
    view.scrollLeft = tableParts[name].right ? view.scrollWidth : 0;
  });
  return [view, bottomLine(view)];
}

// The line under the window. Drag it down to make the window taller, until all the
// numbers show, and up again until the window is back at the size it started with.
function bottomLine(view) {
  const line = make("div");
  line.className = "bottom-line";
  line.tabIndex = 0;
  line.setAttribute("role", "separator");
  line.setAttribute("aria-orientation", "horizontal");
  line.setAttribute("aria-label", "Size of the numbers box. Drag, or press the up and down arrow keys.");

  let smallest = 0; // the size it starts with, which style.css decides
  let tallest = 0;  // the size that shows all the numbers
  function measure() {
    const now = view.style.flexBasis;
    const place = scrollY; // the page must not jump while we look
    view.style.flexBasis = "";
    smallest = view.offsetHeight;
    view.style.flexBasis = now;
    view.offsetHeight; // makes the browser put the page back to its full length first
    scrollTo({ top: place, behavior: "instant" });
    tallest = Math.max(smallest, view.firstChild.offsetHeight + view.offsetHeight - view.clientHeight);
  }
  function resize(height) {
    const size = Math.round(Math.min(tallest, Math.max(smallest, height)));
    view.style.flexBasis = size === smallest ? "" : size + "px";
    line.setAttribute("aria-valuemin", smallest);
    line.setAttribute("aria-valuemax", tallest);
    line.setAttribute("aria-valuenow", size);
  }

  line.addEventListener("pointerdown", function (event) {
    if (event.button !== 0) return;
    event.preventDefault();
    line.setPointerCapture(event.pointerId); // keeps the drag going over TradingView's box
    line.classList.add("dragging");
    measure();
    const startHeight = view.offsetHeight;
    const startPlace = event.clientY + scrollY;
    let finger = event.clientY;
    let dragging = true;

    function move(event) { finger = event.clientY; }
    function follow() { resize(startHeight + finger + scrollY - startPlace); }
    function stop() {
      dragging = false;
      follow(); // a quick drag can end before the last picture was drawn
      line.classList.remove("dragging");
      line.removeEventListener("pointermove", move);
    }
    line.addEventListener("pointermove", move);
    line.addEventListener("lostpointercapture", stop, { once: true });

    // Near the bottom of the screen the page moves along, so you can keep dragging.
    requestAnimationFrame(function draw() {
      if (!dragging) return;
      if (finger > innerHeight - 40 && view.offsetHeight < tallest) scrollBy({ top: 8, behavior: "instant" });
      follow();
      requestAnimationFrame(draw);
    });
  });

  line.addEventListener("keydown", function (event) {
    const step = { ArrowDown: 40, ArrowUp: -40, End: 9999, Home: -9999 }[event.key];
    if (!step) return;
    event.preventDefault();
    measure();
    resize(view.offsetHeight + step);
  });
  return line;
}

// The table on the left and the meaning of its words on the right. On a phone the
// words go under the table.
function sideBySide(tip, table, words, note) {
  const list = make("ul");
  for (const [word, meaning] of words) {
    const item = make("li");
    item.append(make("strong", word + ": "), meaning);
    list.append(item);
  }
  const left = make("div");
  left.append(make("h3", "The latest numbers"), make("p", tip), ...table);
  const right = make("div");
  right.append(make("h3", "What the words mean"), list, make("p", note));
  const both = make("div");
  both.className = "side-by-side";
  both.append(left, right);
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


// ---------- 4. THE TWO SECTIONS ----------
const dashNote = "A dash (\u2014) means TradingView has no number for it.";

function earningsParts() {
  const company = companyBehind();
  const who = company.name;
  const parts = [make("p", "An earnings report is where a company says how much money came in and how much was left as profit. Most companies publish one every 3 months.")];
  if (isFund) parts.push(make("p", "A fund is a basket of investments, so it has no earnings report of its own." + (company.stock ? " These numbers are for " + who + ", the company that runs this fund." : "")));
  if (gic && company.stock) parts.push(make("p", company.owns ? company.owns + " These numbers are for " + who + "." : "These numbers are for " + who + ", the company behind this GIC."));
  if (!company.stock) return [...parts, ...noStock(who, "earnings")];

  parts.push(
    quickNumbers(company.stock),
    sideBySide("The box starts at Income Statement. Scroll inside it, or drag its bottom line down, to see the rest.", numbersTable(company.stock, "Earnings"), [
      ["Upcoming earnings", "the day the next report is expected. The company can change it."],
      ["Total revenue", "all the money that came in, before paying any costs. For a bank, TradingView also counts interest before the bank pays its savers, so it is higher than the number the bank reports."],
      ["Net income", "the profit: what was left after paying every cost. A minus sign means a loss."],
      ["EPS", "short for earnings per share: the profit divided by the number of shares."],
      ["Net margin", "how much of every $100 of sales is left as profit. 20% means $20."],
      ["Market capitalization", "what the whole company is worth: the price of one share times the number of shares."],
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

function dividendParts() {
  const company = isFund ? { name: knownName() || symbol + " ETF", stock: exactSymbol() } : companyBehind();
  const who = company.name;
  const parts = [make("p", isFund ?
    "A fund collects dividends and interest from what it holds, and pays them out to you. The payments are often called distributions." :
    "A dividend is money a company pays you for each share you own. Not every company pays one, and it can be raised, cut or stopped at any time.")];
  if (gic) {
    parts.push(make("p", "A GIC pays interest, not dividends. " + (company.stock ?
      (company.owns ? company.owns + " " : "") + "These numbers are for people who own shares of " + who + "." : "")));
  }
  if (!company.stock) return [...parts, ...noStock(who, "dividend")];

  parts.push(
    sideBySide("Look under Dividends. Scroll inside the box, or drag its bottom line down, to see the rest.", numbersTable(company.stock, "Dividends"), [
      ["Dividend yield", "what a year of payments adds up to, compared with the price. 2% means about $2 a year for every $100 of " + (isFund ? "the fund" : "stock") + "."],
      ...(isFund ? [] : [["Dividends per share (FY)", "what was paid for one share over the company's last full financial year. 0.00 means it paid no dividend that year."]]),
      ["Next or last payment amount", "what one " + (isFund ? "unit of the fund" : "share") + " gets in one payment."],
      ...(isFund ? [] : [["Dividend payout ratio", "how much of the profit is paid out. 40% means $40 of every $100 of profit."]]),
    ], dashNote + " The next payment date is often only on TradingView's own page, linked below." + (isFund ? "" : " No dividend yield and 0.00 per share together mean the company pays no dividend.")),
    ...historyParts(company.stock),
    make("h3", "Look further"),
    tradingViewPage("How often it pays, the next dates and past payments, on TradingView", company.stock, isFund ? "analysis" : "financials-dividends"),
    newsLink("Latest news: " + who + (isFund ? " distributions" : " dividend"), '"' + who + '" ' + (isFund ? "(distribution OR distributions)" : "dividend")),
  );
  return parts;
}

// YES or NO, and under it a list of past payments that scrolls inside its own box.
// The payments are in dividends.js.
function historyParts(stock) {
  const known = Object.hasOwn(dividendHistory, stock) ? dividendHistory[stock] : null;
  const title = make("h3", "Dividends: ");
  const answer = make("span", !known ? "not confirmed yet" : known.pays ? "YES" : "NO");
  if (known) answer.className = known.pays ? "yes" : "no";
  title.append(answer);
  if (!known) {
    return [title, make("p", "We haven't checked the past payments of this one yet. TradingView's page below shows them.")];
  }

  const day = function (date) {
    return new Date(date + "T12:00").toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
  };
  const box = make("div");
  box.className = "box history";
  if (known.pays) {
    const table = make("table");
    const head = make("tr");
    head.append(make("th", "Date paid"), make("th", isFund ? "Per unit" : "Per share"));
    table.append(head);
    const today = new Date().toLocaleDateString("en-CA"); // such as 2026-12-31
    for (const [date, amount] of known.payments) {
      const row = make("tr");
      row.append(make("td", day(date) + (date > today ? " (coming up)" : "")),
        make("td", "$" + amount.toFixed(Math.max(2, String(amount).split(".")[1]?.length || 0)) + " " + known.money));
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
  return [title, ...(known.note ? [make("p", known.note)] : []), box, from];
}

// Some companies are private, so nobody outside gets to see these numbers.
function noStock(who, word) {
  return [
    make("p", (who ? "We know of no stock you can buy in " + who : "We don't know which company is behind this one") +
      ", so there are no " + word + " numbers to show. Private companies and credit unions don't have to publish them the same way."),
    newsLink("Search the news" + (who ? " for " + who + " " + word : ""), '"' + (who || knownName() || gic.bank) + '" ' + word),
  ];
}

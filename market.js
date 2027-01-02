// The page of a whole market: markets/canada and markets/united-states. It looks and works like the
// page of a company, and uses the same graph and news (info.js, news.js). make-pages.js makes the
// two pages from info.html and adds this file to them. Facts only, no opinions.

// Each one is known by the symbol of its graph. "fund" is the fund whose official numbers tell
// what is inside the index. TradingView doesn't let other websites show the S&P 500 itself, so the
// page of the United States shows SPY, a large fund that follows it.
// (Not "markets": market-hours.js has that name, and both files load on the same page.)
const marketPages = {
  "TSX:TSX": {
    page: "markets/canada", button: "Canada", flag: "flag-cad.svg", name: "Canadian stock market",
    line: "S&P/TSX Composite index · Toronto",
    note: "The number below is the index itself. It is counted in points, not in dollars.",
    index: "S&P/TSX Composite", fund: "TSX:XIC", list: "TSX", news: "canada",
    about: ["The S&P/TSX Composite is the best-known measure of the Canadian stock market. It follows large companies on the Toronto Stock Exchange, such as banks, energy companies and mines.",
      "When it goes up, those companies together became worth more. A big company moves it more than a small one."],
    facts: [["Open", "Monday to Friday, 9:30 a.m. to 4 p.m. Toronto time, except on holidays"], ["Measured in", "points"], ["Where", "Toronto Stock Exchange (TSX)"]],
    title: "Canadian stock market today: TSX graph and news | Let Me Check",
    description: "See how the Canadian stock market moved today: the S&P/TSX graph, the biggest companies in it and the latest news, in plain words.",
  },
  "AMEX:SPY": {
    page: "markets/united-states", button: "United States", flag: "flag-usd.svg", name: "US stock market",
    line: "S&P 500, shown through the fund SPY · United States",
    note: "The price below is of SPY in USD, a large fund that follows the S&P 500. It is not the index itself.",
    index: "S&P 500", fund: "AMEX:SPY", list: "US", news: "",
    about: ["The S&P 500 is the best-known measure of the US stock market. It follows about 500 large American companies, on the New York Stock Exchange and Nasdaq.",
      "When it goes up, those companies together became worth more. A big company moves it more than a small one."],
    facts: [["Open", "Monday to Friday, 9:30 a.m. to 4 p.m. Toronto time, except on holidays"], ["Measured in", "points. SPY, the fund in the graph, has a price in US dollars"], ["Where", "New York Stock Exchange and Nasdaq"]],
    title: "US stock market today: S&P 500 graph and news | Let Me Check",
    description: "See how the US stock market moved today: a graph of the S&P 500 through the fund SPY, the biggest companies in it and the latest news, in plain words.",
  },
};

// info.js starts this in place of the parts for a company.
function showMarket() {
  const market = marketPages[id];
  find("menu-news").setAttribute("aria-current", "page");
  chosen.money = ""; // an index has no currency, so nothing is converted here

  // The two buttons at the top go from one market to the other.
  find("topic-buttons").setAttribute("role", "group");
  find("topic-buttons").setAttribute("aria-label", "Which market");
  find("topic-buttons").replaceChildren(...Object.keys(marketPages).map(function (one) {
    const button = make("button", marketPages[one].button);
    button.type = "button";
    const flag = make("img");
    flag.src = marketPages[one].flag;
    flag.alt = ""; // the word beside it already says which country
    button.prepend(flag);
    button.setAttribute("aria-pressed", one === id);
    button.addEventListener("click", function () {
      if (one !== id) location.replace(marketPages[one].page); // so Back still goes to where you came from
    });
    return button;
  }));

  showName(market.name);
  find("company").textContent = market.line;
  find("currency-note").textContent = market.note;
  find("short-line").textContent = market.index;

  priceBox = addBox("Price over time");
  showNews();
  showPeriods(id);
  // For one market, today is what people come for.
  [...document.querySelectorAll(".periods button")].find(function (button) { return button.textContent === "1 day"; }).click();
  pickedPeriod = "";

  showActive(market);
  showBiggest(market);

  const about = addBox("What this market is");
  about.className = "box fit";
  about.append(...market.about.map(function (text) { return make("p", text); }));
  const list = make("ul");
  for (const [name, text] of market.facts) {
    const item = make("li");
    item.append(make("strong", name + ": "), text);
    list.append(item);
  }
  about.append(list);
}

// The companies that traded most, and the biggest moves. A click opens our own page about
// the company: TradingView adds its symbol to the address, and info.js reads it.
function showActive(market) {
  const box = addBox("Most traded and biggest moves today");
  box.classList.add("active-box");
  showWidget(box, "hotlists", {
    exchange: market.list, dateRange: "1D", showChart: false, showSymbolLogo: true, showFloatingTooltip: false,
    largeChartUrl: "https://letmecheck.ca/info.html",
  }, "Loading companies…");
}

// The biggest companies in the index, from the official numbers of a fund that follows it.
function showBiggest(market) {
  const known = trustedNumbers(market.fund);
  if (!known || !known.holdings) return; // checked too long ago, so not shown
  const symbolOfFund = market.fund.split(":")[1];
  const box = addBox("Biggest companies in it");
  box.className = "box fit fund-table";
  const table = makeTable([["Company", "Part"], ...known.holdings.map(function ([name, part]) { return [name, part.toFixed(1) + "%"]; })]);
  [...table.querySelectorAll("td:first-child")].forEach(function (cell) {
    const page = pageOfCompany(cell.textContent, market.fund.startsWith("TSX"));
    if (!page) return;
    const link = make("a", cell.textContent);
    link.href = page;
    cell.replaceChildren(link);
  });
  const from = make("p", "8% means $8 of every $100. From " + symbolOfFund + ", a fund that follows this index, on " + shortDay(known.held) + ". ");
  from.className = "hint";
  from.append(outsideLink("Source: " + known.source[0], known.source[1]).querySelector("a"));
  box.append(table, from);
}

// The address of our own page about a company, or "" if it has none.
function pageOfCompany(name, canadian) {
  const found = Object.keys(ownPages).filter(function (one) {
    return ownPages[one].startsWith("stocks/") && plainName(companyName(one)) === plainName(name);
  });
  const best = found.find(function (one) { return one.startsWith("TSX") === canadian; }) || found[0];
  return best ? ownPages[best] : "";
}

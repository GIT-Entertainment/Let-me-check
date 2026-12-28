// The section under the graph on the page of a stock or an ETF: "Key ratios and risk".
// It is closed until you open it, and its numbers only load then. The pin keeps it open for
// you on every stock and ETF page. That choice is saved in your own browser.
//
// The numbers come straight from TradingView's own table, so they can't get old here. Each
// list is made of small windows on that table, in the right place. The words are ours. They only
// explain the numbers, and never say if you should buy.

// Each list: its title, its lines, and what the words mean. ["left", 271, 3] means three lines
// from the left column of TradingView's table, and the first one is 271px down.
const priceLines = ["right", 575, 4];
const priceWords = [
  ["Average volume (10 day)", "how many are bought and sold on a normal day. With a low number, it can be harder to sell quickly at a fair price."],
  ["1-Year beta", "how the price moved compared with the whole market in the past year. 1 is about the same, 2 is about twice as much, and near 0 means it hardly followed the market. Other websites may count more years, so their beta can differ."],
  ["52 Week high and low", "the highest and lowest price of the past year. The further apart they are, the more the price moved."],
];

const ratioLists = [
  {
    title: "Key numbers",
    lines: [["left", 199, 1], ["left", 606, 1], priceLines, ["right", 742, 1]],
    words: [
      ["Market capitalization", "the price of all its shares together, so what the whole company is worth on the market."],
      ["Total shares outstanding", "how many shares there are."],
      ...priceWords,
      ["Dividend yield indicated", "what a year of dividends adds up to, compared with the price. A dash means there is no number, often because the company pays none."],
    ],
  },
  {
    title: "Ratios and profit",
    lines: [["left", 271, 3], ["left", 558, 1], ["right", 265, 1], ["right", 337, 1], ["right", 432, 1]],
    words: [
      ["P/E ratio", "the price compared with a year of profit per share. 20 means people pay $20 for every $1 of profit."],
      ["P/S ratio", "the same, but with a year of sales."],
      ["P/B ratio", "the same, but with what the company owns minus what it owes."],
      ["EPS diluted", "the profit for each share."],
      ["Gross margin", "what is left of every $100 of sales after making the products. 40% means $40."],
      ["Net margin", "what is left of every $100 of sales after all costs and taxes."],
      ["Return on equity", "a year of profit compared with the owners' part of the company. 15% means $15 for every $100."],
    ],
  },
  {
    title: "Sales, cash and debt",
    lines: [["left", 438, 1], ["right", 170, 1], ["left", 701, 1], ["left", 773, 4]],
    words: [
      ["Total revenue", "all its sales."],
      ["Free cash flow", "the cash left after running the business and paying for things like buildings and machines."],
      ["Total assets", "everything the company owns."],
      ["Total debt", "the money it has borrowed. Banks always have a lot, because lending is their business."],
      ["Book value per share", "what the company owns minus what it owes, for each share."],
      ["Current ratio", "what it can use within a year compared with what it must pay within a year. Under 1 means it must pay more than it has ready."],
      ["Debt to equity ratio", "debt compared with the owners' part. 0.5 means 50 cents of debt for every $1."],
    ],
  },
];

// A fund has no profit or debt of its own. Its fee, size and payouts are in fund.js.
const fundLists = [{ title: "How much the price moves", lines: [priceLines], words: priceWords }];

// One list. Each group of lines is a small window on TradingView's table, and style.css moves
// the table behind it. Lines that are not next to each other need the table again.
function ratioList(stock, part) {
  const box = make("div");
  box.className = "box fact-lines";
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", part.title + ", numbers from TradingView");
  let above = 0; // how many lines are already in the box
  for (const [column, from, count] of part.lines) {
    const piece = make("div");
    piece.className = "lines " + column;
    piece.style.setProperty("--from", from + "px");
    piece.style.setProperty("--above", above * 24 + "px");
    piece.style.setProperty("--tall", count * 24 + "px");
    showWidget(piece, "financials", { symbol: stock, displayMode: "regular" }, above ? "" : "Loading numbers…");
    box.append(piece);
    above += count;
  }
  box.style.height = above * 24 + 48 + "px";
  // The credit would be cut off with the rest of the table, so it stands under the lines.
  box.append(box.querySelector(".tradingview-widget-copyright").cloneNode(true));
  const block = make("div");
  block.append(make("h4", part.title), box);
  return block;
}

// The words are closed until you ask for them, so the numbers stay easy to look over.
function ratioWords(lists) {
  const words = make("details");
  words.append(make("summary", "What the words mean"));
  const columns = make("div");
  columns.className = "ratio-parts";
  for (const part of lists) {
    const list = make("ul");
    for (const [word, meaning] of part.words) {
      const item = make("li");
      item.append(make("strong", word + ": "), meaning);
      list.append(item);
    }
    const block = make("div");
    block.append(make("h4", part.title), list);
    columns.append(block);
  }
  const short = make("p", "TTM is the last 12 months. FQ is the latest three-month report. K is thousand, M is million, B is billion and T is trillion. " + dashNote);
  words.append(columns, short);
  return words;
}

// "version" is the one the graph shows, so the prices fit the graph. But the Toronto version of
// a US stock can stand for a small part of one share (a CDR), and then TradingView's P/E and
// share count are wrong. So a US company always shows the numbers of its US stock.
function ratioContents(version) {
  const own = version === id || (!isFund && !id.startsWith("TSX"));
  const stock = own ? exactSymbol() : tradingViewSymbol(version);
  const lists = isFund ? fundLists : ratioLists;
  const row = make("div");
  row.className = "ratio-parts";
  row.append(...lists.map(function (part) { return ratioList(stock, part); }));

  const last = make("p", "Prices and amounts here are in " + currencyOf(own ? id : version) + ". These are facts about the past, not advice to buy or sell.");
  last.className = "hint";
  if (!isFund) {
    last.append(" The next earnings date is under Earnings, and past payments are under Dividends, at the top. Every company describes its own risks in its yearly report: ");
    const report = officialReports(exactSymbol(), knownName() || symbol).querySelector("a");
    report.textContent = id.startsWith("TSX") ? "look it up on SEDAR+" : "look it up at the SEC";
    last.append(report, ".");
  }
  return [row, ratioWords(lists), last];
}

function showRatios(version) {
  const title = isFund ? "Risk and price moves" : "Key ratios and risk";
  const part = make("div");
  part.className = "ratios";
  const inside = make("div");
  inside.id = "ratios-inside";
  inside.hidden = true;

  const arrow = make("button", title);
  arrow.type = "button";
  arrow.className = "ratios-title";
  arrow.setAttribute("aria-controls", inside.id);
  const pin = make("button", "Keep open");
  pin.type = "button";
  pin.className = "ratios-pin";
  pin.title = "Keeps this open on every stock and ETF page, only for you, in this browser";

  const open = function (yes) {
    if (yes && !inside.hasChildNodes()) inside.append(...ratioContents(version));
    inside.hidden = !yes;
    arrow.setAttribute("aria-expanded", yes);
  };
  const showPin = function () {
    pin.setAttribute("aria-pressed", readSetting("ratios") === "open");
  };
  arrow.addEventListener("click", function () { open(inside.hidden); });
  pin.addEventListener("click", function () {
    const pinned = readSetting("ratios") !== "open";
    saveSetting("ratios", pinned ? "open" : "");
    showPin();
    if (pinned) open(true);
  });

  const top = make("div");
  top.className = "ratios-top";
  top.append(arrow, pin);
  part.append(top, inside);
  priceBox.parentElement.after(part);
  showPin();
  open(readSetting("ratios") === "open");
}

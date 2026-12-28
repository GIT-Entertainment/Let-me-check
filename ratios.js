// The section under the graph on the page of a stock or an ETF: "Key ratios and risk".
// It is closed until you open it, and its numbers only load then. The pin keeps it open for
// you on every stock and ETF page. That choice is saved in your own browser.
//
// The numbers come straight from TradingView's own table, so they can't get old here. Each
// box is a small window on that table, in the right place. The words are ours. They only
// explain the numbers, and never say if you should buy.

// Each part: its title, the table's column, which lines, and the words.
// [271, 3] means three lines, and the first one is 271px down in the table.
const ratioParts = [
  {
    title: "What you pay for", column: "left", lines: [[199, 1], [271, 3]], words: [
      ["Market capitalization", "the price of all its shares together, so what the whole company is worth on the market."],
      ["P/E ratio", "the price compared with a year of profit per share. 20 means people pay $20 for every $1 of profit."],
      ["P/S ratio", "the same, but with a year of sales."],
      ["P/B ratio", "the same, but with what the company owns minus what it owes."],
    ],
    note: "A ratio says the most beside those of similar companies. What is normal differs from one kind of business to the next.",
  },
  {
    title: "Debt and safety", column: "left", lines: [[773, 4]], words: [
      ["Total debt", "the money it has borrowed."],
      ["Book value per share", "what the company owns minus what it owes, for each share."],
      ["Current ratio", "what it can use within a year compared with what it must pay within a year. Under 1 means it must pay more than it has ready."],
      ["Debt to equity ratio", "debt compared with the owners' part. 0.5 means 50 cents of debt for every $1."],
    ],
    note: "Banks always have a lot of debt, because lending is their business. So compare a bank only with other banks.",
  },
];

const riskPart = {
  title: "How much the price moves", column: "right", lines: [[575, 4]], words: [
    ["Average volume", "how many are bought and sold on a normal day. With a low number, it can be harder to sell quickly at a fair price."],
    ["1-Year beta", "how it moved compared with the whole market. 1 is about the same, 2 is about twice as much, and under 1 is less."],
    ["52 week high and low", "the highest and lowest price of the past year. The further apart they are, the more the price moved."],
  ],
  note: "These numbers describe the past. They can't tell you what happens next.",
};

// A small window on four lines of TradingView's table. style.css moves the table behind it.
// Lines that are not next to each other need the table twice.
function ratioWindow(stock, part) {
  const box = make("div");
  box.className = "box four-lines " + part.column;
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", part.title + ", numbers from TradingView");
  let above = 0; // how many lines are already in the box
  for (const [from, count] of part.lines) {
    const piece = make("div");
    piece.className = "lines";
    piece.style.setProperty("--from", from + "px");
    piece.style.setProperty("--above", above * 24 + "px");
    piece.style.setProperty("--tall", count * 24 + "px");
    showWidget(piece, "financials", { symbol: stock, displayMode: "regular" }, above ? "" : "Loading numbers…");
    box.append(piece);
    above += count;
  }
  // The credit would be cut off with the rest of the table, so it stands under the lines.
  box.append(box.querySelector(".tradingview-widget-copyright").cloneNode(true));
  return box;
}

function ratioPart(stock, part) {
  const list = make("ul");
  for (const [word, meaning] of part.words) {
    const item = make("li");
    item.append(make("strong", word + ": "), meaning);
    list.append(item);
  }
  const block = make("div");
  block.append(make("h4", part.title), ratioWindow(stock, part), list, make("p", part.note));
  return block;
}

// "version" is the one the graph shows, so the highest and lowest price fit the graph.
function ratioContents(version) {
  const inGraph = version === id ? exactSymbol() : tradingViewSymbol(version);
  const row = make("div");
  row.className = "ratio-parts";
  if (!isFund) row.append(...ratioParts.map(function (part) { return ratioPart(exactSymbol(), part); }));
  row.append(ratioPart(inGraph, riskPart));

  const last = make("p", dashNote + " " + (isFund ? "" : "(FQ) means it comes from the latest three-month report. "));
  last.className = "hint";
  if (isFund) {
    last.append("A fund has no debt or profit of its own, so there are no ratios here.");
  } else {
    last.append("Prices and amounts are in " + currencyOf(version) + ". ");
    if (currencyOf(version) !== currencyOf(id)) last.append("Total debt and book value are in " + currencyOf(id) + ". ");
    last.append("Every company describes its own risks in its yearly report: ");
    const report = officialReports(exactSymbol(), knownName() || symbol).querySelector("a");
    report.textContent = id.startsWith("TSX") ? "look it up on SEDAR+" : "look it up at the SEC";
    last.append(report, ".");
  }
  return [row, last];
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

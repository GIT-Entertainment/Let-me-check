// "Fund numbers, with the words explained" on the page of an ETF.
// It is closed until you click it, like the company numbers on the page of a stock.
// The numbers are in fund-numbers.js.

const daysTrusted = 30; // numbers we last checked longer ago than this are not shown

function shortDay(date) {
  return niceDate(new Date(date + "T12:00"));
}

// 25357468692 is "$25.4 billion".
function bigMoney(amount, money) {
  const [size, word] = amount >= 1e12 ? [1e12, "trillion"] : amount >= 1e9 ? [1e9, "billion"] : [1e6, "million"];
  return "$" + (amount / size).toFixed(word === "trillion" ? 2 : 1) + " " + word + " " + money;
}

function showFundNumbers(stock) {
  const known = trustedNumbers(stock);
  const words = [
    ["Yearly fee", "What the company that runs the fund keeps each year. It is taken out bit by bit, so you never get a bill. Also called the MER or expense ratio. The fund's own trading costs can come on top."],
    ["Fund size", "All the money people have in the fund."],
    known?.pace ?
      ["Paid out in a year", "The latest payment, repeated for a year, compared with the price. 2% means about $2 for every $100. It can change."] :
      ["Paid out in 12 months", "The cash the fund paid to its owners, compared with its price. 2% means about $2 for every $100. It can change."],
    ["Investments inside", "How many different things the fund owns. Some funds own other funds, and those can own thousands of companies."],
    ...(known && !known.holdings ? [] : [["Biggest holdings", "What the fund has the most money in. 8% means $8 of every $100."]]),
  ];
  const part = make("details");
  part.append(make("summary", "Fund numbers, with the words explained"));
  const list = make("ul");
  for (const [word, meaning] of words) {
    const item = make("li");
    item.append(make("strong", word), ": " + meaning);
    list.append(item);
  }
  part.append(list, ...fundTables(stock));
  find("boxes").after(part);
}

// The numbers of this fund, or null if we have none or they were checked too long ago.
function trustedNumbers(stock) {
  if (!Object.hasOwn(fundNumbers, stock)) return null;
  const daysOld = (Date.now() - Date.parse(fundNumbers[stock].checked)) / (1000 * 60 * 60 * 24);
  return daysOld <= daysTrusted ? fundNumbers[stock] : null;
}

function fundTables(stock) {
  const known = trustedNumbers(stock);
  if (!known) {
    const old = Object.hasOwn(fundNumbers, stock) ? fundNumbers[stock] : null;
    return [
      make("p", "We haven't confirmed the numbers of this fund " + (old ? "lately" : "yet") + ", so we don't show any. You can look them up here:"),
      old ? outsideLink("The fund's own page, by " + old.source[0], old.source[1]) :
        outsideLink("This fund on TradingView", "https://www.tradingview.com/symbols/" + stock.replace(":", "-") + "/"),
    ];
  }

  const missing = "Not confirmed";
  const dated = function (value, day) { return value + (day ? " (" + shortDay(day) + ")" : ""); };
  const percent = function (number) { return number.toFixed(Math.max(2, String(number).split(".")[1]?.length || 0)) + "%"; };
  const paid = known.pace || known.paid;
  let inside = known.holds || (known.count ? known.count.toLocaleString("en-CA") : missing);
  if (known.through) inside += (known.count === 1 ? " fund, which holds " : " funds, which hold ") + known.through.toLocaleString("en-CA");

  const both = make("div");
  both.className = "side-by-side";
  const rows = [
    ["Number", "This fund"],
    ["Yearly fee", percent(known.fee)],
    ["Fee on $1,000", "about $" + (known.fee * 10).toFixed(2) + " a year"],
    ["Fund size", known.size ? dated(bigMoney(known.size[0], known.money), known.size[1]) : missing],
    [known.pace ? "Paid out in a year" : "Paid out in 12 months", paid ? dated(percent(paid[0]), paid[1]) : missing],
    ["Investments inside", inside],
  ];
  both.append(fundTable("The latest numbers", rows));
  if (known.holdings) {
    both.append(fundTable("Biggest holdings" + (known.held ? " on " + shortDay(known.held) : ""), [
      ["Name", "Part of the fund"],
      ...known.holdings.map(function ([name, part]) { return [name, part.toFixed(1) + "%"]; }),
    ]));
  }

  const from = make("p", "From the fund's own page, by ");
  from.className = "hint";
  from.append(outsideLink(known.source[0], known.source[1]).querySelector("a"), ". Checked " + shortDay(known.checked) + "." +
    (rows.some(function (row) { return row[1] === missing; }) ? " \"Not confirmed\" means we could not find that number in an official place." : ""));
  return [both, ...(known.note ? [make("p", known.note)] : []), from];
}

function fundTable(title, rows) {
  const part = make("div");
  const box = make("div");
  box.className = "box fit fund-table";
  box.append(makeTable(rows));
  part.append(make("h3", title), box);
  return part;
}

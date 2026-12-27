// Knows if the stock markets are open. It writes the small line above the cards on the
// Stocks and ETFs pages, and the cards on all three pages use it for their night look.

// ---------- 1. THE CALENDARS ----------
// These come from the exchanges' own calendars, checked on December 27, 2026:
//   Toronto: https://tsx.com/en/trading/calendars-and-trading-hours/calendar
//   US:      https://www.nyse.com/trade/hours-calendars (Nasdaq keeps the same days)
// Toronto publishes one new year at a time, usually in December. Add the new days, then
// change "lastDay". After lastDay the line hides that market, so it never guesses.
// If a market closes on a day that was not planned, add that day to "closed".
const calendarStart = "2026-12-24"; // the calendars below start here

const markets = {
  toronto: {
    name: "Toronto market",
    lastDay: "2027-12-31",
    closed: [
      "2026-12-25", "2026-12-28",
      "2027-01-01", "2027-02-15", "2027-03-26", "2027-05-24", "2027-07-01", "2027-08-02",
      "2027-09-06", "2027-10-11", "2027-12-27", "2027-12-28",
    ],
    closesEarly: ["2026-12-24", "2027-12-24"],
  },
  us: {
    name: "US market",
    lastDay: "2029-12-31",
    closed: [
      "2026-12-25",
      "2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31", "2027-06-18",
      "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24",
      "2028-01-17", "2028-02-21", "2028-04-14", "2028-05-29", "2028-06-19", "2028-07-04",
      "2028-09-04", "2028-11-23", "2028-12-25",
      "2029-01-01", "2029-01-15", "2029-02-19", "2029-03-30", "2029-05-28", "2029-06-19",
      "2029-07-04", "2029-09-03", "2029-11-22", "2029-12-25",
    ],
    closesEarly: ["2026-12-24", "2027-11-26", "2028-07-03", "2028-11-24", "2029-07-03", "2029-11-23", "2029-12-24"],
  },
};

// Minutes after midnight, in Toronto and New York time (they share the same clock).
const opensAt = 9 * 60 + 30; // 9:30 AM
const closesAt = 16 * 60; // 4:00 PM
const closesEarlyAt = 13 * 60; // 1:00 PM
const delay = 15; // TradingView sends these prices 15 minutes late


// ---------- 2. OPEN OR CLOSED? ----------
// The day and time in Toronto and New York, wherever in the world the visitor is.
function exchangeTime(now) {
  const parts = {};
  for (const part of new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(now)) parts[part.type] = part.value;
  return {
    day: parts.year + "-" + parts.month + "-" + parts.day,
    minute: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function isTradingDay(market, day) {
  const weekday = new Date(day + "T12:00:00Z").getUTCDay();
  return weekday !== 0 && weekday !== 6 && !market.closed.includes(day);
}

// The last day before this one when the market was open.
function tradingDayBefore(market, day) {
  const date = new Date(day + "T12:00:00Z");
  do {
    date.setUTCDate(date.getUTCDate() - 1);
    day = date.toISOString().slice(0, 10);
  } while (!isTradingDay(market, day));
  return day;
}

// Tells what one market is doing. "key" is "toronto" or "us". Other files can use this too.
// It gives back:
//   state: "open", "just opened", "just closed" or "closed"
//   pricesFrom: the day the prices are from, such as "2026-12-24"
// or null for a day that is not in the calendar.
function marketState(key, now = new Date()) {
  const market = markets[key];
  const { day, minute } = exchangeTime(now);
  if (day < calendarStart || day > market.lastDay) return null;

  if (!isTradingDay(market, day) || minute < opensAt) {
    const before = tradingDayBefore(market, day);
    return before < calendarStart ? null : { state: "closed", pricesFrom: before };
  }
  // Prices arrive late, so just after opening they are still the old ones,
  // and just after closing the last ones are still on their way.
  const end = market.closesEarly.includes(day) ? closesEarlyAt : closesAt;
  if (minute < opensAt + delay) return { state: "just opened", pricesFrom: tradingDayBefore(market, day) };
  if (minute < end) return { state: "open", pricesFrom: day };
  if (minute < end + delay + 5) return { state: "just closed", pricesFrom: day };
  return { state: "closed", pricesFrom: day };
}

// Which market a stock trades in.
function marketOf(stock) {
  return stock.startsWith("TSX") ? "toronto" : "us";
}

// True when trading has ended for the day, and on weekends and holidays.
// The cards then get their night look (.night in style.css).
function isClosed(key, now) {
  const found = marketState(key, now);
  return found !== null && found.state.endsWith("closed");
}

// The words for one market, such as "closed. Prices are from Thursday, December 24."
function marketNews(key, now) {
  const found = marketState(key, now);
  if (!found) return "";
  if (found.state === "just opened") return "just opened. Today's prices start to show after about 15 minutes.";
  if (found.state === "open") return "open. Prices are about 15 minutes behind.";
  if (found.state === "just closed") return "just closed. The last prices show after about 15 minutes.";
  return "closed. Prices are from " + new Date(found.pricesFrom + "T12:00:00Z").toLocaleDateString("en-US", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric",
  }) + ".";
}

// The whole line. "shown" says which markets have a card on the page: "toronto", "us" or both.
// If both markets are the same, it just says "Market". If not, it names each one.
function marketText(shown, now) {
  const same = marketNews("toronto", now) === marketNews("us", now);
  const lines = [];
  for (const key of ["toronto", "us"]) {
    const news = shown.includes(key) && marketNews(key, now);
    if (news) lines.push((same ? "Market" : markets[key].name) + " " + news);
  }
  return [...new Set(lines)].join(" ");
}


// ---------- 3. SHOWING IT ----------
let marketsShown = [];

function drawMarketLine() {
  const text = marketText(marketsShown, new Date());
  if (find("market-line").textContent !== text) find("market-line").textContent = text;
}

// tracker.js calls this with the stocks on the cards.
function showMarketLine(stocksShown) {
  marketsShown = stocksShown.map(marketOf);
  drawMarketLine();
}

// Keeps everything right if the page stays open, or was asleep in another tab.
// "market-change" tells the other files that a market has just opened or closed.
let closedBefore = "";

function checkMarkets() {
  if (find("market-line")) drawMarketLine();
  const closedNow = isClosed("toronto") + " " + isClosed("us");
  if (closedBefore && closedNow !== closedBefore) document.dispatchEvent(new Event("market-change"));
  closedBefore = closedNow;
}

checkMarkets();
setInterval(checkMarkets, 20 * 1000);
document.addEventListener("visibilitychange", checkMarkets);

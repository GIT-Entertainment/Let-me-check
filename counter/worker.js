// The counter: a small program that runs on Cloudflare, not in the visitor's browser.
// It counts how often each stock and ETF is added to a watch list, so the website can
// prepare dividends and lawsuit summaries for the most added ones.
//
// What it saves: the day, the symbol and a total, such as "2026-12-28, NYSE:KO, 12".
// It never saves who added something, where they are, or which symbols came together.
// It also counts visits, and how many came from phones, tablets and computers. The first time
// a browser visits, it is also counted as a new device. Only totals for each day are saved,
// such as "2026-12-28, 12 visits, 7 on phones, 2 new phones".
//
// This file is a copy for reading. Changing it here does not change the running program:
// it has to be put on Cloudflare again. See README.md in this folder.

const website = "https://letmecheck.ca";
const mostAtOnce = 20; // symbols in one message
const listsStayFreshFor = 6 * 60 * 60 * 1000; // 6 hours

// Only symbols from the website's own search lists are counted, so nobody can fill the
// database with made-up words. The lists are read from the website itself, so a new
// company there is known here too. They are kept as plain text and searched as text,
// because the free plan allows only 10 thousandths of a second of work per message.
let companies = "";
let funds = "";
let readAt = 0;

async function readList(file) {
  const answer = await fetch(website + "/" + file, { cf: { cacheEverything: true, cacheTtl: 21600 } });
  if (!answer.ok) throw new Error("No " + file);
  return answer.text();
}

async function readLists() {
  if (companies && Date.now() - readAt < listsStayFreshFor) return;
  try {
    [companies, funds] = await Promise.all([readList("companies.json"), readList("funds.json")]);
    readAt = Date.now();
  } catch (error) {
    if (!companies) throw error; // otherwise the older lists are still good
  }
}

// A line in companies.json is ["Apple Inc.","NASDAQ:AAPL","AAPL",...]: the name, the US
// symbol and the Toronto symbol. A line in funds.json is ["Vanguard S&P 500 ETF","AMEX:VOO"].
function isListed(stock) {
  const [exchange, symbol] = stock.split(":");
  return funds.includes('"' + stock + '"') ||
    companies.includes(exchange === "TSX" ? '","' + symbol + '","' : '"' + stock + '"');
}

// The symbols in a message, each one once. Anything that is not a list of short texts is dropped.
function readSymbols(text) {
  try {
    const list = JSON.parse(text);
    if (!Array.isArray(list) || list.length > mostAtOnce) return [];
    return [...new Set(list)].filter(function (one) {
      return typeof one === "string" && /^[A-Z]{2,8}:[A-Z0-9.]{1,12}$/.test(one);
    });
  } catch (error) {
    return [];
  }
}

async function count(symbols, visitor, env) {
  // Cloudflare's limiter remembers an address for one minute, to stop repeats.
  // The address is used only for that, and is never written down.
  if (!(await env.MESSAGES.limit({ key: visitor })).success) return;
  await readLists();
  const good = [];
  for (const symbol of symbols) {
    if (!isListed(symbol)) continue;
    if ((await env.REPEATS.limit({ key: visitor + " " + symbol })).success) good.push(symbol);
  }
  if (good.length === 0) return;
  const day = new Date().toISOString().slice(0, 10);
  const add = env.DB.prepare(
    "INSERT INTO adds (day, symbol, total) VALUES (?, ?, 1) ON CONFLICT (day, symbol) DO UPDATE SET total = total + 1");
  await env.DB.batch(good.map(function (symbol) { return add.bind(day, symbol); }));
}

// One more visit today, in Toronto time. Search engines and other programs that say what
// they are don't count. "message" is "visit", or with the kind of device, such as "visit phone",
// or for the first visit of a device "visit phone new".
const visitMessage = /^"visit(?: (phone|tablet|computer)( new)?)?"$/;

async function countVisit(message, visitor, browser, env) {
  if (/bot|crawl|spider|headless|lighthouse|preview/i.test(browser)) return;
  if (!(await env.MESSAGES.limit({ key: visitor })).success) return;
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" }).format(new Date());
  // All the numbers of one day are in one line, so one visit is one change in the database.
  const [, kind, isNew] = message.match(visitMessage);
  const columns = ["total"];
  if (kind) columns.push(kind);
  if (isNew) columns.push("new_" + kind);
  await env.DB.prepare(
    "INSERT INTO visits (day, " + columns.join(", ") + ") VALUES (?" + ", 1".repeat(columns.length) + ") ON CONFLICT (day) DO UPDATE SET " +
    columns.map(function (column) { return column + " = " + column + " + 1"; }).join(", ")).bind(day).run();
}

export default {
  async fetch(request, env, context) {
    // Every answer is the same empty one, so it tells a stranger nothing.
    const done = new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    if (request.method !== "POST" || request.headers.get("Origin") !== website) return done;
    if (Number(request.headers.get("Content-Length")) > 1000) return done; // far too long to be ours
    const text = await request.text();
    // The counting goes on after the answer is sent. If it fails, one count is missed and
    // nobody notices.
    const visitor = request.headers.get("CF-Connecting-IP") || "";
    if (visitMessage.test(text)) {
      const browser = request.headers.get("User-Agent") || "bot"; // every real browser says its name
      context.waitUntil(countVisit(text, visitor, browser, env).catch(function () {}));
      return done;
    }
    const symbols = readSymbols(text);
    if (symbols.length === 0) return done;
    context.waitUntil(count(symbols, visitor, env).catch(function () {}));
    return done;
  },
};

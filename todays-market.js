// The markets on the News page: how the Canadian and the US market moved, beside the heading, and the biggest headlines about the markets. Facts only, no opinions.

// ---------- 1. THE PRICES ----------
// The numbers come from TradingView. It doesn't let other websites show the big US indexes
// themselves, so for the United States these are large funds that follow them. All of them
// trade in market hours only, so the message about the market is right for each one.
const moves = [
  { proName: "TSX:TSX", title: "Canada (TSX)", short: "Canada" },
  { proName: "AMEX:SPY", title: "S&P 500 fund", short: "US (SPY)" },
  { proName: "NASDAQ:QQQ", title: "Nasdaq 100 fund" },
  { proName: "AMEX:DIA", title: "Dow Jones fund" },
];
const roomForOne = 235; // pixels that one market needs

// market-hours.js writes if the markets are open, and which day the prices are from.
showMarketLine(moves.map(function (one) { return one.proName; }));

// A wide window shows all four, a smaller one three or two. On a phone, Canada and the US
// each have their own small box, because TradingView would only show one of them.
const onPhone = window.matchMedia("(max-width: 700px)");
let movesShown = "";
function showMoves() {
  const place = find("market-moves");
  const count = Math.min(moves.length, Math.max(2, Math.floor(place.clientWidth / roomForOne)));
  const now = onPhone.matches ? "phone" : String(count);
  if (now === movesShown) return;
  movesShown = now;
  const groups = onPhone.matches ? moves.slice(0, 2).map(function (one) { return [{ proName: one.proName, title: one.short }]; }) :
    [moves.slice(0, count).map(function (one) { return { proName: one.proName, title: one.title }; })];
  place.replaceChildren(...groups.map(function (group) {
    const box = make("div");
    showWidget(box, "tickers", { symbols: group, showSymbolLogo: !onPhone.matches, width: undefined, height: undefined });
    return box;
  }));
}
showMoves();

// The window changed, or a phone was turned. It waits until you are done.
let resizing = 0;
window.addEventListener("resize", function () {
  clearTimeout(resizing);
  resizing = setTimeout(showMoves, 300);
});


// ---------- 2. THE HEADLINES ----------
// Only stories that three or more news companies reported (big-news.js) and that are about the
// whole market, interest rates, inflation or oil. A headline with words in quotation marks
// is often an opinion, so it stays in the normal list.
const marketTopics = [
  /\b(stocks|stock market|stock futures|wall street|bay street|tsx|s&p 500|dow|nasdaq)\b.*\b(falls?|fell|slips?|sinks?|slides?|drops?|declines?|tumbles?|plunges?|lower|loss(es)?|loses?|rises?|rose|gains?|climbs?|jumps?|rally|rallies|surges?|higher|rebounds?|soars?|records?)\b/i,
  /\b(fed|federal reserve|bank of canada)\b.*\b(rates?|hikes?|cuts?|minutes|inflation)\b/i,
  /\binflation\b.*\b(rises?|rose|falls?|fell|slows?|cools?|jumps?|climbs?|eases?)\b/i,
  /\boil\b( prices?)? (falls?|fell|drops?|slides?|sinks?|tumbles?|rises?|rose|jumps?|climbs?|surges?)\b/i,
];
const hasQuote = /(^|\s)['‘"“]/;

// Shows up to three, the newest first, and gives them back so the list below leaves them out.
function showMarketNews(stories) {
  const found = stories.filter(function (story) {
    return Date.now() - new Date(story.date) < 24 * 3600000 && !hasQuote.test(story.title) &&
      marketTopics.some(function (topic) { return topic.test(story.title); });
  }).sort(function (a, b) { return b.sites - a.sites; }).slice(0, 3)
    .sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
  const list = make("ul");
  list.className = "headlines";
  list.append(...found.map(storyLine));
  find("market-news").replaceChildren(...(found.length > 0 ? [list] : []));
  return found;
}

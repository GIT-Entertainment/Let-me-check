// The part "Today's market" at the top of the News page: how the Canadian and the US market
// moved, and the biggest headlines about the markets. Facts only, no opinions.

// ---------- 1. THE PRICES ----------
// The numbers come from TradingView. It doesn't let other websites show the S&P 500 itself,
// so the United States has SPY, a large fund that follows it.
const canada = { proName: "TSX:TSX", title: "Canada (S&P/TSX index)" };
const unitedStates = { proName: "AMEX:SPY", title: "United States (SPY fund)" };

// Side by side in one box. A phone is too narrow for that, so there each has its own small box.
const onPhone = window.matchMedia("(max-width: 700px)");
function showMoves() {
  const groups = onPhone.matches ? [[{ ...canada, title: "Canada" }], [{ ...unitedStates, title: "US (SPY)" }]] : [[canada, unitedStates]];
  find("market-moves").replaceChildren(...groups.map(function (group) {
    const box = make("div");
    showWidget(box, "tickers", { symbols: group, showSymbolLogo: false, width: undefined, height: undefined });
    return box;
  }));
}
showMoves();
onPhone.addEventListener("change", showMoves); // the phone was turned, or the window changed

// While you scroll through the news, this part gets small and the numbers stay in sight (.slim in
// style.css). It grows back only at the very top, so it never jumps back and forth.
function shrinkMarket() {
  const market = find("todays-market");
  const down = find("news-scroll").scrollTop;
  market.classList.toggle("slim", down > (market.classList.contains("slim") ? 4 : 30));
}
find("news-scroll").addEventListener("scroll", shrinkMarket, { passive: true });

// market-hours.js writes if the markets are open, and which day the prices are from.
showMarketLine(["TSX:TSX", "AMEX:SPY"]);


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

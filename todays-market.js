// The markets on the News page: how the Canadian and the US market moved, beside the heading, and the biggest headlines about the markets. Facts only, no opinions.

// ---------- 1. THE PRICES ----------
// The numbers come from TradingView. It doesn't let other websites show the S&P 500 itself,
// so the United States has SPY, a large fund that follows it. Both trade in market hours only,
// so the message about the market is right for both.
const canada = { proName: "TSX:TSX", title: "Canada (S&P/TSX index)", short: "Canada", page: "markets/canada", about: "Canadian stock market" };
const unitedStates = { proName: "AMEX:SPY", title: "United States (S&P 500 fund)", short: "US (SPY)", page: "markets/united-states", about: "US stock market" };

// market-hours.js writes if the markets are open, and which day the prices are from.
showMarketLine([canada.proName, unitedStates.proName]);

// The numbers of both markets are one box of TradingView. Over the empty middle of each half lies a
// small graph of the day, and over each half a link that opens our own page about that market.
// On a phone each market has its own box, with the graph under the numbers.
const onPhone = window.matchMedia("(max-width: 700px)");
const littleRoom = window.matchMedia("(max-width: 1500px)");

function numbersOf(ones) {
  const box = make("div");
  box.className = "numbers-part";
  showWidget(box, "tickers", {
    symbols: ones.map(function (one) { return { proName: one.proName, title: littleRoom.matches ? one.short : one.title }; }),
    showSymbolLogo: !onPhone.matches, width: undefined, height: undefined,
  });
  return box;
}

function graphOf(one) {
  const part = make("div");
  part.className = "one-market";
  const graph = make("div");
  graph.className = "graph-part";
  showWidget(graph, "mini-symbol-overview", { symbol: one.proName, dateRange: "1D", chartOnly: true, noTimeScale: true });
  const link = make("a");
  link.href = one.page;
  link.title = "Open the page about the " + one.about;
  link.setAttribute("aria-label", one.about + ", graph and news");
  part.append(graph, link);
  return part;
}

function showMoves() {
  const groups = onPhone.matches ? [[canada], [unitedStates]] : [[canada, unitedStates]];
  find("market-moves").replaceChildren(...groups.map(function (group) {
    const box = make("div");
    box.append(numbersOf(group), ...group.map(graphOf));
    return box;
  }));
}
showMoves();
onPhone.addEventListener("change", showMoves); // the phone was turned, or the window changed
littleRoom.addEventListener("change", showMoves);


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

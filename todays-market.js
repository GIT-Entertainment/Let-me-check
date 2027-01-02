// The markets on the News page: how the Canadian and the US market moved, beside the heading, and the biggest headlines about the markets. Facts only, no opinions.

// ---------- 1. THE PRICES ----------
// The numbers come from TradingView. It doesn't let other websites show the S&P 500 itself,
// so the United States has SPY, a large fund that follows it. Both trade in market hours only,
// so the message about the market is right for both.
const canada = { proName: "TSX:TSX", name: "Canada", index: "S&P/TSX index", flag: "flag-cad.svg", page: "markets/canada", about: "Canadian stock market" };
const unitedStates = { proName: "AMEX:SPY", name: "United States", index: "S&P 500 fund", flag: "flag-usd.svg", page: "markets/united-states", about: "US stock market" };

// market-hours.js writes if the markets are open, and which day the prices are from.
showMarketLine([canada.proName, unitedStates.proName]);

// On a phone, each market is one box of TradingView: the price, the change and the graph of the day.
// Where there is room, a low box has the price and a second one beside it has a long graph. TradingView
// can't show both on one line in one box. The TradingView logos have to stay in sight. Over the box lies a link that
// opens our own page about that market.
const roomForGraph = matchMedia("(min-width: 740px)"); // the same width as in style.css

function boxOf(market) {
  const box = make("div");
  const price = make("div"); // on a phone this one has the graph too
  price.className = "market-price";
  showWidget(price, "mini-symbol-overview", { symbol: market.proName, dateRange: "1D", noTimeScale: true });
  const graph = make("div");
  graph.className = "market-graph";
  const addGraph = function () {
    if (roomForGraph.matches && !graph.hasChildNodes()) {
      showWidget(graph, "mini-symbol-overview", { symbol: market.proName, dateRange: "1D", noTimeScale: true, chartOnly: true });
    }
  };
  addGraph();
  roomForGraph.addEventListener?.("change", addGraph);
  const label = make("p");
  label.className = "market-name";
  const flag = make("img");
  flag.src = market.flag;
  flag.alt = "";
  label.append(flag, make("b", market.name));
  const index = make("span", market.index);
  index.className = "market-index";
  const period = make("span", "1 day"); // how much time the graph shows, like on the cards
  period.className = "market-period";
  label.append(index);
  const link = make("a");
  link.href = market.page;
  link.title = "Open the page about the " + market.about;
  link.setAttribute("aria-label", market.about + ", graph of 1 day, and news");
  box.append(price, graph, label, period, link);
  return box;
}
find("market-moves").replaceChildren(boxOf(canada), boxOf(unitedStates));

// While you read the news, the numbers and the graphs stay under the small top. Then the row gets a
// solid colour, so the news doesn't shine through.
function markStaying() {
  const head = document.querySelector(".news-head");
  const past = parseFloat(getComputedStyle(head).top) - head.nextElementSibling.getBoundingClientRect().top + head.offsetHeight; // scrolled since it stopped
  document.body.classList.toggle("numbers-stay", past > 0);
}
addEventListener("scroll", markStaying, { passive: true });
addEventListener("resize", markStaying);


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

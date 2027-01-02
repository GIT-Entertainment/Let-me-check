// The News page. The stories come from two files that collect-headlines.js saves on GitHub:
// big-news.json has the important stories. All headlines for the search are in news-search.json (the
// newest days) and news-search-older.json (the days before, up to seven days back).
// big-news.js decides what is important. Watch List news has its own file, news-watch.json, with every
// report about a company or fund of the last seven days.

const savedNews = "https://raw.githubusercontent.com/GIT-Entertainment/Let-me-check/headlines/";
const lookAgainAfter = 2 * 60 * 1000; // looks for newer stories every 2 minutes
const mostMatches = 100;

const newsScroll = find("news-scroll");

// Back to the first story, for new stories or a search.
function toStart() {
  if (window.scrollY > 0 && document.activeElement !== searchBox) window.scrollTo(0, 0);
}
const newsList = find("news-list");
const searchBox = find("find-box");
const showNewer = find("show-newer");
let shown = null;   // the stories on the page now
let waiting = null; // newer ones, until you want to see them
let pool = null;    // the headlines of the newest days, loaded when someone starts to search
let olderPool = null; // those of the days before. They load after the newest, so that nobody waits for them.
let lastLook = 0;

async function getSaved(file) {
  const answer = await fetch(savedNews + file + ".json", { cache: "no-cache", signal: AbortSignal.timeout?.(15000) });
  if (!answer.ok) throw new Error("No answer from the saved news");
  return answer.json();
}


// ---------- 1. SHOWING STORIES ----------
function newsLink(text, address) {
  const link = make("a", text);
  if (/^https?:\/\//.test(address)) link.href = address;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function clock(date) {
  return date.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });
}

// "Today", "Yesterday" or "Saturday, December 26"
function dayName(date) {
  const daysAgo = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 86400000);
  if (daysAgo === 0) return "Today";
  if (daysAgo === 1) return "Yesterday";
  return date.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" });
}

function timeWords(date) {
  const minutes = Math.round((Date.now() - date) / 60000);
  if (minutes < 60) return Math.max(1, minutes) + (minutes < 2 ? " minute ago" : " minutes ago");
  return dayName(date) === "Today" ? clock(date) : dayName(date) + ", " + clock(date);
}

// The time words change while the page is open.
function updateTimes() {
  for (const time of newsScroll.querySelectorAll("time")) time.textContent = timeWords(new Date(time.dateTime));
}

// The names above a headline of Watch List news. Each opens our own page about it.
function nameChips(yours) {
  const chips = make("span");
  chips.className = "chips";
  for (const one of yours) {
    const link = make("a", one.name);
    link.href = detailsAddress(one.type, one.stock);
    chips.append(link);
  }
  return chips;
}

// One line of the list. "also" and "sites" are only there for important stories.
function storyLine(story) {
  const line = make("li");
  const about = make("div"); // on a computer this is at the right end of the line
  const link = newsLink(story.title, story.link);
  link.className = "story";
  const time = make("time", timeWords(new Date(story.date)));
  time.dateTime = story.date;
  const from = make("small", story.from + " · ");
  from.append(time);
  about.append(from);
  // See summary.js
  const hasSummary = story.about || story.shelf !== undefined;
  const getText = function () { return story.about || searchSummary(story); };
  // See story-box.js
  if (hasSummary && link.href) opensHere(link, { title: story.title, address: link.href, from: story.from, day: timeWords(new Date(story.date)), getText: getText,
    pages: (story.yours || []).map(function (one) { return [one.name, detailsAddress(one.type, one.stock)]; }) });
  line.className = "with-summary";
  const words = make("span"); // the headline, and above it the names from your lists
  words.className = "words";
  if (story.yours) words.append(nameChips(story.yours));
  words.append(link);
  line.append(words, hasSummary ? summaryButton(story.title, story.from, getText) :
    sourceLink(story.title, story.link), about);
  if (story.also?.length > 0) {
    const also = make("small", "Also reported by ");
    also.className = "also";
    const more = story.sites - 1 - story.also.length;
    story.also.forEach(function (other, number) {
      const last = number === story.also.length - 1 && more === 0;
      also.append(number === 0 ? "" : last ? " and " : ", ", newsLink(other.from, other.link));
    });
    if (more > 0) also.append(" and " + more + " more");
    about.append(also);
  }
  return line;
}

function addStories(title, stories) {
  if (stories.length === 0) return;
  const list = make("ul");
  list.className = "headlines";
  list.append(...stories.map(storyLine));
  newsList.append(make("h3", title), list);
}

// ---------- THE THREE BUTTONS ----------
// Business is first, because this website is for people who save and invest. Your choice is
// remembered in this browser.
const views = ["business", "watch", "all"];
let view = views.includes(readSetting("news-view")) ? readSetting("news-view") : "business";
const ruleWords = document.querySelector("#news-rule span");
const usualRule = [...ruleWords.childNodes];

function markView() {
  for (const button of document.querySelectorAll("#news-views button")) {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  }
  // One report is enough for Watch List news, so there the message in the search box is different.
  ruleWords.replaceChildren(...(view === "watch" ? ["Reports from news companies, no opinion sites"] : usualRule));
  const searching = Boolean(searchBox.value.trim());
  find("news-bar").hidden = searching;
  find("coming-up").hidden = !find("coming-up").hasChildNodes();
  find("market-news").hidden = searching || view === "watch";
}

find("news-views").addEventListener("click", function (event) {
  const picked = event.target.closest("button")?.dataset.view;
  if (!picked || picked === view) return;
  view = picked;
  saveSetting("news-view", view);
  markView();
  if (waiting || shown) showBigNews(waiting || shown);
});

// What the Business button shows: news about money and companies, and the world story that most
// companies report, because something that big can move the markets too.
function businessNews(stories) {
  // News saved before this button existed has no marks: then show everything, never an almost empty page.
  if (!stories.some(function (story) { return story.business; })) return stories;
  const world = stories.filter(function (story) {
    return !story.business && story.sites >= 8 && Date.now() - new Date(story.date) < 12 * 3600000;
  }).sort(function (a, b) { return b.sites - a.sites; })[0];
  return stories.filter(function (story) { return story.business || story === world; });
}


// ---------- WATCH LIST NEWS ----------
// Everything in your Stocks and ETFs lists. Did you never change a list? Then it is about our starting lists.
function yourStocks() {
  const all = [];
  for (const type of ["stock", "etf"]) {
    for (const name of Object.keys(startingListsOf[type])) {
      all.push({ type: type, changed: wasSaved(storageName(type, name)), list: loadList(type, name) });
    }
  }
  const changed = all.some(function (one) { return one.changed; });
  const found = new Map();
  for (const one of all) {
    if (changed && !one.changed) continue;
    for (const stock of one.list) found.set(sameStock(stock), { type: one.type, stock: stock });
  }
  return { changed: changed, stocks: found };
}

// "US:MSFT" and "NASDAQ:MSFT" are the same stock.
function sameStock(stock) {
  const [exchange, symbol] = stock.split(":");
  return (places[exchange] || exchange) + ":" + symbol;
}

const mostOfOne = 5; // so one company that is in the news all week doesn't push out the others
let watchNews = null; // the file, and the time of the news it came with
async function getWatchNews() {
  if (watchNews?.time !== shown.time) {
    const time = shown.time;
    watchNews = { time: time, stories: (await getSaved("news-watch")).stories };
  }
  return watchNews.stories;
}

// The name of a stock for the line about quiet companies
function shortName(one) {
  if (one.type === "etf") return one.stock.split(":")[1];
  return (names[one.stock] || companyName(one.stock) || one.stock.split(":")[1]).replace(/,? (?:Inc|Corp|Corporation|Ltd|Limited|plc)\.?$/i, "");
}

async function showWatchNews() {
  let stories;
  try {
    stories = await getWatchNews();
  } catch (error) {
    if (view !== "watch" || searchBox.value.trim()) return;
    newsList.replaceChildren(make("p", "The news about your lists could not load. We try again by itself in a few minutes."));
    return;
  }
  if (view !== "watch" || searchBox.value.trim()) return; // you chose something else while it loaded
  const yours = yourStocks();
  const inNews = new Set();
  const found = [];
  const count = {}; // how many stories each company has on the page
  let left = false;
  // Stories that three or more companies report come first when the places are given out.
  const byWeight = [...stories].sort(function (a, b) { return (b.sites >= 3) - (a.sites >= 3); });
  for (const story of byWeight) {
    const about = new Map();
    for (const [name, ...ids] of story.of) {
      for (const id of ids) {
        const key = sameStock(id);
        if (!yours.stocks.has(key)) continue;
        if (!about.has(name)) about.set(name, { ...yours.stocks.get(key), name: name });
        inNews.add(key);
      }
    }
    if (about.size === 0) continue;
    if ([...about.keys()].every(function (name) { return count[name] >= mostOfOne; })) {
      left = true;
      continue;
    }
    for (const name of about.keys()) count[name] = (count[name] || 0) + 1;
    found.push({ ...story, yours: [...about.values()] });
  }
  found.sort(function (a, b) { return b.date.localeCompare(a.date); });

  newsList.replaceChildren();
  const note = make("p");
  note.className = "watch-note";
  if (!yours.changed) {
    const [stockPage, etfPage] = [make("a", "Stocks"), make("a", "ETFs")];
    stockPage.href = "index.html";
    etfPage.href = "etfs.html";
    note.append("This is news about our most active picks, until you edit a list on the ", stockPage, " or ", etfPage, " page.");
    newsList.append(note);
  }
  const days = {};
  for (const story of found) (days[dayName(new Date(story.date))] ||= []).push(story);
  for (const [day, those] of Object.entries(days)) addStories(day, those);

  // Say it plainly when there was nothing about the others, so nobody thinks that something is broken.
  const quiet = [...yours.stocks].filter(function ([key]) { return !inNews.has(key); }).map(function ([, one]) { return shortName(one); });
  const end = make("p");
  end.className = "watch-note";
  if (yours.stocks.size === 0) end.textContent = "Your lists are empty. Add a stock or an ETF, and the news about it shows here.";
  else if (found.length === 0) end.textContent = "No reports in the last 7 days about anything in your lists.";
  else if (quiet.length > 0 && quiet.length <= 8 && yours.changed) end.textContent = "No reports in the last 7 days about " + (quiet.length > 1 ? quiet.slice(0, -1).join(", ") + " or " : "") + quiet.at(-1) + ".";
  else if (quiet.length > 0) end.textContent = "No reports in the last 7 days about the other " + quiet.length + " in " + (yours.changed ? "your" : "these") + " lists.";
  if (left) end.textContent += (end.textContent ? " " : "") + "You see up to " + mostOfOne + " stories about each company. Press its name for more.";
  if (end.textContent) newsList.append(end);
}

whenListsChange(function () { if (view === "watch" && shown) showBigNews(shown); });


function showBigNews(news) {
  shown = news;
  waiting = null;
  closeSummary();
  showNewer.hidden = true;
  if (searchBox.value.trim()) return; // the search is open. The news is there when it closes.
  markView();
  if (view === "watch") {
    showWatchNews();
    showUpdated();
    return;
  }
  newsList.replaceChildren();

  // First the three stories that most news companies reported in the last 12 hours. Then all others by day.
  const chosenNews = view === "business" ? businessNews(news.stories) : news.stories;
  const aboutMarket = showMarketNews(chosenNews); // todays-market.js
  const stories = chosenNews.filter(function (story) { return !aboutMarket.includes(story); });
  const recent = stories.filter(function (story) { return Date.now() - new Date(story.date) < 12 * 3600000; });
  const most = recent.sort(function (a, b) { return b.sites - a.sites; }).slice(0, 3);
  addStories("Most reported now", most);
  const days = {};
  for (const story of stories) {
    if (!most.includes(story)) (days[dayName(new Date(story.date))] ||= []).push(story);
  }
  for (const [day, those] of Object.entries(days)) addStories(day, those);
  showUpdated();
}

// Says how fresh the news is, and says it clearly when it is not.
function showUpdated() {
  const line = find("news-updated");
  if (!shown || searchBox.value.trim()) return;
  const time = new Date(shown.newest);
  const old = Date.now() - time > 3 * 3600000;
  line.textContent = old ? "The news may be behind. Newest: " + timeWords(time) : "News updated " + timeWords(new Date(shown.time));
  line.classList.toggle("behind", old);
}


// ---------- 2. STAYING UP TO DATE ----------
async function lookForNews() {
  if (document.visibilityState !== "visible") return;
  lastLook = Date.now();
  try {
    const news = await getSaved("big-news");
    if (!Array.isArray(news.stories) || news.stories.length === 0) throw new Error("No stories");
    if (shown && news.time <= (waiting || shown).time) return;
    const linksOf = function (one) { return one.stories.map(function (story) { return story.link + story.sites + (story.about ? "s" : ""); }).join(); };
    if (shown && linksOf(news) === linksOf(shown)) {
      shown = news; // checked again, and nothing changed
      showUpdated();
    } else if (shown && window.scrollY > 40) {
      waiting = news; // you are reading, so nothing moves until you press the button
      showNewer.hidden = Boolean(searchBox.value.trim());
    } else {
      showBigNews(news);
    }
    pool = null; // the next search loads the newest headlines too
    for (const shelf in shelves) delete shelves[shelf]; // and the newest summaries
  } catch (error) {
    if (shown || searchBox.value.trim()) return; // what is on the page is still good
    const note = make("p", "The news could not load. We try again by itself in a minute. Until then, you can look at ");
    note.append(newsLink("Google News", "https://news.google.com/"), ".");
    newsList.replaceChildren(note);
    setTimeout(lookForNews, 60000);
  }
}

showNewer.addEventListener("click", function () {
  toStart();
  showBigNews(waiting);
});

setInterval(function () {
  updateTimes();
  showUpdated();
  if (Date.now() - lastLook >= lookAgainAfter) lookForNews();
}, 30000);
document.addEventListener("visibilitychange", function () {
  updateTimes();
  if (Date.now() - lastLook >= lookAgainAfter) lookForNews(); // you came back to this page
});


// ---------- 3. THE SEARCH ----------
// "É" and "e" are the same, and so are "U.S." and "US".
function searchWords(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\b(\w)\.(?=\w\b)/g, "$1").toLowerCase()
    .replace(/['’]s\b/g, "").match(/[\p{L}\p{N}]+/gu) || [];
}

function readPool(saved) {
  const stories = saved.stories.map(function ([title, link, number, minutes, shelf]) {
    const from = saved.sites[number][1];
    return { title: title, link: link, from: from, shelf: shelf, date: new Date(minutes * 60000).toISOString(), words: searchWords(title + " " + from) };
  });
  // Headlines about the same news belong to one event (collect-headlines.js).
  for (const [event, places] of Object.entries(saved.events || {})) {
    for (const place of places) stories[place].event = event;
  }
  return stories;
}

function hasWords(words, all) {
  return words.every(function (word) { return all.some(function (one) { return one.startsWith(word); }); });
}

// Stories that don't have your words in the headline, but are about the same news. First the ones
// with your words in their link, then the newest. Few and close is better than many.
const mostRelated = 8;
function relatedTo(words, found, all) {
  if (words.join("").length < 4 || found.length > 30) return []; // still typing, or more than enough to read
  const byLink = found.length >= 4 ? [] : all.filter(function (story) {
    return !found.includes(story) && hasWords(words, story.words.concat(searchWords(new URL(story.link).pathname)));
  });
  const close = found.concat(byLink);
  const sizes = {};
  const matches = {};
  for (const story of all) if (story.event) sizes[story.event] = (sizes[story.event] || 0) + 1;
  for (const story of close) if (story.event) matches[story.event] = (matches[story.event] || 0) + 1;
  // Your words must be a real part of that news: in a third of its headlines, or in at least half
  // of your few matches. So "Shopify" doesn't bring up everything about the stock market.
  const fits = function (event) {
    return matches[event] >= 2 && matches[event] >= sizes[event] / 3 || close.length <= 5 && matches[event] >= close.length / 2;
  };
  const titles = new Set(close.map(function (story) { return story.title; }));
  const same = all.filter(function (story) {
    if (!story.event || !fits(story.event) || titles.has(story.title)) return false;
    titles.add(story.title);
    return true;
  }).sort(function (a, b) { return b.date.localeCompare(a.date); });
  return byLink.concat(same).slice(0, mostRelated);
}

// The summaries of all headlines are too much to load at once, so they are in 64 small files
// ("shelves"). A search result knows its shelf, and that file loads when you open the summary.
const shelves = {};
async function searchSummary(story) {
  const shelf = await (shelves[story.shelf] ||= getSaved("news-about-" + story.shelf).catch(function (error) {
    delete shelves[story.shelf]; // so the next try loads it again
    throw error;
  }));
  const text = shelf[story.link];
  if (!text) throw new Error("No summary");
  return text;
}

let poolLoading = null;
async function loadPool() {
  if (pool) return pool;
  poolLoading ||= getSaved("news-search").then(function (saved) {
    pool = readPool(saved);
    return pool;
  }).finally(function () { poolLoading = null; });
  return poolLoading;
}

// The older days. When they arrive during a search, their matches are added at the end.
let olderLoading = null;
function loadOlder() {
  if (olderPool || olderLoading) return;
  olderLoading = getSaved("news-search-older").then(function (saved) {
    olderPool = readPool(saved);
  }).catch(function () {}).then(function () { // without them, the search says that it covers fewer days
    olderLoading = null;
    if (searchBox.value.trim()) search(true);
  });
}

function googleLine(text) {
  const line = make("p", "Looking for something older? ");
  line.append(newsLink("Search Google News for “" + text + "”", "https://news.google.com/search?q=" + encodeURIComponent(text)));
  return line;
}

// "more" is true when only the older days were added. Then the list stays where you scrolled it.
async function search(more) {
  const text = searchBox.value.trim();
  const words = searchWords(text);
  if (words.length === 0) {
    find("news-title").textContent = "Today's market";
    markView();
    toStart();
    if (waiting || shown) showBigNews(waiting || shown);
    else lookForNews();
    return;
  }
  showNewer.hidden = true;
  markView(); // a search shows only its matches
  closeSummary();
  let all;
  try {
    if (!pool && !find("news-title").textContent.startsWith("News with")) newsList.replaceChildren(make("p", "Searching…"));
    all = await loadPool();
  } catch (error) {
    newsList.replaceChildren(make("p", "The search could not load. Check your internet connection and try again."), googleLine(text));
    return;
  }
  if (searchBox.value.trim() !== text) return; // more was typed while we waited

  if (more !== true) loadOlder();
  // A story can be in both files for a short time after midnight.
  const links = new Set(all.map(function (story) { return story.link; }));
  all = all.concat((olderPool || []).filter(function (story) { return !links.has(story.link); }));
  const days = olderPool ? "last 7 days" : olderLoading ? "looking at older days…" : "last 2 days";

  // Every word must be in the headline, or be the start of a word in it.
  const found = all.filter(function (story) { return hasWords(words, story.words); });
  const related = relatedTo(words, found, all);
  find("news-title").textContent = "News with “" + text + "”";
  find("news-updated").textContent = found.length === 0 ? "" : (found.length > mostMatches ? "The newest " + mostMatches + " of " + found.length + " headlines" :
    found.length === 1 ? "1 headline" : found.length + " headlines") + ", " + days;
  find("news-updated").classList.remove("behind");
  newsList.replaceChildren();
  if (found.length === 0) {
    newsList.append(make("p", olderLoading ? "Looking at older days…" :
      "No headline from the " + days + " has “" + text + "” in it." + (related.length > 0 ? "" : " Check the spelling, or try fewer words.")));
  } else {
    const list = make("ul");
    list.className = "headlines";
    list.append(...found.slice(0, mostMatches).map(storyLine));
    newsList.append(list);
  }
  if (related.length > 0) {
    const note = make("p", "“" + text + "” is not in these headlines, but they seem to be about the same news.");
    note.className = "related-note";
    const list = make("ul");
    list.className = "headlines";
    list.append(...related.map(storyLine));
    newsList.append(make("h3", "Closely related"), note, list);
  }
  newsList.append(googleLine(text));
  if (more !== true) toStart();
}

let typing = 0;
searchBox.addEventListener("input", function () {
  clearTimeout(typing);
  typing = setTimeout(search, 120);
});
searchBox.addEventListener("focus", function () {
  loadPool().catch(function () {}); // so the matches are quick
}, { once: true });
find("find-form").addEventListener("submit", function (event) {
  event.preventDefault();
  search();
  searchBox.blur(); // closes the keyboard of a phone, so you see the matches
});
newsScroll.addEventListener("touchstart", function () { searchBox.blur(); }, { passive: true });

markView();
lookForNews();
if (searchBox.value.trim()) search(); // the browser kept your words after a refresh

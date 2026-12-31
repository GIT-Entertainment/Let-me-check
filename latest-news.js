// The News page. The stories come from two files that collect-headlines.js saves on GitHub:
// big-news.json has the important stories. All headlines for the search are in news-search.json (the
// newest days) and news-search-older.json (the days before, up to seven days back).
// big-news.js decides what is important.

const savedNews = "https://raw.githubusercontent.com/GIT-Entertainment/Let-me-check/headlines/";
const lookAgainAfter = 2 * 60 * 1000; // looks for newer stories every 2 minutes
const mostMatches = 100;

const newsScroll = find("news-scroll");

// On a computer only the news scrolls. On a phone the whole page does (see the end of style.css).
const pageScrolls = matchMedia("(max-width: 800px), (max-width: 1000px) and (max-height: 500px)");
function howFar() {
  return pageScrolls.matches ? window.scrollY : newsScroll.scrollTop;
}
function toStart() {
  newsScroll.scrollTop = 0;
  if (pageScrolls.matches && window.scrollY > 0 && document.activeElement !== searchBox) window.scrollTo(0, 0);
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
  line.className = "with-summary";
  line.append(link, hasSummary ? summaryButton(story.title, story.from, function () { return story.about || searchSummary(story); }) :
    sourceLink(story.title, story.link), about);
  if (story.also) {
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

function showBigNews(news) {
  shown = news;
  waiting = null;
  closeSummary();
  showNewer.hidden = true;
  if (searchBox.value.trim()) return; // the search is open. The news is there when it closes.
  newsList.replaceChildren();
  find("market-news").hidden = false;

  // First the three stories that most news companies reported in the last 12 hours. Then all others by day.
  const aboutMarket = showMarketNews(news.stories); // todays-market.js
  const stories = news.stories.filter(function (story) { return !aboutMarket.includes(story); });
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
    } else if (shown && howFar() > 40) {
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
  return saved.stories.map(function ([title, link, number, minutes, shelf]) {
    const from = saved.sites[number][1];
    return { title: title, link: link, from: from, shelf: shelf, date: new Date(minutes * 60000).toISOString(), words: searchWords(title + " " + from) };
  });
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
    toStart();
    if (waiting || shown) showBigNews(waiting || shown);
    else lookForNews();
    return;
  }
  showNewer.hidden = true;
  find("market-news").hidden = true; // a search shows only its matches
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
  const found = all.filter(function (story) {
    return words.every(function (word) { return story.words.some(function (one) { return one.startsWith(word); }); });
  });
  find("news-title").textContent = "News with “" + text + "”";
  find("news-updated").textContent = found.length === 0 ? "" : (found.length > mostMatches ? "The newest " + mostMatches + " of " + found.length + " headlines" :
    found.length === 1 ? "1 headline" : found.length + " headlines") + ", " + days;
  find("news-updated").classList.remove("behind");
  newsList.replaceChildren();
  if (found.length === 0) {
    newsList.append(make("p", olderLoading ? "Looking at older days…" :
      "No headline from the " + days + " has “" + text + "” in it. Check the spelling, or try fewer words."));
  } else {
    const list = make("ul");
    list.className = "headlines";
    list.append(...found.slice(0, mostMatches).map(storyLine));
    newsList.append(list);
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

// After the last story, scrolling on moves the page to the small print. Scrolling up then
// first moves the page back, and after that the news.
window.addEventListener("scroll", function () {
  document.body.classList.toggle("past-news", !pageScrolls.matches && window.scrollY > 4);
  const head = document.querySelector(".news-head");
  document.body.classList.toggle("numbers-stay", pageScrolls.matches && head.getBoundingClientRect().top < parseFloat(getComputedStyle(head).top) + 1);
}, { passive: true });

lookForNews();
if (searchBox.value.trim()) search(); // the browser kept your words after a refresh

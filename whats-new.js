// "What's new on your Watch List": one row between My Watch List and the cards, on the Stocks and ETFs
// pages. Click it to see what changed since your last visit, and the dividend payments coming up.
// It covers everything in the lists you changed, on both pages.
//
// How it knows what is new: whats-new.json holds the newest checked facts of every company and fund
// (make-pages.js makes it from dividends.js, lawsuits.js and background.js). Your browser keeps a small
// copy of the facts about your own stocks. Next time, whatever differs from that copy is new. So it
// never guesses, and nobody but you knows when you were here or what is in your lists.
//
// News comes from news-watch.json, the same file as Watch List news on the News page.

const watchNewsFile = "https://raw.githubusercontent.com/GIT-Entertainment/Let-me-check/headlines/news-watch.json";
const mostNews = 6; // headlines, and at most 2 about one company, so that one can't fill the box
const mostPayments = 6;

// "NASDAQ:MSFT" and "US:MSFT" are the same stock, so both become "US:MSFT". make-pages.js uses this too.
function factsKey(stock) {
  const [exchange, symbol] = stock.split(":");
  return (/^TSX/.test(exchange) ? exchange : "US") + ":" + symbol;
}

const newRow = { open: false, lists: "", facts: null, news: null, seen: null };

// ---------- 1. YOUR STOCKS ----------
// Only lists you changed yourself. Our starting lists are not yours, so they have no "new since".
function watchedStocks() {
  const found = new Map();
  for (const type of ["stock", "etf"]) {
    for (const name of Object.keys(startingListsOf[type])) {
      if (!wasSaved(storageName(type, name))) continue;
      for (const stock of loadList(type, name)) if (!found.has(factsKey(stock))) found.set(factsKey(stock), { type: type, stock: stock });
    }
  }
  return found;
}

function watchedName(one) {
  const symbol = one.stock.split(":")[1];
  if (one.type === "etf") return symbol;
  return (names[one.stock] || companyName(one.stock) || symbol).replace(/,? (?:Inc|Corp|Corporation|Ltd|Limited|plc)\.?$/i, "");
}


// ---------- 2. YOUR LAST VISIT ----------
// Kept in your browser: the facts as they were today ("now"), and on your last visit before today ("before").
// So what is new stays in the box for the whole day, however often you look.
function rememberFacts(mine) {
  const today = new Date().toLocaleDateString("en-CA");
  const kept = readSaved("whats-new") || {};
  const before = kept.now && kept.now.day !== today ? kept.now : kept.before || null;
  const facts = {};
  for (const key of mine.keys()) facts[key] = newRow.facts[key] ? shortFacts(newRow.facts[key]) : {};
  keepSaved("whats-new", { before: before, now: { day: today, time: Date.now(), facts: facts } });
  return before;
}

// What has to be remembered about one: its newest payment, its newest report about lawsuits, and its CEO.
function shortFacts(known) {
  return { paid: known.paid && known.paid[0] ? known.paid[0][0] : undefined, filed: known.filed, ceo: known.ceo };
}


// ---------- 3. WHAT CHANGED ----------
function dayText(date) {
  return date.toLocaleDateString("en-CA", { month: "short", day: "numeric", ...(date.getFullYear() !== new Date().getFullYear() && { year: "numeric" }) });
}
function dayOfText(date) {
  return dayText(new Date(date + "T12:00"));
}

// 0.25 and "USD" is "$0.25 USD a share". Yen have no cents.
function paymentText(amount, money, type) {
  const number = money === "JPY" ? "¥" + amount : "$" + amount.toFixed(Math.max(2, String(amount).split(".")[1]?.length || 0));
  return number + " " + money + (type === "etf" ? " a unit" : " a share");
}

// "Jensen (Jen-Hsun) Huang" and "Jensen Huang" are the same person, so only the last name counts.
function lastName(name) {
  return name.replace(/\([^)]*\)/g, "").replace(/,? (?:Jr|Sr|II|III|IV)\.?$/, "").trim().split(/\s+/).pop().toLowerCase();
}

// Something counts as new only if we had checked it on your last visit too. Otherwise a company that we
// checked for the first time would look as if something happened to it.
function changesOf(one, known, old) {
  if (!known || !old) return [];
  const found = [];
  const monthAgo = new Date(Date.now() - 30 * 86400000).toLocaleDateString("en-CA");
  if (old.paid && known.paid && known.paid[0]) {
    for (const [date, amount] of known.paid) {
      if (date > old.paid && date > monthAgo) {
        found.push({ one: one, text: "New dividend: " + paymentText(amount, known.money, one.type), from: "Payment date " + dayOfText(date) + " · checked " + dayOfText(known.checked) });
      }
    }
  }
  if (old.filed && known.filed > old.filed) {
    found.push({ one: one, text: "New official report with a part about lawsuits", from: "Report filed " + dayOfText(known.filed) });
  }
  if (old.ceo && known.ceo && known.ceo[1] > old.ceo[1] && lastName(known.ceo[0]) !== lastName(old.ceo[0])) {
    found.push({ one: one, text: "Official documents now name " + known.ceo[0] + " as CEO", from: "Document of " + dayOfText(known.ceo[1]) });
  }
  return found;
}

function newsSince(mine, since) {
  const count = {};
  const found = [];
  for (const story of [...newRow.news].sort(function (a, b) { return b.date.localeCompare(a.date); })) {
    if (new Date(story.date) <= since || !/^https?:\/\//.test(story.link)) continue;
    const key = story.of.flatMap(function ([, ...ids]) { return ids; }).map(factsKey).find(function (id) { return mine.has(id); });
    if (!key) continue;
    count[key] = (count[key] || 0) + 1;
    if (count[key] <= 2) found.push({ one: mine.get(key), story: story, from: story.from + " · " + dayText(new Date(story.date)) });
  }
  return found;
}

function paymentsComing(mine) {
  const today = new Date().toLocaleDateString("en-CA");
  const found = [];
  for (const [key, one] of mine) {
    const known = newRow.facts[key];
    for (const [date, amount] of known?.paid || []) {
      if (date >= today) found.push({ one: one, date: date, text: paymentText(amount, known.money, one.type), from: (date === today ? "Payment date today" : "Payment date " + dayOfText(date)) + " · checked " + dayOfText(known.checked) });
    }
  }
  return found.sort(function (a, b) { return a.date.localeCompare(b.date); });
}


// ---------- 4. THE ROW ----------
function newLine(item) {
  const line = make("li");
  const name = make("a", watchedName(item.one));
  name.href = detailsAddress(item.one.type, item.one.stock);
  const about = make("div");
  if (item.story) {
    const link = make("a", item.story.title);
    link.href = item.story.link;
    link.target = "_blank";
    link.rel = "noopener";
    about.append(link);
    // See story-box.js
    if (item.story.about) opensHere(link, { title: item.story.title, address: link.href, from: item.story.from, day: dayText(new Date(item.story.date)),
      getText: function () { return item.story.about; }, pages: [[watchedName(item.one), name.href]] });
  } else about.append(item.text);
  about.append(make("small", item.from));
  line.append(name, about);
  return line;
}

function newPart(title, items, none) {
  const part = make("div");
  part.append(make("h3", title));
  if (items.length === 0) part.append(make("p", none));
  else {
    const list = make("ul");
    list.append(...items.map(newLine));
    part.append(list);
  }
  return part;
}

// "on Tuesday", "yesterday" or "on December 12"
function lastVisitText(time) {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(time).setHours(0, 0, 0, 0)) / 86400000);
  if (days === 1) return "yesterday";
  return "on " + new Date(time).toLocaleDateString("en-CA", days < 7 ? { weekday: "long" } : { month: "long", day: "numeric" });
}

function drawRow(words, count, parts) {
  const row = find("whats-new");
  const button = make("button");
  button.type = "button";
  button.setAttribute("aria-expanded", String(newRow.open));
  button.setAttribute("aria-controls", "whats-new-list");
  button.append(make("strong", "What's new"));
  if (count > 0) button.append(make("b", String(count)));
  button.append(make("span", words));
  button.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4.5l5 5 5-5"/></svg>');
  const more = make("div");
  more.id = "whats-new-list";
  more.hidden = !newRow.open;
  more.append(...parts);
  button.addEventListener("click", function () {
    newRow.open = !newRow.open;
    more.hidden = !newRow.open;
    button.setAttribute("aria-expanded", String(newRow.open));
  });
  row.replaceChildren(button, more);
  row.hidden = false;
}

async function loadJson(address) {
  const answer = await fetch(address, { cache: "no-cache", signal: AbortSignal.timeout?.(15000) });
  if (!answer.ok) throw new Error("No answer");
  return answer.json();
}

async function showWhatsNew() {
  const mine = watchedStocks();
  const lists = [...mine.keys()].join();
  if (lists === newRow.lists) return; // nothing changed, so the row stays as it is
  newRow.lists = lists;
  if (mine.size === 0) {
    find("whats-new").hidden = true;
    return;
  }
  // The row has its place right away, so the cards under it don't move when the rest arrives.
  if (find("whats-new").hidden) drawRow("on your Watch List", 0, [make("p", "Loading…")]);

  if (!newRow.facts) newRow.facts = await loadJson("whats-new.json").catch(function () { return null; });
  if (!newRow.news) newRow.news = await loadJson(watchNewsFile).then(function (file) { return file.stories; }).catch(function () { return null; });
  if (newRow.lists !== lists) return; // you changed a list while it loaded
  if (!newRow.facts) {
    newRow.lists = ""; // it tries again next time
    drawRow("could not load", 0, [make("p", "This part could not load. Check your internet connection, then refresh the page.")]);
    return;
  }

  const before = rememberFacts(mine);
  const weekAgo = Date.now() - 7 * 86400000; // the news file goes back 7 days
  const since = before ? Math.max(before.time, weekAgo) : Date.now() - 2 * 86400000;
  const changes = before ? [...mine].flatMap(function ([key, one]) { return changesOf(one, newRow.facts[key], before.facts[key]); }) : [];
  const allNews = newRow.news ? newsSince(mine, since) : [];
  const news = allNews.slice(0, mostNews);
  const items = [...changes, ...news]; // checked facts first, then the news
  const coming = paymentsComing(mine);
  const when = before ? lastVisitText(before.time) : "";

  const first = newPart(before ? "Since your last visit " + when : "News of the last 2 days", items, newRow.news ? "Nothing new about your stocks and ETFs." : "Nothing new in our checked facts.");
  const second = newPart("Dividend payments coming up", coming.slice(0, mostPayments), "No confirmed payment dates right now.");
  if (coming.length > mostPayments) second.append(make("p", "And " + (coming.length - mostPayments) + " more later. Open a company's page to see its dividends."));

  const notes = make("div");
  notes.className = "hint";
  if (!before) notes.append(make("p", "From your next visit on another day, this also shows new dividends, reports and CEOs."));
  if (!newRow.news) notes.append(make("p", "The news could not load."));
  if (before && before.time < weekAgo) notes.append(make("p", "The news here goes back 7 days."));
  if (allNews.length > news.length) notes.append(make("p", "More headlines are under Watch List news on the News page."));
  // Say plainly what we haven't checked, so an empty place never looks like "nothing happened".
  for (const [part, what, only] of [["checked", "dividends"], ["filed", "lawsuits", "stock"], ["ceo", "CEO", "stock"]]) {
    const unchecked = [...mine].filter(function ([key, one]) { return !newRow.facts[key]?.[part] && (!only || one.type === only); }).map(function ([, one]) { return watchedName(one); });
    if (unchecked.length === 0) continue;
    notes.append(make("p", "Not checked by us yet, " + what + ": " + (unchecked.length > 5 ? unchecked.length + " of your " + (only ? "stocks" : "stocks and ETFs") : unchecked.join(", ")) + "."));
  }
  if (coming.length > 0) notes.append(make("p", "A dividend goes only to people who owned the shares before the company's cut-off date."));

  const words = items.length > 0 ? (before ? "since " + (when === "yesterday" ? when : when.slice(3)) : "on your Watch List") :
    before ? "Nothing new since " + (when === "yesterday" ? when : when.slice(3)) : "on your Watch List";
  drawRow(words, items.length, [first, second, notes]);
}

showWhatsNew();
whenListsChange(showWhatsNew);

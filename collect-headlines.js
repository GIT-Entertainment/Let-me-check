// The headline collector. GitHub runs it several times an hour (see .github/workflows/news.yml).
// It is not part of any page. It reads GDELT's new files, keeps the headlines that
// match our stocks, ETFs and GICs, and saves them for the details pages.
// For the News page it saves three more files: the important stories, and all headlines for the search,
// with the older days in a file of their own, so that the search starts quickly.
// To run it by hand: node collect-headlines.js a-folder
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");
const { createHash } = require("crypto");
const { worldSites, countsAsNews, tidyTitle, bigNews, sameNews } = require("./big-news.js");

const folder = process.argv[2];
const mostDays = Number(process.argv[3]) || 30; // how far back the first run looks
const keepDays = 45;      // older headlines are thrown away
const mostStories = 15;   // for each company or topic
const notTopics = ["big-news.json", "news-search.json", "news-search-older.json", "news-watch.json"]; // the files of the News page
const shelves = 64;       // the summaries for the search are in this many small files, "news-about-0" and so on
const newsPageDays = 7;   // how far back the News page goes
const source = "https://storage.googleapis.com/data.gdeltproject.org/gdeltv2/";
const aboutSource = "https://storage.googleapis.com/data.gdeltproject.org/gdeltv3/gal/"; // the short descriptions
const quarter = 15 * 60 * 1000; // GDELT makes one file every 15 minutes

// Use the same lists and rules as the website.
const code = ["lists.js", "news-rules.js"].map(function (file) {
  return fs.readFileSync(path.join(__dirname, file), "utf8");
}).join("\n");
const site = vm.runInNewContext(code + `
  ;({ stockLists, wikipediaPages, moreNames, banks, fundTopics, groupTopics, rateTopics, newsSites, asianSites,
      companySearch, fundSearch, oneFundSearch, groupSearch, bankSearch, rateSearch, headlinePattern, doubleMeaning, fileName, siteOf, bestStories, isLawFirmAdvert })`);

// Everything we look for. The same company is searched for once.
function allSearches() {
  const ids = {}; // which stocks each company search is about, such as ["NASDAQ:SHOP", "TSX:SHOP"]
  const searches = {};
  const add = function (search, stocks = []) {
    if (!searches[search.file]) searches[search.file] = search;
    (ids[search.file] ||= new Set());
    for (const stock of stocks) if (stock) ids[search.file].add(stock);
  };
  for (const stock of Object.values(site.stockLists).flat()) {
    add(site.companySearch((site.wikipediaPages[stock] || site.moreNames[stock]).replace(/ \(.*\)$/, ""), [stock.split(":")[1]], true), [stock]);
  }
  const started = { ...ids }; // the companies of the lists above
  for (const [name, us, symbol] of JSON.parse(fs.readFileSync(path.join(__dirname, "companies.json"), "utf8"))) {
    // "RY" means "TSX:RY". A small company has its market in front already, such as "TSXV:PNG".
    const toronto = symbol && (symbol.includes(":") ? symbol : "TSX:" + symbol);
    // Alphabet is "Alphabet (Google)" here. It is the same company, so its Toronto symbol belongs to both.
    const same = Object.keys(started).find(function (file) { return started[file].has(us) || started[file].has(toronto); });
    if (same) for (const stock of [us, toronto]) if (stock) ids[same].add(stock);
    add(site.companySearch(name, [us, toronto].filter(Boolean).map(function (stock) { return stock.split(":")[1]; }), false), [us, toronto]);
  }
  for (const [name, stock] of JSON.parse(fs.readFileSync(path.join(__dirname, "funds.json"), "utf8"))) {
    add(site.oneFundSearch(stock.split(":")[1], name), [stock]);
  }
  for (const topic of site.fundTopics) add(site.fundSearch(topic));
  for (const group of Object.keys(site.groupTopics)) add(site.groupSearch(group));
  for (const bank of Object.keys(site.banks)) add(site.bankSearch(bank));
  for (const country of Object.keys(site.rateTopics)) add(site.rateSearch(country));
  return Object.values(searches).filter(function (search) { return search.file.split("-")[1]; }).map(function (search) {
    const words = [...search.words, ...(search.symbols || [])].map(function (word) { return wordsOf(word)[0]; }).filter(Boolean);
    return { file: search.file, name: search.words[0].replace(/ ETF$/, ""), ids: [...(ids[search.file] || [])], company: search.company, pattern: site.headlinePattern(search), firstWords: new Set(words) };
  });
}

function wordsOf(text) {
  return text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

function plainText(text) {
  return text.replace(/&#x([0-9a-f]+);/gi, function (all, code) { return String.fromCodePoint(parseInt(code, 16)); })
    .replace(/&#(\d+);/g, function (all, code) { return String.fromCodePoint(Number(code)); })
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}

// Opens a zip file with one file inside.
function unzip(data) {
  const end = data.lastIndexOf(Buffer.from("PK\x05\x06"));
  const entry = data.readUInt32LE(end + 16);
  const size = data.readUInt32LE(entry + 20);
  const start = data.readUInt32LE(entry + 42);
  const from = start + 30 + data.readUInt16LE(start + 26) + data.readUInt16LE(start + 28);
  return zlib.inflateRawSync(data.subarray(from, from + size));
}

// Reads one GDELT file. Gives back null if it can't be read.
async function readFile(time) {
  const name = new Date(time).toISOString().replace(/[-:T]/g, "").slice(0, 14);
  for (let turn = 1; turn <= 3; turn++) {
    try {
      const answer = await fetch(source + name + ".gkg.csv.zip", { signal: AbortSignal.timeout(30000) });
      if (answer.status === 404) return null;
      if (!answer.ok) throw new Error("status " + answer.status);
      const stories = [];
      const data = unzip(Buffer.from(await answer.arrayBuffer()));
      for (let start = 0, end; start < data.length; start = end + 1) {
        end = data.indexOf(10, start); // 10 is the end of a line
        if (end === -1) end = data.length;
        // Most lines are from other sites. Looking at their first part only saves time.
        const parts = data.toString("utf8", start, Math.min(end, start + 1500)).split("\t", 5);
        const from = site.siteOf(parts[3] || "");
        if (!(Object.hasOwn(site.newsSites, from) || Object.hasOwn(worldSites, from)) || !/^https?:\/\//.test(parts[4])) continue;
        const line = data.toString("utf8", start, end);
        const title = line.match(/<PAGE_TITLE>(.*?)<\/PAGE_TITLE>/);
        if (!title) continue;
        const text = plainText(title[1]);
        if (text.length < 20 || /Stock Price, News/i.test(text)) continue; // not a story
        stories.push({ title: text.slice(0, 250), link: parts[4], site: from, date: new Date(time).toISOString() });
      }
      return JSON.parse(JSON.stringify(stories)); // a clean copy, so the big file can leave the memory
    } catch (error) {
      if (turn === 3) console.log("Skipped", name, error.message);
    }
  }
  return null;
}

function load(file) {
  try {
    return JSON.parse(fs.readFileSync(path.join(folder, file + ".json"), "utf8"));
  } catch (error) {
    return null;
  }
}

// ---------- THE NEWS PAGE ----------
// All headlines of the last days, made small: [title, link, number of the site, minutes since 1970].
function loadPool() {
  if (!load("news-search")) return null;
  return ["news-search", "news-search-older"].map(load).filter(Boolean).flatMap(function (saved) {
    return saved.stories.map(function ([title, link, number, minutes]) {
      return { title: title, link: link, site: saved.sites[number][0], date: new Date(minutes * 60000).toISOString() };
    });
  });
}

// The start of a day in world time, "days" days before "date".
function startOfDay(date, days) {
  return new Date(new Date(date).setUTCHours(0, 0, 0, 0) - days * 86400000).toISOString();
}

// ---------- THE SUMMARIES ON THE NEWS PAGE ----------
// News sites write a short description of each story themselves, for search engines and link previews.
// GDELT collects these too, in another list with one file for each minute (many minutes have none).
// We show that text as it is. A story without one gets no summary: we never write or guess one. The page then shows "Source".
function linkKey(link) {
  return link.replace(/^https?:\/\/(?:www\.)?/, "").replace(/[?#].*$/, "").replace(/\/$/, "");
}

function tidyAbout(text, title) {
  text = plainText(String(text || "").replace(/<[^>]*>/g, " "));
  if (text.length < 40 || tidyTitle(text).toLowerCase() === tidyTitle(title).toLowerCase()) return "";
  if (text.length <= 300) return text;
  const start = text.slice(0, 300);
  const sentence = start.match(/^.{80,}[.!?]["”’]?(?= )/s); // whole sentences, if they fit
  return sentence ? sentence[0] : start.replace(/\s+\S*$/, "") + "…";
}

// Gives back { a link: its description } for these headlines.
// "from" is null the first time. Then all the days are read, at the minutes that have files.
async function readAbouts(stories, saved, from, until) {
  const wanted = new Map();
  for (const story of stories) if (!saved[linkKey(story.link)]) wanted.set(linkKey(story.link), story);
  const times = [];
  const start = Math.floor((from || until - keepDays * 86400000) / quarter) * quarter;
  for (let time = start; time <= until; time += 60000) {
    const minute = new Date(time).getUTCMinutes() % 15;
    if (from || minute >= 1 && minute <= 3) times.push(time);
  }
  const best = {};
  await Promise.all(Array.from({ length: 16 }, async function () {
    while (times.length > 0) {
      const name = new Date(times.shift()).toISOString().replace(/[-:T]/g, "").slice(0, 14);
      try {
        const answer = await fetch(aboutSource + name + ".gal.json.gz", { signal: AbortSignal.timeout(20000) });
        if (!answer.ok) continue; // no file for this minute
        for (const line of zlib.gunzipSync(Buffer.from(await answer.arrayBuffer())).toString("utf8").split("\n")) {
          const link = line.match(/"url": "([^"]+)"/);
          const story = link && wanted.get(linkKey(link[1]));
          if (!story) continue;
          const found = JSON.parse(line);
          const about = tidyAbout(found.desc, story.title);
          // The same address can be read more than once. The text nearest in time fits the headline best.
          const apart = Math.abs(new Date(found.date) - new Date(story.date));
          if (about && !(best[linkKey(story.link)]?.apart <= apart)) best[linkKey(story.link)] = { about: about, apart: apart };
        }
      } catch (error) {
        console.log("Skipped the descriptions of", name, error.message);
      }
    }
  }));
  const abouts = {};
  for (const story of stories) {
    const key = linkKey(story.link);
    const about = saved[key] || best[key]?.about;
    if (about) abouts[key] = about;
  }
  return abouts;
}

// Gives a function that looks up the summary of a story. A text that a site uses for several
// different stories is about the site, not about the story. Adverts of law firms don't count either.
// Neither do the texts of opinion sites: they are often written to make you curious, not to tell the story.
function summaries(stories, abouts) {
  const titles = {};
  for (const story of stories) {
    const about = abouts[linkKey(story.link)];
    if (about) (titles[about] ||= new Set()).add(story.title.toLowerCase());
  }
  return function (story) {
    const about = (abouts[linkKey(story.link)] || "").replace(/^.{0,60}\/ ?PRNewswire ?\/ ?-+ ?/, "");
    if (/\(opinion\)/.test(nameOf(story.site))) return undefined;
    return about && titles[abouts[linkKey(story.link)]].size < 3 && !site.isLawFirmAdvert({ site: story.site, title: about }) ? about : undefined;
  };
}

// The summaries for the search on the News page, from the files of the last time.
function shelfOf(link) {
  let sum = 0;
  for (const letter of link) sum = (sum * 31 + letter.codePointAt(0)) % 1000003;
  return sum % shelves;
}

function loadShelves() {
  const abouts = {};
  for (let shelf = 0; shelf < shelves; shelf++) {
    for (const [link, about] of Object.entries(load("news-about-" + shelf) || {})) abouts[linkKey(link)] = about;
  }
  return abouts;
}

function nameOf(address) {
  return worldSites[address] || site.newsSites[address];
}

// Gives a function that tells which searches fit a headline. Looking up each word of a headline is
// much faster than trying every search on it.
function finder(searches) {
  const byWord = new Map();
  for (const search of searches) {
    for (const word of search.firstWords) byWord.set(word, [...(byWord.get(word) || []), search]);
  }
  return function (title) {
    const possible = new Set(wordsOf(title).flatMap(function (word) { return byWord.get(word) || []; }));
    return [...possible].filter(function (search) { return search.pattern.test(title); });
  };
}

// The headlines of the News page: each once, the newest first.
function newsPagePool(stories, newest) {
  const oldest = startOfDay(newest, newsPageDays);
  const seen = new Set();
  return stories.filter(function (story) {
    const name = nameOf(story.site);
    const key = name + " " + tidyTitle(story.title).toLowerCase();
    if (!name || !countsAsNews(name) || site.asianSites.includes(story.site)) return false;
    if (story.date < oldest || seen.has(story.link) || seen.has(key)) return false;
    seen.add(story.link);
    seen.add(key);
    return true;
  }).sort(function (a, b) { return b.date.localeCompare(a.date); });

}

function saveNewsPage(pool, aboutOf, time, newest, fitting) {
  // The companies and funds in a headline: the name, and then the stocks it has, such as ["Shopify", "TSX:SHOP"].
  const ofWhom = function (title) {
    return fitting(title).filter(function (search) { return /^(company|etf)-/.test(search.file); })
      .map(function (search) { return [search.name, ...search.ids]; });
  };
  const { big: events, watch } = bigNews(pool.map(function (story) { return { ...story, about: aboutOf(story), name: nameOf(story.site) }; }), ofWhom);
  // Too few headlines means that something went wrong. Then the last good files stay.
  if (pool.length < 200 || events.length < 3) {
    console.log("News page kept as it was: only " + pool.length + " headlines and " + events.length + " important stories");
    return;
  }
  const save = function (file, what) { fs.writeFileSync(path.join(folder, file + ".json"), JSON.stringify(what)); };
  const shelf = Array.from({ length: shelves }, function () { return {}; });
  for (const story of pool) {
    if (aboutOf(story)) shelf[shelfOf(story.link)][story.link] = aboutOf(story);
  }
  shelf.forEach(function (abouts, number) { save("news-about-" + number, abouts); });
  // Which headlines are about the same news, so the search can show related ones: { event: [places in "stories"] }.
  // The name of an event is a short code made from its first story, so it stays the same.
  const eventOf = sameNews(pool);
  const eventsIn = function (some) {
    const events = {};
    some.forEach(function (story, place) {
      if (eventOf.has(story)) (events[createHash("sha256").update(eventOf.get(story)).digest("hex").slice(0, 7)] ||= []).push(place);
    });
    return events;
  };
  const saveSearch = function (file, some) {
    const sites = [...new Set(some.map(function (story) { return story.site; }))];
    save(file, {
      sites: sites.map(function (address) { return [address, nameOf(address)]; }),
      stories: some.map(function (story) { return [tidyTitle(story.title), story.link, sites.indexOf(story.site), Math.round(new Date(story.date) / 60000), ...(aboutOf(story) ? [shelfOf(story.link)] : [])]; }),
      events: eventsIn(some),
    });
  };
  // Today and the two days before it are in the first file. The older file hardly changes during a
  // day, so a browser that has it doesn't need to download it again.
  const recent = startOfDay(newest, 2);
  saveSearch("news-search", pool.filter(function (story) { return story.date >= recent; }));
  saveSearch("news-search-older", pool.filter(function (story) { return story.date < recent; }));
  save("big-news", { time: time, newest: newest, sites: new Set(pool.map(function (story) { return nameOf(story.site); })).size, stories: events });
  save("news-watch", { time: time, newest: newest, stories: watch });
  console.log("Watch List news: " + watch.length + " reports");
  console.log("News page: " + events.length + " important stories from " + pool.length + " headlines, " + events.filter(function (one) { return one.about; }).length + " with a summary");
}

async function run() {
  fs.mkdirSync(folder, { recursive: true });
  const now = Date.now();
  const newest = Math.floor(now / quarter) * quarter;
  const last = load("updated");
  // Look back one extra hour each time, because some files arrive late.
  const pool = loadPool();
  const first = Math.min(
    Math.max(newest - mostDays * 86400000, last ? new Date(last.newest).getTime() - 3600000 : 0),
    pool ? newest : newest - newsPageDays * 86400000); // the first time, the News page needs all its days
  const times = [];
  for (let time = first; time <= newest; time += quarter) times.push(time);
  // When the News page gets more days than before, the missing older days are read once.
  if (pool && last && (last.newsPageDays || 3) < newsPageDays) {
    const from = new Date(startOfDay(newest, newsPageDays)).getTime();
    const until = pool.reduce(function (least, story) { return Math.min(least, new Date(story.date).getTime()); }, first);
    for (let time = from; time < until; time += quarter) times.push(time);
  }

  const stories = [];
  let read = 0;
  let newestRead = 0;
  await Promise.all(Array.from({ length: 8 }, async function () {
    while (times.length > 0) {
      const time = times.shift();
      const found = await readFile(time);
      if (!found) continue;
      read++;
      newestRead = Math.max(newestRead, time);
      stories.push(...found);
    }
  }));
  if (read === 0) throw new Error("GDELT had no files to read");

  const matches = {};
  const patterns = {};
  const searches = allSearches();
  const doubled = new Set(site.doubleMeaning.map(function (name) { return site.fileName("company", name); }));
  for (const search of searches) if (doubled.has(search.file)) patterns[search.file] = search.pattern;
  const fitting = finder(searches);
  for (const story of stories) {
    if (!Object.hasOwn(site.newsSites, story.site)) continue; // only for the News page
    const asian = site.asianSites.includes(story.site);
    for (const search of fitting(story.title)) {
      if (!asian || search.company) (matches[search.file] ||= []).push(story);
    }
  }

  const oldest = new Date(now - keepDays * 86400000).toISOString();
  const names = new Set([...Object.keys(matches), ...fs.readdirSync(folder).filter(function (file) { return /^[a-z]+-.*\.json$/.test(file) && !notTopics.includes(file) && !file.startsWith("news-about"); }).map(function (file) { return file.slice(0, -5); })]);
  const lists = {};
  for (const name of names) {
    const all = [...(load(name) || []), ...(matches[name] || [])].filter(function (story) {
      // For a name that means something else too, the saved headlines are checked again. So the wrong ones of before go out.
      return story.date > oldest && (!patterns[name] || patterns[name].test(story.title));
    });
    lists[name] = site.bestStories(all, mostStories);
  }

  // The summaries. Those of the last time are in the saved files.
  const newestTime = new Date(newestRead).toISOString();
  const pagePool = newsPagePool([...stories, ...(pool || [])], newestTime);
  const listed = Object.values(lists).flat();
  const known = loadShelves();
  for (const story of listed) if (story.about) known[linkKey(story.link)] = story.about;
  const all = [...pagePool, ...listed];
  const aboutOf = summaries(all, await readAbouts(all, known, last?.summaries ? first - quarter : null, now));

  for (const name of names) {
    const place = path.join(folder, name + ".json");
    const list = lists[name].map(function (story) { return { ...story, about: aboutOf(story) }; });
    // Also when there are none: an empty file, so a page never asks for a file that does not exist.
    fs.writeFileSync(place, JSON.stringify(list));
  }
  fs.rmSync(path.join(folder, "news-abouts.json"), { force: true }); // from before there were shelves
  saveNewsPage(pagePool, aboutOf, new Date(now).toISOString(), newestTime, fitting);
  fs.writeFileSync(path.join(folder, "updated.json"), JSON.stringify({ time: new Date(now).toISOString(), newest: new Date(newestRead).toISOString(), newsPageDays: newsPageDays, summaries: true }));
  console.log(listed.filter(aboutOf).length + " of " + listed.length + " headlines on the details pages have a summary");
  console.log(read + " files read, " + stories.length + " headlines, " + names.size + " companies and topics saved");
}

run().catch(function (error) {
  console.error(error);
  process.exit(1);
});

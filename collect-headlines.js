// The headline collector. GitHub runs it every hour (see .github/workflows/news.yml).
// It is not part of any page. It reads GDELT's new files, keeps the headlines that
// match our stocks, ETFs and GICs, and saves them for the details pages.
// To run it by hand: node collect-headlines.js a-folder
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const folder = process.argv[2];
const mostDays = Number(process.argv[3]) || 30; // how far back the first run looks
const keepDays = 45;      // older headlines are thrown away
const mostStories = 15;   // for each company or topic
const source = "https://storage.googleapis.com/data.gdeltproject.org/gdeltv2/";
const quarter = 15 * 60 * 1000; // GDELT makes one file every 15 minutes

// Use the same lists and rules as the website.
const code = ["lists.js", "news-rules.js"].map(function (file) {
  return fs.readFileSync(path.join(__dirname, file), "utf8");
}).join("\n");
const site = vm.runInNewContext(code + `
  ;({ stockLists, wikipediaPages, banks, fundTopics, groupTopics, rateTopics, newsSites, asianSites,
      companySearch, fundSearch, oneFundSearch, groupSearch, bankSearch, rateSearch, headlinePattern, siteOf, bestStories })`);

// Everything we look for. The same company is searched for once.
function allSearches() {
  const searches = {};
  const add = function (search) { if (!searches[search.file]) searches[search.file] = search; };
  for (const stock of Object.values(site.stockLists).flat()) {
    add(site.companySearch(site.wikipediaPages[stock].replace(/ \(.*\)$/, ""), [stock.split(":")[1]], true));
  }
  for (const [name, us, toronto] of JSON.parse(fs.readFileSync(path.join(__dirname, "companies.json"), "utf8"))) {
    add(site.companySearch(name, [us && us.split(":")[1], toronto].filter(Boolean), false));
  }
  for (const [name, stock] of JSON.parse(fs.readFileSync(path.join(__dirname, "funds.json"), "utf8"))) {
    add(site.oneFundSearch(stock.split(":")[1], name));
  }
  for (const topic of site.fundTopics) add(site.fundSearch(topic));
  for (const group of Object.keys(site.groupTopics)) add(site.groupSearch(group));
  for (const bank of Object.keys(site.banks)) add(site.bankSearch(bank));
  for (const country of Object.keys(site.rateTopics)) add(site.rateSearch(country));
  return Object.values(searches).filter(function (search) { return search.file.split("-")[1]; }).map(function (search) {
    const words = [...search.words, ...(search.symbols || [])].map(function (word) { return wordsOf(word)[0]; }).filter(Boolean);
    return { file: search.file, company: search.company, pattern: site.headlinePattern(search), firstWords: new Set(words) };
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
        if (!Object.hasOwn(site.newsSites, from) || !/^https?:\/\//.test(parts[4])) continue;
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

async function run() {
  fs.mkdirSync(folder, { recursive: true });
  const now = Date.now();
  const newest = Math.floor(now / quarter) * quarter;
  const last = load("updated");
  // Look back one extra hour each time, because some files arrive late.
  const first = Math.max(newest - mostDays * 86400000, last ? new Date(last.newest).getTime() - 3600000 : 0);
  const times = [];
  for (let time = first; time <= newest; time += quarter) times.push(time);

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

  // Looking up each word of a headline is much faster than trying every search on it.
  const matches = {};
  const byWord = new Map();
  for (const search of allSearches()) {
    for (const word of search.firstWords) byWord.set(word, [...(byWord.get(word) || []), search]);
  }
  for (const story of stories) {
    const asian = site.asianSites.includes(story.site);
    const possible = new Set(wordsOf(story.title).flatMap(function (word) { return byWord.get(word) || []; }));
    for (const search of possible) {
      if (asian && !search.company) continue;
      if (search.pattern.test(story.title)) (matches[search.file] ||= []).push(story);
    }
  }

  const oldest = new Date(now - keepDays * 86400000).toISOString();
  const names = new Set([...Object.keys(matches), ...fs.readdirSync(folder).filter(function (file) { return /^[a-z]+-.*\.json$/.test(file); }).map(function (file) { return file.slice(0, -5); })]);
  for (const name of names) {
    const all = [...(load(name) || []), ...(matches[name] || [])].filter(function (story) { return story.date > oldest; });
    const place = path.join(folder, name + ".json");
    if (all.length > 0) fs.writeFileSync(place, JSON.stringify(site.bestStories(all, mostStories)));
    else fs.rmSync(place, { force: true });
  }
  fs.writeFileSync(path.join(folder, "updated.json"), JSON.stringify({ time: new Date(now).toISOString(), newest: new Date(newestRead).toISOString() }));
  console.log(read + " files read, " + stories.length + " headlines, " + names.size + " companies and topics saved");
}

run().catch(function (error) {
  console.error(error);
  process.exit(1);
});

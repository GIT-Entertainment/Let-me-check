// The safety check. GitHub runs it on every change (.github/workflows/check.yml), and it fails with
// a list of what is wrong, so a broken change is seen before or right after it goes live.
// Run it yourself in the website's folder with: node checks/check.js
// It only reads. The one thing it writes is a throwaway copy of the website, to try make-pages.js on.
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const problems = [];
const wrong = function (text) { problems.push(text); };
const read = function (file) { return fs.readFileSync(file, "utf8"); };
const here = fs.readdirSync(".");
const pages = here.filter(function (file) { return file.endsWith(".html"); });
const programs = here.filter(function (file) { return file.endsWith(".js"); });


// ---------- 1. EVERY PROGRAM FILE CAN BE READ BY A BROWSER ----------
// One missing bracket stops a whole file, and every page that uses it.
for (const file of programs) {
  try {
    new vm.Script(read(file), { filename: file });
  } catch (error) {
    wrong(file + " has a writing mistake: " + error.message);
  }
}


// ---------- 2. EVERY DATA FILE IS COMPLETE ----------
const dataFiles = here.filter(function (file) { return file.endsWith(".json"); })
  .concat(fs.readdirSync("facts").map(function (file) { return "facts/" + file; }));
for (const file of dataFiles) {
  try {
    JSON.parse(read(file));
  } catch (error) {
    wrong(file + " can't be read: " + error.message);
  }
}


// ---------- 3. EVERY PAGE HAS ITS SAFETY RULE AND FINDS ITS FILES ----------
for (const file of pages) {
  const text = read(file);
  const rules = text.match(/<meta http-equiv="Content-Security-Policy" content="default-src 'none';/g) || [];
  if (rules.length !== 1) wrong(file + " must have its safety rule (Content-Security-Policy) exactly once, found " + rules.length);
  if ((text.match(/<title>[^<]+<\/title>/g) || []).length !== 1) wrong(file + " must have one title");
  // The code after ?v= makes browsers fetch new versions. One page must use one code.
  const codes = new Set();
  for (const found of text.matchAll(/(?:src|href)="\/?([\w.-]+\.(?:js|css|svg|png|woff2|json))(?:\?v=(\w+))?"/g)) {
    if (!fs.existsSync(found[1])) wrong(file + " asks for " + found[1] + ", which does not exist");
    if (found[2]) codes.add(found[2]);
    else if (/\.(js|css)$/.test(found[1])) wrong(file + " loads " + found[1] + " without a ?v= code");
  }
  if (codes.size > 1) wrong(file + " uses different ?v= codes: " + [...codes].join(", "));
}
// ---------- 3b. THE PROGRAMS OF ONE PAGE FIT TOGETHER ----------
// A browser reads all the programs of a page as one. If two of them give the same name to two things
// (const, let, class), the second file stops and the page breaks, although each file alone is fine.
// So read them together, in the page's own order, for every page, also the own pages in folders.
const ownFolders = here.filter(function (name) { return !name.startsWith(".") && name !== "node_modules" && fs.statSync(name).isDirectory(); });
const allPages = pages.concat(ownFolders.flatMap(function (folder) {
  return fs.readdirSync(folder).filter(function (file) { return file.endsWith(".html"); }).map(function (file) { return folder + "/" + file; });
}));
const alreadyTried = new Map(); // the same set of programs is tried once
for (const file of allPages) {
  const used = [];
  for (const found of read(file).matchAll(/<script([^>]*)\ssrc="\/?([\w.\/-]+\.js)(?:\?[^"]*)?"/g)) {
    if (/type="module"/.test(found[1]) || !fs.existsSync(found[2])) continue; // a module keeps its names to itself
    used.push(found[2]);
  }
  const key = used.join(" ");
  if (!alreadyTried.has(key)) {
    let fault = "";
    const starts = []; // the line where each file starts, to name the file of a fault
    let together = "";
    for (const program of used) {
      starts.push([together.split("\n").length, program]);
      together += read(program) + "\n;\n";
    }
    try {
      new vm.Script(together, { filename: "together" });
    } catch (error) {
      const line = Number((String(error.stack).match(/together:(\d+)/) || [])[1]);
      const where = starts.filter(function (start) { return start[0] <= line; }).pop();
      fault = error.message + (where ? " (in " + where[1] + ", line " + (line - where[0] + 1) + ")" : "");
    }
    alreadyTried.set(key, fault);
  }
  if (alreadyTried.get(key)) wrong(file + ": its programs don't fit together: " + alreadyTried.get(key));
}


// Lines that other jobs and Google depend on.
const mustStay = [
  ["index.html", "google-site-verification", 1],
  ["index.html", "TradingView's figures on", 1],
  ["etfs.html", "TradingView's figures on", 1]
];
for (const [file, words, times] of mustStay) {
  const count = read(file).split(words).length - 1;
  if (count !== times) wrong(file + ' must hold "' + words + '" ' + times + " time, found " + count);
}


// Cloudflare's limits for the address rules (_redirects): 2,000 plain rules and 100 with a star or a colon.
// Every rule after the first one with a star counts as one with a star, so those must come last.
let plainRules = 0, starRules = 0;
for (const line of read("_redirects").split("\n")) {
  if (!line.trim() || line.startsWith("#")) continue;
  if (starRules > 0 || /[*:]/.test(line.split(/\s+/)[0])) starRules++;
  else plainRules++;
}
if (starRules > 100) wrong("_redirects has " + starRules + " rules from its first rule with a star on, and Cloudflare allows 100. Rules with a star must be the last lines");
if (plainRules > 2000) wrong("_redirects has " + plainRules + " plain rules, and Cloudflare allows 2,000");


// Visitors' lists are read and saved in saved.js only, so sign-in later has to change one file.
for (const file of programs) {
  if (file === "saved.js") continue;
  if (/localStorage\.\w+\(\s*(?:"(?:list-|gic-list-|my-gics|names"|other-versions)|storageName\()/.test(read(file))) wrong(file + " reads or saves a visitor's lists by itself. That belongs in saved.js");
}


// ---------- 4. THE LISTS AND FACTS FIT TOGETHER ----------
// The fact files are loaded the way a page loads them: one after the other, sharing their names.
const shared = vm.createContext({});
const factFiles = ["lists.js", "dividends.js", "lawsuits.js", "background.js", "fund-numbers.js"];
let loaded = true;
for (const file of factFiles) {
  try {
    vm.runInContext(read(file), shared, { filename: file });
  } catch (error) {
    loaded = false;
    wrong(file + " stops when it is loaded: " + error.message);
  }
}
if (loaded) {
  const get = function (name) { return vm.runInContext(name, shared); };
  const most = get("maximum");
  for (const [kind, lists] of [["Stocks", get("stockLists")], ["ETFs", get("etfLists")]]) {
    for (const name in lists) {
      const list = lists[name];
      if (!Array.isArray(list) || list.length === 0) wrong(kind + " list " + name + " is empty");
      else {
        if (list.length > most) wrong(kind + " list " + name + " has " + list.length + " names, the most is " + most);
        if (new Set(list).size !== list.length) wrong(kind + " list " + name + " has a name twice");
      }
    }
  }
  // Everyone with an own page has that page.
  const own = get("ownPages");
  for (const id in own) {
    if (!fs.existsSync(own[id] + ".html")) wrong("ownPages in lists.js names " + own[id] + ", but " + own[id] + ".html does not exist (run node make-pages.js)");
  }
}


// ---------- 5. NO PRIVATE ADDRESS IN PUBLIC FILES ----------
// The only email address the website may show is hello@letmecheck.ca.
const allowed = /^(hello@letmecheck\.ca|[\w.+-]+@users\.noreply\.github\.com)$/;
for (const file of pages.concat(programs, ["README.md", "counter/README.md", "news-timer/README.md"])) {
  for (const found of read(file).match(/[\w.+-]+@[\w-]+(\.[a-z]{2,})+\b/gi) || []) {
    if (!allowed.test(found)) wrong(file + " holds an email address that is not hello@letmecheck.ca");
  }
}


// ---------- 6. THE OWN PAGES CAN STILL BE MADE ----------
// On a throwaway copy, so nothing here changes. If info.html lost a line make-pages.js looks for, this fails.
const copy = fs.mkdtempSync(path.join(os.tmpdir(), "website-check-"));
try {
  fs.cpSync(".", copy, { recursive: true, filter: function (from) { return !/(^|\/)(\.git|node_modules)$/.test(from); } });
  execFileSync("node", ["make-pages.js"], { cwd: copy, stdio: "pipe" });
} catch (error) {
  wrong("make-pages.js could not make the own pages: " + (String(error.stderr || "") + String(error.stdout || "") || error.message).trim().slice(-600));
} finally {
  fs.rmSync(copy, { recursive: true, force: true });
}


if (problems.length === 0) {
  console.log("All good: " + programs.length + " program files, " + dataFiles.length + " data files and " + allPages.length + " pages checked, and the own pages can be made.");
} else {
  console.log(problems.length + (problems.length === 1 ? " problem" : " problems") + " found:");
  for (const one of problems) console.log("- " + one);
  process.exitCode = 1;
}

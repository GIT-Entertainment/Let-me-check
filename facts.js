// The checked facts of one company or fund: its past dividends, its lawsuits and its background.
// They are kept in dividends.js, lawsuits.js and background.js, and make-pages.js puts each
// company's part in its own small file, such as facts/nasdaq-nvda.json. So a visitor only loads
// the company they look at, and the page stays as quick when there are thousands of them.

const loadedFacts = {};

// Gives { dividends, lawsuits, background }, with only the parts we have checked. It is empty when we
// have checked nothing yet, and "problem" when the file could not load.
function loadFacts(stock) {
  if (!stock) return Promise.resolve({});
  if (!loadedFacts[stock]) {
    loadedFacts[stock] = getFacts(stock).catch(function () {
      delete loadedFacts[stock]; // so that opening the section again tries again
      return "problem";
    });
  }
  return loadedFacts[stock];
}

async function getFacts(stock) {
  // The same code after "?v=" as the other files, so nobody sees old facts after a change.
  const code = document.querySelector('script[src*="facts.js"]').getAttribute("src").split("?")[1];
  const answer = await fetch("/" + factsFile(stock) + (code ? "?" + code : ""));
  if (answer.status === 404) return {}; // we have no file for this one
  if (!answer.ok) throw new Error("The facts did not load.");
  return answer.json();
}

// "NYSE:BRK.B" becomes "facts/nyse-brk-b.json".
function factsFile(stock) {
  return "facts/" + stock.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
}


// ---------- LAWSUITS ----------
// After this many days the page says how old the report is. Yearly reports can take longer than
// quarterly ones, so an old report can still be the newest. We look for new ones every day.
const reportIsOldAfter = 100;
const yearlyReportIsOldAfter = 400;

// The official part of the Lawsuits section, or an empty list if we have no summary yet.
// "official" is this company's part of lawsuits.js.
function lawsuitParts(official) {
  if (!official) return [];
  const filed = new Date(official.filed + "T12:00");

  const parts = [make("h3", "From the company's official report")];
  parts.push(make("p", "Report from " + niceDate(filed) + ", for the period that ended on " +
    niceDate(new Date(official.through + "T12:00")) + ". Claims in a lawsuit are not proven facts."));
  const oldAfter = official.yearly ? yearlyReportIsOldAfter : reportIsOldAfter;
  if (new Date() - filed > oldAfter * 24 * 60 * 60 * 1000) {
    parts.push(make("p", "This report is more than " + (official.yearly ? "a year" : "3 months") + " old, so some of this may have changed."));
  }
  if (official.opening) parts.push(make("p", official.opening));
  if (official.cases.length > 0) {
    const list = make("ul");
    for (const [title, status, about] of official.cases) {
      const item = make("li");
      item.append(make("strong", title + ": "), make("strong", status + "."), " " + about);
      item.children[1].className = "status";
      list.append(item);
    }
    parts.push(list);
  }
  parts.push(make("p", "Companies can leave out smaller cases, and a report gives the company's own side."));
  parts.push(outsideLink("Read the official report (look for “Legal Proceedings” or “Contingencies”)", official.report));
  return parts;
}

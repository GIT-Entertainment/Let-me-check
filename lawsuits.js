// Lawsuits and investigations, for the Lawsuits button on the details pages.
// Every summary was read in the company's own report to the US regulator (the SEC), never
// guessed. We only say what the report says. A claim in a lawsuit is not a proven fact.
//
// filed:   the day the company handed in the report
// through: the last day the report covers
// report:  the page where anyone can check it
// opening: used when the report names no big case
// cases:   the title, where it stands, and what it is about
//
// Companies report every three months. When a new report comes out, read it and update
// everything here. The page warns visitors by itself when a report is getting old.
const officialLawsuits = {
  "NASDAQ:NVDA": {
    filed: "2026-12-09", through: "2026-10-25",
    report: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
    cases: [
      ["Investors and crypto mining, from 2018", "Settlement agreed, waiting for the court's approval",
        "Investors said Nvidia misled them about how many of its chips were bought for crypto mining. Nvidia set aside $107 million, on top of what it expects insurance to pay."],
      ["Investors and Megaspeed, from November 2026", "Open",
        "Two lawsuits claim Nvidia misled investors about Megaspeed and about relationships of its CEO, Jensen Huang. A third claims the documents for a June 2026 bond sale left out important facts."],
      ["Shareholders against Nvidia's leaders", "Five are new, and the older ones are on hold",
        "Shareholders sued directors and managers on the company's behalf. Five of these lawsuits came in November and December 2026. The older ones wait for the crypto mining case to finish."],
      ["Government investigations", "Ongoing",
        "The SEC, the US Justice and Commerce departments and several states are looking into Megaspeed and other customers, export rules, the CEO's relationships and what Nvidia told the public."],
      ["Chips delivered to Taiwan", "Nvidia is still reviewing it",
        "Nvidia is checking if deliveries involving one customer broke US export rules. It says fines are reasonably possible and could be large, but it can't estimate them yet."],
    ],
  },
  "NASDAQ:MSFT": {
    filed: "2026-10-28", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm",
    cases: [
      ["LinkedIn and privacy in Ireland", "LinkedIn is appealing",
        "Ireland's privacy regulator fined LinkedIn, which Microsoft owns, in October 2024. It said LinkedIn's targeted ads broke Europe's privacy law."],
      ["Other claims", "Open",
        "Microsoft had $582 million set aside for legal claims. It says it could lose about $400 million more, but it does not expect serious harm to the company."],
    ],
  },
  "NASDAQ:GOOGL": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm",
    cases: [
      ["US government: Google Search", "Google lost, and both sides are appealing",
        "A court ruled against Google in August 2024. It limited how Google can distribute its search, and ordered it to share some search data with competitors."],
      ["US government: online ads", "Google lost in part, and plans to appeal",
        "In April 2025 a court ruled that Google's tools for website owners unfairly shut out rivals. In September 2026 it refused to break up the ad business, and ordered changes to how it works."],
      ["Europe: Android phones", "Final, Google lost",
        "Europe's top court turned down Google's last appeal in July 2026. Google paid $5.2 billion, including interest."],
      ["Europe: online ads", "Google is appealing",
        "The European Commission fined Google €3.0 billion in September 2025 for favouring its own ad services."],
      ["Europe: Google Play and Search", "Google is appealing",
        "In July 2026 the European Commission fined Google €430 million over Google Play and €460 million over Search, under its rules for big technology companies."],
      ["PriceRunner, a shopping comparison site", "Google is appealing",
        "In July 2026 a Swedish court ordered Google to pay about $2.1 billion plus interest and costs, over how it shows shopping results."],
      ["Google Play app store in the US", "Settled",
        "A court approved the settlement with the US states in August 2026. Google also settled with Epic Games in March 2026, and is following the changes a court ordered."],
    ],
  },
  "NASDAQ:AVGO": {
    filed: "2026-12-16", through: "2026-11-01",
    report: "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm",
    opening: "Broadcom's report names no single big case. It says the company is in a number of legal actions that are normal for its business, and that it does not expect them to do serious harm to its results.",
    cases: [],
  },
  "NASDAQ:AMD": {
    filed: "2026-11-04", through: "2026-09-26",
    report: "https://www.sec.gov/Archives/edgar/data/2488/000000248826000191/amd-20260926.htm",
    opening: "AMD reported no major legal cases for these three months. It says it is part of various legal actions that are normal for its business.",
    cases: [],
  },
  "NASDAQ:PLTR": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000048/pltr-20260930.htm",
    cases: [
      ["Investors, from 2022", "Dismissed, and the investors are appealing",
        "Investors said Palantir misled them about its business. A court dismissed the case in April 2025. An appeals court heard both sides in March 2026, and the report gives no decision yet."],
    ],
  },
};

// After this many days a newer report is probably out.
const reportIsOldAfter = 100;

// The official part of the Lawsuits section, or an empty list if we have no summary yet.
function lawsuitParts() {
  // The same company can be opened by its US or its Toronto symbol.
  const key = [id, otherVersions[id], listed && listed.us].find(function (one) {
    return one && Object.hasOwn(officialLawsuits, one);
  });
  if (type !== "stock" || !key) return [];
  const official = officialLawsuits[key];
  const filed = new Date(official.filed + "T12:00");

  const parts = [make("h3", "From the company's official report")];
  parts.push(make("p", "Filed on " + niceDate(filed) + ", for the period that ended on " +
    niceDate(new Date(official.through + "T12:00")) + ". Claims in a lawsuit are not proven facts."));
  if (new Date() - filed > reportIsOldAfter * 24 * 60 * 60 * 1000) {
    parts.push(make("p", "A newer report is probably out, so some of this may have changed."));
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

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
  "NASDAQ:CRWD": {
    filed: "2026-11-23", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/crwd-20261031.htm",
    cases: [
      ["Delta Air Lines and the July 2024 computer crash", "Open",
        "Delta sued in October 2024 over the faulty CrowdStrike update that crashed many Windows computers. In May 2025 the court threw out some of Delta's claims and let others go on."],
      ["Airline passengers and the July 2024 crash", "Dismissed, and the passengers asked the US Supreme Court to step in",
        "Passengers sued over delayed and cancelled flights. Two courts sided with CrowdStrike, in June 2025 and May 2026."],
      ["Shareholders against CrowdStrike's leaders", "Dismissed",
        "Shareholders sued directors and managers on the company's behalf after the crash. Courts dismissed these lawsuits in March and April 2026."],
      ["Government questions", "One closed, one ongoing",
        "The US Justice Department asked for information about the crash, and CrowdStrike says it is cooperating. Earlier investigations by the Justice Department and the SEC, into how some sales were reported, closed with no action."],
    ],
  },
  "NASDAQ:PANW": {
    filed: "2026-11-19", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/1327567/000132756726000033/panw-20261031.htm",
    cases: [
      ["Centripetal Networks and patents", "Palo Alto Networks lost, and appeals are going on",
        "In 2024 a jury decided that Palo Alto Networks used Centripetal's patented inventions. A judge lowered the damages to $114 million. With interest, the company has set aside $153 million."],
      ["Finjan and patents", "Palo Alto Networks won, and the case is on appeal",
        "Finjan sued in 2014 over its patents. In March 2025 a judge ruled that Palo Alto Networks did not use the patented inventions still in the case."],
    ],
  },
  "NASDAQ:FTNT": {
    filed: "2026-10-30", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1262039/000126203926000027/ftnt-20260930.htm",
    cases: [
      ["Investors, from 2025", "Open",
        "Investors said Fortinet misled them about its business, including how many customers would replace their old firewalls in 2026. Fortinet says the case has no merit, and asked the court in June 2026 to dismiss it."],
      ["Shareholders against Fortinet's leaders", "On hold",
        "Shareholders sued on the company's behalf over similar events. These lawsuits wait for the investors' case to finish."],
      ["Alorica, a customer", "Fortinet won, and Alorica is appealing",
        "Alorica sued in 2019 and said Fortinet broke its warranty. A jury sided fully with Fortinet in October 2024."],
    ],
  },
  "NASDAQ:ZS": {
    filed: "2026-12-02", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/1713683/000171368326000257/zs-20261031.htm",
    opening: "Zscaler's report names no single big case. It says the company is part of various legal matters from time to time, and that it does not expect any of them to do serious harm.",
    cases: [],
  },
  "NYSE:NET": {
    filed: "2026-11-05", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000061/cloud-20260930.htm",
    opening: "Cloudflare's report names no single big lawsuit. It says it does not expect any of its legal cases to do serious harm.",
    cases: [
      ["US trade rules", "Closed by the US Treasury, with no penalty",
        "Cloudflare told the US government that it may have broken rules on exports and sanctions. The Treasury office for sanctions closed its review in April 2026. The report does not say if the Commerce Department has finished."],
    ],
  },
  "NASDAQ:OKTA": {
    filed: "2026-12-02", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/1660134/000166013426000087/okta-20261031.htm",
    opening: "Okta reported no major legal cases as of October 31, 2026.",
    cases: [],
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

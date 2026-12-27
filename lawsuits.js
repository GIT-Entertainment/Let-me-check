// Lawsuits and investigations, for the Lawsuits button on the details pages.
// Every summary was read in the company's own official report, never guessed. For most
// companies that is a report to the US regulator (the SEC). We only say what the report says. A claim in a lawsuit is not a proven fact.
//
// filed:   the date of the report
// through: the last day the report covers
// report:  the page where anyone can check it
// opening: used when the report names no big case
// cases:   the title, where it stands, and what it is about
//
// yearly:  true for a report that comes out once a year
//
// Companies report every three months. When a new report comes out, read it and update
// everything here. The page warns visitors by itself when a report is getting old.
const officialLawsuits = {
  "NASDAQ:NVDA": {
    filed: "2026-12-09", through: "2026-10-25",
    report: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
    cases: [
      ["Investors and crypto mining, from 2018", "Settlement agreed, waiting for the court's approval",
        "Investors said Nvidia misled them about how many of its chips were bought for crypto mining. The settlement is $290 million in total. Nvidia set aside $107 million, on top of what it expects insurance to pay."],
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
  "NASDAQ:AAPL": {
    filed: "2026-11-03", through: "2026-09-26",
    report: "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm",
    cases: [
      ["US government and the iPhone", "Open",
        "The US Justice Department and several states sued in March 2024. They claim Apple built or tried to build an illegal monopoly in smartphones. Other lawsuits make similar claims and ask for money."],
      ["Epic Games and the App Store", "At the US Supreme Court",
        "In April 2025 a judge ruled that Apple broke an order about letting apps link to other ways to pay, and banned fees on those purchases. An appeals court said in December 2025 that Apple can charge some fee. In June 2026 the Supreme Court agreed to look at one part of the case."],
      ["Europe: rules for app makers", "Apple is appealing",
        "The European Commission fined Apple €500 million in April 2025. It said Apple stopped app makers from pointing customers to offers outside the App Store."],
      ["Europe: other app stores", "Ongoing",
        "The Commission is also checking if Apple's contract terms for app makers and other app stores break its rules. It shared its first findings in April 2025."],
    ],
  },
  "TSX:SHOP": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000068/shop-20260930.htm",
    opening: "Shopify says it has no major lawsuits or claims open, and does not know of any that it expects to do serious harm.",
    cases: [],
  },
  "TSX:CSU": {
    filed: "2026-11-06", through: "2026-09-30",
    report: "https://www.csisoftware.com/wp-content/uploads/2026/11/CSI-Financial-Statement-Q326-Final.pdf",
    opening: "Constellation Software's report names no single big case. It says the company faces lawsuits and claims from time to time, and that it does not expect them to do serious harm.",
    cases: [],
  },
  "NYSE:CRM": {
    filed: "2026-12-03", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000260/crm-20261031.htm",
    cases: [
      ["Backpage and sex trafficking", "Open, and several cases are on hold",
        "Hundreds of people have sued Salesforce. They say its software helped the website Backpage, and that Backpage's business led to them being trafficked. Salesforce says a US law on internet companies protects it, and it is fighting the cases."],
      ["Slack's investors, from 2019", "Finished, with no trial",
        "Investors said Slack, which Salesforce now owns, misled them when its shares first went on sale. The federal case ended in Slack's favour in November 2025. The investors dropped the state case in 2026."],
    ],
  },
  "NYSE:IBM": {
    filed: "2026-10-22", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/51143/000005114326000095/ibm-20260930.htm",
    opening: "IBM's report names no single big case. It says the company faces many kinds of claims, such as claims about patents, jobs, privacy and contracts, and that the money it set aside for them in these three months was small for its size.",
    cases: [],
  },
  "NASDAQ:INTC": {
    filed: "2026-10-30", through: "2026-09-26",
    report: "https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm",
    cases: [
      ["VLSI and patents", "Open, with wins and losses on both sides",
        "VLSI says Intel's chips use its patented inventions. A US jury awarded VLSI about $949 million in 2022, and that case has no final decision yet. An earlier award of $2.2 billion was undone on appeal. Intel has set aside about $1.0 billion."],
      ["Europe: payments to computer makers", "Intel is appealing",
        "The European Commission says Intel paid to hold back products with rival chips. In December 2025 a court lowered the fine to €237 million. Intel has set aside $312 million."],
      ["EireOg and patents", "Mostly on hold",
        "EireOg sued Intel's customers over Intel chips, and claims more than $2.0 billion. In the first trial, in April 2026, a jury found that Cisco did not use the patented inventions."],
      ["Investors, from 2024", "Dismissed, and the investors are appealing",
        "Investors said Intel misled them about its chip-making business. A court sided with Intel in July 2025."],
      ["The US government's stake in Intel", "Open",
        "A shareholder sued Intel's directors and the US Commerce Department in March 2026, to undo the August 2025 deal that gave the government shares. Intel asked the court to dismiss it."],
      ["Security flaws in chips", "Intel won, and customers are appealing",
        "Customers sued over a flaw called Downfall. A US court sided with Intel in September 2026. Two older cases about other flaws are still open in Canada."],
    ],
  },
  "NASDAQ:AMZN": {
    filed: "2026-10-30", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm",
    cases: [
      ["Unfair competition", "Open",
        "Since 2020 the US government, several states and private groups have sued in the US, Canada and the UK. They claim Amazon fixed prices and built a monopoly, and some ask for billions of dollars. Amazon denies it."],
      ["US government: online ads", "Open",
        "In August 2026 the Federal Trade Commission and 22 states sued. They claim Amazon misled advertisers about the lowest prices in its ad auctions. Texas filed its own lawsuit. Amazon denies it."],
      ["Xockets and patents", "Open",
        "Xockets says Amazon's cloud computers use its patented inventions. It sued in June 2025. A US trade agency started its own investigation in June 2026."],
      ["Face, voice and other body data", "Open",
        "Lawsuits in Illinois claim that products such as Alexa and Amazon Photos collected body data without following the state's law. Amazon denies it."],
      ["Audible credits", "Open",
        "Customers in the US and Ontario say it is against the law for Audible credits to expire. Amazon denies it."],
    ],
  },
  "NASDAQ:WMT": {
    filed: "2026-11-30", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/104169/000010416926000174/wmt-20261031.htm",
    cases: [
      ["Opioid medicines", "Many settled, some still open",
        "Walmart's pharmacies were sued over the opioid crisis. In August 2026 courts closed two lawsuits after small settlements, including one by the US Justice Department. Other cases in the US and Canada go on."],
      ["Equal pay at Asda in the UK", "Open",
        "About 77,000 current and former store workers say their work is worth the same pay as warehouse work. Walmart sold Asda in 2021, but agreed to cover part of the cost. A new hearing began in November 2026."],
      ["Spark delivery drivers", "Partly settled",
        "In 2026 Walmart settled with the Federal Trade Commission and some states over how drivers were paid. Lawsuits about whether drivers are employees go on."],
      ["Mexico: suppliers", "Walmart is appealing",
        "Mexico's competition regulator fined Walmart's company there about $5 million in December 2024, over payments it asked from suppliers."],
      ["India: Flipkart", "Ongoing",
        "Two Indian authorities are looking at Flipkart, which Walmart mostly owns. One is about rules for foreign investors, and the other about fair competition."],
    ],
  },
  "NASDAQ:COST": {
    filed: "2026-12-16", through: "2026-11-22",
    report: "https://www.sec.gov/Archives/edgar/data/909832/000090983226000185/cost-20261122.htm",
    cases: [
      ["Refunds of US import taxes", "Open",
        "Members sued in 2026. They want back the import taxes (tariffs) that they say Costco passed on to them in higher prices."],
      ["Opioid medicines", "Some still open",
        "Costco's pharmacies were sued over the opioid crisis. Many of these cases were settled or dismissed. Costco is fighting the rest."],
      ["Privacy on Costco.com", "Open",
        "Customers say trackers on the website shared private information. In November 2024 a judge let most of the case go on."],
      ["Workers' pay and second jobs", "Open",
        "Workers in California and Washington State sued over breaks, pay and limits on second jobs. The case about second jobs goes to trial in March 2027."],
      ["Kirkland tequila", "Dismissed, and a customer is appealing",
        "Customers claimed the tequila was not made only from agave, as its label says. A judge dismissed the case in October 2026."],
    ],
  },
  "TSX:DOL": {
    filed: "2026-12-10", through: "2026-11-01",
    report: "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf",
    opening: "Dollarama's report names no lawsuit. It lists lawsuits only as one of the general risks of its business.",
    cases: [],
  },
  "TSX:CTC.A": {
    filed: "2026-02-18", through: "2026-01-03", yearly: true,
    report: "https://s201.q4cdn.com/326551073/files/doc_financials/2025/ar/AIF-EN.pdf",
    opening: "Canadian Tire's yearly report names no single big case. It says the company is part of a number of legal and regulatory matters, and that it does not expect them to do serious harm.",
    cases: [],
  },
  "NYSE:NKE": {
    filed: "2026-10-02", through: "2026-08-31",
    report: "https://www.sec.gov/Archives/edgar/data/320187/000032018726000193/nke-20260831.htm",
    cases: [
      ["Belgium: import taxes", "Nike is appealing",
        "Belgium's customs office says Nike paid too little tax on products it brought in, starting in its 2018 business year. Nike disagrees. It says a loss could be large, and that a decision could take several years."],
    ],
  },
  "TSX:QSR": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1618756/000161875626000056/qsr-20260930.htm",
    cases: [
      ["Burger King workers", "Open",
        "Former workers sued over a rule that stopped Burger King restaurants from hiring each other's staff. They say it broke competition law. Talks to settle failed in March 2026."],
      ["The purchase of Carrols", "Settlement agreed, waiting for the court's approval",
        "Former owners of Carrols, a large restaurant operator, sued in October 2024 over how Restaurant Brands bought the company. The two sides agreed to settle in July 2026."],
    ],
  },
  "TSX:L": {
    filed: "2026-11-18", through: "2026-10-10",
    report: "https://dis-prod.assetful.loblaw.ca/content/dam/loblaw-companies-limited/creative-assets/loblaw-ca/investor-relations-reports/annual/2026/LCL_Q3%202026_RTS.pdf",
    cases: [
      ["Opioid medicines", "Open in some provinces",
        "British Columbia sued many companies, including two owned by Loblaw, for the cost of the opioid crisis. A trial is planned for February 2028. Similar cases are open in Alberta and Saskatchewan. Loblaw says they have no merit."],
      ["Shoppers Drug Mart store owners", "Mostly decided in Shoppers' favour",
        "Store owners said Shoppers broke its contract with them. Courts turned down most of their claims, but found that Shoppers kept some money from drug makers that it should have passed on."],
    ],
  },
  "NYSE:MCD": {
    filed: "2026-11-06", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm",
    opening: "This report says nothing major has changed since McDonald's yearly report from February 2026, which we link to below. That report names no single big case. It lists common kinds of claims, from restaurant owners, suppliers, workers and customers, and says McDonald's does not expect them to do serious harm.",
    cases: [],
  },
  "NYSE:KO": {
    filed: "2026-10-28", through: "2026-10-02",
    report: "https://www.sec.gov/Archives/edgar/data/21344/000162828026067844/ko-20261002.htm",
    cases: [
      ["US taxes", "Coca-Cola is appealing",
        "The US tax office says Coca-Cola paid too little tax for 2007 to 2009. A tax court mostly agreed. Coca-Cola paid $6.0 billion in 2024 and wants it back. An appeals court heard the case in June 2026, and the report gives no decision yet."],
    ],
  },
  "NASDAQ:PEP": {
    filed: "2026-10-08", through: "2026-09-05",
    report: "https://www.sec.gov/Archives/edgar/data/77476/000007747626000048/pep-20260905.htm",
    cases: [
      ["Plastic waste", "Two dismissed and on appeal, two open",
        "New York State, Baltimore, Los Angeles County and the US Virgin Islands sued over plastic pollution. Courts dismissed the New York case in 2024 and the last part of the Baltimore case in July 2026. PepsiCo does not expect serious harm."],
    ],
  },
  "NASDAQ:SBUX": {
    filed: "2026-11-12", through: "2026-09-27",
    report: "https://www.sec.gov/Archives/edgar/data/829224/000082922426000162/sbux-20260927.htm",
    opening: "Starbucks names no single big case. It says it faces lawsuits about unions, jobs, injuries to customers, shareholders and consumer claims, and that it does not expect any of them to do serious harm.",
    cases: [],
  },
  "NASDAQ:TSLA": {
    filed: "2026-10-22", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1318605/000162828026066775/tsla-20260930.htm",
    cases: [
      ["Deadly Autopilot crash in 2019", "Tesla lost, and is appealing",
        "In August 2025 a jury said Tesla was one third to blame for a crash in Florida. Tesla was ordered to pay its share of $129 million for the harm done, plus $200 million as a punishment."],
      ["What Tesla said about self-driving", "Open",
        "Car buyers say Tesla made its driving technology sound better than it is. In October 2026 an appeals court ruled that one case can't go on as a class action in its current form. Another began in June 2026."],
      ["Investors, from 2025", "Open",
        "Investors say Tesla misled them about Autopilot, Full Self-Driving and Robotaxi. Tesla asked the court in April 2026 to dismiss the case."],
      ["Treatment of workers", "Open",
        "California's civil rights office sued over race discrimination and harassment at Tesla, and a trial began in September 2026. A US government office has a similar case."],
      ["Shareholders against Tesla's leaders", "Dismissed, and the shareholders are appealing",
        "Shareholders sued directors on the company's behalf over Elon Musk's other companies, X and xAI. A court dismissed the lawsuits in April 2026."],
      ["Government questions", "Ongoing",
        "US safety, financial and justice authorities have asked for information about crashes, driving technology and other topics. Tesla says no ongoing investigation has found wrongdoing, as far as it knows."],
    ],
  },
  "NYSE:F": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/37996/000003799626000191/f-20260930.htm",
    cases: [
      ["Versata software", "Ford lost in part, and part goes back to trial",
        "A jury decided in 2022 that Ford broke its contract and used Versata's trade secrets. In May 2026 an appeals court brought back $82 million of the award, and ordered a new trial over how much the trade secrets were worth."],
      ["Gearboxes in Australia", "Ford lost, and the amount is not decided",
        "Owners of Focus, Fiesta and EcoSport cars sued over faulty automatic gearboxes. A trial in September 2026 looked at how much Ford should pay."],
      ["Taxes in Brazil", "Ford is appealing",
        "Tax authorities say Ford owes tax linked to its old factory in Bahia. Ford has put up about $400 million as security, and thinks the chance of losing is remote."],
      ["Mustang fire", "Finished, Ford lost",
        "A jury awarded $103 million to the owner of a 2016 Mustang that caught fire. Ford's last appeal failed in September 2026, and it has paid."],
    ],
  },
  "NYSE:UBER": {
    filed: "2026-11-04", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1543151/000154315126000041/uber-20260930.htm",
    cases: [
      ["Are drivers employees? California", "Open",
        "California sued in May 2020 and says drivers should have been treated as employees. Voters changed the law in November 2020, so the case is only about the time before that."],
      ["Are drivers employees? Switzerland and France", "Uber is fighting the decisions",
        "Swiss courts treated drivers and food couriers as employees. Authorities in both countries want Uber to pay into social security."],
      ["New Jersey job insurance", "Open",
        "New Jersey says Uber owes money to its job loss insurance for 2019 to 2023. Uber already paid for 2014 to 2018."],
    ],
  },
  "TSX:CNR": {
    filed: "2026-10-30", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/16868/000001686826000041/a2026q3fsnotes.htm",
    opening: "CN names no single big lawsuit. It says it faces claims over injuries, illness, accidents and damage, and had $277 million set aside for them.",
    cases: [
      ["Old industrial site in Illinois", "CN says it is not responsible",
        "The US environment agency says CN could have to help pay to clean up a former zinc plant. CN gave its answer in August 2025, and nothing new had happened by October 2026."],
    ],
  },
  "TSX:CP": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/16875/000001687526000033/cp-20260930.htm",
    cases: [
      ["Lac-Mégantic train disaster, 2013", "CPKC won, and the last steps are being finished",
        "Quebec, residents and insurers sued over the accident, which involved another railway's train. Courts found CPKC was not the cause. In May 2026 the Supreme Court of Canada refused to hear an appeal."],
      ["Land sale in Calgary", "A new trial is ordered",
        "A court had told CPKC and Alberta to pay a property developer $165 million plus interest. In July 2025 an appeals court set that aside and ordered a new trial."],
      ["Taxes in Mexico", "CPKC is appealing",
        "Mexico's tax office wants about $528 million for 2014, including interest and penalties. CPKC expects to win. It also asked for an international panel to decide, in March 2026."],
    ],
  },
  "TSX:AC": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://content.presspage.com/uploads/3167/43d7de7b-0a28-4e05-a60a-6dd5288d4e50/q32026aircanadaconsolidatedfinancialstatementsnotes-english.pdf",
    opening: "Air Canada's report names no lawsuit. It says the airline set aside $28 million in the spring of 2026 for a legal matter, plus $41 million in interest, but does not say what it is about.",
    cases: [],
  },
  "TSX:RY": {
    filed: "2026-12-03", through: "2026-10-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/1000275/000119312526485878/d103274dex2.htm",
    cases: [
      ["Tax fraud case in France", "Lost, and final",
        "In March 2024 a French court convicted RBC's trust company in the Bahamas of helping with inheritance tax fraud. Its appeal failed, so the conviction is final."],
      ["UK government bonds", "Settled, waiting for the court's approval",
        "Investors in the US sued several banks over how they traded UK government bonds. RBC agreed to settle for an amount it calls immaterial."],
      ["Vacation pay for investment advisors", "Open",
        "A case in Ontario about vacation and public holiday pay for investment advisors. A court allowed it to go ahead as a class action in December 2022."],
    ],
  },
  "TSX:TD": {
    filed: "2026-12-03", through: "2026-10-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/947263/000094726326000100/ex993.htm",
    cases: [
      ["Money laundering controls in the US", "Pleaded guilty in 2024, on probation",
        "TD's US business pleaded guilty over weak checks against money laundering. One charge was conspiracy to launder money. TD paid about US$3.1 billion. It has five years of probation, an outside monitor and a limit on how large its US banks can grow."],
      ["TD shareholders", "Open",
        "Shareholders in the US and Canada say TD misled them about its money laundering controls. In October 2026 a US judge let part of the case go ahead. In November 2026 an Ontario court allowed a class action, and TD is appealing."],
      ["First Horizon shareholders", "Dismissed, under appeal",
        "Shareholders of First Horizon, a US bank that TD had planned to buy, say TD misled them too. A judge dismissed the class action in November 2025. Three investment funds filed their own cases in February 2026."],
      ["Fees and pay", "Open",
        "Class actions in Canada about bank fees, currency exchange fees, mortgage prepayment charges and vacation pay for some employees."],
    ],
  },
  "TSX:MFC": {
    filed: "2026-11-04", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1086888/000108688826000105/q32026reporttoshareholderl.htm",
    cases: [
      ["Life insurance costs in the US", "Open, early stage",
        "Owners of some universal life insurance policies sued in New York in September 2023. They say the company should have lowered their insurance costs after US taxes were cut in 2018. Manulife says it is too early to judge the outcome."],
    ],
  },
  "NYSE:JPM": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/19617/000162828026069523/jpm-20260930.htm",
    cases: [
      ["Card fees paid by stores", "Settlement agreed, waiting for final approval",
        "Stores say Visa, Mastercard and several banks, including JPMorgan, worked together to set card fees. Most claims for money were settled in 2018. In June 2026 a judge gave early approval to a deal by Visa and Mastercard to change their rules and lower fees."],
      ["Interest on cash in brokerage accounts", "Open",
        "Clients say the bank paid them too little interest on cash left in their accounts. In February 2026 a judge let part of the case go ahead."],
      ["Donald Trump against JPMorgan", "Open, early stage",
        "Donald Trump and several of his companies sued the bank and its chief executive in January 2026. The case moved from Florida to New York in October 2026. The bank asked the court to dismiss it."],
      ["Claims in Russia", "Lost several, under appeal",
        "Russian courts ordered the bank to make payments that it says sanctions do not allow. One claim is for $439 million."],
      ["European interest rate fine", "Under appeal",
        "The European Commission fined the bank over Euribor, a rate that banks use for loans. The bank is challenging the fine."],
      ["Housing projects in India", "Fined, under appeal",
        "An Indian agency fined the bank's Indian business about $31.5 million in 2021 over investments in the Amrapali housing projects. Its inquiry continues."],
    ],
  },
  "NYSE:V": {
    filed: "2026-11-05", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm",
    cases: [
      ["US government over debit cards", "Open",
        "The US Justice Department sued in September 2024. It says Visa holds an illegal monopoly in debit cards. In June 2025 a judge refused to dismiss the case."],
      ["Card fees paid by US stores", "Settlement agreed, waiting for final approval",
        "Stores say Visa and Mastercard broke competition law with their card fees and rules. Claims for money by most stores were settled earlier. A judge gave early approval in June 2026 to a deal about the rules."],
      ["Debit card class actions", "Open",
        "Stores and cardholders filed cases similar to the US government's. A judge let part of them go ahead."],
      ["Card fees in the UK and Europe", "Lost in part, under appeal",
        "Stores want money back for card fees. In June 2025 a UK court found that some of the fees limited competition. Visa is appealing."],
    ],
  },
  "NYSE:BRK.B": {
    filed: "2026-11-09", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1067983/000119312526452412/brka-20260930.htm",
    cases: [
      ["2020 wildfires in Oregon", "Open, at Oregon's top court",
        "In 2023 a jury found that Berkshire's power company PacifiCorp was grossly negligent in the fires. An appeals court reversed that in April 2026. Oregon's Supreme Court is now reviewing the case. PacifiCorp has already paid about $2.3 billion in settlements for wildfires."],
      ["Real estate commissions", "One settled, others open",
        "Home sellers say Berkshire's real estate company HomeServices helped keep commissions high. It settled the main case for $250 million, and an appeals court upheld that in August 2026. Other cases continue."],
    ],
  },
  "NYSE:LLY": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/59478/000005947826000108/lly-20260930.htm",
    cases: [
      ["Side effects of Mounjaro, Trulicity and Zepbound", "Open",
        "Since August 2023, patients have sued over stomach problems and an eye condition that they say these medicines caused. Similar cases are open in Canada and Israel."],
      ["Migraine medicine Emgality", "Teva won its appeal, back in court",
        "Teva says Emgality uses its patents. A jury agreed in 2022, but the judge overruled the jury. In April 2026 an appeals court sided with Teva and sent the case back."],
      ["Insulin prices", "Open",
        "Patients, states and others say that Lilly and other insulin makers kept prices too high. The first cases began in 2017."],
      ["Copies of Mounjaro and Zepbound", "Open, early stage",
        "In August 2026 Lilly sued several companies that want to sell cheaper copies before its patents end."],
      ["Discounts for hospitals and clinics", "Open",
        "Several cases about the discounts that drug makers must give under a US program called 340B."],
    ],
  },
  "NYSE:JNJ": {
    filed: "2026-10-21", through: "2026-09-27",
    report: "https://www.sec.gov/Archives/edgar/data/200406/000020040626000197/jnj-20260927.htm",
    cases: [
      ["Baby powder and cancer", "Open, settlement offered",
        "About 76,500 people in the US say that powders with talc, mainly its baby powder, made them ill. In July 2026 the company proposed $5.5 billion to settle the ovarian cancer claims. At least 95% of those people must accept."],
      ["Shareholders over baby powder", "Open",
        "Shareholders say the company misled them about its talc products. The class action can go ahead, because the US Supreme Court refused in April 2026 to step in."],
      ["Promotion of HIV medicines", "Lost in part at trial, under appeal",
        "A case about how the company promoted two HIV medicines, Prezista and Intelence. In June 2024 a jury found against the company on some of the claims and cleared it on others."],
      ["The purchase of Auris Health", "Lost and paid",
        "Former owners of Auris, a surgical robot company, said Johnson & Johnson broke its promises after buying it. The company paid $800 million in January 2026."],
      ["Attacks in Iraq", "Open",
        "US service members and families say that several drug companies helped fund armed groups through sales to Iraq's health ministry. An appeals court revived the case in January 2026. The companies have asked the US Supreme Court to review it."],
    ],
  },
  "NYSE:PFE": {
    filed: "2026-11-03", through: "2026-09-27",
    report: "https://www.sec.gov/Archives/edgar/data/78003/000007800326000127/pfe-20260927.htm",
    cases: [
      ["Patents on the COVID-19 vaccine", "Open",
        "Moderna, GSK and others say that Pfizer's vaccine uses their inventions. In March 2025 two of Moderna's US patents were found invalid, and Moderna is appealing."],
      ["Birth control shot Depo-Provera", "Deal reached for most US federal cases",
        "Women say the shot caused brain tumours called meningiomas. A July 2026 agreement is expected to settle most of the federal cases."],
      ["Heartburn medicine Zantac", "Mostly settled or dismissed",
        "People say Zantac caused cancer. A judge dismissed the federal cases in 2022, and that is being appealed. Pfizer has settled most of the state cases."],
      ["Vaccine orders in Europe", "Won in Poland and Romania, under appeal",
        "Pfizer says some countries must pay for COVID-19 vaccines they ordered. A court agreed in April 2026 for Poland and Romania. A case against Hungary continues."],
      ["Prices of generic medicines", "Open",
        "US states and others say that many drug makers, including a former Pfizer business, worked together to raise prices."],
      ["Attacks in Iraq", "Open",
        "US service members and families say that several drug companies helped fund armed groups through sales to Iraq's health ministry. An appeals court revived the case in January 2026."],
    ],
  },
  "NYSE:MRK": {
    filed: "2026-11-04", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/310158/000031015826000248/mrk-20260930.htm",
    cases: [
      ["Shareholders over Gardasil sales in China", "Open",
        "Shareholders say Merck misled them about sales of its HPV vaccine Gardasil in China. The cases began in 2025. Merck has asked the court to dismiss the main one."],
      ["Injectable Keytruda", "Open",
        "Halozyme says the injectable version of Merck's cancer medicine uses its patents. Courts in Germany and the Netherlands have blocked sales in some countries. In the US, many of the patent claims were found invalid."],
      ["Foot powder and cancer", "Open",
        "About 830 cases say that talc in Dr. Scholl's foot powder caused cancer."],
      ["Medicare price talks", "Lost in August 2026",
        "Merck sued over a US law that lets the government negotiate medicine prices. The government won."],
      ["Pet medicine Bravecto", "Open",
        "Pet owners in the US and Quebec say the flea and tick medicine harmed their animals."],
      ["RotaTeq vaccine", "Open",
        "The city of Baltimore says Merck broke competition law in how it sells vaccines, including RotaTeq."],
    ],
  },
  "NYSE:NVO": {
    filed: "2026-02-04", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/353278/000035327826000012/nvo-20251231_d2.htm",
    cases: [
      ["Side effects of Ozempic and Wegovy", "Open",
        "Patients, mostly in the US, have sued over stomach problems and other injuries that they say these medicines caused. Eli Lilly is being sued too."],
      ["Insulin and diabetes medicine prices", "Open",
        "Many cases say that Novo Nordisk, other drug makers and drug plan managers kept prices too high. The first began in 2017."],
      ["Shareholders over sales and trial results", "Open",
        "Two class actions from 2025 say the company misled shareholders. One is about a study of a new weight loss medicine. The other is about how fast sales would grow."],
      ["Promotion of NovoSeven", "Won at trial, under appeal",
        "A former employee and Washington State said the company gave illegal rewards to doctors and patients. A jury sided with Novo Nordisk in November 2025."],
      ["Promotion of Ozempic and Rybelsus", "Open",
        "Two former employees say the company gave illegal rewards to doctors."],
      ["Employee retirement plan", "Open",
        "Five former employees say the company managed its US retirement plan badly."],
    ],
  },
  "NYSE:UNH": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm",
    cases: [
      ["Medicare payments", "Open",
        "The US government says the company sent incorrect patient information and was paid too much by Medicare. In March 2025 an expert chosen by the court recommended that UnitedHealth should win. The government asked the court to reject that advice."],
      ["Government reviews", "Ongoing",
        "The company says it is often reviewed or investigated by governments. One topic is how it records patients' illnesses, which affects what Medicare pays."],
      ["Tax dispute", "Open",
        "In March 2026 the US tax office proposed a large increase in the company's taxable income for 2017 to 2020. UnitedHealth disagrees."],
    ],
  },
  "NYSE:XOM": {
    filed: "2026-11-02", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/2115436/000211543626000020/xom-20260930.htm",
    cases: [
      ["Climate change", "Open",
        "State and local governments across the US are suing several oil companies, including ExxonMobil, over harm they link to climate change. ExxonMobil says the cases have no merit."],
    ],
  },
  "NYSE:CVX": {
    filed: "2026-11-05", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/93410/000009341026000200/cvx-20260930.htm",
    cases: [
      ["Coastal damage in Louisiana", "Lost one trial, being challenged",
        "Louisiana and seven of its coastal parishes say oil companies damaged the coast. In April 2025 a jury told Chevron to pay one parish $744.6 million. After a US Supreme Court ruling in April 2026, that result could be cancelled. Chevron is part of 34 of these cases."],
      ["Climate change", "Open",
        "Chevron has been named in 35 cases by US cities, states and others over harm they link to climate change. Chevron says the cases have no merit."],
    ],
  },
  "TSX:SU": {
    filed: "2026-02-26", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/311337/000110465926020411/su-20251231xex99d1.htm",
    opening: "Suncor's yearly report says it had no legal case with a claim above 10% of its current assets. Smaller cases do not have to be listed.",
    cases: [
      ["Climate change case in Colorado", "At the US Supreme Court",
        "Suncor's report does not mention this case, but Chevron's November 2026 report does. Boulder County, Colorado, is suing Suncor's US business over climate change. On October 5, 2026, the US Supreme Court heard arguments on whether US law blocks claims like this."],
    ],
  },
  "TSX:CNQ": {
    filed: "2026-03-26", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/1017413/000101741326000018/cnq-20251231.htm",
    opening: "Canadian Natural's yearly report names no single big case. It says the company is part of a number of legal actions that are normal for its business, and that it does not expect them to do serious harm.",
    cases: [],
  },
  "TSX:CCO": {
    filed: "2026-10-30", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1009001/000119312526439858/d106072dex992.htm",
    cases: [
      ["Tax dispute with the Canada Revenue Agency", "Won for some years, open for others",
        "The tax agency says Cameco should have paid more tax in Canada on uranium sold through a company it owns in Europe. Cameco won in court for 2003, 2005 and 2006. Later years are still in dispute, and the agency holds $559 million in cash and bank guarantees."],
    ],
  },
  "NYSE:FCX": {
    filed: "2026-02-13", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/831259/000083125926000012/fcx-20251231.htm",
    cases: [
      ["Talc and asbestos", "Settlement agreed, waiting for the court's approval",
        "People say talc and asbestos linked to companies that Freeport owns made them ill. Its talc businesses agreed to pay $195 million into a fund for them."],
      ["Shareholders over the mine accident in Indonesia", "Open",
        "Shareholders sued after a flow of mud at the Grasberg mine in September 2025."],
      ["Smelter in Indonesia", "Ongoing",
        "US authorities asked for information about what the company told the public about building its smelter."],
      ["Taxes in Peru and Indonesia", "Open",
        "The company disputes tax bills in both countries. The bills in Peru add up to about $480 million, including penalties and interest."],
    ],
  },
  "NASDAQ:SPCX": {
    filed: "2026-10-22", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm",
    opening: "SpaceX also owns the social network X (formerly Twitter) and the AI assistant Grok. Most of these cases are about them.",
    cases: [
      ["Images made with Grok", "Open",
        "Several cases from 2026 say Grok's picture tools let people make sexual images of women and children without their consent. The city of Baltimore is also suing."],
      ["European Union fine for X", "Under appeal",
        "In December 2025 the European Commission fined X and others €120 million. It said that X's blue checkmark misleads people and that X shares too little information about its ads."],
      ["Video patents", "Lost in part, under appeal",
        "A company called Vidstream says Twitter used its video inventions. A jury awarded it $105 million in April 2025, and the judge added $67 million in interest."],
      ["Power for a data centre", "Open",
        "The civil rights group NAACP says gas turbines that power an AI data centre in Mississippi do not have the permits they need."],
      ["Building work in Memphis", "Open, early stage",
        "SpaceX's AI business is suing a building contractor for more than $500 million. The contractor says it is owed about $569 million."],
      ["Privacy in the Netherlands", "Open",
        "Two Dutch groups say Twitter broke privacy rules. In February 2026 a court refused to let one of them continue as a class action."],
    ],
  },
  "NASDAQ:RKLB": {
    filed: "2026-11-09", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1819994/000181999426000074/rklb-20260930.htm",
    opening: "Rocket Lab's report names no lawsuit. It says it has no legal case that it expects to do serious harm.",
    cases: [],
  },
  "NASDAQ:ASTS": {
    filed: "2026-11-09", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1780312/000119312526453759/asts-20260930.htm",
    cases: [
      ["Shareholders", "Open, early stage",
        "A class action from September 2026 says the company and its leaders misled people who bought its shares between March 2025 and July 2026."],
      ["Shareholders against the leaders", "Open, early stage",
        "Two cases from late 2026 say current and former leaders failed in their duties to the company."],
    ],
  },
  "NYSE:PL": {
    filed: "2026-12-10", through: "2026-10-31",
    report: "https://www.sec.gov/Archives/edgar/data/1836833/000119312526493236/pl-20261031.htm",
    cases: [
      ["How Planet joined the stock market", "Settlement agreed, waiting for the court's approval",
        "Planet joined the stock market by merging with a company called dMY IV. Shareholders of dMY IV sued its former leaders in 2024. The two sides agreed to settle in August 2026, and Planet has paid the money into a holding account."],
    ],
  },
  "NYSE:LMT": {
    filed: "2026-10-22", through: "2026-09-27",
    report: "https://www.sec.gov/Archives/edgar/data/936468/000162828026066928/lmt-20260927.htm",
    cases: [
      ["Shareholders", "Open",
        "Shareholders sued in July 2025. They say the company misled them about problems with secret military projects and the F-35 fighter jet before it announced big losses."],
      ["New York transit security project", "Waiting for a decision",
        "Lockheed Martin and New York's transit agency each say the other broke a contract. The agency wants about $190 million and Lockheed Martin wants about $95 million. The trial has ended, and the judge has been deciding since 2014."],
      ["Pollution cleanup", "Ongoing",
        "The company has set aside $644 million to clean up pollution at current and former sites."],
    ],
  },
  "NYSE:NOC": {
    filed: "2026-10-20", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1133421/000113342126000038/noc-20260930.htm",
    cases: [
      ["Pollution in Bethpage, New York", "Open, in settlement talks",
        "People say pollution from a former Navy and Grumman site harmed their health and property. In September 2026 the court paused some decisions while the two sides talk."],
      ["Pension costs charged to the government", "Criminal inquiry closed, civil inquiry open",
        "The US Justice Department looked into how the company worked out pension costs. It closed the criminal part in May 2026."],
    ],
  },
  "TSX:REI.UN": {
    filed: "2026-11-02", through: "2026-09-30",
    report: "https://s29.q4cdn.com/937534249/files/content_files/REI-Q3-2026-Report-to-Unitholders.pdf",
    opening: "RioCan's report names no single big case. It says it faces lawsuits and claims from time to time, and that it does not expect them to do serious harm.",
    cases: [],
  },
  "TSX:CAR.UN": {
    filed: "2026-11-04", through: "2026-09-30",
    report: "https://s206.q4cdn.com/217547279/files/content_files/Q3-2026-Full-Report-SEDAR_.pdf",
    opening: "CAPREIT's report names no single big case. It says it faces lawsuits and claims from time to time, and that insurance or money it set aside generally covers them.",
    cases: [],
  },
  "TSX:FSV": {
    filed: "2026-10-30", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1637810/000117184326006994/exh_991.htm",
    opening: "FirstService's report names no single big case. It says it has disputes with former employees and claims about its services, and that it does not expect them to do serious harm.",
    cases: [],
  },
  "NYSE:O": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/726728/000072672826000059/o-20260930.htm",
    opening: "Realty Income's report names no single big case. It says it is part of routine legal actions, and that it does not expect them to do serious harm.",
    cases: [],
  },
  "NYSE:PLD": {
    filed: "2026-10-28", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1045609/000119312526436160/pld-20260930.htm",
    opening: "Prologis's report names no single big case. It says it is part of a variety of legal cases that are normal for its business, and that they will not do serious harm.",
    cases: [],
  },
  "NYSE:SPG": {
    filed: "2026-11-06", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1063761/000110465926123591/spg-20260930x10q.htm",
    opening: "Simon Property's report names no single big case. It says it is part of legal cases from time to time, and that it does not expect the current ones to do serious harm.",
    cases: [],
  },
  "TSX:BCE": {
    filed: "2026-03-06", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/718940/000119312526095004/d86374dex991.htm",
    cases: [
      ["Price increases in Quebec", "Open",
        "Two class actions say Bell and companies it owns did not give customers proper notice before raising prices. They ask for the increases to be paid back."],
      ["Customer information used for ads", "Open",
        "A class action says Bell Mobility used customers' personal information for ads without permission between 2013 and 2015."],
      ["Rounding up phone minutes", "Open",
        "A class action in Ontario says Bell Mobility charged for full minutes when calls were shorter. It asks for $500 million, plus $20 million as punishment."],
      ["System access fees on phone bills", "Dismissed in October 2026, under appeal",
        "A 2004 case from Saskatchewan about a monthly fee that phone companies charged. The court dismissed it because it had taken too long. This update is from Bell's November 2026 report."],
      ["911 fees on phone bills", "Open",
        "A 2008 case from Saskatchewan says phone companies misled customers about 911 fees. No court has allowed it as a class action yet."],
    ],
  },
  "TSX:T": {
    filed: "2026-11-06", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/868675/000110465926123585/tm2624784d1_ex99-1.htm",
    cases: [
      ["Rounding up phone minutes", "Open, hearing set for February 2027",
        "A class action in Ontario says Telus charged for full minutes when calls were shorter."],
      ["System access fees on phone bills", "Dismissed, under appeal",
        "A 2004 case from Saskatchewan about a monthly fee that phone companies charged. The court dismissed it because it had taken too long."],
      ["911 fees on phone bills", "Open, no steps since 2016",
        "A 2008 case from Saskatchewan says phone companies misled customers about 911 fees."],
      ["Public Mobile customers", "Open in Ontario, no steps since it began",
        "A 2014 case says Telus broke its duties to Public Mobile customers when it changed their service and plans. A similar case in Quebec was dropped."],
    ],
  },
  "TSX:RCI.B": {
    filed: "2026-03-06", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/733099/000073309926000009/rci-20251231_d2.htm",
    opening: "Rogers's yearly report names no single big case. It says the company is part of various disputes, investigations and lawsuits, and that it does not think they are likely to do serious harm.",
    cases: [],
  },
  "NYSE:VZ": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/732712/000073271226000052/vz-20260930.htm",
    opening: "Verizon says it is part of various legal cases, but that none of them is big enough that it has to be listed in its report.",
    cases: [],
  },
  "NYSE:T": {
    filed: "2026-02-09", through: "2025-12-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/732717/000073271726000120/t-20251231.htm",
    opening: "AT&T says it is part of many lawsuits, but that none of them is big enough that it has to be listed in its report.",
    cases: [
      ["Old cables covered in lead", "Open",
        "The report says AT&T faces lawsuits and questions from governments over claims that its old lead-covered cables harm health or nature."],
    ],
  },
  "NASDAQ:TMUS": {
    filed: "2026-10-28", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1283699/000128369926000129/tmus-20260930.htm",
    cases: [
      ["The merger with Sprint", "Open",
        "Customers of AT&T and Verizon say the merger reduced competition and made their phone plans cost more. They sued in June 2022."],
      ["2021 cyberattack", "Settled, some government questions still open",
        "Hackers took customers' personal information. T-Mobile paid $350 million to settle the class action and spent $150 million on security. The settlement is final."],
      ["Privacy fine from the US phone regulator", "Lost its appeal, asking the US Supreme Court",
        "In 2024 the regulator fined T-Mobile and Sprint over how they protected customer information. They paid the fines and are fighting them in court."],
      ["Shareholders against the owners and leaders", "Open",
        "Two cases say T-Mobile's main owner Deutsche Telekom and others treated shareholders unfairly. One is about the Sprint deal and the other is about the company buying back its own shares."],
    ],
  },
  "TSX:FTS": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1666175/000166617526000042/a2026q3exhibit992fs.htm",
    cases: [
      ["House explosion in New York State", "Mostly settled",
        "People sued Fortis's company Central Hudson after an explosion and fire at a home in Wappingers Falls in 2023. It has settled almost all of the claims, for about US$214 million. Fortis expects insurance to pay."],
    ],
  },
  "TSX:H": {
    filed: "2026-11-10", through: "2026-09-30",
    report: "https://www.hydroone.com/investorrelations/Reports/Hydro%20One%20Limited%203Q26%20Results.pdf",
    opening: "Hydro One's report names no single big case. It says it is part of various lawsuits and claims that are normal for its business, and that they will not do serious harm.",
    cases: [],
  },
  "TSX:EMA": {
    filed: "2026-11-10", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1127248/000119312526454958/d168416dex992.htm",
    opening: "Emera's report names no big lawsuit. It says it does not expect its legal cases to do serious harm.",
    cases: [
      ["Pollution cleanup in Florida", "Ongoing",
        "Emera's companies in Florida share the cost of cleaning up some old gas plants and other polluted sites. Emera expects its part to be about $16 million."],
    ],
  },
  "NYSE:NEE": {
    filed: "2026-10-21", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/753308/000075330826000081/nee-20260930.htm",
    cases: [
      ["Shareholders over political activities", "Settlement agreed, waiting for the court's approval",
        "Shareholders say the company misled them about its political activities. In June 2026 it agreed to pay $150 million, which insurance would cover. In August 2026 the judge asked for more information before approving it."],
      ["Avangrid, a rival power company", "Partly dismissed, rest open",
        "Avangrid sued in November 2024 for $350 million and says NextEra broke competition law. In September 2025 a judge dismissed the main part. Claims under Massachusetts law remain."],
      ["Investors in XPLR", "Open",
        "Investors in XPLR, a related energy company, say that XPLR, NextEra and some of their leaders misled them about its business and payouts. They sued in July 2025."],
    ],
  },
  "NYSE:DUK": {
    filed: "2026-11-05", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1326160/000132616026000051/duk-20260930.htm",
    cases: [
      ["Coal ash in Mooresville, North Carolina", "Open",
        "People there say coal ash from Duke Energy polluted the soil, the water and Lake Norman. They sued in December 2024."],
      ["Pay of nuclear plant workers", "Open",
        "Workers say US nuclear power companies, including Duke, shared pay information to keep pay low. A judge dismissed the case in August 2026 but let the workers file it again in October."],
      ["Asbestos", "Ongoing",
        "Many people say they became ill from asbestos while working at power plants before 1985. Duke has set aside $369 million."],
      ["A rival gas power plant", "Settled in March 2026",
        "A company called NTE said Duke broke competition law to stop its power plant. Duke says the amount paid was small for its size."],
    ],
  },
  "NYSE:SO": {
    filed: "2026-11-05", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/92122/000009212226000069/so-20260930.htm",
    cases: [
      ["Pay of nuclear plant workers", "Open",
        "Workers say US nuclear power companies, including Southern Company, worked together to keep pay low. A judge dismissed the case in August 2026, and the workers filed a new version in October."],
      ["Coal ash in Alabama", "Open",
        "Two environmental groups say the plans of Southern's company Alabama Power to close coal ash ponds break US law. An appeals court revived one of the cases in May 2026."],
    ],
  },
  "NASDAQ:META": {
    filed: "2026-10-22", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm",
    cases: [
      ["Teen mental health, US states", "Mostly settled",
        "In August 2026 Meta agreed to pay up to about $18.59 billion to settle with 52 attorneys general. Florida, New Mexico and the US Virgin Islands are not part of it."],
      ["Teen mental health, New Mexico", "Lost, Meta wants it overturned",
        "A jury ordered a $375 million penalty in March 2026. In August a judge added about $567 million. The ruling is on hold while Meta asks the court to cancel it."],
      ["Teen mental health, families and schools", "Open",
        "A Los Angeles jury awarded $6 million in March 2026, with Meta to pay 70% of it. Meta is appealing. More trials are planned for 2027."],
      ["Buying Instagram and WhatsApp", "Won, under appeal",
        "The US trade regulator (FTC) said Meta broke competition law. A judge ruled for Meta in November 2025, and the FTC appealed in January 2026."],
      ["European Union fines", "Under appeal",
        "The EU fined Meta about €798 million over Facebook Marketplace and €200 million over its choice between paying and seeing ads. Meta appealed both."],
      ["Books used to train AI", "Open",
        "Authors say Meta used their work without permission. Meta won on fair use against the first group in June 2025, but other claims and newer cases go on."],
    ],
  },
  "TSX:ENB": {
    filed: "2026-11-06", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/895728/000119312526450714/enb-20260930.htm",
    cases: [
      ["Line 5 pipeline in Wisconsin", "Open",
        "The Bad River Band says Line 5 crosses its land without permission. In July 2026 an appeals court agreed that Enbridge is trespassing, but refused an immediate shutdown. A lower court must now decide the payment and give Enbridge a fair chance to finish a new route."],
      ["Dakota Access Pipeline", "Open",
        "Enbridge owns part of this pipeline. In October 2026 the Standing Rock Sioux Tribe filed a new case against two US government agencies, asking the court to cancel their approvals and shut the pipeline down."],
    ],
  },
  "NYSE:LNG": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/3570/000000357026000038/lng-20260930.htm",
    opening: "The report says nothing important has changed since the company's yearly report from February 2026, which named one matter.",
    cases: [
      ["Air pollution rules at Sabine Pass", "In talks",
        "Louisiana's environment department said in 2023 that turbines at this gas terminal did not meet a pollution limit. The yearly report says all 44 turbines met it in the 2025 tests, and that Cheniere does not expect a penalty to matter much to its results."],
    ],
  },
  "NASDAQ:MRNA": {
    filed: "2026-11-06", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1682852/000168285226000197/mrna-20260930.htm",
    cases: [
      ["Arbutus and Genevant patents", "Settled, one part under appeal",
        "Moderna paid $950 million in July 2026 to end these vaccine patent cases. It could owe up to $1.3 billion more, depending on an appeal."],
      ["GSK patents", "Settled",
        "The two companies ended all their US and European cases in October 2026. Neither has to pay the other."],
      ["Moderna against Pfizer and BioNTech", "Open",
        "Moderna says their COVID-19 vaccine uses its inventions. Europe's patent office cancelled one of Moderna's patents in September 2026. Moderna filed a new case over another patent that month."],
      ["Patent cases against Moderna", "Open",
        "BioNTech, CureVac, Bayer, Northwestern University and companies owned by Sanofi are among those who say Moderna uses their inventions."],
      ["Shareholders and the RSV vaccine", "Dismissed, can be appealed",
        "Investors sued over what Moderna said about its RSV vaccine. A judge dismissed the case in October 2026."],
    ],
  },
  "NYSE:ABBV": {
    filed: "2026-11-03", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1551152/000155115226000037/abbv-20260930.htm",
    cases: [
      ["Breast implants", "Mostly settled in the US",
        "People say textured implants from AbbVie's company Allergan caused a cancer or other injuries. In June 2026 AbbVie agreed to settle nearly all the US cases about the cancer. About 1,095 cases are open in other countries."],
      ["Opioid painkillers", "Open",
        "About 195 lawsuits say Allergan promoted and sold opioid medicines improperly."],
      ["Humira price", "Dismissed, under appeal",
        "Patients say the list price of Humira was unfairly high. A judge dismissed the case in January 2026."],
      ["Humira rebates", "Open, most claims dismissed",
        "A health plan says AbbVie's rebates hold back cheaper versions of Humira. In September 2026 a judge dismissed seven of its nine claims, including all claims for money."],
      ["Niaspan", "Open",
        "Buyers say a 2005 deal with a generic drug maker broke competition law."],
    ],
  },
  "NYSE:BA": {
    filed: "2026-10-27", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/12927/000162828026067508/ba-20260930.htm",
    cases: [
      ["737 MAX crashes, US government", "Settled",
        "The US Justice Department decided that Boeing had not kept to a 2021 deal about the crashes of 2018 and 2019. A 2025 agreement settled this, and in September 2026 Boeing released $689 million for the payments it requires."],
      ["737 MAX crashes, families", "Nearly finished",
        "Fewer than five lawsuits by families of people who died are still open."],
      ["Shareholders and the 737 MAX", "Open",
        "In March 2026 a judge allowed part of a case to go ahead as a class action. Boeing is appealing."],
      ["737-9 door plug accident", "Open",
        "Several investigations and lawsuits, including some by shareholders, followed the accident of January 2024."],
    ],
  },
  "TSX:BMO": {
    filed: "2026-12-02", through: "2026-10-31", yearly: true,
    report: "https://www.sec.gov/Archives/edgar/data/927971/000119312526485117/d12340dex993.htm",
    opening: "The report names no lawsuits. It says the bank faces legal cases and reviews by regulators as a normal part of business, and does not expect them to do serious harm to its finances. It had set aside $69 million (Canadian) for legal matters on October 31, 2026.",
    cases: [],
  },
  "TSX:CLS": {
    filed: "2026-10-26", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1030894/000103089426000050/cls-20260930.htm",
    opening: "The report names no lawsuits. It says the company does not expect open legal matters to do serious harm to its finances.",
    cases: [
      ["Taxes in Romania", "Under appeal",
        "In 2021 Romania's tax office billed Celestica about $7 million more for the years 2014 to 2018. Celestica paid, but says its tax returns were correct."],
    ],
  },
  "NASDAQ:MU": {
    filed: "2026-12-18", through: "2026-12-03",
    report: "https://www.sec.gov/Archives/edgar/data/723125/000072312526000044/mu-20261203.htm",
    cases: [
      ["Yangtze Memory patents", "Open",
        "This Chinese chip maker says Micron's memory chips use its inventions. It has filed cases in the US, China, the UK and Germany."],
      ["Sales ban in Germany", "Ordered, not in effect",
        "In October 2026 a Munich court ruled for Yangtze Memory and told Micron to stop selling some memory chips in Germany. Micron is appealing. The ban cannot start until Yangtze Memory puts up a large guarantee."],
      ["Memory chip prices", "Open",
        "Buyers say Micron, Samsung and SK hynix worked together to limit supply and raise prices. In November 2026 a judge refused to dismiss the main case."],
      ["Other patent cases", "Open",
        "Advanced Memory Technologies and Nextech Semiconductor also say Micron's chips use their inventions. The first case is on hold while the US patent office checks the patents."],
      ["New factories in New York", "Open",
        "Two groups are asking a court to cancel approvals and permits for Micron's planned factories in Clay, New York."],
    ],
  },
  "NASDAQ:SNDK": {
    filed: "2026-10-30", through: "2026-10-02",
    report: "https://www.sec.gov/Archives/edgar/data/2023554/000162828026068601/sndk-20261002.htm",
    opening: "The report says there are no important lawsuits, only routine ones that are part of the business.",
    cases: [],
  },
  "TSX:MG": {
    filed: "2026-10-30", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/749098/000110465926120352/tm2628312d1_ex99-2.htm",
    cases: [
      ["Ford camera recalls", "In talks",
        "Ford claims about $236 million from Magna for recalls and repairs linked to rearview cameras. The cause has not been confirmed, and Magna says it cannot yet tell the full cost."],
      ["Fisker cars", "Open",
        "Owners of Fisker Ocean cars, which Magna built, have made claims against the bank Chase over alleged defects. Chase says it will ask Magna to cover its costs."],
    ],
  },
  "NYSE:UNP": {
    filed: "2026-10-22", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/100885/000010088526000321/unp-20260930.htm",
    cases: [
      ["Finger scans in Illinois", "Open",
        "A lawsuit says a finger scan system broke the state's privacy law. In August 2026 a judge allowed it to go ahead as a class action. Union Pacific says it has strong defences."],
      ["Injured workers", "Ongoing",
        "Union Pacific expects claims from people hurt at work to cost between $409 million and $457 million."],
      ["Pollution cleanup", "Ongoing",
        "The company lists 346 places where it is or may be responsible for cleanup. It has set aside $274 million."],
    ],
  },
  "NYSE:WELL": {
    filed: "2026-10-27", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/766704/000076670426000046/well-20260930.htm",
    opening: "The report names no lawsuits. It says there are some in the normal course of business, and that the company does not expect them to do serious harm to its finances.",
    cases: [],
  },
  "NASDAQ:EQIX": {
    filed: "2026-10-28", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1101239/000110123926000180/eqix-20260930.htm",
    opening: "The report lists no legal proceedings. It says a class action and several other claims by shareholders were recently resolved.",
    cases: [],
  },
  "NYSE:AMT": {
    filed: "2026-10-27", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1053507/000105350726000157/amt-20260930.htm",
    cases: [
      ["AT&T Mexico rent", "In arbitration",
        "AT&T Mexico says the rent it pays for towers was worked out wrongly. The hearing began in August 2026, and a final ruling is expected in 2027."],
      ["DISH contract", "Open",
        "DISH said in 2025 that it no longer had to keep to its contract, and stopped paying. American Tower ended the contract and is suing DISH and its parent company EchoStar. DISH filed for bankruptcy protection in June 2026."],
    ],
  },
  "NASDAQ:CEG": {
    filed: "2026-11-09", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000119/ceg-20260930.htm",
    cases: [
      ["Texas winter storm of 2021", "Nearly finished",
        "People sued power companies over blackouts during the storm. The Supreme Court of Texas turned down their last requests in 2026, and the remaining claims against the power producers are being dismissed."],
      ["Asbestos", "Ongoing",
        "Constellation faces injury claims linked to asbestos. The report says the amounts set aside have not changed in an important way since its last yearly report."],
    ],
  },
  "NASDAQ:XEL": {
    filed: "2026-10-29", through: "2026-09-30",
    report: "https://www.sec.gov/Archives/edgar/data/72903/000007290326000181/xel-20260930.htm",
    cases: [
      ["Texas wildfire of 2024", "Open, many claims settled",
        "A state agency found that power lines of Xcel's Texas company caused fires in the Smokehouse Creek area after wooden poles failed. The company has settled 358 claims, and about 141 groups are still asking for money. Xcel expects a loss of about $475 million before insurance."],
      ["Texas against Xcel", "Open",
        "The Texas Attorney General sued over the same fire in December 2025, asking for money and penalties."],
      ["Colorado wildfire of 2021", "Settled",
        "Xcel's Colorado company agreed to pay $640 million over the Marshall Fire. It did not admit fault, and all the settlements were signed by September 2026."],
    ],
  },
  "TSX:ATD": {
    filed: "2026-06-22", through: "2026-04-26", yearly: true,
    report: "https://corporate.couche-tard.com/image/2026+AIF+-+April+26+2026+-+EN.pdf",
    opening: "The report names no single lawsuit. It says the company faces a number of cases that are normal for a retailer, including class actions, and does not believe that losing them would do serious harm to its finances.",
    cases: [],
  },
  "TSX:ATZ": {
    filed: "2026-05-07", through: "2026-03-01", yearly: true,
    report: "https://s21.q4cdn.com/489771965/files/doc_financials/2026/q4/Aritzia-Inc-2026-AIF-Final.pdf",
    opening: "The report says the company does not know of any lawsuit, open or threatened, that would be important to investors.",
    cases: [],
  },
  "TSX:MRU": {
    filed: "2026-12-11", through: "2026-09-26", yearly: true,
    report: "https://corpo.metro.ca/userfiles/file/PDF/Rapport-Annuel/2026/en/annual_report_2026_EN.pdf",
    cases: [
      ["Bread prices", "Open",
        "Class actions followed a Competition Bureau investigation, begun in 2017, into how bread is supplied and sold. It involves several suppliers and stores. Metro says it does not believe it broke the law, and is fighting the cases."],
      ["Opioid medicines, settled cases", "Settled",
        "Metro's companies Pro Doc and Jean Coutu were among many sued over opioids. A Quebec settlement was approved in December 2025, and one with British Columbia in November 2026. They did not admit fault."],
      ["Opioid medicines, other cases", "Open",
        "Patients, cities and First Nations have filed similar proposed class actions in western Canada. Metro says they have no merit."],
      ["Jean Coutu pharmacy owners", "Open",
        "A group of pharmacy owners wants to cancel parts of their contracts, including fees on medicine sales. A Quebec court let the class action go ahead in 2018, and Metro is fighting it."],
    ],
  },
};

// After this many days a newer report is probably out.
const reportIsOldAfter = 100;
const yearlyReportIsOldAfter = 400;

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
  parts.push(make("p", "Report from " + niceDate(filed) + ", for the period that ended on " +
    niceDate(new Date(official.through + "T12:00")) + ". Claims in a lawsuit are not proven facts."));
  const oldAfter = official.yearly ? yearlyReportIsOldAfter : reportIsOldAfter;
  if (new Date() - filed > oldAfter * 24 * 60 * 60 * 1000) {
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

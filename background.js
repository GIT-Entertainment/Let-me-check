// What a company does and who leads it, from official reports and the company's own announcements,
// written in our own words. Never guessed. A company that is not in this list shows Wikipedia.
//
// One entry per company, under its main symbol. Its other version (New York or Toronto) gets the same text.
// Visitors never load this whole file: make-pages.js puts each company's part in its own small file, in the folder facts.
//
// about:     one or two short paragraphs on what it does
// started:   the year, as text, left out when the report doesn't say
// office:    the head office
// employees: the number, as text, with its date
// ceo:       [name, title, since when, or "" when the report doesn't say]
// chair:     the name, left out when the report doesn't say
// leaders:   up to 6 other top managers: [name, title]
// sources:   [name, link, date of the report]
// checked:   the day we last looked
const companyBackground = {
  "NASDAQ:NVDA": {
    about: [
      "Nvidia designs chips called GPUs, and the software and networking that let thousands of them work as one giant computer. Companies use them in data centres to build and run artificial intelligence.",
      "Its chips began as a way to draw the worlds of video games. They are also used for 3D graphics, robots, cars and scientific research.",
    ],
    started: "1993",
    office: "Santa Clara, California, US",
    employees: "About 42,000 (January 2026)",
    ceo: ["Jensen (Jen-Hsun) Huang", "President and Chief Executive Officer", "Co-founder, CEO since 1993. Resigned on Nov 11, 2026, and was reinstated on Nov 22, 2026"],
    chair: "Harvey C. Jones",
    leaders: [
      ["Colette M. Kress", "Chief Financial Officer"],
      ["Nicholas Parker", "Chief Commercial Officer"],
      ["Debora Shoquist", "Executive Vice President, Operations"],
      ["Timothy S. Teter", "General Counsel and Secretary"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm", "2026-02-25"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000082/nvda-20261111.htm", "2026-11-12"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000090/nvda-20261122.htm", "2026-11-23"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm", "2026-12-09"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:TSLA": {
    about: [
      "Tesla designs, makes, sells and leases electric vehicles, and also batteries and other products that make and store energy. It sells most of its products directly to customers.",
      "It is also working on software that helps cars drive themselves, a robotaxi service, and robots called Optimus.",
    ],
    started: "2003",
    office: "Austin, Texas, US",
    employees: "134,785 (December 2025)",
    ceo: ["Elon Musk", "Chief Executive Officer", ""],
    leaders: [
      ["Vaibhav Taneja", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm", "2026-01-29"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:AMD": {
    about: [
      "AMD designs computer chips. Its processors and graphics chips are used in data centres, artificial intelligence, desktop and laptop computers, and gaming.",
      "It also makes embedded chips, which are built into other products.",
    ],
    started: "1969",
    office: "Santa Clara, California, US",
    employees: "About 31,000 (December 2025)",
    ceo: ["Lisa T. Su", "Chair and Chief Executive Officer", ""],
    chair: "Lisa T. Su",
    leaders: [
      ["Mark Papermaster", "President and Chief Technology Officer"],
      ["Jean Hu", "Chief Financial Officer and Treasurer"],
      ["Dan McNamara", "Executive Vice President, Data Center Solutions"],
      ["Vamsi Boppana", "Executive Vice President, AI"],
      ["Jack Huynh", "Executive Vice President, Computing and Graphics"],
      ["Darren Grasby", "Chief Sales Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/2488/000000248826000018/amd-20251227.htm", "2026-02-04"],
      ["Notice on managers' pay", "https://www.sec.gov/Archives/edgar/data/2488/000000248826000115/amd-20260626.htm", "2026-07-01"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/2488/000000248826000223/amd-20261202.htm", "2026-12-08"],
      ["AMD's announcement", "https://ir.amd.com/news-events/press-releases/detail/1309/amd-announces-executive-appointments-and-leadership-transitions-to-support-next-phase-of-growth", "2026-12-08"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:GOOGL": {
    about: [
      "Alphabet is the parent company of Google. Google's products include Search, YouTube, Android, Chrome, Gmail, Maps and the AI assistant Gemini. Google also shows ads and makes devices.",
      "Google Cloud rents computing power, AI and office software to other organizations. Alphabet also owns younger businesses, which it calls Other Bets.",
    ],
    started: "1998, as Google",
    office: "Mountain View, California, US",
    employees: "190,820 (December 2025)",
    ceo: ["Sundar Pichai", "Chief Executive Officer of Alphabet and Google", ""],
    chair: "John L. Hennessy",
    leaders: [
      ["Ruth Porat", "President and Chief Investment Officer"],
      ["Anat Ashkenazi", "Chief Financial Officer"],
      ["Philipp Schindler", "Chief Business Officer, Google"],
      ["Kent Walker", "President, Global Affairs, and Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm", "2026-02-05"],
      ["Notice on managers' pay", "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000034/goog-20260407.htm", "2026-04-10"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:AMZN": {
    about: [
      "Amazon sells products through its websites, apps and physical stores, both its own and those of other sellers. It also runs the Prime membership and makes devices such as Kindle, Fire TV, Echo and Ring.",
      "Amazon Web Services (AWS) rents computing power, storage, databases and AI to companies, governments and schools.",
    ],
    started: "1994",
    office: "Seattle, Washington, US",
    employees: "About 1,576,000, full-time and part-time (December 2025)",
    ceo: ["Andrew R. Jassy", "President and Chief Executive Officer", "July 2021"],
    chair: "Jeffrey P. Bezos, founder and Executive Chair",
    leaders: [
      ["Brian T. Olsavsky", "Chief Financial Officer"],
      ["Matthew S. Garman", "CEO of Amazon Web Services"],
      ["Douglas J. Herrington", "CEO of Worldwide Amazon Stores"],
      ["David A. Zapolsky", "Chief Global Affairs and Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm", "2026-02-06"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:META": {
    about: [
      "Meta owns Facebook, Instagram, WhatsApp, Messenger and Threads. Nearly all of its money comes from ads in these apps.",
      "Its other part, Reality Labs, makes virtual reality headsets and smart glasses. Artificial intelligence is one of its main areas of investment.",
    ],
    started: "2004",
    office: "Menlo Park, California, US",
    employees: "78,865 (December 2025)",
    ceo: ["Mark Zuckerberg", "Chairman and Chief Executive Officer", ""],
    chair: "Mark Zuckerberg",
    leaders: [
      ["Susan Li", "Chief Financial Officer"],
      ["Andrew Bosworth", "Chief Technology Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm", "2026-01-29"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1326801/000162828026077948/meta-20261203.htm", "2026-12-08"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:MSFT": {
    about: [
      "Microsoft makes software, online services and devices for people and businesses. It is organized around AI, cloud computing, office work and personal computing.",
      "Companies rent its cloud services and AI, and it offers support and advice for using them.",
    ],
    started: "1975",
    office: "Redmond, Washington, US",
    employees: "About 223,000 full-time (June 2026)",
    ceo: ["Satya Nadella", "Chairman and Chief Executive Officer", "February 2014"],
    chair: "Satya Nadella, since June 2021",
    leaders: [
      ["Bradford L. Smith", "Vice Chair and President"],
      ["Amy E. Hood", "Chief Financial Officer"],
      ["Judson B. Althoff", "CEO of Microsoft's commercial business"],
      ["Amy L. Coleman", "Chief Human Resources Officer"],
      ["Takeshi Numoto", "Chief Marketing Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm", "2026-07-29"],
    ],
    checked: "2026-12-31",
  },
  "NASDAQ:AAPL": {
    about: [
      "Apple designs and sells the iPhone, Mac computers, the iPad, and wearables such as the Apple Watch and AirPods.",
      "It also sells services, such as advertising, cloud storage and AppleCare support.",
    ],
    office: "Cupertino, California, US",
    employees: "About 167,000 full-time (September 2026)",
    ceo: ["John Ternus", "Chief Executive Officer", "September 1, 2026"],
    chair: "Timothy D. Cook, Executive Chair and former CEO",
    leaders: [
      ["Kevan Parekh", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm", "2026-11-03"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/320193/000114036126015711/ef20071035_8k.htm", "2026-04-20"],
    ],
    checked: "2026-12-31",
  },
  "TSX:SHOP": {
    about: [
      "Shopify gives businesses the tools to start and run a store: online, in physical shops, on social media and in AI apps.",
      "Millions of merchants in more than 175 countries use it. The largest share of them is in the United States.",
    ],
    started: "2004",
    office: "Ottawa, Ontario, Canada",
    employees: "About 7,600 (December 2025)",
    ceo: ["Tobias Lütke", "Chief Executive Officer", ""],
    leaders: [
      ["Harley Finkelstein", "President"],
      ["Jeff Hoffmeister", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000007/shop-20251231.htm", "2026-02-11"],
    ],
    checked: "2026-12-31",
  },
  "TSX:ENB": {
    about: [
      "Enbridge moves energy across North America. Its pipelines and terminals carry and store crude oil and natural gas in Canada and the US.",
      "It also delivers natural gas to homes and businesses, and invests in wind and solar power in North America and Europe.",
    ],
    started: "1970",
    office: "Calgary, Alberta, Canada",
    employees: "About 14,800 (December 2025)",
    ceo: ["Michele E. Harradence", "President and Chief Executive Officer", "January 1, 2027"],
    leaders: [
      ["Patrick R. Murray", "Chief Financial Officer"],
      ["Matthew A. Akman", "President, Gas Transmission"],
      ["Dean C. Patry", "President, Liquids Pipelines"],
      ["Allen C. Capps", "President, Gas Distribution and Storage"],
      ["Reginald D. Hedgebeth", "Chief Legal Officer"],
      ["Marc N. Weil", "Executive Vice President, Projects, Safety, Technology and Supply Chain"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/895728/000119312526049810/enb-20251231.htm", "2026-02-13"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/895728/000110465926105899/tm2624881d2_8k.htm", "2026-09-08"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/895728/000110465926133822/tm2630833d5_8k.htm", "2026-12-02"],
    ],
    checked: "2026-12-31",
  },
  "TSX:TD": {
    about: [
      "TD serves 28.3 million clients. It is the sixth largest bank in North America by assets.",
      "It has four main businesses: everyday banking in Canada, banking in the US, wealth management and insurance, and banking for large companies and investors (TD Securities and TD Cowen).",
    ],
    started: "1955, when two older banks joined",
    office: "Toronto, Ontario, Canada",
    employees: "About 105,000, counted as full-time (2026 average)",
    ceo: ["Raymond Chun", "Group President and Chief Executive Officer", ""],
    chair: "John B. MacIntyre",
    leaders: [
      ["Kelvin Tran", "Chief Financial Officer"],
      ["Sona Mehta", "Group Head, Canadian Personal and Small Business Banking"],
      ["Barbara Hooper", "Group Head, Canadian Commercial Banking"],
      ["Leovigildo Salom", "Group Head, U.S. Banking"],
      ["Paul Clark", "Group Head, Wealth Management and TD Insurance"],
      ["Tim Wiggan", "Group Head, Wholesale Banking"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/947263/000094726326000100/ex991.htm", "2026-12-03"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:INTC": {
    about: [
      "Intel designs and makes computer chips, including the main processors (CPUs) in personal computers and data centres.",
      "Its buyers are mostly computer makers and cloud companies. Its Intel Foundry business also makes chips designed by other companies.",
    ],
    office: "Santa Clara, California, US",
    employees: "About 85,100 (December 2025)",
    ceo: ["Lip-Bu Tan", "Chief Executive Officer", "March 2025"],
    leaders: [
      ["David Zinsner", "Chief Financial Officer"],
      ["Naga Chandrasekaran", "Chief Technology and Operations Officer, and General Manager of Intel Foundry"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/50863/000005086326000011/intc-20251227.htm", "2026-01-23"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/50863/000005086326000083/intc-20260424.htm", "2026-04-24"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:SPCX": {
    about: [
      "SpaceX designs, builds and launches reusable rockets that carry satellites, astronauts and other loads to space.",
      "It also runs Starlink, which provides internet by satellite in 164 countries and territories, and an AI business that includes Grok and the social network X.",
    ],
    started: "2002",
    office: "Starbase, Texas, US",
    employees: "More than 22,000 full-time (March 2026)",
    ceo: ["Elon Musk", "Chief Executive Officer, Chief Technical Officer and Chairman", "May 2002"],
    leaders: [
      ["Gwynne Shotwell", "President and Chief Operating Officer"],
      ["Bret Johnsen", "Chief Financial Officer"],
    ],
    sources: [
      ["Share offering report", "https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm", "2026-06-12"],
    ],
    checked: "2027-01-01",
  },
  "TSX:T": {
    about: [
      "Telus provides phone, internet and TV services in Canada. It counts more than 21 million customer connections.",
      "It also has businesses in health, in farming and consumer goods, and in digital services for other companies. It works in more than 45 countries.",
    ],
    office: "Vancouver, British Columbia, Canada",
    employees: "About 111,500, including 85,100 at Telus Digital (December 2025)",
    ceo: ["Victor Dodig", "President and Chief Executive Officer", "July 1, 2026"],
    leaders: [
      ["Gopi Chande", "Chief Financial Officer"],
      ["David Fuller", "Executive Vice President and Group President, Telus Communications"],
      ["Navin Arora", "Executive Vice President and Group President, Global Platform Businesses"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/868675/000110465926013854/tu-20251231xex99d3.htm", "2026-02-12"],
      ["CFO announcement", "https://www.telus.com/en/about/news-and-events/media-releases/telus-announces-retirement-of-chief-financial-officer-doug-french-and-appointment-of-successor-gopi-chande", "2026-05-08"],
      ["CEO announcement", "https://www.telus.com/en/about/news-and-events/media-releases/victor-dodig-begins-tenure-as-president-and-ceo-of-telus", "2026-07-01"],
      ["Leadership announcement", "https://www.telus.com/en/about/news-and-events/media-releases/changes-to-telus-leadership", "2026-07-22"],
    ],
    checked: "2027-01-01",
  },
  "TSX:BMO": {
    about: [
      "BMO offers everyday banking, loans, investing and wealth management, plus services for large companies and investors.",
      "It works mostly in Canada and the United States and has more than 1,600 bank branches.",
    ],
    started: "1817",
    office: "Montreal, Quebec, Canada (executive offices in Toronto)",
    employees: "More than 52,000, counted as full-time (October 2026)",
    ceo: ["Darryl White", "Chief Executive Officer", ""],
    chair: "George A. Cope",
    leaders: [
      ["Rahul Nalgirkar", "Chief Financial Officer"],
      ["Mathew Mehrotra", "Group Head, Canadian Personal and Business Banking"],
      ["Sharon Haward-Laird", "Group Head, Canadian Commercial Banking"],
      ["Aron Levine", "Group Head and President, BMO U.S. Banking"],
      ["Deland Kamanga", "Group Head, BMO Wealth Management"],
      ["Alan Tannenbaum", "Chief Executive Officer and Group Head, BMO Capital Markets"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/927971/000119312526485117/d12340dex991.htm", "2026-12-02"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:MU": {
    about: [
      "Micron makes memory and storage chips: the parts that hold information in computers, phones and data centres.",
      "Its main products are DRAM, a fast memory that empties when the power is off, and NAND, which keeps what is saved on it.",
    ],
    office: "Boise, Idaho, US",
    employees: "About 61,000 (September 2026)",
    ceo: ["Sanjay Mehrotra", "Chairman and Chief Executive Officer", "CEO since May 2017 and chairman since January 2025"],
    leaders: [
      ["Mark Murphy", "Chief Financial Officer"],
      ["Manish Bhatia", "President and Chief Operating Officer"],
      ["Scott DeBoer", "President and Chief Technology and Products Officer"],
      ["Michael Cordano", "Executive Vice President, Worldwide Sales"],
      ["April Arnzen", "Chief People Officer"],
      ["Michael Ray", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm", "2026-10-09"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:COST": {
    about: [
      "Costco runs large warehouse stores where people pay for a membership to shop.",
      "It had 939 warehouses at the end of August 2026, in the US, Canada and 12 other countries and regions, and also sells online.",
    ],
    started: "1983",
    office: "Issaquah, Washington, US",
    employees: "About 355,000 (August 2026)",
    ceo: ["Ron M. Vachris", "President and Chief Executive Officer", ""],
    chair: "Hamilton E. James",
    leaders: [
      ["Gary Millerchip", "Chief Financial Officer"],
      ["Caton Frates", "Chief Operating Officer, Warehouse Operations, U.S. and Mexico"],
      ["Pierre Riel", "Chief Operating Officer, International Division"],
      ["Sarah George", "Chief Operating Officer, Merchandising"],
      ["Javier Polit", "Chief Information and Digital Officer"],
      ["John Sullivan", "General Counsel and Corporate Secretary"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm", "2026-10-07"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:SNDK": {
    about: [
      "Sandisk makes flash storage, the kind that keeps files when the power is off: storage drives, memory cards and USB drives for data centres, device makers and consumers.",
      "It was part of Western Digital until February 21, 2025, when it became its own company.",
    ],
    office: "Milpitas, California, US",
    employees: "About 11,100 (July 2026)",
    ceo: ["David V. Goeckeler", "Chair and Chief Executive Officer", ""],
    leaders: [
      ["Luis Visoso", "Chief Financial Officer"],
      ["Alper Ilkbahar", "Chief Technology Officer"],
      ["Bernard Shek", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm", "2026-08-17"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/2023554/000130817926000423/sndk-20261005.htm", "2026-10-06"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:PLTR": {
    about: [
      "Palantir makes software that helps large organizations bring their information together and use it to make decisions.",
      "It began with software for US intelligence agencies and now also sells to businesses. Its main products are Gotham, Foundry, Apollo and its Artificial Intelligence Platform.",
    ],
    started: "2003",
    office: "Aventura, Florida, US",
    employees: "About 4,400 full-time (December 2025)",
    ceo: ["Alexander Karp", "Chief Executive Officer", "CEO since 2005"],
    chair: "Peter Thiel",
    leaders: [
      ["Stephen Cohen", "President"],
      ["Shyam Sankar", "Chief Technology Officer"],
      ["David Glazer", "Chief Financial Officer"],
      ["Ryan Taylor", "Chief Revenue Officer and Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm", "2026-02-17"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000019/pltr-20260423.htm", "2026-04-23"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:WMT": {
    about: [
      "Walmart sells groceries and everyday goods in more than 10,900 stores in 19 countries, and online.",
      "About 280 million customers shop there each week. It also owns Sam's Club, where people pay for a membership.",
    ],
    office: "Bentonville, Arkansas, US",
    employees: "About 2.1 million (January 2026)",
    ceo: ["John Furner", "President and Chief Executive Officer", "February 2026"],
    chair: "Gregory B. Penner",
    leaders: [
      ["John David Rainey", "Chief Financial Officer"],
      ["David Guggina", "President and Chief Executive Officer, Walmart U.S."],
      ["Christopher Nicholas", "President and Chief Executive Officer, Walmart International"],
      ["Latriece Watkins", "President and Chief Executive Officer, Sam's Club U.S."],
      ["Suresh Kumar", "Global Chief Technology Officer and Chief Development Officer"],
      ["Donna Morris", "Chief People Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/wmt-20260131.htm", "2026-03-13"],
    ],
    checked: "2027-01-01",
  },
  "TSX:BCE": {
    about: [
      "BCE owns Bell Canada and is Canada's largest communications company. It sells phone, internet and TV services to homes and businesses.",
      "It also owns Bell Media and, since August 2025, Ziply Fiber, an internet provider in the US Pacific Northwest.",
    ],
    started: "1970",
    office: "Montreal (Verdun), Quebec, Canada",
    employees: "About 38,700 (December 2025)",
    ceo: ["Mirko Bibic", "President and Chief Executive Officer", ""],
    leaders: [
      ["Curtis Millen", "Chief Financial Officer"],
      ["Blaik Kirby", "Group President, Consumer and Small Business"],
      ["John Watson", "Group President, Business Markets, Bell Cyber, AI Fabric and Ateko"],
      ["Sean Cohan", "President, Bell Media"],
      ["Mark McDonald", "Chief Technology Officer"],
      ["Mark Graham", "Chief Legal and Regulatory Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/718940/000119312526095004/d86374dex991.htm", "2026-03-06"],
      ["Managers page", "https://www.bce.ca/about-bce/leadership-team/executives", "2026-10-26"],
    ],
    checked: "2027-01-01",
  },
  "TSX:SU": {
    about: [
      "Suncor is Canada's leading integrated energy company, which means it does every step: getting the oil out, refining it and selling fuel.",
      "Its oil comes from the oil sands and from wells at sea. It also owns the Petro-Canada gas stations.",
    ],
    started: "1979, when two older companies joined",
    office: "Calgary, Alberta, Canada",
    employees: "About 15,400 (December 2025)",
    ceo: ["Rich Kruger", "Chief Executive Officer", "CEO since April 2023. Peter Zebedee is planned to take over in April 2027"],
    chair: "Russ Girling",
    leaders: [
      ["Peter Zebedee", "President and Chief Financial Officer"],
      ["Adam Albeldawi", "Executive Vice President, Upstream"],
      ["Shelley Powell", "Executive Vice President, Development and Projects"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/311337/000110465926020411/su-20251231xex99d1.htm", "2026-02-26"],
      ["Leadership announcement", "https://www.sec.gov/Archives/edgar/data/311337/000110465926091680/tm2622191d2_ex99-1.htm", "2026-08-06"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CNQ": {
    about: [
      "Canadian Natural finds, produces and sells crude oil and natural gas.",
      "It works mainly in western Canada, where it also mines the oil sands. It has operations in the UK part of the North Sea and off the coast of Africa too.",
    ],
    office: "Calgary, Alberta, Canada",
    employees: "About 10,750, counted as full-time (December 2025)",
    ceo: ["Scott G. Stauth", "President", "The company lists no one with the title CEO"],
    chair: "N. Murray Edwards",
    leaders: [
      ["Victor C. Darel", "Chief Financial Officer"],
      ["Robin S. Zabek", "Chief Operating Officer, Exploration and Production"],
      ["Jay E. Froc", "Chief Operating Officer, Oil Sands"],
      ["Ron K. Laing", "Chief Commercial and Corporate Development Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1017413/000101741326000018/cnq-20251231.htm", "2026-03-26"],
      ["Managers page", "https://www.cnrl.com/about-us/management/", "2027-01-01"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:NKE": {
    about: [
      "Nike designs and sells sports shoes, clothing and equipment. It is the largest seller of athletic shoes and clothing in the world.",
      "It sells through its own stores and apps, and through other shops. Nearly all its products are made by other companies, mostly outside the US.",
    ],
    started: "1967",
    office: "Beaverton, Oregon, US",
    employees: "About 73,000 (May 2026)",
    ceo: ["Elliott Hill", "President and Chief Executive Officer", "CEO since 2024"],
    chair: "Mark Parker",
    leaders: [
      ["David M. Denton", "Chief Financial Officer"],
      ["Venkatesh Alagirisamy", "Chief Operating Officer"],
      ["Amy Montagne", "President, Nike"],
      ["Phil McCartney", "Chief Innovation, Design and Product Officer"],
      ["Treasure Heinle", "Chief People Officer"],
      ["Rob Leinwand", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/320187/000032018726000088/nke-20260531.htm", "2026-07-15"],
      ["CFO announcement", "https://about.nike.com/en/newsroom/releases/nike-inc-announces-planned-cfo-transition", "2026-06-23"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:IBM": {
    about: [
      "IBM sells software, advice and computer systems to large organizations.",
      "It focuses on artificial intelligence and on hybrid cloud, which lets a company run its programs partly on its own computers and partly over the internet.",
    ],
    started: "1911",
    office: "Armonk, New York, US",
    ceo: ["Arvind Krishna", "Chairman, President and Chief Executive Officer", ""],
    leaders: [
      ["Gary D. Cohn", "Vice Chairman"],
      ["James J. Kavanaugh", "Chief Financial Officer"],
      ["Robert D. Thomas", "Senior Vice President, Software, and Chief Commercial Officer"],
      ["Nickle J. LaMoreaux", "Chief Human Resources Officer"],
      ["Anne Robinson", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/51143/000005114326000010/ibm-20251231.htm", "2026-02-24"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:AVGO": {
    about: [
      "Broadcom designs computer chips for data centres (including for AI), networks, phones and other wireless devices, and home internet equipment.",
      "It also sells software that large companies use to run their computer systems, including VMware.",
    ],
    office: "Palo Alto, California, US",
    employees: "About 31,000 (November 2026)",
    ceo: ["Hock E. Tan", "President and Chief Executive Officer", "March 2006"],
    chair: "Harry L. You",
    leaders: [
      ["Amie Thuener", "Chief Financial Officer"],
      ["Charlie B. Kawwas", "President, Semiconductor Solutions Group"],
      ["Ram Velaga", "President, Infrastructure Software Group"],
      ["Mark D. Brazeal", "Chief Legal and Corporate Affairs Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm", "2026-12-16"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:V": {
    about: [
      "Visa runs a network that moves payments between shoppers, stores and their banks.",
      "It checks and completes each payment.",
    ],
    started: "1958",
    office: "San Francisco, California, US",
    employees: "About 34,800 (September 2026)",
    ceo: ["Ryan McInerney", "Chief Executive Officer", ""],
    chair: "John F. Lundgren",
    leaders: [
      ["Chris Suh", "Chief Financial Officer"],
      ["Rajat Taneja", "President, Technology"],
      ["Kelly Mahon Tullier", "Vice Chair, Chief People and Corporate Affairs Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm", "2026-11-05"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1403161/000130817926000453/v-20261209.htm", "2026-12-09"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:UBER": {
    about: [
      "Uber's app connects people with drivers for rides, and with couriers who deliver meals and groceries.",
      "It also arranges the shipping of goods for businesses. It works in over 70 countries and more than 15,000 cities.",
    ],
    started: "2009",
    office: "San Francisco, California, US",
    employees: "About 34,000 (December 2025). Drivers are independent and not counted",
    ceo: ["Dara Khosrowshahi", "Chief Executive Officer", "September 2017"],
    chair: "Ronald Sugar",
    leaders: [
      ["Andrew Macdonald", "President and Chief Operating Officer"],
      ["Balaji Krishnamurthy", "Chief Financial Officer"],
      ["Tony West", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm", "2026-02-13"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1543151/000130817926000125/uber014597-def14a.htm", "2026-03-23"],
    ],
    checked: "2027-01-01",
  },
  "TSX:RY": {
    about: [
      "Royal Bank is Canada's biggest bank, measured by what all its shares are worth. It has more than 20 million clients in Canada, the US and 27 other countries.",
      "It offers everyday banking, business banking, wealth management and insurance, and serves large companies and investors.",
    ],
    started: "1864",
    office: "Toronto, Ontario (main offices) and Montreal, Quebec (head office), Canada",
    employees: "More than 104,000 (2026)",
    ceo: ["David I. McKay", "President and Chief Executive Officer", "CEO since August 2014"],
    chair: "Jacynthe Côté",
    leaders: [
      ["Katherine Gibson", "Chief Financial Officer"],
      ["Erica Nielsen", "Group Head, RBC Personal Banking"],
      ["Sean Amato-Gauci", "Group Head, RBC Commercial Banking"],
      ["Neil McLaughlin", "Group Head, RBC Wealth Management and Insurance"],
      ["Derek Neldner", "CEO and Group Head, RBC Capital Markets"],
      ["Naim Kazmi", "Group Head, Technology and Operations"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1000275/000119312526485878/d103274dex1.htm", "2026-12-03"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:F": {
    about: [
      "Ford makes and sells trucks, SUVs, vans and cars, including gas, hybrid and electric ones. Its luxury brand is Lincoln.",
      "It also sells connected services for its vehicles, such as BlueCruise, which helps the driver.",
    ],
    started: "1903",
    office: "Dearborn, Michigan, US",
    employees: "About 169,000 (December 2025)",
    ceo: ["James D. Farley, Jr.", "President and Chief Executive Officer", "October 2020"],
    chair: "William Clay Ford, Jr.",
    leaders: [
      ["Sherry House", "Chief Financial Officer"],
      ["Kumar Galhotra", "Chief Operating Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/37996/000003799626000015/f-20251231.htm", "2026-02-11"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/37996/000003799626000193/f-20261117.htm", "2026-11-17"],
    ],
    checked: "2027-01-01",
  },
  "TSX:RCI.B": {
    about: [
      "Rogers is Canada's largest mobile phone company, with about 12.2 million mobile phone subscribers. It also sells internet, TV and home phone services.",
      "It owns a sports and entertainment business too, called Rogers Sports & Media.",
    ],
    office: "Toronto, Ontario, Canada",
    ceo: ["Tony Staffieri", "President and Chief Executive Officer", ""],
    chair: "Edward S. Rogers",
    leaders: [
      ["Glenn A. Brandt", "Chief Financial Officer"],
      ["Anne Martin-Vachon", "President, Wireless"],
      ["Bret Leech", "President, Residential"],
      ["Thomas A. Turner", "President, Business"],
      ["Mahes Wickramasinghe", "President, Group Operations"],
      ["Mark Kennedy", "Chief Technology Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/733099/000073309926000009/rci-12312025xaif.htm", "2026-03-06"],
      ["Managers page", "https://about.rogers.com/our-story/leadership-team/", "2026-11-10"],
    ],
    checked: "2027-01-01",
  },
  "TSX:MFC": {
    about: [
      "Manulife sells insurance and helps people save and invest. It works in Canada, in the US and in 12 markets across Asia.",
      "It also manages investments for people and organizations. In the US it uses the name John Hancock.",
    ],
    started: "1887",
    office: "Toronto, Ontario, Canada",
    ceo: ["Philip J. Witherington", "President and Chief Executive Officer", "May 2025"],
    chair: "Donald R. Lindsay",
    leaders: [
      ["Colin L. Simpson", "Chief Financial Officer"],
      ["Patrick Graham", "President and CEO, Manulife Canada"],
      ["Steven A. Finch", "President and CEO, Manulife Asia"],
      ["Brooks E. Tingle", "President and CEO, John Hancock"],
      ["Paul R. Lorentz", "President and CEO, Global Wealth and Asset Management"],
      ["Shamus E. Weiland", "Chief Technology and Operations Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1086888/000108688826000003/aiffebruary2026.htm", "2026-02-11"],
      ["Leadership announcement", "https://www.newswire.ca/news-releases/manulife-announces-executive-leadership-team-changes-875359024.html", "2026-05-21"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CLS": {
    about: [
      "Celestica builds electronic equipment for other companies, such as servers, storage and network gear for data centres.",
      "It also makes products for aerospace and defence, factories, health care and chip making.",
    ],
    started: "1996, from a part of IBM",
    office: "Toronto, Ontario, Canada",
    employees: "About 29,600 (December 2025)",
    ceo: ["Robert A. Mionis", "Chair, President and Chief Executive Officer", ""],
    leaders: [
      ["Todd Ankenmann", "Chief Financial Officer"],
      ["Mandeep Chawla", "Group President, Global Markets"],
      ["Steven Dorwart", "President, Connectivity and Cloud Solutions"],
      ["Todd Cooper", "President, Advanced Technology Solutions"],
      ["Yann Etienvre", "Chief Operations Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1030894/000103089426000011/cls-20251231.htm", "2026-02-27"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1030894/000110465926107079/tm2625204d1_8k.htm", "2026-09-11"],
      ["Managers page", "https://www.celestica.com/about-us/leadership-team/executive-team", "2026-12-30"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CCO": {
    about: [
      "Cameco is one of the world's largest producers of uranium, the fuel for nuclear power plants.",
      "It also owns part of Westinghouse, a company that supplies nuclear power plants.",
    ],
    office: "Saskatoon, Saskatchewan, Canada",
    ceo: ["Tim Gitzel", "Chief Executive Officer", "CEO since July 2011"],
    chair: "Catherine Gignac",
    leaders: [
      ["Grant Isaac", "President"],
      ["Heidi Shockey", "Chief Financial Officer"],
      ["Dale Clark", "Chief Operating Officer"],
      ["Lloyd Rowson", "Chief Project Officer"],
      ["Lisa Aitken", "Chief Marketing Officer"],
      ["Rachelle Girard", "Chief Corporate Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1009001/000119312526116229/d34605dex991.htm", "2026-03-19"],
      ["Leadership announcement", "https://investingnews.com/cameco-announces-changes-to-senior-executive-team/", "2026-12-17"],
    ],
    checked: "2027-01-01",
  },
  "TSX:FTS": {
    about: [
      "Fortis owns companies that deliver electricity and natural gas to homes and businesses.",
      "They serve 3.5 million customers in five provinces, ten US states and the Caribbean.",
    ],
    started: "1977",
    office: "St. John's, Newfoundland and Labrador, Canada",
    employees: "About 9,900 (December 2025)",
    ceo: ["David G. Hutchens", "President and Chief Executive Officer", "January 2021"],
    chair: "Jo Mark Zurel",
    leaders: [
      ["Jocelyn H. Perry", "Chief Financial Officer"],
      ["James R. Reid", "Executive Vice President, Sustainability, and Chief Legal Officer"],
      ["Gary J. Smith", "Executive Vice President, Operations and Technology"],
      ["Stuart I. Lochray", "Executive Vice President, Strategy and Business Development"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1666175/000166617526000013/a2025annual-991aif.htm", "2026-02-12"],
      ["Managers page", "https://www.fortisinc.com/company/leadership", "2027-01-01"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:RKLB": {
    about: [
      "Rocket Lab launches rockets that carry satellites to space.",
      "It also designs and builds spacecraft and their parts, and runs them once they are in orbit.",
    ],
    started: "2006",
    office: "Long Beach, California, US",
    employees: "More than 2,600 full-time (December 2025)",
    ceo: ["Peter Beck", "Founder, President, Chief Executive Officer and Chairman", "CEO since July 2013 and chairman since 2021"],
    leaders: [
      ["Adam Spice", "Chief Financial Officer"],
      ["Frank Klein", "Chief Operations Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm", "2026-02-26"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1819994/000162828026023922/rklb-20260406.htm", "2026-04-06"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:BRK.B": {
    about: [
      "Berkshire Hathaway owns many different companies. The largest are in insurance, freight trains, and electricity and energy.",
      "It also owns manufacturers, service companies and stores.",
    ],
    office: "Omaha, Nebraska, US",
    employees: "About 387,800, including the companies it owns (December 2025)",
    ceo: ["Gregory E. Abel", "Chief Executive Officer", "January 1, 2026"],
    chair: "Warren E. Buffett",
    leaders: [
      ["Charles C. Chang", "Chief Financial Officer"],
      ["Ajit Jain", "Vice Chairman, Insurance Operations"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm", "2026-03-02"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1067983/000119312526212148/d74313d8k.htm", "2026-05-07"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:MRNA": {
    about: [
      "Moderna makes vaccines and other medicines with mRNA, which gives the body's cells instructions to make a protein.",
      "Its products on the market protect against COVID-19 and RSV, a lung infection. It is also testing medicines for cancer and rare diseases.",
    ],
    office: "Cambridge, Massachusetts, US",
    employees: "About 4,700 full-time (December 2025)",
    ceo: ["Stéphane Bancel", "Chief Executive Officer", ""],
    chair: "Noubar B. Afeyan",
    leaders: [
      ["Stephen Hoge", "President"],
      ["James M. Mock", "Chief Financial Officer"],
      ["Juan Andres", "Chief Operating Officer"],
      ["Shannon Thyme Klinger", "Chief Legal Officer, retiring by March 31, 2027"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1682852/000168285226000033/mrna-20251231.htm", "2026-02-20"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1682852/000119312526408289/d18337d8k.htm", "2026-09-30"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1682852/000168285226000205/mrna-20261113.htm", "2026-11-13"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:CVX": {
    about: [
      "Chevron finds and produces crude oil and natural gas around the world.",
      "It also refines oil into fuels such as gasoline, sells them, and makes chemicals.",
    ],
    started: "1926",
    office: "Houston, Texas, US",
    ceo: ["Michael K. Wirth", "Chairman and Chief Executive Officer", "February 2018"],
    leaders: [
      ["Jeff B. Gustavson", "Chief Financial Officer"],
      ["Mark A. Nelson", "Vice Chairman"],
      ["Eimear P. Bonner", "President, Oil, Products and Gas"],
      ["T. Ryder Booth", "Chief Technology and Engineering Officer"],
      ["Robert Clay Neff", "President, Upstream"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/93410/000009341026000078/cvx-20251231.htm", "2026-02-24"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/93410/000009341026000188/cvx-20260930.htm", "2026-10-05"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:CRM": {
    about: [
      "Salesforce sells software that helps companies keep track of their customers: sales, service and marketing.",
      "It also sells AI helpers called Agentforce, and owns the work chat app Slack.",
    ],
    started: "1999",
    office: "San Francisco, California, US",
    employees: "About 83,300 (January 2026)",
    ceo: ["Marc Benioff", "Chair and Chief Executive Officer", "Co-founder, CEO since 2001"],
    leaders: [
      ["Robin Washington", "President and Chief Operating and Financial Officer"],
      ["Miguel Milano", "President and Chief Revenue Officer"],
      ["Sabastian Niles", "President and Chief Legal Officer"],
      ["Parker Harris", "Co-founder and Chief Technology Officer, Slack"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/crm-20260131.htm", "2026-03-02"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000160/crm-20260805.htm", "2026-08-05"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:BA": {
    about: [
      "Boeing builds passenger jets, including the 737, 767, 777 and 787, for airlines around the world.",
      "It also makes military aircraft and space equipment, and sells parts, repairs and other services.",
    ],
    started: "1916",
    office: "Arlington, Virginia, US",
    employees: "About 182,000 (December 2025)",
    ceo: ["Robert K. Ortberg", "President and Chief Executive Officer", "August 8, 2024"],
    chair: "Steven M. Mollenkopf",
    leaders: [
      ["Jesus Malave, Jr.", "Chief Financial Officer"],
      ["Stephanie F. Pope", "President and CEO, Boeing Commercial Airplanes"],
      ["Stephen K. Parker", "President and CEO, Boeing Defense, Space and Security"],
      ["D. Christopher Raymond", "President and CEO, Boeing Global Services"],
      ["Howard E. McKenzie", "Chief Engineer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/ba-20251231.htm", "2026-01-30"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:LLY": {
    about: [
      "Eli Lilly discovers, makes and sells medicines for people, such as Mounjaro and Trulicity for type 2 diabetes.",
      "Its products are sold in about 90 countries.",
    ],
    started: "1876",
    office: "Indianapolis, Indiana, US",
    employees: "About 50,000 (December 2025)",
    ceo: ["David Ricks", "Chair, President and Chief Executive Officer", "CEO since 2017"],
    leaders: [
      ["Lucas Montarce", "Chief Financial Officer"],
      ["Daniel Skovronsky", "Chief Scientific and Product Officer"],
      ["Kenneth Custer", "President, Lilly Cardiometabolic Health"],
      ["Adrienne Brown", "President, Lilly Immunology"],
      ["Eric Dozier", "Chief People Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/59478/000005947826000013/lly-20251231.htm", "2026-02-12"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:CRWD": {
    about: [
      "CrowdStrike sells security software that protects companies' computers and online systems from attackers.",
      "Its main product is called Falcon and runs over the internet.",
    ],
    started: "2011",
    office: "Austin, Texas, US",
    employees: "About 10,700 full-time (January 2026)",
    ceo: ["George Kurtz", "Chief Executive Officer", "Co-founder, CEO since November 2011"],
    chair: "Gerhard Watzinger",
    leaders: [
      ["Michael Sentonas", "President"],
      ["Burt W. Podbere", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1535527/000153552726000010/crwd-20260131.htm", "2026-03-05"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:PFE": {
    about: [
      "Pfizer discovers, makes and sells medicines and vaccines.",
      "Most of its money comes from making and selling these products around the world.",
    ],
    office: "New York, New York, US",
    employees: "About 75,000 (December 2025)",
    ceo: ["Albert Bourla", "Chairman and Chief Executive Officer", "CEO since January 2019 and chairman since January 2020"],
    leaders: [
      ["Cecile Guegan", "Chief Financial Officer"],
      ["Chris Boshoff", "Chief Scientific Officer and President, Research and Development"],
      ["Andrew Baum", "Chief Strategy and Innovation Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/78003/000007800326000026/pfe-20251231.htm", "2026-02-26"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/78003/000007800326000132/pfe-20261030.htm", "2026-11-03"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:SBUX": {
    about: [
      "Starbucks roasts coffee and sells drinks and food in its coffeehouses. It works in 91 markets.",
      "It also sells packaged coffee and tea through other shops.",
    ],
    started: "1985",
    office: "Seattle, Washington, US",
    employees: "About 306,000 (September 2026)",
    ceo: ["Brian Niccol", "Chairman and Chief Executive Officer", "September 2024"],
    leaders: [
      ["Cathy R. Smith", "Chief Financial Officer"],
      ["Mike Grams", "Chief Operating Officer"],
      ["Brady Brewer", "Chief Executive Officer, Starbucks International"],
      ["Sara Kelly", "Chief Partner Officer, who leads staff matters"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/829224/000082922426000162/sbux-20260927.htm", "2026-11-12"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:KO": {
    about: [
      "Coca-Cola owns drink brands such as Coca-Cola, Sprite and Fanta. It also sells water, sports drinks, coffee, tea, juice and dairy drinks.",
      "Its drinks are sold in more than 200 countries and territories.",
    ],
    started: "1892",
    office: "Atlanta, Georgia, US",
    employees: "About 65,900 (December 2025)",
    ceo: ["Henrique Braun", "Chief Executive Officer", "March 31, 2026"],
    chair: "James Quincey",
    leaders: [
      ["John Murphy", "President and Chief Financial Officer. David V. Elkins becomes Chief Financial Officer on April 2, 2027"],
      ["Lisa Chang", "Global Chief People Officer"],
      ["Monica Howard Douglas", "Global General Counsel"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm", "2026-02-20"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/21344/000162828026010052/ko-20260219.htm", "2026-02-20"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/21344/000155278126000567/e26458_ko-8k.htm", "2026-11-23"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:PANW": {
    about: [
      "Palo Alto Networks sells security products that protect companies' networks, cloud systems, computers and AI apps from attacks.",
      "It uses artificial intelligence to find and stop threats.",
    ],
    started: "2005",
    office: "Santa Clara, California, US",
    employees: "About 21,900 (July 2026)",
    ceo: ["Nikesh Arora", "Chairman and Chief Executive Officer", ""],
    leaders: [
      ["William \"BJ\" Jenkins", "President"],
      ["Dipak Golechha", "Chief Financial Officer"],
      ["Lee Klarich", "Chief Product and Technology Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1327567/000132756726000023/panw-20260731.htm", "2026-09-10"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1327567/000130817926000432/panw-20261027.htm", "2026-10-27"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:LMT": {
    about: [
      "Lockheed Martin makes military aircraft, missiles, helicopters and defence systems, and spacecraft.",
      "Its main customers are the US government and its allies.",
    ],
    started: "1995, when Lockheed and Martin Marietta joined",
    office: "Bethesda, Maryland, US",
    employees: "About 123,000 (December 2025)",
    ceo: ["James D. Taiclet", "Chairman, President and Chief Executive Officer", "CEO since June 2020 and chairman since March 2021"],
    leaders: [
      ["Evan T. Scott", "Chief Financial Officer"],
      ["Gregory M. Ulmer", "President, Aeronautics"],
      ["Timothy S. Cahill", "President, Missiles and Fire Control"],
      ["Stephanie C. Hill", "President, Rotary and Mission Systems"],
      ["Robert M. Lightfoot, Jr.", "President, Space"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm", "2026-01-29"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:MCD": {
    about: [
      "McDonald's has about 45,400 restaurants in more than 100 countries.",
      "About 95% are run by other business owners, who pay McDonald's to use its name and system.",
    ],
    office: "Chicago, Illinois, US",
    ceo: ["Christopher Kempczinski", "Chairman, President and Chief Executive Officer", "CEO since November 2019 and chairman since May 2024"],
    leaders: [
      ["Skye Anderson", "President, McDonald's USA"],
      ["Jill McDonald", "Chief Restaurant Experience Officer"],
      ["Morgan Flatley", "Global Chief Marketing Officer"],
      ["Brian Rice", "Global Chief Information Officer"],
      ["Tiffanie Boyd", "Global Chief People Officer"],
      ["Desiree Ralls-Morrison", "Global Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm", "2026-02-24"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/63908/000006390826000069/mcd-20260803.htm", "2026-08-04"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:NET": {
    about: [
      "Cloudflare runs a worldwide network that makes websites and apps faster and protects them from attacks.",
      "Businesses of all sizes use it in place of their own network equipment.",
    ],
    started: "2009",
    office: "San Francisco, California, US",
    employees: "About 5,200 full-time (December 2025)",
    ceo: ["Matthew Prince", "Chief Executive Officer and Co-Chair of the board", ""],
    chair: "Matthew Prince and Michelle Zatlyn",
    leaders: [
      ["Michelle Zatlyn", "President and Co-Chair of the board"],
      ["Thomas Seifert", "Chief Financial Officer"],
      ["Alissa Starzak", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000016/cloud-20251231.htm", "2026-02-26"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1477333/000119312526263809/d160227ddef14a.htm", "2026-06-09"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:XOM": {
    about: [
      "ExxonMobil finds and produces crude oil and natural gas, and makes and sells fuels, chemicals and other products from them.",
      "Since July 2026 its shares belong to ExxonMobil Holdings Corporation, based in Texas.",
    ],
    started: "1882",
    office: "Spring, Texas, US",
    employees: "About 58,000 regular employees (December 2025)",
    ceo: ["Darren W. Woods", "Chairman and Chief Executive Officer", "January 1, 2017"],
    leaders: [
      ["Neil A. Hansen", "Chief Financial Officer"],
      ["Neil A. Chapman", "Senior Vice President"],
      ["Jack P. Williams, Jr.", "Senior Vice President"],
      ["Daniel L. Ammann", "President, ExxonMobil Upstream Company"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/34088/000003408826000045/xom-20251231.htm", "2026-02-18"],
      ["Notice of the move to Texas", "https://www.sec.gov/Archives/edgar/data/2115436/000119312526291990/d71068d8k12b.htm", "2026-07-01"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:PEP": {
    about: [
      "PepsiCo makes and sells drinks and snacks. Its brands include Pepsi-Cola, Mountain Dew, Gatorade, Lay's, Doritos, Cheetos and Quaker.",
      "Its products are sold in more than 200 countries and territories.",
    ],
    office: "Purchase, New York, US",
    employees: "About 306,000 (December 2025)",
    ceo: ["Ramon L. Laguarta", "Chairman and Chief Executive Officer", "CEO since 2018 and chairman since 2019"],
    leaders: [
      ["Stephen T. Schmitt", "Chief Financial Officer"],
      ["Ram Krishnan", "Chief Executive Officer, PepsiCo North America"],
      ["Eugene Willemsen", "Chief Executive Officer, International Beverages"],
      ["Silviu Popovici", "Chief Executive Officer, Europe, Middle East and Africa"],
      ["Athina Kanioura", "Chief Executive Officer, PepsiCo Latin America Foods"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/77476/000007747626000007/pep-20251227.htm", "2026-02-03"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:JPM": {
    about: [
      "JPMorgan Chase is a large US bank that works around the world. It serves people and small businesses under the Chase name.",
      "It also serves large companies, governments and investors under the J.P. Morgan name, and manages investments.",
    ],
    office: "New York, New York, US",
    employees: "About 318,500 (December 2025)",
    ceo: ["James Dimon", "Chairman and Chief Executive Officer", "CEO since December 2005 and chairman since December 2006"],
    leaders: [
      ["Doug Petno", "Co-President, and CEO of the Commercial and Investment Bank"],
      ["Troy Rohrbaugh", "Co-President, and CEO of Consumer and Community Banking"],
      ["Jeremy Barnum", "Chief Financial Officer. Bregje de Best is to take over in 2027"],
      ["Jennifer A. Piepszak", "Chief Operating Officer"],
      ["Mary Callahan Erdoes", "CEO of Asset and Wealth Management"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/19617/000162828026008131/jpm-20251231.htm", "2026-02-13"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/19617/000001961726000241/jpm-20260624.htm", "2026-06-25"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/19617/000001961726000407/jpm-20261117.htm", "2026-11-17"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:JNJ": {
    about: [
      "Johnson & Johnson researches, makes and sells health care products.",
      "It has two parts: medicines, and medical technology such as the tools and devices doctors use.",
    ],
    started: "1887",
    office: "New Brunswick, New Jersey, US",
    employees: "About 138,200 (December 2025)",
    ceo: ["Joaquin Duato", "Chairman and Chief Executive Officer", "CEO since 2022 and chairman since 2023"],
    leaders: [
      ["Joseph J. Wolk", "Chief Financial Officer"],
      ["John C. Reed", "Executive Vice President, Innovative Medicine, Research and Development"],
      ["Elizabeth Forminard", "Chief Legal Officer"],
      ["Kristen Mulholland", "Chief Human Resources Officer"],
      ["James Swanson", "Chief Information Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/200406/000020040626000016/jnj-20251228.htm", "2026-02-11"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/200406/000020040626000167/jnj-20260804.htm", "2026-08-04"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/200406/000020040626000221/jnj-20261214.htm", "2026-12-14"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:VZ": {
    about: [
      "Verizon provides mobile phone and internet services to people and businesses.",
      "It has two main parts: one for consumers and one for businesses.",
    ],
    office: "New York, New York, US",
    employees: "About 89,900, counted as full-time (December 2025)",
    ceo: ["Daniel Schulman", "Chief Executive Officer", "October 2025"],
    leaders: [
      ["Anthony Skiadas", "Chief Financial Officer"],
      ["Kyle Malady", "Group CEO, Verizon Business"],
      ["Joseph Russo", "President, Global Networks and Technology"],
      ["Vandana Venkatesh", "Chief Legal Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/732712/000073271226000007/vz-20251231.htm", "2026-02-17"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/732712/000130817926000210/vz014688_def14a.htm", "2026-04-06"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:T": {
    about: [
      "AT&T provides mobile phone service across the United States, and internet service to homes and businesses, including over fibre lines.",
      "It also has a mobile phone business in Mexico.",
    ],
    started: "1983",
    office: "Dallas, Texas, US",
    employees: "About 133,000 (December 2025)",
    ceo: ["John T. Stankey", "Chairman, Chief Executive Officer and President", ""],
    leaders: [
      ["Jennifer Biry", "Chief Financial Officer"],
      ["Jeffery S. McElfresh", "Chief Operating Officer"],
      ["Jeremy Legg", "Chief Technology Officer"],
      ["Kellyn S. Kenny", "Chief Marketing and Growth Officer"],
      ["David R. McAtee II", "General Counsel"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/732717/000073271726000120/t-20251231.htm", "2026-02-09"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/732717/000119312526272580/d151168d8k.htm", "2026-06-16"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/732717/000119312526492125/d94739d8k.htm", "2026-12-09"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CNR": {
    about: [
      "CN runs a freight railway of nearly 20,000 miles. It links Canada's east and west coasts with the US Midwest and the Gulf Coast.",
      "Its trains carry more than 300 million tons of natural resources, manufactured products and finished goods each year.",
    ],
    started: "1919",
    office: "Montreal, Quebec, Canada",
    ceo: ["Tracy Robinson", "President and Chief Executive Officer", ""],
    chair: "Shauneen Bruder",
    leaders: [
      ["Ghislain Houle", "Chief Financial Officer until January 31, 2027. Jamie Lockwood takes over on February 1, 2027"],
      ["Patrick Whitehead", "Chief Operating Officer"],
      ["Janet Drysdale", "Chief Commercial Officer"],
      ["Bhushan Ivaturi", "Chief Information and Technology Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/16868/000110465926010352/tm261145d1_40f.htm", "2026-02-04"],
      ["CFO announcement", "https://finviz.com/news/412254/cn-announces-retirement-of-chief-financial-officer-ghislain-houle-and-appointment-of-successor-jamie-lockwood", "2026-10-29"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CP": {
    about: [
      "CPKC owns and runs the only freight railway that reaches across Canada, the United States and Mexico.",
      "Its network is about 20,000 miles long.",
    ],
    started: "1881, as Canadian Pacific Railway",
    office: "Calgary, Alberta, Canada",
    employees: "About 19,500 (December 2025)",
    ceo: ["Keith Creel", "President and Chief Executive Officer", "CEO of Canadian Pacific since January 2017, and of CPKC since it was formed in April 2023"],
    leaders: [
      ["Nadeem Velani", "Chief Financial Officer"],
      ["John Brooks", "Chief Marketing Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/16875/000001687526000008/cp-20251231.htm", "2026-02-26"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/16875/000119312526324144/d112154d8k.htm", "2026-07-29"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:UNH": {
    about: [
      "UnitedHealth Group has two businesses. UnitedHealthcare sells health insurance.",
      "Optum provides health care, and data and other services for the health system.",
    ],
    office: "Eden Prairie, Minnesota, US",
    employees: "More than 390,000 (December 2025)",
    ceo: ["Stephen Hemsley", "Chair and Chief Executive Officer", "May 2025"],
    leaders: [
      ["Wayne DeVeydt", "Chief Financial Officer"],
      ["Timothy Noel", "Chief Executive Officer, UnitedHealthcare"],
      ["Patrick Conway", "Chief Executive Officer, Optum"],
      ["Christopher Zaetta", "Chief Legal Officer"],
      ["Erin McSweeney", "Chief People Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/731766/000073176626000062/unh-20251231.htm", "2026-03-02"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:ASTS": {
    about: [
      "AST SpaceMobile is building a mobile phone network in space. Its satellites are meant to connect straight to ordinary smartphones.",
      "It is based in Midland, Texas.",
    ],
    started: "2017",
    office: "Midland, Texas, US",
    employees: "About 1,100 (December 2025)",
    ceo: ["Abel Avellan", "Founder, Chairman and Chief Executive Officer", ""],
    leaders: [
      ["Scott Wisniewski", "President and Chief Strategy Officer"],
      ["Andrew Johnson", "Chief Financial Officer and Chief Legal Officer"],
      ["Shanti Gupta", "Chief Operating Officer"],
      ["Huiwen Yao", "Chief Technology Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1780312/000178031226000006/asts-20251231.htm", "2026-03-02"],
      ["Shareholder meeting report", "https://www.sec.gov/Archives/edgar/data/1780312/000149315226019384/formdef14a.htm", "2026-04-28"],
    ],
    checked: "2027-01-01",
  },
  "TSX:DOL": {
    about: [
      "Dollarama is a Canadian chain of stores that sell everyday items at low fixed prices, such as cleaning products, personal care items, food and drinks.",
      "It had 1,691 stores in Canada in February 2026. It also owns The Reject Shop, with about 400 stores in Australia, and most of Dollarcity, which has more than 700 stores in Latin America.",
    ],
    started: "1992",
    office: "Montreal, Quebec, Canada",
    employees: "Over 43,000 people, across seven countries",
    ceo: ["Neil Rossy", "President and Chief Executive Officer", ""],
    leaders: [
      ["Patrick Bui", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly information form", "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/04/2026-Annual-Information-Form-EN.pdf", "2026-04-14"],
    ],
    checked: "2027-01-01",
  },
  "TSX:ATZ": {
    about: [
      "Aritzia designs and sells clothes, which it calls everyday luxury.",
      "It has more than 145 shops, which it calls boutiques, across North America.",
    ],
    started: "1984",
    office: "Vancouver, British Columbia, Canada",
    ceo: ["Jennifer Wong", "Chief Executive Officer", ""],
    chair: "Brian Hill, Founder and Executive Chair",
    leaders: [
      ["Todd Ingledew", "Chief Financial Officer"],
      ["Pippa Morgan", "Chief Retail Officer"],
      ["Margot Johnson", "Chief Digital Officer"],
      ["Karen Kwan", "Chief People and Culture Officer"],
      ["Christopher Conrad", "Chief Technology and Information Officer"],
    ],
    sources: [
      ["Managers page", "https://investors.aritzia.com/company-information/executive-team", "2027-01-01"],
      ["Investor page", "https://investors.aritzia.com/", "2027-01-01"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CTC.A": {
    about: [
      "Canadian Tire Corporation runs the Canadian Tire stores and other store chains in Canada.",
      "It also controls Canadian Tire Bank.",
    ],
    ceo: ["Greg Hicks", "President and Chief Executive Officer", ""],
    chair: "J. Michael Owens",
    leaders: [
    ],
    sources: [
      ["Shareholder meeting report", "https://s201.q4cdn.com/326551073/files/doc_financials/2025/ar/2026-Management-Information-Circular-ENG.pdf", "2026-03-12"],
    ],
    checked: "2027-01-01",
  },
  "TSX:CSU": {
    about: [
      "Constellation Software buys, manages and builds software businesses. Each one makes software for a single kind of industry.",
      "Its founder, Mark Leonard, said in March 2026 that he would leave the board after the May 2026 meeting and stay on as an advisor.",
    ],
    office: "Toronto, Ontario, Canada",
    ceo: ["Mark Miller", "President and Chief Operating Officer", "The company's managers page names no one with the title CEO"],
    chair: "John Billowits",
    leaders: [
      ["Jamal Baksh", "Chief Financial Officer"],
      ["Bernard Anzarouth", "Chief Investment Officer"],
      ["Farley Noble", "Senior Vice President, Large Investments and Strategy"],
      ["Daan Dijkhuizen", "Chief AI Officer"],
      ["Mark Dennison", "General Counsel"],
    ],
    sources: [
      ["Managers page", "https://www.csisoftware.com/leadership-team", "2027-01-01"],
      ["Announcement about the founder", "https://www.mfn.se/one/a/constellation-software/constellation-software-inc-announces-mark-leonards-decision-to-not-stand-for-re-election-to-board-of-directors-0e5b4f52", "2026-03-27"],
    ],
    checked: "2027-01-01",
  },
  "TSX:MRU": {
    about: [
      "Metro is a food and pharmacy company in Quebec and Ontario, with yearly sales of more than $22 billion.",
      "It runs or supplies about 1,000 food stores, with names such as Metro, Super C, Food Basics and Adonis, and 640 pharmacies, mostly under names such as Jean Coutu and Brunet.",
    ],
    office: "Montreal, Quebec, Canada",
    employees: "More than 100,000",
    ceo: ["Marc Giroux", "President and Chief Executive Officer", "September 27, 2026"],
    leaders: [
      ["Nicolas Amyot", "Executive Vice President, Chief Financial Officer and Treasurer"],
      ["Jean-Michel Coutu", "President, The Pharmacy Division of Metro"],
      ["John Bayliss", "Executive Vice President, National Supply Chain and Procurement"],
      ["Paul Bravi", "Executive Vice President, Ontario"],
      ["Richard Pruneau", "Executive Vice President, Quebec"],
    ],
    sources: [
      ["Managers page", "https://corpo.metro.ca/en/governance/management-team.html", "2026-09-28"],
      ["About Metro", "https://www.corpo.metro.ca/en/media/about-metro.html", "2027-01-01"],
      ["CEO announcement", "https://corpo.metro.ca/en/media/newsroom/2026/Eric-La-Fleche-to-Retire-President-CEO-METRO-End-Fiscal-METRO-Names-Marc-Giroux-next-president-CEO.html", "2026-06-02"],
    ],
    checked: "2027-01-01",
  },
  "TSX:L": {
    about: [
      "Loblaw runs food stores under names that include No Frills, Maxi and T&T.",
      "It also runs pharmacies, including Shoppers Drug Mart. At its May 2026 meeting it said it is selling its PC Financial business to EQ Bank.",
    ],
    employees: "More than 220,000",
    ceo: ["Per Bank", "President and Chief Executive Officer", ""],
    chair: "Galen G. Weston",
    leaders: [
      ["Richard Dufresne", "Chief Financial Officer"],
      ["Andrew Bunston", "Chief Legal Officer and Secretary"],
    ],
    sources: [
      ["Yearly shareholder meeting, what was said", "https://dis-prod.assetful.loblaw.ca/content/dam/loblaw-companies-limited/creative-assets/loblaw-ca/investor-relations-reports/annual/2026/GWL%20and%20%20LCL%20AGMs%202026%20-%20%20English%20Transcript.pdf", "2026-05-12"],
    ],
    checked: "2027-01-01",
  },
  "TSX:H": {
    about: [
      "Hydro One carries electricity across Ontario on its power lines and delivers it to homes and businesses.",
      "It calls itself Ontario's largest electricity transmission and distribution provider, with 1.5 million customers.",
    ],
    employees: "About 9,600",
    ceo: ["Megan Telford", "President and Chief Executive Officer", "June 9, 2026"],
    chair: "Melissa Sonberg",
    leaders: [
      ["Harry Taylor", "Chief Financial and Regulatory Officer"],
      ["Teri French", "Executive Vice President, Safety, Operations and Customer Experience"],
      ["Ryan Docherty", "Executive Vice President, Capital Portfolio Delivery"],
      ["Renée McKenzie", "Executive Vice President, Digital and Technology Solutions"],
      ["Cassidy McFarlane", "General Counsel"],
      ["Lisa Pearson", "Executive Vice President, Corporate Affairs"],
    ],
    sources: [
      ["Managers page", "https://www.hydroone.com/about/corporate-information/senior-leadership-and-board", "2027-01-01"],
      ["CEO announcement", "https://hydroone.mediaroom.com/2026-02-26-Hydro-One-Limited-appoints-Megan-Telford-as-President-and-CEO-following-David-Lebeters-retirement-on-June-9,-2026", "2026-02-26"],
    ],
    checked: "2027-01-01",
  },
  "TSX:ATD": {
    about: [
      "Alimentation Couche-Tard is one of the world's largest owners of convenience stores. Its store names include Circle K, Ingo and Żabka.",
      "It counts about 17,200 stores in 27 countries and territories, including about 2,000 in Canada and 7,200 in the United States.",
    ],
    employees: "About 145,000",
    ceo: ["Alex Miller", "President and Chief Executive Officer", ""],
    leaders: [
      ["Filipe Da Silva", "Chief Financial Officer"],
      ["Louise Warner", "Executive Vice President, North America Operations"],
      ["Jørn Madsen", "Executive Vice President, Europe and Asia Operations"],
      ["Tomasz Blicharski", "Chief Executive Officer, Żabka Group"],
      ["Ed Dzadovsky", "Chief Technology Officer"],
      ["Ina Strand", "Chief People Officer"],
    ],
    sources: [
      ["Managers page", "https://corporate.couche-tard.com/executive-management", "2027-01-01"],
      ["Company home page", "https://corporate.couche-tard.com/", "2027-01-01"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:CRWV": {
    about: [
      "CoreWeave rents out computing power built for artificial intelligence (AI). Customers use it to train and run AI models.",
      "It started its cloud service in 2020.",
    ],
    started: "2017",
    office: "Livingston, New Jersey, US",
    employees: "2,189 (December 2025)",
    ceo: ["Michael Intrator", "Chief Executive Officer, President and Chairman", ""],
    leaders: [
      ["Nitin Agrawal", "Chief Financial Officer"],
      ["Brian Venturo", "Chief Strategy Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm", "2026-03-02"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:FTNT": {
    about: [
      "Fortinet makes cybersecurity products that protect the networks, devices and data of companies and governments.",
      "Its customers are in more than 100 countries. Its research is centred in the United States and Canada.",
    ],
    started: "2000",
    office: "Sunnyvale, California, US",
    employees: "15,109 (December 2025)",
    ceo: ["Ken Xie", "Chief Executive Officer and Chairman", ""],
    leaders: [
      ["Michael Xie", "President and Chief Technology Officer"],
      ["Christiane Ohlgart", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1262039/000126203926000007/ftnt-20251231.htm", "2026-02-25"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:ABBV": {
    about: [
      "AbbVie researches, makes and sells medicines. Its main areas are the immune system, the brain and nerves, cancer, and aesthetics.",
      "It became its own company in January 2013, when Abbott Laboratories handed its shares to Abbott's shareholders.",
    ],
    started: "2013, when it separated from Abbott",
    office: "North Chicago, Illinois, US",
    employees: "About 57,000, in over 70 countries (December 2025)",
    ceo: ["Robert A. Michael", "Chairman and Chief Executive Officer", "CEO since 2024 and chairman since July 2025"],
    leaders: [
      ["Scott T. Reents", "Chief Financial Officer"],
      ["Jeffrey R. Stewart", "Chief Commercial Officer"],
      ["Roopal Thakkar", "Research and Development, and Chief Scientific Officer"],
      ["Azita Saleki-Gerhardt", "Chief Operations Officer"],
      ["Nicholas J. Donoghoe", "Chief Business and Strategy Officer"],
      ["Perry C. Siatis", "General Counsel and Secretary"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1551152/000155115226000008/abbv-20251231.htm", "2026-02-20"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:NOC": {
    about: [
      "Northrop Grumman makes aerospace and defence technology, mainly for the US military and intelligence agencies.",
      "This includes space systems, military aircraft, missile defence and weapons.",
    ],
    started: "1939, as Northrop Aircraft",
    office: "Falls Church, Virginia, US",
    employees: "About 95,000 (December 2025)",
    ceo: ["Kathy J. Warden", "Chair, Chief Executive Officer and President", "In this role since 2019"],
    leaders: [
      ["John T. Greene", "Chief Financial Officer"],
      ["Robert J. Fleming", "President, Space Systems"],
      ["Roshan S. Roeder", "President, Mission Systems"],
      ["Thomas H. Jones", "President, Aeronautics Systems. He retires on February 19, 2027"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1133421/000113342126000003/noc-20251231.htm", "2026-01-27"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1133421/000162828026076247/noc-20261123.htm", "2026-11-30"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:TMUS": {
    about: [
      "T-Mobile US provides mobile phone and internet service in the United States.",
      "It had 142.4 million customers at the end of 2025.",
    ],
    office: "Bellevue, Washington, US",
    employees: "About 75,000, full-time and part-time (December 2025)",
    ceo: ["Srinivasan Gopalan", "President and Chief Executive Officer", ""],
    chair: "Timotheus Höttges",
    leaders: [
      ["Peter Osvaldik", "Chief Financial Officer. He retires from this role in February 2027"],
      ["Chris Sambar", "Chief Enterprise Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1283699/000128369926000010/tmus-20251231.htm", "2026-02-11"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1283699/000119312526297534/d170112d8k.htm", "2026-07-07"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1283699/000119312526381901/d155079d8k.htm", "2026-09-03"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:MRK": {
    about: [
      "Merck makes prescription medicines, vaccines and animal health products.",
      "It has two parts: medicines and vaccines for people, and animal health.",
    ],
    office: "Rahway, New Jersey, US",
    employees: "About 75,000 (December 2025)",
    ceo: ["Robert M. Davis", "Chairman, Chief Executive Officer and President", "CEO since July 2021 and chairman since December 2022"],
    leaders: [
      ["Caroline Litchfield", "Chief Financial Officer"],
      ["Dean Li", "President, Merck Research Laboratories"],
      ["Sanat Chattopadhyay", "President, Merck Manufacturing Division"],
      ["Richard R. DeLuca, Jr.", "President, Merck Animal Health"],
      ["Betty D. Larson", "Chief Human Resources Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/310158/000031015826000063/mrk-20251231.htm", "2026-02-24"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:ZS": {
    about: [
      "Zscaler sells a cybersecurity service that runs over the internet. It connects a company's people and devices safely to the apps and data they use.",
      "It says it supports more than 4,600 large organizations.",
    ],
    started: "2007",
    office: "San Jose, California, US",
    ceo: ["Jagtar Chaudhry", "Chief Executive Officer and Chairman", ""],
    leaders: [
      ["Kevin Rubin", "Chief Financial Officer"],
      ["Ross Tackett", "Chief Revenue Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1713683/000171368326000157/zs-20260731.htm", "2026-09-03"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1713683/000171368326000193/zs-20260924.htm", "2026-09-24"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:AMGN": {
    about: [
      "Amgen discovers, makes and sells medicines for people.",
      "It is present in about 100 countries.",
    ],
    started: "1980",
    office: "Thousand Oaks, California, US",
    employees: "About 31,500, in over 50 countries (December 2025)",
    ceo: ["Robert A. Bradway", "Chairman and Chief Executive Officer", "CEO since 2012 and chairman since 2013"],
    leaders: [
      ["James E. Bradner", "Executive Vice President, Research and Development, Artificial Intelligence and Data"],
      ["Murdo Gordon", "Executive Vice President, Global Markets and Policy"],
      ["Jonathan P. Graham", "General Counsel and Secretary"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/318154/000031815426000010/amgn-20251231.htm", "2026-02-13"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/318154/000031815426000048/amgn-20260422.htm", "2026-04-22"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/318154/000031815426000097/amgn-20260519.htm", "2026-05-19"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:OKTA": {
    about: [
      "Okta sells software that checks who people are when they sign in, so the right people reach the right apps and services.",
      "Its two products are the Okta Platform and the Auth0 Platform.",
    ],
    started: "2009",
    office: "San Francisco, California, US",
    employees: "6,366 (January 2026)",
    ceo: ["Todd McKinnon", "Chief Executive Officer", ""],
    leaders: [
      ["Brett Tighe", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1660134/000166013426000020/okta-20260131.htm", "2026-03-05"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:NFLX": {
    about: [
      "Netflix is a streaming service. Its members pay each month to watch TV series, films and live shows, and to play games.",
      "It offers several plans, including a cheaper one with ads.",
    ],
    started: "1997",
    office: "Los Gatos, California, US",
    employees: "About 16,000 full-time (December 2025)",
    ceo: ["Ted Sarandos and Greg Peters", "Co-Chief Executive Officers", "They share the job"],
    leaders: [
      ["Spencer Neumann", "Chief Financial Officer"],
      ["David Hyman", "Chief Legal Officer and Secretary"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1065280/000106528026000034/nflx-20251231.htm", "2026-01-23"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1065280/000106528026000214/nflx-20260726.htm", "2026-07-30"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:ORCL": {
    about: [
      "Oracle sells software and computing services that companies and governments use to run their work, including AI tools.",
      "Customers can use them over the internet, known as the cloud, or on their own computers.",
    ],
    started: "1977",
    office: "Austin, Texas, US",
    employees: "About 141,000 full-time (May 2026)",
    ceo: ["Clayton M. Magouyrk and Michael D. Sicilia", "Chief Executive Officers", "Both since September 2025. They share the job"],
    chair: "Lawrence J. Ellison, who founded Oracle and is also Chief Technology Officer",
    leaders: [
      ["Hilary Maxson", "Chief Financial Officer"],
      ["Mark Hura", "President, Global Field Operations"],
      ["Stuart Levey", "Chief Legal Officer"],
      ["Safra A. Catz", "Executive Vice Chair of the Board"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/orcl-20260531.htm", "2026-06-22"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:CSCO": {
    about: [
      "Cisco designs and sells equipment and software that connect computers and networks to the internet and keep them secure.",
      "It sells around the world.",
    ],
    started: "1984",
    office: "San Jose, California, US",
    employees: "About 82,400 (July 2026)",
    ceo: ["Charles H. Robbins", "Chair and Chief Executive Officer", "CEO since July 2015 and chair since December 2017"],
    leaders: [
      ["Mark Patterson", "Chief Financial Officer"],
      ["Jeetendra Patel", "President and Chief Product Officer"],
      ["Deborah L. Stahlkopf", "Chief Legal Officer"],
      ["Thimaya Subaiya", "Executive Vice President, Operations"],
      ["Oliver Tuszik", "Chief Sales Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/858877/000085887726000132/csco-20260725.htm", "2026-09-02"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:MA": {
    about: [
      "Mastercard runs a worldwide network that moves card and other electronic payments between shoppers, stores and banks.",
      "Its brands are Mastercard, Maestro and Cirrus.",
    ],
    office: "Purchase, New York, US",
    employees: "About 39,800 (December 2025)",
    ceo: ["Michael Miebach", "President and Chief Executive Officer", "January 2021"],
    leaders: [
      ["Ling Hai", "Chief Financial Officer"],
      ["Sachin Mehra", "Chief Business Officer"],
      ["Jorn Lambert", "Chief Product Officer"],
      ["Edward McLaughlin", "President and Chief Technology Officer, Mastercard Technology"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000013/ma-20251231.htm", "2026-02-11"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000037/ma-20260529.htm", "2026-06-02"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:HD": {
    about: [
      "Home Depot is the world's largest home improvement store chain by sales. It sells building materials, tools, and lawn and garden products.",
      "It had 2,359 stores in the United States, Canada and Mexico at the start of February 2026.",
    ],
    started: "1978",
    office: "Atlanta, Georgia, US",
    employees: "About 472,400 (February 2026)",
    ceo: ["Richard V. McPhail", "Chief Executive Officer", "November 23, 2026"],
    chair: "Edward P. Decker, who was CEO before",
    leaders: [
      ["Ann-Marie Campbell", "President and Chief Operating Officer"],
      ["Jordan Broggi", "Chief Financial Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm", "2026-03-18"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/354950/000035495026000182/hd-20261113.htm", "2026-11-17"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:DIS": {
    about: [
      "Disney has three parts: entertainment, sports and experiences. It makes films and shows, and runs the streaming services Disney+ and Hulu.",
      "Experiences include theme parks such as Walt Disney World and Disneyland, and Disney Cruise Line.",
    ],
    office: "Burbank, California, US",
    employees: "About 234,000 (October 2026)",
    ceo: ["Joshua W. D'Amaro", "Chief Executive Officer", "March 18, 2026"],
    chair: "James P. Gorman",
    leaders: [
      ["Dana M. Walden", "President and Chief Creative Officer"],
      ["Hugh F. Johnston", "Chief Financial Officer"],
      ["Horacio E. Gutierrez", "Chief Legal and Global Affairs Officer"],
      ["Sonia L. Coleman", "Chief People Officer"],
      ["Paul M. Roeder", "Chief Communications Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/dis-20261003.htm", "2026-11-17"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:BAC": {
    about: [
      "Bank of America is one of the world's largest financial companies. It offers banking, investing and other money services.",
      "It serves people, small and large companies, big investors and governments.",
    ],
    office: "Charlotte, North Carolina, US",
    employees: "About 213,000 (December 2025)",
    ceo: ["Brian T. Moynihan", "Chair and Chief Executive Officer", "CEO since January 2010 and chair since October 2014"],
    leaders: [
      ["Dean C. Athanasia", "Co-President"],
      ["James P. DeMare", "Co-President"],
      ["Alastair M. Borthwick", "Chief Financial Officer"],
      ["Hari Gopalkrishnan", "Chief Technology and Information Officer"],
      ["Sheri Bronstein", "Chief People Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/70858/000007085826000157/bac-20251231.htm", "2026-02-25"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:QCOM": {
    about: [
      "Qualcomm develops computing and wireless technology. Its Snapdragon chips are used in phones.",
      "Its technology is also used in cars, connected devices and data centres.",
    ],
    started: "1985",
    office: "San Diego, California, US",
    employees: "About 57,000 (September 2026)",
    ceo: ["Cristiano R. Amon", "President and Chief Executive Officer", "June 2021"],
    chair: "Mark D. McLaughlin",
    leaders: [
      ["Akash Palkhiwala", "Chief Financial Officer and Chief Operating Officer"],
      ["Baaziz Achour", "Chief Technology Officer"],
      ["Ann Chaplin", "General Counsel and Corporate Secretary"],
      ["Heather Ace", "Chief Human Resources Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/qcom-20260927.htm", "2026-11-04"],
    ],
    checked: "2027-01-01",
  },
  "NYSE:PG": {
    about: [
      "Procter & Gamble makes everyday household and personal care products. Its brands include Tide, Downy, Dawn, Febreze, Swiffer and Vicks.",
      "Its products are sold in about 180 countries and territories.",
    ],
    started: "1837",
    office: "Cincinnati, Ohio, US",
    employees: "About 104,000 (June 2026)",
    ceo: ["Shailesh G. Jejurikar", "Chairman, President and Chief Executive Officer", ""],
    leaders: [
      ["Andre Schulten", "Chief Financial Officer"],
      ["Sundar G. Raman", "Chief Executive Officer, Fabric and Home Care"],
      ["Freddy Bharucha", "Chief Executive Officer, Beauty"],
      ["Paul Gama", "Chief Executive Officer, Health Care"],
      ["Hesham Tohamy Abd El Hak", "Chief Executive Officer, Baby and Feminine Care"],
      ["Juliana Azevedo", "Chief Executive Officer, Grooming"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/80424/000008042426000103/pg-20260630.htm", "2026-08-04"],
    ],
    checked: "2027-01-01",
  },
  "NASDAQ:GM": {
    about: [
      "General Motors designs, builds and sells trucks, crossovers, cars and car parts. Its brands are Chevrolet, GMC, Buick and Cadillac.",
      "It also owns parts of other carmakers, mainly in China.",
    ],
    started: "2009, as the company it is today",
    office: "Detroit, Michigan, US",
    employees: "About 156,000 (December 2025)",
    ceo: ["Mary T. Barra", "Chair and Chief Executive Officer", ""],
    leaders: [
      ["Mark L. Reuss", "President. He becomes Vice Chair on January 11, 2027"],
      ["Sterling J. Anderson", "Chief Product Officer. He becomes President on January 11, 2027"],
      ["Paul A. Jacobson", "Chief Financial Officer"],
      ["Rory V. Harvey", "President, Global Markets"],
      ["Grant M. Dixton", "Chief Legal and Public Policy Officer"],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1467858/000146785826000013/gm-20251231.htm", "2026-01-27"],
      ["Leadership notice", "https://www.sec.gov/Archives/edgar/data/1467858/000119312526496757/d172624d8k.htm", "2026-12-15"],
    ],
    checked: "2027-01-01",
  },
};

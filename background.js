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
};

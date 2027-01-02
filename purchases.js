// What companies bought lately: other companies, or big parts of them. Read in each company's own yearly report
// and its newest report. Never guessed. A company that is not in this list shows Wikipedia and news links.
// make-pages.js puts each company's part in its own small file, in the folder facts.
//
// bought: [name, what it is, when and for how much]   sources: [name, link, date]   checked: the day we last looked
const officialPurchases = {
  "NASDAQ:NVDA": {
    bought: [
      ["Hugging Face", "a website where people share ready-made AI programs. Agreed in September 2026 to buy it for $11.9 billion. Not finished yet when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm", "2026-12-09"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TSLA": {
    bought: [
      ["An AI hardware company", "not named in the report. Bought between April and June 2026 for $1.95 billion, paid in Tesla shares and awards."],
      ["SpaceX", "a small part, less than 1%. Put in $2 billion in March 2026. It started as an investment in the AI company xAI."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1318605/000162828026066775/tsla-20260930.htm", "2026-10-22"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AMD": {
    bought: [
      ["World Labs", "an AI research company. Bought in November 2026 in a deal valued at about $8.2 billion, paid in shares."],
      ["Taalas", "a designer of AI chips. Bought in November 2026 in a deal valued at about $2.9 billion."],
      ["ZT Systems", "a maker of large computer systems. Bought in March 2025 for $3.2 billion in cash and 8.3 million shares. The factories were sold again in October 2025."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/2488/000000248826000191/amd-20260926.htm", "2026-11-04"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/2488/000000248826000018/amd-20251227.htm", "2026-02-04"],
      ["News report", "https://www.hpcwire.com/aiwire/2026/11/16/amd-completes-acquisition-of-world-labs/", "2026-11-16"],
      ["News report", "https://www.businesstoday.com.my/2026/11/23/amd-completes-taalas-acquisition-to-strengthen-ai-inference-capabilities/", "2026-11-23"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:GOOGL": {
    bought: [
      ["Wiz", "a cloud security company. Bought in March 2026 for $29.5 billion."],
      ["Intersect", "a builder of renewable energy. Bought in March 2026 for $5.9 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm", "2026-10-29"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AMZN": {
    bought: [
      ["Globalstar", "a satellite phone and data company. Agreed in April 2026 to buy it. The deal valued it at about $10.9 billion, with its debt. Not finished yet when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm", "2026-10-30"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:META": {
    bought: [
      ["Scale AI", "a small part of this private company. Put in $13.8 billion in 2025."],
      ["Manus", "sold again in August 2026, because China ordered Meta to undo the purchase."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm", "2026-10-22"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm", "2026-01-29"],
    ],
    checked: "2027-01-02",
  },
  "TSX:SHOP": {
    bought: [
      ["Vantage Discovery", "an AI search company. Bought in March 2025 for $59 million in cash."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000007/shop-20251231.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:INTC": {
    bought: [
      ["Classiq Technologies", "agreed in October 2026 to buy it for about $1.9 billion. Not finished yet when the report came out."],
      ["Mentee Robotics", "a maker of human-like robots. Bought in February 2026 for $637 million, through Mobileye, a company Intel controls."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm", "2026-10-30"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SPCX": {
    bought: [
      ["Cursor", "bought in August 2026, paid in shares. The deal valued it at $60 billion."],
      ["Mesh Optical", "a maker of parts that send data with light. Bought in July 2026 for $249 million in shares."],
      ["xAI", "the AI company that also owns X. Bought in February 2026."],
      ["Radio licences from EchoStar", "agreed in September 2025 to buy them, now for about $19.6 billion. Not finished yet when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm", "2026-10-22"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:WMT": {
    bought: [
      ["Vibe.co", "bought in August 2026 for about $1.0 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/104169/000010416926000174/wmt-20261031.htm", "2026-11-30"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:IBM": {
    bought: [
      ["Confluent", "a company whose software moves live data between programs. Bought in March 2026 for about $11.3 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/51143/000005114326000095/ibm-20260930.htm", "2026-10-22"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:V": {
    bought: [
      ["BioCatch", "a company that spots fraud. Bought in December 2026 for $2.4 billion."],
      ["Prisma and Newpay", "payment companies in Argentina. Bought in February 2026 for $1.5 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm", "2026-11-05"],
      ["News report", "https://financialit.net/node/74164", "2026-12-02"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:UBER": {
    bought: [
      ["Delivery Hero", "a food delivery company. Made an offer in July 2026 that values it at $14.8 billion. Expected to finish in the second half of 2027."],
      ["Blacklane", "a chauffeur service from Berlin. Bought in August 2026 for $554 million."],
      ["Careem Technologies", "raised its part to about 60% in July 2026."],
      ["Getir's food delivery business", "in Türkiye. Bought in July 2026 for $361 million."],
      ["SpotHero", "a parking service. Bought in April 2026 for $617 million."],
      ["Trendyol GO", "a meal and grocery delivery service in Türkiye. Bought 85% of it in June 2025."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1543151/000154315126000041/uber-20260930.htm", "2026-11-04"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm", "2026-02-13"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:RKLB": {
    bought: [
      ["Iridium", "a satellite phone and data company. Bought in December 2026 in a deal worth about $8.0 billion, with its debt."],
      ["Motiv", "a maker of space robots. Bought in May 2026 for $40 million in cash, and up to $20 million later."],
      ["Mynaric", "a German maker of laser links for satellites. Bought in April 2026 for about $155 million, almost all in shares."],
      ["GEOST", "a maker of sensors. Bought in August 2025 for $275 million in cash and shares."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1819994/000181999426000074/rklb-20260930.htm", "2026-11-09"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm", "2026-02-26"],
      ["Notice about Iridium", "https://www.sec.gov/Archives/edgar/data/1819994/000175392626002444/g086077_8k.htm", "2026-12-17"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CVX": {
    bought: [
      ["Hess", "an oil and gas company. Bought in July 2025 for about $48 billion, almost all in shares."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/93410/000009341026000078/cvx-20251231.htm", "2026-02-24"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CRM": {
    bought: [
      ["Braze", "a company whose software sends messages to customers. Agreed in October 2026 to buy it for about $6.0 billion. Not finished yet when the report came out."],
      ["Cresta", "a voice program for customer service. Agreed in November 2026 to buy it for about $2.7 billion. Not finished yet when the report came out."],
      ["Listen Labs", "an AI service for customer research. Bought in November 2026 for about $1.9 billion."],
      ["Fin", "a maker of AI customer service agents, also known as Intercom. Bought in September 2026 for about $3.4 billion."],
      ["Contentful", "a company whose software stores and shows web content. Bought in September 2026 for $1.5 billion."],
      ["Qualified", "an AI marketing company. Bought in April 2026 for $1.2 billion."],
      ["Informatica", "a data management company. Bought in November 2025 for about $9.6 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000260/crm-20261031.htm", "2026-12-03"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/crm-20260131.htm", "2026-03-02"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BA": {
    bought: [
      ["Spirit AeroSystems", "a maker of airplane parts. Bought in December 2025 for about $4.7 billion in shares."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/ba-20251231.htm", "2026-01-30"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LLY": {
    bought: [
      ["Merida Biosciences", "bought in October 2026 for up to $2.9 billion. Part of that is only paid if its medicines reach set goals."],
      ["Kelonia Therapeutics", "a developer of cell therapies. Bought in June 2026 in a deal valued at about $4.9 billion."],
      ["Centessa Pharmaceuticals", "a developer of medicines for sleep disorders. Bought in June 2026 in a deal valued at about $6.6 billion."],
      ["Ventyx Biosciences", "a developer of pills for inflammation. Bought in March 2026 in a deal valued at about $1.2 billion."],
      ["Verve Therapeutics", "bought in July 2025 for $549 million, and possibly more later."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/59478/000005947826000108/lly-20260930.htm", "2026-10-29"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/59478/000005947826000013/lly-20251231.htm", "2026-02-12"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CRWD": {
    bought: [
      ["Dreadnode", "a company that tests AI for weak spots. Bought in November 2026 for about $77 million."],
      ["XM Cyber's technology and customers", "bought in September 2026 for about $568 million, mostly in shares."],
      ["SGNL", "an identity security company. Bought in February 2026 for about $628 million in cash."],
      ["Seraphic", "a web browser security company. Bought in February 2026. The report names about $328 million in cash."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/crwd-20261031.htm", "2026-11-23"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PFE": {
    bought: [
      ["Metsera", "a developer of weight loss medicines. Bought in November 2025 for $8.0 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/78003/000007800326000026/pfe-20251231.htm", "2026-02-26"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:PANW": {
    bought: [
      ["Applied Compute", "an AI company. Agreed in November 2026 to buy it for $4.5 billion in shares. Not finished yet when the report came out."],
      ["Console Systems", "an AI company. Bought in September 2026 for $393 million."],
      ["Embrace Mobile", "a company that watches how well apps work. Bought in August 2026 for $292 million."],
      ["Portkey", "an AI company. Bought in May 2026 for $117 million."],
      ["Koi Security", "a security company. Bought in April 2026 for $231 million."],
      ["CyberArk", "an identity security company. Bought in February 2026 for $21.1 billion in cash and shares."],
      ["Chronosphere", "a company that watches computer systems for problems. Bought in January 2026 for $3.0 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1327567/000132756726000033/panw-20261031.htm", "2026-11-19"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1327567/000132756726000023/panw-20260731.htm", "2026-09-10"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LMT": {
    bought: [
      ["Ultra Maritime", "a defence company for underwater work. Bought in October 2026 for $3.45 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/936468/000162828026066928/lmt-20260927.htm", "2026-10-22"],
      ["News report", "https://defence-industry.eu/lockheed-martin-completes-acquisition-of-ultra-maritime/", "2026-10-26"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NET": {
    bought: [
      ["Deno Land", "a maker of tools for programmers. Bought in October 2026 for about $26.5 million."],
      ["VoidZero", "a maker of tools for programmers. Bought in June 2026 for $164.2 million."],
      ["Replicate", "an AI company. Bought in December 2025 for $57.4 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000061/cloud-20260930.htm", "2026-11-05"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000016/cloud-20251231.htm", "2026-02-26"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:PEP": {
    bought: [
      ["Poppi", "a brand of prebiotic soda. Bought in May 2025 for $1.95 billion in cash, and possibly more later."],
      ["Siete", "a Mexican-American food brand. Bought in January 2025 for $1.2 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/77476/000007747626000007/pep-20251227.htm", "2026-02-03"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:JPM": {
    bought: [
      ["The Apple credit card accounts", "agreed in December 2025 to take them over. Expected to finish about two years later."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/19617/000162828026008131/jpm-20251231.htm", "2026-02-13"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:JNJ": {
    bought: [
      ["Firefly Bio", "a developer of new medicines. Bought in July 2026 for about $1.0 billion."],
      ["Halda Therapeutics", "a developer of new medicines. Bought in 2025."],
      ["Intra-Cellular Therapies", "the maker of the medicine Caplyta. Bought in April 2025 for about $14.5 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/200406/000020040626000197/jnj-20260927.htm", "2026-10-21"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/200406/000020040626000016/jnj-20251228.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:VZ": {
    bought: [
      ["Frontier", "an internet provider. Bought in January 2026 for about $9.4 billion."],
      ["Starry", "a provider of wireless home internet. Bought in January 2026."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/732712/000073271226000052/vz-20260930.htm", "2026-10-29"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:T": {
    bought: [
      ["Radio licences from EchoStar", "bought in July 2026 for about $22.7 billion, for its 5G network."],
      ["Lumen's home fibre internet business", "bought in February 2026 for about $5.8 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/732717/000073271726000372/t-20260930.htm", "2026-10-21"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CRWV": {
    bought: [
      ["Monolith", "AI software for factories and engineers. Bought in November 2025."],
      ["Marimo", "a tool for AI programmers. Bought in October 2025."],
      ["OpenPipe", "a service that trains AI agents. Bought in September 2025."],
      ["Weights & Biases", "a tool for AI programmers. Bought in May 2025 for $1.0 billion, mostly in shares."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm", "2026-11-12"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm", "2026-03-02"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ABBV": {
    bought: [
      ["Apogee Therapeutics", "a developer of medicines for eczema and asthma. Bought in September 2026 for $10.6 billion."],
      ["Gilgamesh Pharmaceuticals", "a developer of new medicines. Bought in October 2025 for $906 million."],
      ["Capstan Therapeutics", "bought in 2025 for $1.9 billion up front."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1551152/000155115226000037/abbv-20260930.htm", "2026-11-03"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1551152/000155115226000008/abbv-20251231.htm", "2026-02-20"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TMUS": {
    bought: [
      ["GoNetspeed and Greenlight Networks", "two fibre internet providers. Agreed in April 2026 to buy them together with Oak Hill. T-Mobile expects to put in about $2.0 billion for half. Expected to finish in the first half of 2027."],
      ["UScellular's wireless business", "bought in August 2025 for about $4.4 billion, with debt taken over."],
      ["Lumos", "a fibre internet provider. Bought half of it in April 2025 for $932 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1283699/000128369926000129/tmus-20260930.htm", "2026-10-28"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1283699/000128369926000010/tmus-20251231.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MRK": {
    bought: [
      ["TARGAN", "a maker of devices for chicken farms. Bought in July 2026 for $647 million."],
      ["Terns Pharmaceuticals", "a developer of cancer medicines. Bought in May 2026 for $6.8 billion."],
      ["Cidara Therapeutics", "a developer of new medicines. Bought in January 2026 for $9.2 billion."],
      ["Verona Pharma", "a maker of lung medicines. Bought in October 2025 for $10.4 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/310158/000031015826000248/mrk-20260930.htm", "2026-11-04"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/310158/000031015826000063/mrk-20251231.htm", "2026-02-24"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ZS": {
    bought: [
      ["Symmetry Systems", "a technology company. Bought in May 2026 for $152.9 million."],
      ["SquareX", "a web browser security company. Bought in February 2026 for $112.8 million."],
      ["SPLX", "an AI company. Bought in October 2025 for $40.6 million."],
      ["Red Canary", "a company that finds and stops attacks. Bought in August 2025 for $651.4 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1713683/000171368326000157/zs-20260731.htm", "2026-09-03"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:OKTA": {
    bought: [
      ["Permiso Security", "an identity security company. Bought in August 2026 for $137 million."],
      ["Axiom Security", "a company that controls who can open important systems. Bought in September 2025 for $54 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1660134/000166013426000087/okta-20261031.htm", "2026-12-02"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1660134/000166013426000020/okta-20260131.htm", "2026-03-05"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MA": {
    bought: [
      ["BVNK", "a company for payments with stablecoins. Bought in August 2026 for $1.4 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000124/ma-20260930.htm", "2026-10-29"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:HD": {
    bought: [
      ["Mingledorff's", "a seller of heating and cooling equipment. Bought in May 2026 for $1.1 billion."],
      ["GMS", "a seller of drywall, ceilings and other building products. Bought in September 2025 for about $5.5 billion, with its debt."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/354950/000162828026075287/hd-20261101.htm", "2026-11-20"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm", "2026-03-18"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:DIS": {
    bought: [
      ["NFL Network and other NFL media", "bought by its sports company ESPN in January 2026. The NFL got 10% of ESPN for it."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/dis-20261003.htm", "2026-11-17"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:QCOM": {
    bought: [
      ["Modular", "an AI software company. Bought in July 2026 for $2.6 billion."],
      ["Alphawave", "a designer of chips that connect computers. Bought in December 2025 for $2.3 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/qcom-20260927.htm", "2026-11-04"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PG": {
    bought: [
      ["Thorne", "a brand of vitamins and supplements. Bought in October 2026 for $3.9 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/80424/000008042426000256/pg-20260930.htm", "2026-10-22"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ADBE": {
    bought: [
      ["Topaz Labs", "an AI company that improves videos and pictures. Bought in September 2026 for about $340 million."],
      ["Semrush", "a company that helps brands be found online. Bought in April 2026 for $1.87 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/796343/000079634326000156/adbe-20260828.htm", "2026-09-22"],
      ["Company news", "https://blog.adobe.com/en/publish/2026/09/23/adobe-completes-acquisition-of-topaz-labs", "2026-09-23"],
    ],
    checked: "2027-01-02",
  },
  "TSX:ENB": {
    bought: [
      ["FS Crude", "the crude oil business of Salt Creek Midstream. Bought in October 2026 for about $892 million CAD."],
      ["Natural gas wells of Laramie Energy", "agreed in August 2026 to buy them for about $689 million CAD, and possibly more later. Not finished yet when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/895728/000119312526450714/enb-20260930.htm", "2026-11-06"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:COF": {
    bought: [
      ["Brex", "a company with credit cards for businesses. Bought in April 2026 for about $4.5 billion."],
      ["Discover", "a credit card company and bank. Bought in May 2025 for $51.8 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm", "2026-11-03"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm", "2026-02-19"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GS": {
    bought: [
      ["NEOS Investments", "a fund company. Bought in December 2026 for up to about $2.25 billion."],
      ["LCN Capital Partners", "a real estate investor. Agreed in August 2026 to buy it for up to about $410 million. Not finished yet when the report came out."],
      ["Innovator Capital Management", "an ETF company. Bought between April and June 2026 for about $1.9 billion."],
      ["Industry Ventures", "an investor in young companies. Bought between January and March 2026 for about $815 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/886982/000088698226000532/gs-20260930.htm", "2026-11-02"],
      ["Company news", "https://neosfunds.com/goldman-sachs-completes-acquisition-of-neos-investments/", "2026-12-02"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SCHW": {
    bought: [
      ["Forge Global", "a marketplace for shares of private companies. Bought in March 2026 for $636 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/316709/000031670926000038/schw-20260930.htm", "2026-11-06"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SO": {
    bought: [
      ["Lindsay Hill Generating Station", "a power plant in Alabama. Bought in September 2025 for $635 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/92122/000009212226000006/so-20251231.htm", "2026-02-19"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NEE": {
    bought: [
      ["Dominion Energy", "a power company. Agreed in May 2026 to join with it, paid almost all in shares. Not finished yet when the report came out."],
      ["Caliber Resource Partners", "an investor in oil and gas wells. Bought in June 2026 through a company it owns 95% of."],
      ["Symmetry Energy Solutions", "a seller of natural gas to businesses. Bought in January 2026 for about $1.1 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/753308/000075330826000081/nee-20260930.htm", "2026-10-21"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:FCX": {
    bought: [
      ["Cerro Verde", "a copper mine company in Peru. Raised its part from 55.08% to 55.66% in May 2026 for $107 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/831259/000083125926000051/fcx-20260930.htm", "2026-11-06"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:UNP": {
    bought: [
      ["Norfolk Southern", "a railway in the eastern US. Agreed in July 2025 to buy it. The US railway regulator still had to approve it when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/100885/000010088526000321/unp-20260930.htm", "2026-10-22"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CAT": {
    bought: [
      ["Fabick", "a tractor company. Bought in October 2026 for about $1.4 billion."],
      ["RPMGlobal", "an Australian maker of mining software. Bought in February 2026 for about $733 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm", "2026-11-04"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TXN": {
    bought: [
      ["Silicon Labs", "a chip maker. Agreed in February 2026 to buy it for about $7.5 billion. Not finished yet when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/97476/000009747626000169/txn-20260930.htm", "2026-10-23"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:GILD": {
    bought: [
      ["PepStar IP Holdings", "with a pill it is developing. Agreed in October 2026 to buy it for $1.275 billion. Not finished yet when the report came out."],
      ["Ouro Medicines", "a developer of new medicines. Bought in June 2026 for about $1.9 billion."],
      ["Tubulis", "a German developer of cancer medicines. Bought in May 2026 for about $3.2 billion, and possibly more later."],
      ["Arcellx", "a developer of cancer treatments. Bought in April 2026 for about $6.4 billion."],
      ["Interius BioTherapeutics", "a developer of cell therapies. Bought in October 2025 for about $350 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/882095/000088209526000039/gild-20260930.htm", "2026-10-30"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/882095/000088209526000006/gild-20251231.htm", "2026-02-24"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:TMO": {
    bought: [
      ["Clario", "a company that handles data of medicine trials. Bought in March 2026."],
      ["The filtration business of Solventum", "bought in September 2025 for about $3.9 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/97745/000009774526000179/tmo-20260926.htm", "2026-10-30"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SOFI": {
    bought: [
      ["Peach Finance and Composer Securities", "a loan software company and an AI investing app. Bought between April and June 2026 for about $70 million together."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1818874/000181887426000070/sofi-20260930.htm", "2026-11-05"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GE": {
    bought: [
      ["Consolidated Precision Products", "a maker of metal parts for planes and defence. Agreed between July and September 2026 to buy it for $11.75 billion. Not finished yet when the report came out."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/40545/000004054526000064/ge-20260930.htm", "2026-10-20"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BMY": {
    bought: [
      ["Orbital Therapeutics", "a developer of RNA medicines. Bought in December 2025 for $1.7 billion."],
      ["2seventy bio", "the US partner for the cancer treatment Abecma. Bought in May 2025 for $287 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/14272/000001427226000024/bmy-20260930.htm", "2026-10-29"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/14272/000001427226000004/bmy-20251231.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:DE": {
    bought: [
      ["Orchard AI", "a farm technology company that studies crops with AI. Bought in November 2026 for $251 million."],
      ["Tenna", "a company that tracks construction machines. Bought in February 2026 for $439 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/315189/000110465926138268/de-20261101x10k.htm", "2026-12-17"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CMCSA": {
    bought: [
      ["ITV's Media & Entertainment business", "a British TV company. Agreed in July 2026 to buy it for up to £1.6 billion. Not finished yet when the report came out."],
      ["Nitel", "a network company for businesses. Bought in April 2025 for $1.3 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1166691/000162828026066863/cmcsa-20260930.htm", "2026-10-22"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1166691/000162828026004994/cmcsa-20251231.htm", "2026-02-03"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:INTU": {
    bought: [
      ["Sequence", "bought in October 2026. The report names no price."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/896878/000089687826000045/intu-20261031.htm", "2026-11-19"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NOW": {
    bought: [
      ["Armis", "a security company. Bought in April 2026 for about $7.6 billion."],
      ["Veza", "an identity security company. Bought in March 2026 for about $1.2 billion."],
      ["Moveworks", "an AI company. Bought in December 2025 for $2.4 billion."],
      ["Logik.io", "a tool for sales quotes. Bought in May 2025 for $506 million, mostly in shares."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1373715/000137371526000096/now-20260930.htm", "2026-10-28"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1373715/000137371526000007/now-20251231.htm", "2026-01-29"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GEV": {
    bought: [
      ["Prolec GE", "a maker of power transformers. Bought the other half in February 2026 for about $5.3 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1996810/000199681026000163/gev-20260930.htm", "2026-10-28"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ACN": {
    bought: [
      ["Several smaller companies", "not named in the report. Bought between September and November 2026 for about $4.5 billion together."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1467373/000146737326000057/acn-20261130.htm", "2026-12-17"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SNOW": {
    bought: [
      ["Natoma", "a company that connects AI agents to other programs. Bought in June 2026 for $128.3 million."],
      ["Observe", "a company that watches computer systems for problems. Bought in February 2026."],
      ["Crunchy Data", "a database company. Bought in June 2025 for $164.5 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1640147/000164014726000051/snow-20261031.htm", "2026-12-04"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm", "2026-03-20"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ANET": {
    bought: [
      ["VeloCloud", "a network business of Broadcom. Bought in June 2025 for $300 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1596532/000159653226000013/anet-20251231.htm", "2026-02-17"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:HOOD": {
    bought: [
      ["WonderFi", "a Canadian crypto company. Bought in June 2026 for about $178 million."],
      ["Bitstamp", "a crypto exchange. Bought in 2025 for about $224 million."],
      ["TradePMR", "bought in February 2025 for about $175 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1783879/000178387926000167/hood-20260930.htm", "2026-10-28"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1783879/000178387926000023/hood-20251231.htm", "2026-02-18"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:COIN": {
    bought: [
      ["Echo", "a service where crypto projects raise money. Bought in October 2025 for $176 million."],
      ["Deribit", "a crypto exchange for options and futures. Bought in August 2025 for $4.3 billion, mostly in shares."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm", "2026-02-12"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:DASH": {
    bought: [
      ["Instacart", "a grocery delivery company. Agreed in October 2026 to buy it for about $17 billion. Not finished yet when the report came out."],
      ["Grubhub Campus Dining", "agreed to buy it for about $300 million. Not finished yet when the report came out."],
      ["Deliveroo", "a British food delivery company. Bought in October 2025 for about $3.7 billion."],
      ["SevenRooms", "bought in 2025 for about $1.2 billion."],
      ["Symbiosys", "an advertising company for stores. Bought in May 2025 for $121 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1792789/000179278926000070/dash-20260930.htm", "2026-10-30"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1792789/000179278926000013/dash-20251231.htm", "2026-02-18"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:VRTX": {
    bought: [
      ["Crinetics", "a maker of medicines for hormone diseases. Bought in September 2026 for $10.0 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/875320/000087532026000291/vrtx-20260930.htm", "2026-11-03"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MRVL": {
    bought: [
      ["Eximietas", "a chip design company. Bought in October 2026 for $111.1 million."],
      ["XConn", "a maker of chips that link parts of a computer. Bought in February 2026 for $469 million."],
      ["Celestial AI", "a developer of chips that send data with light. Bought in February 2026 for $3.5 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1835632/000183563226000034/mrvl-20261031.htm", "2026-12-01"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ABT": {
    bought: [
      ["Exact Sciences", "a maker of cancer tests. Bought in March 2026 for about $20.6 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1800/000162828026070154/abt-20260930.htm", "2026-11-04"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LOW": {
    bought: [
      ["Foundation Building Materials", "a seller of building products. Bought in October 2025 for $8.8 billion."],
      ["Artisan Design Group", "a company that installs floors, cabinets and countertops. Bought in June 2025 for $1.3 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/60667/000006066726000130/low-20261030.htm", "2026-11-25"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BLK": {
    bought: [
      ["ElmTree Funds", "a real estate investor. Bought in September 2025, paid mostly in shares."],
      ["HPS Investment Partners", "a lender and investor. Bought in July 2025 for about $12.2 billion, mostly in units that can become shares."],
      ["Preqin", "a provider of data on private investments. Bought in March 2025 for about $3.2 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/2012383/000119312526071966/blk-20251231.htm", "2026-02-25"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SPG": {
    bought: [
      ["Taubman Realty Group", "a mall owner. Bought the last 12% in October 2025 for about $0.9 billion."],
      ["Phillips Place", "a shopping centre in Charlotte, North Carolina. Bought in November 2025."],
      ["Briarwood Mall", "bought the rest in April 2025."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1063761/000110465926019419/spg-20251231x10k.htm", "2026-02-25"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:WELL": {
    bought: [
      ["Amica Senior Lifestyles", "34 homes for seniors in Canada. Bought in April 2026 for about $2.95 billion."],
      ["Barchester and HC-One", "homes for seniors in the United Kingdom. Bought in October 2025."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/766704/000076670426000046/well-20260930.htm", "2026-10-27"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/766704/000076670426000010/well-20251231.htm", "2026-02-12"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:EQIX": {
    bought: [
      ["Three data centres in the Philippines", "bought in June 2025 for $183 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1101239/000110123926000032/eqix-20251231.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CEG": {
    bought: [
      ["Rhode Island State Energy Center", "a power plant. Agreed in September 2026 to buy it for $715 million. Not finished yet when the report came out."],
      ["Calpine", "a power company. Bought in January 2026 for about $22 billion in cash and shares."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000119/ceg-20260930.htm", "2026-11-09"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1868275/000186827526000032/ceg-20251231.htm", "2026-02-24"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ADI": {
    bought: [
      ["Alif Semiconductor", "a chip maker. Bought in November 2026 for about $1.35 billion, and possibly more later."],
      ["Empower Semiconductor", "a maker of power chips. Bought in July 2026 for about $1.5 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/6281/000000628126000089/adi-20261031.htm", "2026-11-24"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:STX": {
    bought: [
      ["Intevac", "a maker of machines for hard drive production. Bought in March 2025 for $119 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm", "2026-08-04"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:APH": {
    bought: [
      ["CommScope's connectivity and cable business", "bought in January 2026 for about $10.5 billion."],
      ["Andrew", "the outdoor wireless and antenna business of CommScope. Bought in January 2025."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/820313/000110465926013549/aph-20251231x10k.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MCHP": {
    bought: [
      ["Vorago Technologies", "a maker of chips that can take radiation. Bought in October 2026 for about $93.1 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/827054/000082705426000062/mchp-20260930.htm", "2026-11-05"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:HPE": {
    bought: [
      ["Juniper Networks", "a maker of network equipment. Bought in July 2025."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1645590/000164559026000100/hpe-20261031.htm", "2026-12-14"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MPC": {
    bought: [
      ["Northwind Midstream", "a natural gas company in New Mexico. Bought in August 2025 for $2.4 billion, through MPLX, a pipeline company it controls."],
      ["BANGL", "a pipeline company. MPLX bought the last 55% in July 2025 for $703 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1510295/000151029526000009/mpc-20251231.htm", "2026-02-26"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ETN": {
    bought: [
      ["COL Group", "an Italian maker of electrical equipment. Agreed in September 2026 to buy it for about $921 million. Expected to finish between January and March 2027."],
      ["Boyd Thermal", "bought in March 2026 for $9.55 billion."],
      ["Ultra PCS", "bought in January 2026 for $1.53 billion."],
      ["Resilient Power Systems", "a maker of energy equipment. Bought in August 2025 for $86 million."],
      ["Fibrebond", "a builder of housings for power equipment. Bought in April 2025 for $1.43 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1551182/000155118226000040/etn-20260930.htm", "2026-11-03"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1551182/000155118226000007/etn-20251231.htm", "2026-02-26"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PWR": {
    bought: [
      ["Dynamic Systems", "a company that installs pipes and heating and cooling systems. Bought in July 2025."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1050915/000105091526000006/pwr-20251231.htm", "2026-02-19"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PSX": {
    bought: [
      ["Lindsey Oil Refinery", "the buildings and equipment. Bought in April 2026 for $115 million."],
      ["WRB Refining", "bought the other half from Cenovus in October 2025 for $1.3 billion."],
      ["Coastal Bend", "pipelines for natural gas liquids. Bought in April 2025 for $2.2 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1534701/000153470126000037/psx-20260930.htm", "2026-10-28"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1534701/000153470126000006/psx-20251231.htm", "2026-02-20"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MDT": {
    bought: [
      ["SPR Therapeutics", "a medical device company. Bought in July 2026 for $654 million."],
      ["Scientia Vascular", "a medical device company. Bought in June 2026 for $681 million."],
      ["CathWorks", "a company whose system helps find heart disease. Bought the rest in April 2026."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1613103/000162828026076741/mdt-20261030.htm", "2026-12-02"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SYK": {
    bought: [
      ["Amplitude Vascular Systems", "a developer of a treatment for blocked leg arteries. Bought in May 2026 for $434 million, and up to $400 million later."],
      ["Inari Medical", "a medical device company. Bought in February 2025 for about $4.8 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/310764/000031076426000061/syk-20260930.htm", "2026-10-30"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/310764/000031076426000010/syk-20251231.htm", "2026-02-11"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:KMB": {
    bought: [
      ["Kenvue", "a large maker of health products. Bought in November 2026 for about $6.7 billion in cash and about 281 million shares."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/55785/000162828026070754/kmb-20260930.htm", "2026-11-05"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:VRT": {
    bought: [
      ["UtilityInnovation Group", "a maker of power control systems. Bought in October 2026 for $1.45 billion, and up to $1.15 billion later."],
      ["PurgeRite", "bought in December 2025 for about $1.14 billion."],
      ["Great Lakes", "a maker of racks and cabinets for data centres. Bought in August 2025 for about $200 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1674101/000162828026067893/vrt-20260930.htm", "2026-10-28"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm", "2026-02-13"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:NXPI": {
    bought: [
      ["Kinara", "bought in October 2025 for $284 million."],
      ["Aviva Links", "bought in October 2025 for $222 million, and a part it already held."],
      ["TTTech Auto", "bought in June 2025 for $766 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1413447/000141344726000059/nxpi-20260927.htm", "2026-10-27"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1413447/000141344726000008/nxpi-20251231.htm", "2026-02-19"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SNPS": {
    bought: [
      ["Ansys", "a maker of engineering software. Bought in July 2025 for $34.9 billion in cash and shares."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/883241/000088324126000027/snps-20261031.htm", "2026-12-17"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LSCC": {
    bought: [
      ["AMI", "a maker of the basic software inside computers. Bought in July 2026 for about $1.6 billion in cash and shares."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/855658/000119312526445613/d34154d10q.htm", "2026-11-03"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:IONQ": {
    bought: [
      ["Elisity", "a security company. Bought in November 2026 for about $1.3 billion in shares."],
      ["SkyWater Technology", "bought in July 2026 for about $1.94 billion."],
      ["Nexus Photonics", "bought in June 2026 for about $76 million."],
      ["Seed Innovations", "bought in January 2026 for about $30 million."],
      ["Skyloom Global", "bought in January 2026 for about $192 million."],
      ["Oxford Ionics", "a British quantum computer company. Bought in September 2025 for $1.6 billion."],
      ["Capella", "bought in July 2025 for about $425 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1824920/000119312526449829/ionq-20260930.htm", "2026-11-05"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1824920/000119312526071562/ionq-20251231.htm", "2026-02-25"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MOD": {
    bought: [
      ["LBW Holding", "bought in May 2025 for $110.5 million."],
      ["AbsolutAire", "bought in April 2025 for $11.3 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/67347/000110465926122523/mod-20260930x10q.htm", "2026-11-04"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/67347/000110465926066795/mod-20260331x10k.htm", "2026-05-27"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CIEN": {
    bought: [
      ["PhotonPath", "a developer of chips that use light. Bought in September 2026 for about $87 million."],
      ["Nubis Communications", "a maker of fast connections for AI computers. Bought in October 2025."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/936395/000162828026078523/cien-20261031.htm", "2026-12-11"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LITE": {
    bought: [
      ["A factory in Greensboro, North Carolina", "bought in March 2026 for $38 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1633978/000162828026069615/lite-20260926.htm", "2026-11-03"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MCK": {
    bought: [
      ["Core Ventures", "a company that runs the offices of cancer doctors. Bought the larger part in June 2025 for $2.5 billion."],
      ["PRISM Vision", "a company that runs the offices of eye doctors. Bought 80% in April 2025 for $875 million."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/927653/000092765326000069/mck-20260331.htm", "2026-05-08"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MU": {
    bought: [
      ["A chip factory in Tongluo, Taiwan", "bought in March 2026 from Powerchip."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/723125/000072312526000044/mu-20261203.htm", "2026-12-18"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:IREN": {
    bought: [
      ["Mirantis", "a cloud software company. Bought in August 2026 for about $538 million."],
      ["Nostrum Group", "a Spanish builder of data centres. Bought in June 2026."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1878848/000187884826000066/iren-20260930.htm", "2026-11-05"],
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1878848/000187884826000052/iren-20260630.htm", "2026-08-27"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:NBIS": {
    bought: [
      ["Tavily", "a search company for AI agents. Bought in February 2026."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1513845/000110465926052948/nbis-20251231x20f.htm", "2026-04-30"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:G": {
    bought: [
      ["XponentL Data", "bought in June 2025 for about $160 million."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1398659/000139865926000019/g-20260930.htm", "2026-11-06"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:H": {
    bought: [
      ["Playa Hotels", "an owner of beach resorts in Mexico, the Dominican Republic and Jamaica. Bought in June 2025 for about $1.27 billion, and also paid back a loan of about $1.08 billion."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1468174/000146817426000007/h-20251231.htm", "2026-02-13"],
    ],
    checked: "2027-01-02",
  },
  "TSX:T": {
    bought: [
      ["TELUS Digital", "its customer service and technology company. Bought the part it did not own yet in October 2025 for about $539 million USD."],
    ],
    sources: [
      ["News release", "https://www.sec.gov/Archives/edgar/data/868675/000094787125000940/ss5528748_ex9901.htm", "2025-10-31"],
    ],
    checked: "2027-01-02",
  },
  "TSX:BMO": {
    bought: [
      ["Euroz Hartleys' capital markets business", "an Australian adviser for mining companies. Bought in November 2026 for $142 million CAD."],
      ["Burgundy Asset Management", "a Canadian investment manager. Bought in November 2025 for $654 million CAD, mostly in shares."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/927971/000119312526485117/d12340dex993.htm", "2026-12-02"],
    ],
    checked: "2027-01-02",
  },
  "TSX:BCE": {
    bought: [
      ["SDK Tek Services", "a data company from Calgary. Bought in December 2025 through its company Ateko."],
      ["Ziply Fiber", "an internet provider in the northwestern US. Bought in August 2025 for $5.01 billion CAD, and took over about $2.6 billion CAD of debt."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/718940/000119312526095004/d86374dex991.htm", "2026-03-06"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CNQ": {
    bought: [
      ["Palliser Block", "oil and gas land in southern Alberta. Bought in 2025."],
      ["AOSP oil sands mines", "got the last 10% in 2025, in trade for 10% of the Scotford Upgrader and the Quest project."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1017413/000101741326000018/cnq-20251231.htm", "2026-03-26"],
    ],
    checked: "2027-01-02",
  },
  "TSX:RY": {
    bought: [
      ["Yarra Capital Management", "an Australian investment manager. Agreed in November 2026 to buy it. Expected to finish between January and March 2027."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1000275/000119312526485878/d103274dex2.htm", "2026-12-03"],
    ],
    checked: "2027-01-02",
  },
  "TSX:RCI.B": {
    bought: [
      ["Maple Leaf Sports & Entertainment", "the owner of the Toronto Maple Leafs and Raptors. Bought Bell's 37.5% in July 2025 for $4.7 billion CAD. Rogers now owns 75%."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/733099/000073309926000009/rci-20251231_d2.htm", "2026-03-06"],
    ],
    checked: "2027-01-02",
  },
  "TSX:MFC": {
    bought: [
      ["Schroders Indonesia", "an investment manager. Bought in March 2026."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1086888/000108688826000105/q32026reporttoshareholderl.htm", "2026-11-04"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CNR": {
    bought: [
      ["Iowa Northern Railway", "a railway in Iowa. Took control of it in March 2025."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/16868/000001686826000041/a2026q3fsnotes.htm", "2026-10-30"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CVE": {
    bought: [
      ["Athabasca Oil", "an oil company in Alberta. Bought in December 2026 for $4.3 billion CAD in cash and 31.7 million shares."],
      ["MEG Energy", "an oil sands company. Bought in November 2025 for $7.1 billion CAD in cash and shares."],
    ],
    sources: [
      ["News release", "https://www.sec.gov/Archives/edgar/data/1475260/000147526026000047/cve-athclosingnrel.htm", "2026-12-03"],
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1475260/000147526026000041/cve-20260930.htm", "2026-11-04"],
    ],
    checked: "2027-01-02",
  },
  "TSX:SLF": {
    bought: [
      ["Bell Partners", "a US manager of rental homes. Bought in July 2026 for $522 million CAD, mostly in shares."],
      ["BentallGreenOak", "a real estate investor. Bought the last 44% between January and March 2026 for $1.59 billion CAD."],
      ["Crescent Capital", "a lender to companies. Bought the last 49% between January and March 2026 for $829 million CAD."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1097362/000109736226000034/q32026shareholdersreport.htm", "2026-11-05"],
    ],
    checked: "2027-01-02",
  },
  "TSX:FNV": {
    bought: [
      ["Six royalties of Victoria Gold", "rights to a share of what mines in Canada and the US earn. Bought in April 2026 for $40 million USD."],
      ["Minerals 260", "a part of this Australian gold company. Bought shares in February 2026 for $35.3 million USD."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1456346/000110465926125540/fnv-ex99d3.htm", "2026-11-12"],
    ],
    checked: "2027-01-02",
  },
  "TSX:AEM": {
    bought: [
      ["O3 Mining", "the owner of the Marban gold project in Quebec. Bought about 94% in January 2025 for $184.4 million CAD."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/2809/000110465926032153/aem-20251231xex99d1.htm", "2026-03-19"],
    ],
    checked: "2027-01-02",
  },
  "TSX:BN": {
    bought: [
      ["Hotwire Communications", "a US provider of fibre internet. Bought with partners in September 2025 for $3.8 billion USD."],
      ["Colonial", "the largest US pipeline system for fuels such as gasoline. Bought with partners in July 2025 for $6.2 billion USD."],
      ["Chemelex", "a US maker of electric heating systems for pipes. Bought with partners in January 2025 for $1.7 billion USD."],
    ],
    sources: [
      ["Yearly report", "https://www.sec.gov/Archives/edgar/data/1001085/000100108526000006/bn-20251231_d2.htm", "2026-03-18"],
    ],
    checked: "2027-01-02",
  },
  "TSX:NA": {
    bought: [
      ["Embark", "a provider of education savings plans. Agreed in November 2026 to buy it for about $226 million CAD. Not finished yet when the report came out."],
      ["G5", "the owner of GFI Investment Counsel, an investment manager from Toronto. Bought 80% in August 2026 for about $119 million CAD."],
      ["Laurentian Bank's personal and small business customers", "bought in November 2026."],
      ["Canadian Western Bank", "bought in February 2025. It is the largest purchase in the bank's history."],
    ],
    sources: [
      ["Yearly report", "https://www.nbc.ca/content/dam/bnc/a-propos-de-nous/relations-investisseurs/assemblee-annuelle/2026/annual-report-2026.pdf", "2026-12-04"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CAR.UN": {
    bought: [
      ["ERES", "an owner of rental homes in Europe. Bought the part it did not own yet in May 2026 for $98.7 million CAD."],
    ],
    sources: [
      ["Quarterly report", "https://s206.q4cdn.com/217547279/files/content_files/Q3-2026-Full-Report-SEDAR_.pdf", "2026-11-04"],
    ],
    checked: "2027-01-02",
  },
  "TSX:DOL": {
    bought: [
      ["The Reject Shop", "a chain of more than 390 discount stores in Australia. Bought in July 2025."],
    ],
    sources: [
      ["News release", "https://www.newswire.ca/news-releases/dollarama-completes-acquisition-of-australian-discount-retailer-the-reject-shop-858362555.html", "2025-07-21"],
    ],
    checked: "2027-01-02",
  },
  "TSX:ATD": {
    bought: [
      ["52 gas station sites of Irving Oil", "in Quebec and Ontario. Bought in December 2026."],
      ["GetGo", "270 convenience stores and gas stations in the US. Bought in June 2025."],
    ],
    sources: [
      ["News report", "https://www.bnnbloomberg.ca/business/company-news/2026/12/16/couche-tard-closes-deal-to-buy-fuel-retail-sites-from-irving-oil-in-quebec-ontario/", "2026-12-16"],
      ["News release", "https://www.newswire.ca/news-releases/alimentation-couche-tard-announces-its-results-for-its-first-quarter-of-fiscal-year-2026-851340241.html", "2025-09-02"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BRK.B": {
    bought: [
      ["Taylor Morrison", "a US home builder. Bought in July 2026 for about $6.8 billion."],
      ["OxyChem", "the chemicals business of Occidental Petroleum. Bought in January 2026 for about $9.4 billion."],
    ],
    sources: [
      ["Quarterly report", "https://www.sec.gov/Archives/edgar/data/1067983/000119312526452412/brka-20260930.htm", "2026-11-09"],
    ],
    checked: "2027-01-02",
  },
};

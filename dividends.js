// Past dividend payments, for the Dividends button on the details pages.
// Every date and amount was read in an official announcement of the company or fund itself,
// never guessed. What is not in this list shows as "not confirmed", never as NO.
//
// pays:     true or false
// money:    the currency of the amounts, for one share or one unit of a fund
// source:   whose announcements these are, and a page where anyone can check them
// checked:  the day we last looked
// payments: the day the money was paid and the amount, newest first
const dividendHistory = {
  "TSX:TEC": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["TD Asset Management", "https://td.mediaroom.com/2026-09-17-TD-Asset-Management-Inc-Announces-TD-ETF-Distributions"],
    note: "This fund announces an amount 4 times a year, and it can be zero. In April, July and October 2026 it paid nothing.",
    payments: [
      ["2027-01-07", 0.04488],
      ["2026-01-07", 0.04084],
      ["2025-10-06", 0.01],
      ["2025-07-08", 0.01],
      ["2025-04-04", 0.01],
      ["2025-01-07", 0.02412],
    ],
  },
  "TSX:RY": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Royal Bank of Canada", "https://www.rbc.com/investor-relations/share-information.html"],
    payments: [
      ["2027-02-24", 1.89],
      ["2026-11-24", 1.76],
      ["2026-08-24", 1.76],
      ["2026-05-22", 1.64],
      ["2026-02-24", 1.64],
    ],
  },
  "NASDAQ:MSFT": {
    pays: true, money: "USD", checked: "2026-12-26",
    source: ["Microsoft", "https://www.microsoft.com/en-us/investor/faq"],
    payments: [
      ["2027-03-11", 0.98],
      ["2026-12-10", 0.98],
      ["2026-09-10", 0.91],
      ["2026-06-11", 0.91],
      ["2026-03-12", 0.91],
    ],
  },
  "TSX:TD": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["TD Bank Group", "https://www.td.com/ca/en/about-td/for-investors/investor-relations/share-information/share-price-dividend-history/dividend-history"],
    payments: [
      ["2027-01-31", 1.16],
      ["2026-10-31", 1.12],
      ["2026-07-31", 1.12],
      ["2026-04-30", 1.08],
      ["2026-01-31", 1.08],
      ["2025-10-31", 1.05],
      ["2025-07-31", 1.05],
      ["2025-04-30", 1.05],
      ["2025-01-31", 1.05],
    ],
  },
  "TSX:BNS": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Scotiabank", "https://www.scotiabank.com/ca/en/about/investors-shareholders/equity-investors/common-share-data.html"],
    payments: [
      ["2027-01-27", 1.14],
      ["2026-10-28", 1.14],
      ["2026-07-29", 1.14],
      ["2026-04-28", 1.1],
      ["2026-01-28", 1.1],
    ],
  },
  "TSX:CM": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["CIBC", "https://www.cibc.com/en/about-cibc/investor-relations/share-information/common-share-information/common-dividends.html"],
    payments: [
      ["2027-01-28", 1.27],
      ["2026-10-28", 1.07],
      ["2026-07-28", 1.07],
      ["2026-04-28", 1.07],
      ["2026-01-28", 1.07],
      ["2025-10-28", 0.97],
      ["2025-07-28", 0.97],
      ["2025-04-28", 0.97],
    ],
  },
  "TSX:NA": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["National Bank of Canada", "https://www.nbc.ca/about-us/investors/capital-debt/shares.html"],
    payments: [
      ["2027-02-01", 1.43],
      ["2026-11-01", 1.32],
      ["2026-08-01", 1.32],
      ["2026-05-01", 1.24],
      ["2026-02-01", 1.24],
      ["2025-11-01", 1.18],
      ["2025-08-01", 1.18],
      ["2025-05-01", 1.14],
      ["2025-02-01", 1.14],
    ],
  },
  "TSX:BMO": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["BMO Financial Group", "https://www.bmo.com/home/about/banking/investor-relations/shareholder-information/dividend-information"],
    payments: [
      ["2027-02-26", 1.77],
      ["2026-11-26", 1.71],
      ["2026-08-26", 1.71],
      ["2026-05-26", 1.67],
    ],
  },
  "TSX:MFC": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Manulife", "https://www.manulife.com/en/investors/dividends.html"],
    payments: [
      ["2026-12-21", 0.485],
      ["2026-09-21", 0.485],
      ["2026-06-19", 0.485],
      ["2026-03-19", 0.485],
      ["2025-12-19", 0.44],
      ["2025-09-19", 0.44],
      ["2025-06-19", 0.44],
    ],
  },
  "TSX:BCE": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["BCE", "https://bce.ca/investors/shares-and-dividends"],
    payments: [
      ["2027-01-15", 0.4375],
      ["2026-10-15", 0.4375],
      ["2026-07-15", 0.4375],
      ["2026-04-15", 0.4375],
      ["2026-01-15", 0.4375],
    ],
  },
  "TSX:T": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["TELUS", "https://www.telus.com/en/about/investor-relations/dividend-information"],
    payments: [
      ["2027-01-04", 0.1875],
      ["2026-10-01", 0.1875],
      ["2026-07-02", 0.4184],
      ["2026-04-01", 0.4184],
      ["2026-01-02", 0.4184],
      ["2025-10-01", 0.4163],
      ["2025-07-02", 0.4163],
      ["2025-04-01", 0.4023],
    ],
  },
  "TSX:RCI.B": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Rogers Communications", "https://about.rogers.com/investor-relations/shareholder-information/"],
    payments: [
      ["2027-01-05", 0.5],
      ["2026-10-02", 0.5],
      ["2026-07-06", 0.5],
      ["2026-04-02", 0.5],
      ["2026-01-02", 0.5],
      ["2025-10-03", 0.5],
      ["2025-07-03", 0.5],
      ["2025-04-02", 0.5],
    ],
  },
  "TSX:FTS": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Fortis", "https://fortisinc.com/investors/share-information"],
    payments: [
      ["2026-12-01", 0.665],
      ["2026-09-01", 0.64],
      ["2026-06-01", 0.64],
      ["2026-03-01", 0.64],
      ["2025-12-01", 0.64],
      ["2025-09-01", 0.615],
      ["2025-06-01", 0.615],
      ["2025-03-01", 0.615],
    ],
  },
  "TSX:H": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Hydro One", "https://www.hydroone.com/investor-relations/dividend-information"],
    payments: [
      ["2026-12-31", 0.3531],
      ["2026-09-29", 0.3531],
      ["2026-06-30", 0.3531],
      ["2026-03-31", 0.3331],
      ["2025-12-31", 0.3331],
      ["2025-09-29", 0.3331],
      ["2025-06-30", 0.3331],
      ["2025-03-31", 0.3142],
    ],
  },
  "TSX:SU": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Suncor Energy", "https://www.suncor.com/en-ca/investors/dividends"],
    payments: [
      ["2026-12-24", 0.66],
      ["2026-09-25", 0.6],
      ["2026-06-25", 0.6],
      ["2026-03-25", 0.6],
      ["2025-12-24", 0.6],
      ["2025-09-25", 0.57],
      ["2025-06-25", 0.57],
      ["2025-03-25", 0.57],
    ],
  },
  "NYSE:JNJ": {
    pays: true, money: "USD", checked: "2026-12-26",
    source: ["Johnson & Johnson", "https://www.jnj.com/media-center/press-releases/johnson-johnson-announces-quarterly-dividend-for-fourth-quarter-2026"],
    payments: [
      ["2026-12-08", 1.34],
      ["2026-09-08", 1.34],
      ["2026-06-09", 1.34],
      ["2026-03-10", 1.3],
    ],
  },
  "NYSE:PFE": {
    pays: true, money: "USD", checked: "2026-12-26",
    source: ["Pfizer", "https://www.pfizer.com/news/press-release/press-release-detail/pfizer-declares-first-quarter-2027-dividend"],
    payments: [
      ["2027-03-05", 0.43],
      ["2026-12-07", 0.43],
      ["2026-09-01", 0.43],
      ["2026-06-12", 0.43],
      ["2026-03-06", 0.43],
    ],
  },
  "NYSE:VZ": {
    pays: true, money: "USD", checked: "2026-12-26",
    source: ["Verizon", "https://www.verizon.com/about/news/verizon-declares-quarterly-dividend-december-3-2026"],
    payments: [
      ["2027-02-01", 0.7075],
      ["2026-11-02", 0.7075],
      ["2026-08-03", 0.7075],
    ],
  },
  "NASDAQ:WMT": {
    pays: true, money: "USD", checked: "2026-12-26",
    source: ["Walmart", "https://corporate.walmart.com/news/2026/02/19/walmart-raises-annual-dividend-to-0-99-per-share-marking-53rd-consecutive-year-of-dividend-increases"],
    payments: [
      ["2027-01-04", 0.2475],
      ["2026-09-08", 0.2475],
      ["2026-05-26", 0.2475],
      ["2026-04-06", 0.2475],
    ],
  },
  "TSX:CNQ": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["Canadian Natural Resources", "https://www.cnrl.com/investors/dividends/"],
    payments: [
      ["2027-01-05", 0.625],
      ["2026-10-02", 0.625],
      ["2026-07-07", 0.625],
      ["2026-04-07", 0.625],
      ["2026-01-06", 0.5875],
      ["2025-10-03", 0.5875],
      ["2025-07-03", 0.5875],
      ["2025-04-04", 0.5875],
      ["2025-01-03", 0.5625],
    ],
  },
  "TSX:CNR": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["CN", "https://www.cn.ca/en/news/2026/04/cn-declares-second-quarter-2026-dividend/"],
    payments: [
      ["2026-12-30", 0.915],
      ["2026-09-29", 0.915],
      ["2026-06-30", 0.915],
    ],
  },
  "TSX:XEQT": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-09-29", 0.102],
      ["2026-06-30", 0.322],
      ["2026-03-31", 0.091],
      ["2026-01-05", 0.20536],
    ],
  },
  "TSX:XIC": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-09-29", 0.285],
      ["2026-06-30", 0.291],
      ["2026-03-31", 0.272],
      ["2026-01-05", 0.281],
    ],
  },
  "TSX:XMD": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-09-29", 0.182],
      ["2026-06-30", 0.217],
      ["2026-03-31", 0.149],
      ["2026-01-05", 0.04283],
    ],
  },
  "TSX:XUU": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-09-29", 0.171],
      ["2026-06-30", 0.16],
      ["2026-03-31", 0.127],
      ["2026-01-05", 0.35203],
    ],
  },
  "TSX:XEF": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-06-30", 0.79],
      ["2026-01-05", 0.41452],
    ],
  },
  "TSX:XQQ": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-06-30", 0.072],
      ["2026-01-05", 0.08347],
    ],
  },
  "TSX:XGD": {
    pays: true, money: "CAD", checked: "2026-12-26",
    source: ["iShares by BlackRock", "https://www.blackrock.com/ca/investors/en/literature/press-release/pr-2026-06-18-en.pdf"],
    payments: [
      ["2026-06-30", 0.244],
      ["2026-01-05", 0.17455],
    ],
  },
  "TSX:SHOP": {
    pays: false, checked: "2026-12-26",
    source: ["Shopify", "https://www.shopify.com/investors/investor-faqs"],
    payments: [],
  },
  "NASDAQ:AMD": {
    pays: false, checked: "2026-12-26",
    source: ["AMD", "https://ir.amd.com/contacts-faq/faq"],
    payments: [],
  },
  "NYSE:BRK.B": {
    pays: false, checked: "2026-12-26",
    source: ["Berkshire Hathaway", "https://www.berkshirehathaway.com/2025ar/2025ar.pdf"],
    payments: [],
  },
};

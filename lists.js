// YOUR STARTING LISTS
// This is the easiest file to edit. Each line is written as "EXCHANGE:SYMBOL".
// These are well-known names to start with, not advice on what to buy.
// If you edit a list on the page itself, that version is used instead,
// until you press "Go back to the starting list".

const maximum = 6; // the most you can have in one list

const stockLists = {
  "AI": ["NASDAQ:NVDA", "NASDAQ:MSFT", "NASDAQ:GOOGL", "NASDAQ:AVGO", "NASDAQ:AMD", "NASDAQ:PLTR"],
  "Cybersecurity": ["NASDAQ:CRWD", "NASDAQ:PANW", "NASDAQ:FTNT", "NASDAQ:ZS", "NYSE:NET", "NASDAQ:OKTA"],
  "Oil and minerals": ["NYSE:XOM", "NYSE:CVX", "TSX:SU", "TSX:CNQ", "TSX:CCO", "NYSE:FCX"],
  "Medicine": ["NYSE:LLY", "NYSE:JNJ", "NYSE:PFE", "NYSE:MRK", "NYSE:NVO", "NYSE:UNH"],
  "Space": ["NASDAQ:SPCX", "NASDAQ:RKLB", "NASDAQ:ASTS", "NYSE:PL", "NYSE:LMT", "NYSE:NOC"],
};

const etfLists = {
  "ETFs": ["TSX:XEQT", "TSX:VFV", "TSX:XIC", "AMEX:SPY", "AMEX:VTI", "NASDAQ:QQQ"],
};


// WHO IS BEHIND EACH ONE
// The title of each company's Wikipedia page. The Lawsuits, Investments,
// Investors and CEO buttons use it. For an ETF, it is the company that runs
// the fund. If you add a stock that is not here, the page looks it up for you.
const wikipediaPages = {
  "NASDAQ:NVDA": "Nvidia",
  "NASDAQ:MSFT": "Microsoft",
  "NASDAQ:GOOGL": "Alphabet Inc.",
  "NASDAQ:AVGO": "Broadcom",
  "NASDAQ:AMD": "AMD",
  "NASDAQ:PLTR": "Palantir Technologies",
  "NASDAQ:CRWD": "CrowdStrike",
  "NASDAQ:PANW": "Palo Alto Networks",
  "NASDAQ:FTNT": "Fortinet",
  "NASDAQ:ZS": "Zscaler",
  "NYSE:NET": "Cloudflare",
  "NASDAQ:OKTA": "Okta, Inc.",
  "NYSE:XOM": "ExxonMobil",
  "NYSE:CVX": "Chevron Corporation",
  "TSX:SU": "Suncor Energy",
  "TSX:CNQ": "Canadian Natural Resources",
  "TSX:CCO": "Cameco",
  "NYSE:FCX": "Freeport-McMoRan",
  "NYSE:LLY": "Eli Lilly and Company",
  "NYSE:JNJ": "Johnson & Johnson",
  "NYSE:PFE": "Pfizer",
  "NYSE:MRK": "Merck & Co.",
  "NYSE:NVO": "Novo Nordisk",
  "NYSE:UNH": "UnitedHealth Group",
  "NASDAQ:SPCX": "SpaceX",
  "NASDAQ:RKLB": "Rocket Lab",
  "NASDAQ:ASTS": "AST SpaceMobile",
  "NYSE:PL": "Planet Labs",
  "NYSE:LMT": "Lockheed Martin",
  "NYSE:NOC": "Northrop Grumman",
  "TSX:XEQT": "BlackRock",
  "TSX:VFV": "The Vanguard Group",
  "TSX:XIC": "BlackRock",
  "AMEX:SPY": "State Street Corporation",
  "AMEX:VTI": "The Vanguard Group",
  "NASDAQ:QQQ": "Invesco",
};

// Banks you can choose from on the GICs page, and their Wikipedia pages.
// You can also type a bank that is not here.
const banks = {
  "BMO": "Bank of Montreal",
  "CIBC": "Canadian Imperial Bank of Commerce",
  "National Bank": "National Bank of Canada",
  "RBC": "Royal Bank of Canada",
  "Scotiabank": "Scotiabank",
  "Tangerine": "Tangerine Bank",
  "TD": "Toronto-Dominion Bank",
};


// ONE SHORT LINE ABOUT EACH ONE
// Shown on the cards. Use plain words that a beginner would understand.
const shortNotes = {
  "NASDAQ:NVDA": "Designs the chips that much of AI runs on",
  "NASDAQ:MSFT": "Windows, Office and cloud computing",
  "NASDAQ:GOOGL": "The owner of Google and YouTube",
  "NASDAQ:AVGO": "Makes chips and business software",
  "NASDAQ:AMD": "Designs computer and AI chips",
  "NASDAQ:PLTR": "Data software for governments and companies",
  "NASDAQ:CRWD": "Protects computers from hackers",
  "NASDAQ:PANW": "Security for company networks",
  "NASDAQ:FTNT": "Makes security equipment for networks",
  "NASDAQ:ZS": "Security for companies that work online",
  "NYSE:NET": "Keeps websites fast and protected",
  "NASDAQ:OKTA": "Handles secure sign-ins for companies",
  "NYSE:XOM": "One of the largest oil and gas companies",
  "NYSE:CVX": "A large American oil and gas company",
  "TSX:SU": "Canadian oil company, owner of Petro-Canada",
  "TSX:CNQ": "A large Canadian oil and gas producer",
  "TSX:CCO": "Canadian uranium miner, for nuclear power",
  "NYSE:FCX": "A large copper and gold miner",
  "NYSE:LLY": "Makes medicines for diabetes and weight loss",
  "NYSE:JNJ": "Makes medicines and medical devices",
  "NYSE:PFE": "Makes medicines and vaccines",
  "NYSE:MRK": "Makes medicines, including for cancer",
  "NYSE:NVO": "Danish maker of Ozempic and insulin",
  "NYSE:UNH": "A large American health insurer",
  "NASDAQ:SPCX": "Rockets and Starlink satellite internet",
  "NASDAQ:RKLB": "Launches small rockets and builds spacecraft",
  "NASDAQ:ASTS": "Building phone service from satellites",
  "NYSE:PL": "Takes pictures of Earth from space",
  "NYSE:LMT": "Makes military aircraft and spacecraft",
  "NYSE:NOC": "Makes military aircraft and space systems",
  "TSX:XEQT": "Companies from around the world, in one fund",
  "TSX:VFV": "500 large American companies, priced in CAD",
  "TSX:XIC": "A broad mix of Canadian companies",
  "AMEX:SPY": "500 large American companies",
  "AMEX:VTI": "Almost the whole American stock market",
  "NASDAQ:QQQ": "100 large companies on the Nasdaq",
};

// The full names of the funds, shown on each fund's own page.
const fundNames = {
  "TSX:XEQT": "iShares Core Equity ETF Portfolio",
  "TSX:VFV": "Vanguard S&P 500 Index ETF",
  "TSX:XIC": "iShares Core S&P/TSX Capped Composite Index ETF",
  "AMEX:SPY": "SPDR S&P 500 ETF Trust",
  "AMEX:VTI": "Vanguard Total Stock Market ETF",
  "NASDAQ:QQQ": "Invesco QQQ Trust",
};


// THE SAME COMPANY IN THE OTHER CURRENCY
// For a US stock, this is its Canadian-dollar version in Toronto, called a CDR.
// For a Canadian stock, this is its US-dollar listing in New York.
// Checked December 26, 2026. No line here means there is only one version.
const otherVersions = {
  "NASDAQ:NVDA": "TSX:NVDA",
  "NASDAQ:MSFT": "TSX:MSFT",
  "NASDAQ:GOOGL": "TSX:GOOG",
  "NASDAQ:AVGO": "TSX:AVGO",
  "NASDAQ:AMD": "TSX:AMD",
  "NASDAQ:PLTR": "TSX:PLTR",
  "NASDAQ:CRWD": "TSX:CRWD",
  "NASDAQ:PANW": "TSX:PANW",
  "NASDAQ:FTNT": "TSX:FTNT",
  "NYSE:XOM": "TSX:XOM",
  "NYSE:CVX": "TSX:CVX",
  "TSX:SU": "NYSE:SU",
  "TSX:CNQ": "NYSE:CNQ",
  "TSX:CCO": "NYSE:CCJ",
  "NYSE:FCX": "TSX:FCXS",
  "NYSE:LLY": "TSX:LLY",
  "NYSE:JNJ": "TSX:JNJ",
  "NYSE:PFE": "TSX:PFE",
  "NYSE:MRK": "TSX:MRK",
  "NYSE:NVO": "TSX:NOVO",
  "NYSE:UNH": "TSX:UNH",
  "NASDAQ:SPCX": "TSX:SPCX",
  "NASDAQ:RKLB": "TSX:RKLB",
  "NYSE:LMT": "TSX:LMT",
  "NYSE:NOC": "TSX:NOC",
};

// Banks that offer GICs or term deposits in US dollars as well as Canadian.
const usDollarBanks = ["BMO", "CIBC", "National Bank", "RBC", "Scotiabank", "Tangerine", "TD"];

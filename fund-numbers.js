// The numbers of each ETF, for "Fund numbers, with the words explained" on its details page.
// Every number was read in an official page or document of the company that runs the fund,
// never guessed. A number we could not confirm is left out, and the page then says so.
//
// money:    the currency of the size
// fee:      the yearly fee in percent (called MER in Canada and expense ratio in the US)
// size:     how much money is in the fund, and the day that was true
// paid:     what it paid out over 12 months, in percent of the price, and the day
// pace:     used when only this is published: the latest payment, repeated for a year
// count:    how many investments it holds
// through:  for a fund that holds other funds: how many investments those hold
// holds:    for a fund that holds one thing, such as gold
// holdings: the 5 biggest and their share of the fund in percent, biggest first
// held:     the day the holdings were true. null means that the page gives no date.
// note:     one line in plain words, if something needs explaining
// source:   whose page it is, and where anyone can check it
// checked:  the day we last looked
const fundNumbers = {
  "TSX:XIU": {
    money: "CAD", fee: 0.17, size: [23978396547, "2026-12-31"], paid: [2.14, "2026-12-30"], count: 61,
    holdings: [["Royal Bank of Canada", 8.86], ["Shopify", 7.42], ["Toronto-Dominion Bank", 6.3], ["Enbridge", 3.86], ["Bank of Montreal", 3.61]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239832/ishares-sptsx-60-index-etf"], checked: "2027-01-01",
  },
  "TSX:XIC": {
    money: "CAD", fee: 0.06, size: [36976752810, "2026-12-31"], paid: [2.52, "2026-12-30"], count: 209,
    holdings: [["Royal Bank of Canada", 7.14], ["Shopify", 5.98], ["Toronto-Dominion Bank", 5.08], ["Enbridge", 3.11], ["Bank of Montreal", 2.91]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239837/ishares-sptsx-capped-composite-index-etf"], checked: "2027-01-01",
  },
  "TSX:XSP": {
    money: "CAD", fee: 0.09, size: [15884840323, "2026-12-31"], paid: [1.77, "2026-12-30"], count: 1, through: 505,
    holdings: [["iShares Core S&P 500 ETF", 99.91]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239727/ishares-sp-500-index-etf-cadhedged-fund"], checked: "2027-01-01",
  },
  "TSX:XQQ": {
    money: "CAD", fee: 0.39, size: [5814042605, "2026-12-31"], paid: [0.63, "2026-12-30"], count: 101,
    holdings: [["Apple", 7.56], ["Microsoft", 5.24], ["Nvidia", 5.01], ["Amazon", 4.5], ["Broadcom", 4.25]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239698/ishares-nasdaq-100-index-etf-cadhedged-fund"], checked: "2027-01-01",
  },
  "TSX:XEQT": {
    money: "CAD", fee: 0.19, size: [25054679790, "2026-12-31"], paid: [2.05, "2026-12-30"], count: 5, through: 8105,
    holdings: [["iShares Core S&P Total U.S. Stock Market Index ETF (Toronto)", 31.98], ["iShares Core S&P/TSX Capped Composite Index ETF", 25.66], ["iShares Core MSCI EAFE IMI Index ETF", 24.22], ["iShares Core S&P Total U.S. Stock Market ETF (New York)", 13.23], ["iShares Core MSCI Emerging Markets IMI Index ETF", 4.86]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio"], checked: "2027-01-01",
  },
  "TSX:XEF": {
    money: "CAD", fee: 0.22, size: [25495115536, "2026-12-31"], paid: [3.03, "2026-12-30"], count: 2451,
    holdings: [["iShares Core MSCI EAFE ETF", 2.77], ["ASML", 2.15], ["Roche", 1.34], ["Shell", 1.15], ["Novartis", 1.11]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/251421/ishares-msci-eafe-imi-index-etf"], checked: "2027-01-01",
  },
  "TSX:XDIV": {
    money: "CAD", fee: 0.11, size: [6801428742, "2026-12-31"], paid: [3.35, "2026-12-30"], count: 21,
    holdings: [["Suncor Energy", 9.55], ["Canadian Natural Resources", 9.22], ["Royal Bank of Canada", 8.52], ["Toronto-Dominion Bank", 8.44], ["Manulife Financial", 8.43]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/287823/ishares-core-msci-canadian-quality-dividend-index-etf"], checked: "2027-01-01",
  },
  "TSX:XEI": {
    money: "CAD", fee: 0.22, size: [4520110476, "2026-12-31"], paid: [3.65, "2026-12-30"], count: 75,
    holdings: [["TC Energy", 5.1], ["Enbridge", 5.08], ["Suncor Energy", 5.05], ["Canadian Natural Resources", 4.96], ["Toronto-Dominion Bank", 4.89]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239846/ishares-sptsx-equity-income-index-etf"], checked: "2027-01-01",
  },
  "TSX:XBB": {
    money: "CAD", fee: 0.1, size: [11082881492, "2026-12-31"], paid: [3.81, "2026-12-30"], count: 1955,
    holdings: [["Government of Canada bond, due Sep 2030", 1.48], ["Government of Canada bond, due Mar 2031", 1.45], ["Government of Canada bond, due Dec 2035", 1.44], ["Government of Canada bond, due Sep 2031", 1.43], ["Government of Canada bond, due Dec 2036", 1.41]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239493/ishares-canadian-universe-bond-index-etf"], checked: "2027-01-01",
  },
  "TSX:XCHP": {
    money: "CAD", fee: 0.38, size: [351297308, "2026-12-31"], paid: [0.22, "2026-12-30"], count: 30,
    holdings: [["Broadcom", 9.79], ["Advanced Micro Devices", 8.95], ["Intel", 7.7], ["Nvidia", 7.26], ["Micron Technology", 7.14]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/332756/ishares-semiconductor-index-etf"], checked: "2027-01-01",
  },
  "TSX:XRE": {
    money: "CAD", fee: 0.6, size: [1044179690, "2026-12-31"], paid: [6.73, "2026-12-30"], count: 13,
    holdings: [["RioCan", 13.67], ["Granite", 11.67], ["First Capital", 10.63], ["Canadian Apartment Properties", 10.56], ["Choice Properties", 9.25]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239843/ishares-sptsx-capped-reit-index-etf"], checked: "2027-01-01",
  },
  "TSX:XGD": {
    money: "CAD", fee: 0.61, size: [4233547888, "2026-12-31"], paid: [1.26, "2026-12-30"], count: 66,
    holdings: [["Newmont", 17.09], ["Agnico Eagle Mines", 13.06], ["Wheaton Precious Metals", 9.5], ["Barrick Mining", 8.84], ["Franco-Nevada", 7.57]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239848/ishares-sptsx-global-gold-index-etf"], checked: "2027-01-01",
  },
  "TSX:CGL": {
    money: "CAD", fee: 0.56, size: [1810248174, "2026-12-31"],
    holds: "Gold bars",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/272269/ishares-gold-bullion-etf"], checked: "2027-01-01",
  },
  "AMEX:EWC": {
    money: "USD", fee: 0.48, size: [7416000000, "2026-12-31"], paid: [1.3, "2026-11-30"], count: 82,
    holdings: [["Royal Bank of Canada", 8.45], ["Shopify", 7.12], ["Toronto-Dominion Bank", 6.03], ["Enbridge", 3.68], ["Bank of Montreal", 3.36]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239615/ishares-msci-canada-etf"], checked: "2027-01-01",
  },
  "AMEX:EEM": {
    money: "USD", fee: 0.7, size: [26462000000, "2026-12-31"], paid: [1.85, "2026-11-30"], count: 1128,
    holdings: [["Taiwan Semiconductor Manufacturing", 15.34], ["Samsung Electronics", 5.86], ["SK Hynix", 4.52], ["Tencent", 2.62], ["Alibaba", 1.72]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239637/ishares-msci-emerging-markets-etf"], checked: "2027-01-01",
  },
  "AMEX:EFA": {
    money: "USD", fee: 0.31, size: [76170000000, "2026-12-31"], paid: [3.31, "2026-11-30"], count: 638,
    holdings: [["ASML", 2.59], ["Roche", 1.61], ["Shell", 1.36], ["Novartis", 1.34], ["AstraZeneca", 1.29]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239623/ishares-msci-eafe-etf"], checked: "2027-01-01",
  },
  "CBOE:IEFA": {
    money: "USD", fee: 0.08, size: [185519000000, "2026-12-31"], paid: [3.48, "2026-11-30"], count: 2593,
    holdings: [["ASML", 2.21], ["Roche", 1.37], ["Shell", 1.17], ["Novartis", 1.15], ["AstraZeneca", 1.11]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/244049/ishares-core-msci-eafe-etf"], checked: "2027-01-01",
  },
  "NASDAQ:TLT": {
    money: "USD", fee: 0.15, size: [51075000000, "2026-12-31"], paid: [4.92, "2026-12-30"], count: 41,
    holdings: [["US government bond, due Aug 2056", 4.08], ["US government bond, due May 2056", 4.07], ["US government bond, due May 2055", 4.03], ["US government bond, due May 2054", 3.94], ["US government bond, due Feb 2056", 3.92]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239454/ishares-20-year-treasury-bond-etf"], checked: "2027-01-01",
  },
  "AMEX:HYG": {
    money: "USD", fee: 0.49, size: [19390000000, "2026-12-31"], paid: [6.24, "2026-12-30"], count: 1330,
    holdings: [["1261229 BC Ltd. bond, due Apr 2032", 0.54], ["Skydance Corporation bond, due Oct 2031", 0.53], ["Meridian Arc Holdco bond, due Apr 2031", 0.43], ["SoftBank Group bond, due Apr 2032", 0.37], ["Quikrete Holdings bond, due Mar 2032", 0.35]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf"], checked: "2027-01-01",
  },
  "AMEX:LQD": {
    money: "USD", fee: 0.14, size: [35186000000, "2026-12-31"], paid: [4.97, "2026-12-30"], count: 3214,
    holdings: [["Anheuser-Busch bond, due Feb 2046", 0.19], ["Space Exploration Technologies (SpaceX) bond, due Jul 2031", 0.16], ["CVS Health bond, due Mar 2048", 0.16], ["Skydance Corporation bond, due Oct 2031", 0.16], ["Pfizer Investment Enterprises bond, due May 2053", 0.14]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239566/ishares-iboxx-investment-grade-corporate-bond-etf"], checked: "2027-01-01",
  },
  "NASDAQ:SOXX": {
    money: "USD", fee: 0.33, size: [35160000000, "2026-12-31"], paid: [0.3, "2026-11-30"], count: 30,
    holdings: [["Broadcom", 9.72], ["Advanced Micro Devices", 8.86], ["Micron Technology", 8.1], ["Intel", 7.65], ["Nvidia", 7.18]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239705/ishares-semiconductor-etf"], checked: "2027-01-01",
  },
  "AMEX:IYR": {
    money: "USD", fee: 0.37, size: [4459000000, "2026-12-31"], paid: [2.36, "2026-11-30"], count: 58,
    holdings: [["Welltower", 10.49], ["Prologis", 8.6], ["American Tower", 4.76], ["Equinix", 4.66], ["Digital Realty", 4.39]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239520/ishares-u-s-real-estate-etf"], checked: "2027-01-01",
  },
  "AMEX:SLV": {
    money: "USD", fee: 0.5, size: [21154000000, "2026-12-31"],
    holds: "Silver bars",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239855/ishares-silver-trust"], checked: "2027-01-01",
  },
  "TSX:VFV": {
    money: "CAD", fee: 0.08, size: [37025710920, "2026-12-31"], paid: [0.87, "2026-11-30"], count: 506,
    holdings: [["Apple", 8.15], ["Nvidia", 5.82], ["Microsoft", 5.7], ["Amazon", 4.0], ["Alphabet (Google), class A", 2.73]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9563/vanguard-sp-500-index-etf"], checked: "2027-01-01",
  },
  "TSX:VEQT": {
    money: "CAD", fee: 0.19, size: [18421023366, "2026-12-31"], paid: [1.26, "2026-11-30"],
    holdings: [["Apple", 3.32], ["Microsoft", 2.32], ["Royal Bank of Canada", 2.32], ["Nvidia", 2.24], ["Toronto-Dominion Bank", 1.68]], held: "2026-11-30",
    note: "This fund owns other Vanguard funds. The biggest holdings are the companies inside those funds.",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/asset-allocation/9692/vanguard-all-equity-etf-portfolio"], checked: "2027-01-01",
  },
  "TSX:VDY": {
    money: "CAD", fee: 0.22, size: [9090183125, "2026-12-31"], paid: [3.21, "2026-11-30"], count: 59,
    holdings: [["Royal Bank of Canada", 15.26], ["Toronto-Dominion Bank", 11.07], ["Bank of Montreal", 6.51], ["Enbridge", 6.13], ["Bank of Nova Scotia", 6.05]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9560/vanguard-ftse-canadian-high-dividend-yield-index-etf"], checked: "2027-01-01",
  },
  "TSX:VAB": {
    money: "CAD", fee: 0.08, size: [8056561260, "2026-12-31"], paid: [3.42, "2026-11-30"],
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/bond/9552/vanguard-canadian-aggregate-bond-index-etf"], checked: "2027-01-01",
  },
  "AMEX:VOO": {
    money: "USD", fee: 0.03, size: [1032260000000, "2026-09-30"], count: 505,
    holdings: [["Nvidia", 8.4], ["Apple", 7.4], ["Microsoft", 5.8], ["Alphabet (Google)", 5.5], ["Amazon", 3.7]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/voo"], checked: "2027-01-01",
  },
  "AMEX:VIG": {
    money: "USD", fee: 0.04, size: [115300000000, "2026-11-30"], count: 333,
    holdings: [["Microsoft", 4.9], ["Apple", 4.9], ["Broadcom", 4.3], ["Eli Lilly", 4.1], ["JPMorgan Chase", 3.9]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vig"], checked: "2027-01-01",
  },
  "AMEX:VYM": {
    money: "USD", fee: 0.04, size: [81900000000, "2026-11-30"], count: 593,
    holdings: [["Broadcom", 6.9], ["JPMorgan Chase", 3.8], ["ExxonMobil", 2.8], ["Johnson & Johnson", 2.7], ["AbbVie", 2.0]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vym"], checked: "2027-01-01",
  },
  "AMEX:VNQ": {
    money: "USD", fee: 0.13, size: [38300000000, "2026-11-30"], count: 139,
    holdings: [["Vanguard Real Estate II Index Fund", 14.6], ["Welltower", 9.2], ["Prologis", 6.9], ["Equinix", 5.7], ["American Tower", 4.3]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vnq"], checked: "2027-01-01",
  },
  "TSX:ZEB": {
    money: "CAD", fee: 0.28, size: [7989750000, "2026-11-30"], pace: [2.55, "2026-11-30"], count: 6,
    holdings: [["Toronto-Dominion Bank", 17.56], ["Bank of Montreal", 16.68], ["Bank of Nova Scotia", 16.63], ["National Bank of Canada", 16.49], ["Royal Bank of Canada", 16.44]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Equal%20Weight%20Banks%20Index%20ETF_Factsheet_EN_ZEB.pdf"], checked: "2027-01-01",
  },
  "TSX:ZCN": {
    money: "CAD", fee: 0.06, size: [18628830000, "2026-11-30"], pace: [2.08, "2026-11-30"], count: 218,
    holdings: [["Royal Bank of Canada", 7.48], ["Toronto-Dominion Bank", 5.47], ["Shopify", 4.75], ["Bank of Montreal", 3.19], ["Enbridge", 3.03]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20S&PTSX%20Capped%20Composite%20Index%20ETF_Factsheet_EN_ZCN.pdf"], checked: "2027-01-01",
  },
  "TSX:ZAG": {
    money: "CAD", fee: 0.09, size: [12988390000, "2026-11-30"], pace: [3.37, "2026-11-30"], count: 1965,
    holdings: [["Government of Canada bond, due Dec 2035", 1.53], ["Government of Canada bond, due Mar 2031", 1.51], ["Government of Canada bond, due Sep 2030", 1.5], ["Government of Canada bond, due Sep 2031", 1.43], ["Government of Canada bond, due Jun 2036", 1.41]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Aggregate%20Bond%20Index%20ETF_Factsheet_EN_ZAG.pdf"], checked: "2027-01-01",
  },
  "TSX:ZRE": {
    money: "CAD", fee: 0.61, size: [586390000, "2026-11-30"], pace: [4.83, "2026-11-30"], count: 18,
    holdings: [["Slate Grocery", 6.66], ["Primaris", 6.33], ["CT Real Estate", 6.12], ["RioCan", 5.96], ["Choice Properties", 5.85]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Equal%20Weight%20REITs%20Index%20ETF_Factsheet_EN_ZRE.pdf"], checked: "2027-01-01",
  },
  "TSX:ZXLR": {
    money: "CAD", fee: 0.21, size: [11000000, "2026-11-30"], pace: [3.09, "2026-11-30"], count: 1, through: 29,
    holdings: [["State Street Real Estate Select Sector SPDR ETF", 100.62]], held: "2026-11-30",
    note: "A fund can show slightly more than 100% when it owes a little cash for a short time.",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO-SPDR-Real-Estate-Select-Sector-Index-ETF-Factsheet-ZXLR.pdf"], checked: "2027-01-01",
  },
  "TSX:ZGLD": {
    money: "CAD", fee: 0.22, size: [1676310000, "2026-11-30"],
    holds: "Gold bars",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Gold%20Bullion%20ETF_Factsheet_EN_ZGLD.pdf"], checked: "2027-01-01",
  },
  "AMEX:SPY": {
    money: "USD", fee: 0.0945, size: [782807320000, "2026-12-23"], paid: [1.08, "2026-12-23"], count: 504,
    holdings: [["Apple", 7.83], ["Microsoft", 5.38], ["Nvidia", 5.34], ["Amazon", 4.23], ["Broadcom", 3.0]], held: "2026-12-23",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy"], checked: "2026-12-26",
  },
  "AMEX:XLK": {
    money: "USD", fee: 0.08, size: [114718970000, "2026-12-23"], paid: [0.52, "2026-12-23"], count: 76,
    holdings: [["Apple", 16.27], ["Microsoft", 11.18], ["Nvidia", 11.1], ["Broadcom", 6.24], ["Advanced Micro Devices", 4.82]], held: "2026-12-23",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-technology-select-sector-spdr-etf-xlk"], checked: "2026-12-26",
  },
  "AMEX:XLRE": {
    money: "USD", fee: 0.08, size: [8683170000, "2026-12-23"], paid: [3.21, "2026-12-23"], count: 29,
    holdings: [["Welltower", 13.46], ["Prologis", 8.74], ["Equinix", 7.34], ["American Tower", 6.51], ["Simon Property Group", 5.01]], held: "2026-12-23",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-real-estate-select-sector-spdr-etf-xlre"], checked: "2026-12-26",
  },
  "AMEX:GLD": {
    money: "USD", fee: 0.4, size: [121435550000, "2026-12-24"],
    holds: "Gold bars",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/spdr-gold-shares-gld"], checked: "2026-12-26",
  },
  "NASDAQ:QQQ": {
    money: "USD", fee: 0.18, count: 102,
    holdings: [["Nvidia", 8.36], ["Apple", 7.38], ["Alphabet (Google)", 5.93], ["Microsoft", 5.78], ["Micron Technology", 5.04]], held: "2026-09-30",
    source: ["Invesco", "https://www.invesco.com/content/dam/invesco/hk/en/pdf/factsheet/Invesco_QQQ_factsheet_EN.pdf"], checked: "2027-01-01",
  },
  "AMEX:SCHD": {
    money: "USD", fee: 0.06, size: [125271754981, "2026-12-30"], paid: [2.98, "2026-11-30"], count: 102,
    holdings: [["Verizon", 4.37], ["Abbott Laboratories", 4.29], ["Texas Instruments", 4.11], ["Procter & Gamble", 4.07], ["Coca-Cola", 4.06]], held: "2026-12-30",
    source: ["Schwab Asset Management", "https://www.schwabassetmanagement.com/products/schd"], checked: "2027-01-01",
  },
  "NASDAQ:SMH": {
    money: "USD", fee: 0.35, size: [55830000000, "2026-12-31"], paid: [0.33, "2026-12-31"], count: 26,
    holdings: [["Nvidia", 15.03], ["Taiwan Semiconductor Manufacturing", 8.81], ["Broadcom", 7.98], ["Advanced Micro Devices", 5.37], ["ASML", 5.19]], held: "2026-12-30",
    source: ["VanEck", "https://www.vaneck.com/us/en/investments/semiconductor-etf-smh/"], checked: "2027-01-01",
  },
  "AMEX:GDX": {
    money: "USD", fee: 0.51, size: [24080000000, "2026-12-31"], paid: [1.08, "2026-12-31"], count: 65,
    holdings: [["Newmont", 11.45], ["Agnico Eagle Mines", 10.74], ["Barrick Mining", 6.83], ["Wheaton Precious Metals", 6.51], ["Franco-Nevada", 5.16]], held: "2026-12-30",
    source: ["VanEck", "https://www.vaneck.com/us/en/investments/gold-miners-etf-gdx/"], checked: "2027-01-01",
  },
  "CBOE:BBCA": {
    money: "USD", fee: 0.19, size: [11440000000, "2026-12-31"], paid: [1.79, "2026-12-31"], count: 73,
    holdings: [["Royal Bank of Canada", 8.55], ["Shopify", 7.13], ["Toronto-Dominion Bank", 6.09], ["Enbridge", 3.71], ["Bank of Montreal", 3.51]], held: "2026-12-31",
    source: ["J.P. Morgan", "https://am.jpmorgan.com/us/en/asset-management/adv/products/jpmorgan-betabuilders-canada-etf-etf-shares-46641q225"], checked: "2027-01-01",
  },
  "TSX:TEC": {
    money: "CAD", fee: 0.39, size: [5197910000, null], count: 243,
    holdings: [["Apple", 13.06], ["Microsoft", 9.02], ["Nvidia", 8.41], ["Amazon", 7.01], ["Broadcom", 4.88]], held: null,
    source: ["TD", "https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=7113"], checked: "2027-01-01",
  },
  "TSX:HXT": {
    money: "CAD", fee: 0.08, size: [5746264883, "2026-12-31"],
    holdings: [["Royal Bank of Canada", 9.24], ["Toronto-Dominion Bank", 6.76], ["Shopify", 5.87], ["Bank of Montreal", 3.94], ["Enbridge", 3.75]], held: "2026-11-30",
    note: "This fund follows these companies through contracts with banks. The contracts can cost up to 0.20% a year on top of the fee.",
    source: ["Global X", "https://www.globalx.ca/product/hxt"], checked: "2027-01-01",
  },
  "TSX:CHPS": {
    money: "CAD", fee: 0.5, size: [359676402, "2026-12-31"],
    holdings: [["Broadcom", 18.07], ["Nvidia", 17.85], ["Taiwan Semiconductor Manufacturing", 15.97], ["Advanced Micro Devices", 13.21], ["ASML", 9.78]], held: "2026-12-31",
    source: ["Global X", "https://www.globalx.ca/product/chps"], checked: "2027-01-01",
  },
  "TSX:VGRO": {
    money: "CAD", fee: 0.19, size: [10940000000, null], paid: [1.8, "2026-11-30"], count: 7,
    holdings: [["Vanguard Morningstar US Total Market Index ETF", 36.66], ["Vanguard FTSE Canada All Cap Index ETF", 24.4], ["Vanguard FTSE Developed All Cap ex North America Index ETF", 14.3], ["Vanguard Canadian Aggregate Bond Index ETF", 11.67], ["Vanguard FTSE Emerging Markets All Cap Index ETF", 5.47]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/asset-allocation/9579/vanguard-growth-etf-portfolio"], checked: "2026-12-30",
  },
  "AMEX:SOXL": {
    money: "USD", fee: 0.75,
    note: "This fund aims for three times what its index does on one single day. Over a longer time the result can be very different. The fee is 0.75% after a discount and 0.91% without it.",
    source: ["Direxion", "https://www.direxion.com/product/daily-semiconductor-bull-3x-etf"], checked: "2026-12-30",
  },
  "TSX:XEG": {
    money: "CAD", fee: 0.61, size: [2115452459, "2026-12-30"], paid: [2.38, "2026-12-29"], count: 25,
    holdings: [["Suncor Energy", 25.83], ["Canadian Natural Resources", 24.87], ["Cenovus Energy", 11.9], ["Imperial Oil", 6.05], ["Tourmaline Oil", 5.55]], held: "2026-12-29",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239839/ishares-sptsx-capped-energy-index-etf"], checked: "2026-12-31",
  },
  "TSX:XMD": {
    money: "CAD", fee: 0.6, size: [930328605, "2026-12-30"], paid: [1.05, "2026-12-29"], count: 148,
    holdings: [["Bombardier", 3.06], ["Great-West Lifeco", 2.52], ["RB Global", 2.45], ["Ovintiv", 2.34], ["Brookfield Renewable", 2.05]], held: "2026-12-29",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239845/ishares-sptsx-completion-index-etf"], checked: "2026-12-31",
  },
  "TSX:XUS": {
    money: "CAD", fee: 0.09, size: [13889526180, "2026-12-30"], paid: [1.12, "2026-12-29"], count: 1, through: 505,
    holdings: [["iShares Core S&P 500 ETF", 99.94]], held: "2026-12-29",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/251422/ishares-sp-500-index-etf"], checked: "2026-12-31",
  },
  "TSX:XUU": {
    money: "CAD", fee: 0.07, size: [4714467330, "2026-12-30"], paid: [1.04, "2026-12-29"], count: 126, through: 2428,
    holdings: [["iShares Core S&P Total U.S. Stock Market ETF", 47.79], ["iShares Core S&P 500 ETF", 46.13], ["iShares Core S&P Mid-Cap ETF", 2.45], ["iShares Core S&P Small-Cap ETF", 0.97], ["Space Exploration Technologies (SpaceX)", 0.41]], held: "2026-12-29",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/272104/ishares-core-sp-us-total-market-index-etf"], checked: "2026-12-31",
  },
  "AMEX:IVV": {
    money: "USD", fee: 0.03, size: [865140000000, "2026-12-30"], paid: [1.14, "2026-11-30"], count: 505,
    holdings: [["Apple", 7.82], ["Microsoft", 5.38], ["Nvidia", 5.29], ["Amazon", 4.23], ["Broadcom", 2.98]], held: "2026-12-29",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239726/ishares-core-s-p-500-etf"], checked: "2026-12-31",
  },
  "AMEX:IWM": {
    money: "USD", fee: 0.19, size: [71234000000, "2026-12-30"], paid: [1.0, "2026-11-30"], count: 1976,
    holdings: [["Alkermes", 0.4], ["TG Therapeutics", 0.34], ["CareTrust REIT", 0.33], ["Brinker International", 0.33], ["Protagonist Therapeutics", 0.33]], held: "2026-12-29",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239710/ishares-russell-2000-etf"], checked: "2026-12-31",
  },
  "AMEX:AGG": {
    money: "USD", fee: 0.03, size: [139318000000, "2026-12-30"], paid: [4.23, "2026-12-29"], count: 13495,
    holdings: [["US government bond, due Aug 2036", 0.51], ["US government bond, due Feb 2035", 0.4], ["US government bond, due Feb 2030", 0.39], ["US government bond, due Nov 2034", 0.39], ["US government bond, due Aug 2034", 0.39]], held: "2026-12-29",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239458/ishares-core-u-s-aggregate-bond-etf"], checked: "2026-12-31",
  },
  "NYSE:SGOV": {
    money: "USD", fee: 0.09, size: [127719000000, "2026-12-30"], paid: [3.65, "2026-12-29"],
    holdings: [["US treasury bill, due Feb 16, 2027", 8.95], ["US treasury bill, due Feb 2, 2027", 8.32], ["US treasury bill, due Feb 9, 2027", 8.27], ["US treasury bill, due Jan 12, 2027", 6.83], ["US treasury bill, due Jan 5, 2027", 6.16]], held: "2026-12-29",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/314116/ishares-0-3-month-treasury-bond-etf"], checked: "2026-12-31",
  },
  "NASDAQ:IBIT": {
    money: "USD", fee: 0.25, size: [34005000000, "2026-12-30"],
    holds: "Bitcoin",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/333011/ishares-bitcoin-trust-etf"], checked: "2026-12-31",
  },
  "AMEX:VTI": {
    money: "USD", fee: 0.03, size: [677700000000, "2026-11-30"], count: 3486,
    holdings: [["Apple", 7.3], ["Microsoft", 5.11], ["Nvidia", 4.93], ["Amazon", 3.55], ["Alphabet (Google), class A", 2.45]], held: "2026-11-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vti"], checked: "2026-12-31",
  },
  "NASDAQ:BND": {
    money: "USD", fee: 0.03, size: [167300000000, "2026-11-30"], count: 11426,
    holdings: [["Fannie Mae mortgage bonds paying 2%", 1.31], ["Freddie Mac mortgage bonds paying 5.5%", 1.24], ["Fannie Mae mortgage bonds paying 5.5%", 0.98], ["Fannie Mae mortgage bonds paying 2.5%", 0.98], ["Freddie Mac mortgage bonds paying 2%", 0.94]], held: "2026-11-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/bnd"], checked: "2026-12-31",
  },
  "AMEX:DIA": {
    money: "USD", fee: 0.16, size: [45465410000, "2026-12-29"], paid: [1.44, "2026-12-29"], count: 30,
    holdings: [["Goldman Sachs", 9.58], ["Caterpillar", 6.88], ["Amgen", 5.61], ["Microsoft", 5.44], ["Visa", 5.26]], held: "2026-12-29",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-dow-jones-industrial-average-etf-trust-dia"], checked: "2026-12-31",
  },
  "AMEX:XLF": {
    money: "USD", fee: 0.08, size: [49429940000, "2026-12-29"], paid: [1.52, "2026-12-29"], count: 77,
    holdings: [["Berkshire Hathaway", 13.88], ["JPMorgan Chase", 10.5], ["Visa", 9.79], ["Mastercard", 6.98], ["Bank of America", 3.85]], held: "2026-12-29",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-financial-select-sector-spdr-etf-xlf"], checked: "2026-12-31",
  },
  "AMEX:XLP": {
    money: "USD", fee: 0.08, size: [15519980000, "2026-12-29"], paid: [2.76, "2026-12-29"], count: 34,
    holdings: [["Walmart", 10.97], ["Costco", 9.28], ["Procter & Gamble", 8.05], ["Coca-Cola", 7.26], ["Philip Morris International", 5.73]], held: "2026-12-29",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-consumer-staples-select-sector-spdr-etf-xlp"], checked: "2026-12-31",
  },
  "AMEX:XLV": {
    money: "USD", fee: 0.08, size: [47214380000, "2026-12-29"], paid: [1.44, "2026-12-29"], count: 61,
    holdings: [["Eli Lilly", 16.35], ["Johnson & Johnson", 9.47], ["AbbVie", 7.9], ["Merck", 5.15], ["UnitedHealth", 4.8]], held: "2026-12-29",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-health-care-select-sector-spdr-etf-xlv"], checked: "2026-12-31",
  },
  "AMEX:XLE": {
    money: "USD", fee: 0.08, size: [39456270000, "2026-12-29"], paid: [2.45, "2026-12-29"], count: 22,
    holdings: [["ExxonMobil", 22.6], ["Chevron", 17.97], ["ConocoPhillips", 7.01], ["Valero Energy", 4.82], ["Phillips 66", 4.65]], held: "2026-12-29",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-energy-select-sector-spdr-etf-xle"], checked: "2026-12-31",
  },
  "TSX:ZSP": {
    money: "CAD", fee: 0.09, size: [25356600000, "2026-11-30"], pace: [0.82, "2026-11-30"], count: 505,
    holdings: [["Apple", 8.16], ["Nvidia", 5.83], ["Microsoft", 5.71], ["Amazon", 4.01], ["Alphabet (Google), class A", 2.73]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20S&P%20500%20Index%20ETF_Factsheet_EN_ZSP.pdf"], checked: "2026-12-31",
  },
  "TSX:ZQQ": {
    money: "CAD", fee: 0.39, size: [2943990000, "2026-11-30"], pace: [0.25, "2026-11-30"], count: 101,
    holdings: [["Apple", 9.07], ["Nvidia", 6.45], ["Microsoft", 6.35], ["Amazon", 4.9], ["Tesla", 3.82]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20NASDAQ%20100%20Equity%20Hedged%20to%20CAD%20Index%20ETF_Factsheet_EN_ZQQ.pdf"], checked: "2026-12-31",
  },
  "NASDAQ:QQQM": {
    money: "USD", fee: 0.15, size: [113041818883, "2026-12-30"], count: 101,
    holdings: [["Apple", 7.53], ["Microsoft", 5.23], ["Nvidia", 5.02], ["Amazon", 4.48], ["Broadcom", 4.29]], held: "2026-12-30",
    source: ["Invesco", "https://www.invesco.com/us/en/financial-products/etfs/invesco-nasdaq-100-etf.html"], checked: "2026-12-31",
  },
  "AMEX:RSP": {
    money: "USD", fee: 0.2, size: [109168741927, "2026-12-30"], count: 503,
    holdings: [["Paramount Skydance", 0.26], ["Broadcom", 0.25], ["Everpure", 0.25], ["Jabil", 0.25], ["Fortinet", 0.25]], held: "2026-12-30",
    source: ["Invesco", "https://www.invesco.com/us/en/financial-products/etfs/invesco-sp-500-equal-weight-etf.html"], checked: "2026-12-31",
  },
  "TSX:CASH": {
    money: "CAD", fee: 0.11, size: [6170077770, "2026-12-30"], pace: [2.42, "2026-12-30"],
    holdings: [["National Bank cash account", 49.54], ["Scotiabank cash account", 27.78], ["CIBC cash account", 14.58], ["Scotiabank cash account 2", 4.77], ["CIBC Mellon cash account", 3.34]], held: "2026-11-30",
    source: ["Global X", "https://www.globalx.ca/product/cash"], checked: "2026-12-31",
  },
  "NASDAQ:CIBR": {
    money: "USD", fee: 0.58, size: [23531289288, "2026-12-30"], paid: [0.39, "2026-11-30"], count: 44,
    holdings: [["Cisco", 9.09], ["Palo Alto Networks", 8.41], ["Cloudflare", 8.16], ["Broadcom", 7.88], ["CrowdStrike", 7.51]], held: "2026-12-30",
    source: ["First Trust", "https://www.ftportfolios.com/Retail/Etf/EtfSummary.aspx?Ticker=CIBR"], checked: "2026-12-31",
  },
  "TSX:HHIS": {
    money: "CAD", fee: 1.72, size: [2399190000, "2026-12-30"], pace: [31.61, "2026-12-30"], count: 20,
    holdings: [["Harvest Amazon Enhanced High Income Shares ETF", 7.3], ["Harvest Eli Lilly Enhanced High Income Shares ETF", 7.24], ["Harvest Apple Enhanced High Income Shares ETF", 7.03], ["Harvest Microsoft Enhanced High Income Shares ETF", 6.92], ["Harvest Tesla Enhanced High Income Shares ETF", 6.77]], held: "2026-11-30",
    note: "This fund owns other Harvest funds, and the yearly fee includes what those cost (June 30, 2026). Those funds use borrowed money to invest about 25% more than they have, so gains and losses can both be bigger.",
    source: ["Harvest ETFs", "https://harvestportfolios.com/etf/hhis/"], checked: "2026-12-31",
  },
  "TSX:XUT": {
    money: "CAD", fee: 0.61, size: [850325056, "2026-12-31"], paid: [3.04, "2026-12-30"], count: 12,
    holdings: [["Fortis", 20.55], ["Brookfield Infrastructure Partners", 20.06], ["Emera", 10.75], ["Brookfield Renewable Partners", 9.51], ["Hydro One", 8.7]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239844/ishares-sptsx-capped-utilities-index-etf"], checked: "2027-01-01",
  },
  "TSX:XCSR": {
    money: "CAD", fee: 0.17, size: [584446270, "2026-12-31"], paid: [2.12, "2026-12-30"], count: 131,
    holdings: [["Shopify", 11.84], ["Royal Bank of Canada", 9.44], ["Toronto-Dominion Bank", 9.36], ["Bank of Montreal", 5.64], ["Bank of Nova Scotia", 5.51]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/313580/ishares-esg-advanced-msci-canada-index-etf"], checked: "2027-01-01",
  },
  "TSX:XCV": {
    money: "CAD", fee: 0.55, size: [350127527, "2026-12-31"], paid: [2.93, "2026-12-30"], count: 38,
    holdings: [["Royal Bank of Canada", 9.85], ["Toronto-Dominion Bank", 9.55], ["Enbridge", 6.15], ["Bank of Montreal", 5.74], ["Bank of Nova Scotia", 5.49]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239498/ishares-canadian-value-index-etf"], checked: "2027-01-01",
  },
  "TSX:XCS": {
    money: "CAD", fee: 0.6, size: [251248757, "2026-12-31"], paid: [2.21, "2026-12-30"], count: 232,
    holdings: [["Kinaxis", 2.58], ["Bird Construction", 1.9], ["CES Energy Solutions", 1.56], ["Aecon", 1.54], ["Enerflex", 1.54]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239852/ishares-sptsx-small-cap-index-etf"], checked: "2027-01-01",
  },
  "TSX:XESG": {
    money: "CAD", fee: 0.17, size: [627542433, "2026-12-31"], paid: [2.46, "2026-12-30"], count: 117,
    holdings: [["Royal Bank of Canada", 7.73], ["Shopify", 6.12], ["Toronto-Dominion Bank", 5.75], ["Enbridge", 3.97], ["Bank of Nova Scotia", 3.59]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/307298/ishares-esg-aware-msci-canada-index-etf"], checked: "2027-01-01",
  },
  "TSX:XEM": {
    money: "CAD", fee: 0.8, size: [561840329, "2026-12-31"], paid: [2.91, "2026-12-30"], count: 1, through: 1128,
    holdings: [["iShares MSCI Emerging Markets ETF", 99.9]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239636/ishares-msci-emerging-markets-index-etf"], checked: "2027-01-01",
  },
  "TSX:XAW": {
    money: "CAD", fee: 0.22, size: [4866443329, "2026-12-31"], paid: [1.92, "2026-12-30"], count: 6, through: 7899,
    holdings: [["iShares Core S&P 500 ETF", 52.05], ["iShares Core MSCI EAFE IMI Index ETF", 22.54], ["iShares Core MSCI Emerging Markets IMI Index ETF", 11.34], ["iShares Core S&P Total U.S. Stock Market ETF", 8.71], ["iShares Core S&P Mid-Cap ETF", 3.23]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/272108/ishares-core-sp-us-total-market-index-etf"], checked: "2027-01-01",
  },
  "TSX:XWD": {
    money: "CAD", fee: 0.48, size: [1866772937, "2026-12-31"], paid: [1.63, "2026-12-30"], count: 4, through: 1205,
    holdings: [["iShares Core S&P 500 ETF", 72.61], ["iShares MSCI EAFE ETF", 23.84], ["iShares S&P/TSX 60 Index ETF", 3.4], ["Space Exploration Technologies (SpaceX)", 0.11]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239697/ishares-msci-world-index-etf"], checked: "2027-01-01",
  },
  "TSX:XEC": {
    money: "CAD", fee: 0.28, size: [5003736646, "2026-12-31"], paid: [2.78, "2026-12-30"], count: 2798,
    holdings: [["Taiwan Semiconductor Manufacturing", 13.12], ["Samsung Electronics", 5.08], ["SK Hynix", 3.92], ["Tencent", 2.25], ["Alibaba", 1.48]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/251423/ishares-msci-emerging-markets-imi-index-etf"], checked: "2027-01-01",
  },
  "TSX:XDV": {
    money: "CAD", fee: 0.55, size: [2573535426, "2026-12-31"], paid: [3.67, "2026-12-30"], count: 29,
    holdings: [["Canadian Tire", 8.68], ["Royal Bank of Canada", 8.3], ["Bank of Montreal", 7.82], ["Toronto-Dominion Bank", 5.55], ["Bank of Nova Scotia", 5.5]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239496/ishares-canadian-select-dividend-index-etf"], checked: "2027-01-01",
  },
  "TSX:XTLH": {
    money: "CAD", fee: 0.18, size: [290537945, "2026-12-31"], paid: [5.78, "2026-12-30"], count: 1, through: 41,
    holdings: [["iShares 20+ Year Treasury Bond ETF", 99.84]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/330870/ishares-20%20-year-u-s-treasury-bond-index-etf-cad-hedged"], checked: "2027-01-01",
  },
  "TSX:XCB": {
    money: "CAD", fee: 0.17, size: [3799101914, "2026-12-31"], paid: [4.63, "2026-12-30"], count: 1379,
    holdings: [["Amazon bond, due Jun 2056", 0.59], ["Royal Bank of Canada bond, due Dec 2031", 0.49], ["Bank of Nova Scotia bond, due Jan 2032", 0.48], ["Amazon bond, due Jun 2036", 0.48], ["Toronto-Dominion Bank bond, due Dec 2032", 0.45]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239485/ishares-canadian-corporate-bond-index-etf"], checked: "2027-01-01",
  },
  "TSX:XSB": {
    money: "CAD", fee: 0.1, size: [4479575488, "2026-12-31"], paid: [3.36, "2026-12-30"], count: 798,
    holdings: [["Government of Canada bond, due Sep 2030", 3.41], ["Government of Canada bond, due Mar 2031", 3.4], ["Government of Canada bond, due Sep 2031", 3.3], ["Government of Canada bond, due Mar 2030", 2.61], ["Government of Canada bond, due Mar 2029", 2.5]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239491/ishares-canadian-short-term-bond-index-etf"], checked: "2027-01-01",
  },
  "TSX:XSH": {
    money: "CAD", fee: 0.1, size: [3291669322, "2026-12-31"], paid: [4.34, "2026-12-30"], count: 674,
    holdings: [["Toronto-Dominion Bank bond, due Dec 2032", 0.88], ["Bank of Nova Scotia bond, due Jan 2032", 0.85], ["Royal Bank of Canada bond, due Dec 2031", 0.83], ["Canadian Imperial Bank of Commerce bond, due Jan 2032", 0.74], ["Toronto-Dominion Bank bond, due Jan 2032", 0.72]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239492/ishares-canadian-short-term-corporate-maple-bond-index-etf"], checked: "2027-01-01",
  },
  "TSX:XIT": {
    money: "CAD", fee: 0.61, size: [781750726, "2026-12-31"], paid: [0, "2026-12-30"], count: 17,
    holdings: [["Constellation Software", 25.0], ["Shopify", 24.56], ["Celestica", 18.33], ["CGI", 10.16], ["BlackBerry", 5.44]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239841/ishares-sptsx-capped-information-technology-index-etf"], checked: "2027-01-01",
  },
  "TSX:XBM": {
    money: "CAD", fee: 0.6, size: [457817736, "2026-12-31"], paid: [1.53, "2026-12-30"], count: 53,
    holdings: [["Freeport-McMoRan", 10.62], ["BHP", 9.95], ["Rio Tinto", 9.7], ["Teck Resources", 9.03], ["First Quantum Minerals", 7.42]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239847/ishares-sptsx-global-base-metals-index-etf"], checked: "2027-01-01",
  },
  "TSX:SVR": {
    money: "CAD", fee: 0.66, size: [323691053, "2026-12-31"],
    holds: "Silver bars",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/272952/ishares-silver-bullion-etf"], checked: "2027-01-01",
  },
  "TSX:XHAK": {
    money: "CAD", fee: 0.43, size: [63735810, "2026-12-31"], paid: [0.03, "2026-12-30"], count: 39,
    holdings: [["Rubrik", 4.93], ["BlackBerry", 4.81], ["SentinelOne", 4.43], ["Fortinet", 4.29], ["Netskope", 4.25]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/327371/ishares-cybersecurity-and-tech-index-etf"], checked: "2027-01-01",
  },
  "AMEX:IWF": {
    money: "USD", fee: 0.18, size: [117754000000, "2026-12-31"], paid: [0.97, "2026-11-30"], count: 380,
    holdings: [["Nvidia", 10.24], ["Apple", 8.56], ["Broadcom", 5.88], ["Microsoft", 5.52], ["Alphabet (Google), class A", 5.28]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239706/ishares-russell-1000-growth-etf"], checked: "2027-01-01",
  },
  "AMEX:IEMG": {
    money: "USD", fee: 0.09, size: [139932000000, "2026-12-31"], paid: [2.46, "2026-11-30"], count: 2782,
    holdings: [["Taiwan Semiconductor Manufacturing", 13.41], ["Samsung Electronics", 5.12], ["SK Hynix", 3.96], ["Tencent", 2.29], ["Alibaba", 1.5]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/244050/ishares-core-msci-emerging-markets-etf"], checked: "2027-01-01",
  },
  "NASDAQ:ACWI": {
    money: "USD", fee: 0.3, size: [34475000000, "2026-12-31"], paid: [1.48, "2026-11-30"], count: 2126,
    holdings: [["Apple", 5.09], ["Microsoft", 3.34], ["Nvidia", 3.2], ["Amazon", 2.71], ["Broadcom", 1.82]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239600/ishares-msci-acwi-etf"], checked: "2027-01-01",
  },
  "AMEX:IDEV": {
    money: "USD", fee: 0.04, size: [34859000000, "2026-12-31"], paid: [3.29, "2026-11-30"], count: 2258,
    holdings: [["ASML", 1.93], ["Roche", 1.2], ["Shell", 1.03], ["Novartis", 1.0], ["AstraZeneca", 0.97]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/286762/ishares-core-msci-international-developed-markets-etf"], checked: "2027-01-01",
  },
  "NASDAQ:IXUS": {
    money: "USD", fee: 0.07, size: [57385000000, "2026-12-31"], paid: [3.1, "2026-11-30"], count: 4529,
    holdings: [["Taiwan Semiconductor Manufacturing", 4.06], ["Samsung Electronics", 1.58], ["ASML", 1.35], ["SK Hynix", 1.22], ["Roche", 0.84]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/244048/ishares-core-msci-total-international-stock-etf"], checked: "2027-01-01",
  },
  "AMEX:HDV": {
    money: "USD", fee: 0.08, size: [16877000000, "2026-12-31"], paid: [3.36, "2026-11-30"], count: 75,
    holdings: [["ExxonMobil", 9.3], ["Chevron", 7.11], ["AbbVie", 6.49], ["Procter & Gamble", 5.2], ["Philip Morris International", 5.11]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239563/ishares-core-high-dividend-etf"], checked: "2027-01-01",
  },
  "AMEX:DGRO": {
    money: "USD", fee: 0.08, size: [44559000000, "2026-12-31"], paid: [1.87, "2026-11-30"], count: 406,
    holdings: [["Broadcom", 3.2], ["Microsoft", 3.02], ["ExxonMobil", 2.88], ["Chevron", 2.84], ["JPMorgan Chase", 2.77]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/264623/ishares-core-dividend-growth-etf"], checked: "2027-01-01",
  },
  "NASDAQ:DVY": {
    money: "USD", fee: 0.38, size: [22255000000, "2026-12-31"], paid: [3.32, "2026-11-30"], count: 98,
    holdings: [["HP", 2.53], ["Altria", 2.5], ["Pfizer", 2.26], ["Prudential Financial", 2.14], ["Verizon", 2.02]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239500/ishares-select-dividend-etf"], checked: "2027-01-01",
  },
  "AMEX:MUB": {
    money: "USD", fee: 0.05, size: [55988000000, "2026-12-31"], paid: [3.39, "2026-12-30"], count: 8098,
    holdings: [["University of California bond, due May 2036", 0.16], ["University of Texas bond, due Aug 2036", 0.15], ["Northwest School District, Texas, bond, due Feb 2055", 0.12], ["New York State Thruway bond, due Mar 2048", 0.12], ["Oklahoma toll road bond, due Jan 2053", 0.12]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239766/ishares-national-muni-bond-etf"], checked: "2027-01-01",
  },
  "NASDAQ:IEF": {
    money: "USD", fee: 0.15, size: [44278000000, "2026-12-31"], paid: [4.15, "2026-12-30"], count: 14,
    holdings: [["US government bond, due May 2036", 9.25], ["US government bond, due Nov 2035", 9.19], ["US government bond, due Aug 2036", 9.17], ["US government bond, due Feb 2036", 9.16], ["US government bond, due Feb 2035", 8.92]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239456/ishares-7-10-year-treasury-bond-etf"], checked: "2027-01-01",
  },
  "CBOE:USHY": {
    money: "USD", fee: 0.08, size: [28526000000, "2026-12-31"], paid: [7.27, "2026-12-30"], count: 1880,
    holdings: [["1261229 BC Ltd. bond, due Apr 2032", 0.5], ["Skydance Corporation bond, due Oct 2031", 0.4], ["EchoStar bond, due Nov 2029", 0.36], ["Meridian Arc Holdco bond, due Apr 2031", 0.35], ["Quikrete Holdings bond, due Mar 2032", 0.3]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/291299/ishares-broad-usd-high-yield-corporate-bond-etf"], checked: "2027-01-01",
  },
  "NASDAQ:EMB": {
    money: "USD", fee: 0.39, size: [11385000000, "2026-12-31"], paid: [5.66, "2026-12-30"], count: 609,
    holdings: [["Argentina government bond, due Jul 2035", 1.08], ["Ecuador government bond, due Jul 2035", 0.8], ["Argentina government bond, due Jul 2030", 0.65], ["Argentina government bond, due Jan 2038", 0.65], ["Ghana government bond, due Jul 2035", 0.58]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239572/ishares-j-p-morgan-usd-emerging-markets-bond-etf"], checked: "2027-01-01",
  },
  "CBOE:IGV": {
    money: "USD", fee: 0.38, size: [12955000000, "2026-12-31"], paid: [0.02, "2026-11-30"], count: 108,
    holdings: [["Palo Alto Networks", 9.4], ["Palantir", 9.26], ["CrowdStrike", 9.05], ["Microsoft", 8.27], ["Oracle", 8.17]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf"], checked: "2027-01-01",
  },
  "AMEX:IYW": {
    money: "USD", fee: 0.37, size: [22188000000, "2026-12-31"], paid: [0.11, "2026-11-30"], count: 153,
    holdings: [["Apple", 18.19], ["Microsoft", 12.73], ["Nvidia", 11.82], ["Broadcom", 3.98], ["Meta", 3.63]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239522/ishares-u-s-technology-etf"], checked: "2027-01-01",
  },
  "AMEX:BAI": {
    money: "USD", fee: 0.55, size: [11582000000, "2026-12-31"], paid: [1.68, "2026-11-30"], count: 65,
    holdings: [["Anthropic", 7.4], ["Broadcom", 6.95], ["Advanced Micro Devices", 5.56], ["Space Exploration Technologies (SpaceX)", 4.22], ["Micron Technology", 4.14]], held: "2026-12-30",
    note: "The yearly fee includes a discount that can end. Without it, the fee is 0.65%.",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/339081/ishares-a-i-innovation-and-tech-active-etf"], checked: "2027-01-01",
  },
  "AMEX:REET": {
    money: "USD", fee: 0.14, size: [4834000000, "2026-12-31"], paid: [3.49, "2026-11-30"], count: 310,
    holdings: [["Welltower", 10.54], ["Prologis", 6.75], ["Equinix", 5.76], ["Simon Property Group", 3.89], ["Digital Realty", 3.54]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/268752/ishares-global-reit-etf"], checked: "2027-01-01",
  },
  "AMEX:USRT": {
    money: "USD", fee: 0.08, size: [4317000000, "2026-12-31"], paid: [2.71, "2026-11-30"], count: 121,
    holdings: [["Welltower", 13.95], ["Prologis", 8.91], ["Equinix", 4.75], ["Digital Realty", 4.07], ["Simon Property Group", 3.95]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239544/ishares-core-u-s-reit-etf"], checked: "2027-01-01",
  },
  "CBOE:ICF": {
    money: "USD", fee: 0.32, size: [2025000000, "2026-12-31"], paid: [2.6, "2026-11-30"], count: 30,
    holdings: [["Welltower", 8.34], ["Equinix", 8.24], ["Prologis", 8.01], ["American Tower", 7.86], ["Simon Property Group", 6.09]], held: "2026-12-31",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239482/ishares-select-u-s-reit-etf"], checked: "2027-01-01",
  },
  "AMEX:REZ": {
    money: "USD", fee: 0.48, size: [880000000, "2026-12-31"], paid: [2.06, "2026-11-30"], count: 37,
    holdings: [["Welltower", 23.05], ["Public Storage", 7.76], ["Vivmark Residential", 7.42], ["Ventas", 6.9], ["Extra Space Storage", 4.34]], held: "2026-12-30",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239545/ishares-residential-and-multisector-real-estate-etf"], checked: "2027-01-01",
  },
  "AMEX:IAU": {
    money: "USD", fee: 0.25, size: [52167000000, "2026-12-31"],
    holds: "Gold bars",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239561/ishares-gold-trust"], checked: "2027-01-01",
  },
  "TSX:VCN": {
    money: "CAD", fee: 0.05, size: [18565716523, "2026-12-31"], paid: [2.07, "2026-11-30"], count: 223,
    holdings: [["Royal Bank of Canada", 7.65], ["Toronto-Dominion Bank", 5.55], ["Shopify", 4.88], ["Bank of Montreal", 3.26], ["Enbridge", 3.07]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9561/vanguard-ftse-canada-all-cap-index-etf"], checked: "2027-01-01",
  },
  "TSX:VCE": {
    money: "CAD", fee: 0.05, size: [3943915287, "2026-12-31"], paid: [2.14, "2026-11-30"], count: 88,
    holdings: [["Royal Bank of Canada", 8.53], ["Toronto-Dominion Bank", 6.19], ["Shopify", 5.45], ["Bank of Montreal", 3.64], ["Enbridge", 3.43]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9554/vanguard-ftse-canada-index-etf"], checked: "2027-01-01",
  },
  "TSX:VSP": {
    money: "CAD", fee: 0.08, size: [6331610990, "2026-12-31"], paid: [0.91, "2026-11-30"], count: 506,
    holdings: [["Apple", 8.34], ["Nvidia", 5.96], ["Microsoft", 5.84], ["Amazon", 4.1], ["Alphabet (Google), class A", 2.8]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9562/vanguard-sp-500-index-etf-cad-hedged"], checked: "2027-01-01",
  },
  "TSX:VUN": {
    money: "CAD", fee: 0.16, size: [20761432889, "2026-12-31"], paid: [0.79, "2026-11-30"], count: 3486,
    holdings: [["Apple", 7.3], ["Microsoft", 5.11], ["Nvidia", 4.93], ["Amazon", 3.55], ["Alphabet (Google), class A", 2.45]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9557/vanguard-us-total-market-index-etf"], checked: "2027-01-01",
  },
  "TSX:VIU": {
    money: "CAD", fee: 0.21, size: [11866918716, "2026-12-31"], paid: [2.32, "2026-11-30"], count: 3660,
    holdings: [["Samsung Electronics", 2.47], ["SK Hynix", 1.98], ["ASML", 1.89], ["Roche", 1.24], ["HSBC", 1.04]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9569/vanguard-ftse-developed-all-cap-ex-north-america-index-etf"], checked: "2027-01-01",
  },
  "TSX:VXC": {
    money: "CAD", fee: 0.21, size: [3638969263, "2026-12-31"], paid: [1.2, "2026-11-30"], count: 11827,
    holdings: [["Apple", 4.82], ["Microsoft", 3.37], ["Nvidia", 3.26], ["Amazon", 2.34], ["Alphabet (Google), class A", 1.61]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9548/vanguard-ftse-global-all-cap-ex-canada-index-etf"], checked: "2027-01-01",
  },
  "TSX:VEE": {
    money: "CAD", fee: 0.24, size: [4370891740, "2026-12-31"], paid: [1.66, "2026-11-30"], count: 6482,
    holdings: [["Taiwan Semiconductor Manufacturing", 14.88], ["Tencent", 2.5], ["Alibaba", 1.85], ["MediaTek", 1.58], ["China Construction Bank", 1.01]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9556/vanguard-ftse-emerging-markets-all-cap-index-etf"], checked: "2027-01-01",
  },
  "TSX:VIDY": {
    money: "CAD", fee: 0.31, size: [2361071386, "2026-12-31"], paid: [2.93, "2026-11-30"], count: 594,
    holdings: [["Roche", 2.76], ["HSBC", 2.3], ["Shell", 2.3], ["Novartis", 2.28], ["Nestlé", 2.17]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9742/vanguard-ftse-developed-ex-north-america-high-dividend-yield-index-etf"], checked: "2027-01-01",
  },
  "TSX:VGG": {
    money: "CAD", fee: 0.29, size: [2731735794, "2026-12-31"], paid: [1.01, "2026-11-30"], count: 333,
    holdings: [["Apple", 4.94], ["Eli Lilly", 4.7], ["Microsoft", 4.43], ["Broadcom", 3.78], ["JPMorgan Chase", 3.61]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9566/vanguard-us-dividend-appreciation-index-etf"], checked: "2027-01-01",
  },
  "TSX:VSC": {
    money: "CAD", fee: 0.1, size: [1751091200, "2026-12-31"], paid: [3.79, "2026-11-30"],
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/bond/9565/vanguard-canadian-short-term-corporate-bond-index-etf"], checked: "2027-01-01",
  },
  "TSX:VSB": {
    money: "CAD", fee: 0.1, size: [1982143020, "2026-12-31"], paid: [2.99, "2026-11-30"],
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/bond/9553/vanguard-canadian-short-term-bond-index-etf"], checked: "2027-01-01",
  },
  "TSX:VRE": {
    money: "CAD", fee: 0.32, size: [258027000, "2026-12-31"], paid: [2.99, "2026-11-30"], count: 18,
    holdings: [["FirstService", 13.3], ["Chartwell Retirement Residences", 9.82], ["RioCan", 8.98], ["Colliers", 8.45], ["Granite", 7.67]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9559/vanguard-ftse-canadian-capped-reit-index-etf"], checked: "2027-01-01",
  },
  "AMEX:VUG": {
    money: "USD", fee: 0.03, size: [215100000000, "2026-11-30"], count: 135,
    holdings: [["Nvidia", 13.5], ["Apple", 12.5], ["Microsoft", 9.7], ["Alphabet (Google)", 9.2], ["Broadcom", 4.3]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vug"], checked: "2027-01-01",
  },
  "AMEX:VEA": {
    money: "USD", fee: 0.03, size: [223500000000, "2026-11-30"], count: 3903,
    holdings: [["Samsung Electronics", 3.2], ["SK Hynix", 2.3], ["ASML", 2.2], ["HSBC", 1.1], ["Roche", 0.9]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vea"], checked: "2027-01-01",
  },
  "AMEX:VWO": {
    money: "USD", fee: 0.06, size: [117300000000, "2026-11-30"], count: 6507,
    holdings: [["Taiwan Semiconductor Manufacturing", 16.4], ["Tencent", 2.9], ["Alibaba", 2.2], ["MediaTek", 1.9], ["Delta Electronics", 1.0]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vwo"], checked: "2027-01-01",
  },
  "NASDAQ:VXUS": {
    money: "USD", fee: 0.05, size: [159400000000, "2026-11-30"], count: 8901,
    holdings: [["Taiwan Semiconductor Manufacturing", 4.3], ["Samsung Electronics", 2.3], ["SK Hynix", 1.7], ["ASML", 1.6], ["Tencent", 0.8]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vxus"], checked: "2027-01-01",
  },
  "AMEX:VT": {
    money: "USD", fee: 0.06, size: [82600000000, "2026-11-30"], count: 10185,
    holdings: [["Nvidia", 4.6], ["Apple", 4.1], ["Microsoft", 3.3], ["Alphabet (Google)", 3.1], ["Amazon", 2.1]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vt"], checked: "2027-01-01",
  },
  "NASDAQ:VYMI": {
    money: "USD", fee: 0.07, size: [21600000000, "2026-11-30"], count: 1502,
    holdings: [["HSBC", 1.8], ["Roche", 1.6], ["Shell", 1.5], ["Royal Bank of Canada", 1.5], ["Novartis", 1.4]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vymi"], checked: "2027-01-01",
  },
  "AMEX:VGT": {
    money: "USD", fee: 0.09, size: [133000000000, "2026-11-30"], count: 318,
    holdings: [["Nvidia", 17.6], ["Apple", 15.9], ["Microsoft", 11.2], ["Micron Technology", 4.5], ["Broadcom", 4.1]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vgt"], checked: "2027-01-01",
  },
  "NASDAQ:VNQI": {
    money: "USD", fee: 0.12, size: [3300000000, "2026-11-30"], count: 729,
    holdings: [["Goodman Group", 3.9], ["Mitsubishi Estate", 2.8], ["Mitsui Fudosan", 2.6], ["Sun Hung Kai Properties", 2.1], ["Emaar Properties", 2.0]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vnqi"], checked: "2027-01-01",
  },
  "AMEX:VTEB": {
    money: "USD", fee: 0.03, size: [53700000000, "2026-11-30"], count: 11154,
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vteb"], checked: "2027-01-01",
  },
  "NASDAQ:VCIT": {
    money: "USD", fee: 0.03, size: [68900000000, "2026-11-30"], count: 2342,
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vcit"], checked: "2027-01-01",
  },
  "NASDAQ:VCSH": {
    money: "USD", fee: 0.03, size: [46200000000, "2026-11-30"], count: 3065,
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vcsh"], checked: "2027-01-01",
  },
  "TSX:ZLB": {
    money: "CAD", fee: 0.39, size: [6286400000, "2026-11-30"], pace: [1.77, "2026-11-30"], count: 49,
    holdings: [["Fortis", 4.43], ["Great-West Lifeco", 4.31], ["Loblaw", 4.3], ["Emera", 3.86], ["Empire", 3.68]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO-Low-Volatility-Canadian-Equity-ETF-Factsheet-ZLB.pdf"], checked: "2027-01-01",
  },
  "TSX:ZIU": {
    money: "CAD", fee: 0.14, size: [295120000, "2026-11-30"], pace: [2.11, "2026-11-30"], count: 60,
    holdings: [["Royal Bank of Canada", 9.22], ["Toronto-Dominion Bank", 6.75], ["Shopify", 5.86], ["Bank of Montreal", 3.94], ["Enbridge", 3.74]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20S&PTSX_60_Index%20ETF_Factsheet_EN_ZIU.pdf"], checked: "2027-01-01",
  },
  "TSX:ZNQ": {
    money: "CAD", fee: 0.39, size: [2453790000, "2026-11-30"], pace: [0.22, "2026-11-30"], count: 101,
    holdings: [["Apple", 8.83], ["Nvidia", 6.28], ["Microsoft", 6.18], ["Amazon", 4.77], ["Tesla", 3.71]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20NASDAQ%20100%20Equity%20Index%20ETF_Factsheet_EN_ZNQ.pdf"], checked: "2027-01-01",
  },
  "TSX:ZEQT": {
    money: "CAD", fee: 0.18, size: [1209340000, "2026-11-30"], pace: [1.32, "2026-11-30"], count: 6,
    holdings: [["BMO S&P 500 Index ETF", 46.3], ["BMO S&P/TSX Capped Composite Index ETF", 24.9], ["BMO MSCI EAFE Index ETF", 16.36], ["BMO MSCI Emerging Markets Index ETF", 8.71], ["BMO S&P US Mid Cap Index ETF", 2.52]], held: "2026-11-30",
    note: "This fund owns other BMO funds, and each of those owns many companies.",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20All-Equity%20ETF_Factsheet_EN_ZEQT.pdf"], checked: "2027-01-01",
  },
  "TSX:ZDV": {
    money: "CAD", fee: 0.39, size: [1907720000, "2026-11-30"], pace: [2.74, "2026-11-30"], count: 63,
    holdings: [["Royal Bank of Canada", 8.24], ["Toronto-Dominion Bank", 7.0], ["Bank of Nova Scotia", 4.73], ["Canadian Natural Resources", 4.42], ["Enbridge", 4.18]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Canadian%20Dividend%20ETF_Factsheet_EN_ZDV.pdf"], checked: "2027-01-01",
  },
  "TSX:ZCS": {
    money: "CAD", fee: 0.11, size: [5002480000, "2026-11-30"], pace: [4.1, "2026-11-30"], count: 657,
    holdings: [["Bank of Nova Scotia bond, due Jan 2031", 0.97], ["Royal Bank of Canada bond, due Dec 2030", 0.95], ["Toronto-Dominion Bank bond, due Sep 2031", 0.87], ["Toronto-Dominion Bank bond, due Jan 2031", 0.79], ["Bank of Nova Scotia bond, due Jun 2030", 0.77]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Short%20Corporate%20Bond%20Index%20ETF_Factsheet_EN_ZCS.pdf"], checked: "2027-01-01",
  },
  "TSX:ZGD": {
    money: "CAD", fee: 0.6, size: [288560000, "2026-11-30"], pace: [0.23, "2026-11-30"], count: 52,
    holdings: [["Franco-Nevada", 2.51], ["Royal Gold", 2.48], ["Torex Resources", 2.46], ["OR Royalties", 2.4], ["Lundin Gold", 2.34]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Equal%20Weight%20Global%20Gold%20Index%20ETF_Factsheet_EN_ZGD.pdf"], checked: "2027-01-01",
  },
  "TSX:ZMT": {
    money: "CAD", fee: 0.61, size: [56570000, "2026-11-30"], pace: [0.25, "2026-11-30"], count: 43,
    holdings: [["ATI", 3.31], ["Compass Minerals", 3.29], ["Amerigo Resources", 3.24], ["Mueller Industries", 3.18], ["BHP", 3.03]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Equal%20Weight%20Global%20Base%20Metals%20Hedged%20to%20CAD%20Index%20ETF_Factsheet_EN_ZMT.pdf"], checked: "2027-01-01",
  },
  "TSX:ZXLK": {
    money: "CAD", fee: 0.21, size: [36710000, "2026-11-30"], pace: [0.26, "2026-11-30"], count: 1, through: 76,
    holdings: [["State Street Technology Select Sector SPDR ETF", 100.73]], held: "2026-11-30",
    note: "A fund can show slightly more than 100% when it owes a little cash for a short time.",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO-SPDR-Technology-Select-Sector-Index-ETF-Factsheet-ZXLK.pdf"], checked: "2027-01-01",
  },
  "TSX:ZGLH": {
    money: "CAD", fee: 0.23, size: [126520000, "2026-11-30"],
    holds: "Gold bars",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO-Gold-Bullion-Hedged-to-CAD-ETF-Factsheet-ZGLH.pdf"], checked: "2027-01-01",
  },
  "AMEX:SPYD": {
    money: "USD", fee: 0.07, size: [7458890000, "2026-12-30"], paid: [4.52, "2026-12-29"], count: 74,
    holdings: [["Accenture", 2.29], ["HP", 1.77], ["American Tower", 1.64], ["Hasbro", 1.62], ["Comcast", 1.62]], held: "2026-12-30",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-portfolio-sp-500-high-dividend-etf-spyd"], checked: "2027-01-01",
  },
  "AMEX:RWR": {
    money: "USD", fee: 0.25, size: [1863830000, "2026-12-30"], paid: [3.46, "2026-12-30"], count: 94,
    holdings: [["Welltower", 10.27], ["Prologis", 10.09], ["Equinix", 4.68], ["Vivmark Residential", 4.56], ["Ventas", 4.56]], held: "2026-12-30",
    source: ["State Street", "https://www.ssga.com/us/en/individual/etfs/state-street-spdr-dow-jones-reit-etf-rwr"], checked: "2027-01-01",
  },
  "AMEX:RWO": {
    money: "USD", fee: 0.5, size: [1279150000, "2026-12-30"], paid: [3.25, "2026-12-29"], count: 220,
    holdings: [["Welltower", 11.3], ["Prologis", 7.25], ["Equinix", 6.21], ["Simon Property Group", 4.22], ["Digital Realty", 3.6]], held: "2026-12-30",
    source: ["State Street", "https://www.ssga.com/us/en/individual/etfs/state-street-spdr-dow-jones-global-real-estate-etf-rwo"], checked: "2027-01-01",
  },
  "AMEX:XME": {
    money: "USD", fee: 0.35, size: [3227100000, "2026-12-30"], paid: [0.48, "2026-12-30"], count: 34,
    holdings: [["Cleveland-Cliffs", 5.83], ["MP Materials", 5.3], ["Nucor", 5.09], ["Warrior Met Coal", 5.03], ["Reliance", 4.91]], held: "2026-12-30",
    source: ["State Street", "https://www.ssga.com/us/en/individual/etfs/state-street-spdr-sp-metals-mining-etf-xme"], checked: "2027-01-01",
  },
  "AMEX:GLDM": {
    money: "USD", fee: 0.1, size: [27445650000, "2026-12-31"],
    holds: "Gold bars",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/spdr-gold-minishares-trust-gldm"], checked: "2027-01-01",
  },
  "AMEX:SCHF": {
    money: "USD", fee: 0.03, size: [66954408033, "2026-12-30"], paid: [3.24, "2026-11-30"], count: 1438,
    holdings: [["Samsung Electronics", 2.21], ["ASML", 1.92], ["SK Hynix", 1.7], ["Roche", 1.2], ["Shell", 1.02]], held: "2026-12-30",
    source: ["Schwab Asset Management", "https://www.schwabassetmanagement.com/products/schf"], checked: "2027-01-01",
  },
  "AMEX:SCHH": {
    money: "USD", fee: 0.07, size: [12556548898, "2026-12-31"], paid: [2.91, "2026-11-30"], count: 119,
    holdings: [["Welltower", 10.53], ["Prologis", 8.24], ["American Tower", 4.84], ["Equinix", 4.7], ["Digital Realty", 4.34]], held: "2026-12-31",
    source: ["Schwab Asset Management", "https://www.schwabassetmanagement.com/products/schh"], checked: "2027-01-01",
  },
  "TSX:HXCN": {
    money: "CAD", fee: 0.05, size: [2872410022, "2026-12-31"],
    holdings: [["Royal Bank of Canada", 7.49], ["Toronto-Dominion Bank", 5.48], ["Shopify", 4.76], ["Bank of Montreal", 3.2], ["Enbridge", 3.04]], held: "2026-11-30",
    note: "This fund follows its index through contracts with banks. The contracts can cost up to 0.20% a year on top of the fee.",
    source: ["Global X", "https://www.globalx.ca/product/hxcn"], checked: "2027-01-01",
  },
  "TSX:CNDX": {
    money: "CAD", fee: 0.1, size: [1098978523, "2026-12-31"], paid: [2.2, "2026-09-30"],
    holdings: [["Royal Bank of Canada", 8.82], ["Shopify", 7.39], ["Toronto-Dominion Bank", 6.27], ["Enbridge", 3.84], ["Bank of Montreal", 3.59]], held: "2026-12-31",
    note: "The yearly fee includes a discount that can end. Without it, the fee would be higher.",
    source: ["Global X", "https://www.globalx.ca/product/cndx"], checked: "2027-01-01",
  },
  "TSX:HXS": {
    money: "CAD", fee: 0.11, size: [7401258418, "2026-12-30"],
    holdings: [["Apple", 8.16], ["Nvidia", 5.83], ["Microsoft", 5.72], ["Alphabet (Google)", 4.93], ["Amazon", 4.01]], held: "2026-11-30",
    note: "This fund follows its index through contracts with banks. The contracts can cost up to 0.50% a year on top of the fee.",
    source: ["Global X", "https://www.globalx.ca/product/hxs"], checked: "2027-01-01",
  },
  "TSX:HULC": {
    money: "CAD", fee: 0.09, size: [827312324, "2026-12-31"],
    holdings: [["Apple", 7.67], ["Microsoft", 5.3], ["Nvidia", 4.94], ["Alphabet (Google)", 4.85], ["Amazon", 4.12]], held: "2026-12-31",
    source: ["Global X", "https://www.globalx.ca/product/hulc"], checked: "2027-01-01",
  },
  "TSX:HBB": {
    money: "CAD", fee: 0.1, size: [3419426943, "2026-12-30"],
    holdings: [["Government of Canada bond, due Sep 2030", 1.54], ["Government of Canada bond, due Dec 2035", 1.54], ["Government of Canada bond, due Mar 2031", 1.53], ["Government of Canada bond, due Jun 2030", 1.53], ["Government of Canada bond, due Jun 2036", 1.48]], held: "2026-11-30",
    note: "This fund follows its index through contracts with banks. The contracts can cost up to 0.30% a year on top of the fee.",
    source: ["Global X", "https://www.globalx.ca/product/hbb"], checked: "2027-01-01",
  },
  "TSX:HUZ": {
    money: "CAD", fee: 0.85, size: [34396161, "2026-12-31"],
    holds: "Contracts on the price of silver",
    source: ["Global X", "https://www.globalx.ca/product/huz"], checked: "2027-01-01",
  },
  "AMEX:GDXJ": {
    money: "USD", fee: 0.52, size: [6700000000, "2026-12-31"], paid: [0.04, "2026-12-31"], count: 159,
    holdings: [["Alamos Gold", 6.54], ["Coeur Mining", 6.49], ["Equinox Gold", 5.83], ["Endeavour Mining", 5.71], ["IAMGOLD", 4.92]], held: "2026-12-30",
    source: ["VanEck", "https://www.vaneck.com/us/en/investments/junior-gold-miners-etf-gdxj/"], checked: "2027-01-01",
  },
  "NASDAQ:RDVY": {
    money: "USD", fee: 0.47, size: [24311085860, "2026-12-31"], paid: [1.01, "2026-12-31"], count: 71,
    holdings: [["Regeneron", 2.78], ["Automatic Data Processing", 2.61], ["Visa", 2.52], ["Veralto", 2.48], ["Accenture", 2.4]], held: "2026-12-31",
    source: ["First Trust", "https://www.ftportfolios.com/Retail/Etf/EtfSummary.aspx?Ticker=RDVY"], checked: "2027-01-01",
  },
  "NASDAQ:QTEC": {
    money: "USD", fee: 0.55, size: [3646129142, "2026-12-24"], count: 46,
    holdings: [["Anthropic", 3.12], ["Fortinet", 2.96], ["Shopify", 2.78], ["Palo Alto Networks", 2.62], ["AppLovin", 2.61]], held: "2026-12-24",
    source: ["First Trust", "https://www.ftportfolios.com/Retail/Etf/EtfSummary.aspx?Ticker=QTEC"], checked: "2026-12-28",
  },
  "AMEX:FRI": {
    money: "USD", fee: 0.5, size: [238274870, "2026-12-31"], paid: [2.46, "2026-12-31"], count: 125,
    holdings: [["Welltower", 13.86], ["Prologis", 8.93], ["Equinix", 4.76], ["Simon Property Group", 4.6], ["Digital Realty", 4.43]], held: "2026-12-31",
    source: ["First Trust", "https://www.ftportfolios.com/Retail/Etf/EtfSummary.aspx?Ticker=FRI"], checked: "2027-01-01",
  },
  "CBOE:NOBL": {
    money: "USD", fee: 0.35, size: [11931780239, null], paid: [1.94, "2026-11-30"], count: 70,
    holdings: [["Pentair", 1.77], ["Clorox", 1.75], ["McDonald's", 1.69], ["Roper Technologies", 1.65], ["IBM", 1.64]], held: "2026-12-30",
    source: ["ProShares", "https://www.proshares.com/our-etfs/strategic/nobl"], checked: "2027-01-01",
  },
  "AMEX:HACK": {
    money: "USD", fee: 0.6, size: [5363012994, "2026-12-31"], count: 24,
    holdings: [["Broadcom", 7.57], ["Cisco", 6.96], ["Palo Alto Networks", 6.34], ["Fortinet", 5.96], ["CrowdStrike", 5.43]], held: null,
    source: ["Amplify ETFs", "https://amplifyetfs.com/hack/"], checked: "2027-01-01",
  },
  "TSX:KILO": {
    money: "CAD", fee: 0.23,
    holds: "Gold bars",
    source: ["Purpose Investments", "https://www.purposeinvest.com/funds/purpose-gold-bullion-fund"], checked: "2027-01-01",
  },
  "TSX:MNT": {
    money: "CAD", fee: 0.35, size: [999259051, "2026-12-31"],
    holds: "Gold kept by the Royal Canadian Mint",
    source: ["Royal Canadian Mint", "https://www.reserves.mint.ca/tsx_gold/investors/net-asset-value/"], checked: "2027-01-01",
  },
  "CBOE:LVHI": {
    money: "USD", fee: 0.4, size: [5890000000, "2026-09-30"], count: 198,
    holdings: [["Shell", 2.62], ["Suncor Energy", 2.4], ["Canadian Natural Resources", 2.37], ["Bank of Nova Scotia", 2.29], ["BHP", 2.27]], held: "2026-09-30",
    source: ["Franklin Templeton", "https://www.franklintempleton.com/forms-literature/download/91481-FF"], checked: "2027-01-01",
  },
  "AMEX:FLCA": {
    money: "USD", fee: 0.09, size: [824930000, "2026-09-30"], count: 94,
    holdings: [["Royal Bank of Canada", 8.93], ["Toronto-Dominion Bank", 6.28], ["Shopify", 5.89], ["Bank of Montreal", 3.83], ["Bank of Nova Scotia", 3.64]], held: "2026-09-30",
    source: ["Franklin Templeton", "https://www.franklintempleton.com/forms-literature/download/FLCA-FF"], checked: "2027-01-01",
  },
  "TSX:TTP": {
    money: "CAD", fee: 0.05, size: [6702880000, null], count: 332,
    holdings: [["Royal Bank of Canada", 7.19], ["Shopify", 5.77], ["Toronto-Dominion Bank", 5.14], ["Enbridge", 3.12], ["Bank of Montreal", 2.93]], held: null,
    source: ["TD", "https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=6901&fundname=TD-Canadian-Equity-Index-ETF"], checked: "2027-01-01",
  },
  "TSX:TQCD": {
    money: "CAD", fee: 0.39, size: [3865610000, null], count: 91,
    holdings: [["Royal Bank of Canada", 4.9], ["Manulife Financial", 4.71], ["National Bank of Canada", 3.87], ["Bank of Montreal", 3.81], ["Canadian Imperial Bank of Commerce", 3.64]], held: null,
    source: ["TD", "https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=7130"], checked: "2027-01-01",
  },
  "TSX:TQGD": {
    money: "CAD", fee: 0.44, size: [1125550000, null], count: 222,
    holdings: [["Apple", 5.31], ["Nvidia", 4.61], ["Microsoft", 2.93], ["HP", 2.1], ["Altria", 2.06]], held: null,
    source: ["TD", "https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=7131&fundname=TD-Q-Global-Dividend-ETF"], checked: "2027-01-01",
  },
  "TSX:TDB": {
    money: "CAD", fee: 0.08, size: [4541670000, null], count: 1620,
    holdings: [["Government of Canada bond (no date given)", 1.62], ["Government of Canada bond, due Sep 2030", 1.54], ["Government of Canada bond, due Dec 2036", 1.37], ["Government of Canada bond, due Jun 2031", 1.35], ["Government of Canada bond, due Dec 2031", 1.34]], held: null,
    source: ["TD", "https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=6900&fundname=TD-Canadian-Aggregate-Bond-Index-ETF"], checked: "2027-01-01",
  },
  "TSX:WXM": {
    money: "CAD", fee: 0.65, size: [1000000000, "2026-12-31"],
    holdings: [["Kinaxis", 4.87], ["Aritzia", 4.64], ["Bird Construction", 4.07], ["CES Energy Solutions", 4.03], ["CCL Industries", 3.99]], held: "2026-11-30",
    source: ["CI Global Asset Management", "https://funds.cifinancial.com/en/create-html-for-pdf.html?series_id=14128"], checked: "2027-01-01",
  },
  "TSX:FXM": {
    money: "CAD", fee: 0.64, size: [530700000, "2026-12-31"],
    holdings: [["ATCO", 4.14], ["Fairfax Financial", 4.09], ["Canadian Tire", 4.07], ["CGI", 3.96], ["Methanex", 3.84]], held: "2026-11-30",
    source: ["CI Global Asset Management", "https://funds.cifinancial.com/en/create-html-for-pdf.html?series_id=14127"], checked: "2027-01-01",
  },
  "TSX:CIAI": {
    money: "CAD", fee: 0.76, size: [951700000, "2026-12-31"],
    holdings: [["Meta", 10.03], ["Amazon", 8.31], ["Broadcom", 7.76], ["Nvidia", 7.55], ["Microsoft", 6.41]], held: "2026-11-30",
    source: ["CI Global Asset Management", "https://funds.cifinancial.com/en/create-html-for-pdf.html?series_id=40725"], checked: "2027-01-01",
  },
  "TSX:QQC": {
    money: "CAD", fee: 0.21, size: [4200000000, "2026-11-30"], count: 1, through: 101,
    holdings: [["Invesco NASDAQ 100 ETF", 99.96]], held: "2026-11-30",
    source: ["CI Global Asset Management", "https://funds.cifinancial.com/en/create-html-for-pdf.html?series_id=49756"], checked: "2027-01-01",
  },
  "TSX:VALT": {
    money: "CAD", fee: 0.18, size: [240700000, "2026-12-31"],
    holds: "Gold bars",
    source: ["CI Global Asset Management", "https://funds.cifinancial.com/en/create-html-for-pdf.html?series_id=14187"], checked: "2027-01-01",
  },
  "TSX:FCCV": {
    money: "CAD", fee: 0.38, size: [1432000000, "2026-12-31"], count: 66,
    note: "The yearly fee includes a discount that can end. Without it, the fee would be higher.",
    source: ["Fidelity Canada", "https://www.fidelity.ca/en/products/etfs/fccv/"], checked: "2027-01-01",
  },
  "TSX:CDIV": {
    money: "CAD", fee: 0.28, size: [2160000000, null], paid: [2.48, null], count: 54,
    holdings: [["Toronto-Dominion Bank", 5.25], ["Canadian National Railway", 4.21], ["Enbridge", 4.05], ["Manulife Financial", 3.95], ["Canadian Imperial Bank of Commerce", 3.8]], held: "2026-11-30",
    source: ["Manulife", "https://funds.manulife.ca/assets/static/etf-profiles-kyp/CDIV-a-en-US.pdf"], checked: "2027-01-01",
  },
  "TSX:DMEC": {
    money: "CAD", fee: 0.06, size: [2680918097, "2026-11-30"], count: 342,
    holdings: [["Royal Bank of Canada", 7.5], ["Toronto-Dominion Bank", 5.51], ["Shopify", 4.75], ["Bank of Montreal", 3.16], ["Enbridge", 3.0]], held: "2026-11-30",
    source: ["Desjardins (in French)", "https://www.fondsdesjardins.com/information/DMEC_rapport_mensuel_fr.pdf"], checked: "2027-01-01",
  },
  "TSX:RCD": {
    money: "CAD", fee: 0.43, size: [430600000, null], paid: [2.79, "2026-11-30"],
    holdings: [["Royal Bank of Canada", 7.8], ["Canadian Natural Resources", 6.0], ["Bank of Nova Scotia", 5.9], ["TC Energy", 4.8], ["Constellation Software", 4.7]], held: "2026-11-30",
    source: ["RBC", "https://www.rbcgam.com/documents/fund-pages/monthly/rcd_e.pdf"], checked: "2027-01-01",
  },
  "CBOE:DRAM": {
    money: "USD", fee: 0.65, count: 21,
    holdings: [["Micron Technology", 26.45], ["Samsung Electronics", 24.8], ["SK Hynix", 22.5], ["CXMT", 5.06], ["Seagate Technology", 4.76]], held: "2026-09-30",
    source: ["Roundhill Investments", "https://www.roundhillinvestments.com/assets/pdfs/dram_factsheet.pdf"], checked: "2027-01-01",
  },
  "TSX:QCN": {
    money: "CAD", fee: 0.04, size: [6330000000, "2026-09-30"], count: 329,
    holdings: [["Royal Bank of Canada", 7.3], ["Shopify", 5.9], ["Toronto-Dominion Bank", 5.2], ["Enbridge", 3.2], ["Bank of Montreal", 3.0]], held: "2026-12-31",
    source: ["Mackenzie Investments", "https://www.mackenzieinvestments.com/content/dam/mackenzie/en/mackenzie-fundprofiles/fundprofile-qcn-en.pdf"], checked: "2027-01-01",
  },
  "TSX:IDIV.B": {
    money: "CAD", fee: 0.4, size: [2680000000, null], paid: [2.71, null], count: 95,
    holdings: [["ASML", 2.35], ["Imperial Brands", 1.94], ["Shell", 1.94], ["TotalEnergies", 1.93], ["AIB Group", 1.91]], held: "2026-11-30",
    source: ["Manulife", "https://funds.manulife.ca/en-US/etfs/IDIV.B/pdf"], checked: "2027-01-01",
  },
  "AMEX:FTEC": {
    money: "USD", fee: 0.084, size: [22147700000, "2026-09-30"], count: 295,
    holdings: [["Nvidia", 17.6], ["Apple", 15.94], ["Microsoft", 11.18], ["Micron Technology", 4.47], ["Broadcom", 4.12]], held: "2026-09-30",
    source: ["Fidelity", "https://institutional.fidelity.com/app/proxy/content?literatureURL=%2F9585932.PDF"], checked: "2027-01-01",
  },
  "AMEX:FREL": {
    money: "USD", fee: 0.084, size: [1349000000, "2026-09-30"], count: 126,
    holdings: [["Welltower", 9.82], ["Prologis", 7.74], ["Equinix", 5.72], ["American Tower", 4.54], ["Simon Property Group", 4.42]], held: "2026-09-30",
    source: ["Fidelity", "https://institutional.fidelity.com/app/proxy/content?literatureURL=%2F9864539.PDF"], checked: "2027-01-01",
  },
  "AMEX:CGDV": {
    money: "USD", fee: 0.33, size: [39082800000, "2026-12-30"], paid: [1.28, "2026-11-30"], count: 59,
    holdings: [["Microsoft", 5.6], ["Nvidia", 4.9], ["Broadcom", 4.9], ["Meta", 4.2], ["RTX", 3.1]], held: "2026-11-30",
    source: ["Capital Group", "https://www.capitalgroup.com/individual/investments/exchange-traded-funds/details/cgdv"], checked: "2027-01-01",
  },
  "AMEX:COPX": {
    money: "USD", fee: 0.65, size: [4650000000, "2026-12-31"], count: 41,
    holdings: [["BHP", 5.51], ["Hudbay Minerals", 5.24], ["Antofagasta", 5.2]], held: "2026-12-31",
    source: ["Global X", "https://www.globalxetfs.com/funds/copx/"], checked: "2027-01-01",
  },
  "AMEX:URA": {
    money: "USD", fee: 0.69, size: [4110000000, "2026-12-31"], count: 59,
    holdings: [["Cameco", 22.31], ["Sprott Physical Uranium Trust", 8.29], ["NexGen Energy", 6.38]], held: "2026-12-31",
    source: ["Global X", "https://www.globalxetfs.com/funds/ura/"], checked: "2027-01-01",
  },
  "NASDAQ:BUG": {
    money: "USD", fee: 0.5, size: [5100000000, "2026-12-31"], count: 33,
    holdings: [["Fortinet", 7.18], ["Cloudflare", 6.91], ["Palo Alto Networks", 6.73]], held: "2026-12-31",
    source: ["Global X", "https://www.globalxetfs.com/funds/bug/"], checked: "2027-01-01",
  },
  "AMEX:SPYM": {
    money: "USD", fee: 0.02, size: [183413600000, "2026-10-26"], paid: [1.02, "2026-10-23"], count: 505,
    holdings: [["Nvidia", 7.77], ["Apple", 7.72], ["Microsoft", 5.92], ["Amazon", 3.7], ["Alphabet (Google), class A", 2.86]], held: "2026-10-23",
    source: ["State Street", "https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-portfolio-sp-500-etf-spym"], checked: "2027-01-01",
  },
  "CBOE:BBRE": {
    money: "USD", fee: 0.11, size: [1250000000, "2026-11-30"], paid: [2.98, "2026-09-30"], count: 99,
    holdings: [["Welltower", 12.9], ["Prologis", 8.7], ["Simon Property Group", 4.5], ["Public Storage", 4.4], ["Equinix", 4.3]], held: "2026-11-30",
    source: ["J.P. Morgan", "https://am.jpmorgan.com/content/dam/jpm-am-aem/americas/us/en/literature/fact-sheet/etfs/FS-BBRE.PDF"], checked: "2027-01-01",
  },
  "AMEX:HAUZ": {
    money: "USD", fee: 0.1, size: [1017257110, "2026-09-30"], count: 411,
    holdings: [["Goodman Group", 4.31], ["Mitsubishi Estate", 3.1], ["Mitsui Fudosan", 2.82], ["Sumitomo Realty & Development", 2.11], ["Sun Hung Kai Properties", 2.02]], held: "2026-09-30",
    source: ["DWS Xtrackers", "https://etf.deutsche-am.com/download/asset/fa32af43-ccb3-4d99-8dbf-53b0c5f7a72a"], checked: "2027-01-01",
  },
  "NASDAQ:SOXQ": {
    money: "USD", fee: 0.19, count: 30,
    holdings: [["Nvidia", 11.35], ["Broadcom", 8.67], ["Micron Technology", 8.13], ["Intel", 4.91], ["AMD", 4.75]], held: "2026-09-30",
    source: ["Invesco", "https://www.invesco.com/us-rest/contentdetail?contentId=336a7929-1799-4793-9553-b1143fa1492e&dnsName=us"], checked: "2027-01-01",
  },
  "NASDAQ:KBWY": {
    money: "USD", fee: 0.35,
    source: ["Invesco", "https://www.sec.gov/Archives/edgar/data/1378872/000119312526502846/d883237d497k.htm"], checked: "2027-01-01",
  },
  "AMEX:SRVR": {
    money: "USD", fee: 0.49,
    source: ["Pacer ETFs", "https://www.paceretfs.com/products/srvr"], checked: "2027-01-01",
  },
  "AMEX:DFGR": {
    money: "USD", fee: 0.22,
    source: ["Dimensional", "https://www.sec.gov/Archives/edgar/data/1816125/000181612526000059/c497k.htm"], checked: "2027-01-01",
  },
  "AMEX:CSRE": {
    money: "USD", fee: 0.7, size: [920750000, "2026-12-30"], count: 43,
    note: "The yearly fee includes a discount promised until July 31, 2027. Without it, the fee is 0.80%.",
    source: ["Cohen & Steers", "https://www.sec.gov/Archives/edgar/data/1590402/000119312526321033/d149228d485bpos.htm"], checked: "2027-01-01",
  },
  "AMEX:USO": {
    money: "USD", fee: 0.86,
    holds: "Contracts on the price of oil",
    note: "The yearly fee is from the fund's prospectus of April 24, 2026.",
    source: ["USCF", "https://www.sec.gov/Archives/edgar/data/1327068/000207187626000128/i26211_uso-424b3.htm"], checked: "2027-01-01",
  },
  "AMEX:UNG": {
    money: "USD", fee: 1.17,
    holds: "Contracts on the price of natural gas",
    note: "The yearly fee is from the fund's prospectus of April 24, 2026.",
    source: ["USCF", "https://www.sec.gov/Archives/edgar/data/1376227/000207187626000124/i26207_ung-424b3.htm"], checked: "2027-01-01",
  },
  "TSX:QMVP": {
    money: "CAD", fee: 0.25, size: [473300000, "2026-12-31"], count: 25,
    holdings: [["Alphabet (Google)", 6.4], ["Apple", 6.4], ["Meta", 6.4], ["Broadcom", 6.3], ["Amazon", 6.1]], held: "2026-11-30",
    note: "The fund started in January 2026. The yearly fee is from its report for the first half of 2026.",
    source: ["Hamilton ETFs", "https://hamiltonetfs.com/etf/qmvp/"], checked: "2027-01-01",
  },
  "TSX:CYBR": {
    money: "CAD", fee: 0.6, size: [271680000, "2026-11-30"], count: 36,
    holdings: [["Zscaler", 9.59], ["Check Point", 7.46], ["Okta", 7.39], ["Palo Alto Networks", 7.25], ["Rubrik", 7.1]], held: "2026-11-30",
    note: "The yearly fee is from the fund's report for 2024, the newest one we could read. It may have changed a little since.",
    source: ["Evolve", "https://evolveetfs.com/product/cybr/"], checked: "2027-01-01",
  },
  "TSX:QQQT": {
    money: "CAD", fee: 0.45, size: [177190000, "2026-11-30"], count: 47,
    holdings: [["Apple", 12.76], ["Microsoft", 11.0], ["Broadcom", 9.74], ["Meta", 9.26], ["Nvidia", 7.85]], held: "2026-11-30",
    note: "The yearly fee is from the fund's report for the first half of 2025, the newest one we could read. It may have changed a little since.",
    source: ["Evolve", "https://evolveetfs.com/product/qqqt/"], checked: "2027-01-01",
  },
  "TSX:XGRO": {
    money: "CAD", fee: 0.19, size: [5388066648, "2026-12-31"], pace: [2.16, "2026-12-30"], count: 8, through: 21959,
    holdings: [["iShares Core S&P Total U.S. Stock Market ETF (New York)", 36.12], ["iShares Core S&P/TSX Capped Composite Index ETF", 20.17], ["iShares Core MSCI EAFE IMI Index ETF", 19.77], ["iShares Core Canadian Universe Bond Index ETF", 12.81], ["iShares Core MSCI Emerging Markets IMI Index ETF", 3.89]], held: "2026-12-31",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239447/ishares-balanced-growth-coreportfoliotm-fund"], checked: "2027-01-01",
  },
  "AMEX:DFAR": {
    money: "USD", fee: 0.18, size: [8400000000, "2026-12-31"],
    holdings: [["Welltower", 7.91], ["Prologis", 6.0], ["Equinix", 5.15], ["American Tower", 4.82], ["Simon Property Group", 4.72]], held: "2026-12-30",
    note: "The yearly fee includes a discount promised until February 28, 2027. Without it, the fee is 0.22%.",
    source: ["Dimensional", "https://www.dimensional.com/us-en/funds/dfar/us-real-estate-etf"], checked: "2027-01-01",
  },
  "NASDAQ:PDBC": {
    money: "USD", fee: 0.59, size: [4360000000, "2026-12-31"],
    holds: "Contracts on the prices of oil, metals and crops",
    note: "The yearly fee includes a discount. Without it, the fee is 0.74%.",
    source: ["Invesco", "https://www.invesco.com/us/en/financial-products/etfs/invesco-optimum-yield-diversified-commodity-strategy-no-k-1-etf.html"], checked: "2027-01-01",
  },
};

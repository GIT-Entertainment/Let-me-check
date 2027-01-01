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
    money: "CAD", fee: 0.17, size: [24285924076, "2026-12-24"], paid: [2.15, "2026-12-23"], count: 61,
    holdings: [["Royal Bank of Canada", 8.87], ["Shopify", 7.62], ["Toronto-Dominion Bank", 6.27], ["Enbridge", 3.85], ["Bank of Montreal", 3.61]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239832/ishares-sptsx-60-index-etf"], checked: "2026-12-26",
  },
  "TSX:XIC": {
    money: "CAD", fee: 0.06, size: [37389494673, "2026-12-24"], paid: [2.0, "2026-12-23"], count: 210,
    holdings: [["Royal Bank of Canada", 7.16], ["Shopify", 6.15], ["Toronto-Dominion Bank", 5.06], ["Enbridge", 3.1], ["Bank of Montreal", 2.92]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239837/ishares-sptsx-capped-composite-index-etf"], checked: "2026-12-26",
  },
  "TSX:XSP": {
    money: "CAD", fee: 0.09, size: [16335728750, "2026-12-24"], paid: [1.16, "2026-12-23"], count: 1, through: 505,
    holdings: [["iShares Core S&P 500 ETF", 100.55]], held: "2026-12-24",
    note: "A fund can show slightly more than 100%, because the contracts that protect it from currency changes count too.",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239727/ishares-sp-500-index-etf-cadhedged-fund"], checked: "2026-12-26",
  },
  "TSX:XQQ": {
    money: "CAD", fee: 0.39, size: [5995841878, "2026-12-24"], paid: [0.23, "2026-12-23"], count: 101,
    holdings: [["Apple", 7.58], ["Microsoft", 5.23], ["Nvidia", 5.16], ["Amazon", 4.48], ["Broadcom", 4.29]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239698/ishares-nasdaq-100-index-etf-cadhedged-fund"], checked: "2026-12-26",
  },
  "TSX:XEQT": {
    money: "CAD", fee: 0.19, size: [25357468692, "2026-12-24"], paid: [1.61, "2026-12-23"], count: 5, through: 8105,
    holdings: [["iShares Core S&P Total U.S. Stock Market Index ETF (Toronto)", 31.98], ["iShares Core S&P/TSX Capped Composite Index ETF", 25.61], ["iShares Core MSCI EAFE IMI Index ETF", 24.19], ["iShares Core S&P Total U.S. Stock Market ETF (New York)", 13.31], ["iShares Core MSCI Emerging Markets IMI Index ETF", 4.84]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio"], checked: "2026-12-26",
  },
  "TSX:XEF": {
    money: "CAD", fee: 0.22, size: [25597637992, "2026-12-24"], paid: [2.39, "2026-12-23"], count: 2451,
    holdings: [["iShares Core MSCI EAFE ETF", 2.58], ["ASML", 2.14], ["Roche", 1.35], ["Shell", 1.13], ["Novartis", 1.12]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/251421/ishares-msci-eafe-imi-index-etf"], checked: "2026-12-26",
  },
  "TSX:XDIV": {
    money: "CAD", fee: 0.11, size: [6809003961, "2026-12-24"], paid: [3.12, "2026-12-23"], count: 21,
    holdings: [["Suncor Energy", 9.29], ["Canadian Natural Resources", 9.01], ["Royal Bank of Canada", 8.58], ["Manulife Financial", 8.49], ["Toronto-Dominion Bank", 8.45]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/287823/ishares-core-msci-canadian-quality-dividend-index-etf"], checked: "2026-12-26",
  },
  "TSX:XEI": {
    money: "CAD", fee: 0.22, size: [4538781945, "2026-12-24"], paid: [3.4, "2026-12-23"], count: 75,
    holdings: [["TC Energy", 5.16], ["Enbridge", 5.1], ["Suncor Energy", 4.92], ["Royal Bank of Canada", 4.91], ["Toronto-Dominion Bank", 4.9]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239846/ishares-sptsx-equity-income-index-etf"], checked: "2026-12-26",
  },
  "TSX:XBB": {
    money: "CAD", fee: 0.1, size: [11171151064, "2026-12-24"], paid: [3.51, "2026-12-23"], count: 1955,
    holdings: [["Government of Canada bond, due Sep 2030", 1.47], ["Government of Canada bond, due Mar 2031", 1.45], ["Government of Canada bond, due Dec 2035", 1.44], ["Government of Canada bond, due Sep 2031", 1.42], ["Government of Canada bond, due Dec 2036", 1.41]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239493/ishares-canadian-universe-bond-index-etf"], checked: "2026-12-26",
  },
  "TSX:XCHP": {
    money: "CAD", fee: 0.38, size: [365027706, "2026-12-24"], paid: [0.2, "2026-12-23"], count: 30,
    holdings: [["Broadcom", 9.56], ["Advanced Micro Devices", 8.75], ["Micron Technology", 8.57], ["Intel", 7.5], ["Nvidia", 7.24]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/332756/ishares-semiconductor-index-etf"], checked: "2026-12-26",
  },
  "TSX:XRE": {
    money: "CAD", fee: 0.6, size: [1075937658, "2026-12-24"], paid: [4.36, "2026-12-23"], count: 13,
    holdings: [["RioCan", 13.68], ["Granite", 11.85], ["Canadian Apartment Properties", 10.61], ["First Capital", 10.54], ["Choice Properties", 9.27]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239843/ishares-sptsx-capped-reit-index-etf"], checked: "2026-12-26",
  },
  "TSX:XGD": {
    money: "CAD", fee: 0.61, size: [4378766380, "2026-12-24"], paid: [0.82, "2026-12-23"], count: 66,
    holdings: [["Newmont", 17.0], ["Agnico Eagle Mines", 13.04], ["Wheaton Precious Metals", 9.38], ["Barrick Mining", 8.75], ["Franco-Nevada", 7.43]], held: "2026-12-24",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/239848/ishares-sptsx-global-gold-index-etf"], checked: "2026-12-26",
  },
  "TSX:CGL": {
    money: "CAD", fee: 0.56, size: [1872298095, "2026-12-24"],
    holds: "Gold bars",
    source: ["BlackRock Canada", "https://www.blackrock.com/ca/investors/en/products/272269/ishares-gold-bullion-etf"], checked: "2026-12-26",
  },
  "AMEX:EWC": {
    money: "USD", fee: 0.5, size: [7576000000, "2026-12-24"], paid: [1.3, "2026-11-30"], count: 82,
    holdings: [["Royal Bank of Canada", 8.42], ["Shopify", 7.22], ["Toronto-Dominion Bank", 6.0], ["Enbridge", 3.64], ["Bank of Montreal", 3.35]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239615/ishares-msci-canada-etf"], checked: "2026-12-26",
  },
  "AMEX:EEM": {
    money: "USD", fee: 0.72, size: [26674000000, "2026-12-24"], paid: [1.85, "2026-11-30"], count: 1128,
    holdings: [["Taiwan Semiconductor Manufacturing", 14.97], ["Samsung Electronics", 6.1], ["SK Hynix", 4.73], ["Tencent", 2.66], ["Alibaba", 1.76]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239637/ishares-msci-emerging-markets-etf"], checked: "2026-12-26",
  },
  "AMEX:EFA": {
    money: "USD", fee: 0.31, size: [76720000000, "2026-12-24"], paid: [3.31, "2026-11-30"], count: 638,
    holdings: [["ASML", 2.57], ["Roche", 1.63], ["Shell", 1.36], ["Novartis", 1.35], ["AstraZeneca", 1.31]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239623/ishares-msci-eafe-etf"], checked: "2026-12-26",
  },
  "CBOE:IEFA": {
    money: "USD", fee: 0.08, size: [187590000000, "2026-12-24"], paid: [3.48, "2026-11-30"], count: 2593,
    holdings: [["ASML", 2.2], ["Roche", 1.39], ["Shell", 1.17], ["Novartis", 1.15], ["AstraZeneca", 1.12]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/244049/ishares-core-msci-eafe-etf"], checked: "2026-12-26",
  },
  "NASDAQ:TLT": {
    money: "USD", fee: 0.15, size: [52284000000, "2026-12-24"], paid: [4.88, "2026-12-23"], count: 41,
    holdings: [["US government bond, due Aug 2056", 4.08], ["US government bond, due May 2056", 4.07], ["US government bond, due May 2055", 4.03], ["US government bond, due May 2054", 3.94], ["US government bond, due Feb 2056", 3.92]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239454/ishares-20-year-treasury-bond-etf"], checked: "2026-12-26",
  },
  "AMEX:HYG": {
    money: "USD", fee: 0.49, size: [19272000000, "2026-12-24"], paid: [6.25, "2026-12-23"], count: 1331,
    holdings: [["1261229 BC Ltd. bond, due Apr 2032", 0.54], ["Paramount Skydance bond, due Oct 2031", 0.54], ["Meridian Arc Holdco bond, due Apr 2031", 0.42], ["SoftBank Group bond, due Apr 2032", 0.38], ["EchoStar bond, due Nov 2029", 0.35]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf"], checked: "2026-12-26",
  },
  "AMEX:LQD": {
    money: "USD", fee: 0.14, size: [35205000000, "2026-12-24"], paid: [4.95, "2026-12-23"], count: 3214,
    holdings: [["Anheuser-Busch bond, due Feb 2046", 0.18], ["Space Exploration Technologies (SpaceX) bond, due Jul 2031", 0.17], ["CVS Health bond, due Mar 2048", 0.16], ["Paramount Skydance bond, due Oct 2031", 0.15], ["Goldman Sachs bond, due Oct 2037", 0.14]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239566/ishares-iboxx-investment-grade-corporate-bond-etf"], checked: "2026-12-26",
  },
  "NASDAQ:SOXX": {
    money: "USD", fee: 0.33, size: [38001000000, "2026-12-24"], paid: [0.3, "2026-11-30"], count: 30,
    holdings: [["Broadcom", 9.56], ["Advanced Micro Devices", 8.75], ["Micron Technology", 8.57], ["Intel", 7.5], ["Nvidia", 7.23]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239705/ishares-semiconductor-etf"], checked: "2026-12-26",
  },
  "AMEX:IYR": {
    money: "USD", fee: 0.37, size: [4483000000, "2026-12-24"], paid: [2.36, "2026-11-30"], count: 58,
    holdings: [["Welltower", 10.47], ["Prologis", 8.65], ["American Tower", 4.84], ["Equinix", 4.6], ["Digital Realty", 4.42]], held: "2026-12-24",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239520/ishares-u-s-real-estate-etf"], checked: "2026-12-26",
  },
  "AMEX:SLV": {
    money: "USD", fee: 0.5, size: [21377000000, "2026-12-24"],
    holds: "Silver bars",
    source: ["iShares by BlackRock", "https://www.ishares.com/us/products/239855/ishares-silver-trust"], checked: "2026-12-26",
  },
  "TSX:VFV": {
    money: "CAD", fee: 0.08, size: [36520000000, "2026-11-30"], paid: [0.87, "2026-11-30"], count: 506,
    holdings: [["Apple", 8.15], ["Nvidia", 5.82], ["Microsoft", 5.7], ["Amazon", 4.0], ["Alphabet (Google), class A", 2.73]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9563/vanguard-sp-500-index-etf"], checked: "2026-12-26",
  },
  "TSX:VEQT": {
    money: "CAD", fee: 0.19, size: [18170000000, "2026-11-30"], paid: [1.26, "2026-11-30"],
    holdings: [["Apple", 3.32], ["Microsoft", 2.32], ["Royal Bank of Canada", 2.32], ["Nvidia", 2.24], ["Toronto-Dominion Bank", 1.68]], held: "2026-11-30",
    note: "This fund owns other Vanguard funds. The biggest holdings are the companies inside those funds.",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/asset-allocation/9692/vanguard-all-equity-etf-portfolio"], checked: "2026-12-26",
  },
  "TSX:VDY": {
    money: "CAD", fee: 0.22, size: [9100000000, "2026-11-30"], paid: [3.21, "2026-11-30"], count: 59,
    holdings: [["Royal Bank of Canada", 15.26], ["Toronto-Dominion Bank", 11.07], ["Bank of Montreal", 6.51], ["Enbridge", 6.13], ["Bank of Nova Scotia", 6.05]], held: "2026-11-30",
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/equity/9560/vanguard-ftse-canadian-high-dividend-yield-index-etf"], checked: "2026-12-26",
  },
  "TSX:VAB": {
    money: "CAD", fee: 0.08, size: [7960000000, "2026-11-30"], paid: [3.42, "2026-11-30"],
    source: ["Vanguard Canada", "https://www.vanguard.ca/en/product/etf/bond/9552/vanguard-canadian-aggregate-bond-index-etf"], checked: "2026-12-26",
  },
  "AMEX:VOO": {
    money: "USD", fee: 0.03, size: [1032260000000, "2026-09-30"], count: 505,
    holdings: [["Nvidia", 8.4], ["Apple", 7.4], ["Microsoft", 5.8], ["Alphabet (Google)", 5.5], ["Amazon", 3.7]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/voo"], checked: "2026-12-26",
  },
  "AMEX:VIG": {
    money: "USD", fee: 0.04, size: [115300000000, "2026-11-30"], count: 333,
    holdings: [["Microsoft", 4.9], ["Apple", 4.9], ["Broadcom", 4.3], ["Eli Lilly", 4.1], ["JPMorgan Chase", 3.9]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vig"], checked: "2026-12-26",
  },
  "AMEX:VYM": {
    money: "USD", fee: 0.04, size: [81900000000, "2026-11-30"], count: 593,
    holdings: [["Broadcom", 6.9], ["JPMorgan Chase", 3.8], ["ExxonMobil", 2.8], ["Johnson & Johnson", 2.7], ["AbbVie", 2.0]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vym"], checked: "2026-12-26",
  },
  "AMEX:VNQ": {
    money: "USD", fee: 0.13, size: [38300000000, "2026-11-30"], count: 139,
    holdings: [["Vanguard Real Estate II Index Fund", 14.6], ["Welltower", 9.2], ["Prologis", 6.9], ["Equinix", 5.7], ["American Tower", 4.3]], held: "2026-09-30",
    source: ["Vanguard", "https://investor.vanguard.com/investment-products/etfs/profile/vnq"], checked: "2026-12-26",
  },
  "TSX:ZEB": {
    money: "CAD", fee: 0.28, size: [7989750000, "2026-11-30"], pace: [2.55, "2026-11-30"], count: 6,
    holdings: [["Toronto-Dominion Bank", 17.56], ["Bank of Montreal", 16.68], ["Bank of Nova Scotia", 16.63], ["National Bank of Canada", 16.49], ["Royal Bank of Canada", 16.44]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Equal%20Weight%20Banks%20Index%20ETF_Factsheet_EN_ZEB.pdf"], checked: "2026-12-26",
  },
  "TSX:ZCN": {
    money: "CAD", fee: 0.06, size: [18628830000, "2026-11-30"], pace: [2.08, "2026-11-30"], count: 218,
    holdings: [["Royal Bank of Canada", 7.48], ["Toronto-Dominion Bank", 5.47], ["Shopify", 4.75], ["Bank of Montreal", 3.19], ["Enbridge", 3.03]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20S&PTSX%20Capped%20Composite%20Index%20ETF_Factsheet_EN_ZCN.pdf"], checked: "2026-12-26",
  },
  "TSX:ZAG": {
    money: "CAD", fee: 0.09, size: [12988390000, "2026-11-30"], pace: [3.37, "2026-11-30"], count: 1965,
    holdings: [["Government of Canada bond, due Dec 2035", 1.53], ["Government of Canada bond, due Mar 2031", 1.51], ["Government of Canada bond, due Sep 2030", 1.5], ["Government of Canada bond, due Sep 2031", 1.43], ["Government of Canada bond, due Jun 2036", 1.41]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Aggregate%20Bond%20Index%20ETF_Factsheet_EN_ZAG.pdf"], checked: "2026-12-26",
  },
  "TSX:ZRE": {
    money: "CAD", fee: 0.61, size: [586390000, "2026-11-30"], pace: [4.83, "2026-11-30"], count: 18,
    holdings: [["Slate Grocery", 6.66], ["Primaris", 6.33], ["CT Real Estate", 6.12], ["RioCan", 5.96], ["Choice Properties", 5.85]], held: "2026-11-30",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Equal%20Weight%20REITs%20Index%20ETF_Factsheet_EN_ZRE.pdf"], checked: "2026-12-26",
  },
  "TSX:ZXLR": {
    money: "CAD", fee: 0.21, size: [11000000, "2026-11-30"], pace: [3.09, "2026-11-30"], count: 1, through: 29,
    holdings: [["State Street Real Estate Select Sector SPDR ETF", 100.62]], held: "2026-11-30",
    note: "A fund can show slightly more than 100% when it owes a little cash for a short time.",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO-SPDR-Real-Estate-Select-Sector-Index-ETF-Factsheet-ZXLR.pdf"], checked: "2026-12-26",
  },
  "TSX:ZGLD": {
    money: "CAD", fee: 0.22, size: [1676310000, "2026-11-30"],
    holds: "Gold bars",
    source: ["BMO", "https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO%20Gold%20Bullion%20ETF_Factsheet_EN_ZGLD.pdf"], checked: "2026-12-26",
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
    source: ["Invesco", "https://www.invesco.com/content/dam/invesco/hk/en/pdf/factsheet/Invesco_QQQ_factsheet_EN.pdf"], checked: "2026-12-26",
  },
  "AMEX:SCHD": {
    money: "USD", fee: 0.06, size: [125369370407, "2026-12-24"], paid: [2.98, "2026-11-30"], count: 102,
    holdings: [["Verizon", 4.36], ["Texas Instruments", 4.19], ["Abbott Laboratories", 4.14], ["Procter & Gamble", 4.12], ["PepsiCo", 4.08]], held: "2026-12-24",
    source: ["Schwab Asset Management", "https://www.schwabassetmanagement.com/products/schd"], checked: "2026-12-26",
  },
  "NASDAQ:SMH": {
    money: "USD", fee: 0.35, size: [60126280000, "2026-11-30"], paid: [0.2, "2026-10-26"], count: 26,
    holdings: [["Nvidia", 17.54], ["Taiwan Semiconductor Manufacturing", 10.04], ["Broadcom", 6.51], ["Texas Instruments", 6.28], ["Advanced Micro Devices", 5.28]], held: "2026-11-30",
    source: ["VanEck", "https://www.vaneck.com/us/en/investments/semiconductor-etf-smh/"], checked: "2026-12-26",
  },
  "AMEX:GDX": {
    money: "USD", fee: 0.51, size: [24900000000, "2026-10-26"], paid: [0.78, "2026-10-26"], count: 65,
    holdings: [["Newmont", 11.49], ["Agnico Eagle Mines", 11.42], ["Barrick Mining", 8.07], ["Wheaton Precious Metals", 5.49], ["Franco-Nevada", 5.34]], held: "2026-10-26",
    source: ["VanEck", "https://www.vaneck.com/us/en/investments/gold-miners-etf-gdx/"], checked: "2026-12-26",
  },
  "CBOE:BBCA": {
    money: "USD", fee: 0.19, size: [11580000000, "2026-12-24"], paid: [1.8, "2026-11-30"], count: 73,
    holdings: [["Royal Bank of Canada", 8.57], ["Shopify", 7.33], ["Toronto-Dominion Bank", 6.07], ["Enbridge", 3.7], ["Bank of Montreal", 3.52]], held: "2026-12-24",
    source: ["J.P. Morgan", "https://am.jpmorgan.com/us/en/asset-management/adv/products/jpmorgan-betabuilders-canada-etf-etf-shares-46641q225"], checked: "2026-12-26",
  },
  "TSX:TEC": {
    money: "CAD", fee: 0.39, size: [5311350000, null], count: 243,
    holdings: [["Apple", 13.03], ["Microsoft", 8.97], ["Nvidia", 8.62], ["Amazon", 6.93], ["Broadcom", 4.89]], held: null,
    source: ["TD", "https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=7113"], checked: "2026-12-26",
  },
  "TSX:HXT": {
    money: "CAD", fee: 0.08, size: [5789487961, "2026-12-24"],
    holdings: [["Royal Bank of Canada", 9.24], ["Toronto-Dominion Bank", 6.76], ["Shopify", 5.87], ["Bank of Montreal", 3.94], ["Enbridge", 3.75]], held: "2026-11-30",
    note: "This fund follows these companies through contracts with banks. The contracts can cost up to 0.20% a year on top of the fee.",
    source: ["Global X", "https://www.globalx.ca/product/hxt"], checked: "2026-12-26",
  },
  "TSX:CHPS": {
    money: "CAD", fee: 0.5, size: [368543914, "2026-12-24"],
    holdings: [["Taiwan Semiconductor Manufacturing", 18.59], ["Nvidia", 17.17], ["Broadcom", 16.32], ["Advanced Micro Devices", 12.66], ["ASML", 9.2]], held: "2026-11-30",
    source: ["Global X", "https://www.globalx.ca/product/chps"], checked: "2026-12-26",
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
};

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
};

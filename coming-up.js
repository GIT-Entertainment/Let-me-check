// "Coming up" on the News page: the next days on which important numbers or decisions come out,
// with a few plain words about each. Facts only: we never guess what the numbers will be.

// ---------- 1. THE DATES ----------
// They come from the official calendars, checked on the day below:
//   Bank of Canada:        https://www.bankofcanada.ca/2026/07/bank-canada-publishes-2027-schedule-policy-interest-rate-announcements-other-major-publications/
//   US Federal Reserve:    https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm (the second day of each
//                          meeting; not October 26-27, 2027, which has no interest rate decision)
//   US prices and jobs:    https://www.bls.gov/schedule/news_release/cpi.htm and .../empsit.htm
//   Canadian prices, jobs: https://www150.statcan.gc.ca/release-diffusion/2027-eng.pdf
// Dates can move, so check them again every month and change "datesChecked". After "trustDays"
// without a check the row hides itself, so an old date is never shown as a fact.
// Each December, add the dates of the next year.
const datesChecked = "2027-01-01";
const trustDays = 45;

const comingDates = {
  rateCanada: ["2027-01-27", "2027-03-03", "2027-04-28", "2027-06-02", "2027-07-21", "2027-09-08", "2027-10-27", "2027-12-08"],
  rateUS: ["2027-01-27", "2027-03-17", "2027-04-28", "2027-06-09", "2027-07-28", "2027-09-15", "2027-11-17"],
  pricesCanada: ["2027-01-18", "2027-02-16", "2027-03-15", "2027-04-19", "2027-05-17", "2027-06-21", "2027-07-19", "2027-08-16", "2027-09-20", "2027-10-18", "2027-11-15", "2027-12-20"],
  pricesUS: ["2027-01-13", "2027-02-11", "2027-03-10", "2027-04-13", "2027-05-12", "2027-06-10", "2027-07-14", "2027-08-11", "2027-09-14", "2027-10-14", "2027-11-10", "2027-12-10"],
  jobsCanada: ["2027-01-08", "2027-02-05", "2027-03-12", "2027-04-09", "2027-05-07", "2027-06-04", "2027-07-09", "2027-08-06", "2027-09-10", "2027-10-08", "2027-11-05", "2027-12-03"],
  jobsUS: ["2027-01-08", "2027-02-05", "2027-03-05", "2027-04-02", "2027-05-07", "2027-06-04", "2027-07-02", "2027-08-06", "2027-09-03", "2027-10-08", "2027-11-05", "2027-12-03"],
};

// The title, and what it means. "month" is the month that the numbers are about: always the one before.
const comingKinds = [
  { name: "Jobs numbers", parts: { Canada: "jobsCanada", US: "jobsUS" }, words: function (where, month) {
    return "How many people had a job in " + month + ". Central banks look at this when they set interest rates.";
  } },
  { name: "Inflation", parts: { Canada: "pricesCanada", US: "pricesUS" }, words: function (where, month) {
    return "How fast prices changed in " + month + ". Central banks often raise interest rates when prices rise too fast.";
  } },
  { name: "Interest rates", parts: { Canada: "rateCanada", US: "rateUS" }, words: function (where) {
    return where === "Canada" ? "The Bank of Canada says if its interest rate changes. Savings, GIC and mortgage rates often move with it." :
      where === "US" ? "The US Federal Reserve says if its interest rate changes. Stock and bond prices often react." :
      "The Bank of Canada and the US Federal Reserve each say if their interest rate changes. Savings, GIC and mortgage rates often move with them.";
  } },
];


// ---------- 2. SHOWING THEM ----------
// Today's date in Toronto, such as "2027-01-08"
function torontoToday() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" });
}

// A date without a clock time. Noon, so that it is the same day everywhere in Canada.
function dayOf(date) {
  return new Date(date + "T12:00:00");
}

// The next four, such as { date: "2027-01-08", title: "Jobs numbers, Canada and US", words: "..." }.
// The same numbers from both countries on one day are one line.
function nextDates(today) {
  const found = [];
  for (const kind of comingKinds) {
    const days = {};
    for (const [country, part] of Object.entries(kind.parts)) {
      for (const date of comingDates[part]) if (date >= today) (days[date] ||= []).push(country);
    }
    for (const [date, countries] of Object.entries(days)) {
      const where = countries.join(" and ");
      const before = dayOf(date);
      before.setDate(0); // the last day of the month before
      found.push({ date: date, name: kind.name, where: ", " + where, words: kind.words(where, before.toLocaleDateString("en-CA", { month: "long" })) });
    }
  }
  return found.sort(function (a, b) { return a.date.localeCompare(b.date); }).slice(0, 4);
}

function shortDay(date, today) {
  return date === today ? "Today" : dayOf(date).toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
}

function showComingUp() {
  const box = find("coming-up");
  const today = torontoToday();
  const next = (dayOf(today) - dayOf(datesChecked)) / 86400000 > trustDays ? [] : nextDates(today);
  box.replaceChildren();
  if (next.length === 0) return;

  const button = make("button");
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  button.append(make("strong", "Coming up"));
  // One line with as many dates as fit: the others wrap to a second line, which is out of sight.
  const days = make("span");
  for (const one of next) {
    const day = make("span");
    day.append(make("b", shortDay(one.date, today)), " " + one.name, make("i", one.where)); // no room: no country
    days.append(day);
  }
  button.append(days);
  button.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4.5l5 5 5-5"/></svg>');

  const more = make("div");
  more.id = "coming-list";
  more.hidden = true;
  button.setAttribute("aria-controls", more.id);
  const list = make("ul");
  for (const one of next) {
    const line = make("li");
    line.append(make("b", shortDay(one.date, today)), one.name + one.where + " ", make("br"), make("span", one.words));
    list.append(line);
  }
  const from = make("p", "Dates from Statistics Canada, the Bank of Canada, the US Bureau of Labor Statistics and the US Federal Reserve, checked on " + niceDate(dayOf(datesChecked)) + ". They can change.");
  button.addEventListener("click", function () {
    more.hidden = !more.hidden;
    button.setAttribute("aria-expanded", String(!more.hidden));
  });
  more.append(list, from);
  box.append(button, more);
}

showComingUp();

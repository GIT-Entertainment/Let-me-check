// The days our regular checks last finished, for all companies in background.js and owners.js.
// Change a day only after the whole check is done, also when nothing had to change:
// /mnt/project-files/official-background/README.md says how.
// leaders: notices about CEOs, chairs and managers, every week.
// owners:  notices about the biggest owners, after each round of notices (February, May, August, November).
const regularChecks = { leaders: "2027-01-02", owners: "2027-01-02" };
const longestWait = { leaders: 14, owners: 100 }; // days

// Was it checked lately? If not, the links to Google News and Yahoo come back by themselves (info.js).
function checkedLately(what, id) {
  if (restingCompanies.includes(id)) return false; // not in our checks for now, see lists.js
  const days = (Date.now() - Date.parse(regularChecks[what] + "T12:00")) / (1000 * 60 * 60 * 24);
  return days <= longestWait[what];
}

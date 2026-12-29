// The Summary button beside a headline: on the News page (latest-news.js) and on the pages of
// stocks, ETFs and GICs (news.js). It shows the short description that the news company publishes
// with its own story. A story without one gets a link instead: "Visit the source".
// The small box with the text is on top of the page, so nothing in the list moves.
// On a computer it opens when the pointer is on the button. A tap or the Enter key works too.
// Clicking with a mouse does nothing.
const summaryBox = make("div");
summaryBox.id = "summary-box";
summaryBox.setAttribute("role", "status"); // screen readers read the text when it opens
summaryBox.hidden = true;
document.body.append(summaryBox);
let summaryOpen = null; // the button whose summary shows now
let summaryStays = false; // true after a tap or the Enter key: then it stays when the pointer leaves
let summaryTimer = 0;

// "getText" gives back the text, or a promise of it when it still has to load.
function summaryButton(title, from, getText) {
  const story = { from: from, getText: getText };
  const button = make("button", "Summary");
  button.type = "button";
  button.className = "summary";
  button.setAttribute("aria-label", "Summary of: " + title);
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("pointerenter", function (event) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(summaryTimer);
    if (summaryOpen !== button) summaryTimer = setTimeout(function () { openSummary(button, story); }, 80);
  });
  button.addEventListener("pointerleave", leaveSummary);
  let withMouse = false;
  button.addEventListener("pointerdown", function (event) { withMouse = event.pointerType === "mouse"; });
  button.addEventListener("keydown", function () { withMouse = false; });
  button.addEventListener("click", function () {
    if (withMouse) return; // with a mouse, pointing at it is enough
    clearTimeout(summaryTimer);
    if (summaryOpen === button && summaryStays) return closeSummary();
    openSummary(button, story);
    summaryStays = true;
  });
  return button;
}

// For a story without a reliable summary. This is a real link, so it does look like one.
function sourceLink(title, address) {
  const link = make("a", "Visit the source");
  link.className = "summary visit";
  link.setAttribute("aria-label", "Visit the source of: " + title);
  if (/^https?:\/\//.test(address)) link.href = address;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function openSummary(button, story) {
  closeSummary();
  summaryOpen = button;
  button.setAttribute("aria-expanded", "true");
  const text = story.getText();
  fillSummary(button, story, typeof text === "string" ? text : "Loading…");
  if (typeof text === "string") return;
  text.catch(function () { return "The summary could not load. Try again in a moment."; }).then(function (loaded) {
    if (summaryOpen === button) fillSummary(button, story, loaded);
  });
}

function fillSummary(button, story, text) {
  summaryBox.replaceChildren(make("p", text), make("small", "Written by " + story.from));
  summaryBox.hidden = false;
  // Under the button, or above it when there is no room, and never over the edge of the screen.
  const place = button.getBoundingClientRect();
  const [width, height] = [summaryBox.offsetWidth, summaryBox.offsetHeight];
  const left = Math.min(place.right - width / 2 - place.width / 2, document.documentElement.clientWidth - width - 14);
  const below = place.bottom + 8;
  summaryBox.style.left = Math.max(14, left) + "px";
  summaryBox.style.top = (below + height > window.innerHeight - 8 ? Math.max(8, place.top - height - 8) : below) + "px";
}

function closeSummary() {
  clearTimeout(summaryTimer);
  summaryOpen?.setAttribute("aria-expanded", "false");
  summaryOpen = null;
  summaryStays = false;
  summaryBox.hidden = true;
}

// There is a moment to move the pointer from the button into the box, for example to copy the text.
function leaveSummary(event) {
  if (event.pointerType !== "mouse") return;
  clearTimeout(summaryTimer);
  if (!summaryStays) summaryTimer = setTimeout(closeSummary, 200);
}
summaryBox.addEventListener("pointerenter", function () { clearTimeout(summaryTimer); });
summaryBox.addEventListener("pointerleave", leaveSummary);
document.addEventListener("pointerdown", function (event) {
  if (summaryOpen && !summaryBox.contains(event.target) && !summaryOpen.contains(event.target)) closeSummary();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && summaryOpen) closeSummary();
});
// "capture" also hears it when a list inside the page scrolls.
document.addEventListener("scroll", function () { if (summaryOpen) closeSummary(); }, { passive: true, capture: true });
window.addEventListener("resize", function () { if (summaryOpen) closeSummary(); });

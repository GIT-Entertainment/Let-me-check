// The box that opens when you click a headline: the news company's own short description of its story,
// and a button to the full story on its website. So you can read what it is about without leaving.
// A headline without such a description opens the story itself, in a new tab, as before.
// We never copy a story or put another website inside ours.
const storyBox = make("dialog"); // the browser keeps the keyboard inside it, and Escape closes it
storyBox.id = "story-box";
storyBox.setAttribute("aria-labelledby", "story-title");
document.body.append(storyBox);
storyBox.addEventListener("click", function (event) {
  if (event.target === storyBox) storyBox.close(); // a click beside the box
});

// "link" is the headline. story: { title, address, from, day, getText, pages }. getText gives back the
// description, or a promise of it. pages: our own pages about it, such as [["Tesla", "stocks/tesla"]].
function opensHere(link, story) {
  if (!storyBox.showModal) return; // a very old browser: the headline stays a normal link
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return; // you asked for a new tab or window
    event.preventDefault();
    openStory(story);
  });
}

function openStory(story) {
  window.closeSummary?.(); // see summary.js
  const title = make("h2", story.title);
  title.id = "story-title";
  const text = make("p", "Loading…");
  const buttons = make("div");
  const full = make("a", "Full story at " + story.from);
  full.className = "full-story";
  full.href = story.address;
  full.target = "_blank";
  full.rel = "noopener";
  buttons.append(full);
  for (const [name, address] of (story.pages || []).slice(0, 2)) {
    const page = make("a", "Our " + name + " page");
    page.href = address;
    buttons.append(page);
  }
  const close = make("button", "Close");
  close.type = "button";
  close.addEventListener("click", function () { storyBox.close(); });
  buttons.append(close);
  const writer = make("small", "Written by " + story.from);
  storyBox.replaceChildren(make("small", story.from + (story.day ? " · " + story.day : "")), title, text, writer, buttons);
  storyBox.showModal();
  Promise.resolve().then(story.getText).then(function (words) { text.textContent = words; }, function () {
    text.textContent = "The short description could not load. You can still open the full story.";
    writer.remove();
  });
}

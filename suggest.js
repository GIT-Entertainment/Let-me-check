// Shows a list of matches under a box while someone types in it.
// The Edit box (tracker.js) and the Bank box (gics.js) use it.
//
// input:   the box people type in. It sits inside <div class="suggest">.
// getRows: gets the typed text and gives back the matches. Each one has a name,
//          a note, and a pick function that runs when someone chooses it.
//          A bank also has a rate, which goes at the right end of the line.
//          rows.note is a line above the matches, such as "Nothing found". It is in the
//          list, so it doesn't push the page down while someone types.
//          In the Edit part each one also has a plus, made by makePlus in my-lists.js.
function suggest(input, getRows) {
  const area = input.closest(".suggest");
  const list = make("div");
  list.className = "suggestions";
  list.hidden = true;
  area.append(list);
  typeCalmly(input, list); // in shared.js
  let turn = 0; // goes up each time, so a slow answer can't replace a newer one

  function close() {
    turn++;
    list.hidden = true;
  }

  async function show() {
    const thisTurn = ++turn;
    const rows = await getRows(input.value);
    if (thisTurn !== turn) return;
    list.replaceChildren(...rows.map(function (row) {
      const button = make("button");
      button.type = "button";
      button.className = "match";
      button.append(make("strong", row.name), make("span", row.note));
      if (row.rate) addRate(button, row.rate);
      button.addEventListener("click", function () {
        row.pick();
        input.focus({ preventScroll: true });
        close();
      });
      const line = make("div");
      line.className = "result";
      line.append(button);
      if (row.plus) line.append(row.plus); // pressing it keeps the matches open, so you can add more
      return line;
    }));
    if (rows.note) list.prepend(make("p", rows.note));
    list.scrollTop = 0;
    list.hidden = rows.length === 0 && !rows.note;
  }

  input.addEventListener("input", show);
  input.addEventListener("focus", show);
  input.addEventListener("click", function () {
    if (list.hidden) show(); // a second click opens it again
  });

  area.addEventListener("keydown", async function (event) {
    if (event.key === "Escape") {
      input.focus({ preventScroll: true });
      close();
    }
    // Enter chooses the first match.
    if (event.key === "Enter" && event.target === input && input.value.trim()) {
      event.preventDefault();
      await show();
      list.querySelector(".match")?.click();
    }
    // Right goes to the plus of a match, and left goes back.
    const line = document.activeElement.closest(".result");
    if (line && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      event.preventDefault();
      (event.key === "ArrowRight" && line.querySelector(".plus") || line.querySelector(".match")).focus();
    }
    // Up and down move through the matches.
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !list.hidden) {
      event.preventDefault();
      const stops = [input, ...list.querySelectorAll(".match")];
      const step = event.key === "ArrowDown" ? 1 : -1;
      stops[(stops.indexOf(line ? line.querySelector(".match") : input) + step + stops.length) % stops.length].focus();
    }
  });

  // Clicking or moving somewhere else closes the list.
  document.addEventListener("click", function (event) {
    if (!event.composedPath().includes(area)) close();
  });
  area.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !area.contains(event.relatedTarget)) close();
  });
}

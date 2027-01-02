// The graph on the whole screen, with the tools people who trade a lot expect.
// It is TradingView's bigger chart ("advanced-chart"). It only loads when someone opens the
// full screen, so the details page itself stays as light and quick as it was.
//
// Every button starts TradingView's chart again with new settings. That is the only way to
// change it from our page, and it takes about two seconds.

// How long one candle lasts: TradingView's word for it, the text on the button, and in words.
const candleTimes = [
  ["1", "1m", "1 minute"], ["5", "5m", "5 minutes"], ["15", "15m", "15 minutes"], ["30", "30m", "30 minutes"],
  ["60", "1h", "1 hour"], ["120", "2h", "2 hours"], ["240", "4h", "4 hours"],
  ["D", "1D", "1 day"], ["W", "1W", "1 week"], ["M", "1M", "1 month"],
];

// How far back the buttons at the top go: TradingView's word for it, and the candles
// TradingView always uses with it (checked December 29, 2026).
const wideRanges = {
  "1 day": ["1D", "1"], "1 week": ["5D", "5"], "1 month": ["1M", "30"], "3 months": ["3M", "60"],
  "6 months": ["6M", "120"], "This year": ["YTD", "D"], "1 year": ["12M", "D"], "5 years": ["60M", "W"], "All": ["ALL", "M"],
};

// Buttons to switch on and off: the name in the browser's storage, the text, what it does, and
// what TradingView needs: always { id }, because it skips plain names beside those. "within" is for tools that only mean something within one day.
const traderTools = [
  { name: "shares", text: "Shares traded", start: "yes", meaning: "The bars at the bottom. Each one shows how many shares were bought and sold during that candle." },
  { name: "averages", text: "Averages 50, 200", meaning: "Two lines: the average closing price of the last 50 and the last 200 candles. With 1D candles that is 50 and 200 trading days.",
    studies: [{ id: "STD;SMA", inputs: { in_0: 50 } }, { id: "MASimple@tv-basicstudies", inputs: { length: 200 } }] },
  { name: "bands", text: "Bollinger Bands", meaning: "The average of the last 20 candles, with a line above and below it. The further apart the lines, the more the price has been moving.",
    studies: [{ id: "STD;Bollinger_Bands" }] },
  { name: "rsi", text: "RSI", meaning: "A number from 0 to 100 that compares the size of recent rises and falls, over 14 candles. The yellow line is its own average.",
    studies: [{ id: "STD;RSI" }] },
  { name: "macd", text: "MACD", meaning: "The gap between a quick average (12 candles) and a slow one (26). The second line is the average of that gap over 9 candles, and the bars show the difference between the two.",
    studies: [{ id: "STD;MACD" }] },
  { name: "vwap", text: "VWAP", within: true, meaning: "The average price paid per share since the day started, counting big trades more than small ones. For candles shorter than 1 day.",
    studies: [{ id: "VWAP@tv-basicstudies" }] },
  { name: "extended", text: "Extended hours", within: true, newYork: true, meaning: "Adds the trades before 9:30 AM and after 4 PM, New York time. For candles shorter than 1 day." },
  { name: "drawing", text: "Drawing tools", meaning: "Lines, notes and a ruler, on the left. Drawings are not saved: they disappear when you press another button or close the full screen." },
];

// Lines to compare with. An index can't be bought, and TradingView doesn't let other websites
// show the S&P 500 itself, so we use SPY, the big fund that follows it.
const compareWith = [
  ["AMEX:SPY", "S&P 500", "Compare with the 500 big American companies, through SPY, a fund that follows them. This one is the filled line, and the numbers on the right are the change in percent since the left edge of the graph."],
  ["TSX:TSX", "Toronto market", "Compare with the S&P/TSX Composite, the main index of the Toronto market. This one is the filled line, and the numbers on the right are the change in percent since the left edge of the graph."],
];

let traderTime = null; // { range } or { candle }, once something was picked on this page

function traderChoice(tool) {
  return (readSetting("trader-" + tool.name) || tool.start || "no") === "yes";
}

// One button. "pressed" is a function, so all the buttons can be brought up to date at once.
function traderButton(text, meaning, pressed, press, usable = () => true) {
  const button = make("button", text);
  button.type = "button";
  button.title = meaning;
  button.update = function () {
    button.setAttribute("aria-pressed", usable() && pressed());
    button.disabled = !usable();
  };
  button.addEventListener("click", press);
  return button;
}

function buttonGroup(label, buttons) {
  const group = make("div");
  group.className = "choice";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", label);
  group.append(...buttons);
  return group;
}

// A try for Safari on a Mac (January 2, 2027): there, sliding two fingers never reaches TradingView's
// graph, but pinching does. Listening to the whole page may make Safari pass the slide on. It only
// listens while the full screen is open. If it doesn't help, delete this and the line that calls it.
function helpSafariSlide() {
  if (!("GestureEvent" in window)) return; // only Safari has it
  const places = [window, document, document.documentElement];
  const nothing = () => {};
  const how = { passive: false, capture: true };
  for (const place of places) place.addEventListener("wheel", nothing, how);
  document.addEventListener("fullscreenchange", function stop() {
    if (document.fullscreenElement) return;
    for (const place of places) place.removeEventListener("wheel", nothing, how);
    document.removeEventListener("fullscreenchange", stop);
  });
}

// Builds the full screen graph for one stock or fund. "period" is the time button that was
// pressed on the page, and "closeButton" the button that ends the full screen.
function showTraderChart(version, period, closeButton) {
  helpSafariSlide(); // before the graph loads
  if (period) traderTime = { range: period };
  const remembered = readSetting("trader-candle");
  let time = traderTime || (candleTimes.some(([value]) => value === remembered) ? { candle: remembered } : { range: "1 year" });
  const inNewYork = !version.startsWith("TSX");
  const ownSymbol = tradingViewSymbol(version);
  const candle = () => time.range ? wideRanges[time.range][1] : time.candle;
  const withinDay = () => Number(candle()) > 0;

  const comparing = () => compareWith.some(([other]) => other !== ownSymbol && readSetting("trader-compare") === other);
  // Comparing always uses lines: TradingView counts a line from the first closing price, like the
  // line of the index, but candles from the first opening price. That would not be a fair comparison.
  const shape = () => comparing() || readSetting("trader-shape") === "line" ? "line" : "candles";

  const box = make("div");
  box.className = "trader";
  const chart = make("div");
  chart.className = "chart";
  const buttons = [];
  const add = function (...facts) {
    const button = traderButton(...facts);
    buttons.push(button);
    return button;
  };

  // Checked December 29, 2026: added up, a day of 1h candles held about 6% of the shares that
  // ExxonMobil's 1D candle showed. TradingView's free data within a day is from Cboe only.
  const partNote = make("p", "Candles shorter than 1 day only count trades on Cboe’s exchanges. That is a small part of all US trading, so Shares traded and VWAP are not the full numbers.");
  partNote.className = "trader-note quiet";

  const timeLabel = make("span"); // a line has points, not candles

  const draw = function () {
    for (const button of buttons) button.update();
    timeLabel.textContent = shape() === "line" ? "Time per point:" : "Time per candle:";
    partNote.hidden = !inNewYork || !withinDay();
    const on = (tool) => traderChoice(tool) && (!tool.within || withinDay()) && (!tool.newYork || inNewYork);
    const chosenTools = Object.fromEntries(traderTools.map((tool) => [tool.name, on(tool)]));
    const compared = compareWith.filter(([other]) => other !== ownSymbol && readSetting("trader-compare") === other);
    showWidget(chart, "advanced-chart", {
      autosize: true,
      symbol: ownSymbol,
      interval: candle(),
      ...(time.range && { range: wideRanges[time.range][0] }),
      timezone: "exchange",
      theme: "dark",
      style: shape() === "line" ? "3" : "1", // a filled line like on the page, or candles
      backgroundColor: "#0b1930",
      gridColor: "rgba(165, 212, 255, 0.12)",
      allow_symbol_change: false,
      save_image: false,
      hide_top_toolbar: true, // its menu also holds buy and sell ratings, which we never show
      hide_side_toolbar: !chosenTools.drawing,
      hide_volume: !chosenTools.shares,
      extended_hours: chosenTools.extended,
      studies: traderTools.flatMap((tool) => (chosenTools[tool.name] && tool.studies) || []),
      compareSymbols: compared.map(([other]) => ({ symbol: other, position: "SameScale" })),
    }, "Loading the graph…");
  };

  const pickTime = function (picked) {
    time = traderTime = picked;
    saveSetting("trader-candle", picked.candle || "");
    draw();
  };

  const ranges = buttonGroup("How far back the graph goes", Object.keys(wideRanges).map(function (name) {
    return add(name, "", () => time.range === name, () => pickTime({ range: name }));
  }));
  ranges.classList.add("periods");

  const candles = buttonGroup("How long one candle lasts", candleTimes.map(function ([value, text, words]) {
    const button = add(text, "One candle for every " + words.replace(/^1 /, "") + ". Drag the graph to go further back.", () => candle() === value, () => pickTime({ candle: value }));
    button.setAttribute("aria-label", words + " per candle");
    return button;
  }));

  const shapes = buttonGroup("How the price is drawn", [["candles", "Candles", "Each candle shows the first, last, highest and lowest price"], ["line", "Line", "The closing price as a line"]].map(function ([value, text, meaning]) {
    return add(text, meaning, () => shape() === value, function () {
      saveSetting("trader-shape", value);
      draw();
    }, () => value === "line" || !comparing());
  }));

  const tools = traderTools.filter((tool) => inNewYork || !tool.newYork).map(function (tool) {
    return add(tool.text, tool.meaning, () => traderChoice(tool), function () {
      saveSetting("trader-" + tool.name, traderChoice(tool) ? "no" : "yes");
      draw();
    }, () => !tool.within || withinDay());
  });

  const others = compareWith.filter(([other]) => other !== ownSymbol).map(function ([other, text, meaning]) {
    return add(text, meaning, () => readSetting("trader-compare") === other, function () {
      saveSetting("trader-compare", readSetting("trader-compare") === other ? "" : other);
      draw();
    });
  });
  const compareGroup = buttonGroup("Compare with", others);
  compareGroup.prepend(make("span", "Compare:"));
  candles.prepend(timeLabel);

  // What every tool means, for people who are new to them. A pointer also shows it on the button.
  const words = make("div");
  words.className = "trader-words";
  words.hidden = true;
  words.tabIndex = 0;
  const list = make("dl");
  const explain = (name, text) => list.append(make("dt", name), make("dd", text));
  explain("Time per candle or point", "How much time each candle, or each point on the line, covers: m is minutes, h is hours, D a day, W a week and M a month. A candle shows the first, last, highest and lowest price of that time. O, H, L and C at the top left are those four prices.");
  for (const tool of traderTools) if (inNewYork || !tool.newYork) explain(tool.text, tool.meaning);
  for (const [other, text, meaning] of compareWith) if (other !== ownSymbol) explain(text, meaning);
  explain("Percentages", "They can differ a little from the graph on the page, because each graph starts counting at its own first moment.");
  explain("Zoom and move", "Drag the graph to go back in time. For buttons to zoom and move, bring the pointer near the bottom of the graph. Two fingers on a trackpad work too, but not in Safari on a Mac. Right-click the prices on the right for percentages or a logarithmic scale.");
  words.append(list, make("p", "These tools describe past prices. They don't say what a price will do next."));
  const wordsButton = make("button", "What these mean");
  wordsButton.type = "button";
  const showWords = function (open) {
    words.hidden = !open;
    wordsButton.setAttribute("aria-expanded", open);
  };
  wordsButton.addEventListener("click", () => showWords(words.hidden));
  showWords(false);

  const end = make("div");
  end.className = "choice trader-end";
  end.append(wordsButton, closeButton);

  const firstRow = make("div");
  firstRow.className = "chart-buttons";
  firstRow.append(shapes, candles, end);
  const secondRow = make("div");
  secondRow.className = "chart-buttons";
  secondRow.append(buttonGroup("Tools", tools), compareGroup);

  const frame = make("div");
  frame.className = "trader-frame";
  frame.append(firstRow, secondRow);
  const currency = currencyOf(version);
  if (needsConverting(currency)) {
    const note = make("p", "You chose " + chosen.money + " as your currency, but this graph is not converted. The prices are in " + currency + ".");
    note.className = "trader-note";
    frame.append(note);
  }
  frame.append(partNote, chart, words);
  box.append(ranges, frame);
  draw();
  return box;
}

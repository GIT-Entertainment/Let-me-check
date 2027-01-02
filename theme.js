// This file picks the light or the dark look before the page is drawn, so the other look never
// flashes. It is the first file every page loads, and it is tiny.
// Lines that start with // are notes for you. The browser skips them.
//
// The choice is kept in this browser under "look": "light", "dark" or "auto". "auto" follows the
// phone or computer, and it is how every visitor starts.
// The look is written on the page as <html data-look="light">, and style.css has the colors for
// each look (see THE LIGHT LOOK at its end). The weather sky is the same in both.
(function () {
  const root = document.documentElement;

  // THE SWITCH FOR THE WHOLE LIGHT LOOK. Change true to false, and the website is dark for everyone
  // again, with no button or menu for the look. Nothing else has to be changed or removed.
  const lightLookOn = true;
  if (!lightLookOn) {
    root.dataset.look = "dark";
    return;
  }
  const device = window.matchMedia("(prefers-color-scheme: light)");
  let picked = null; // the choice on this page, if the browser can't remember anything

  function choice() {
    if (picked !== null) return picked;
    try {
      const saved = localStorage.getItem("look");
      return saved === "light" || saved === "dark" ? saved : "auto";
    } catch (error) {
      return "auto";
    }
  }

  function show(always) {
    let look = choice();
    if (look === "auto") look = device.matches ? "light" : "dark";
    if (root.dataset.look === look && always !== true) return;
    root.dataset.look = look;
    // Tells the browser which look this is, so its own parts (scroll bars, date boxes) match.
    const note = document.querySelector('meta[name="color-scheme"]');
    if (note) note.content = look;
    document.dispatchEvent(new Event("lookchange")); // shared.js then changes TradingView's boxes
  }

  // Other files ask these.
  window.lookNow = function () { return root.dataset.look; }; // "light" or "dark"
  window.lookChoice = choice; // "light", "dark" or "auto" (follow the device)
  window.chooseLook = function (look) {
    picked = look;
    try {
      localStorage.setItem("look", look);
      picked = null; // remembered, so the saved choice is used from here on
    } catch (error) {
      // The choice still works on this page. It just won't be remembered.
    }
    show(true); // also when the look stays the same, so the buttons show the new choice
  };

  // The device changes its look (at sunset, for example), or another tab of this website did.
  if (device.addEventListener) device.addEventListener("change", function () { show(); });
  else if (device.addListener) device.addListener(function () { show(); }); // older Safari
  window.addEventListener("storage", function (event) { if (event.key === "look" || event.key === null) show(true); });
  window.addEventListener("pageshow", function () { show(); }); // a page the browser kept for the Back button

  show();
})();

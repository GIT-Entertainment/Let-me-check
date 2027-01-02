// Everything you made on this website is read and saved here, and nowhere else: your stock, ETF and
// GIC lists, your own GICs, the names of companies you added, and their other versions.
// Today it is kept in your browser, on this device only. When people can sign in, only this file
// has to learn to keep it in their account as well.
//
// The names it is kept under. Never change them, or people lose the lists they already made:
//   "list-AI"            a Stocks list ("list-" and the category)
//   "list-etf-Bonds"     an ETFs list, and "list-ETFs" is the one called Most active
//   "gic-list-CAD"       a GICs list ("CAD" or "USD")
//   "my-gics"            the GICs you typed in yourself
//   "names"              such as "TSX:SHOP": "Shopify"
//   "other-versions"     such as "US:SHOP": "TSX:SHOP"
//   "whats-new"          the checked facts about your stocks on your last visits (see whats-new.js)
// Choices about how the website looks, such as CAD or USD, are not here: see readSetting in shared.js.

// Gives back null if nothing was saved, or if it can't be read.
function readSaved(place) {
  try {
    return JSON.parse(localStorage.getItem(place));
  } catch (error) {
    return null;
  }
}

// Gives back false if the browser doesn't allow saving.
function keepSaved(place, value) {
  try {
    localStorage.setItem(place, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

// Forgets it, so the starting list shows again. Gives back false if the browser doesn't allow it.
function forgetSaved(place) {
  try {
    localStorage.removeItem(place);
    return true;
  } catch (error) {
    return false;
  }
}

// Did you ever change this one? An empty list counts too, because you emptied it yourself.
function wasSaved(place) {
  try {
    return localStorage.getItem(place) !== null;
  } catch (error) {
    return false;
  }
}

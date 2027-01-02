// The small weather menu at the top right of every page, in the place each visitor chooses.
// sky.js uses it to draw the moving sky in the background.
//
// Weather and place names come from Open-Meteo, which is free without a key for
// sites that have no ads or subscriptions.

// ---------- 1. THE PLACE ----------
// What visitors see before they choose. Change it to any city you like.
const startingPlace = { name: "Toronto", latitude: 43.7, longitude: -79.4 };

const hereName = "Your location"; // the name of the place when someone shares their location

let place = readSaved("place") || startingPlace;

function readSaved(name) {
  try {
    return JSON.parse(localStorage.getItem(name));
  } catch (error) {
    return null;
  }
}

// Turns the weather service's code numbers into words and a sky.
// clouds, dark, fog, rain, snow and storm go from 0 (none) to 1 (a lot).
function describe(code) {
  if (code === 0) return { words: "Clear", sky: { clouds: 0.08 } };
  if (code === 1) return { words: "Mostly clear", sky: { clouds: 0.25 } };
  if (code === 2) return { words: "Partly cloudy", sky: { clouds: 0.48 } };
  if (code === 45 || code === 48) return { words: "Fog", sky: { clouds: 0.8, fog: 1 } };
  if (code >= 95) return { words: "Thunderstorm", sky: { clouds: 1, dark: 0.85, rain: 1, storm: 1 } };
  if (code >= 51 && code <= 57) return { words: "Drizzle", sky: { clouds: 0.85, dark: 0.1, rain: 0.25 } };
  if (code === 75 || code === 86) return { words: "Heavy snow", sky: { clouds: 0.95, snow: 1 } };
  if ((code >= 71 && code <= 77) || code === 85) return { words: "Snow", sky: { clouds: 0.88, snow: 0.55 } };
  if (code === 65 || code === 67 || code === 82) return { words: "Heavy rain", sky: { clouds: 1, dark: 0.55, rain: 1 } };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { words: "Rain", sky: { clouds: 0.93, dark: 0.3, rain: 0.6 } };
  return { words: "Cloudy", sky: { clouds: 0.88 } };
}

// How much daylight there is, and how orange the sky is, right now in that place.
function daylight(weather) {
  const now = Date.now() / 1000 + weather.offset; // the time on a clock in that place
  const minutes = Math.min(now - weather.sunrise, weather.sunset - now) / 60; // since sunrise or until sunset
  // Near the North and South Pole the sun may not rise or set at all.
  if (!(weather.sunset > weather.sunrise)) return { day: weather.day ? 1 : 0, warm: 0 };
  return {
    day: Math.min(1, Math.max(0, (minutes + 30) / 70)),
    warm: Math.max(0, 1 - Math.abs(minutes - 5) / 50),
  };
}


// ---------- 2. GETTING THE WEATHER ----------
async function loadWeather() {
  const asked = place;

  // Use the last answer again if it is for this place and under 30 minutes old.
  const saved = readSaved("latest-weather");
  const samePlace = saved && saved.latitude === place.latitude && saved.longitude === place.longitude;
  const age = samePlace ? (Date.now() - saved.time) / 60000 : Infinity; // in minutes
  if (age < 30) {
    showWeather(saved.weather);
    return;
  }

  showWords(place.name, "", "", "Checking the weather…");
  try {
    const answer = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude +
      "&longitude=" + place.longitude + "&current=temperature_2m,weather_code,is_day,wind_speed_10m" +
      "&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=1",
      { signal: AbortSignal.timeout(15000) }); // stop waiting after 15 seconds
    if (!answer.ok) throw new Error("No weather");
    const { current, daily, utc_offset_seconds } = await answer.json();
    if (asked !== place) return; // another place was chosen while we waited
    const latest = {
      code: current.weather_code,
      day: current.is_day === 1,
      wind: current.wind_speed_10m,
      temperature: current.temperature_2m,
      high: daily.temperature_2m_max[0],
      low: daily.temperature_2m_min[0],
      sunrise: Date.parse(daily.sunrise[0] + "Z") / 1000,
      sunset: Date.parse(daily.sunset[0] + "Z") / 1000,
      offset: utc_offset_seconds, // how far that place's clocks are from London's winter time
    };
    saveSetting("latest-weather", JSON.stringify({ latitude: place.latitude, longitude: place.longitude, time: Date.now(), weather: latest }));
    showWeather(latest);
  } catch (error) {
    if (asked !== place) return;
    // The weather service may be busy. Weather from the last 3 hours is still useful.
    if (age < 180) {
      showWeather(saved.weather);
      return;
    }
    shownWeather = null;
    guessSky();
    showWords(place.name, "", "No weather", "The weather could not load. This sky is only a picture for now.");
  }
}

// Without the weather, guess day or night in the chosen place. The sun moves 15 degrees
// around the Earth every hour, so the longitude tells what time it is there by the sun.
function guessSky() {
  const now = new Date();
  const hour = (now.getUTCHours() + now.getUTCMinutes() / 60 + place.longitude / 15 + 24) % 24;
  showSky({ day: hour >= 7 && hour < 17.5 ? 1 : 0 });
}

let shownWeather = null;

function showWeather(weather) {
  shownWeather = weather;
  const scene = describe(weather.code);
  showSky({ ...scene.sky, ...daylight(weather), wind: weather.wind });
  // Canada uses Celsius and the United States uses Fahrenheit, so show both.
  const fahrenheit = Math.round(weather.temperature * 9 / 5 + 32) + "°F";
  showWords(place.name, degrees(weather.temperature), scene.words, place.name + " · " + scene.words + " · " + fahrenheit + " · High\u00a0" + degrees(weather.high) + " · Low\u00a0" + degrees(weather.low));
}

function degrees(celsius) {
  return Math.round(celsius) + "°C";
}

function showWords(name, temperature, words, more) {
  find("weather-place").textContent = name;
  find("weather-temperature").textContent = temperature;
  find("weather-words").textContent = words;
  find("weather-more").textContent = more;
}

function choosePlace(newPlace) {
  place = newPlace;
  saveSetting("place", JSON.stringify(place));
  find("place-name").value = "";
  find("place-name").blur(); // closes a phone's keyboard
  find("place-message").textContent = "";
  saveSetting("location-refused", "no");
  showPlaceHeading();
  // With their own location the menu stays open, so they see the new heading.
  find("place-chooser").open = place.name === hereName;
  loadWeather();
}

// The heading in the menu. Someone who shares their location sees the weather around them,
// like looking out the window. Someone who said no is asked for a city. Otherwise no heading.
function showPlaceHeading() {
  const refused = readSetting("location-refused") === "yes";
  let words = "";
  if (refused) words = "Choose your favourite city";
  else if (place.name === hereName) words = "Looking out the window";
  find("place-heading").replaceChildren(...(words ? [make("h2", words)] : []));
  find("place-label").classList.toggle("for-readers", refused); // the heading says it already
  showCities();
}


// ---------- 3. THE BOX FOR CHOOSING A PLACE ----------
function addButton(parent, text, whenClicked) {
  const button = make("button", text);
  button.type = "button";
  button.addEventListener("click", whenClicked);
  parent.append(button);
  return button;
}

// Does the sky move? What the visitor chose comes first, unless the motion made the website
// slow here in the last week. Without a choice it moves, except for people who ask their
// device for less movement, and on slow phones and tablets.
const calmPlease = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const touchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
const slowSky = 12; // a phone that needs longer than this for one picture is slow (in thousandths of a second)
let moving = false;
let stillBecause = ""; // the small message under the button

// Remembers something about this device for a week. After that it gets a new chance.
function rememberForWeek(name, value) {
  saveSetting(name, JSON.stringify({ value, time: Date.now() }));
}
function fromThisWeek(name) {
  const saved = readSaved(name);
  return saved && Date.now() - saved.time < 7 * 24 * 60 * 60 * 1000 ? saved.value : undefined;
}

// How fast a phone draws the sky was measured by checkPhone. Not measured yet: undefined.
function phoneIsSlow() {
  if (navigator.deviceMemory <= 4) return true; // only some browsers tell this
  const speed = fromThisWeek("sky-speed");
  return speed === undefined ? undefined : speed > slowSky;
}

function decideMotion() {
  const choice = readSetting("moving");
  stillBecause = "";
  if (choice !== "no" && fromThisWeek("motion-too-slow")) {
    moving = false;
    stillBecause = "Motion turned off by itself, because it made the website slow on this device.";
  } else if (choice) {
    moving = choice === "yes";
  } else if (calmPlease) {
    moving = false;
  } else if (touchDevice) {
    moving = phoneIsSlow() === false;
    if (phoneIsSlow()) stillBecause = "Motion is off to keep the website quick on this device.";
  } else {
    moving = true;
  }
}

function showMotion() {
  find("motion-button").textContent = moving ? "Turn off motion" : "Turn on motion";
  find("motion-message").textContent = stillBecause;
}

function changeMotion() {
  decideMotion();
  showMotion();
  if (moving !== skyMoving) moveSky(moving);
}

// sky.js calls this when the moving weather makes the website slow.
function motionTooSlow() {
  rememberForWeek("motion-too-slow", true);
  moving = false; // also if this browser can't remember anything
  stillBecause = "Motion turned off by itself, because it made the website slow on this device.";
  showMotion();
  moveSky(false);
}

// A phone starts with a still sky. This measures it once a week, and lets the sky
// move if the phone is fast enough.
async function checkPhone() {
  if (!touchDevice || calmPlease || readSetting("moving") || phoneIsSlow() !== undefined) return;
  const speed = await timeSky();
  if (speed === Infinity) return; // motion was turned on in the meantime
  rememberForWeek("sky-speed", Math.round(speed));
  changeMotion();
}

function buildChooser() {
  // The small button in the corner always shows the place, temperature and weather.
  const words = make("summary");
  for (const id of ["weather-place", "weather-temperature", "weather-words"]) {
    const part = make("span");
    part.id = id;
    words.append(part, " ");
  }

  // Everything else opens under it.
  const menu = make("div");
  menu.className = "corner-menu glass";
  const more = make("p");
  more.id = "weather-more";

  const chooser = make("details");
  chooser.id = "place-chooser";

  const heading = make("div"); // showPlaceHeading fills it in
  heading.id = "place-heading";
  heading.setAttribute("role", "status");

  const form = make("form");
  const label = make("label");
  const labelWords = make("span", "See another city");
  labelWords.id = "place-label";
  const input = make("input");
  input.id = "place-name";
  input.placeholder = "e.g. Vancouver";
  input.maxLength = 60;
  input.type = "search";
  input.autocomplete = "off";
  input.spellcheck = false;
  label.append(labelWords, input);
  const results = make("div");
  results.id = "place-results";
  form.append(label, results);
  input.addEventListener("input", showCities);
  form.addEventListener("submit", chooseFirstCity);
  typeCalmly(input, results); // in shared.js
  chooser.addEventListener("toggle", function () {
    if (chooser.open) getWorldCities();
  });
  const message = make("p");
  message.id = "place-message";
  message.setAttribute("role", "status");
  const extras = make("div");
  extras.className = "buttons";
  // The browser then asks for the location. The longer words are for screen readers.
  addButton(extras, "Look out the window", useMyLocation).setAttribute("aria-label", "Look out the window: use my current location");
  addButton(extras, "", function () {
    moving = !moving;
    stillBecause = "";
    saveSetting("moving", moving ? "yes" : "no");
    saveSetting("motion-too-slow", "null"); // they want to try again
    showMotion();
    moveSky(moving);
  }).id = "motion-button";
  const motionMessage = make("p");
  motionMessage.id = "motion-message";
  motionMessage.setAttribute("role", "status");

  // The light or the dark look. "Auto" follows the phone or computer, and is how everyone starts.
  // theme.js remembers the choice.
  const looks = make("div");
  looks.className = "buttons look-choice";
  looks.setAttribute("role", "group");
  looks.setAttribute("aria-label", "Light or dark look");
  for (const [look, word] of [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]]) {
    addButton(looks, word, function () { chooseLook(look); }).dataset.look = look;
  }
  looks.firstChild.title = "Follows your phone or computer";
  const showLooks = function () {
    for (const button of looks.children) button.setAttribute("aria-pressed", button.dataset.look === lookChoice());
  };
  document.addEventListener("lookchange", showLooks);
  showLooks();

  menu.append(more, heading, form, message, extras, motionMessage);
  if (hasLooks) menu.append(looks);
  chooser.append(words, menu);
  find("weather").append(chooser);
  showMotion();
  showPlaceHeading();

  // Clicking somewhere else, or pressing Escape, closes the menu.
  document.addEventListener("click", function (event) {
    if (!event.composedPath().includes(chooser)) chooser.open = false;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !chooser.open) return;
    chooser.open = false;
    words.focus();
  });
}

// "Québec" and "quebec" are the same to someone who types.
function plainLetters(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").toLowerCase().trim();
}

let cityTurn = 0; // goes up with each letter, so a slow answer can't replace a newer one

// world-cities.json has about 12,100 more cities, the best known first. It loads when someone
// opens the menu, so it never slows down the page.
let worldCities;
function getWorldCities() {
  worldCities ??= fetch("/world-cities.json").then(function (answer) {
    if (!answer.ok) throw new Error("No answer");
    return answer.json();
  }).then(function (list) {
    return list.map(function (city) { return { city, letters: plainLetters(city[0]) }; });
  }).catch(function () {
    worldCities = undefined; // try again next time
    return [];
  });
  return worldCities;
}

// Shows up to six cities that start with the typed letters: the well-known ones from
// cities.js first, then the others. If those are fewer than six, Open-Meteo knows
// the small towns too. An empty box shows six suggestions, but only to someone who didn't
// share their location.
async function showCities() {
  const thisTurn = ++cityTurn;
  const typed = plainLetters(find("place-name").value);
  if (!typed) {
    showCityButtons(readSetting("location-refused") === "yes" ? bigCities.slice(0, 6) : []);
    return;
  }

  const known = bigCities.filter(function ([name]) { return plainLetters(name).startsWith(typed); });
  for (const { city, letters } of await getWorldCities()) {
    if (known.length >= 6) break;
    if (letters.startsWith(typed)) known.push(city);
  }
  if (thisTurn !== cityTurn) return; // something else was typed
  const askMore = typed.length > 2 && known.length < 6;
  showCityButtons(known.slice(0, 6), askMore ? "Searching…" : "No city found. Try one more letter.");
  if (!askMore) return;

  await new Promise(function (done) { setTimeout(done, 300); }); // wait until they stop typing
  if (thisTurn !== cityTurn) return;
  try {
    const answer = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=30&name=" + encodeURIComponent(find("place-name").value.trim()),
      { signal: AbortSignal.timeout(15000) });
    if (!answer.ok) throw new Error("No answer");
    const places = ((await answer.json()).results || []).filter(function (city) {
      return city.feature_code.startsWith("PPL"); // only towns and cities, no islands or airports
    });
    places.sort(function (a, b) { return (b.population || 0) - (a.population || 0); });
    const found = places.map(function (city) {
      return [city.name, [city.admin1, city.country].filter(Boolean).join(", "), city.latitude, city.longitude];
    });
    if (thisTurn !== cityTurn) return;
    const fitting = found.filter(function ([name]) { return plainLetters(name).startsWith(typed); });
    const all = [...known];
    for (const city of fitting.length || known.length ? fitting : found) { // no fit: maybe another name for it
      const already = all.some(function (other) {
        return Math.abs(other[2] - city[2]) < 0.3 && Math.abs(other[3] - city[3]) < 0.3;
      });
      if (!already) all.push(city);
    }
    showCityButtons(all.slice(0, 6), "No city found with that name. Check the spelling.");
  } catch (error) {
    if (thisTurn === cityTurn) showCityButtons(known, "The search could not load. Try again in a minute.");
  }
}

// note: the words that show when there is no city.
function showCityButtons(list, note) {
  const results = find("place-results");
  results.replaceChildren();
  for (const [name, where, latitude, longitude] of list) {
    const button = addButton(results, "", function () {
      choosePlace({ name, latitude, longitude });
    });
    button.append(make("strong", name), make("span", where));
  }
  if (list.length === 0 && note) results.append(make("p", note));
  results.hidden = results.children.length === 0;
  results.scrollTop = 0;
  results.scrollLeft = 0;
}

// Enter chooses the first city.
function chooseFirstCity(event) {
  event.preventDefault(); // stops the page from reloading
  if (find("place-name").value.trim()) find("place-results").querySelector("button")?.click();
}

// What visitors see if they say no to sharing their location, or if the
// browser can't find it: the city search, with six cities to choose from.
function askForCity() {
  find("place-message").textContent = "";
  saveSetting("location-refused", "yes");
  showPlaceHeading();
  // On a phone the keyboard would cover the suggestions, so it waits for a tap.
  if (matchMedia("(pointer: fine)").matches) find("place-name").focus();
}

// The browser asks the visitor for permission first.
function useMyLocation() {
  const message = find("place-message");
  if (!navigator.geolocation) {
    askForCity();
    return;
  }
  message.textContent = "Waiting for your browser…";
  navigator.geolocation.getCurrentPosition(function (position) {
    // One decimal is within about 10 km. That is enough for weather, and more private.
    choosePlace({
      name: hereName,
      latitude: Number(position.coords.latitude.toFixed(1)),
      longitude: Number(position.coords.longitude.toFixed(1)),
    });
  }, askForCity, { timeout: 15000 });
}


// ---------- 4. START ----------
decideMotion();
buildChooser();

// Something to look at until the real weather arrives. The sky of the page before is better.
if (!skyContinues) guessSky();
moveSky(moving);
checkPhone();
loadWeather();

// A page that comes back with the Back button may have missed a change on another page.
window.addEventListener("pageshow", function (event) {
  if (event.persisted) changeMotion();
});

setInterval(loadWeather, 15 * 60 * 1000); // new weather every 15 minutes
setInterval(function () {
  if (shownWeather) showWeather(shownWeather); // the light changes a little every minute
}, 60 * 1000);

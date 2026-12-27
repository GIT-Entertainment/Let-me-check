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
  find("place-results").replaceChildren();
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
  else if (place.name === hereName) words = "Look out the window";
  find("place-heading").replaceChildren(...(words ? [make("h2", words)] : []));
  find("place-label").classList.toggle("for-readers", refused); // the heading says it already
}


// ---------- 3. THE BOX FOR CHOOSING A PLACE ----------
function addButton(parent, text, whenClicked) {
  const button = make("button", text);
  button.type = "button";
  button.addEventListener("click", whenClicked);
  parent.append(button);
  return button;
}

// People who ask their device for less movement get a sky that stands still.
const calmPlease = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let moving = readSetting("moving") ? readSetting("moving") === "yes" : !calmPlease;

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
  input.required = true;
  label.append(labelWords, input);
  const search = make("button", "Search");
  search.type = "submit";
  form.append(label, search);
  form.addEventListener("submit", searchPlaces);

  const results = make("div");
  results.id = "place-results";
  results.className = "buttons";
  const message = make("p");
  message.id = "place-message";
  message.setAttribute("role", "status");
  const extras = make("div");
  extras.className = "buttons";
  addButton(extras, "Use my current location", useMyLocation);
  const pause = addButton(extras, "", function () {
    moving = !moving;
    saveSetting("moving", moving ? "yes" : "no");
    pause.textContent = moving ? "Stop the movement" : "Start the movement";
    moveSky(moving);
  });
  pause.textContent = moving ? "Stop the movement" : "Start the movement";

  menu.append(more, heading, form, results, message, extras);
  chooser.append(words, menu);
  find("weather").append(chooser);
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

async function searchPlaces(event) {
  event.preventDefault(); // stops the page from reloading
  const name = find("place-name").value.trim();
  if (!name) return;
  const message = find("place-message");
  find("place-results").replaceChildren();
  message.textContent = "Searching…";
  try {
    const answer = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=5&name=" + encodeURIComponent(name));
    if (!answer.ok) throw new Error("No answer");
    const cities = (await answer.json()).results || [];
    if (find("place-name").value.trim() !== name) return; // something else was typed
    find("place-results").replaceChildren(); // in case Search was clicked twice
    message.textContent = cities.length === 0 ? "No city found with that name. Check the spelling." : "Which one?";
    for (const city of cities) {
      const fullName = [city.name, city.admin1, city.country].filter(Boolean).join(", ");
      addButton(find("place-results"), fullName, function () {
        choosePlace({ name: city.name, latitude: city.latitude, longitude: city.longitude });
      });
    }
  } catch (error) {
    message.textContent = "The search could not load. Try again in a minute.";
  }
}

// What visitors see if they say no to sharing their location, or if the
// browser can't find it. The city search is right below these words.
function askForCity() {
  find("place-message").textContent = "";
  saveSetting("location-refused", "yes");
  showPlaceHeading();
  find("place-name").focus();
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
buildChooser();

// Something to look at until the real weather arrives
guessSky();
moveSky(moving);
loadWeather();

setInterval(loadWeather, 15 * 60 * 1000); // new weather every 15 minutes
setInterval(function () {
  if (shownWeather) showWeather(shownWeather); // the light changes a little every minute
}, 60 * 1000);

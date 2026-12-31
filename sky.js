// Draws the moving sky behind every page.
//
// This is the most advanced file of the website. You don't need to change it.
// weather.js tells it what the weather is by calling showSky(...).
//
// There are two drawings on top of each other:
// 1. The sky and clouds, drawn by the graphics chip in your computer or phone.
// 2. Stars, rain, snow and lightning, drawn on top.

const skyPicture = document.createElement("canvas");
const weatherPicture = document.createElement("canvas");
for (const canvas of [weatherPicture, skyPicture]) {
  canvas.className = "scene";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
}

// What the sky looks like now, and what it is slowly changing to.
// day: 0 is night, 1 is day. warm: 1 is the color of sunrise and sunset.
// clouds, dark, fog, rain, snow and storm all go from 0 (none) to 1 (a lot).
// The top of the page is see-through. It gets its own copy of the sky, in exactly the
// same place, so you see the weather there but not the cards that slide under it.
const topBox = document.createElement("div");
topBox.className = "top-sky";
const topPicture = document.createElement("canvas");
topPicture.setAttribute("aria-hidden", "true");
topBox.append(topPicture);
document.querySelector(".top").prepend(topBox);
const topPen = topPicture.getContext("2d");
let topHeight = 0;

const calmSky = { day: 1, warm: 0, clouds: 0.3, dark: 0, fog: 0, rain: 0, snow: 0, storm: 0, wind: 10 };
let sky = { ...calmSky };
let nextSky = { ...calmSky };
let skyMoving = false;
let firstSky = true;


// ---------- 1. THE SKY AND CLOUDS ----------
// This small program runs once for every dot of the sky, on the graphics chip.
const skyProgram = `
precision highp float;
uniform vec2 size;
uniform float time, day, warm, clouds, dark, fog, flash, flashPlace;

float random(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(random(cell), random(cell + vec2(1, 0)), f.x),
             mix(random(cell + vec2(0, 1)), random(cell + vec2(1, 1)), f.x), f.y);
}

// Adds big, medium and small noise together. That is what makes clouds look real.
const mat2 turn = mat2(1.6, 1.2, -1.2, 1.6);
float billow(vec2 p) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < 6; i++) { sum += part * noise(p); p = turn * p + 3.1; part *= 0.5; }
  return sum;
}
float billowSoft(vec2 p) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < 3; i++) { sum += part * noise(p); p = turn * p + 3.1; part *= 0.5; }
  return sum;
}

// How thick the cloud is at one point
float thickness(vec2 p, float cover) {
  vec2 bend = vec2(billowSoft(p * 0.9 + time * 0.010), billowSoft(p * 0.9 + 7.7 - time * 0.008));
  float n = billow(p + bend * 0.9);
  float edge = mix(0.74, 0.22, cover);
  return clamp((n - edge) / 0.34, 0.0, 1.0);
}

void main() {
  vec2 spot = gl_FragCoord.xy / size;
  float wide = size.x / size.y;
  float up = spot.y;

  // The colors of the empty sky
  vec3 dayTop = vec3(0.10, 0.32, 0.64), dayLow = vec3(0.47, 0.70, 0.90);
  vec3 nightTop = vec3(0.012, 0.022, 0.075), nightLow = vec3(0.085, 0.13, 0.28);
  vec3 warmTop = vec3(0.16, 0.20, 0.42), warmMiddle = vec3(0.72, 0.42, 0.46), warmLow = vec3(0.98, 0.62, 0.34);
  vec3 plain = mix(mix(nightLow, dayLow, day), mix(nightTop, dayTop, day), smoothstep(0.0, 0.95, up));
  vec3 sunset = mix(mix(warmLow, warmMiddle, smoothstep(0.05, 0.45, up)), warmTop, smoothstep(0.35, 0.95, up));
  float gray = smoothstep(0.5, 0.85, clouds);
  vec3 color = mix(plain, sunset, warm * (1.0 - gray * 0.65));

  // Under a cloudy sky the blue disappears
  vec3 grayTop = mix(vec3(0.035, 0.045, 0.075), vec3(0.36, 0.43, 0.51), day);
  vec3 grayLow = mix(vec3(0.085, 0.10, 0.145), vec3(0.62, 0.68, 0.74), day);
  color = mix(color, mix(grayLow, grayTop, up), gray * 0.93);

  // The sun, or the moon at night
  vec2 lightSpot = vec2(wide > 1.0 ? 0.80 : 0.82, mix(0.80, 0.52, warm));
  vec2 away = (spot - lightSpot) * vec2(wide, 1.0);
  float far = length(away);
  float open = 1.0 - smoothstep(0.35, 0.8, clouds);
  vec3 sunColor = mix(vec3(1.0, 0.97, 0.88), vec3(1.0, 0.74, 0.42), warm);
  float shine = max(day, warm);
  color += sunColor * shine * open * (0.55 * exp(-far * 5.0) + 0.9 * exp(-far * far * 260.0) + 0.16 * exp(-far * 1.6));
  float night = 1.0 - shine;
  float moonSize = 0.030;
  float disc = smoothstep(moonSize, moonSize - 0.004, far);
  float moonFace = 0.80 + 0.35 * billowSoft(away * 46.0);
  color += vec3(0.86, 0.90, 1.0) * night * open * (disc * moonFace + 0.22 * exp(-far * 7.0));

  // The clouds. Lower on the screen they are farther away, so they get smaller.
  float rise = 0.50 + up * 0.62;
  vec2 p = vec2((spot.x - 0.5) * wide / rise, -log(rise) / 0.62 * 1.55) * 1.55;
  p += vec2(-time, time * 0.12);
  float cover = clouds;
  float d = thickness(p, cover);

  // Light gets weaker on its way through a cloud, so look toward the sun a few times.
  vec2 toLight = (lightSpot - spot + vec2(0.0, 0.25)) / (far + 0.35) * vec2(1.0, -1.0) * 0.085;
  float blocked = 0.0;
  if (d > 0.01) {
    for (int i = 1; i <= 4; i++) blocked += thickness(p + toLight * float(i), cover) * (1.15 - float(i) * 0.2);
  }
  float lit = exp(-blocked * mix(1.05, 0.75, gray)) + 0.22 * (1.0 - d);

  vec3 bright = mix(vec3(0.27, 0.32, 0.45), mix(vec3(0.99, 0.99, 1.0), vec3(0.80, 0.84, 0.88), gray), day);
  vec3 shade = mix(vec3(0.045, 0.06, 0.115), mix(vec3(0.50, 0.60, 0.74), vec3(0.34, 0.40, 0.47), gray), day);
  bright = mix(bright, vec3(1.0, 0.74, 0.56), warm * (1.0 - gray * 0.6));
  shade = mix(shade, vec3(0.42, 0.29, 0.42), warm * (1.0 - gray * 0.6));
  bright *= 1.0 - dark * 0.50;
  shade *= 1.0 - dark * 0.52;
  color *= 1.0 - dark * 0.45;
  vec3 cloudColor = mix(shade, bright, clamp(lit, 0.0, 1.0));

  // A thin bright rim where the sun shines through the edges
  cloudColor += sunColor * shine * open * exp(-far * 3.2) * (1.0 - d) * 0.45;

  // Lightning lights up the clouds from inside, near where it strikes
  float near = exp(-pow((spot.x - flashPlace) * wide, 2.0) * 3.0) * smoothstep(0.1, 0.8, up);
  cloudColor += vec3(0.62, 0.68, 0.95) * flash * near * (0.35 + 0.65 * lit);
  color += vec3(0.30, 0.34, 0.50) * flash * near * 0.5;

  float seen = smoothstep(0.0, 0.55, d) * mix(0.96, 0.9, gray) * smoothstep(-0.25, 0.4, up + gray * 0.3);
  color = mix(color, cloudColor, seen);

  // High, thin clouds
  float thin = billow(vec2(p.x * 0.45 - time * 0.25, p.y * 1.7) + 21.0);
  color = mix(color, bright, smoothstep(0.5, 0.95, thin) * 0.28 * (1.0 - gray) * smoothstep(0.0, 0.25, clouds) * up);

  // Fog moves slowly in soft layers and hides what is behind it
  if (fog > 0.01) {
    float layers = billow(vec2(spot.x * wide * 1.3 - time * 0.9, up * 3.2) + 4.0) * 0.6
                 + billow(vec2(spot.x * wide * 2.6 + time * 0.5, up * 6.0 - time * 0.1) + 13.0) * 0.4;
    vec3 fogDark = mix(vec3(0.07, 0.085, 0.12), vec3(0.42, 0.48, 0.54), day);
    vec3 fogLight = mix(vec3(0.24, 0.27, 0.34), vec3(0.80, 0.83, 0.86), day);
    vec3 fogColor = mix(fogDark, fogLight, smoothstep(0.22, 0.72, layers));
    fogColor = mix(fogColor, vec3(0.90, 0.68, 0.56), warm * 0.4);
    color = mix(color, fogColor, fog * 0.92);
  }

  // Tiny random specks stop the smooth colors from showing stripes
  color += (random(gl_FragCoord.xy + fract(time)) - 0.5) / 160.0;
  gl_FragColor = vec4(color, 1.0);
}`;

const chip = skyPicture.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
const dials = {};
let skyWorks = false;

function startChip() {
  if (!chip) return;
  function build(kind, text) {
    const shader = chip.createShader(kind);
    chip.shaderSource(shader, text);
    chip.compileShader(shader);
    if (!chip.getShaderParameter(shader, chip.COMPILE_STATUS)) console.log(chip.getShaderInfoLog(shader));
    return shader;
  }
  const program = chip.createProgram();
  chip.attachShader(program, build(chip.VERTEX_SHADER, "attribute vec2 spot; void main() { gl_Position = vec4(spot, 0.0, 1.0); }"));
  chip.attachShader(program, build(chip.FRAGMENT_SHADER, skyProgram));
  chip.bindAttribLocation(program, 0, "spot");
  chip.linkProgram(program);
  if (!chip.getProgramParameter(program, chip.LINK_STATUS)) return;
  chip.useProgram(program);
  chip.bindBuffer(chip.ARRAY_BUFFER, chip.createBuffer());
  chip.bufferData(chip.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), chip.STATIC_DRAW);
  chip.enableVertexAttribArray(0);
  chip.vertexAttribPointer(0, 2, chip.FLOAT, false, 0, 0);
  for (const name of ["size", "time", "day", "warm", "clouds", "dark", "fog", "flash", "flashPlace"]) {
    dials[name] = chip.getUniformLocation(program, name);
  }
  skyWorks = true;
}

// Phones and computers sometimes take the graphics chip away for a moment.
skyPicture.addEventListener("webglcontextlost", function (event) {
  event.preventDefault();
  skyWorks = false;
});
skyPicture.addEventListener("webglcontextrestored", function () {
  startChip();
  if (picturesFreed) return; // "pageshow" below gives them their size back
  fitSky();
});


// ---------- 2. STARS, RAIN, SNOW AND LIGHTNING ----------
const pen = weatherPicture.getContext("2d");
let skyWidth = 0;
let skyHeight = 0;
let detail = 0.6; // how sharp the clouds are. It goes down by itself on slower devices.
let stars = [];
let rain = [];
let flakes = [];
let splashes = [];
let bolt = null;
let flash = 0;
let flashPlace = 0.5;
let nextBolt = 4;
let cloudTime = 40;

// How tall the top is now. While it glides (shared.js), only the box with the sky has the full height.
function tallTop() {
  return Math.max(topBox.parentElement.offsetHeight, topBox.offsetHeight);
}

// Makes the copy of the sky as tall as the top of the page.
function fitTop() {
  topHeight = tallTop();
  topPicture.width = weatherPicture.width;
  topPicture.height = Math.round(topHeight * weatherPicture.height / skyPicture.clientHeight);
  topPicture.style.width = skyPicture.clientWidth + "px";
  topPicture.style.height = topHeight + "px";
  topPen.setTransform(topPicture.width / skyWidth, 0, 0, topPicture.height / topHeight, 0, 0);
}

function fitSky() {
  skyWidth = window.innerWidth;
  skyHeight = window.innerHeight;
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  weatherPicture.width = Math.round(skyWidth * sharp);
  weatherPicture.height = Math.round(skyHeight * sharp);
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
  // Clouds are soft, so they can be drawn smaller and stretched.
  skyPicture.width = Math.round(skyWidth * detail);
  skyPicture.height = Math.round(skyHeight * detail);

  fitTop();

  const area = (skyWidth * skyHeight) / 1000000;
  stars = [];
  for (let i = 0; i < 260 * area + 60; i++) {
    stars.push({ x: Math.random() * skyWidth, y: Math.random() ** 1.3 * skyHeight, size: 0.4 + Math.random() ** 4 * 1.3, blink: Math.random() * 7 });
  }
  // "near" goes from 0 (far away, small and slow) to 1 (close, big and fast)
  rain = [];
  for (let i = 0; i < 480 * area + 110; i++) {
    rain.push({ x: Math.random() * skyWidth, y: Math.random() * skyHeight, near: Math.random() ** 1.8 });
  }
  flakes = [];
  for (let i = 0; i < 380 * area + 90; i++) {
    flakes.push({ x: Math.random() * skyWidth, y: Math.random() * skyHeight, near: Math.random() ** 2.2, sway: Math.random() * 7 });
  }
  splashes = [];
}

// One soft, round snowflake, drawn once and used many times
const flakePicture = document.createElement("canvas");
flakePicture.width = flakePicture.height = 64;
const flakePen = flakePicture.getContext("2d");
const softRound = flakePen.createRadialGradient(32, 32, 0, 32, 32, 32);
softRound.addColorStop(0, "rgba(255, 255, 255, 1)");
softRound.addColorStop(0.35, "rgba(255, 255, 255, 0.8)");
softRound.addColorStop(1, "rgba(255, 255, 255, 0)");
flakePen.fillStyle = softRound;
flakePen.fillRect(0, 0, 64, 64);

// The top of the page has its own copy of the sky. What is high enough to show there is drawn
// twice: on the big picture and on the top. Copying the whole big picture to the top for every
// moment takes time and memory that a phone may not have.
const bigOnly = [pen];
const bigAndTop = [pen, topPen];
function pensFor(y) {
  return y < topHeight ? bigAndTop : bigOnly;
}

function drawStars(time) {
  const seen = (1 - Math.max(sky.day, sky.warm * 0.8)) * Math.max(0, 1 - sky.clouds * 1.25) * (1 - sky.fog);
  if (seen < 0.02) return;
  pen.fillStyle = topPen.fillStyle = "#ffffff";
  for (const star of stars) {
    const low = 1 - (star.y / skyHeight) * 0.7;
    for (const one of pensFor(star.y - star.size)) {
      one.globalAlpha = seen * low * (0.62 + 0.38 * Math.sin(time * 1.3 + star.blink * 5));
      one.beginPath();
      one.arc(star.x, star.y, star.size, 0, 7);
      one.fill();
    }
  }
  pen.globalAlpha = topPen.globalAlpha = 1;
}

function drawRain(seconds) {
  if (sky.rain < 0.02) return;
  const lean = Math.min(sky.wind, 60) * 0.0045;
  const count = Math.round(rain.length * Math.min(1, 0.25 + sky.rain * 0.75));
  // Three groups from far to near, so each group can be drawn in one go
  for (let group = 0; group < 3; group++) {
    for (const one of bigAndTop) one.beginPath();
    for (let i = 0; i < count; i++) {
      const drop = rain[i];
      if (Math.min(2, Math.floor(drop.near * 3)) !== group) continue;
      const speed = 750 + drop.near * 1150;
      const long = 11 + drop.near * 34;
      drop.y += speed * seconds;
      drop.x += speed * lean * seconds;
      if (drop.y - long > skyHeight) {
        drop.y = -Math.random() * 120;
        drop.x = Math.random() * (skyWidth * 1.2) - skyWidth * 0.2;
      }
      for (const one of pensFor(drop.y - long)) {
        one.moveTo(drop.x, drop.y);
        one.lineTo(drop.x - long * lean, drop.y - long);
      }
    }
    for (const one of bigAndTop) {
      one.lineWidth = [0.7, 1.1, 1.7][group];
      one.strokeStyle = "rgba(214, 228, 245, " + [0.24, 0.32, 0.36][group] * (0.65 + sky.day * 0.35) + ")";
      one.stroke();
    }
  }
  drawSplashes(seconds);
}

// Raindrops splash on the top edges of the glass panels.
function drawSplashes(seconds) {
  for (const panel of document.querySelectorAll(".glass")) {
    const place = panel.getBoundingClientRect();
    if (place.top < 0 || place.top > skyHeight) continue;
    const count = sky.rain * place.width * seconds * 0.09;
    for (let i = 0; i < Math.floor(count + Math.random()); i++) {
      splashes.push({
        x: place.left + 14 + Math.random() * (place.width - 28), y: place.top,
        across: (Math.random() - 0.5) * 90, up: 50 + Math.random() * 90, age: 0,
      });
    }
  }
  pen.fillStyle = topPen.fillStyle = "rgba(225, 236, 250, 0.65)";
  splashes = splashes.filter(function (splash) {
    splash.age += seconds;
    splash.up -= 520 * seconds;
    splash.x += splash.across * seconds;
    splash.y -= splash.up * seconds;
    for (const one of pensFor(splash.y)) one.fillRect(splash.x, splash.y, 1.5, 1.5);
    return splash.age < 0.3;
  });
}

function drawSnow(time, seconds) {
  if (sky.snow < 0.02) return;
  const wind = Math.min(sky.wind, 60);
  const count = Math.round(flakes.length * Math.min(1, 0.3 + sky.snow * 0.7));
  for (let i = 0; i < count; i++) {
    const flake = flakes[i];
    flake.y += (28 + flake.near * 105) * seconds;
    flake.x += (wind * (0.5 + flake.near * 1.6) + Math.sin(time * 0.9 + flake.sway) * (8 + flake.near * 20)) * seconds;
    if (flake.y > skyHeight + 20) flake.y = -20;
    if (flake.x > skyWidth + 20) flake.x = -20;
    // The closest flakes are big and out of focus, like in a photo.
    const size = 2.2 + flake.near * 7 + (flake.near > 0.86 ? 12 : 0);
    for (const one of pensFor(flake.y - size / 2)) {
      one.globalAlpha = flake.near > 0.86 ? 0.3 : 0.5 + flake.near * 0.45;
      one.drawImage(flakePicture, flake.x - size / 2, flake.y - size / 2, size, size);
    }
  }
  pen.globalAlpha = topPen.globalAlpha = 1;
}

// A lightning bolt is a line that keeps bending, with a few thinner branches.
function makeBolt() {
  const lines = [];
  function grow(x, y, end, thick) {
    const points = [[x, y]];
    let lean = (Math.random() - 0.5) * 0.7;
    while (y < end) {
      y += 6 + Math.random() * 16;
      lean = lean * 0.75 + (Math.random() - 0.5) * 0.95;
      x += lean * 17;
      points.push([x, y]);
      if (thick > 1 && Math.random() < 0.1) grow(x, y, y + skyHeight * (0.08 + Math.random() * 0.16), thick * 0.4);
    }
    lines.push({ points: points, thick: thick });
  }
  flashPlace = 0.12 + Math.random() * 0.76;
  grow(flashPlace * skyWidth, skyHeight * 0.03, skyHeight * (0.55 + Math.random() * 0.3), 2.4);
  return { lines: lines, age: 0 };
}

// Lightning comes about every 6 to 13 seconds. It glows once and fades instead of
// flickering, because fast flashing can make some people ill.
function drawLightning(seconds) {
  if (sky.storm > 0.5 && skyMoving) {
    nextBolt -= seconds;
    if (nextBolt <= 0) {
      bolt = makeBolt();
      nextBolt = 6 + Math.random() * 7;
    }
  }
  if (!bolt) {
    flash = 0;
    return;
  }
  bolt.age += seconds;
  flash = Math.min(1, bolt.age / 0.08) * Math.exp(-Math.max(0, bolt.age - 0.08) * 2.6);
  const seen = Math.max(0, 1 - bolt.age / 0.55);
  for (const one of bigAndTop) {
    one.lineCap = one.lineJoin = "round";
    for (const line of bolt.lines) {
      one.beginPath();
      for (const [x, y] of line.points) one.lineTo(x, y);
      one.strokeStyle = "rgba(150, 170, 255, " + seen * 0.16 + ")";
      one.lineWidth = line.thick * 7;
      one.stroke();
      one.strokeStyle = "rgba(190, 205, 255, " + seen * 0.35 + ")";
      one.lineWidth = line.thick * 2.6;
      one.stroke();
      one.strokeStyle = "rgba(255, 255, 255, " + seen + ")";
      one.lineWidth = line.thick;
      one.stroke();
    }
  }
  if (bolt.age > 2.5) bolt = null;
}


// ---------- 3. ONE MOMENT AFTER ANOTHER ----------
let skyClock = 0;
let lastFrame = 0; // 0 means that this page has not drawn a moving picture yet
let frameWaiting = 0;

// Draws one still picture. When more things ask for it at the same moment, it is drawn once.
let stillWaiting = 0;
function drawStill() {
  cancelAnimationFrame(stillWaiting);
  stillWaiting = requestAnimationFrame(function () {
    if (!skyMoving || !pageReady) drawSky(0);
  });
}

// matchColors is false when the sky is the same as before. Measuring its colors takes time.
function drawSky(seconds, matchColors = true) {
  if (picturesFreed) return; // nobody sees this page now
  skyClock += seconds;
  // Change slowly from the old weather to the new weather.
  const step = firstSky || !skyMoving || !pageReady ? 1 : 1 - Math.exp(-seconds * 1.6);
  for (const name in nextSky) sky[name] += (nextSky[name] - sky[name]) * step;
  firstSky = false;
  cloudTime += seconds * (0.010 + Math.min(sky.wind, 70) * 0.0007);

  if (skyWorks) {
    chip.viewport(0, 0, skyPicture.width, skyPicture.height);
    chip.uniform2f(dials.size, skyPicture.width, skyPicture.height);
    chip.uniform1f(dials.time, cloudTime);
    for (const name of ["day", "warm", "clouds", "dark", "fog"]) chip.uniform1f(dials[name], sky[name]);
    chip.uniform1f(dials.flash, flash);
    chip.uniform1f(dials.flashPlace, flashPlace);
    chip.drawArrays(chip.TRIANGLES, 0, 3);
    // Only while the weather is changing. After that the two colors stay the same.
    const changing = Object.keys(nextSky).some((name) => Math.abs(nextSky[name] - sky[name]) > 0.01);
    if ((seconds === 0 && matchColors) || (changing && skyDrawn % 10 === 0) || (skyWasChanging && !changing)) matchPageColor();
    skyWasChanging = changing;
    skyDrawn++;
  }
  drawTop(); // first the sky and clouds, because the rest is drawn over them
  pen.clearRect(0, 0, skyWidth, skyHeight);
  drawStars(skyClock);
  drawLightning(seconds);
  drawSnow(skyClock, seconds);
  drawRain(seconds);
}

// An iPhone doesn't draw the sky behind its clock or behind Safari's toolbar. It shows one
// plain color there: the color of .top behind the clock, and the color of the page at the
// bottom. So this gives them the average color of the top and the bottom of the sky. The sky
// itself is not the same color from left to right, so style.css also blends its top and
// bottom into those two colors. That way there is no edge where they meet.
let skyDrawn = 0;
let skyWasChanging = false;

function skyColor(height) {
  const row = new Uint8Array(skyPicture.width * 4);
  chip.readPixels(0, height, skyPicture.width, 1, chip.RGBA, chip.UNSIGNED_BYTE, row);
  const total = [0, 0, 0];
  for (let i = 0; i < row.length; i++) if (i % 4 < 3) total[i % 4] += row[i];
  return total.map((sum) => Math.round(sum / skyPicture.width)).join(", ");
}

// By day the top is dimmed, so the color behind the clock is dimmed just as much.
let topDim = 0;
function dimmed(color) {
  const dark = [5, 16, 36]; // the same dark blue as in style.css
  return color.split(", ").map((part, place) => Math.round(part * (1 - topDim) + dark[place] * topDim)).join(", ");
}

let pageColors = null; // the last two colors, for the next page
function matchPageColor(colors) {
  pageColors = colors || [skyColor(skyPicture.height - 1), skyColor(0)];
  const [top, bottom] = pageColors;
  document.body.style.backgroundColor = "rgb(" + bottom + ")";
  // 99%, because Chrome leaves the bottom of the sky black behind a fully solid top.
  topBox.parentElement.style.backgroundColor = "rgba(" + dimmed(top) + ", 0.99)";
  document.body.style.setProperty("--sky-top", top);
  document.body.style.setProperty("--sky-bottom", bottom);
}

// Copies the strip of sky and clouds behind the top. That picture is small.
function drawTop() {
  topPen.clearRect(0, 0, skyWidth, topHeight);
  if (!skyWorks) return;
  const strip = skyPicture.height * topHeight / skyPicture.clientHeight;
  topPen.drawImage(skyPicture, 0, 0, skyPicture.width, strip, 0, 0, skyWidth, topHeight);
}

function nextMoment(now) {
  frameWaiting = requestAnimationFrame(nextMoment);
  watchSpeed(now);
  if (watch.holding || !skyMoving) return;
  const passed = now - lastFrame;
  // Rain, snow and lightning need about 30 to 40 pictures a second to look smooth.
  // Clouds and stars move so slowly that 12 is enough, which keeps devices cool and pages quick.
  const busy = Math.max(sky.rain, sky.snow, sky.storm) > 0.02;
  if (passed < (busy ? 24 : 80)) return;
  const first = lastFrame === 0;
  lastFrame = now;
  const began = performance.now();
  drawSky(first ? 0.016 : Math.min(passed / 1000, 0.1));
  watch.work += performance.now() - began;
}

// Moving weather must never make the website slow. So while it moves, this checks every
// 3 seconds if the page still runs smoothly. One slow moment is fine: then the clouds only
// get less detail. If the next 3 seconds are slow too, the sky stops for good, and
// weather.js says so in the weather menu.
const watch = { last: 0, time: 0, late: 0, work: 0, slowTimes: 0, holding: false, restUntil: 0 };

function startWatch() {
  watch.last = watch.time = watch.late = watch.work = 0;
}

function watchSpeed(now) {
  const gap = now - watch.last;
  const first = watch.last === 0;
  watch.last = now;
  // While a page loads, every device is slow for a moment, so that doesn't count.
  if (first || !pageLoaded || now < watch.restUntil) {
    watch.time = watch.late = watch.work = 0;
    return;
  }
  if (gap > 1000) { // the visitor was looking at something else
    startWatch();
    return;
  }
  watch.time += gap;
  if (gap > 50) watch.late += gap; // fewer than 20 pictures a second: that looks and feels slow
  if (watch.time < (watch.holding ? 1000 : 3000)) return;

  const jerky = watch.late / watch.time > 0.4;
  const heavy = watch.work / watch.time > 0.25; // the drawing keeps the page busy, so taps have to wait
  startWatch();
  if (watch.holding) {
    // The sky stood still for a second. If the page is smooth now, the sky was the reason.
    // If not, something else is slow, so the sky goes on and this looks again in a minute.
    watch.holding = false;
    watch.slowTimes = 0;
    if (jerky) watch.restUntil = now + 60000;
    else motionTooSlow(); // in weather.js
  } else if (!jerky && !heavy) {
    watch.slowTimes = 0;
  } else if (++watch.slowTimes === 1) {
    detail = Math.max(0.2, detail * 0.7);
    skyPicture.width = Math.round(skyWidth * detail);
    skyPicture.height = Math.round(skyHeight * detail);
    drawSky(0);
  } else if (heavy) {
    watch.slowTimes = 0;
    motionTooSlow();
  } else {
    watch.holding = true;
  }
}

// When the visitor last did something. timeSky waits for a quiet moment, so it is never in the way.
let lastTouched = 0;
for (const name of ["pointerdown", "keydown", "scroll", "touchmove"]) {
  window.addEventListener(name, function () { lastTouched = performance.now(); }, { passive: true, capture: true });
}

// Finds out how fast this device draws the sky, before the sky starts to move. It draws the
// same still picture a few times, so nobody sees it, and answers with the best time in
// thousandths of a second.
async function timeSky() {
  await pageSettled;
  let best = Infinity;
  for (let i = 0; i < 5 && !skyMoving; i++) {
    while (performance.now() - lastTouched < 1500) await new Promise((done) => setTimeout(done, 500));
    await new Promise(requestAnimationFrame);
    const began = performance.now();
    drawSky(0, false);
    // Reading one dot makes the page wait until the graphics chip is really done.
    if (skyWorks) chip.readPixels(0, 0, 1, 1, chip.RGBA, chip.UNSIGNED_BYTE, new Uint8Array(4));
    best = Math.min(best, performance.now() - began);
    if (i > 0 && best > 25) break; // clearly slow, so don't keep the page busy any longer
    await new Promise((done) => setTimeout(done, 100));
  }
  return best;
}

function moveSky(yes) {
  skyMoving = yes;
  cancelAnimationFrame(frameWaiting);
  startWatch();
  watch.holding = false;
  if (!yes) { // lightning must not stay in a still picture
    bolt = null;
    splashes = [];
  }
  if (!yes || !pageReady) drawStill();
  if (yes && pageReady) frameWaiting = requestAnimationFrame(nextMoment);
}

// On the first page someone opens, the sky starts to move after the prices have had time to
// load, so it doesn't slow them down. On the next pages it is moving already, so there it
// goes on right away (see part 4).
let pageReady = false;
let pageLoaded = false;
const pageSettled = new Promise(function (done) {
  window.addEventListener("load", function () { setTimeout(done, 1500); });
}).then(function () {
  pageLoaded = true;
  if (pageReady) return;
  pageReady = true;
  if (skyMoving) moveSky(true);
});

function showSky(newSky) {
  nextSky = { ...calmSky, ...newSky };
  // A bright sky makes the text at the top hard to read, so style.css puts a shadow behind
  // it and dims the sky there a little. That goes by the weather and the time of day, so it doesn't flicker as clouds move by.
  const bright = nextSky.day > 0.5 && nextSky.warm < 0.6 && nextSky.dark < 0.7;
  topBox.parentElement.classList.toggle("bright", bright);
  // Clouds, fog and snow are nearly white, so there the top dims more than under a blue sky.
  topDim = !bright ? 0 : nextSky.clouds > 0.6 ? 0.48 : 0.34;
  topBox.parentElement.style.setProperty("--dim", topDim);
  if (!skyMoving || !pageReady) drawStill();
}


// ---------- 4. THE SAME SKY ON THE NEXT PAGE ----------
// Every page of the website is a new page for the browser, so its sky would start over. To
// stop that, a page that closes writes down where every raindrop, snowflake, star and cloud
// is. The next page reads that and goes on from there. It stays in this tab only.
function saveSky() {
  if (!pageReady) return; // it never moved here
  const now = {
    sky, nextSky, skyClock, cloudTime, detail, stars, rain, flakes, splashes, bolt, flashPlace, nextBolt, pageColors,
    slowTimes: watch.slowTimes, width: skyWidth, height: skyHeight,
  };
  const short = function (key, value) {
    return typeof value === "number" ? Math.round(value * 10000) / 10000 : value;
  };
  try {
    sessionStorage.setItem("sky", JSON.stringify(now, short));
  } catch (error) {
    // The browser doesn't allow saving. Then the next page starts with a new sky.
  }
}

function continueSky() {
  let before;
  try {
    before = JSON.parse(sessionStorage.getItem("sky"));
  } catch (error) {
    return false;
  }
  if (!before) return false;
  detail = before.detail;
  fitSky();
  ({ sky, skyClock, cloudTime, flashPlace, nextBolt } = before);
  // In a window with another size, for example a turned phone, the drops get new places.
  if (before.width === skyWidth && Math.abs(before.height - skyHeight) < 150) {
    ({ stars, rain, flakes, splashes, bolt } = before);
  }
  watch.slowTimes = before.slowTimes || 0;
  firstSky = false;
  pageReady = true;
  lastFrame = 0;
  // The first picture gets drawn together with the page. Drawing one here too, and measuring
  // its colors, would only make the change to this page take longer.
  if (before.pageColors) matchPageColor(before.pageColors);
  const moves = skyMoving;
  skyMoving = true;
  showSky(before.nextSky);
  skyMoving = moves;
  return true;
}

startChip();
fitSky();
const skyContinues = continueSky(); // weather.js needs to know this too

// Safari keeps the last few pages in memory for the Back button, with their pictures. A phone
// has little room for that, so a page that is kept makes its pictures tiny.
let picturesFreed = false;
window.addEventListener("pagehide", function (event) {
  saveSky();
  if (!event.persisted) return; // this page is not kept
  cancelAnimationFrame(frameWaiting);
  cancelAnimationFrame(stillWaiting);
  for (const picture of [skyPicture, weatherPicture, topPicture]) picture.width = picture.height = 1;
  picturesFreed = true;
});

// The Back button can bring back a page exactly as it was. Its sky then goes on from the
// page you came from as well.
window.addEventListener("pageshow", function (event) {
  if (!event.persisted) return;
  picturesFreed = false;
  if (!continueSky()) fitSky();
  moveSky(skyMoving);
  if (!skyMoving || !pageReady) drawSky(0); // right away, so nobody sees the empty pictures
});

// The top got taller, for example because a company has a long name.
new ResizeObserver(function () {
  if (tallTop() <= topHeight) return;
  fitTop();
  drawSky(0, !pageColors);
}).observe(topBox.parentElement);

// Safari can run this file before style.css is there. Then the sizes above are wrong, so
// this checks them once everything has loaded.
window.addEventListener("load", function () {
  if (topPicture.style.width === skyPicture.clientWidth + "px" && tallTop() <= topHeight + 1 && topHeight < window.innerHeight) return;
  fitTop();
  drawSky(0, !pageColors);
});

// Phones change the window's height a little while you scroll, so small changes
// are ignored.
window.addEventListener("resize", function () {
  if (window.visualViewport?.scale > 1.01) return; // zoomed in: the sky keeps its size
  const typing = document.activeElement.matches("input, select"); // then it is only the keyboard
  if (window.innerWidth === skyWidth && (typing || Math.abs(window.innerHeight - skyHeight) < 150)) return;
  fitSky();
  if (!skyMoving || !pageReady) drawSky(0);
});

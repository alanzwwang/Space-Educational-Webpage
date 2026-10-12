/* ============================================================
   SPACE ACADEMY — all the interactive parts
   1. Twinkling star sky
   2. Planets (data + true-size toggle)
   3. Moon phase slider
   4. Life of a star
   5. Astronaut quiz
   ============================================================ */

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. TWINKLING STAR SKY ---------- */
(function sky() {
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const colors = ["#a8ccff", "#f4f7ff", "#f4f7ff", "#ffe9a8", "#ffb59e"];
  let stars = [];

  function resize() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    const count = Math.round((innerWidth * innerHeight) / 4500);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: (Math.random() * 1.2 + 0.3) * devicePixelRatio,
      c: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 0.002 + 0.0006,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      ctx.globalAlpha = calm ? 0.8 : 0.45 + 0.55 * Math.abs(Math.sin(s.phase + t * s.speed));
      ctx.fillStyle = s.c;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!calm) requestAnimationFrame(draw);
  }

  addEventListener("resize", () => { resize(); if (calm) draw(0); });
  resize();
  requestAnimationFrame(draw);
})();

/* ---------- 2. PLANETS ----------
   Numbers from NASA's planetary fact sheets.
   cool = size in px for the "cool" view, km = real diameter. */
const PLANETS = [
  {
    name: "Mercury", emoji: "🪨", km: 4879, cool: 34,
    paint: "radial-gradient(circle at 35% 30%, #d6d0c8, #8a8580 60%, #4f4b48)",
    distance: "57.9 million km", day: "176 Earth days", year: "88 Earth days", moons: "0",
    temp: "−180 °C to 430 °C",
    fact: "Mercury is the smallest planet and the closest to the Sun, but it is NOT the hottest. With almost no air to trap heat, its nights get freezing cold.",
  },
  {
    name: "Venus", emoji: "🌋", km: 12104, cool: 46,
    paint: "radial-gradient(circle at 35% 30%, #fff1c4, #e3b968 55%, #a8743a)",
    distance: "108.2 million km", day: "117 Earth days", year: "225 Earth days", moons: "0",
    temp: "about 465 °C",
    fact: "Venus is the hottest planet. Its thick clouds trap heat like a blanket. It also spins backwards, and it takes longer to spin once than to go around the Sun!",
  },
  {
    name: "Earth", emoji: "🌍", km: 12756, cool: 48,
    paint: "radial-gradient(circle at 35% 30%, #7fd3ff, #1f6fd1 55%, #0d3a7a)",
    distance: "149.6 million km", day: "24 hours", year: "365.25 days", moons: "1",
    temp: "about 15 °C on average",
    fact: "Earth is the only planet we know of with liquid water on its surface and life. That extra quarter-day each year is why we have leap years.",
  },
  {
    name: "Mars", emoji: "🔴", km: 6792, cool: 40,
    paint: "radial-gradient(circle at 35% 30%, #ffb08a, #d0532c 55%, #7c2a14)",
    distance: "227.9 million km", day: "24 h 40 min", year: "687 Earth days", moons: "2",
    temp: "about −65 °C on average",
    fact: "Mars is red because its dust contains rusty iron. It has Olympus Mons, the tallest volcano in the solar system, about 2.5 times as tall as Mount Everest.",
  },
  {
    name: "Jupiter", emoji: "🌀", km: 142984, cool: 96,
    paint: "repeating-linear-gradient(170deg, #e9d3b0 0 8%, #c58d5a 8% 14%, #f1e2c8 14% 22%, #a86b43 22% 27%)",
    distance: "778.5 million km", day: "9 h 56 min", year: "11.9 Earth years", moons: "95+",
    temp: "about −110 °C (cloud tops)",
    fact: "Jupiter is so big that more than 1,300 Earths could fit inside it. Its Great Red Spot is a storm wider than Earth that has raged for hundreds of years.",
  },
  {
    name: "Saturn", emoji: "💍", km: 120536, cool: 80, ringed: true,
    paint: "repeating-linear-gradient(170deg, #f3e2b5 0 10%, #d9bd7f 10% 17%, #efdcae 17% 26%)",
    distance: "1.43 billion km", day: "10 h 33 min", year: "29.4 Earth years", moons: "270+",
    temp: "about −140 °C (cloud tops)",
    fact: "Saturn's rings are made of billions of chunks of ice and rock. Saturn is so light for its size that it would float in a giant enough bathtub!",
  },
  {
    name: "Uranus", emoji: "🧊", km: 51118, cool: 62,
    paint: "radial-gradient(circle at 35% 30%, #d9fbff, #7fdde6 55%, #3a9aa8)",
    distance: "2.87 billion km", day: "17 h 14 min", year: "84 Earth years", moons: "28+",
    temp: "about −195 °C",
    fact: "Uranus spins on its side, like a ball rolling around the Sun. Scientists think a giant crash long ago knocked it over.",
  },
  {
    name: "Neptune", emoji: "💨", km: 49528, cool: 60,
    paint: "radial-gradient(circle at 35% 30%, #9cc2ff, #3b63e0 55%, #1b2f8a)",
    distance: "4.5 billion km", day: "16 h 6 min", year: "165 Earth years", moons: "16",
    temp: "about −200 °C",
    fact: "Neptune has the fastest winds in the solar system, over 2,000 km/h. It is so far away that it has only gone around the Sun once since it was discovered in 1846.",
  },
];

const JUPITER_TRUE_PX = 120; // in true-size mode, Jupiter is this wide
let trueSizes = false;
let currentPlanet = 2; // start on Earth

const row = document.getElementById("planetRow");
const card = document.getElementById("planetCard");

PLANETS.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "planet-btn";
  btn.setAttribute("role", "listitem");
  btn.innerHTML = `<span class="planet${p.ringed ? " ringed" : ""}"
      style="--paint:${p.paint}; --delay:${i * -0.4}s"></span>${p.name}`;
  btn.addEventListener("click", () => showPlanet(i));
  row.appendChild(btn);
});

function sizePlanets() {
  row.querySelectorAll(".planet").forEach((el, i) => {
    const p = PLANETS[i];
    const px = trueSizes ? Math.max(3, (p.km / PLANETS[4].km) * JUPITER_TRUE_PX) : p.cool;
    el.style.setProperty("--size", px.toFixed(1) + "px");
  });
}

function showPlanet(i) {
  currentPlanet = i;
  const p = PLANETS[i];
  row.querySelectorAll(".planet-btn").forEach((b, j) => b.classList.toggle("active", j === i));
  const earthsWide = (p.km / PLANETS[2].km).toFixed(2);
  card.innerHTML = `
    <div>
      <h3>${p.emoji} ${p.name}</h3>
      <p class="note">Planet #${i + 1} from the Sun</p>
    </div>
    <ul class="stats">
      <li><span>Width</span><b>${p.km.toLocaleString()} km</b></li>
      <li><span>Earths wide</span><b>${earthsWide}×</b></li>
      <li><span>From the Sun</span><b>${p.distance}</b></li>
      <li><span>One day</span><b>${p.day}</b></li>
      <li><span>One year</span><b>${p.year}</b></li>
      <li><span>Moons</span><b>${p.moons}</b></li>
      <li><span>Temperature</span><b>${p.temp}</b></li>
    </ul>
    <p class="fact">${p.fact}</p>`;
}

const scaleBtn = document.getElementById("scaleBtn");
const scaleNote = document.getElementById("scaleNote");
scaleBtn.addEventListener("click", () => {
  trueSizes = !trueSizes;
  scaleBtn.setAttribute("aria-pressed", trueSizes);
  scaleBtn.textContent = trueSizes ? "✨ Show cool sizes" : "🔭 Show true sizes";
  scaleNote.textContent = trueSizes
    ? "True sizes! See how tiny the rocky planets are next to the giants."
    : "Sizes made cool, not to scale.";
  sizePlanets();
});

sizePlanets();
showPlanet(currentPlanet);

/* ---------- 3. MOON PHASES ---------- */
const LUNAR_MONTH = 29.5;
const PHASES = [
  { name: "New Moon", fact: "The sunny side faces away from us, so the Moon is almost invisible. It's up in the daytime, lost in the Sun's glare." },
  { name: "Waxing Crescent", fact: "\"Waxing\" means growing. A thin smile of light appears on the right side (seen from the Northern Hemisphere)." },
  { name: "First Quarter", fact: "Half the Moon looks lit. It's called \"first quarter\" because the Moon is one quarter of the way around Earth." },
  { name: "Waxing Gibbous", fact: "\"Gibbous\" means bulging. More than half is lit, and it's still growing toward full." },
  { name: "Full Moon", fact: "Earth is between the Sun and Moon, so we see the whole sunny side. If they line up perfectly, we get a lunar eclipse!" },
  { name: "Waning Gibbous", fact: "\"Waning\" means shrinking. The light now disappears from the right side first." },
  { name: "Last Quarter", fact: "Half lit again, but the opposite half from first quarter. You can often spot it in the morning sky." },
  { name: "Waning Crescent", fact: "A last thin sliver before the cycle starts over. One full cycle takes about 29.5 days." },
];

const moonLight = document.getElementById("moonLight");
const slider = document.getElementById("moonSlider");

function drawMoon(day) {
  const p = (day % LUNAR_MONTH) / LUNAR_MONTH; // 0 = new, 0.5 = full
  const c = Math.cos(2 * Math.PI * p);         // shape of the shadow line
  const rx = (50 * Math.abs(c)).toFixed(2);
  let d;
  if (p < 0.5) {
    // waxing: lit on the right
    d = `M60 10 A50 50 0 0 1 60 110 A${rx} 50 0 0 ${c > 0 ? 0 : 1} 60 10Z`;
  } else {
    // waning: lit on the left
    d = `M60 10 A50 50 0 0 0 60 110 A${rx} 50 0 0 ${c < 0 ? 0 : 1} 60 10Z`;
  }
  moonLight.setAttribute("d", d);

  const phase = PHASES[Math.round(p * 8) % 8];
  document.getElementById("phaseName").textContent = phase.name;
  document.getElementById("phaseDay").textContent = `Day ${Number(day).toFixed(1)} of ${LUNAR_MONTH}`;
  document.getElementById("phaseFact").textContent = phase.fact;
}

slider.addEventListener("input", () => drawMoon(slider.value));
drawMoon(slider.value);

/* ---------- 4. LIFE OF A STAR ---------- */
const LIFE = {
  small: [
    { e: "🌫️", t: "Nebula", d: "A giant cloud of gas and dust. Gravity pulls clumps of it together." },
    { e: "🔥", t: "Protostar", d: "The clump squeezes tighter and heats up, glowing as a baby star." },
    { e: "☀️", t: "Main sequence", d: "Hydrogen fuses into helium, and the star shines steadily for billions of years. Our Sun is here now!" },
    { e: "🔴", t: "Red giant", d: "When hydrogen in the core runs low, the star puffs up huge and red. The Sun will do this in about 5 billion years." },
    { e: "🫧", t: "Planetary nebula", d: "The outer layers drift away into a glowing colorful shell." },
    { e: "⚪", t: "White dwarf", d: "The leftover core: Earth-sized, super dense, slowly cooling for trillions of years." },
  ],
  giant: [
    { e: "🌫️", t: "Nebula", d: "A giant cloud of gas and dust. A really big clump starts to collapse." },
    { e: "🔥", t: "Protostar", d: "So much mass piles up that it heats up extra fast." },
    { e: "💙", t: "Blue giant", d: "A huge, hot, blue star. It burns its fuel so fast it lives only millions of years, not billions." },
    { e: "🟥", t: "Red supergiant", d: "It swells into one of the biggest objects in the universe. Some could swallow Jupiter's orbit!" },
    { e: "💥", t: "Supernova", d: "The core collapses and the star explodes, shining brighter than a whole galaxy for weeks." },
    { e: "⚫", t: "Neutron star or black hole", d: "Leftovers become a city-sized neutron star, or, if big enough, a black hole that not even light can escape." },
  ],
};

const lifeList = document.getElementById("lifeCycle");
function showLife(path) {
  lifeList.innerHTML = LIFE[path]
    .map((s, i) => `<li style="--i:${i}"><span class="emoji">${s.e}</span><b>${s.t}</b><p>${s.d}</p></li>`)
    .join("");
  document.querySelectorAll(".path-pick .chip").forEach((b) => {
    const on = b.dataset.path === path;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on);
  });
}
document.querySelectorAll(".path-pick .chip").forEach((b) =>
  b.addEventListener("click", () => showLife(b.dataset.path))
);
showLife("small");

/* ---------- 5. ASTRONAUT QUIZ ---------- */
const QUIZ = [
  { q: "Which planet is the biggest?", a: ["Saturn", "Jupiter", "Neptune", "Earth"], right: 1,
    why: "Jupiter is so big that more than 1,300 Earths could fit inside." },
  { q: "Which planet is the hottest?", a: ["Mercury", "Mars", "Venus", "Jupiter"], right: 2,
    why: "Venus! Its thick clouds trap heat, so it's even hotter than Mercury." },
  { q: "What is the Sun?", a: ["A planet", "A star", "A comet", "A galaxy"], right: 1,
    why: "The Sun is a star, the closest one to Earth." },
  { q: "About how long does the Moon take to go through all its phases?", a: ["7 days", "24 hours", "29.5 days", "365 days"], right: 2,
    why: "One full cycle of phases takes about 29.5 days. That's where the idea of a \"month\" came from." },
  { q: "Why does the Moon have phases?", a: ["Earth's shadow covers it", "We see different amounts of its sunlit half", "Clouds block it", "The Moon changes size"], right: 1,
    why: "The Sun always lights half the Moon. As it orbits Earth, we see more or less of that half." },
  { q: "Which planet spins on its side?", a: ["Uranus", "Mars", "Venus", "Mercury"], right: 0,
    why: "Uranus is tipped over, probably from a giant crash long ago." },
  { q: "How long does sunlight take to reach Earth?", a: ["1 second", "About 8 minutes", "About 1 day", "1 year"], right: 1,
    why: "About 8 minutes and 20 seconds. You're seeing the Sun as it was 8 minutes ago!" },
  { q: "What can be left after a giant star explodes?", a: ["A white dwarf", "A new planet", "A comet", "A neutron star or black hole"], right: 3,
    why: "Giant stars go supernova and leave a neutron star or a black hole." },
  { q: "On which planet is a day longer than a year?", a: ["Earth", "Venus", "Jupiter", "Neptune"], right: 1,
    why: "Venus takes 243 Earth days to spin once but only 225 days to orbit the Sun." },
  { q: "What is the name of our galaxy?", a: ["Andromeda", "The Milky Way", "The Solar System", "Orion"], right: 1,
    why: "We live in the Milky Way, a spiral galaxy with hundreds of billions of stars." },
];

const quizBox = document.getElementById("quizBox");
let qIndex = 0;
let score = 0;

function renderQuestion() {
  const item = QUIZ[qIndex];
  quizBox.innerHTML = `
    <p class="q-progress">Question ${qIndex + 1} of ${QUIZ.length} · Score ${score}</p>
    <div class="q-bar"><i style="width:${(qIndex / QUIZ.length) * 100}%"></i></div>
    <p class="q-text">${item.q}</p>
    <div class="answers">
      ${item.a.map((txt, i) => `<button class="answer" data-i="${i}">${txt}</button>`).join("")}
    </div>
    <p class="explain" aria-live="polite"></p>`;

  quizBox.querySelectorAll(".answer").forEach((btn) =>
    btn.addEventListener("click", () => choose(Number(btn.dataset.i)))
  );
}

function choose(i) {
  const item = QUIZ[qIndex];
  const buttons = quizBox.querySelectorAll(".answer");
  buttons.forEach((b) => (b.disabled = true));
  buttons[item.right].classList.add("right");

  const correct = i === item.right;
  if (correct) score++;
  else buttons[i].classList.add("wrong");

  const explain = quizBox.querySelector(".explain");
  explain.textContent = (correct ? "✅ Correct! " : "❌ Not quite. ") + item.why;

  const next = document.createElement("button");
  next.className = "btn";
  next.textContent = qIndex + 1 < QUIZ.length ? "Next question →" : "See my badge 🏅";
  next.addEventListener("click", () => {
    qIndex++;
    qIndex < QUIZ.length ? renderQuestion() : renderBadge();
  });
  quizBox.appendChild(next);
  next.focus();
}

function renderBadge() {
  const [medal, title] =
    score === QUIZ.length ? ["🏆", "Commander! A perfect score!"] :
    score >= 7 ? ["🥇", "Astronaut: mission accomplished!"] :
    score >= 4 ? ["🧑‍🚀", "Cadet: almost ready for launch!"] :
                 ["🛰️", "Trainee: fly the mission again!"];
  quizBox.innerHTML = `
    <div class="badge">
      <span class="medal">${medal}</span>
      <h3>${title}</h3>
      <p>You scored <strong>${score} / ${QUIZ.length}</strong>.</p>
      <button class="btn" id="retry">Retake the exam ↻</button>
    </div>`;
  document.getElementById("retry").addEventListener("click", () => {
    qIndex = 0;
    score = 0;
    renderQuestion();
  });
}

renderQuestion();

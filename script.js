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
// Every exam is different: 10 questions picked at random from a big bank, plus number
// questions made up on the spot, with the answer buttons shuffled too. No memorising!
const BANK = [
  { q: "Which planet is the biggest?", a: ["Jupiter", "Saturn", "Neptune", "Earth"],
    why: "Jupiter is so big that more than 1,300 Earths could fit inside." },
  { q: "Which planet is the hottest?", a: ["Venus", "Mercury", "Mars", "Jupiter"],
    why: "Venus! Its thick clouds trap heat, so it's even hotter than Mercury." },
  { q: "What is the Sun?", a: ["A star", "A planet", "A comet", "A galaxy"],
    why: "The Sun is a star, the closest one to Earth." },
  { q: "About how long does the Moon take to go through all its phases?", a: ["29.5 days", "7 days", "24 hours", "365 days"],
    why: "One full cycle of phases takes about 29.5 days. That's where the idea of a \"month\" came from." },
  { q: "Why does the Moon have phases?", a: ["We see different amounts of its sunlit half", "Earth's shadow covers it", "Clouds block it", "The Moon changes size"],
    why: "The Sun always lights half the Moon. As it orbits Earth, we see more or less of that half." },
  { q: "Which planet spins on its side?", a: ["Uranus", "Mars", "Venus", "Mercury"],
    why: "Uranus is tipped over, probably from a giant crash long ago." },
  { q: "How long does sunlight take to reach Earth?", a: ["About 8 minutes", "1 second", "About 1 day", "1 year"],
    why: "About 8 minutes and 20 seconds. You're seeing the Sun as it was 8 minutes ago!" },
  { q: "What can be left after a giant star explodes?", a: ["A neutron star or black hole", "A white dwarf", "A new planet", "A comet"],
    why: "Giant stars go supernova and leave a neutron star or a black hole." },
  { q: "On which planet is a day longer than a year?", a: ["Venus", "Earth", "Jupiter", "Neptune"],
    why: "Venus takes 243 Earth days to spin once but only 225 days to orbit the Sun." },
  { q: "What is the name of our galaxy?", a: ["The Milky Way", "Andromeda", "The Solar System", "Orion"],
    why: "We live in the Milky Way, a spiral galaxy with hundreds of billions of stars." },
  { q: "Which planet is closest to the Sun?", a: ["Mercury", "Venus", "Earth", "Mars"],
    why: "Mercury is the closest planet to the Sun, and also the smallest planet." },
  { q: "Which planet is called the Red Planet?", a: ["Mars", "Jupiter", "Venus", "Saturn"],
    why: "Mars looks red because its dust is full of iron oxide, which is rust!" },
  { q: "Which planet has the biggest, brightest rings?", a: ["Saturn", "Jupiter", "Uranus", "Mercury"],
    why: "All four giant planets have rings, but Saturn's are by far the biggest and brightest. They're made of ice and rock." },
  { q: "Where is Olympus Mons, the biggest volcano in the Solar System?", a: ["Mars", "Earth", "Venus", "The Moon"],
    why: "Olympus Mons on Mars is about 22 km high, around two and a half times taller than Mount Everest." },
  { q: "How many planets are in our Solar System?", a: ["8", "9", "7", "10"],
    why: "There are 8 planets. Pluto was reclassified as a dwarf planet in 2006." },
  { q: "Which planet is farthest from the Sun?", a: ["Neptune", "Uranus", "Saturn", "Pluto"],
    why: "Neptune is the farthest planet. Pluto is farther out but is a dwarf planet." },
  { q: "Who was the first person to walk on the Moon?", a: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Sally Ride"],
    why: "Neil Armstrong stepped onto the Moon on 20 July 1969, during Apollo 11. Buzz Aldrin followed him." },
  { q: "What is a light-year?", a: ["How far light travels in one year", "How long a year is on another planet", "A very bright year", "How long the Sun takes to spin once"],
    why: "A light-year is a distance, not a time: about 9.5 trillion kilometres." },
  { q: "Which star is the closest to us after the Sun?", a: ["Proxima Centauri", "Sirius", "Polaris", "Betelgeuse"],
    why: "Proxima Centauri is about 4.2 light-years away. Its light takes over 4 years to reach us." },
  { q: "On which planet is the Great Red Spot?", a: ["Jupiter", "Mars", "Saturn", "Neptune"],
    why: "The Great Red Spot is a giant storm on Jupiter that is wider than Earth." },
  { q: "What causes day and night on Earth?", a: ["Earth spinning", "The Sun moving around Earth", "The Moon blocking the Sun", "Clouds"],
    why: "Earth spins once about every 24 hours, so your side turns toward the Sun and then away from it." },
  { q: "What is a \"shooting star\" really?", a: ["A meteor burning up in the air", "A star falling", "A comet crashing", "A satellite"],
    why: "A shooting star is a tiny bit of space rock (a meteor) burning up as it zooms into Earth's atmosphere." },
  { q: "What colour are the hottest stars?", a: ["Blue", "Red", "Orange", "Yellow"],
    why: "The hottest stars glow blue-white. Cooler stars look orange or red." },
  { q: "What kind of object is Pluto now called?", a: ["A dwarf planet", "A planet", "A moon", "A comet"],
    why: "In 2006 astronomers decided Pluto is a dwarf planet, because it hasn't cleared its orbit of other objects." },
  { q: "Why can astronauts' footprints stay on the Moon for millions of years?", a: ["There is no wind or rain to wipe them away", "The Moon is frozen", "They were glued down", "The Moon spins too slowly"],
    why: "The Moon has almost no air, so there's no wind or rain to erase the footprints." },
  { q: "How many moons does Mars have?", a: ["2", "0", "1", "4"],
    why: "Mars has two small moons, Phobos and Deimos." },
  { q: "Compared with Earth, how strong is gravity on the Moon?", a: ["About 1/6 as strong", "Twice as strong", "Exactly the same", "There is no gravity"],
    why: "The Moon's gravity is about one-sixth of Earth's, which is why astronauts could bounce around." },
  { q: "What is at the centre of our Solar System?", a: ["The Sun", "Earth", "Jupiter", "A black hole"],
    why: "All the planets orbit the Sun, which holds more than 99.8% of the Solar System's mass." },
  { q: "What is a comet mostly made of?", a: ["Ice and dust", "Fire", "Gold", "Gas only"],
    why: "Comets are \"dirty snowballs\" of ice and dust. Near the Sun the ice turns to gas and makes a glowing tail." },
  { q: "Which planet do we live on?", a: ["Earth", "Mars", "Venus", "Mercury"],
    why: "We live on Earth, the third planet from the Sun and the only place we know has life." },
];

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// number questions, made up fresh every time (correct answer first)
const MAKERS = [
  () => { const w = 6 * rnd(4, 10);
    return { q: `You weigh ${w} kg on Earth. About how much would a scale show on the Moon?`, a: [`About ${w / 6} kg`, `About ${w / 2} kg`, `${w} kg`, `About ${w * 6} kg`],
      why: `Moon gravity is about 1/6 of Earth's, so ${w} ÷ 6 = ${w / 6} kg.` }; },
  () => { const w = 10 * rnd(3, 8), m = Math.round(w * 0.38);
    return { q: `You weigh ${w} kg on Earth. About how much would a scale show on Mars?`, a: [`About ${m} kg`, `About ${w * 2} kg`, `${w} kg`, `About ${Math.round(w / 10)} kg`],
      why: `Gravity on Mars is about 38% of Earth's: ${w} × 0.38 ≈ ${m} kg.` }; },
  () => { const s = [1000, 2000, 4000, 8000][rnd(0, 3)], h = 384000 / s;
    return { q: `A spaceship flies ${s.toLocaleString("en-US")} km every hour. The Moon is about 384,000 km away. About how long does the trip take?`, a: [`About ${h} hours`, `About ${h * 2} hours`, `About ${h / 2} hours`, `About ${h * 10} hours`],
      why: `384,000 ÷ ${s.toLocaleString("en-US")} = ${h} hours. (The Apollo astronauts took about 3 days.)` }; },
  () => { const age = rnd(8, 15), mars = Math.round(age / 1.88);
    return { q: `A year on Mars lasts about 1.88 Earth years. If you are ${age} on Earth, about how old would you be in Mars years?`, a: [`About ${mars}`, `About ${age * 2}`, `${age}`, `About ${age + 5}`],
      why: `Mars takes longer to go around the Sun, so you'd have had fewer birthdays: ${age} ÷ 1.88 ≈ ${mars}.` }; },
];

function makeQuiz() {
  const picked = shuffle(BANK).slice(0, 7).concat(shuffle(MAKERS).slice(0, 3).map((m) => m()));
  return shuffle(picked).map((item) => {
    const order = shuffle(item.a.map((_, i) => i));            // item.a[0] is always the right answer
    return { q: item.q, a: order.map((i) => item.a[i]), right: order.indexOf(0), why: item.why };
  });
}
let QUIZ = makeQuiz();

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
      <button class="btn" id="retry">Take a brand-new exam ↻</button>
    </div>`;
  document.getElementById("retry").addEventListener("click", () => {
    qIndex = 0;
    score = 0;
    QUIZ = makeQuiz(); // a brand-new exam every time
    renderQuestion();
  });
}

renderQuestion();

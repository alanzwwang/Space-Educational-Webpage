/* Built by tools/build-adult.cjs from tools/quiz-engine.js + tools/adult/space.quiz.js. */
/* ============================================================
   🏆 Mathematics Learning: the Quiz
   Every quiz is made up fresh: each question maker below picks
   new random numbers, so no two quizzes are the same and there
   is nothing to memorise. Answers are only shown after the whole
   quiz is submitted.
   ============================================================ */
(function () {
  "use strict";

  // ---------- helpers ----------
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; };
  var lcm = function (a, b) { return Math.abs(a * b) / gcd(a, b); };
  var nz = function (a, b) { var x; do { x = R(a, b); } while (x === 0); return x; };
  var f = function (n) { return n < 0 ? "−" + (-n) : String(n); };              // −5 with a real minus sign
  var p = function (n) { return n < 0 ? "(" + f(n) + ")" : String(n); };          // (−5) in brackets when negative
  var fr = function (n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? f(n) : f(n) + "/" + d; };
  var fact = function (n) { return n <= 1 ? 1 : n * fact(n - 1); };
  var P = function (n, k) { return k < 0 || k > n ? 0 : fact(n) / fact(n - k); };
  var C = function (n, k) { return P(n, k) / fact(k); };
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  var SUB = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  var sup = function (n) { return String(n).split("").map(function (c) { return SUP[c]; }).join(""); };
  var sub = function (n) { return String(n).split("").map(function (c) { return SUB[c]; }).join(""); };
  var big = function (n) { return n.toLocaleString("en-US"); };
  // polynomial with the highest power first: poly([3, -5]) = "3x − 5"
  function poly(cs, v) {
    v = v || "x"; var n = cs.length - 1, s = "";
    cs.forEach(function (c, i) {
      var pw = n - i; if (c === 0) return;
      var a = Math.abs(c), coef = (a === 1 && pw > 0) ? "" : String(a), t = coef + (pw === 0 ? "" : pw === 1 ? v : v + sup(pw));
      s += s ? (c < 0 ? " − " : " + ") + t : (c < 0 ? "−" : "") + t;
    });
    return s || "0";
  }
  var plusMinus = function (b) { return b < 0 ? " − " + (-b) : " + " + b; }; // " + 3" or " − 3"
  function cx(a, b) { // complex number a + bi
    if (b === 0) return f(a);
    var bi = (Math.abs(b) === 1 ? "" : Math.abs(b)) + "i";
    if (a === 0) return (b < 0 ? "−" : "") + bi;
    return f(a) + (b < 0 ? " − " : " + ") + bi;
  }
  function mat(M) {
    var w = 0; M.forEach(function (r) { r.forEach(function (x) { w = Math.max(w, f(x).length); }); });
    return '<pre class="qz-mat">' + M.map(function (r) { return "[ " + r.map(function (x) { var s = f(x); while (s.length < w) s = " " + s; return s; }).join("  ") + " ]"; }).join("\n") + "</pre>";
  }
  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];

  // a question with a typed number answer
  function num(q, ans, show, why, o) {
    var x = { kind: "num", q: q, ans: ans, show: show == null ? f(ans) : show, why: why };
    if (o) for (var k in o) x[k] = o[k];
    return x;
  }
  // a multiple-choice question (correct answer first, then wrong ones)
  function ch(q, correct, wrong, why) {
    var opts = [correct];
    wrong.forEach(function (w) { if (opts.indexOf(w) < 0 && opts.length < 4) opts.push(w); });
    opts = shuffle(opts);
    return { kind: "choice", q: q, opts: opts, ans: opts.indexOf(correct), show: correct, why: why };
  }
  var YN = function (yes) { return yes ? ["Yes", "No"] : ["No", "Yes"]; };

  // ---------- the question makers, one list per topic ----------
  var G = {};
    // Adult assessment question makers for Space Academy (plugged into the Mathematics Learning quiz engine).
  G["space"] = [
    // Kepler's third law (years, AU): P² = a³
    function () { var k = R(2, 6), a = k * k, P = k * k * k;
      if (Math.random() < 0.5) return num("A body orbits the Sun with semi-major axis a = " + a + " AU. Using Kepler's third law, what is its orbital period in years?", P, null, "P² = a³ (P in years, a in AU), so P = a^(3/2) = " + a + "^(3/2) = " + P + " years.");
      return num("A body orbits the Sun with a period of " + P + " years. What is its semi-major axis in AU?", a, null, "a³ = P², so a = P^(2/3) = " + P + "^(2/3) = " + a + " AU."); },
    // inverse-square flux
    function () { var d = pick([2, 3, 4, 5, 10]);
      return num("A planet orbits at " + d + " AU from the Sun. What fraction of the solar flux received at Earth (1 AU) does it receive? (Type a fraction.)", 1 / (d * d), "1/" + (d * d), "Flux falls off as 1/d²: (1/" + d + ")² = 1/" + (d * d) + "."); },
    // parallax
    function () { var p = pick([0.5, 0.25, 0.2, 0.1, 0.05, 0.04, 0.02, 0.01]), d = Math.round(1 / p);
      return num("A star has a parallax of " + p + " arcseconds. How far away is it, in parsecs?", d, null, "d (pc) = 1 / p (arcsec) = 1 / " + p + " = " + d + " pc."); },
    // distance modulus
    function () { var k = R(1, 4), d = 10 * Math.pow(10, k), M = R(-5, 10), m = M + 5 * k;
      return num("A star with absolute magnitude M = " + f(M) + " lies " + big(d) + " pc away. What is its apparent magnitude m?", m, null, "m − M = 5 log₁₀(d / 10 pc) = 5 log₁₀(" + big(d / 10) + ") = " + (5 * k) + ", so m = " + f(M) + " + " + (5 * k) + " = " + f(m) + "."); },
    // Wien's law
    function () { var c = pick([[2898, 1000], [5796, 500], [9660, 300], [14490, 200], [28980, 100], [3622.5, 800]]);
      return num("A blackbody has temperature T = " + big(c[0]) + " K. Using Wien's law (b ≈ 2.898 × 10⁻³ m·K), at what wavelength does it emit most strongly, in nanometres?", c[1], null, "λ_max = b / T = 2.898 × 10⁻³ / " + big(c[0]) + " m = " + c[1] + " nm.", { tol: 1 }); },
    // Stefan–Boltzmann luminosity
    function () { var r = R(1, 4), t = pick([1, 2, 3]), L = r * r * t * t * t * t;
      if (r === 1 && t === 1) { r = 2; L = 4; }
      return num("A star has " + r + " times the Sun's radius and " + t + " times its surface temperature. How many times the Sun's luminosity does it emit?", L, null, "L ∝ R² T⁴, so L / L☉ = " + r + "² × " + t + "⁴ = " + (r * r) + " × " + (t * t * t * t) + " = " + L + "."); },
    // main-sequence lifetime t ∝ M^−2.5
    function () { var M = pick([4, 9, 16, 0.25]), t = 10 * Math.pow(M, -2.5), show = t >= 1 ? String(Math.round(t * 1000) / 1000) : String(Math.round(t * 1000) / 1000);
      var opts = [t, t * 4, t / 4, 10 / M].map(function (x) { return (Math.round(x * 1000) / 1000) + " Gyr"; });
      return ch("Taking L ∝ M^3.5 and a solar main-sequence lifetime of 10 Gyr, roughly how long does a " + M + " M☉ star stay on the main sequence?", opts[0], opts.slice(1), "t ∝ M / L ∝ M^(−2.5), so t ≈ 10 Gyr × " + M + "^(−2.5) ≈ " + show + " Gyr."); },
    // Schwarzschild radius
    function () { var M = R(2, 30), rs = 2.95 * M;
      return num("What is the Schwarzschild radius of a non-rotating black hole of " + M + " solar masses, in km? (Use 2.95 km per solar mass; round to 1 decimal place.)", rs, (Math.round(rs * 10) / 10).toFixed(1), "R_s = 2GM/c² ≈ 2.95 km × (M / M☉) = 2.95 × " + M + " ≈ " + (Math.round(rs * 10) / 10).toFixed(1) + " km.", { tol: 0.06 }); },
    // escape velocity
    function () { var c = pick([[4, 1], [8, 2], [9, 1], [1, 4], [2, 8], [16, 4], [1, 9], [27, 3]]), v = 11.2 * Math.sqrt(c[0] / c[1]);
      return num("A planet has " + c[0] + " Earth masses and " + c[1] + " Earth radii. Taking Earth's escape velocity as 11.2 km/s, what is its escape velocity in km/s? (Round to 1 decimal place.)", v, v.toFixed(1), "v_esc = √(2GM/R) ∝ √(M/R), so v = 11.2 × √(" + c[0] + "/" + c[1] + ") = 11.2 × " + Math.sqrt(c[0] / c[1]) + " = " + v.toFixed(1) + " km/s.", { tol: 0.06 }); },
    // surface gravity
    function () { var c = pick([[4, 2], [8, 2], [1, 2], [9, 3], [18, 3], [2, 1], [3, 1]]), g = 9.8 * c[0] / (c[1] * c[1]);
      return num("A planet has " + c[0] + " Earth masses and " + c[1] + " Earth radii. Taking g = 9.8 m/s² on Earth, what is its surface gravity in m/s²? (Round to 2 decimal places.)", g, String(Math.round(g * 100) / 100), "g ∝ M/R², so g = 9.8 × " + c[0] + " / " + c[1] + "² = " + (Math.round(g * 100) / 100) + " m/s².", { tol: 0.006 }); },
    // synodic period
    function () { var P = pick([2, 3, 4, 5, 6]), S = P / (P - 1);
      return num("A planet orbits the Sun in " + P + " years. What is its synodic period as seen from Earth, in years? (Type a fraction or a decimal.)", S, fr(P, P - 1), "1/S = 1/1 − 1/" + P + " = " + fr(P - 1, P) + ", so S = " + fr(P, P - 1) + " years.", { tol: 0.006 }); },
    // Hubble law
    function () { var d = 10 * R(2, 40), v = 70 * d;
      if (Math.random() < 0.5) return num("Taking H₀ = 70 km/s/Mpc, what recession velocity (km/s) does Hubble's law give for a galaxy " + d + " Mpc away?", v, big(v), "v = H₀ d = 70 × " + d + " = " + big(v) + " km/s.");
      return num("A galaxy recedes at " + big(v) + " km/s. Taking H₀ = 70 km/s/Mpc, how far away is it in Mpc?", d, null, "d = v / H₀ = " + big(v) + " / 70 = " + d + " Mpc."); },
    // tidal force ∝ M/d³
    function () { var k = pick([2, 3, 4, 10]);
      return num("If the Moon were " + k + " times farther from Earth, by what factor would its tidal force on Earth change? (Type a fraction.)", 1 / (k * k * k), "1/" + (k * k * k), "The tidal (differential) force scales as M/d³, so it becomes (1/" + k + ")³ = 1/" + (k * k * k) + " as strong."); },
    // light travel time
    function () { var c = pick([[1, "Earth"], [1.52, "Mars (mean distance)"], [5.2, "Jupiter (mean distance)"], [9.58, "Saturn (mean distance)"], [30.1, "Neptune (mean distance)"]]), t = 8.317 * c[0];
      return num("Light travels 1 AU in about 499 s. How many minutes does sunlight take to reach " + c[1] + ", at " + c[0] + " AU? (Round to 1 decimal place.)", t, t.toFixed(1), "t = 499 s × " + c[0] + " = " + Math.round(499 * c[0]) + " s ≈ " + t.toFixed(1) + " min.", { tol: 0.15 }); },
    // Roche limit (fluid): d ≈ 2.44 R (ρ_M/ρ_m)^(1/3)
    function () { var r = pick([[1, 1], [8, 1], [27, 1], [1, 8]]), x = 2.44 * Math.cbrt(r[0] / r[1]);
      return ch("For a fluid satellite, the Roche limit is d ≈ 2.44 R (ρ_primary / ρ_satellite)^(1/3). If the primary is " + r[0] + "/" + r[1] + " times as dense as the satellite, the Roche limit is about:", (Math.round(x * 100) / 100) + " primary radii", [(Math.round(2.44 * r[0] / r[1] * 100) / 100) + " primary radii", (Math.round(2.44 * Math.sqrt(r[0] / r[1]) * 100) / 100 + 0.5) + " primary radii", "1 primary radius"], "d ≈ 2.44 × (" + r[0] + "/" + r[1] + ")^(1/3) = 2.44 × " + Math.cbrt(r[0] / r[1]) + " ≈ " + (Math.round(x * 100) / 100) + " primary radii."); },
  ];

  /* MAKERS:END */

  // ---------- checking typed answers ----------
  function parse(s) {
    s = String(s).trim().toLowerCase().replace(/[−–—]/g, "-").replace(/\s+/g, " ").replace(/^[a-z]\s*=\s*/, "").replace(/^([-+])\s+/, "$1").replace(/½/g, " 1/2").replace(/¼/g, " 1/4").replace(/¾/g, " 3/4").replace(/⅓/g, " 1/3").replace(/⅔/g, " 2/3").trim().replace(/\s+/g, " ")
      .replace(/(\d),(?=\d{3}(\D|$))/g, "$1").replace(/\s*(π|pi|°|º|degrees?|mg|m|metres?|meters?)$/, "").trim();
    var m;
    if ((m = s.match(/^(-?)(\d+) (\d+)\s*\/\s*(\d+)$/)) && +m[4] !== 0) { var v = +m[2] + +m[3] / +m[4]; return { v: m[1] ? -v : v, mixed: [+m[3], +m[4]] }; }
    if ((m = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/))) { if (+m[2] === 0) return null; return { v: +m[1] / +m[2], fr: [+m[1], +m[2]] }; }
    if (/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return { v: +s };
    return null;
  }
  function grade(q, val) {
    if (q.kind === "choice") return val === q.ans ? "right" : "wrong";
    var x = parse(val); if (!x) return "wrong";
    var tol = q.tol != null ? q.tol : 1e-9 * Math.max(1, Math.abs(q.ans));
    if (Math.abs(x.v - q.ans) > tol) return "wrong";
    if (q.lowest && x.fr && Number.isInteger(x.fr[0]) && Number.isInteger(x.fr[1]) && (gcd(x.fr[0], x.fr[1]) !== 1 || Math.abs(x.fr[1]) === 1)) return "simplify";
    if (q.lowest && x.mixed && (gcd(x.mixed[0], x.mixed[1]) !== 1 || x.mixed[0] >= x.mixed[1])) return "simplify";
    return "right";
  }

  // ---------- the quiz on the page ----------
  var N = 10; // questions per quiz
  function makeQuiz(gens) {
    var qs = [], seen = {}, order = [], guard = 0;
    while (qs.length < N && guard++ < 400) {
      if (!order.length) order = shuffle(gens.map(function (_, i) { return i; }));
      var q; try { q = gens[order.pop()](); } catch (e) { continue; }
      if (!q || seen[q.q]) continue;
      seen[q.q] = 1; qs.push(q);
    }
    return qs;
  }

  // Adult questions sometimes write powers/indices as x^(…), x^y, a_{…}, a_ij: show them as real super/subscripts.
  var NICE = function (h) {
    var B = "(?<=[\\p{L}\\p{N}\\p{M})\\]}|‖′∑∏∫∮⋂⋃₀-₌ₐ-ₜ×]|</su[bp]>)";
    var P2 = "(?:[^()<>]|\\((?:[^()<>]|\\([^()<>]*\\))*\\))";
    var rules = [
      [/\^\{([^{}<>]{1,80})\}/g, "<sup>$1</sup>"], [/_\{([^{}<>]{1,80})\}/g, "<sub>$1</sub>"],
      [/([\p{L}])\^([\p{L}])\^([\p{L}∞])/gu, "$1<sup>$2<sup>$3</sup></sup>"],
      [new RegExp(B + "\\^(\\|[^|<>]{1,20}\\||⌊[^⌋<>]{1,20}⌋|⌈[^⌉<>]{1,20}⌉|[ℕℤℚℝℂ⊥∞×𝔄-𝔷](?:\\([^()<>]{1,20}\\))?)", "gu"), "<sup>$1</sup>"],
      [new RegExp(B + "\\^\\((" + P2 + "{1,60})\\)", "gu"), "<sup>$1</sup>"],
      [new RegExp(B + "\\^(\\p{L}{1,6}\\([^()<>]{1,30}\\))", "gu"), "<sup>$1</sup>"],
      [new RegExp(B + "\\^([−-]?[\\p{L}\\p{N}∞×]{1,3})(?![\\p{L}\\p{N}({])", "gu"), "<sup>$1</sup>"],
      [new RegExp(B + "_\\((" + P2 + "{1,60})\\)", "gu"), "<sub>$1</sub>"],
      [new RegExp(B + "_([\\p{L}\\p{N}∞]{1,4})(?![\\p{L}\\p{N}{_])", "gu"), "<sub>$1</sub>"]
    ];
    for (var i = 0; i < 4; i++) { var n = h; rules.forEach(function (r) { n = n.replace(r[0], r[1]); }); if (n === h) break; h = n; }
    return h;
  };
  function niceMath(h) { return NICE(String(h)).replace(/(^|[\s(=,:])-(\d)/g, "$1−$2"); }

  function start() {
    var box = document.getElementById("quiz"); if (!box) return;
    var topic = box.getAttribute("data-topic"), gens = G[topic];
    if (!gens) { box.innerHTML = "<p>This quiz is coming soon.</p>"; return; }
    var ADULT = box.getAttribute("data-mode") === "adult";
    // wording for the two modes
    var W = ADULT ? {
      best: "Best score so far: ", tip: "Enter integers, decimals or fractions, e.g. <b>12</b>, <b>-5</b>, <b>0.75</b>, <b>3/4</b>.",
      submit: "Submit", blank: function (n) { return n + " question" + (n > 1 ? "s are" : " is") + " unanswered. Press Submit again to submit anyway."; },
      right: "Correct.", left: "Not answered.", simplify: "Correct value, but not fully simplified.", wrong: "Incorrect.", answer: "Answer: ", why: "",
      score: function (s) { return "Score: <strong>" + s + " / " + N + "</strong>"; },
      msg: function (p) { return p === 1 ? "All answers correct." : p >= 0.7 ? "Review the solutions to the questions you missed." : "Review the relevant lessons, then attempt a new assessment."; },
      again: "New assessment"
    } : {
      best: "⭐ Your best score so far: ", tip: "💡 Type whole numbers like <b>12</b>, negatives like <b>-5</b> and fractions like <b>3/4</b>.",
      submit: "📝 Submit my quiz", blank: function (n) { return "✋ You left " + n + " question" + (n > 1 ? "s" : "") + " blank. Press Submit again to hand it in anyway, or fill " + (n > 1 ? "them" : "it") + " in first."; },
      right: "✅ Correct!", left: "⬜ Left blank.", simplify: "🟡 Right value, but simplify it all the way!", wrong: "❌ Not quite.", answer: "The answer is ", why: "💭 ",
      score: function (s) { return "You got <strong>" + s + " out of " + N + "</strong>!"; },
      msg: function (p) { return p === 1 ? "🏆 PERFECT SCORE! You're a math superstar!" : p >= 0.8 ? "🌟 Awesome work!" : p >= 0.6 ? "👍 Nice job! Check the ones you missed below." : p >= 0.4 ? "💪 Good try! Read the explanations, then try a new quiz." : "📚 Keep going! Look back at the lessons, then try a brand-new quiz."; },
      again: "🔄 Try a brand-new quiz"
    };
    var KEY = "quizBest." + (ADULT ? "adult." : "") + topic, qs, answers, warned;

    function best() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

    function render() {
      qs = makeQuiz(gens); answers = []; warned = false;
      var b = best();
      var html = (b ? '<p class="qz-best">' + W.best + '<strong>' + b + "/" + N + "</strong></p>" : "") +
        '<p class="qz-tip">' + W.tip + '</p><ol class="qz-list">';
      qs.forEach(function (q, i) {
        html += '<li class="qz-q" id="qz-' + i + '"><p class="qz-num">Question ' + (i + 1) + ' of ' + N + '</p><div class="qz-text">' + (ADULT ? niceMath(q.q) : q.q) + "</div>";
        if (q.kind === "num") html += '<label class="qz-label">' + (ADULT ? "Answer:" : "Your answer:") + ' <input class="qz-in" type="text" aria-label="' + (ADULT ? "Answer" : "Your answer") + ' to question ' + (i + 1) + '" autocomplete="off" autocapitalize="off" spellcheck="false" data-i="' + i + '"></label>';
        else html += '<div class="qz-opts" role="radiogroup" aria-label="Choices for question ' + (i + 1) + '">' + q.opts.map(function (o, j) {
          return '<label class="qz-opt"><input type="radio" name="qz-' + i + '" value="' + j + '" data-i="' + i + '"> <span>' + (ADULT ? niceMath(o) : o) + "</span></label>"; }).join("") + "</div>";
        html += '<div class="qz-result" hidden></div></li>';
      });
      html += '</ol><p class="qz-warn" role="alert" hidden></p><div class="qz-actions"><button type="button" class="btn qz-submit">' + W.submit + '</button></div><div class="qz-score" aria-live="polite" hidden></div>';
      box.innerHTML = html;
      box.querySelector(".qz-submit").addEventListener("click", submit);
      box.querySelectorAll(".qz-in").forEach(function (inp) { inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var n = box.querySelector("#qz-" + (+inp.dataset.i + 1) + " input"); if (n) n.focus(); } }); });
    }

    function read() {
      return qs.map(function (q, i) {
        if (q.kind === "num") { var v = box.querySelector('.qz-in[data-i="' + i + '"]').value; return v.trim() ? v : null; }
        var c = box.querySelector('input[name="qz-' + i + '"]:checked'); return c ? +c.value : null;
      });
    }

    function submit() {
      answers = read();
      var blank = answers.filter(function (a) { return a === null; }).length, warn = box.querySelector(".qz-warn");
      if (blank && !warned) {
        warned = true; warn.hidden = false;
        warn.textContent = W.blank(blank);
        var first = answers.indexOf(null); var el = box.querySelector("#qz-" + first); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      warn.hidden = true;
      var score = 0;
      qs.forEach(function (q, i) {
        var g = answers[i] === null ? "blank" : grade(q, answers[i]), li = box.querySelector("#qz-" + i), res = li.querySelector(".qz-result");
        if (g === "right") score++;
        li.classList.add(g === "right" ? "qz-right" : "qz-wrong");
        li.querySelectorAll("input").forEach(function (x) { x.disabled = true; });
        if (q.kind === "choice") li.querySelectorAll(".qz-opt").forEach(function (lab, j) { if (j === q.ans) lab.classList.add("qz-correct-opt"); });
        res.hidden = false;
        res.innerHTML = (g === "right" ? "<p><strong>" + W.right + "</strong></p>" : "<p><strong>" + (g === "blank" ? W.left : g === "simplify" ? W.simplify : W.wrong) + "</strong> " + W.answer + "<strong>" + (ADULT ? niceMath(q.show) : q.show) + "</strong>.</p>") +
          '<p class="qz-why">' + W.why + (ADULT ? niceMath(q.why) : q.why) + "</p>";
      });
      try { var b = +best() || 0; if (score > b) localStorage.setItem(KEY, String(score)); } catch (e) { /* fine */ }
      var pct = score / N, msg = W.msg(pct);
      var sc = box.querySelector(".qz-score"); sc.hidden = false;
      sc.innerHTML = '<p class="qz-big">' + W.score(score) + "</p><p>" + msg + '</p><button type="button" class="btn qz-again">' + W.again + '</button>';
      box.querySelector(".qz-actions").hidden = true;
      sc.querySelector(".qz-again").addEventListener("click", function () { render(); box.scrollIntoView({ behavior: "smooth", block: "start" }); });
      var top = box.querySelector(".qz-score"); box.insertBefore(top, box.firstChild); top.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    render();
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.MathQuiz = { G: G, grade: grade, parse: parse, makeQuiz: makeQuiz };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  } else if (typeof module !== "undefined") {
    module.exports = { G: G, grade: grade, parse: parse, makeQuiz: makeQuiz, niceMath: niceMath };
  }
})();

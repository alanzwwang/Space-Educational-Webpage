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

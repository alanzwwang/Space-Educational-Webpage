Lunar Science — An Advanced Course
══════════════════════════════════════════

Introduction
─────────────────────────────────

The Moon is the only body beyond Earth from which humans have collected samples by hand, the only one on which we have operated a seismic network, and the only one whose distance we measure to the millimetre every clear night. It is at once a dynamical laboratory, a geological archive and a practical destination. Because it has no plate tectonics, almost no atmosphere and no liquid water, the Moon preserves a record of the first billion years of the inner Solar System that Earth has largely erased: the crystallisation of a global magma ocean, the bombardment that shaped every terrestrial planet, and the slow tidal exchange of angular momentum that has lengthened Earth's day.

This course treats the Moon at the level of a graduate survey in planetary science. We begin with orbital mechanics: the barycentre, the several kinds of month, synchronous rotation, libration and the geometry of eclipses. We then study tides as a physical process, from the tidal acceleration to the dissipation of energy in the oceans and the measured recession of the Moon. The middle of the course turns to origin and geology: the giant-impact hypothesis and its isotopic difficulties, the lunar magma ocean, the highlands and maria, and the cratering record that underpins radiometric chronology across the Solar System. The final lessons cover the regolith and polar volatiles, the deep interior revealed by Apollo seismometers and the GRAIL gravity mission, and the engineering, resource and policy questions raised by renewed exploration.

Throughout, numbers are given with their uncertainties where these matter, and contested questions are identified as such. Several of the most famous "facts" about the Moon, including the timing of a late heavy bombardment and the exact age of the Moon itself, are in active dispute, and a professional understanding requires knowing where the evidence is strong and where it is not.

In this course, you will:

  1. Derive the main dynamical quantities of the Earth–Moon system, including the barycentre, the sidereal and synodic months and the Saros cycle.
  2. Explain the geometry of phases and eclipses and why eclipses occur only in eclipse seasons.
  3. Quantify tidal forcing, spring–neap modulation, tidal dissipation and the resulting lunar recession and lengthening of the day.
  4. Evaluate models for the Moon's origin against isotopic, dynamical and geochemical constraints.
  5. Describe the lunar magma ocean, the formation of the highland crust, KREEP and mare volcanism.
  6. Use crater size–frequency distributions and the Neukum chronology to estimate surface ages, and assess the Late Heavy Bombardment debate.
  7. Explain the formation of regolith, space weathering and the evidence for water ice in permanently shadowed regions.
  8. Interpret seismic, gravity, laser-ranging and magnetic data on the lunar interior.
  9. Analyse the energetics and resource questions that shape modern lunar exploration.

─────────────────────────────────
Lesson 1: The Earth–Moon System
─────────────────────────────────

📌 Key idea of this section:

        Earth and Moon orbit their common centre of mass, which lies ~4,670 km from Earth's centre, inside Earth

Basic physical parameters

The Moon has a mass of 7.342 × 10²² kg, a mean radius of 1,737.4 km and a mean density of about 3,344 kg/m³. Earth is 81.30 times more massive, and the Moon's radius is 27.3% of Earth's, so its volume is about 2.0% of Earth's and 49 Moons would fill Earth's volume. The low lunar density, close to that of Earth's upper mantle, is itself one of the central clues to the Moon's origin: the Moon must be strongly depleted in iron metal relative to Earth, whose bulk density is 5,514 kg/m³. Surface gravity is 1.62 m/s², about one-sixth of Earth's, and escape speed is 2.38 km/s.

        Quantity                     Value
        Mass                         7.342 × 10²² kg  (Earth/Moon = 81.30)
        Mean radius                  1,737.4 km
        Mean density                 3,344 kg/m³
        Surface gravity              1.62 m/s²
        Escape speed                 2.38 km/s
        Semi-major axis of orbit     384,400 km (≈ 60.3 Earth radii)
        Orbital eccentricity         0.0549 (mean)
        Inclination to ecliptic      5.145°
        Sidereal month               27.321661 d
        Synodic month                29.530589 d
        Moment-of-inertia factor     0.393

The orbit and its perturbations

The Moon's orbit is a strongly perturbed ellipse. The mean eccentricity of 0.0549 gives perigee and apogee distances that vary from month to month, roughly between 356,400 and 406,700 km at the extremes, because the Sun's gravity continually distorts the orbit. The Sun's pull on the Moon is in fact about 2.2 times stronger than Earth's pull; the Moon nevertheless remains bound to Earth because what matters is the difference between the Sun's pull on the Moon and on Earth, which is small. The Moon lies well inside Earth's Hill sphere, whose radius is about 1.5 million km, and its path around the Sun is everywhere concave towards the Sun.

The solar perturbations produce periodic inequalities known since antiquity. The evection, discovered by Ptolemy, has an amplitude of about 1.27° in longitude and a period of 31.8 days; the variation, found by Tycho Brahe, has an amplitude of about 0.66°; and the annual equation, about 0.19°, arises from the eccentricity of Earth's orbit around the Sun. The line of apsides advances with a period of 8.85 years, and the line of nodes, where the orbit crosses the ecliptic, regresses with a period of 18.61 years. Newton found the lunar problem the hardest in the Principia, reportedly saying it made his head ache; the modern solution is a numerical ephemeris fitted to laser-ranging data, such as the JPL Development Ephemerides.

The barycentre

Earth and Moon orbit their common centre of mass. Its distance from Earth's centre is r_{b} = a·m/(M + m), which for a = 384,400 km gives about 4,670 km, roughly 1,700 km below Earth's surface. Earth therefore wobbles around this point once a month, which must be accounted for in precise astrometry of nearby asteroids and in pulsar timing. It is the barycentre, not Earth's centre, that follows a nearly Keplerian ellipse around the Sun.

        r_{b} = a · m / (M + m) = 384,400 km / 82.30 ≈ 4,670 km

Measuring the distance

Hipparchus estimated the lunar distance at roughly 60 to 70 Earth radii in the second century BCE, using eclipse geometry and parallax. Today lunar laser ranging (LLR) times the round trip of laser pulses reflected from retroreflector arrays placed by Apollo 11, 14 and 15 and by the Soviet Lunokhod 1 and 2 rovers. The round trip takes about 2.56 s. The best modern stations, such as the APOLLO instrument at Apache Point Observatory in New Mexico and the Grasse station in France, achieve range precisions of a few millimetres, although only a small number of photons return from each pulse. LLR has yielded the lunar recession rate, evidence for a fluid lunar core, tests of the equivalence principle at the level of about 10^{−13} and tight limits on any variation of the gravitational constant.

✏️ Your Turn

(a) Using M/m = 81.30 and a = 384,400 km, find the distance of the barycentre from Earth's centre and its depth below Earth's surface (R_{E} = 6,371 km).
(b) Compute the round-trip light travel time to the Moon at the mean distance, and the change in round-trip time corresponding to a 1 cm change in the one-way distance.

Answers: (a) r_{b} = 384,400/(81.30 + 1) = 384,400/82.30 ≈ 4,670 km from Earth's centre, so it lies about 6,371 − 4,670 ≈ 1,700 km below the surface. (b) t = 2 × 3.844 × 10⁸ m / 2.998 × 10⁸ m/s ≈ 2.56 s. A 1 cm change in one-way distance changes the round-trip path by 2 cm, i.e. Δt = 0.02/2.998 × 10⁸ ≈ 6.7 × 10^{−11} s = 67 ps, which is why millimetre ranging requires timing at the picosecond level and careful modelling of the atmosphere and of the orientation of the reflector arrays.

─────────────────────────────────
Lesson 2: Months, Synchronous Rotation and Libration
─────────────────────────────────

📌 Key idea of this section:

        1/S = 1/P − 1/Y   (synodic month S, sidereal month P, sidereal year Y)

Five different months

Because the lunar orbit is perturbed, "the month" has several meanings, each tied to a different reference. The sidereal month (27.321661 d) is the period relative to the distant stars. The synodic month (29.530589 d) is the period of the phases, measured relative to the Sun. The tropical month (27.321582 d) is measured relative to the moving equinox. The anomalistic month (27.554550 d) is perigee to perigee and is longer than the sidereal month because the line of apsides advances. The draconic or nodical month (27.212221 d) is node to node and is shorter because the nodes regress.

        Month          Reference                 Length (days)
        Sidereal       fixed stars               27.321661
        Tropical       equinox                   27.321582
        Anomalistic    perigee                   27.554550
        Draconic       ascending node            27.212221
        Synodic        Sun (phases)              29.530589

The synodic month is longer than the sidereal month because Earth moves around the Sun in the same sense as the Moon moves around Earth. After one sidereal month the Moon has returned to the same position against the stars, but the Sun has moved about 27° eastwards along the ecliptic, and the Moon needs a little more than two additional days to catch up. Writing angular rates as reciprocals of periods gives 1/S = 1/P − 1/Y. The anomalistic month controls the monthly variation in distance and apparent size, and the draconic month controls when the Moon crosses the ecliptic and so whether eclipses can happen.

Synchronous rotation and tidal locking

The Moon rotates once per sidereal month, so the same hemisphere always faces Earth. This is not a coincidence but the end state of tidal evolution. Earth raises a tidal bulge on the Moon; if the Moon rotated faster or slower than its orbital rate, the bulge would be carried out of alignment with Earth, and Earth's gravity would exert a torque on it that drove the spin towards synchrony. For a satellite close to its planet the despinning time is short; for the Moon, estimates depend strongly on the assumed initial spin, distance and internal dissipation, but all are geologically brief, far shorter than the age of the Solar System. In addition to the tidal bulge the Moon has a permanent, non-hydrostatic figure: its principal moments of inertia differ by fractions of order 10^{−4}, more than would be expected for a fluid body at its present distance. One hypothesis is that this "fossil bulge" froze in when the Moon was closer to Earth and rotating faster.

The rotation obeys Cassini's laws, stated by Giovanni Domenico Cassini in 1693: the Moon rotates uniformly with a period equal to the sidereal month; its spin axis is inclined at a constant angle, about 1.54°, to the ecliptic pole; and the spin axis, the orbit normal and the ecliptic normal remain coplanar, so the nodes of the lunar equator on the ecliptic coincide with those of the orbit. The angle between the lunar equator and the orbital plane is therefore about 5.145° + 1.54° ≈ 6.68°.

Libration

Although one hemisphere faces Earth on average, observers over time see about 59% of the lunar surface, because of libration. Libration in longitude arises because the Moon's rotation is uniform while its orbital motion is not: near perigee the Moon moves faster than average along its orbit and its rotation lags, revealing more of its eastern or western limb. To first order the amplitude is about 2e radians, which for e = 0.0549 is 6.3°; solar perturbations that modulate the instantaneous eccentricity raise the extreme optical libration in longitude to about 7.9°. Libration in latitude, up to about 6.7°, arises because the lunar equator is tilted by about 6.68° to the orbital plane, so we see alternately past the north and south poles. Diurnal libration, of about 1°, is a parallax effect: an observer on the rotating Earth views the Moon from slightly different positions at moonrise and moonset. Physical libration, a true small oscillation of the Moon's rotation about its uniform rate, has amplitudes of only tens of arcseconds, but it is measured precisely by LLR and constrains the Moon's moments of inertia and internal dissipation.

✏️ Your Turn

(a) From the sidereal month P = 27.321661 d and the sidereal year Y = 365.256363 d, derive the synodic month.
(b) Estimate the first-order amplitude of the libration in longitude from the orbital eccentricity, and explain why the observed maximum is larger.

Answers: (a) 1/S = 1/27.321661 − 1/365.256363 = 0.0366009 − 0.0027378 = 0.0338631 d⁻¹, so S ≈ 29.5306 d, matching the observed 29.530589 d. (b) The equation of centre for a nearly circular orbit is approximately 2e sin M (in radians), so the difference between true and mean longitude peaks at 2e = 0.1098 rad ≈ 6.3°. Because rotation follows the mean longitude, this is the first-order libration amplitude. The extreme optical libration reaches about 7.9° because solar perturbations (chiefly the evection) cause the effective eccentricity to vary between roughly 0.026 and 0.077 during the year.

─────────────────────────────────
Lesson 3: Phases, Earthshine and Eclipses
─────────────────────────────────

📌 Key idea of this section:

        Eclipses require a new or full Moon within a few days of a node: 223 synodic ≈ 242 draconic months (the Saros)

The geometry of phases

The Sun always illuminates one hemisphere of the Moon. The phase seen from Earth depends on the phase angle α, the Sun–Moon–Earth angle. The illuminated fraction of the disc is k = (1 + cos α)/2, so k = 0 at new Moon (α ≈ 180°), 0.5 at the quarters and 1 at full Moon. The terminator, the boundary between day and night on the Moon, is a great circle that projects onto the sky as half of an ellipse, which gives crescent and gibbous shapes.

        k = (1 + cos α) / 2

Brightness does not scale with the illuminated fraction. The full Moon, at about magnitude −12.7, is roughly ten times brighter than a quarter Moon even though only twice as much of the disc is lit. Two effects cause this: at low phase angle the shadows cast by grains and rocks are hidden behind the objects that cast them, and coherent backscatter enhances reflection near zero phase angle. Together they produce the opposition surge. The Moon is also a dark object, with a geometric albedo of about 0.12, similar to worn asphalt; it appears bright only by contrast with the night sky.

Earthshine

The faint glow on the unlit part of a crescent Moon is sunlight reflected from Earth, then reflected back by the Moon. Its explanation is usually credited to Leonardo da Vinci in the early sixteenth century. Earthshine is not merely a curiosity: because Earth seen from the Moon shows phases complementary to the Moon's, the brightness of earthshine relative to the lit crescent measures Earth's albedo. Programmes such as that at Big Bear Solar Observatory have used it to monitor changes in Earth's reflectance, which are relevant to the climate's energy balance, and spectra of earthshine have been used as a model for detecting biosignatures on exoplanets.

Why eclipses do not happen every month

A solar eclipse requires the Moon to pass between Sun and Earth, and a lunar eclipse requires the Moon to enter Earth's shadow. If the lunar orbit lay in the ecliptic, there would be a solar eclipse every new Moon and a lunar eclipse every full Moon. Because the orbit is inclined by 5.145°, the Moon usually passes north or south of the Sun or of Earth's shadow. Eclipses are possible only when new or full Moon occurs close to a node. The Sun passes a given node once every eclipse year of 346.62 days, shorter than the sidereal year because the nodes regress, so eclipse seasons recur about every 173.3 days, roughly six months apart. Each season lasts about five weeks, long enough to contain at least one solar and one lunar eclipse. Every calendar year has at least two solar eclipses and at most five; the total number of solar and lunar (including penumbral) eclipses in a year ranges from four to seven.

Shadows and the types of eclipse

The length of a body's umbral cone is L = d·R/(R_{⊙} − R), where d is the distance from the Sun. For Earth this is about 1.38 million km, so at the Moon's distance the umbra is about 9,200 km across, roughly 2.6 lunar diameters; refraction in Earth's atmosphere slightly enlarges the observed shadow, and the same refraction bends red light into the umbra, giving totally eclipsed Moons their coppery colour. The darkness of a total lunar eclipse, recorded on the Danjon scale, depends strongly on the aerosol content of Earth's stratosphere and is markedly darker after large volcanic eruptions.

        L = d · R / (R_{⊙} − R)

For the Moon, the umbral cone is on average about 374,000 km long, slightly shorter than the mean Earth–Moon distance. The apparent diameter of the Moon varies from about 29.4′ at apogee to 33.5′ at perigee, while that of the Sun varies from about 31.5′ to 32.5′. Total solar eclipses therefore require the Moon to be nearer than average, and annular eclipses are somewhat more common than total ones. A total solar eclipse is visible only along a narrow path, at most about 270 km wide, and totality lasts at most about 7.5 minutes at a given location. Because the Moon recedes, total solar eclipses will eventually cease, although estimates of when depend on the assumed future recession rate and are of order hundreds of millions of years.

The Saros cycle

The Saros, known to Babylonian astronomers, is a period after which eclipses recur with similar geometry. It arises from a near-commensurability of three months: 223 synodic months = 6,585.32 d, 242 draconic months = 6,585.36 d and 239 anomalistic months = 6,585.54 d. After one Saros the Sun, Moon and node have nearly the same relative configuration, and the Moon is at nearly the same distance, so the eclipse has similar type and duration. The extra third of a day means the next eclipse in a series occurs about 116° of longitude farther west. A Saros series lasts typically 1,200 to 1,500 years and contains about 70 to 85 eclipses, beginning as small partial eclipses at one pole, passing through central eclipses and ending at the other pole, because the 52-minute mismatch with the draconic period slowly moves the eclipse relative to the node. The bronze Antikythera mechanism, built in the second or first century BCE, includes a dial for predicting eclipses on a Saros cycle.

        223 S = 6,585.32 d ≈ 242 D = 6,585.36 d ≈ 239 A = 6,585.54 d ≈ 18 yr 11 d 8 h

✏️ Your Turn

(a) Show that 223 synodic months agree with 242 draconic months, and compute the mismatch in minutes. Express the Saros in years, days and hours, and explain the westward shift of each successive eclipse.
(b) Estimate the length of the Moon's umbral cone and compare it with the Moon's distance from an observer on Earth's surface directly beneath the Moon.

Answers: (a) 223 × 29.530589 = 6,585.321 d and 242 × 27.212221 = 6,585.357 d; the difference is 0.036 d ≈ 52 minutes. 6,585.321 d − 18 × 365.25 d = 10.82 d, so the Saros is 18 years plus 10 or 11 days (depending on how many leap days fall in the interval) plus 0.32 d ≈ 7.7 h. In those extra ~8 hours Earth rotates by 0.32 × 360° ≈ 116°, so the next eclipse of the series falls about one-third of the way around the globe to the west. (b) L = d·R_{M}/(R_{⊙} − R_{M}) = 1.496 × 10⁸ × 1,737.4/(696,000 − 1,737.4) ≈ 374,000 km. An observer directly beneath the Moon is about 6,371 km closer than Earth's centre, so at mean distance the observer is ~378,000 km away; the umbral tip does not reach the surface and the eclipse is annular. Totality requires the Moon to be nearer than about 374,000 km from the observer, i.e. near perigee.

─────────────────────────────────
Lesson 4: Tides, Tidal Dissipation and Orbital Evolution
─────────────────────────────────

📌 Key idea of this section:

        Tidal acceleration ≈ 2GmR/d³, and tidal friction transfers Earth's spin angular momentum to the Moon's orbit

The tidal acceleration

Tides arise because gravity varies across the extended body of Earth. The Moon's acceleration of Earth's centre is Gm/d², but the near side is pulled more strongly and the far side less. Relative to the centre, the differential acceleration along the Earth–Moon line is approximately 2GmR/d³ outward on both sides, and GmR/d³ inward in the perpendicular directions. The result is a field that stretches Earth along the Earth–Moon axis, producing two bulges. For the Moon the maximum tidal acceleration is about 1.1 × 10^{−6} m/s², roughly one ten-millionth of surface gravity. The Sun's tidal effect is about 0.46 of the Moon's: although the Sun's direct pull on Earth is ~180 times stronger, tidal forcing scales with m/d³ rather than m/d².

        a_{tide} ≈ 2 G m R / d³

The equilibrium tide is the shape the ocean would adopt if it could respond instantly. It has a total range of about 0.54 m between the sub-lunar point and points 90° away. Real tides differ greatly from this because the oceans cannot keep pace with the bulges as Earth rotates beneath them: long waves in an ocean 4 km deep travel at √(gh) ≈ 200 m/s, slower than Earth's equatorial rotation speed of 465 m/s. The real ocean responds as a set of forced, damped basin-scale waves that rotate around amphidromic points, where the tidal range is zero, and resonance in particular basins produces large ranges, such as more than 15 m in the Bay of Fundy. The solid Earth itself responds with a body tide of a few tens of centimetres, quantified by Love numbers.

Tidal constituents and spring–neap cycles

Harmonic analysis of tide-gauge records, pioneered by Lord Kelvin and George Darwin in the nineteenth century, decomposes the tide into constituents of exactly known astronomical frequencies. The largest are the principal lunar semi-diurnal tide M2 (period 12.42 h), the principal solar semi-diurnal tide S2 (12.00 h) and the diurnal tides K1 (23.93 h) and O1 (25.82 h); the diurnal tides arise because the Moon and Sun are usually away from the equator, making the two bulges unequal. When M2 and S2 are in phase, at new and full Moon, their amplitudes add to give spring tides; at the quarters they partially cancel, giving neap tides. The beat period between M2 and S2 is half a synodic month, 14.77 days. In equilibrium theory the spring-to-neap ratio is (1 + 0.46)/(1 − 0.46) ≈ 2.7, although real ratios vary from place to place. Perigean spring tides, when spring tides coincide with lunar perigee, add a further increase that is significant for coastal flooding.

Tidal dissipation and the lunar recession

Because Earth rotates in about a day while the Moon orbits in a month, friction carries the tidal bulges slightly ahead of the Earth–Moon line. The Moon's gravity on the leading bulge exerts a torque that slows Earth's rotation, and the bulge's gravity accelerates the Moon in its orbit, raising it to a larger distance. Total angular momentum is conserved; energy is dissipated as heat. Satellite altimetry from TOPEX/Poseidon allowed Egbert and Ray (2000) to map where the energy goes: the total tidal dissipation is about 3.7 TW, nearly all of it in the oceans, of which about 2.4 to 2.5 TW is in the M2 constituent. Most occurs in shallow seas, but about 1 TW, roughly a quarter to a third, occurs in the deep ocean where tidal currents flow over rough topography. This deep-ocean dissipation helps to drive the mixing that sustains the ocean's overturning circulation.

LLR measures the present lunar recession as 3.82 ± 0.07 cm per year (Dickey et al. 1994), corresponding to a tidal deceleration of the Moon's mean motion of about −25.8 arcseconds per century squared. Conservation of angular momentum implies that Earth's day lengthens; the tidal contribution, including the solar tide, is about 2.3 ms per century. Ancient records of eclipses from Babylon, China and the Mediterranean show that the observed long-term rate is smaller, about 1.7 to 1.8 ms per century (Stephenson and colleagues). The difference is attributed mainly to the ongoing rebound of Earth's crust after the last glaciation, which reduces Earth's moment of inertia, together with core–mantle coupling.

The deep-time record

The present recession rate cannot have held throughout Earth's history: extrapolated backwards with a realistic dependence on distance, it would bring the Moon to Earth only about 1.5 billion years ago, a paradox noted by Gerstenkorn in 1955. The resolution is that ocean dissipation today is anomalously high because the North Atlantic and other basins are near resonance with the semi-diurnal tide; in the past, with different continental configurations, dissipation was lower. Geological records test this. Daily growth bands in Devonian corals studied by Wells (1963) indicate about 400 days per year in the Middle Devonian, roughly 380 million years ago. Tidal rhythmites, layered sediments deposited by tidal currents, from the Elatina Formation of South Australia, about 620 million years old, record about 13.1 synodic months per year and 400 ± 7 solar days per year, implying a day of about 21.9 hours and an Earth–Moon distance about 96.5% of the present (Williams 2000). The implied mean recession rate since then is about 2.2 cm per year, well below today's rate. Cyclostratigraphic analysis of Milankovitch cycles in older sediments has begun to extend such constraints into the Proterozoic.

✏️ Your Turn

(a) Compute the ratio of solar to lunar tidal acceleration on Earth and the equilibrium spring-to-neap ratio. Take M_{⊙} = 1.989 × 10³⁰ kg, d_{⊙} = 1.496 × 10¹¹ m, m = 7.342 × 10²² kg, d = 3.844 × 10⁸ m.
(b) Compute the range of the lunar equilibrium tide, Δh = (3/2)(m/M)(R/d)³R, with M = 5.972 × 10²⁴ kg and R = 6.371 × 10⁶ m.
(c) The Moon's orbital angular momentum is L = μ√(G(M + m)a), with μ = Mm/(M + m). Using conservation of angular momentum and Earth's moment of inertia I = 0.3307 MR², estimate the increase in the length of the day per century produced by a recession of 3.82 cm per year.

Answers: (a) The ratio is (M_{⊙}/d_{⊙}³)/(m/d³) = (1.989 × 10³⁰/3.348 × 10³³)/(7.342 × 10²²/5.680 × 10²⁵) = 5.94 × 10^{−4}/1.293 × 10^{−3} ≈ 0.46. Springs/neaps = (1 + 0.46)/(1 − 0.46) ≈ 2.7. (b) Δh = 1.5 × 0.01229 × (6.371 × 10⁶/3.844 × 10⁸)³ × 6.371 × 10⁶ = 1.5 × 0.01229 × 4.55 × 10^{−6} × 6.371 × 10⁶ ≈ 0.53 m. (c) L = 2.86 × 10³⁴ kg m²/s, and dL/da = L/(2a), so ΔL per year = 2.86 × 10³⁴ × 0.0382/(2 × 3.844 × 10⁸) ≈ 1.42 × 10²⁴ kg m²/s. Earth's spin angular momentum Iω = 8.02 × 10³⁷ × 7.292 × 10^{−5} ≈ 5.85 × 10³³ kg m²/s. The fractional change is Δω/ω = −1.42 × 10²⁴/5.85 × 10³³ ≈ −2.4 × 10^{−10} per year, so the day lengthens by 2.4 × 10^{−10} × 86,400 s ≈ 2.1 × 10^{−5} s per year, or about 2.1 ms per century. Adding the smaller solar tidal torque gives the ~2.3 ms per century tidal value quoted above.

─────────────────────────────────
Lesson 5: The Origin of the Moon
─────────────────────────────────

📌 Key idea of this section:

        A giant impact explains the Moon's mass, angular momentum and iron depletion, but not easily its isotopic identity with Earth

Constraints any model must satisfy

A successful theory of lunar origin must explain at least five observations. First, the Moon is large relative to its planet, with 1.2% of Earth's mass. Second, the Earth–Moon system has a high angular momentum, about 3.4 × 10³⁴ kg m²/s; if all of it were in Earth's spin, the day would be about four hours long. Third, the Moon is depleted in iron, with a metallic core of only 1 to 2% of its mass, against about 32% for Earth. Fourth, the Moon is depleted in volatile and moderately volatile elements such as potassium, sodium and zinc, and the isotopes of zinc and potassium in lunar rocks are slightly heavier than Earth's, consistent with evaporative loss. Fifth, and most troublesome, Earth and Moon are nearly identical in the isotopes of many elements that differ markedly between other Solar System bodies.

Pre-Apollo hypotheses

Three classical hypotheses failed these tests. George Darwin's fission hypothesis (1879) proposed that the Moon spun off a rapidly rotating Earth; it requires more angular momentum than the system has. Capture of an independently formed Moon is dynamically improbable without a dissipative mechanism and does not explain the isotopic similarity. Co-accretion of the Moon alongside Earth in a circumterrestrial swarm struggles to explain the iron depletion and the high angular momentum.

The giant-impact hypothesis

In 1975 William Hartmann and Donald Davis proposed that the Moon formed from debris ejected when a large body struck the early Earth; Alastair Cameron and William Ward independently argued in 1976 that a Mars-sized impactor could supply the system's angular momentum. Smoothed-particle hydrodynamics simulations by Robin Canup and Erik Asphaug (2001) showed that an oblique impact by a body of about 0.1 Earth masses, the "canonical" impactor later called Theia, near the end of Earth's accretion could produce a disc from which a lunar-mass satellite accretes, with the system's present angular momentum and an iron-poor Moon, because the impactor's core merges with Earth's while the disc is drawn largely from mantle material. The Moon would form outside the Roche limit, about 2.9 Earth radii for a body of lunar density, within perhaps months to decades of the impact, and then recede tidally.

        Roche limit (fluid body) ≈ 2.44 R_{E} (ρ_{E}/ρ_{M})^{1/3} ≈ 2.9 R_{E}

The isotopic crisis

In the canonical simulations, 60 to 80% of the Moon comes from the impactor. Yet Earth and Moon are almost identical in oxygen isotopes: the mass-independent anomaly Δ¹⁷O differs by at most a few parts per million (Wiechert et al. 2001; Young et al. 2016), whereas Mars and most meteorite groups differ by hundreds of parts per million. Titanium isotopes (⁵⁰Ti/⁴⁷Ti) agree within about 4 ppm (Zhang et al. 2012), and chromium and silicon isotopes are likewise indistinguishable. Unless Theia formed from exactly the same isotopic reservoir as the proto-Earth, which is possible but would be a coincidence, the canonical model predicts a measurable difference that is not seen.

Several responses have been proposed. Pahlevan and Stevenson (2007) suggested that turbulent exchange between the protolunar disc and Earth's silicate vapour atmosphere equilibrated the isotopes. Ćuk and Stewart (2012) proposed a high-energy impact on a rapidly spinning proto-Earth, ejecting mostly terrestrial material, with the excess angular momentum later removed by a resonance with the Sun (the evection resonance). Canup (2012) explored collisions between two bodies each of about half Earth's mass. Lock, Stewart and colleagues (2017, 2018) argued that high-energy, high-angular-momentum impacts produce a synestia, a doughnut-shaped structure of vaporised rock rotating faster than its corotation limit, within which the Moon condenses from a vapour that is well mixed with Earth's silicate reservoir; this also offers a natural route to volatile depletion. Each model has its difficulties, especially in removing excess angular momentum, and no consensus has emerged.

Tungsten and the age of the Moon

The short-lived system ¹⁸²Hf → ¹⁸²W (half-life 8.9 million years) records the timing of metal–silicate separation. Lunar rocks show a small excess of ¹⁸²W of about 20 ppm relative to Earth's modern mantle (Kruijer et al. 2015; Touboul et al. 2015). The leading interpretation is that Earth and Moon had identical tungsten compositions after the impact, and that Earth's mantle later received a small amount of meteoritic material in a late veneer, lowering its ¹⁸²W. The absolute age of the Moon is disputed. Zircons from Apollo 14 breccias imply crystallisation by at least 4.51 billion years ago (Barboni et al. 2017), whereas Sm–Nd and Pb ages of ferroan anorthosites and model ages for the magma ocean cluster near 4.35 to 4.40 billion years (Borg et al. 2011; Carlson et al. 2014). The difference, about 150 million years, matters because it bears on how long Earth took to accrete and how long the magma ocean took to solidify.

✏️ Your Turn

(a) The Earth–Moon system's angular momentum is about 3.44 × 10³⁴ kg m²/s. If it were all in Earth's rotation, with I = 0.3307 MR², what would the length of the day be?
(b) Compute the fluid Roche limit for the Moon using ρ_{E} = 5,514 kg/m³ and ρ_{M} = 3,344 kg/m³, in Earth radii and kilometres.

Answers: (a) I = 0.3307 × 5.972 × 10²⁴ × (6.371 × 10⁶)² ≈ 8.02 × 10³⁷ kg m². ω = L/I = 3.44 × 10³⁴/8.02 × 10³⁷ ≈ 4.29 × 10^{−4} rad/s, so the period is 2π/ω ≈ 14,600 s ≈ 4.1 hours. The present system therefore holds far more angular momentum than a slowly spinning Earth and Moon would, though less than the rotational instability limit of roughly 2.3 hours used in fast-spinning models; this is why the canonical impact had to be oblique, delivering the angular momentum along with the mass. (b) 2.44 × (5,514/3,344)^{1/3} = 2.44 × 1.181 ≈ 2.88 R_{E} ≈ 18,400 km. Material inside this distance is disrupted by Earth's tides and remains in a disc; the Moon accretes from material spreading beyond it.

─────────────────────────────────
Lesson 6: The Magma Ocean, Highlands and Maria
─────────────────────────────────

📌 Key idea of this section:

        A crystallising magma ocean floated plagioclase to form the highland crust; later partial melts of the mantle flooded basins as mare basalt

The magma ocean concept

Among the soils returned by Apollo 11 in 1969 were small white fragments of anorthosite, rock composed almost entirely of calcium-rich plagioclase feldspar. John Wood and colleagues, and independently Joseph Smith and colleagues, argued in 1970 that such fragments, apparently thrown from the distant highlands, must represent a crust formed by flotation of plagioclase on a global ocean of magma. The lunar magma ocean (LMO) is now a central paradigm of planetary science. Energy from the rapid accretion of the Moon after the giant impact would have melted its outer several hundred kilometres, and possibly all of it; estimates of the depth range from about 200 km to the whole mantle.

Crystallisation sequence

As the magma ocean cooled, dense olivine and orthopyroxene crystallised first and sank to form the cumulate mantle. After about 70 to 80% solidification, plagioclase began to crystallise; being less dense than the iron-enriched residual melt, it floated to form a flotation crust of ferroan anorthosite. Late cumulates rich in ilmenite (FeTiO₃) and clinopyroxene, denser than the underlying cumulates, may later have sunk in a mantle overturn, carrying titanium and incompatible elements to depth. The final few per cent of residual liquid, trapped between crust and mantle, was strongly enriched in elements that do not fit easily into the crystallising minerals: potassium (K), rare-earth elements (REE) and phosphorus (P), giving the name KREEP, along with uranium and thorium. The time to solidify the LMO is debated: simple models give tens of millions of years, but the insulating crust and tidal heating could have extended it to perhaps 100 to 200 million years.

The highland crust

The highlands, the bright terrain covering about 83% of the surface, are dominated by anorthosite and impact breccias derived from it. GRAIL gravity data combined with topography show that the crust is 34 to 43 km thick on average, thinner than earlier Apollo seismic estimates of about 60 km, with a bulk density of about 2,550 kg/m³ and porosity of about 12% produced by impact fracturing (Wieczorek et al. 2013). The crust is thicker on the far side than the near side. Besides ferroan anorthosite, the highlands contain the Mg-suite (norites, troctolites and dunites rich in magnesium), which appear to be later intrusions into the crust whose sources are linked to KREEP, and the less common alkali suite. Remote sensing by the Japanese Kaguya spacecraft found exposures of almost pure anorthosite in the central peaks and rings of basins, consistent with a global layer of nearly pure plagioclase.

The maria and the nearside–farside dichotomy

The dark maria cover about 17% of the surface but make up only about 1% of the crustal volume. They are basalts, erupted as fluid lavas into the topographic lows of impact basins, chiefly on the near side: about 31% of the near side is mare against about 2% of the far side. Most mare basalts were erupted between about 3.9 and 3.1 billion years ago, but crater counts indicate that some flows are as young as about 1.2 billion years, and basalts returned by Chang'e 5 in 2020 from northern Oceanus Procellarum have a radiometric age of about 2.0 billion years. Mare basalts are classed by titanium content, from very-low-Ti to high-Ti, reflecting the heterogeneous cumulate sources from which they melted at depths of perhaps 100 to 500 km. Fire-fountain eruptions produced glass beads such as the Apollo 15 green glass and the Apollo 17 orange glass, which carry volatiles from the deep interior.

Thorium mapping by Lunar Prospector revealed that KREEP is concentrated in a single region, the Procellarum KREEP Terrane around Oceanus Procellarum and Mare Imbrium (Jolliff et al. 2000). The concentration of heat-producing elements there probably explains why mare volcanism was prolonged and voluminous on the near side. Why the KREEP and the thinner crust ended up on the near side is unresolved; proposals include asymmetric crystallisation driven by radiant heating from the young, hot Earth, a large impact, and convective processes in the mantle.

Water in the interior

Apollo-era analyses found lunar rocks to be essentially anhydrous, and the Moon was long regarded as bone-dry. In 2008, Saal and colleagues used secondary-ion mass spectrometry to detect tens of parts per million of water in volcanic glass beads, and melt inclusions in the orange glass later showed about 615 to 1,410 ppm, implying that parts of the lunar mantle held water at levels comparable to Earth's depleted upper mantle (Hauri et al. 2011). The amount and distribution of indigenous water remain debated, as does whether it is consistent with a high-temperature giant-impact origin.

✏️ Your Turn

(a) Highland topography is largely isostatically compensated. Using Airy isostasy with crustal density 2,550 kg/m³ and mantle density 3,360 kg/m³, how deep a crustal root supports 3 km of elevation?
(b) If mare basalts cover 17% of the lunar surface with an average thickness of 1 km, estimate their volume and their fraction of the Moon's volume.

Answers: (a) Balance of pressure gives r = h ρ_{c}/(ρ_{m} − ρ_{c}) = 3 × 2,550/(3,360 − 2,550) = 7,650/810 ≈ 9.4 km. (b) The surface area is 4π(1,737.4 km)² ≈ 3.79 × 10⁷ km², so 17% is ≈ 6.4 × 10⁶ km², and the volume ≈ 6.4 × 10⁶ km³. The Moon's volume is 4/3 π (1,737.4)³ ≈ 2.20 × 10¹⁰ km³, so the maria are ≈ 0.03% of it. Published estimates of total mare volume are of order 10⁷ km³, consistent with this order of magnitude; the striking visual contrast of the near side therefore represents a very small volume of melt.

─────────────────────────────────
Lesson 7: Impact Cratering and Lunar Chronology
─────────────────────────────────

📌 Key idea of this section:

        N(1) = 5.44 × 10^{−14} [e^{6.93T} − 1] + 8.38 × 10^{−4} T   craters ≥ 1 km per km², T in Gyr (Neukum 2001)

The mechanics of crater formation

An impact at typical lunar speeds of about 15 to 20 km/s delivers kinetic energy of ½mv² far exceeding the chemical energy of an equal mass of explosive, and the crater forms in three stages. During contact and compression, a shock wave with pressures of hundreds of gigapascals propagates into the target and the projectile, which is largely melted or vaporised. During excavation, the rarefaction behind the shock sets material in motion, opening a transient crater roughly ten to twenty times the projectile diameter and throwing ejecta ballistically. During modification, the transient crater collapses under gravity. Because the crater forms from an expanding shock rather than mechanical penetration, craters are nearly circular except at impact angles below about 15° from the horizontal. Detailed scaling laws relate crater size to projectile size, speed, density and target gravity and strength (Melosh 1989).

Morphology and the simple–complex transition

Small lunar craters are simple bowls with depth-to-diameter ratios near 0.2. Above a transition diameter of about 15 to 20 km, gravity-driven collapse produces complex craters with terraced walls, flat floors and central peaks, as at Copernicus (93 km) and Tycho (85 km). Larger structures develop peak rings, and above about 300 km multi-ring basins form, of which Orientale, about 930 km across, is the best preserved. The transition diameter scales roughly inversely with surface gravity: on Earth it is about 2 to 4 km, consistent with Earth's gravity being about six times the Moon's. The South Pole–Aitken basin on the far side, about 2,500 km across and reaching depths of more than 8 km below the surrounding terrain, is the largest well-defined impact structure in the inner Solar System.

Basins and mascons

Lunar Orbiter tracking in 1968 revealed mass concentrations, or mascons, beneath the circular maria (Muller and Sjogren 1968), which perturbed the orbits of spacecraft and complicated Apollo navigation. GRAIL showed that the mascons arise from uplift of dense mantle beneath the basins combined with the load of mare basalt, surrounded by rings of negative anomaly. Mascons are a reminder that low-altitude lunar orbits are unstable over months unless the orbit is chosen at one of a few "frozen" inclinations.

Crater counting

On a surface that is initially smooth, craters accumulate with time, so their density measures age. Counting craters requires a production function, the size–frequency distribution of craters formed by the impactor population, and a chronology function relating crater density to absolute time. The latter can be calibrated only on the Moon, because only there do we have both crater counts and radiometric ages of samples from the same units: the Apollo and Luna landing sites, together with craters such as Copernicus (about 800 million years) and Tycho (about 100 million years), whose ages are inferred from ejecta and rays sampled by Apollo 12 and 17. The Neukum chronology expresses the cumulative density of craters at least 1 km across as an exponentially decaying flux before about 3.5 billion years ago and a roughly constant flux since. The lunar calibration is exported to Mars, Mercury and the outer planets' satellites by scaling for differences in impact flux and speed, which introduces model uncertainties of factors of two or more on those bodies. Crater saturation, secondary craters and target-property effects are important sources of error on the Moon itself.

        Calibration point            Age (billion years)
        Apollo 11 mare basalts       ~3.6 – 3.9
        Imbrium basin                ~3.85 – 3.9
        Apollo 12 mare basalts       ~3.1 – 3.3
        Chang'e 5 basalts            ~2.0
        Copernicus                   ~0.8
        Tycho                        ~0.1

The Late Heavy Bombardment debate

Many impact-melt rocks from Apollo highland sites yielded ⁴⁰Ar/³⁹Ar and Rb–Sr ages clustered near 3.9 billion years. Tera, Papanastassiou and Wasserburg (1974) proposed a "terminal lunar cataclysm": a spike in the impact rate that formed many basins in a short interval about 3.9 billion years ago. The idea gained support from dynamical models, especially the Nice model (Gomes et al. 2005), in which a delayed instability of the giant planets scattered asteroids and comets into the inner Solar System. Since the 2010s the cataclysm has been increasingly challenged. Most Apollo samples may come from Imbrium ejecta that blanketed the near side, biasing the record towards a single event; re-analysis of argon data suggests that the clustering may partly reflect partial resetting (Boehnke and Harrison 2016); meteorites and remote sensing hint at older basin ages; and revised dynamical models favour an earlier giant-planet instability. Many researchers now favour a declining flux with a possible "sawtooth" or modest late uptick rather than a sharp spike, but the issue remains open. Sample return from the South Pole–Aitken basin, whose age would bracket the onset of basin formation, is a key test.

Present-day cratering

The Moon is still being struck. LRO imaging comparing before-and-after images identified 222 new impact craters formed during the mission, more than predicted, together with many surface "splotches" implying that the top centimetres of regolith are churned much faster than previously thought (Speyerer et al. 2016). Ground-based video monitoring of the night side detects flashes from impacts of decimetre-sized meteoroids several times per month, a hazard that matters for long-duration surface infrastructure.

✏️ Your Turn

(a) Use the Neukum chronology to compute N(1) for surfaces aged 3.8 Gyr and 1.0 Gyr. How many craters at least 1 km across would you expect on a 10,000 km² area of each?
(b) A 10,000 km² mare unit has 30 craters at least 1 km across. Estimate its age.

Answers: (a) For T = 3.8: e^{6.93 × 3.8} = e^{26.33} ≈ 2.73 × 10¹¹, so the first term is 5.44 × 10^{−14} × 2.73 × 10¹¹ ≈ 0.0149 and the second 8.38 × 10^{−4} × 3.8 ≈ 0.0032, giving N(1) ≈ 0.018 km⁻², or about 180 craters on 10,000 km². For T = 1.0: the exponential term is 5.44 × 10^{−14} × (e^{6.93} − 1) ≈ 5.6 × 10^{−11}, negligible, so N(1) ≈ 8.4 × 10^{−4} km⁻², about 8 craters. The older surface has about 22 times more craters, though it is less than four times older, because of the early high flux. (b) N(1) = 30/10,000 = 3.0 × 10^{−3} km⁻². Solving numerically, N(3.2) ≈ 2.9 × 10^{−3} and N(3.25) ≈ 3.1 × 10^{−3}, so T ≈ 3.2 Gyr. With only 30 craters, Poisson statistics alone give a ±18% (√30/30) uncertainty in N, which near 3.2 Gyr, where the curve is still fairly shallow, corresponds to about ±0.2 Gyr in age, before adding the systematic uncertainty of the chronology itself.

─────────────────────────────────
Lesson 8: Regolith, Space Weathering and Polar Volatiles
─────────────────────────────────

📌 Key idea of this section:

        Surfaces colder than ~110 K can retain water ice for billions of years, and the lunar poles contain such cold traps

The regolith

The lunar surface is covered by regolith, a layer of fragmented debris produced by billions of years of impacts. It is typically 4 to 5 m thick on the maria and 10 to 15 m or more on the highlands, consistent with their greater age. The fine fraction, sometimes called lunar soil, has a median grain size of roughly 60 to 80 μm, and grains are angular and abrasive because there is no water or wind to round them. Bulk density increases from about 1.5 g/cm³ at the surface to 1.7 to 1.9 g/cm³ at depths of tens of centimetres. Micrometeorite impacts weld grains together with glass to form agglutinates, which can make up half of a mature soil. Apollo astronauts found that dust clung to suits, abraded seals and obscured instruments, and inhaled lunar dust is a recognised health concern; Harrison Schmitt reported symptoms resembling hay fever after the Apollo 17 surface activities.

Space weathering

Exposure to the solar wind, cosmic rays and micrometeoroids alters the optical properties of regolith over time, darkening and reddening its spectrum and weakening its absorption bands. The main agent is nanophase metallic iron (npFe⁰), particles a few nanometres across formed in vapour-deposited rims on grains and in agglutinitic glass (Pieters et al. 2000). Young craters therefore appear bright, and their rays fade over hundreds of millions of years, which is why Copernican and Eratosthenian crater ages can be estimated from ray brightness. Swirls such as Reiner Gamma, bright sinuous patterns associated with crustal magnetic anomalies, are thought to reflect local shielding from the solar wind, although alternative explanations involving dust transport have been proposed.

Implanted volatiles and helium-3

The solar wind, about 96% hydrogen ions and 4% helium, implants hydrogen, helium, carbon and nitrogen into grain surfaces. Mature regolith contains tens of parts per million of hydrogen and a few to about 20 parts per billion by mass of ³He, the highest values in titanium-rich mare soils because ilmenite retains helium well. ³He has been promoted as a fuel for aneutronic fusion; however, the required D–³He fusion has not been demonstrated at net energy gain, and extracting a tonne of ³He would require processing of order 10⁸ tonnes of regolith, so lunar ³He mining remains speculative.

The thermal environment and cold traps

With no atmosphere and a slow rotation, the surface temperature swings from about 390 K at the equator at noon to about 95 K before dawn. At the poles, the Moon's small obliquity of 1.54° means that the floors of some craters never receive direct sunlight. Watson, Murray and Brown (1961) predicted that such permanently shadowed regions (PSRs) would act as cold traps for water molecules hopping across the surface. Below about 110 K, water ice sublimates so slowly that it can survive for billions of years. The Diviner radiometer on LRO measured temperatures as low as about 25 K in the darkest parts of polar craters, such as Hermite near the north pole, among the coldest measured anywhere in the Solar System (Paige et al. 2010). LOLA topography indicates that PSRs cover of order 10⁴ km² near each pole, with somewhat more in the south than in the north (Mazarico et al. 2011).

The evidence for water ice

The evidence has accumulated from several independent methods, each with limitations. Clementine bistatic radar in 1994 gave an ambiguous signal. The Lunar Prospector neutron spectrometer in 1998 detected a deficit of epithermal neutrons over the poles, indicating enhanced hydrogen concentrations within the upper metre (Feldman et al. 1998), but this cannot distinguish water from other hydrogen-bearing species. In 2009 three instruments, the Moon Mineralogy Mapper (M³) on Chandrayaan-1, Deep Impact and Cassini, detected a 3 μm absorption over much of the sunlit surface, attributed to hydroxyl or molecular water bound in minerals at levels of up to a few hundred ppm (Pieters et al. 2009). Later the same year, the LCROSS impact into Cabeus crater excavated material containing about 5.6 ± 2.9% water by mass (Colaprete et al. 2010). In 2018, re-analysis of M³ spectra identified surface exposures of water ice in some PSRs (Li et al. 2018), and in results announced in 2020 the airborne SOFIA telescope detected the 6 μm feature unique to molecular water at Clavius crater, at concentrations of about 100 to 400 ppm (Honniball et al. 2021). The total quantity of polar ice, its depth distribution, and whether it is concentrated in thick deposits or dispersed as a few per cent in regolith remain the key open questions for both science and resource use. The sources are debated too: comets and asteroids, the solar wind and outgassing from the interior may all have contributed.

✏️ Your Turn

(a) Estimate the equilibrium temperature of the sub-solar point, assuming that absorbed sunlight (solar constant 1,361 W/m², albedo 0.12) is balanced by thermal emission with emissivity 0.95.
(b) LCROSS struck Cabeus with a 2,305 kg Centaur upper stage at about 2.5 km/s. Compute the impact energy in joules and in tonnes of TNT (1 t TNT = 4.184 × 10⁹ J). If PSR regolith with a bulk density of 1,500 kg/m³ contains 5.6 wt% water, how much water does each cubic metre contain?

Answers: (a) T = [S(1 − A)/(εσ)]^{1/4} = [1,361 × 0.88/(0.95 × 5.670 × 10^{−8})]^{1/4} = (2.22 × 10¹⁰)^{1/4} ≈ 386 K, close to the measured noon equatorial maximum of about 390 K. (b) E = ½ × 2,305 × (2,500)² ≈ 7.2 × 10⁹ J ≈ 1.7 t TNT. Each cubic metre contains 0.056 × 1,500 ≈ 84 kg of water, about 84 litres, a significant resource if such concentrations prove widespread rather than local.

─────────────────────────────────
Lesson 9: The Lunar Interior
─────────────────────────────────

📌 Key idea of this section:

        The Moon has a small iron core (radius ~300–400 km, 1–2% of its mass) beneath a thick mantle and a 34–43 km crust

Global constraints

Two numbers set the broad structure. The mean density of 3,344 kg/m³ is close to that of peridotite and leaves little room for a large iron core. The normalised polar moment of inertia, C/MR² ≈ 0.393, is only slightly below the value of 0.4 for a uniform sphere, indicating only modest concentration of mass towards the centre; Earth's value is 0.3307. Combined with the elastic response to tides measured by LLR and GRAIL (the Love number k₂ ≈ 0.024) and the dissipation inferred from the Moon's rotation, these constrain models with a core of radius roughly 300 to 400 km.

Apollo seismology

The Apollo Passive Seismic Experiment operated from 1969 to 1977. The Apollo 11 seismometer worked for only about three weeks, but the instruments placed by Apollo 12, 14, 15 and 16 formed a network that operated until it was switched off in September 1977, recording more than 12,000 events. The lunar crust scatters seismic waves so strongly, and attenuates them so little, that signals reverberate for tens of minutes to more than an hour; the deliberate crash of the Apollo 12 ascent stage in November 1969 produced a signal lasting nearly an hour. This behaviour reflects the dry, fractured nature of the upper crust. Artificial impacts of spent Saturn S-IVB stages and lunar module ascent stages, at known times and places, provided calibration sources for crustal structure.

The events fall into four groups. Deep moonquakes, at depths of about 700 to 1,200 km, are the most numerous; they recur from fixed source regions, or nests, with periodicities matching the tidal stresses (27 days and longer), showing that they are triggered by Earth's tides. Shallow moonquakes, of which only 28 were recorded, were the most energetic, with body-wave magnitudes estimated up to about 5, and their origin is debated. Thermal moonquakes are tiny events driven by temperature cycling at the surface, and the network also recorded about 1,700 meteoroid impacts.

The core

Re-analysis of the Apollo data by stacking deep moonquake records allowed Weber and colleagues (2011) to identify reflections from a solid inner core of radius about 240 km, a fluid outer core extending to about 330 km and a partially molten layer above it to about 480 km; Garcia and colleagues (2011) independently derived a core radius of about 380 ± 40 km. These results depend on weak signals and modelling choices and are not fully consistent. LLR independently indicates a fluid core from the dissipation at the core–mantle boundary (Williams et al. 2001). A core of radius 350 km and density 7,000 kg/m³ would contain only about 1.7% of the Moon's mass, consistent with the giant-impact picture.

GRAIL and the crust

NASA's Gravity Recovery and Interior Laboratory (GRAIL), a pair of spacecraft named Ebb and Flow launched in September 2011, measured the range rate between the two spacecraft to within fractions of a micrometre per second, producing the highest-resolution gravity map of any body including Earth at the time. GRAIL found that the lunar highland crust is highly porous, that its average thickness is 34 to 43 km, and that the gravity field contains long, linear anomalies interpreted as ancient magmatic dikes, implying that the early Moon expanded slightly (Andrews-Hanna et al. 2013).

Magnetism and heat flow

The Moon has no global magnetic field today, but its crust contains strong local magnetic anomalies, and returned samples carry remanent magnetisation. Palaeomagnetic studies suggest a dynamo with surface fields of tens of microtesla, comparable to Earth's, around 4.2 to 3.56 billion years ago, declining to weak fields and ceasing perhaps by 1 to 2 billion years ago (Weiss and Tikoo 2014; Garrick-Bethell et al. 2009). Sustaining a strong dynamo in such a small core is difficult, and mechanisms such as mechanical stirring by precession or impacts have been proposed; some researchers question whether the strongest palaeointensities are reliable. Heat-flow probes on Apollo 15 and 17 measured about 21 and 14 to 16 mW/m², respectively, both sites probably influenced by the thorium-rich Procellarum region (Langseth et al. 1976). Global heat-flow measurements are a long-standing goal for future geophysical networks.

✏️ Your Turn

(a) Compute the fraction of the Moon's mass contained in a core of radius 350 km and density 7,000 kg/m³, and compare it with Earth's core mass fraction of about 32%.
(b) Model the Moon as a uniform mantle plus a core of radius 350 km and density 7,000 kg/m³, with the mantle density chosen to match the total mass. Compute C/MR² for this model and compare it with the observed 0.393.

Answers: (a) Core mass = 4/3 π (3.5 × 10⁵ m)³ × 7,000 kg/m³ = 1.80 × 10¹⁷ m³ × 7,000 ≈ 1.26 × 10²¹ kg, which is 1.26 × 10²¹/7.342 × 10²² ≈ 1.7% of the Moon's mass, about one-twentieth of Earth's fraction. (b) The mantle density must be (M − M_{c})/(V − V_{c}) = (7.342 × 10²² − 1.26 × 10²¹)/(2.197 × 10¹⁹ − 1.80 × 10¹⁷) ≈ 3,312 kg/m³. Then C = (2/5)[ρ_{m}VR² + (ρ_{c} − ρ_{m})V_{c}r_{c}²], which gives C/MR² ≈ 0.3965. The core lowers the factor by only about 0.0035 because it carries little mass and sits close to the axis. The observed value of 0.393 is lower still, which requires in addition a low-density crust and a mantle whose density increases with depth; Earth, with its massive core, has 0.3307.

─────────────────────────────────
Lesson 10: Exploration, Resources and Policy
─────────────────────────────────

📌 Key idea of this section:

        Δv from the lunar surface to low orbit is ~1.9 km/s, against ~9.4 km/s from Earth: lunar materials are energetically cheap to lift

A brief history of exploration

Lunar exploration began in the Cold War. The Soviet Luna 2 was the first spacecraft to strike another body (September 1959), and Luna 3 returned the first images of the far side a month later. The American Ranger probes (from 1964) returned close-up images before impact; Luna 9 made the first soft landing in February 1966, followed by the American Surveyors from June 1966; and five Lunar Orbiters (1966–67) mapped the Moon to select Apollo landing sites. Between July 1969 and December 1972, six Apollo missions landed twelve astronauts and returned 382 kg of rock and soil, while three robotic Soviet Luna missions (16, 20 and 24) returned about 0.3 kg in total and the Lunokhod rovers operated remotely. After a long hiatus, the 1990s brought Clementine and Lunar Prospector, and the twenty-first century a new generation: Japan's Kaguya (2007), China's Chang'e programme (from 2007, including the far-side landing of Chang'e 4 in 2019 and the sample returns of Chang'e 5 in 2020 and Chang'e 6 from the far side in 2024), India's Chandrayaan-1 (2008) and Chandrayaan-3 (2023), NASA's LRO and LCROSS (2009) and GRAIL (2011–12), and commercial landers under NASA's Commercial Lunar Payload Services. NASA's Artemis programme, whose first, uncrewed Orion flight orbited the Moon in late 2022, aims to return astronauts to the lunar surface, with the south polar region as the principal target because of its volatiles and near-continuous illumination on some crater rims.

Energetics of access

The Moon's shallow gravity well is its central practical advantage. Reaching low lunar orbit from the surface requires about 1.9 km/s of velocity change, compared with about 9.4 km/s (including gravity and drag losses) to reach low Earth orbit from Earth's surface. The Tsiolkovsky rocket equation, Δv = v_{e} ln(m₀/m_{f}), makes the consequence exponential. This is the basic argument for producing propellant on the Moon, particularly from polar water, and for using lunar material for radiation shielding and construction.

        Δv = v_{e} ln(m₀ / m_{f}),   v_{e} = I_{sp} g₀

In-situ resource utilisation

Lunar regolith is about 40 to 45% oxygen by mass, bound in silicates and oxides. Proposed extraction methods include hydrogen reduction of ilmenite (FeTiO₃ + H₂ → Fe + TiO₂ + H₂O, followed by electrolysis of the water), carbothermal reduction, and molten regolith electrolysis, which can extract oxygen from any regolith but requires temperatures above about 1,600 °C. Polar water ice, if present at several per cent concentrations, could be extracted by heating and electrolysed into hydrogen and oxygen propellant. Regolith can also be sintered or melted into construction blocks or used as bulk shielding. The economic case depends on the abundance and accessibility of ice, which is still poorly known, and on the cost of power and equipment in a hostile thermal and dust environment.

Hazards

Without an atmosphere or global magnetic field, the surface is exposed to galactic cosmic rays and to solar particle events. The Lunar Lander Neutrons and Dosimetry experiment on Chang'e 4 measured a dose equivalent rate of about 1.4 mSv per day on the far side, roughly two to three times that on the International Space Station (Zhang et al. 2020); a large solar particle event could deliver acute doses to unprotected crews. Other hazards include abrasive and electrostatically charged dust, thermal extremes, the two-week lunar night (which challenges solar power and battery storage except at certain polar sites) and micrometeoroid impacts.

Science from and on the Moon

The far side is shielded from Earth's radio emissions, making it potentially the best site in the inner Solar System for low-frequency radio astronomy, including the cosmic "dark ages" signal of neutral hydrogen redshifted to frequencies of roughly 10 to 50 MHz, a band heavily affected on Earth by the ionosphere and by human radio interference. Polar volatiles may record the history of water delivery to the inner Solar System. Samples from the South Pole–Aitken basin could test the basin chronology, and a global seismic network would resolve the core and the deep moonquake source regions far better than Apollo's four stations.

Law and policy

The Outer Space Treaty of 1967 prohibits national appropriation of celestial bodies "by claim of sovereignty, by means of use or occupation, or by any other means", requires that activities be conducted for the benefit of all countries, and makes states responsible for their national activities, including those of private entities. The Moon Agreement of 1979, which declares lunar resources the "common heritage of mankind", has been ratified by few states and by none of the major spacefaring powers. The United States (2015), Luxembourg (2017) and others have enacted laws recognising property rights in extracted resources, and the Artemis Accords (from 2020) set out principles including transparency, interoperability, the preservation of heritage sites such as the Apollo landing sites, and "safety zones" around operations. Whether safety zones amount to de facto appropriation, how scarce polar sites such as sunlit crater rims and PSRs should be shared, and how to protect scientifically valuable sites from contamination are unresolved questions of international law.

✏️ Your Turn

(a) Using engines with I_{sp} = 450 s (g₀ = 9.807 m/s²), compute the initial-to-final mass ratio for Δv = 1.87 km/s (lunar surface to low lunar orbit) and for Δv = 9.4 km/s (Earth surface to low Earth orbit).
(b) Hydrogen reduction of ilmenite releases one oxygen atom per FeTiO₃ unit. What is the maximum oxygen yield as a fraction of ilmenite mass? If mare regolith contains 10% ilmenite by mass and the reaction is complete, how many tonnes of regolith must be processed per tonne of oxygen?

Answers: (a) v_{e} = 450 × 9.807 ≈ 4,413 m/s. For the Moon, m₀/m_{f} = e^{1,870/4,413} = e^{0.424} ≈ 1.53. For Earth, m₀/m_{f} = e^{9,400/4,413} = e^{2.13} ≈ 8.4. In practice Earth launch also requires staging and heavy structure, so the advantage of lunar-sourced propellant for missions beyond the Moon is even larger than the ratio suggests, provided the extraction infrastructure can be delivered and operated. (b) The molar mass of FeTiO₃ is 55.85 + 47.87 + 48.00 ≈ 151.7 g/mol, so the oxygen yield is 16.00/151.7 ≈ 10.5% of the ilmenite mass. With 10% ilmenite, each tonne of regolith yields at most 0.0105 t of oxygen, so about 95 tonnes of regolith are needed per tonne of oxygen; real yields are lower, which is why methods that extract oxygen from all minerals are being developed.

═════════════════════════════════════════════
Case Studies
═════════════════════════════════════════════

The following missions and discoveries illustrate how lunar science advanced: each answered some questions, overturned assumptions and raised new problems. They are presented chronologically, with emphasis on what was measured and what was learned.

1959 Luna 2 and Luna 3 — first impact and first view of the far side

The Soviet Luna 2, launched on 12 September 1959, struck the Moon on 13 September east of Mare Imbrium, near the craters Archimedes and Autolycus, becoming the first human-made object to reach another celestial body. Before impact its magnetometer detected no significant lunar magnetic field, within the instrument's sensitivity, an early indication that the Moon lacks a global dynamo. Its ion traps made some of the first direct measurements of the solar wind, a stream of plasma whose existence Eugene Parker had predicted the previous year.

Luna 3, launched on 4 October 1959, used a looping trajectory that carried it behind the Moon. On 7 October it photographed the far side, which had never been seen, with a camera system that developed the film on board, scanned it and transmitted the images by radio as the spacecraft approached Earth. The pictures were of low quality but covered roughly 70% of the far side. They revealed an unexpected fact: the far side has almost no maria. Among the few dark features was one later named Mare Moscoviense. The nearside–farside asymmetry they revealed, later quantified as differences in crustal thickness and KREEP distribution, remains one of the major unsolved problems of lunar geology.

1968 Apollo 8 — the first crewed lunar orbit

Apollo 8, crewed by Frank Borman, James Lovell and William Anders, was launched on 21 December 1968 on the first crewed flight of the Saturn V. The mission was redirected from Earth-orbit testing to lunar orbit only months earlier, partly because the lunar module was behind schedule and partly because of concern that the Soviet Union might fly cosmonauts around the Moon first. On 24 December the spacecraft entered lunar orbit, completing ten orbits in about twenty hours before returning to Earth on 27 December.

Apollo 8 established that crews could navigate to and from the Moon, tested the communications and tracking network, and photographed proposed landing sites. Tracking of its orbit refined the lunar gravity model, building on the Lunar Orbiter discovery of mascons. Its most enduring product was Anders's photograph Earthrise, which showed Earth rising above the lunar horizon and became a defining image of the environmental movement. The Christmas Eve broadcast from lunar orbit was one of the most widely watched television events of its time.

1969 Apollo 11 — the first crewed landing and the magma ocean

Apollo 11 was launched on 16 July 1969. On 20 July Neil Armstrong and Edwin "Buzz" Aldrin landed the lunar module Eagle in Mare Tranquillitatis while Michael Collins remained in orbit in Columbia. During the descent, the guidance computer issued program alarms caused by an overloaded processor, and Armstrong took manual control to fly past a boulder-strewn crater, landing with less than a minute of descent-stage fuel remaining before the abort threshold. The single moonwalk lasted about two and a half hours.

The astronauts collected about 21.5 kg of rock and soil and deployed the Early Apollo Scientific Experiments Package, which included a passive seismometer and the first laser-ranging retroreflector, together with a solar-wind composition foil. The samples transformed lunar science. The mare rocks were basalts with remarkably high titanium contents, crystallised between about 3.6 and 3.9 billion years ago, demonstrating that the maria are ancient lava flows rather than dust or young features. They were also free of water, depleted in volatile elements, and showed no trace of life. The anorthosite fragments in the soil led directly to the magma-ocean hypothesis. The retroreflector is still used today; the Apollo reflectors are the only Apollo surface experiments still in use, and the foundation of the 3.8 cm per year recession measurement.

1971 Apollo 15 — the Genesis Rock and the first extended mission

Apollo 15, launched on 26 July 1971, was the first of the J missions, designed for longer stays and greater mobility. David Scott and James Irwin landed on 30 July at Hadley–Apennine, at the edge of Mare Imbrium beneath the Apennine Mountains that form part of the Imbrium basin rim, while Alfred Worden orbited with a scientific instrument module that included cameras, a laser altimeter and gamma-ray and X-ray spectrometers. Using the first Lunar Roving Vehicle, Scott and Irwin made three excursions totalling about 18.5 hours and collected about 77 kg of samples.

On 1 August, on the rim of Spur crater on the flank of Mons Hadley Delta, the astronauts recognised a fist-sized white rock resting on a breccia boulder. Sample 15415, 269 g of coarse-grained anorthosite consisting almost entirely of calcic plagioclase, was soon dubbed the Genesis Rock, in the hope that it was a piece of the primordial crust. It is indeed a ferroan anorthosite of the kind predicted by the magma-ocean model, but its radiometric ages, around 4.0 billion years by argon dating, proved younger than the crust it represents, illustrating how later impacts reset isotopic clocks in highland rocks. The site also yielded the Apollo 15 green glass, volcanic beads from a deep mantle source, and Hadley Rille was confirmed as a lava channel. Apollo 15 placed a retroreflector of 300 corner cubes, three times the size of those of Apollo 11 and 14, which remains the principal LLR target, and its heat-flow probe gave the first lunar heat-flow measurement.

1972 Apollo 17 — a geologist on the Moon

Apollo 17, the last crewed lunar landing, was launched on 7 December 1972. Eugene Cernan and Harrison Schmitt, a geologist and the only professional scientist to walk on the Moon, landed on 11 December in the Taurus–Littrow valley on the rim of Mare Serenitatis, while Ronald Evans orbited. They spent about 22 hours on three excursions, drove about 36 km and collected about 111 kg of samples, the largest haul of any mission. They left on 14 December; no human has returned since.

At Shorty crater Schmitt noticed orange soil, which proved to be volcanic glass beads, sample 74220, erupted in a fire-fountain about 3.6 billion years ago; decades later, analyses of these beads and their melt inclusions revealed measurable indigenous water in the lunar mantle (Saal et al. 2008; Hauri et al. 2011). The troctolite 76535, collected nearby, is one of the oldest and least shocked lunar rocks; its palaeomagnetism provided evidence for a lunar dynamo about 4.2 billion years ago (Garrick-Bethell et al. 2009). The mission also carried a traverse gravimeter, a surface electrical properties experiment and a lunar atmospheric composition experiment. Across the Apollo programme, 382 kg of material in 2,196 samples were returned; some Apollo 17 samples were deliberately kept sealed and were opened only in 2019–2022 under the ANGSA programme, so that they could be studied with techniques not available in 1972.

2009 Lunar Reconnaissance Orbiter and LCROSS — mapping and impact

NASA launched the Lunar Reconnaissance Orbiter (LRO) and the Lunar Crater Observation and Sensing Satellite (LCROSS) together on 18 June 2009. LRO carries seven instruments, including the Lunar Reconnaissance Orbiter Camera (LROC), the Lunar Orbiter Laser Altimeter (LOLA), the Diviner Lunar Radiometer Experiment, the Lyman Alpha Mapping Project (LAMP), the Lunar Exploration Neutron Detector (LEND), the Cosmic Ray Telescope for the Effects of Radiation (CRaTER) and the Mini-RF radar. Operating for more than fifteen years, LRO has produced the definitive global topography from LOLA, imaged the Apollo landing sites with the descent stages, rover tracks and astronaut footpaths visible, mapped surface temperatures and the cold traps described in Lesson 8, discovered young lobate thrust scarps indicating recent global contraction of the Moon (Watters et al. 2010), and identified new impact craters forming today.

LCROSS used the spent Centaur upper stage as an impactor. On 9 October 2009 the 2,305 kg Centaur struck the permanently shadowed floor of Cabeus crater near the south pole at about 2.5 km/s, and the shepherding spacecraft flew through the plume, measuring it spectroscopically before its own impact about four minutes later. The plume contained water at about 5.6 ± 2.9% by mass of the excavated regolith (Colaprete et al. 2010), together with hydrogen sulphide, ammonia, sulphur dioxide, carbon dioxide, methanol and light hydrocarbons, and LRO's LAMP detected molecular hydrogen, carbon monoxide and mercury in the gas cloud (Gladstone et al. 2010). The result confirmed that cold traps hold water ice and a mixture of other volatiles, but because it sampled a single site, it did not establish how representative Cabeus is.

2019 Chang'e 4 — the first landing on the far side

Direct radio contact with the far side is impossible, so China first placed the Queqiao relay satellite, launched in May 2018, in a halo orbit around the Earth–Moon L2 Lagrange point. Chang'e 4 was launched in December 2018 and on 3 January 2019 made the first soft landing on the far side, in Von Kármán crater within the South Pole–Aitken basin. The Yutu-2 rover went on to become the longest-operating lunar rover, travelling more than 1.5 km over several years.

Yutu-2's visible and near-infrared spectrometer found materials rich in low-calcium pyroxene and olivine, which Li and colleagues (2019) interpreted as possible mantle material excavated by the SPA impact; later studies argued that the spectra are better explained by impact melt or noritic material, so the interpretation is debated. Its ground-penetrating radar revealed layered ejecta and regolith to depths of about 40 m. The lander's dosimeter made the first measurement of the radiation dose on the lunar surface, about 1.4 mSv per day, and a biology experiment germinated cotton seeds briefly before the first lunar night. The mission demonstrated far-side relay communications, a prerequisite for the Chang'e 6 far-side sample return of 2024 and for future far-side radio astronomy.

2023 Chandrayaan-3 — landing near the south pole

India's Chandrayaan-3 was launched on 14 July 2023, and its lander Vikram touched down on 23 August 2023 at about 69.4° S, the highest-latitude soft landing achieved at that time and India's first successful lunar landing, following the loss of the Chandrayaan-2 lander in 2019. Russia's Luna 25 had crashed while attempting to land in the same region a few days earlier. Over one lunar day of about two weeks, the small rover Pragyan travelled about 100 m.

The lander's ChaSTE probe measured the temperature profile in the top 10 cm of regolith, showing surface temperatures near 70 °C in the polar daytime and a steep decline with depth, demonstrating the low thermal conductivity of the regolith. Pragyan's laser-induced breakdown spectrometer made the first in-situ detection of sulphur near the south pole, along with aluminium, calcium, iron, chromium, titanium, manganese, silicon and oxygen, and its alpha-particle X-ray spectrometer supported a relatively uniform, anorthositic composition consistent with the magma-ocean picture. A seismometer recorded events of uncertain origin, and the lander performed a short hop, testing techniques for future sample return. The mission did not reach permanently shadowed terrain, and the lander and rover did not revive after the lunar night, but it demonstrated precision landing in the polar region that is now the focus of international exploration.

═════════════════════════════════════════════
References
═════════════════════════════════════════════

  1. Heiken, G. H., Vaniman, D. T. & French, B. M. (eds) (1991). Lunar Sourcebook: A User's Guide to the Moon. Cambridge University Press.
  2. Jolliff, B. L., Wieczorek, M. A., Shearer, C. K. & Neal, C. R. (eds) (2006). New Views of the Moon. Reviews in Mineralogy and Geochemistry, vol. 60. Mineralogical Society of America.
  3. Murray, C. D. & Dermott, S. F. (1999). Solar System Dynamics. Cambridge University Press.
  4. Meeus, J. (1998). Astronomical Algorithms, 2nd edition. Willmann-Bell.
  5. Melosh, H. J. (1989). Impact Cratering: A Geologic Process. Oxford University Press.
  6. Hartmann, W. K. & Davis, D. R. (1975). Satellite-sized planetesimals and lunar origin. Icarus, 24, 504–515.
  7. Canup, R. M. & Asphaug, E. (2001). Origin of the Moon in a giant impact near the end of the Earth's formation. Nature, 412, 708–712.
  8. Ćuk, M. & Stewart, S. T. (2012). Making the Moon from a fast-spinning Earth: a giant impact followed by resonant despinning. Science, 338, 1047–1052.
  9. Lock, S. J. et al. (2018). The origin of the Moon within a terrestrial synestia. Journal of Geophysical Research: Planets, 123, 910–951.
  10. Zhang, J., Dauphas, N., Davis, A. M., Leya, I. & Fedkin, A. (2012). The proto-Earth as a significant source of lunar material. Nature Geoscience, 5, 251–255.
  11. Wood, J. A., Dickey, J. S., Marvin, U. B. & Powell, B. N. (1970). Lunar anorthosites and a geophysical model of the Moon. Proceedings of the Apollo 11 Lunar Science Conference, 965–988.
  12. Dickey, J. O. et al. (1994). Lunar laser ranging: a continuing legacy of the Apollo program. Science, 265, 482–490.
  13. Egbert, G. D. & Ray, R. D. (2000). Significant dissipation of tidal energy in the deep ocean inferred from satellite altimeter data. Nature, 405, 775–778.
  14. Williams, G. E. (2000). Geological constraints on the Precambrian history of Earth's rotation and the Moon's orbit. Reviews of Geophysics, 38, 37–59.
  15. Tera, F., Papanastassiou, D. A. & Wasserburg, G. J. (1974). Isotopic evidence for a terminal lunar cataclysm. Earth and Planetary Science Letters, 22, 1–21.
  16. Neukum, G., Ivanov, B. A. & Hartmann, W. K. (2001). Cratering records in the inner solar system in relation to the lunar reference system. Space Science Reviews, 96, 55–86.
  17. Muller, P. M. & Sjogren, W. L. (1968). Mascons: lunar mass concentrations. Science, 161, 680–684.
  18. Wieczorek, M. A. et al. (2013). The crust of the Moon as seen by GRAIL. Science, 339, 671–675.
  19. Weber, R. C., Lin, P.-Y., Garnero, E. J., Williams, Q. & Lognonné, P. (2011). Seismic detection of the lunar core. Science, 331, 309–312.
  20. Watson, K., Murray, B. C. & Brown, H. (1961). The behavior of volatiles on the lunar surface. Journal of Geophysical Research, 66, 3033–3045.
  21. Feldman, W. C. et al. (1998). Fluxes of fast and epithermal neutrons from Lunar Prospector: evidence for water ice at the lunar poles. Science, 281, 1496–1500.
  22. Pieters, C. M. et al. (2009). Character and spatial distribution of OH/H₂O on the surface of the Moon seen by M³ on Chandrayaan-1. Science, 326, 568–572.
  23. Colaprete, A. et al. (2010). Detection of water in the LCROSS ejecta plume. Science, 330, 463–468.
  24. Paige, D. A. et al. (2010). Diviner Lunar Radiometer observations of cold traps in the Moon's south polar region. Science, 330, 479–482.
  25. Saal, A. E. et al. (2008). Volatile content of lunar volcanic glasses and the presence of water in the Moon's interior. Nature, 454, 192–195.

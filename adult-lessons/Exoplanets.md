Exoplanets — An Advanced Course
══════════════════════════════════════════

Introduction
─────────────────────────────────

For most of the history of astronomy the question of whether other stars have planets was a matter of philosophy. Throughout the twentieth century a series of claimed detections, most famously the astrometric "planets" of Barnard's Star announced by Peter van de Kamp in the 1960s, failed to survive scrutiny. The difficulty is easily stated. A planet is faint, it sits within a fraction of an arcsecond of a star that is a million to ten billion times brighter, and its gravitational and photometric influence on that star is minute: Jupiter moves the Sun by about 12.5 m s⁻¹ and dims it by about 1 per cent if seen edge-on; the Earth moves it by 9 cm s⁻¹ and dims it by 84 parts per million.

The situation changed abruptly in the 1990s. In 1992 Aleksander Wolszczan and Dale Frail found two bodies of a few Earth masses orbiting a millisecond pulsar; in 1995 Michel Mayor and Didier Queloz found a Jupiter-mass planet in a 4.2-day orbit around the Sun-like star 51 Pegasi; in 1999 the first transit of an exoplanet, HD 209458 b, was observed. The NASA Exoplanet Archive passed 5,000 confirmed planets in 2022 and more than 6,000 by late 2025, and several thousand further candidates await confirmation. The field now has its own space missions (Kepler, TESS, CHEOPS and the forthcoming PLATO and Ariel), its own instruments on the largest ground-based telescopes, and a large share of the observing time of the James Webb Space Telescope.

What the census has revealed is that planetary systems are common and astonishingly diverse. Most Sun-like stars host at least one planet; the most common planets found so far, between the sizes of Earth and Neptune and on orbits shorter than Mercury's, have no counterpart in the Solar System; giant planets orbit at a few hundredths of an au, on highly eccentric orbits, around both stars of close binaries and far from their stars in wide orbits; and compact systems of several planets in or near orbital resonances are frequent. The Solar System, with its rocky inner planets, giant outer planets and nearly circular, well-spaced orbits, is one outcome among many rather than a template.

The children's section of this site explores the eight planets of our own Solar System; Solar System planetary science has its own advanced course. This course takes the next step outwards, to planets around other stars, at the level of a first graduate course.

A word on numbers. Exoplanet parameters are measured relative to their host stars, so every planetary radius inherits the uncertainty of the stellar radius and every mass that of the stellar mass. Values quoted for named systems in this course are rounded and should be read as representative; published estimates differ from paper to paper, and where they are disputed this is said explicitly. Constants used: G = 6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻², M☉ = 1.989 × 10³⁰ kg, R☉ = 6.957 × 10⁸ m, L☉ = 3.828 × 10²⁶ W, M_{J} = 1.898 × 10²⁷ kg, R_{J} = 7.149 × 10⁷ m (equatorial), M⊕ = 5.972 × 10²⁴ kg, R⊕ = 6.371 × 10⁶ m, 1 au = 1.496 × 10¹¹ m and 1 pc = 3.086 × 10¹⁶ m. Note that M_{J} ≈ 318 M⊕ and R_{J} ≈ 11.2 R⊕.

In this course, you will:

  1. Estimate the size of the radial-velocity, transit, astrometric, microlensing and imaging signals of any planet, and explain the selection biases of each method.
  2. Derive planetary masses from radial velocities through the mass function, and radii, inclinations and stellar densities from transit light curves.
  3. Explain how transit timing variations arise near mean-motion resonances and how they yield masses for planets too faint for radial velocities.
  4. Describe the Kepler and TESS surveys and compute occurrence rates corrected for geometry and completeness, including estimates of η⊕.
  5. Characterise the main planet populations — hot Jupiters, super-Earths, sub-Neptunes — and the radius valley, and evaluate competing explanations for them.
  6. Apply stability criteria and resonance theory to compact multi-planet systems such as Kepler-11, Kepler-29 and TRAPPIST-1.
  7. Use mass–radius relations to constrain interior composition and recognise their degeneracies.
  8. Compute scale heights, transmission features and eclipse depths, and interpret JWST spectra of hot and temperate planets.
  9. Define the habitable zone quantitatively, discuss biosignatures and their false positives, and assess current claims critically.

─────────────────────────────────
Lesson 1: The Exoplanet Problem — Orbits, Signals and Scales
─────────────────────────────────

📌 Key idea of this section:

        A planet reveals itself through the star: reflex motion ∝ m_{p}/M_{*}, dimming ∝ (R_{p}/R_{*})², light ∝ (R_{p}/a)²

The two-body problem

A star of mass M_{*} and a planet of mass m_{p} orbit their common centre of mass. The relative orbit is a Kepler ellipse of semi-major axis a and eccentricity e, with period given by Kepler's third law in Newton's form. The star moves on a similar ellipse of semi-major axis a_{*} = a m_{p}/(M_{*} + m_{p}), and the planet on one of semi-major axis a_{p} = a M_{*}/(M_{*} + m_{p}). Because m_{p} ≪ M_{*} for any planet, the star's orbit is tiny: the Sun's reflex orbit due to Jupiter has a radius of about 7.4 × 10⁵ km, just outside the solar photosphere.

        P² = 4π² a³ / [G (M_{*} + m_{p})]          a_{*} = a · m_{p} / (M_{*} + m_{p})

        In solar units:  P [yr] ≈ (a [au])^{3/2} (M_{*} / M☉)^{-1/2}

Six orbital elements describe the orbit in space: a, e, the inclination i of the orbital plane to the sky plane (i = 90° is edge-on), the longitude of the ascending node Ω, the argument of periastron ω, and a time of periastron passage. Different detection methods are sensitive to different combinations of these, which is why the methods are complementary rather than redundant.

Four ways to see the invisible

Indirect methods measure the star. The star's line-of-sight velocity oscillates (the radial-velocity or Doppler method); its position on the sky traces a small ellipse (astrometry); its arrival times of pulses, or of eclipses, oscillate in a periodic way (timing); and if the orbit is nearly edge-on, the planet blocks part of the stellar disc once per orbit (transits). Gravitational microlensing uses a background star as a light source and the planet-hosting star as a lens. Direct imaging spatially separates the planet's own light from the star's.

The scale of each signal can be estimated in a few lines. For a Jupiter analogue around a Sun-like star the stellar reflex speed is about 12.5 m s⁻¹, the transit depth about 1.06 per cent, and the astrometric wobble seen from 10 pc about 0.5 milliarcseconds. For an Earth analogue the corresponding numbers are 0.09 m s⁻¹, 84 ppm and 0.3 microarcseconds. The planet's reflected light relative to the star is roughly A_{g}(R_{p}/a)², where A_{g} is the geometric albedo: about 5 × 10⁻⁹ for Jupiter and 7 × 10⁻¹⁰ for Earth at full phase, and smaller at other phases.

        Method              Measures                    Scales as                         Jupiter / Earth analogue
        Radial velocity     m_{p} sin i, P, e, ω        m_{p} a^{-1/2} M_{*}^{-1/2}        12.5 m s⁻¹ / 0.09 m s⁻¹
        Transit             R_{p}/R_{*}, i, P           (R_{p}/R_{*})²; probability R_{*}/a  1.1 % / 84 ppm
        Astrometry          m_{p}, full orbit           m_{p} a / (M_{*} d)                0.5 mas / 0.3 μas at 10 pc
        Reflected light     R_{p}² A_{g}, a             A_{g} (R_{p}/a)²                   ~5 × 10⁻⁹ / ~7 × 10⁻¹⁰

Selection effects

Every method has a characteristic bias, and the observed population is the true population multiplied by a detection efficiency. Radial velocities and transits both favour massive or large planets on short orbits; transits additionally require a nearly edge-on geometry, which for a planet at a has a probability of about R_{*}/a. Astrometry and direct imaging favour massive planets at large separations, and direct imaging favours young, self-luminous planets. Microlensing is most sensitive near the Einstein radius of the lens, typically 1–5 au, and is nearly independent of the host star's brightness. Low-mass stars are favourable for all reflex methods because the signals scale inversely with stellar mass or radius. Whenever a "population" is quoted, it is essential to ask which method produced it and how incompleteness was modelled.

What counts as a planet

The IAU's working definition of an exoplanet (adopted in 2003 and revised in 2018) uses the deuterium-burning limit of about 13 M_{J} as the upper mass boundary for objects orbiting stars or stellar remnants, with a mass ratio to the central object below about 1/25. The boundary is a convention: there is no sharp physical change at 13 M_{J}, and formation mechanism (core accretion in a disc versus gravitational collapse) is arguably the more meaningful distinction, though it cannot be observed directly.

✏️ Your Turn

(a) Compute the radial-velocity semi-amplitude of the Sun due to Jupiter (P = 11.86 yr, m = 1 M_{J}) and due to the Earth, assuming edge-on circular orbits. (b) Seen from 10 pc, what is the angular semi-major axis of the Sun's reflex orbit due to Jupiter (a = 5.2 au) and due to the Earth? (c) What is the probability that a randomly oriented Earth analogue transits its Sun-like star? If 30 per cent of Sun-like stars have such a planet, how many stars must be monitored to find one transiting example on average?

Answers: (a) For a circular orbit K = (2πG/P)^{1/3} m_{p} sin i / (M_{*} + m_{p})^{2/3}. With P = 11.86 yr = 3.743 × 10⁸ s, m_{p} = 1.898 × 10²⁷ kg and M☉ = 1.989 × 10³⁰ kg this gives K ≈ 12.5 m s⁻¹. For the Earth (P = 1 yr) K ≈ 0.089 m s⁻¹, or about 9 cm s⁻¹. (b) a_{*} = a m_{p}/M☉ = 5.2 au × 9.54 × 10⁻⁴ = 4.96 × 10⁻³ au; at 10 pc an angle in arcseconds equals the length in au divided by the distance in pc, so θ = 4.96 × 10⁻⁴ ″ ≈ 0.50 mas. For the Earth a_{*} = 3.0 × 10⁻⁶ au and θ ≈ 0.30 μas. (c) The probability is R☉/1 au = 6.957 × 10⁸ / 1.496 × 10¹¹ = 0.0047, about 1 in 215. The expected yield per star is 0.30 × 0.0047 = 1.4 × 10⁻³, so roughly 700 stars must be monitored for a full year (and in practice several years, to see several transits) per transiting Earth analogue — the reasoning behind Kepler's decision to watch about 150,000 stars.

─────────────────────────────────
Lesson 2: Radial Velocities and the Mass Function
─────────────────────────────────

📌 Key idea of this section:

        K = (2πG / P)^{1/3} · m_{p} sin i / (M_{*} + m_{p})^{2/3} · 1/√(1 − e²)

The Doppler signal

The star's velocity along the line of sight varies as v_{r}(t) = γ + K[cos(ν + ω) + e cos ω], where γ is the systemic velocity, ν the true anomaly and K the semi-amplitude. A circular orbit gives a sinusoid; an eccentric orbit gives a skewed, saw-toothed curve from which e and ω can be read. The amplitude follows from the star's orbital speed, 2πa_{*} sin i / [P√(1 − e²)], and in convenient units becomes

        K = 28.43 m s⁻¹ × (m_{p} sin i / M_{J}) × (M_{*} / M☉)^{-2/3} × (P / 1 yr)^{-1/3} × (1 − e²)^{-1/2}

valid when m_{p} ≪ M_{*}. The weak P^{-1/3} dependence is why radial-velocity surveys are sensitive to giant planets out to several au, while the linear dependence on m_{p} makes low-mass planets difficult: an Earth-mass planet in a one-year orbit around the Sun produces 9 cm s⁻¹.

The mass function and the sin i ambiguity

Radial velocities measure only the line-of-sight component of the motion. The observable combination is the mass function, familiar from spectroscopic binaries:

        f(m) = (m_{p} sin i)³ / (M_{*} + m_{p})² = P K³ (1 − e²)^{3/2} / (2πG)

Given a stellar mass from spectroscopy and evolutionary models, f(m) yields the minimum mass m_{p} sin i. The true mass needs i. For randomly oriented orbits, cos i is uniformly distributed, so the probability that sin i < x is 1 − √(1 − x²); the probability that the true mass exceeds twice the minimum mass is only 13 per cent, and the mean value of sin i is π/4 ≈ 0.79. Statistically, minimum masses are therefore good estimates; individually they can be badly wrong, and several "planets" have turned out to be brown dwarfs or low-mass stars on nearly face-on orbits once their inclination was measured astrometrically. Transits (which require i ≈ 90°), astrometry and the detection of the planet's own spectral lines in high-resolution spectroscopy break the degeneracy.

Measuring metres per second

A velocity of 1 m s⁻¹ shifts a spectral line at 550 nm by about 2 × 10⁻⁶ nm, roughly 1/1000 of a pixel on a typical high-resolution spectrograph. Precision comes from averaging over thousands of lines and from rigorous wavelength calibration. Two approaches dominated the field's first decades: an iodine absorption cell placed in the beam (used at Lick and Keck by Geoffrey Marcy, Paul Butler and colleagues), which imprints a reference spectrum on the stellar light; and stabilised, fibre-fed spectrographs in vacuum tanks calibrated with thorium–argon lamps (ELODIE, then HARPS on the ESO 3.6-m telescope from 2003, which reached about 1 m s⁻¹). Laser frequency combs and Fabry–Pérot etalons now provide denser, more stable calibration, and ESPRESSO on the VLT was designed for 10 cm s⁻¹; demonstrated on-sky precision is a few tens of centimetres per second. Infrared spectrographs extend the method to cool M dwarfs.

Stellar noise

At this level the star, not the instrument, is the limit. Acoustic p-mode oscillations (periods of minutes for Sun-like stars), granulation (minutes to days), magnetic activity — spots and faculae that rotate across the disc and suppress convective blueshift — and long magnetic cycles all produce apparent velocity shifts from tens of cm s⁻¹ to tens of m s⁻¹. Activity signals at the rotation period and its harmonics can mimic planets; several published planets have been retracted for this reason. Modern analyses model activity with Gaussian processes trained on activity indicators (the Ca II H&K index, line-shape measures and simultaneous photometry), and some programmes observe the Sun as a star to calibrate these effects. A reliable detection needs many epochs spread over several orbital and rotation periods, and a periodogram peak alone is not sufficient.

Beyond the minimum mass

When a planet transits, spectroscopy during transit reveals the Rossiter–McLaughlin effect: the planet blocks first the approaching and then the receding half of the rotating star (for an aligned orbit), producing an anomalous velocity signal of amplitude roughly (R_{p}/R_{*})² v sin i_{*}. Its shape gives the sky-projected angle between the stellar spin and the orbit. Such measurements revealed that many hot Jupiters are misaligned or even retrograde, especially around stars hotter than about 6,250 K (Lesson 6). Combined with radial-velocity masses, transits also give planetary densities, the foundation of Lesson 8.

✏️ Your Turn

(a) Take K = 56 m s⁻¹, P = 4.231 days and M_{*} = 1.1 M☉ for 51 Pegasi. Compute the mass function and the minimum mass of 51 Pegasi b, and its orbital semi-major axis. (b) TRAPPIST-1 e has a mass of about 0.69 M⊕ and a period of 6.10 days around a 0.090 M☉ star. What radial-velocity semi-amplitude does it induce? Compare with the Earth–Sun value. (c) For randomly oriented orbits, what is the probability that a radial-velocity planet's true mass is more than twice its minimum mass?

Answers: (a) P = 3.655 × 10⁵ s; f(m) = P K³/(2πG) = 3.655 × 10⁵ × 1.756 × 10⁵ / (4.193 × 10⁻¹⁰) = 1.53 × 10²⁰ kg. Since m_{p} ≪ M_{*}, m_{p} sin i ≈ [f(m) M_{*}²]^{1/3} = (1.53 × 10²⁰ × 4.79 × 10⁶⁰)^{1/3} = 9.0 × 10²⁶ kg ≈ 0.48 M_{J}, close to published values of about 0.46–0.47 M_{J}. From Kepler's law, a = [G M_{*} P² / 4π²]^{1/3} = 7.9 × 10⁹ m ≈ 0.053 au, about one-seventh of Mercury's orbital distance. (b) K = (2πG/P)^{1/3} m_{p} / M_{*}^{2/3} with P = 5.27 × 10⁵ s, m_{p} = 4.13 × 10²⁴ kg and M_{*} = 1.79 × 10²⁹ kg gives K ≈ 1.2 m s⁻¹, about 13 times the Earth–Sun value: the low stellar mass and short period both help, which is why temperate rocky planets around M dwarfs are within reach of current spectrographs (although TRAPPIST-1 itself is too faint in the visible for precise velocities, and its planets' masses come from transit timing). (c) True mass > 2 m sin i requires sin i < 0.5, i.e. i < 30° or i > 150°. The probability is 1 − cos 30° = 0.134, about 13 per cent.

─────────────────────────────────
Lesson 3: Transits — Geometry, Light Curves and False Positives
─────────────────────────────────

📌 Key idea of this section:

        δ ≈ (R_{p} / R_{*})²          p_{tr} ≈ R_{*} / a          ρ_{*} = (3π / G P²) (a / R_{*})³

Transit geometry

A planet transits when the projected separation of the planet and stellar centres at conjunction, the impact parameter b = (a cos i / R_{*}) × (1 − e²)/(1 + e sin ω), is less than about 1 + k, where k = R_{p}/R_{*}. For random orientations the transit probability for a circular orbit is (R_{*} + R_{p})/a ≈ R_{*}/a: about 10 per cent for a hot Jupiter at 0.05 au around a Sun-like star and 0.47 per cent for an Earth analogue. Eccentric orbits are more likely to transit by a factor 1/(1 − e²) averaged over ω. During transit the stellar flux drops by approximately

        δ ≈ k² = (R_{p} / R_{*})²

so a transit measures the planet's size relative to the star's: 1 per cent for Jupiter across the Sun, 0.13 per cent for Neptune, 84 ppm for the Earth. A planet of Earth size across a 0.1 R☉ M dwarf would produce a depth of 0.8 per cent — easy even from the ground — which is one reason small stars are so attractive.

Duration and shape

The light curve has four contact points: first and fourth contact mark the start and end of the transit, and the interval between second and third contact is the full, flat-bottomed part. For a circular orbit the total duration is

        T_{14} = (P / π) arcsin{ (R_{*}/a) √[(1 + k)² − b²] / sin i }  ≈  (P / π) (R_{*}/a) √[(1 + k)² − b²]

An edge-on Earth analogue transits the Sun for about 13 hours, a hot Jupiter for about 3 hours. The ratio of the ingress duration to the total duration constrains b, so a well-sampled light curve yields k, b, a/R_{*} and hence the inclination. Limb darkening — the star is brighter at disc centre than at the limb because one sees to hotter layers — rounds the bottom of the transit; it is described by quadratic or more general laws whose coefficients are taken from model atmospheres or fitted.

Stellar density from photometry alone

Kepler's third law, combined with a/R_{*} from the light-curve shape, gives the mean density of the star without any spectroscopy, as shown by Seager and Mallén-Ornelas (2003):

        ρ_{*} = (3π / G P²) (a / R_{*})³          (for m_{p} ≪ M_{*}, circular orbit)

This is a powerful consistency test. If the density inferred from the transit disagrees with the one expected from the star's spectrum, then either the orbit is eccentric (the "photo-eccentric" effect, which can be used to estimate e), the star has been misclassified, or the signal is not from a planet orbiting that star.

False positives and validation

Most transit-like signals in wide-field surveys are not planets. Grazing eclipsing binaries produce V-shaped dips of a few per cent; background eclipsing binaries blended with a brighter foreground star produce shallow dips that mimic small planets; and physically associated triples do the same. Diagnostics include the shape of the transit (V versus U), odd–even depth differences, a secondary eclipse too deep for a planet, shifts of the photometric centroid during transit, and high-resolution imaging to search for close companions. Radial-velocity follow-up provides confirmation and a mass. When the star is too faint or the planet too small for radial velocities, planets are "validated" statistically by computing the false-positive probability with population models of binaries and background stars (for example the BLENDER, VESPA and TRICERATOPS tools). Multi-planet systems have a particularly low false-positive rate, because it is improbable that several independent false positives coincide on one star; this "multiplicity boost" allowed hundreds of Kepler planets to be validated at once in 2014.

Secondary eclipses and phase curves

Half an orbit after transit (for circular orbits), the planet passes behind the star. The drop in flux at this secondary eclipse, or occultation, is the planet's own dayside emission and reflected light, giving a direct measure of its dayside brightness temperature or albedo. Between eclipses the planet shows phases, and the resulting phase curve maps the longitudinal distribution of temperature; for tidally locked hot Jupiters the hottest point is often displaced eastward of the substellar point by equatorial superrotating winds, as first mapped for HD 189733 b with Spitzer by Heather Knutson and colleagues in 2007.

✏️ Your Turn

(a) HD 209458 b has R_{p}/R_{*} ≈ 0.121 and its star has R_{*} ≈ 1.16 R☉. Compute the transit depth and the planet's radius in Jupiter radii. (b) Its transit light curve gives a/R_{*} ≈ 8.8 and P = 3.525 days. Find the star's mean density, and the transit duration for b = 0.5. (c) Check the stellar density method on the Sun: an edge-on Earth gives a/R☉ = 215 and P = 1 yr. What density does the formula return, and what is the central transit duration?

Answers: (a) δ = 0.121² = 0.0146, about 1.5 per cent. R_{p} = 0.121 × 1.16 × 6.957 × 10⁸ m = 9.77 × 10⁷ m = 1.37 R_{J}. (b) P = 3.045 × 10⁵ s; ρ_{*} = 3π × 8.8³ / (6.674 × 10⁻¹¹ × 9.27 × 10¹⁰) = 1.04 × 10³ kg m⁻³, or 1.04 g cm⁻³, about three-quarters of the solar mean density, as expected for a slightly evolved late-F/early-G star. T_{14} ≈ (P/π) arcsin[√(1.121² − 0.5²)/8.8] = 3.08 h, in agreement with the observed duration of about 3 hours. (c) ρ = 3π × 215³ / [G × (3.156 × 10⁷ s)²] = 1.41 × 10³ kg m⁻³ = 1.41 g cm⁻³, identical to the Sun's actual mean density. T_{14} ≈ (P/π)(R☉/a)(1 + k) = (8766 h / π) × (1/215) × 1.009 ≈ 13.1 h.

─────────────────────────────────
Lesson 4: Timing, Microlensing, Direct Imaging and Astrometry
─────────────────────────────────

📌 Key idea of this section:

        Each method samples a different corner of (mass, separation) space; together they make a census

Pulsar and eclipse timing

A pulsar is an extremely stable clock. If it is orbited by a planet, the pulsar moves around the barycentre and the pulse arrival times vary with a semi-amplitude equal to the light-travel time across the projected stellar orbit, τ = a_{*} sin i / c. For a 4 M⊕ planet at 0.36 au around a 1.4 M☉ neutron star, τ ≈ 1.5 ms × sin i; millisecond pulsars are timed to microseconds, so planets far smaller than the Earth are detectable. This was how the first exoplanets were found (Case Studies). Pulsar planets nevertheless appear to be rare: only a handful of systems are known, and they presumably formed from debris after the supernova, or from the disruption of a companion, rather than surviving the explosion.

Transit timing variations

In an isolated two-body system transits are strictly periodic. Gravitational interactions between planets make transit times deviate from a linear ephemeris. The effect was predicted independently by Agol et al. (2005) and Holman and Murray (2005) and is strongest near mean-motion resonances, where the period ratio P_{out}/P_{in} is close to (j)/(j − k) for integers j and k (k = 1 gives first-order resonances such as 2:1 and 3:2; k = 2 gives second-order ones such as 5:3 and 9:7). Close to, but not in, a first-order resonance, each planet's TTV is approximately sinusoidal with the "super-period"

        P_{super} = 1 / | j / P_{out} − (j − k) / P_{in} |

and the two planets' TTVs are anticorrelated, as momentum and energy are exchanged between them. The amplitude is proportional to the perturbing planet's mass divided by the stellar mass, and to the period, and inversely proportional to the distance from exact commensurability (Lithwick, Xie and Wu, 2012). TTV amplitudes of minutes to hours are common in Kepler data, and several systems show TTVs of more than a day.

TTVs have two uses. First, anticorrelated TTVs prove that two transit signals arise in the same system, confirming planets without radial velocities; Kepler-9 (Holman et al. 2010) was the first such case, and Fabrycky et al. (2012) confirmed Kepler-29, -30, -31 and -32 in this way. Second, they measure masses — often of planets too small or around stars too faint for Doppler work. There is a well-known degeneracy between mass and free eccentricity in near-resonant TTVs, and TTV masses have tended to be lower than radial-velocity masses for similar planets, partly a selection effect (low-density planets have larger radii and so are more readily found by transits) and partly a methodological question still under discussion.

Gravitational microlensing

When a foreground star (the lens) passes almost exactly in front of a background star (the source), general relativity bends the source's light into two images separated by about twice the Einstein angle and amplifies its total brightness. The angular Einstein radius is

        θ_{E} = √[ (4 G M_{L} / c²) · (D_{S} − D_{L}) / (D_{L} D_{S}) ]  =  √(κ M_{L} π_{rel}),   κ = 8.14 mas M☉⁻¹

where π_{rel} = 1 au (1/D_{L} − 1/D_{S}) is the relative parallax. For a 0.3 M☉ lens halfway to a source in the Galactic bulge at 8 kpc, θ_{E} ≈ 0.55 mas, corresponding to a physical Einstein radius of about 2.2 au in the lens plane. The event lasts for an Einstein crossing time t_{E} = θ_{E}/μ_{rel}, typically 20–40 days. A planet near the Einstein ring perturbs one of the images, producing a short anomaly — hours for an Earth-mass planet, days for a Jupiter — on the smooth Paczyński light curve, as proposed by Mao and Paczyński (1991) and by Gould and Loeb (1992). The first planetary detection was OGLE-2003-BLG-235/MOA-2003-BLG-53 (Bond et al. 2004).

Microlensing is sensitive to planets near and beyond the water snow line of their stars, to low-mass hosts that are too faint for other methods, and to free-floating planets with no host at all. Its weaknesses are that events do not repeat, that the lens is usually too faint to characterise, and that the planet–star mass ratio q and projected separation in units of the Einstein radius are measured directly while physical masses need additional information (the microlensing parallax, finite-source effects, or later imaging of the lens). Surveys such as OGLE, MOA and KMTNet monitor the bulge continually and find that Neptune- to Saturn-mass-ratio planets are common beyond the snow line. The Nancy Grace Roman Space Telescope is expected to find of order a thousand cold planets in its bulge survey.

Direct imaging

Imaging a planet requires separating it from its star in angle and suppressing the starlight in contrast. A planet at 10 au seen from 10 pc lies 1″ from the star; the diffraction limit λ/D is 0.05″ at 1.6 μm on an 8-m telescope. Contrast is the harder problem. In reflected light the ratio is A_{g}(R_{p}/a)² Φ(α), where Φ is the phase function — about 10⁻⁹ for a Jupiter at 5 au and of order 10⁻¹⁰ for an Earth at 1 au. Young giant planets, still glowing with the heat of formation, are much easier targets in the near-infrared, at contrasts of 10⁻⁴ to 10⁻⁶. Imaging programmes therefore target young stars in nearby associations.

Instruments such as GPI, SPHERE and SCExAO combine extreme adaptive optics, coronagraphs and post-processing (angular and spectral differential imaging) that separates quasi-static speckles from planets. Landmark images include the planetary-mass companion 2M1207 b around a brown dwarf (Chauvin et al. 2004), the four giant planets of HR 8799 (three announced by Marois et al. 2008, the fourth in 2010), β Pictoris b (Lagrange et al. 2009, 2010) and 51 Eridani b (Macintosh et al. 2015). Imaged planets give spectra directly, with no need for transits, but their masses come from evolutionary cooling models unless an independent dynamical mass is available, and those models depend on uncertain initial entropy ("hot start" versus "cold start").

Astrometry

The star's reflex motion on the sky has angular semi-major axis α = (m_{p}/M_{*})(a/d), with α in arcseconds when a is in au and d in pc. Astrometry yields the full three-dimensional orbit including inclination, and thus the true mass, and its sensitivity grows with orbital separation — the opposite of radial velocities and transits. The Gaia mission (observing from 2014 to January 2025) measures positions with precision of tens of microarcseconds for bright stars. Its fourth data release, planned for around the end of 2026, is expected to contain epoch astrometry and thousands of giant-planet candidates; Gaia proper-motion anomalies between Hipparcos and Gaia epochs are already used to obtain true masses of long-period radial-velocity planets.

✏️ Your Turn

(a) Two transiting planets have periods 10.0 and 15.3 days, just wide of the 3:2 resonance. What is the TTV super-period? (b) A 0.3 M☉ lens lies at 4 kpc and the source at 8 kpc; the relative proper motion is 7 mas yr⁻¹. Find θ_{E}, the Einstein radius in au at the lens and t_{E}. (c) Estimate the reflected-light contrast of the Earth at full phase (A_{g} = 0.37) and of Jupiter (A_{g} = 0.54, a = 5.2 au).

Answers: (a) With j = 3, k = 1: 3/15.3 − 2/10.0 = 0.19608 − 0.20000 = −0.00392 d⁻¹, so P_{super} = 255 days — comfortably within Kepler's four-year baseline. A pair even closer to commensurability, such as Kepler-29 b and c (period ratio within about 0.01 per cent of 9/7), has a super-period that is long and extremely sensitive to the exact periods; its timing variations are then better described by full resonant dynamics than by the near-resonant formula. (b) π_{rel} = 1/4 − 1/8 = 0.125 mas, so θ_{E} = √(8.14 × 0.3 × 0.125) = 0.55 mas. At 4 kpc this subtends 0.55 × 10⁻³ ″ × 4000 pc = 2.2 au. t_{E} = 0.55/7 yr = 0.079 yr ≈ 29 days. (c) Earth: 0.37 × (6.371 × 10⁶ / 1.496 × 10¹¹)² = 0.37 × 1.81 × 10⁻⁹ = 6.7 × 10⁻¹⁰. Jupiter: 0.54 × (7.149 × 10⁷ / 7.78 × 10¹¹)² = 0.54 × 8.4 × 10⁻⁹ = 4.5 × 10⁻⁹. At quadrature, where the separation is largest, the Lambert phase function reduces both by a further factor of about π.

─────────────────────────────────
Lesson 5: Kepler, TESS and Planet Occurrence Rates
─────────────────────────────────

📌 Key idea of this section:

        occurrence = Σ (1 / [p_{tr,i} · c_{i}]) / N_{*}        with p_{tr} ≈ R_{*}/a and c the completeness

The Kepler mission

NASA's Kepler spacecraft, proposed for many years by William Borucki and launched on 7 March 2009 into an Earth-trailing heliocentric orbit, carried a 0.95-m Schmidt telescope feeding 42 CCDs covering about 115 square degrees in Cygnus and Lyra. It monitored roughly 150,000 main-sequence stars almost continuously, mostly at 30-minute cadence, for four years, with photometric precision of about 30 ppm over 6.5 hours for 12th-magnitude Sun-like stars — rather worse than the planned 20 ppm, largely because stars proved more variable than the Sun. Its goal was statistical: to determine the frequency of Earth-size planets in and near the habitable zones of Sun-like stars.

The failure of a second reaction wheel in May 2013 ended the primary mission. The repurposed K2 mission (2014–2018) balanced the spacecraft against solar radiation pressure and observed a sequence of fields along the ecliptic for about 80 days each. Kepler was retired on 30 October 2018 when its fuel ran out. Kepler and K2 together produced more than 3,000 confirmed planets — over half of all known — and several thousand further candidates, almost all of them too faint for detailed follow-up but statistically invaluable.

The Kepler pipeline

Transit searches use a matched-filter algorithm: the light curve is detrended, and a box or limb-darkened model is folded over a grid of periods, epochs and durations, giving a multiple-event statistic. Kepler's threshold was 7.1σ, chosen so that fewer than one false alarm was expected over the whole sample from Gaussian noise. Threshold crossing events were vetted by automated and human tests to give Kepler Objects of Interest (KOIs), and the final DR25 catalogue was accompanied by injection–recovery tests — synthetic transits inserted into the raw pixels and passed through the pipeline — to measure completeness, and by inverted and scrambled light curves to measure the rate of false alarms. The signal-to-noise ratio of a series of N transits of depth δ and duration T is approximately

        S/N ≈ (δ / σ_{CDPP}) √(N T / 6.5 h)

where σ_{CDPP} is the combined differential photometric precision on a 6.5-hour timescale. An Earth analogue around a quiet Sun-like star is close to the threshold after four years, so η⊕ has had to be estimated from planets slightly larger or slightly hotter than Earth.

TESS

The Transiting Exoplanet Survey Satellite, launched on 18 April 2018, is designed to find planets around the bright, nearby stars that are best for follow-up. Four 10.5-cm cameras cover a 24° × 96° strip of sky; each sector is observed for about 27 days from a highly eccentric 13.7-day orbit in 2:1 resonance with the Moon. The primary mission tiled most of both ecliptic hemispheres in two years, with longer coverage near the ecliptic poles; extended missions have re-observed the sky at shorter full-frame-image cadence (30 minutes, then 10 minutes, then 200 seconds). TESS's short baselines make it most sensitive to planets with periods of less than about 10–15 days, and its large pixels (21″) make blended false positives common, so ground-based photometric follow-up is an integral part of the mission. TESS has produced several thousand TESS Objects of Interest and hundreds of confirmed planets, including many of the targets now observed with JWST.

From detections to occurrence rates

The fraction of stars hosting a planet of a given size and period is estimated by correcting each detection for the transit probability and the pipeline completeness. The simplest "inverse detection efficiency" estimator weights each detected planet by 1/(p_{tr} c); more rigorous treatments use a likelihood for a Poisson process with a parametric or non-parametric occurrence-rate density in log P and log R_{p}. Results are conventionally expressed as the mean number of planets per star in a given box, or the occurrence density d²N/(d log P d log R_{p}).

Several robust conclusions emerge. Small planets are far more common than giant ones: the occurrence of planets with radii 1–4 R⊕ and periods less than 100 days is of order one per Sun-like star, while hot Jupiters (P < 10 days, R_{p} > 6 R⊕) occur around only about 0.5–1 per cent of Sun-like stars (about 0.4 per cent in Kepler data, Howard et al. 2012; about 1.2 per cent in radial-velocity surveys of nearby stars, Wright et al. 2012 — a difference that may partly reflect the different metallicities and binarity of the samples). For small planets the occurrence rises steeply from 1 to about 10 days and is roughly flat in log P beyond. M dwarfs host more small planets than Sun-like stars and fewer giant planets.

Eta-Earth

η⊕, the mean number of roughly Earth-size planets in the habitable zone per Sun-like star, is the number Kepler was built to measure, and it remains uncertain because few, if any, true Earth analogues were detected with high confidence. Petigura, Howard and Marcy (2013) found that about 22 ± 8 per cent of Sun-like stars host a planet of 1–2 R⊕ receiving between one-quarter and four times the Earth's insolation, with the caveat that this involved extrapolation into the low-completeness region. Later analyses span roughly an order of magnitude, from below 0.1 to above 1, depending on the definitions of "Earth-size" and of the habitable zone, the treatment of reliability (the probability that a low signal-to-noise candidate is a false alarm), and stellar properties, which Gaia distances have revised substantially. Bryson et al. (2021), using the final Kepler catalogue and Gaia-based stellar radii, found η⊕ between about 0.37 and 0.60 planets per star for 0.5–1.5 R⊕ planets in the conservative habitable zone of GK dwarfs, with wide uncertainties. A useful working conclusion is that η⊕ is of order a few tenths, meaning that the nearest Earth-size habitable-zone planet around a Sun-like star is probably within about 20 light-years.

✏️ Your Turn

(a) A survey of 10,000 stars detects 10 planets of a certain class, each with a/R_{*} = 20, in a regime where the pipeline completeness is 50 per cent. What is the occurrence rate? (b) A Kepler target has σ_{CDPP} = 30 ppm. An Earth analogue (δ = 84 ppm, T = 13 h) transits three times. What is its approximate S/N, and would it pass the 7.1σ threshold? (c) What is the longest period for which TESS is guaranteed to observe at least two transits within a single 27.4-day sector?

Answers: (a) Each detection represents 1/(p_{tr} c) = 20/0.5 = 40 planets, so the population is 400 planets among 10,000 stars: an occurrence rate of 4 per cent. (b) S/N ≈ (84/30) × √(3 × 13/6.5) = 2.8 × √6 = 6.9, just below threshold; four or five transits would be needed, which is why true Earth analogues were at the edge of Kepler's reach. (c) Two transits are guaranteed only if P ≤ 27.4/2 = 13.7 days (ignoring the data gap between the two spacecraft orbits); a planet with a period between 13.7 and 27.4 days may show one or two transits depending on phase, and longer-period planets appear as single transits or are recovered over multiple sectors.

─────────────────────────────────
Lesson 6: Planet Populations — Hot Jupiters, Sub-Neptunes, Radius Valley
─────────────────────────────────

📌 Key idea of this section:

        The most common known planets (1–4 R⊕, P < 100 d) have no Solar System analogue

The planetary landscape

A plot of planetary mass or radius against orbital period is the basic map of exoplanet demographics, though it must be read through the detection biases of Lesson 1. Several features stand out: a population of hot Jupiters at periods of 1–10 days; a relative shortage of giant planets at periods of 10–100 days (the "period valley"); a rising population of giant planets beyond about 1 au, peaking around the snow line; a scarcity of Neptune-mass planets on the shortest orbits (the "hot Neptune desert"); and an enormous population of super-Earths and sub-Neptunes on orbits of days to months. The "brown dwarf desert" — a shortage of companions between about 13 and 80 M_{J} within a few au of Sun-like stars — separates the planetary and stellar companion populations.

Hot Jupiters

Hot Jupiters were the first planets found around Sun-like stars and remain the best-characterised, because they produce the largest signals of every kind. They cannot have formed in place easily under the standard core-accretion picture, since the disc so close to the star holds too little solid material and is too hot. Three classes of explanation are debated: migration within the protoplanetary disc (type II migration, proposed for 51 Peg b by Lin, Bodenheimer and Richardson in 1996); high-eccentricity migration, in which planet–planet scattering, the Kozai–Lidov effect from a distant companion or secular chaos drives the planet onto a highly eccentric orbit whose periastron is then circularised by tides; and in-situ formation. The distribution of stellar obliquities measured by the Rossiter–McLaughlin effect favours a role for high-eccentricity migration: hot Jupiters around stars cooler than about 6,250 K (with deep convective envelopes, which may realign the star by tides) are mostly aligned, while those around hotter stars show a broad range of obliquities, including polar and retrograde orbits (Winn et al. 2010). The lack of close companions to most hot Jupiters, in contrast to warm Jupiters, points the same way.

Many hot Jupiters are inflated: their radii exceed what cooling models predict for their mass and age, reaching 1.5–2 R_{J}. The degree of inflation correlates with incident flux, which implicates the stellar irradiation; proposed mechanisms include Ohmic dissipation of currents induced in the ionised atmosphere, downward transport of heat by atmospheric circulation, and tidal heating, but no consensus has been reached.

Giant planets and metallicity

The probability that a Sun-like star hosts a giant planet rises steeply with the star's metallicity. Fischer and Valenti (2005) found the relation P(planet) ≈ 0.03 × 10^{2.0[Fe/H]} for planets with K > 30 m s⁻¹ and P < 4 years, so a star with twice the solar iron abundance is about four times more likely to host a giant planet than one with solar composition. This is regarded as one of the strongest observational arguments for core accretion, in which a solid core of about 10 M⊕ must assemble before the disc disperses in order to capture a massive gas envelope. The correlation is much weaker for small planets.

Super-Earths and sub-Neptunes

Planets between 1 and 4 R⊕ dominate the Kepler sample. Those with masses measured by radial velocities or TTVs fall into two broad groups: dense, rocky "super-Earths", typically below about 1.5–1.7 R⊕, with compositions consistent with iron–silicate mixtures; and lower-density "sub-Neptunes", typically 2–4 R⊕, which require a volatile envelope — either a hydrogen–helium atmosphere of a few per cent of the planet's mass over a rocky core, or a substantial mass fraction of water and other ices, or both. Whether these are the same kind of planet with and without envelopes, or different kinds of planet formed in different places, is one of the central questions of the field.

The radius valley

With precise stellar radii from the California-Kepler Survey, Fulton et al. (2017) showed that the radius distribution of close-in small planets is bimodal, with peaks near 1.3 and 2.4 R⊕ and a pronounced deficit — the radius valley or Fulton gap — between about 1.5 and 2.0 R⊕. The valley had been predicted: models of atmospheric loss by stellar X-ray and extreme-ultraviolet radiation (photoevaporation) showed that planets either retain an envelope of a few per cent by mass, which inflates their radius substantially, or lose it completely (Owen and Wu 2013, 2017; Lopez and Fortney 2013). An alternative, core-powered mass loss, drives escape by the planet's own residual heat of formation together with stellar bolometric heating (Ginzburg, Schlichting and Sari 2018; Gupta and Schlichting 2019). Both mechanisms reproduce the location of the valley and its decrease in radius with increasing orbital period; they make different predictions for its dependence on stellar mass and age and for the timescale of stripping, which are being tested with TESS, K2 and cluster samples. A third view holds that some of the larger planets are water-rich rather than gas-rich, and that the valley partly reflects formation inside versus outside the snow line.

        Simple energy-limited escape:   Ṁ ≈ ε π R_{p}³ F_{XUV} / (G M_{p})

Here ε ≈ 0.1 is an efficiency and F_{XUV} the high-energy flux, which for Sun-like stars is roughly constant for the first ~100 Myr and then declines steeply as the star spins down. A planet's envelope survives if its binding energy exceeds the integrated XUV energy it absorbs, which makes low-mass, highly irradiated planets the most vulnerable — and so carves the hot Neptune desert as well.

Other populations

Ultra-short-period planets (P < 1 day), almost all smaller than 2 R⊕, occur around roughly 0.5 per cent of Sun-like stars and include lava worlds such as Kepler-10 b, CoRoT-7 b and 55 Cancri e. Eccentric warm and cold Jupiters, discovered by radial velocities, have a broad eccentricity distribution with a median around 0.2–0.3, in contrast to the nearly circular orbits of the Solar System's giants, which suggests that dynamical scattering is common. Planets in binary systems include both S-type orbits around one star and P-type circumbinary orbits around both (Kepler-16 b, Case Studies). Planets also orbit giant stars, white dwarfs (WD 1856+534 b transits one every 1.4 days) and pulsars.

✏️ Your Turn

(a) Compute the zero-albedo, full-redistribution equilibrium temperature T_{eq} = T_{*} √(R_{*}/2a) of a hot Jupiter at 0.05 au around a star with T_{*} = 6,000 K and R_{*} = 1.1 R☉. (b) According to Fischer and Valenti's relation, how much more likely is a star with [Fe/H] = +0.3 to host a giant planet than one with [Fe/H] = 0? (c) A planet of 5 M⊕ has a radius of 2.5 R⊕. What is its bulk density, and on which side of the radius valley does it lie?

Answers: (a) √(R_{*}/2a) = √(1.1 × 6.957 × 10⁸ / (2 × 0.05 × 1.496 × 10¹¹)) = √0.0512 = 0.226, so T_{eq} ≈ 0.226 × 6000 ≈ 1,360 K. (b) The ratio is 10^{2.0 × 0.3} = 10^{0.6} ≈ 4.0. (c) ρ = ρ⊕ (M/M⊕)/(R/R⊕)³ = 5.51 × 5 / 15.6 = 1.76 g cm⁻³, about a third of the Earth's density and well below that of any rocky composition at this mass (which would give about 7 g cm⁻³ because of compression). It lies above the valley and is a sub-Neptune requiring a substantial volatile envelope.

─────────────────────────────────
Lesson 7: Multi-planet Systems, Stability and Resonances
─────────────────────────────────

📌 Key idea of this section:

        Compact systems survive only if neighbours are spaced by ≳ 10 mutual Hill radii, and many sit near resonance

Architecture of Kepler multis

Roughly a third or more of Kepler candidates belong to systems with more than one transiting planet, and these systems show striking regularities. Their orbits are nearly coplanar, with typical mutual inclinations of only one to a few degrees; there is an apparent excess of single-transit systems over what flat multi-planet systems would produce (the "Kepler dichotomy"), which suggests that a second population of dynamically hotter or intrinsically single systems also exists. Neighbouring planets tend to have similar sizes and regular spacing in period ratio — the "peas in a pod" pattern described by Weiss et al. (2018). The period-ratio distribution has a broad peak between 1.5 and 2.5, few pairs with ratios below about 1.3, and notable excesses of pairs just wide of the 3:2 and 2:1 first-order resonances, with deficits just inside them (Lissauer et al. 2011; Fabrycky et al. 2014).

Kepler-11 (Lissauer et al. 2011) was the prototype of the compact multi-planet system: six transiting planets around a Sun-like star, five of them with periods between about 10 and 47 days — all inside 0.25 au, closer to their star than Mercury is to the Sun — and a sixth at 118 days. TTVs gave masses of only a few Earth masses for the inner five and showed that most have very low densities; Kepler-11 e, at about 8 M⊕ and 4.2 R⊕ in later analyses, has a density near 0.6 g cm⁻³, implying a hydrogen–helium envelope of order 10 per cent of its mass. Such tightly packed systems of low-mass, gas-rich planets were not anticipated by formation models built to explain the Solar System.

Hill stability

For two planets on circular orbits, Gladman (1993) showed that close encounters are impossible for all time if their separation exceeds 2√3 ≈ 3.46 mutual Hill radii, where

        R_{H,m} = [(m_{1} + m_{2}) / (3 M_{*})]^{1/3} · (a_{1} + a_{2}) / 2

For three or more planets there is no such strict criterion; numerical integrations show that the time to instability grows roughly exponentially with spacing, and that systems spaced by fewer than about 8–10 mutual Hill radii typically become unstable within billions of orbits. The observed Kepler multis are typically spaced by 10–30 mutual Hill radii, near the edge of stability, suggesting that many systems have been sculpted by instabilities that eliminated more tightly packed configurations.

Mean-motion resonances

Two planets are in a mean-motion resonance when their period ratio is close to a ratio of small integers and a resonant angle, for example φ = jλ_{out} − (j − k)λ_{in} − kϖ, librates rather than circulating (λ are mean longitudes and ϖ a longitude of periastron). Resonances are naturally established by convergent migration in a gas disc, in which planets drift together until captured. A resonant chain links several adjacent pairs; the angles combining three consecutive planets — Laplace-like three-body angles — can librate even when two-body angles are not well defined. Known resonant chains include those of Kepler-223, TOI-178, TOI-1136, HD 110067 and TRAPPIST-1, whose seven planets have neighbouring period ratios close to 8:5, 5:3, 3:2, 3:2, 4:3 and 3:2 (Luger et al. 2017; Agol et al. 2021).

The near-resonant puzzle

If convergent migration produced resonant chains routinely, why are most Kepler pairs not in resonance, and why do near-resonant pairs pile up a per cent or two wide of exact commensurability rather than at it? Proposed explanations include tidal resonant repulsion, interactions with planetesimals, disc turbulence, and the breaking of resonant chains by instabilities after the gas disc dispersed (Izidoro et al. 2017). In the last picture, the young systems that remain in resonance today, such as TRAPPIST-1, are the minority whose chains survived, while most compact systems underwent late instabilities, collisions and mergers that also explain their moderate mutual inclinations. Second-order resonances such as 9:7, which require some eccentricity, are rarer still; the Kepler-29 pair (Case Studies) is a well-studied example.

Circumbinary planets and secular dynamics

Planets in binaries are subject to additional constraints. Circumbinary orbits are unstable inside about 2–4 times the binary semi-major axis depending on the binary's eccentricity and mass ratio, and the Kepler circumbinary planets cluster suspiciously close to this limit, which is thought to reflect migration in a circumbinary disc stalled at its inner edge. On longer timescales, secular (orbit-averaged) interactions exchange eccentricity and inclination between planets without changing semi-major axes; the Kozai–Lidov mechanism, in which a distant inclined companion periodically drives the eccentricity of an inner planet to large values, is a key ingredient of high-eccentricity migration (Lesson 6).

✏️ Your Turn

(a) Two 5 M⊕ planets orbit a Sun-mass star at 0.100 and 0.130 au. How many mutual Hill radii apart are they? (b) TRAPPIST-1 e and f have masses of about 0.69 and 1.04 M⊕, semi-major axes of 0.0293 and 0.0385 au, and their star has 0.090 M☉. Compute their spacing in mutual Hill radii. (c) Kepler-11 g has a period of 118.4 days around a 0.96 M☉ star. What is its semi-major axis? And Kepler-11 f, at 46.7 days?

Answers: (a) R_{H,m} = [(10 M⊕)/(3 M☉)]^{1/3} × 0.115 au = (1.0 × 10⁻⁵)^{1/3} × 0.115 = 0.0215 × 0.115 = 0.00248 au, so Δ = 0.030/0.00248 ≈ 12 mutual Hill radii — comparable to typical Kepler spacings. (b) R_{H,m} = [(1.73 × 5.972 × 10²⁴)/(3 × 0.090 × 1.989 × 10³⁰)]^{1/3} × 0.0339 au = (1.92 × 10⁻⁵)^{1/3} × 0.0339 = 0.0268 × 0.0339 = 9.1 × 10⁻⁴ au, so Δ ≈ 0.0092/0.00091 ≈ 10: the TRAPPIST-1 planets are tightly packed, and their long-term stability is aided by the resonant chain. (c) a = (M_{*}P²)^{1/3} with P in years and a in au: (0.96 × 0.3241²)^{1/3} = 0.465 au for Kepler-11 g, and (0.96 × 0.1278²)^{1/3} = 0.250 au for Kepler-11 f.

─────────────────────────────────
Lesson 8: Mass–Radius Relations and Interior Composition
─────────────────────────────────

📌 Key idea of this section:

        Rocky: R/R⊕ ≈ (M/M⊕)^{0.27}     Giants: R ≈ 1 R_{J} from ~0.3 to ~80 M_{J}     In between: degenerate

Why mass and radius together

A planet's mass alone says little about its nature; a radius alone says little more. Together they give the bulk density and, through interior models, a constrained range of compositions. Interior models solve the equations of hydrostatic equilibrium and mass continuity, dP/dr = −Gm(r)ρ/r² and dm/dr = 4πr²ρ, with equations of state for iron, silicates, water in its high-pressure phases, and hydrogen–helium, and with thermal profiles appropriate for each layer. Because compression is significant, density is not constant: an Earth-composition planet of 5 M⊕ has a mean density about 40 per cent higher than the Earth's.

Rocky planets

For planets with the Earth's iron-to-silicate ratio (a core of about 32 per cent of the mass), models give R/R⊕ ≈ (M/M⊕)^{0.27} over 1–10 M⊕, so that doubling the mass raises the radius by only about 20 per cent. Pure-iron planets are about 20 per cent smaller than this at a given mass, and pure-silicate ones roughly 10 per cent larger. The well-measured rocky exoplanets cluster close to the Earth-like line, though with real scatter: some appear iron-rich ("super-Mercuries" such as K2-229 b), which may record giant impacts that stripped their mantles, and the planets of TRAPPIST-1 are slightly less dense than Earth-like composition at their masses, consistent with somewhat less iron or a modest water fraction (Agol et al. 2021). Host-star Fe, Mg and Si abundances provide a prior on the expected iron fraction.

The transition to volatiles

Rogers (2015) showed statistically that most planets larger than about 1.6 R⊕ are not rocky. Above this size a planet's radius is very sensitive to a small amount of hydrogen–helium: an envelope of only 1 per cent of the mass can increase a 5 M⊕ core's radius by roughly a third or more, because of the low density and high scale height of hot hydrogen. By contrast, water is about one-third as dense as rock at relevant pressures, and a 50 per cent water world is only about 25 per cent larger than a rocky one of the same mass. This produces the fundamental degeneracy of sub-Neptune interiors: a planet of given mass and radius can be fitted equally well by a rocky core with a thin hydrogen envelope, by a water-rich interior with a thinner envelope, or by intermediate mixtures. Breaking the degeneracy requires atmospheric composition (Lesson 9), the stellar irradiation history, and population-level arguments such as the radius valley. Hydrogen dissolution in magma oceans and core–envelope chemistry further blur the layered picture.

Empirical relations

Probabilistic mass–radius relations are used to predict masses for planets with only radii, for instance to plan radial-velocity campaigns or estimate atmospheric signals. Chen and Kipping (2017) fitted a broken power law with intrinsic scatter: approximately R ∝ M^{0.28} for "Terran" worlds below about 2 M⊕, R ∝ M^{0.59} for "Neptunian" worlds up to about 0.4 M_{J}, a nearly flat relation, R ∝ M^{−0.04}, for "Jovian" worlds and brown dwarfs, and a rising relation again for stars. Such relations are useful statistically but should not be used to infer the composition of an individual planet; the intrinsic scatter in the Neptunian regime is large, about a factor of 1.5 in mass at fixed radius.

Giant planets

Above about 0.3 M_{J} the radius barely changes with mass up to the hydrogen-burning limit: adding mass increases the electron-degeneracy pressure support and compresses the interior, so cold giant planets and brown dwarfs all have radii close to 1 R_{J}. Radii above this indicate youth, strong irradiation and inflation (Lesson 6); radii below it, at a given mass and age, indicate a large mass of heavy elements. Thorngren et al. (2016) found that the heavy-element mass of non-inflated warm giants grows roughly as M_{Z} ∝ M^{0.6}, so that enrichment relative to the star decreases with planet mass, as core accretion predicts. Saturn-mass planets are generally enriched by an order of magnitude relative to their stars; Jupiter itself has 10–40 M⊕ of heavy elements, partly distributed in a "dilute core" as revealed by Juno.

✏️ Your Turn

(a) Using R/R⊕ ≈ (M/M⊕)^{0.27}, what radius would a 5 M⊕ planet of Earth-like composition have, and what is its mean density? (b) Kepler-11 e has a mass of about 8.0 M⊕ and a radius of about 4.2 R⊕. What is its density? (c) K2-18 b has a mass of about 8.6 M⊕ and a radius of about 2.6 R⊕. Compute its density and explain why the mass and radius alone cannot distinguish a "water world" from a gas-rich mini-Neptune.

Answers: (a) R = 5^{0.27} = 1.54 R⊕, and ρ = 5.51 × 5/1.54³ = 5.51 × 5/3.66 = 7.5 g cm⁻³, about 37 per cent higher than the Earth's mean density because of self-compression. (b) ρ = 5.51 × 8.0 / 4.2³ = 5.51 × 8.0 / 74.1 = 0.59 g cm⁻³, lower than that of water and comparable to Saturn's (0.69 g cm⁻³): the planet must have a hydrogen–helium envelope of order 10 per cent of its mass or more. (c) ρ = 5.51 × 8.6 / 2.6³ = 47.4/17.6 = 2.7 g cm⁻³. A rocky planet of 8.6 M⊕ would be about 1.8 R⊕ and 8–9 g cm⁻³, so K2-18 b must contain a large fraction of material less dense than rock. A rocky core with a hydrogen envelope of about 1 per cent of the mass, or a core with roughly half its mass in water beneath a thinner hydrogen layer, can both reproduce the observed values within their uncertainties; the interior is degenerate unless atmospheric chemistry provides extra constraints.

─────────────────────────────────
Lesson 9: Exoplanet Atmospheres — Transmission, Emission and JWST
─────────────────────────────────

📌 Key idea of this section:

        H = k_{B} T / (μ m_{H} g)          Δδ ≈ 2 N_{H} H R_{p} / R_{*}²          δ_{ecl} ≈ (R_{p}/R_{*})² B_{λ}(T_{p}) / B_{λ}(T_{*})

Equilibrium temperature

The temperature scale of a planet is set by the stellar flux it absorbs. For Bond albedo A_{B} and a redistribution factor f (f = 1/4 for uniform redistribution of heat over the whole sphere, f = 2/3 for an instantly re-radiating dayside with no redistribution, following Seager's convention),

        T_{eq} = T_{*} √(R_{*} / a) [f (1 − A_{B})]^{1/4}

which for f = 1/4 reduces to T_{*}√(R_{*}/2a)(1 − A_{B})^{1/4}. The Earth with A_{B} = 0.30 gives 255 K; the actual mean surface temperature of about 288 K reflects the greenhouse effect. Hot Jupiters reach 1,000–2,500 K, the hottest ultra-hot Jupiters exceeding 4,000 K on the dayside, where molecules dissociate and H⁻ dominates the continuum opacity.

Transmission spectroscopy

During transit a small fraction of starlight filters through the planet's terminator. Where the atmosphere is more opaque — in the cores of absorption lines and bands — the planet appears larger. The characteristic size of features is set by the pressure scale height H; a strong feature spans a few scale heights, so the change in transit depth is roughly

        Δδ ≈ 2 N_{H} H R_{p} / R_{*}²          (N_{H} ≈ 1–5 for strong bands, depending on clouds)

Transmission therefore favours hot, low-gravity, hydrogen-rich planets (large H) around small stars (small R_{*}). A Saturn-mass hot planet such as WASP-39 b has H of about 900 km and features of several hundred ppm; the Earth seen in transit across the Sun, with H ≈ 8.5 km and μ = 29, would show features of only about 1 ppm or less. The mean molecular weight μ enters directly, so the amplitude of features is itself diagnostic: a flat spectrum may indicate either a high-μ atmosphere (water, CO₂, N₂) or high-altitude clouds and hazes. The prototype of the cloud problem is GJ 1214 b, a sub-Neptune whose transmission spectrum was found to be featureless with HST (Kreidberg et al. 2014), implying aerosols at very low pressures.

Refraction limits how deep the transmission probe reaches in dense atmospheres; stellar heterogeneity — unocculted starspots and faculae, which change the effective stellar spectrum behind the planet — produces spurious features, a serious problem for M dwarfs (the "transit light source effect"); and the interpretation depends on atmospheric retrievals, Bayesian inversions with forward models of chemistry, temperature and clouds whose assumptions must be tested.

Emission, phase curves and high-resolution spectroscopy

At secondary eclipse the planet's emission disappears, and the depth gives the dayside spectrum. In the Rayleigh–Jeans limit δ_{ecl} ≈ (R_{p}/R_{*})² T_{p}/T_{*}, but at near-infrared wavelengths the Planck function must be used. Emission spectra constrain the vertical temperature profile: absorption features imply temperature decreasing with height, and emission features a thermal inversion, which is found in ultra-hot Jupiters where optical absorbers such as TiO, VO, metals and H⁻ heat the upper atmosphere. Thermal phase curves measure day–night contrasts and the efficiency of heat transport; for a rocky planet with no atmosphere the dayside should approach the f = 2/3 limit and the nightside should be cold, a signature exploited by JWST to test whether planets around M dwarfs retain atmospheres.

High-resolution spectroscopy (R ≈ 25,000–100,000) on large ground-based telescopes resolves individual molecular lines and separates the planet's spectrum from the star's and from telluric lines by its changing Doppler shift along the orbit. Snellen et al. (2010) detected carbon monoxide in HD 209458 b in this way and measured a blueshift of about 2 km s⁻¹ interpreted as day-to-night winds.

Escaping atmospheres

Hydrogen escaping from hot planets can be seen in transit in Lyman-α (Vidal-Madjar et al. 2003, for HD 209458 b) and in the metastable helium triplet at 1083 nm, observable from the ground (first detected in WASP-107 b in 2018). Absorption depths of tens of per cent in Lyman-α, far larger than the planet's disc, show that the escaping gas forms an extended exosphere or tail.

The JWST era

JWST, launched on 25 December 2021, has transformed atmospheric characterisation through continuous coverage from 0.6 to beyond 12 μm with four instruments (NIRISS, NIRSpec, NIRCam and MIRI) and much higher precision than earlier facilities. Its early results include CO₂ and photochemical SO₂ in WASP-39 b, carbon-bearing molecules in temperate sub-Neptunes such as K2-18 b, and thermal emission from rocky M-dwarf planets including TRAPPIST-1 b and c (Case Studies). A pattern emerging from rocky-planet observations is that the hottest planets around M dwarfs mostly look like bare rock or have at most thin atmospheres, consistent with the idea of a "cosmic shoreline" separating planets that retain atmospheres from those that lose them, as a function of irradiation and escape velocity. Whether temperate rocky planets around M dwarfs have atmospheres is among the most important open questions, and is the subject of large dedicated JWST programmes.

✏️ Your Turn

(a) WASP-39 b has a mass of about 0.28 M_{J}, a radius of about 1.27 R_{J}, an equilibrium temperature of about 1,100 K and a host star of 0.94 R☉. Compute g, H (μ = 2.3) and the change in transit depth corresponding to one scale height. (b) Compute the secondary eclipse depth at 4.5 μm of a hot Jupiter with (R_{p}/R_{*})² = 0.01, T_{p} = 1,500 K and T_{*} = 6,000 K, using the Planck function, and compare with the Rayleigh–Jeans estimate. (c) TRAPPIST-1 b orbits at 0.01154 au from a 2,566 K star of 0.119 R☉. What dayside temperature would a bare, dark rock with no heat redistribution have (f = 2/3, A_{B} = 0)? JWST measured about 500 K at 15 μm. What does this suggest?

Answers: (a) g = G M_{p}/R_{p}² = 6.674 × 10⁻¹¹ × 5.31 × 10²⁶ / (9.08 × 10⁷)² = 4.3 m s⁻². H = k_{B}T/(μ m_{H} g) = 1.381 × 10⁻²³ × 1100 / (2.3 × 1.674 × 10⁻²⁷ × 4.3) = 9.2 × 10⁵ m ≈ 920 km. One scale height changes the depth by 2HR_{p}/R_{*}² = 2 × 9.2 × 10⁵ × 9.08 × 10⁷ / (6.54 × 10⁸)² = 3.9 × 10⁻⁴, about 390 ppm, on a total transit depth of about 1.9 per cent: features spanning a few scale heights reach 1,000 ppm, large for JWST. (b) At 4.5 μm hc/λk_{B} = 3,198 K, so B(1500)/B(6000) = (e^{0.533} − 1)/(e^{2.132} − 1) = 0.704/7.43 = 0.0948, and δ_{ecl} ≈ 0.01 × 0.0948 = 950 ppm. The Rayleigh–Jeans estimate, 0.01 × 1500/6000 = 2,500 ppm, is more than twice too large because 4.5 μm is far from the Rayleigh–Jeans regime for a 6,000 K star. (c) T = T_{*}√(R_{*}/a)(2/3)^{1/4} = 2566 × √(8.29 × 10⁷ / 1.726 × 10⁹) × 0.904 = 2566 × 0.219 × 0.904 ≈ 508 K. The measured value is consistent with this maximum, implying little or no heat redistribution and hence no thick atmosphere, as concluded by Greene et al. (2023); a thin atmosphere or one of particular composition cannot be fully excluded with a single photometric band, and the stellar spectrum of an ultracool dwarf at 15 μm is not a blackbody, which complicates the conversion from eclipse depth to temperature.

─────────────────────────────────
Lesson 10: Habitable Zones, Biosignatures and the Road Ahead
─────────────────────────────────

📌 Key idea of this section:

        d_{HZ} = √[(L_{*}/L☉) / S_{eff}] au,     conservative HZ of the Sun ≈ 0.95–1.67 au

The habitable zone

The circumstellar habitable zone is conventionally the range of orbital distances at which a rocky planet with an Earth-like atmosphere (CO₂–H₂O–N₂) could maintain liquid water on its surface. It is defined by climate models (Kasting, Whitmire and Reynolds 1993; Kopparapu et al. 2013, 2014). The inner edge is set by the onset of water loss — the "moist greenhouse", when water reaches the stratosphere and is photodissociated with hydrogen escaping — or of a runaway greenhouse, when the outgoing infrared flux reaches the Simpson–Nakajima limit of about 280 W m⁻² and the oceans evaporate. The outer edge is the "maximum greenhouse" limit, beyond which additional CO₂ cools the planet because Rayleigh scattering outweighs its greenhouse effect. Each edge corresponds to an effective stellar flux S_{eff} that depends on the stellar spectrum (redder stars heat a planet more efficiently per unit flux, because less light is Rayleigh-scattered and more absorbed by water and CO₂), so

        d = √[(L_{*}/L☉) / S_{eff}(T_{eff})] au

For the Sun, the conservative habitable zone is roughly 0.95–1.67 au in the 2013–2014 models; "optimistic" boundaries based on the inferred past habitability of Venus and Mars (about 0.75–1.77 au) are also in use. These are estimates for a particular class of planets: clouds, rotation, planetary mass, land fraction, atmospheric pressure and the presence of hydrogen (which could extend the outer edge greatly) all shift them; slowly rotating planets with thick dayside clouds may extend the inner edge for M dwarfs.

Habitability around M dwarfs

M dwarfs are the most numerous stars, and their habitable-zone planets are easiest to detect and characterise: transits are deep, orbits short and radial-velocity signals larger. They also pose specific problems. Their habitable zones lie within the distance at which planets are tidally locked on billion-year timescales; they remain in a bright, pre-main-sequence phase for hundreds of millions of years, during which today's habitable-zone planets were inside the runaway greenhouse limit and may have lost oceans (Luger and Barnes 2015); and they flare frequently and emit high levels of XUV radiation relative to their bolometric luminosity for billions of years, which drives atmospheric escape. Whether rocky planets around M dwarfs can retain atmospheres at all is being tested directly with JWST (Lesson 9).

Biosignatures

A biosignature is an observable that requires, or is most plausibly explained by, life. Atmospheric biosignature gases on Earth include O₂ and its photochemical product O₃, CH₄ in combination with O₂ (a strong thermodynamic disequilibrium, since the two react on timescales of years), and N₂O; surface biosignatures include the "red edge" of vegetation near 0.7 μm. Each candidate has known false positives. Oxygen can build up abiotically on planets that lost large amounts of water through photolysis and hydrogen escape, on planets with low non-condensable gas inventories, or through CO₂ photolysis around M dwarfs; methane can be produced by serpentinisation and volcanism. The modern framework therefore treats biosignatures in planetary context — the star, the planet's history, the presence of other gases (CO, for example, argues against life consuming it) — and quantifies confidence probabilistically. A 2021 NASA framework proposed a seven-step "confidence of life detection" scale, reflecting the community's view that any first claim will be tentative and must survive independent observations and alternative explanations.

Observing Earth-like planets

No current facility can measure the atmosphere of an Earth analogue around a Sun-like star. Transmission spectroscopy of such a planet requires parts-per-million to sub-ppm precision during transits that occur once a year; reflected-light imaging requires contrasts of 10⁻¹⁰ at about 0.1″ for a star at 10 pc. The path forward involves several missions and facilities. PLATO (ESA, planned for launch around the end of 2026) will monitor bright Sun-like stars for long periods to find transiting Earth analogues with asteroseismic stellar ages and radii. The Nancy Grace Roman Space Telescope (planned for launch in 2026–2027) will carry a coronagraph technology demonstration as well as its microlensing survey. Ariel (ESA, around 2029) will measure transmission and emission spectra of about 1,000 transiting planets as a population. The 25–40-m class extremely large telescopes, expected around 2030, will combine adaptive optics and high-resolution spectroscopy to probe rocky planets around nearby M dwarfs, including Proxima Centauri b, a planet of at least 1.07 M⊕ in an 11.2-day habitable-zone orbit around the nearest star. NASA's proposed Habitable Worlds Observatory, recommended by the 2020 Astrophysics Decadal Survey, would be a 6-m-class ultraviolet–optical–infrared space telescope designed to image and take spectra of about 25 potentially habitable planets around Sun-like stars, in the 2040s.

Open questions

The field's open questions span all of its subdisciplines. How do sub-Neptunes form, and what are they made of? What sets the outcome of planet formation — compact multi-planet systems, solar-system-like architectures or systems of eccentric giants — and how unusual is the Solar System? What is η⊕ to within a factor of two? Do rocky planets around M dwarfs retain atmospheres? What is the right prior for the occurrence of life, and what observations would convince the community that it had been found?

✏️ Your Turn

(a) TRAPPIST-1 has L_{*} ≈ 5.5 × 10⁻⁴ L☉. At what distance does a planet receive the same flux as the Earth (S_{eff} = 1), and what is the orbital period there for M_{*} = 0.090 M☉? (b) TRAPPIST-1 e orbits at 0.0293 au. What flux does it receive relative to the Earth, and what is its zero-albedo equilibrium temperature with full redistribution? What would it be with A_{B} = 0.3? (c) Kepler-452 b has a period of 384.8 days around a 1.04 M☉ star with L ≈ 1.2 L☉. Find its semi-major axis and insolation.

Answers: (a) d = √(5.5 × 10⁻⁴) = 0.0235 au, and P = √(a³/M_{*}) yr = √(1.30 × 10⁻⁵ / 0.090) yr = 0.0120 yr = 4.4 days — between the orbits of TRAPPIST-1 d (4.05 d) and e (6.10 d). (b) S = 5.5 × 10⁻⁴ / 0.0293² = 0.64 S⊕. Since the Earth's zero-albedo equilibrium temperature with full redistribution is 278.6 K, T_{eq} = 278.6 × 0.64^{1/4} = 278.6 × 0.894 = 249 K for zero albedo, and 249 × 0.7^{1/4} = 249 × 0.915 = 228 K for A_{B} = 0.3. Planet e is therefore well inside the conservative habitable zone, although the redder stellar spectrum would in reality give a somewhat lower effective albedo. (c) a = (1.04 × 1.0536²)^{1/3} = (1.154)^{1/3} = 1.049 au, and S = 1.2 / 1.049² = 1.09 S⊕, in agreement with the published value of about 1.1.

═════════════════════════════════════════════
Case Studies
═════════════════════════════════════════════

The eight case studies below trace exoplanetary science from the first detections to the present debates over habitable worlds. Each was a turning point in method or interpretation: a new detection technique, a new kind of planet, or a new kind of measurement. Each also illustrates how the field corrects itself, since several began with surprises that took years to understand, and at least one is still contested.

1992 PSR B1257+12 — the first planets, around a dead star

In 1990 Aleksander Wolszczan, using the 305-m Arecibo radio telescope, discovered a millisecond pulsar with a spin period of 6.2 ms in the constellation Virgo. Its pulse arrival times showed periodic residuals that he and Dale Frail could explain only by two bodies of a few Earth masses orbiting the neutron star with periods of about 66.5 and 98.2 days. Their paper (Wolszczan and Frail 1992) was received with justified caution: in 1991 Matthew Bailes, Andrew Lyne and Setnam Shemar had announced a planet around another pulsar, PSR 1829−10, but withdrew it in January 1992 after finding that it was an artefact of an imprecise correction for the Earth's orbital motion.

The PSR B1257+12 system passed a decisive test. Because the period ratio of the two planets, about 1.48, lies near the 3:2 resonance, their mutual gravitational perturbations were predicted to produce characteristic variations in the timing signal over a few years. Wolszczan (1994) detected exactly these perturbations, which a non-planetary explanation could not mimic, together with a third, much smaller body in a 25.3-day orbit. Modelling of the perturbations later gave the orbital inclinations and true masses (Konacki and Wolszczan 2003): about 4.3 and 3.9 M⊕ for the outer two planets and about 0.02 M⊕ — roughly twice the mass of the Moon — for the innermost.

1995 51 Pegasi b — a hot Jupiter around a Sun-like star

Michel Mayor and his doctoral student Didier Queloz of the Geneva Observatory began a radial-velocity survey of about 140 Sun-like stars in 1994 with ELODIE, a new fibre-fed echelle spectrograph on the 1.93-m telescope of the Observatoire de Haute-Provence, with a precision of about 13 m s⁻¹. Within months, the G-type star 51 Pegasi, at about 15.5 pc, showed a sinusoidal velocity variation with a semi-amplitude of 59 m s⁻¹ and a period of 4.23 days. The implied minimum mass was about 0.47 M_{J}, at an orbital distance of only 0.05 au — more than seven times closer to its star than Mercury is to the Sun.

The result, announced on 6 October 1995 at a conference in Florence and published in Nature (Mayor and Queloz 1995), contradicted the theoretical expectation that giant planets form beyond the snow line, at several au, and stay there. Geoffrey Marcy and Paul Butler confirmed the signal with the Lick Observatory's Hamilton spectrograph within days and soon found further giant planets in their own data. Alternative explanations were explored and rejected: for a time David Gray argued that the signal arose from stellar non-radial pulsations, but the absence of the line-profile variations such pulsations would cause settled the question in favour of a planet. Lin, Bodenheimer and Richardson (1996) proposed that the planet formed farther out and migrated inward through the gas disc, opening the modern study of planetary migration.

Mayor and Queloz received half of the 2019 Nobel Prize in Physics for the discovery. With more precise data, the semi-amplitude is about 56 m s⁻¹ and the minimum mass about 0.46 M_{J}; high-resolution spectroscopy has since detected absorption lines from the planet's own dayside atmosphere, whose orbital Doppler shift fixes the inclination and shows the true mass to be close to half a Jupiter mass. Hot Jupiters are now known to be rare — around 1 per cent of Sun-like stars host one — but their large signals meant that they dominated the first decade of discoveries, and the class still provides the best-characterised exoplanet atmospheres.

1999 HD 209458 b — the first transit and the first atmosphere

Radial-velocity observations of the G0 star HD 209458, about 48 pc away, revealed in 1999 a planet of about 0.7 M_{J} in a 3.52-day orbit. With a transit probability of about 10 per cent for such a close orbit, it was worth watching photometrically at the predicted times of conjunction. David Charbonneau, then a graduate student, with Timothy Brown, David Latham and Michel Mayor, observed two transits in September 1999 with STARE, a 10-cm telescope in Colorado; independently, Gregory Henry, Geoffrey Marcy, Paul Butler and Steven Vogt observed a transit in November 1999 with an automated photometric telescope in Arizona. Both papers appeared in the Astrophysical Journal Letters in January 2000 (Charbonneau et al. 2000; Henry et al. 2000).

The transits had a depth of about 1.5 per cent and a duration of about 3 hours. Combined with the radial velocities they gave the first measurement of the mass, radius and density of an exoplanet: R_{p} ≈ 1.3–1.4 R_{J} (the first estimate was 1.27 R_{J}; later values, with improved stellar parameters, are about 1.35–1.4 R_{J}) and a mean density of about 0.3–0.4 g cm⁻³. This settled any doubt that the radial-velocity planets were genuine gas giants rather than, say, unusual stellar phenomena. The planet's radius, larger than models predicted for its mass, also began the long investigation of hot-Jupiter inflation.

HD 209458 b became the laboratory of exoplanet atmospheres. Hubble photometry with a precision of about 10⁻⁴ (Brown et al. 2001) followed, then the detection of sodium absorption at 589 nm in its transmission spectrum (Charbonneau et al. 2002), the first detection of an exoplanet atmosphere; an extended cloud of escaping hydrogen in Lyman-α (Vidal-Madjar et al. 2003); thermal emission at secondary eclipse with Spitzer (Deming et al. 2005, simultaneously with Charbonneau et al. for TrES-1 b); and carbon monoxide with the orbital Doppler shift and evidence of winds from the ground (Snellen et al. 2010). Nearly every technique of atmospheric characterisation used today was first demonstrated on this planet.

2011 Kepler-16 b — a world with two suns

Kepler-16 is an eclipsing binary of a K dwarf of about 0.69 M☉ and an M dwarf of about 0.20 M☉, with an orbital period of 41.1 days. Kepler's light curve showed, in addition to the regular stellar eclipses, shallower "tertiary" events of about 1.7 and 0.1 per cent depth that recurred at irregular intervals: transits of a third body across first one star and then the other. Because the stars move around each other during the planet's orbit, the transits are not strictly periodic, and their timing and durations encode the full geometry. A photodynamical model — a direct N-body integration fitted to the whole light curve — gave the result (Doyle et al. 2011): a planet of about 0.33 M_{J} and 0.75 R_{J} on a nearly circular 229-day orbit of 0.70 au around both stars, its plane aligned with the binary's to within about half a degree.

The mass of the planet was determined from the small perturbations it produces in the timing of the stellar eclipses, not from radial velocities, and the stellar masses and radii were obtained to better than one per cent — a by-product that made Kepler-16 a benchmark for low-mass stellar models. The planet's orbit lies close to the inner stability boundary for circumbinary orbits, a pattern repeated in most of the dozen or so Kepler circumbinary planets discovered since (Kepler-34 b, -35 b, -38 b, -47 b and c, and others), which is thought to reflect migration in a circumbinary disc that halted at the disc's inner edge. The planet is cold, with an equilibrium temperature of roughly 200 K, and is a gas giant, so not habitable itself.

2012 Kepler-29 — confirmation by timing near the 9:7 resonance

Kepler-29 (KOI-738) is a faint solar-type star with two transiting sub-Neptunes whose periods are about 10.3 and 13.3 days. Their ratio, about 1.286, is almost exactly 9/7 = 1.2857, a second-order commensurability. Neither planet could be confirmed by radial velocities, because the star is too faint and the expected signals of a few m s⁻¹ too small. Instead, Fabrycky et al. (2012), in the fourth paper of the Kepler TTV series, showed that both planets exhibit transit timing variations that are anticorrelated — when one planet's transits arrive early, the other's arrive late — exactly as expected if the two bodies exchange energy and angular momentum through their mutual gravity. A physical model of two interacting planets fitted the timing data and gave upper limits on their masses well below the deuterium-burning limit, confirming both as planets around the same star. Kepler-30, -31 and -32 were confirmed in the same paper by the same reasoning.

Kepler-29 is instructive because it lies so close to commensurability. In the near-resonant regime TTVs are sinusoidal with a super-period that becomes long and extremely sensitive to the exact period ratio as the pair approaches resonance; for Kepler-29 the full resonant dynamics must be used. Later analyses using the complete Kepler data set derived masses of a few Earth masses for both planets, implying low densities typical of sub-Neptunes, and argued that the pair is locked in the 9:7 resonance with librating resonant angles rather than merely passing near it. Because second-order resonances are weak and require modest eccentricities, capture into one implies slow, smooth convergent migration in the gas disc, and its survival implies a quiet subsequent history, so such systems are probes of the migration rates and disc conditions during formation.

2017 TRAPPIST-1 — seven Earth-sized planets around an ultracool dwarf

TRAPPIST-1 is an M8 ultracool dwarf 12.4 pc from the Sun, with a mass of about 0.09 M☉, a radius of about 0.12 R☉ (comparable to Jupiter's radius) and an effective temperature of about 2,570 K. In 2016 Michaël Gillon and colleagues reported three transiting planets found with the 60-cm TRAPPIST telescope at La Silla. A continuous 20-day campaign with the Spitzer Space Telescope then revealed that the system has seven transiting planets, b to h, with periods of 1.51, 2.42, 4.05, 6.10, 9.21, 12.35 and about 18.8 days (Gillon et al. 2017; the period of h was established with K2 by Luger et al. 2017). All seven are Earth-sized, with radii of 0.76–1.13 R⊕, and all orbit within 0.062 au of the star.

Several features make the system exceptional. The planets form an unbroken resonant chain, with neighbouring period ratios near 8:5, 5:3, 3:2, 3:2, 4:3 and 3:2 and librating three-body Laplace angles, a configuration expected from convergent migration in a disc that has survived for billions of years (the star's age is estimated at 7.6 ± 2.2 Gyr). Their mutual perturbations produce TTVs of up to tens of minutes, which, from hundreds of transits observed with Spitzer, K2, HST and ground-based telescopes, yield masses to 3–5 per cent precision (Agol et al. 2021): from about 0.33 M⊕ for h to about 1.37 M⊕ for b. The densities are similar to one another and slightly below Earth-like composition at the same masses. Three planets, e, f and g, lie in or near the conservative habitable zone; planet e receives about 0.65 times the Earth's insolation.

Because the star is small, the planets' transits are deep (0.3–0.8 per cent), and TRAPPIST-1 became the most observed rocky-planet system for JWST. Secondary-eclipse photometry at 15 μm gave a dayside temperature of about 500 K for TRAPPIST-1 b, consistent with a bare, dark rock with no heat redistribution (Greene et al. 2023), and about 380 K for TRAPPIST-1 c, which rules out a thick CO₂ atmosphere like Venus's (Zieba et al. 2023). Transmission spectroscopy is complicated by the star's own spots and faculae, which imprint features on the transit spectra that are comparable in size to the expected planetary signals. Whether the temperate planets have atmospheres — and whether the star's prolonged high-luminosity youth and flaring have stripped them — is the subject of continuing JWST programmes.

2019–2025 K2-18 b — water, carbon and a contested biosignature

K2-18 b orbits an M2.5 dwarf 38 pc away every 33 days, receiving an insolation close to the Earth's. Its mass of about 8.6 M⊕ (from radial velocities) and radius of about 2.6 R⊕ (from K2 and Spitzer transits) give a density of about 2.7 g cm⁻³ and place it firmly among sub-Neptunes. In 2019 two teams (Benneke et al.; Tsiaras et al.) reported an absorption feature at 1.4 μm in HST transmission spectra and attributed it to water vapour; widely reported as "water on a habitable-zone planet", the observation could not distinguish water from methane, and later work favoured methane.

JWST observations with NIRISS and NIRSpec in 2023 produced a much richer spectrum. Madhusudhan et al. (2023) reported detections of methane and carbon dioxide, a non-detection of ammonia, and a weak, tentative hint of dimethyl sulfide (DMS), a molecule produced on Earth predominantly by marine phytoplankton. They interpreted the spectrum in terms of a "Hycean" world — a planet with a liquid-water ocean beneath a hydrogen-rich atmosphere, a class proposed by the same group in 2021 — in which the absence of ammonia would be explained by its dissolution in the ocean. In 2025 the group reported MIRI observations at 6–12 μm that they interpreted as evidence for DMS and/or dimethyl disulfide at roughly 3σ.

These claims have been strongly contested. Independent analyses of the same data found that the significance of DMS depends sensitively on the choice of atmospheric models, the set of molecules allowed in the retrieval and the data reduction, and that the spectra can be fitted without DMS; alternative physical models, including a gas-rich mini-Neptune with a deep atmosphere and no habitable surface, and a planet with a magma ocean, reproduce the observed CH₄ and CO₂ and the lack of NH₃ without invoking an ocean or life. There are also unresolved questions about whether DMS could be produced abiotically. As of late 2026 the planet's nature is unsettled and no biosignature has been established.

2022 WASP-39 b — the first unambiguous CO₂ and photochemistry

WASP-39 b, discovered by the Wide Angle Search for Planets in 2011 (Faedi et al. 2011), is a hot Saturn: about 0.28 M_{J} and 1.27 R_{J}, orbiting a G8 star roughly 700 light-years away every 4.06 days, with an equilibrium temperature near 1,100 K. Its low density and large scale height made it an ideal benchmark for JWST's Transiting Exoplanet Community Early Release Science programme, which observed its transits in July 2022 with several instrument modes of NIRSpec, NIRCam and NIRISS.

The NIRSpec PRISM spectrum, covering 0.5–5.5 μm in a single transit, revealed a strong absorption band at 4.3 μm due to carbon dioxide, detected at 26σ — the first unambiguous detection of CO₂ in an exoplanet atmosphere (JWST Transiting Exoplanet Community ERS Team 2023). The full set of observations also detected H₂O, CO, Na and K, and an unexpected feature at 4.05 μm that was identified as sulfur dioxide (Tsai et al. 2023). SO₂ is not expected in thermochemical equilibrium at this temperature; its abundance requires photochemistry — the destruction of H₂S by stellar ultraviolet radiation and the oxidation of sulfur — making WASP-39 b the first exoplanet in which photochemistry was detected directly.

The relative abundances of carbon, oxygen and sulfur indicated an atmospheric metallicity roughly ten times solar (estimates from different analyses range from a few to a few tens) and a sub-solar to solar carbon-to-oxygen ratio, which points to the accretion of substantial solid material during formation, as expected from core accretion. Later analyses separated the morning and evening limbs and found the evening terminator hotter by nearly 200 K, a first measurement of limb asymmetry from the transmission spectrum. The results also served as a demonstration that JWST could reach the precision needed for detailed atmospheric chemistry in a single transit, with systematic noise close to the photon limit.

═════════════════════════════════════════════
References
═════════════════════════════════════════════

  1. Perryman, M. (2018). The Exoplanet Handbook (2nd ed.). Cambridge University Press.
  2. Winn, J. N. (2010). Transits and occultations. In S. Seager (ed.), Exoplanets, pp. 55–77. University of Arizona Press.
  3. Winn, J. N. & Fabrycky, D. C. (2015). The occurrence and architecture of exoplanetary systems. Annual Review of Astronomy and Astrophysics, 53, 409–447.
  4. Wolszczan, A. & Frail, D. A. (1992). A planetary system around the millisecond pulsar PSR1257+12. Nature, 355, 145–147.
  5. Mayor, M. & Queloz, D. (1995). A Jupiter-mass companion to a solar-type star. Nature, 378, 355–359.
  6. Charbonneau, D., Brown, T. M., Latham, D. W. & Mayor, M. (2000). Detection of planetary transits across a Sun-like star. Astrophysical Journal Letters, 529, L45–L48.
  7. Henry, G. W., Marcy, G. W., Butler, R. P. & Vogt, S. S. (2000). A transiting "51 Peg-like" planet. Astrophysical Journal Letters, 529, L41–L44.
  8. Charbonneau, D., Brown, T. M., Noyes, R. W. & Gilliland, R. L. (2002). Detection of an extrasolar planet atmosphere. Astrophysical Journal, 568, 377–384.
  9. Seager, S. & Mallén-Ornelas, G. (2003). A unique solution of planet and star parameters from an extrasolar planet transit light curve. Astrophysical Journal, 585, 1038–1055.
  10. Holman, M. J. & Murray, N. W. (2005). The use of transit timing to detect terrestrial-mass extrasolar planets. Science, 307, 1288–1291.
  11. Mao, S. & Paczyński, B. (1991). Gravitational microlensing by double stars and planetary systems. Astrophysical Journal Letters, 374, L37–L40.
  12. Marois, C., Macintosh, B., Barman, T., Zuckerman, B., Song, I., Patience, J., Lafrenière, D. & Doyon, R. (2008). Direct imaging of multiple planets orbiting the star HR 8799. Science, 322, 1348–1352.
  13. Borucki, W. J. et al. (2010). Kepler planet-detection mission: introduction and first results. Science, 327, 977–980.
  14. Ricker, G. R. et al. (2015). The Transiting Exoplanet Survey Satellite. Journal of Astronomical Telescopes, Instruments, and Systems, 1, 014003.
  15. Lissauer, J. J. et al. (2011). A closely packed system of low-mass, low-density planets transiting Kepler-11. Nature, 470, 53–58.
  16. Doyle, L. R. et al. (2011). Kepler-16: a transiting circumbinary planet. Science, 333, 1602–1606.
  17. Fabrycky, D. C. et al. (2012). Transit timing observations from Kepler. IV. Confirmation of four multiple-planet systems by simple physical models. Astrophysical Journal, 750, 114.
  18. Fischer, D. A. & Valenti, J. (2005). The planet–metallicity correlation. Astrophysical Journal, 622, 1102–1117.
  19. Petigura, E. A., Howard, A. W. & Marcy, G. W. (2013). Prevalence of Earth-size planets orbiting Sun-like stars. Proceedings of the National Academy of Sciences, 110, 19273–19278.
  20. Fulton, B. J. et al. (2017). The California-Kepler Survey. III. A gap in the radius distribution of small planets. Astronomical Journal, 154, 109.
  21. Kopparapu, R. K. et al. (2013). Habitable zones around main-sequence stars: new estimates. Astrophysical Journal, 765, 131.
  22. Gillon, M. et al. (2017). Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1. Nature, 542, 456–460.
  23. Agol, E. et al. (2021). Refining the transit-timing and photometric analysis of TRAPPIST-1: masses, radii, densities, dynamics, and ephemerides. Planetary Science Journal, 2, 1.
  24. Madhusudhan, N., Sarkar, S., Constantinou, S., Holmberg, M., Piette, A. A. A. & Moses, J. I. (2023). Carbon-bearing molecules in a possible Hycean atmosphere. Astrophysical Journal Letters, 956, L13.
  25. JWST Transiting Exoplanet Community Early Release Science Team (2023). Identification of carbon dioxide in an exoplanet atmosphere. Nature, 614, 649–652.

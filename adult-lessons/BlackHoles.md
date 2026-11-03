Black Holes and Compact Objects — An Advanced Course
══════════════════════════════════════════

Introduction
─────────────────────────────────

When a star exhausts its nuclear fuel, gravity wins unless something else holds the core up. Three kinds of object can result. In a white dwarf, the pressure of degenerate electrons supports a mass comparable to the Sun's in a volume comparable to the Earth's. In a neutron star, degenerate neutrons and the strong nuclear force support one to two solar masses in a sphere about 25 kilometres across, at densities higher than those of an atomic nucleus. Beyond a certain mass no known pressure suffices, and the collapse produces a black hole: a region of spacetime from which nothing, not even light, can escape, described completely by general relativity in terms of just its mass and spin. These compact objects are natural laboratories for quantum degeneracy on a macroscopic scale, matter far denser than any experiment can reach, magnetic fields up to 10¹¹ tesla, and gravity too strong for Newtonian physics.

This course treats compact objects at the level of a graduate course in relativistic astrophysics. Stellar evolution up to core collapse is covered elsewhere; here we start with the end states: degenerate matter and the Chandrasekhar limit, neutron stars and pulsars, the general relativity of Schwarzschild and Kerr black holes, and then the astrophysics of accretion, quasars and jets, supermassive black holes, horizon-scale imaging, gravitational waves and Hawking radiation.

The kid version of this website tells the life story of a star ending as a white dwarf, a neutron star or a black hole. Every one of those endings is real, and each has a precise and testable physics behind it. Many of the most important results in this subject are very recent: the first direct detection of gravitational waves in 2015, the first neutron-star merger seen in light and gravitational waves in 2017, the first image of a black hole's shadow in 2019, and the 2020 Nobel Prize in Physics for the theory of black-hole formation and for the discovery of the supermassive compact object at the centre of our Galaxy. Several headline numbers, such as the maximum neutron-star mass or particular black-hole spins, are still uncertain, and the course says so.

Notation follows common usage. M☉ = 1.989 × 10³⁰ kg, R☉ = 6.957 × 10⁸ m, L☉ = 3.828 × 10²⁶ W, G = 6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻², c = 2.998 × 10⁸ m s⁻¹, h = 6.626 × 10⁻³⁴ J s, ħ = h/2π = 1.055 × 10⁻³⁴ J s, k_{B} = 1.381 × 10⁻²³ J K⁻¹, m_{e} = 9.109 × 10⁻³¹ kg, m_{p} = 1.673 × 10⁻²⁷ kg, σ_{T} = 6.652 × 10⁻²⁹ m² (the Thomson cross-section), 1 au = 1.496 × 10¹¹ m and 1 pc = 3.086 × 10¹⁶ m. It is often convenient to measure lengths and times in units of the gravitational radius r_{g} = GM/c² and the light-crossing time GM/c³; for one solar mass these are 1.48 km and 4.93 μs. The Schwarzschild radius is R_{s} = 2GM/c² ≈ 2.95 km (M/M☉).

In this course, you will:

  1. Derive the pressure of a degenerate Fermi gas, the white-dwarf mass–radius relation and the Chandrasekhar limit, and explain why that limit depends on composition.
  2. Describe the internal structure of neutron stars, the role of the equation of state, and how masses and radii are measured with pulsar timing, X-ray pulse profiles and gravitational waves.
  3. Use the pulsar spin-down relations to estimate ages, magnetic fields and energy budgets, and explain how binary pulsars test general relativity.
  4. Work with the Schwarzschild metric: gravitational redshift, time dilation, the event horizon, the photon sphere, the black-hole shadow and the innermost stable circular orbit.
  5. Explain the Kerr solution, the ergosphere, frame dragging, energy extraction and the no-hair theorem, and compute horizon radii and accretion efficiencies as functions of spin.
  6. Apply the Eddington limit and thin-disc theory to X-ray binaries and active galactic nuclei, and interpret superluminal motion in relativistic jets.
  7. Weigh supermassive black holes by stellar and gas dynamics, reverberation and imaging, and discuss their co-evolution with galaxies.
  8. Describe gravitational-wave emission from compact binaries, compute Hawking temperatures and evaporation times, and explain the information problem.

─────────────────────────────────
Lesson 1: Degenerate Matter and White Dwarfs
─────────────────────────────────

📌 Key idea of this section:

        P ∝ ρ^{5/3} (non-relativistic)  →  P ∝ ρ^{4/3} (relativistic)  ⇒  M_{Ch} ≈ 5.83 / μ_{e}² M☉ ≈ 1.46 M☉ for μ_{e} = 2

The Fermi gas

Electrons are fermions: by the Pauli exclusion principle no two can occupy the same quantum state. In a box of volume V the number of states with momentum less than p, counting two spin states, is 2 × (4π/3)p³V / h³. At zero temperature the electrons fill every state up to the Fermi momentum p_{F}, so the electron number density is n_{e} = (8π/3)(p_{F}/h)³, or p_{F} = h(3n_{e}/8π)^{1/3}. Squeezing the gas raises p_{F}, and the electrons resist compression even when they have no thermal energy at all. This degeneracy pressure depends only on density, not temperature, so a star supported by it can cool forever without contracting, and lacks the thermostat that stabilises nuclear burning in ordinary stars (the root of helium flashes, novae and Type Ia supernovae).

The pressure follows from the momentum flux of the filled Fermi sea. Two limits are important:

        non-relativistic (p_{F} ≪ m_{e}c):   P = (h²/20m_{e}) (3/π)^{2/3} n_{e}^{5/3}
        ultra-relativistic (p_{F} ≫ m_{e}c):  P = (hc/8) (3/π)^{1/3} n_{e}^{4/3}

Because the pressure is carried by electrons but the mass by nuclei, it is convenient to write n_{e} = ρ/(μ_{e}m_{u}), where μ_{e} is the number of nucleons per electron and m_{u} the atomic mass unit. For helium, carbon, oxygen, neon or magnesium μ_{e} = 2; for hydrogen μ_{e} = 1; for iron-56 μ_{e} = 56/26 ≈ 2.15. The transition between the two regimes occurs where p_{F} = m_{e}c, at n_{e} ≈ 5.9 × 10³⁵ m⁻³ or ρ ≈ 2 × 10⁹ kg m⁻³ for μ_{e} = 2. Typical white dwarfs have central densities of 10⁹–10¹¹ kg m⁻³, so they are mildly to strongly relativistic in their cores.

Mass–radius relation and the Chandrasekhar limit

A star with P = Kρ^{1+1/n} is a polytrope of index n, and its structure follows from the Lane–Emden equation. For the non-relativistic gas n = 3/2, and the mass and radius are related by R ∝ M^{−1/3}: more massive white dwarfs are smaller, the opposite of ordinary stars. The scaling follows from equating the pressure needed for equilibrium, of order GM²/R⁴, with degeneracy pressure, of order (M/R³)^{5/3}.

In the relativistic limit, n = 3, the same argument gives GM²/R⁴ ∝ (M/R³)^{4/3} = M^{4/3}/R⁴. The radius cancels: there is exactly one mass at which equilibrium is possible, independent of radius. Above it, no equilibrium is possible. Solving the n = 3 Lane–Emden equation gives

        M_{Ch} = (√(3π) / 2) · 2.018 · (ħc/G)^{3/2} / (μ_{e}m_{u})²  ≈  5.83 / μ_{e}² M☉

For μ_{e} = 2 the ideal limit is 1.46 M☉. After earlier uniform-density estimates by Wilhelm Anderson (1929) and Edmund Stoner (1930), Subrahmanyan Chandrasekhar derived the limit from polytropic structure in 1930–1931. Arthur Eddington publicly rejected the result in 1935, regarding the implied collapse as absurd; Chandrasekhar shared the 1983 Nobel Prize in Physics.

Corrections to the ideal limit

The real maximum mass is somewhat lower. Electrostatic interactions reduce the pressure by a few per cent, general relativity destabilises very compact configurations, and at central densities above roughly 10¹³ kg m⁻³ electrons are captured onto nuclei (neutronisation), removing pressure. For carbon–oxygen white dwarfs these effects put the practical maximum near 1.37–1.38 M☉; for oxygen–neon white dwarfs electron captures on ²⁴Mg and ²⁰Ne can trigger collapse to a neutron star (accretion-induced collapse) rather than an explosion. These subtleties matter because they set the luminosities of Type Ia supernovae used in cosmology.

Observed white dwarfs

About 97 per cent of all stars, everything with an initial mass below roughly 8–10 M☉, will end as white dwarfs. Gaia has catalogued over 300,000 white dwarfs, whose masses peak sharply near 0.6 M☉. Most have carbon–oxygen cores; helium white dwarfs below about 0.45 M☉ form only through binary mass transfer, and oxygen–neon white dwarfs are the heaviest. The nearest and best studied is Sirius B: Joyce et al. (2018), combining Hubble spectroscopy with the binary orbit, found M = 1.018 ± 0.011 M☉, R = 0.0081 R☉ (about 5,600 km, smaller than the Earth) and T_{eff} ≈ 25,000 K.

The gravitational redshift of light leaving a white dwarf's surface, z ≈ GM/(Rc²), expressed as a velocity, is tens of km s⁻¹. For Sirius B, an early attempt by Walter Adams in 1925 was contaminated by light from Sirius; the modern value, 80.65 ± 0.77 km s⁻¹ (Joyce et al. 2018), agrees with the mass and radius. White dwarfs cool from above 100,000 K to a few thousand kelvin over about 10¹⁰ years, and as they cool their cores crystallise, releasing latent heat; the resulting pile-up in the Gaia H–R diagram was reported in 2019. The faintest white dwarfs give ages independent of main-sequence models.

✏️ Your Turn

(a) Show that the electron gas becomes relativistic (p_{F} = m_{e}c) at a density of about 2 × 10⁹ kg m⁻³ when μ_{e} = 2. (b) Compute the ideal Chandrasekhar mass for μ_{e} = 2 and for a pure iron-56 core, and comment on why the collapsing iron core of a massive star need not have exactly either mass. (c) Predict the gravitational redshift of Sirius B, expressed as a velocity cz, from M = 1.018 M☉ and R = 0.0081 R☉.

Answers: (a) Setting p_{F} = m_{e}c in n_{e} = (8π/3)(p_{F}/h)³ gives n_{e} = (8π/3)(9.109 × 10⁻³¹ × 2.998 × 10⁸ / 6.626 × 10⁻³⁴)³ = (8π/3)(4.12 × 10¹¹ m⁻¹)³ = 5.87 × 10³⁵ m⁻³. Multiplying by μ_{e}m_{u} = 2 × 1.661 × 10⁻²⁷ kg gives ρ ≈ 1.9 × 10⁹ kg m⁻³, about 2 tonnes per cubic centimetre. (b) For μ_{e} = 2, M_{Ch} = 5.83/4 = 1.46 M☉. For iron, μ_{e} = 56/26 = 2.154, so M_{Ch} = 5.83/4.64 = 1.26 M☉. A real iron core is hot (thermal pressure adds to degeneracy pressure), has a composition gradient with some silicon-group elements, and is destabilised by electron captures and photodisintegration of iron, so the effective collapse mass depends on its entropy and composition and ranges roughly from 1.3 to above 2 M☉ in models. (c) cz = GM/(Rc) = 6.674 × 10⁻¹¹ × 1.018 × 1.989 × 10³⁰ / (0.0081 × 6.957 × 10⁸ × 2.998 × 10⁸) = 8.0 × 10⁴ m s⁻¹, about 80 km s⁻¹, in good agreement with the measured 80.65 ± 0.77 km s⁻¹.

─────────────────────────────────
Lesson 2: Neutron Stars — Structure and the Dense-Matter Equation of State
─────────────────────────────────

📌 Key idea of this section:

        dP/dr = −G(ρ + P/c²)(m + 4πr³P/c²) / [r²(1 − 2Gm/rc²)]   ⇒   M_{max} ≈ 2.2–2.4 M☉ (EOS-dependent)

From core collapse to a neutron star

When the iron core of a massive star exceeds the mass that degenerate electrons can support, it collapses in under a second from a radius of a few thousand kilometres to about 30 km and then to about 12 km. Electron captures convert most protons to neutrons, releasing a flood of electron neutrinos, and the collapse halts abruptly when the core overshoots nuclear saturation density, ρ₀ ≈ 2.8 × 10¹⁷ kg m⁻³ (n₀ ≈ 0.16 nucleons per fm³), where the strong force becomes repulsive. The binding energy, of order (3/5)GM²/R ≈ 3 × 10⁴⁶ J, is about ten per cent of the rest-mass energy and is carried away almost entirely by neutrinos. Walter Baade and Fritz Zwicky proposed in 1934 that supernovae produce neutron stars.

The interior

A neutron star is stratified. Beneath a thin atmosphere and ocean lies a solid crust of increasingly neutron-rich nuclei in a sea of degenerate electrons. At about 4 × 10¹⁴ kg m⁻³ neutrons begin to drip out of the nuclei, and in the inner crust free neutrons, probably superfluid, coexist with the lattice. Near the crust–core boundary nuclei may deform into rods and slabs (nuclear pasta). The outer core is a fluid of neutrons with roughly 5–10 per cent protons, electrons and muons, in beta equilibrium; protons are probably superconducting and neutrons superfluid. The inner core, at two to perhaps eight times ρ₀, is the great unknown: it may contain hyperons, a pion or kaon condensate, or deconfined quark matter.

Relativistic hydrostatic equilibrium

Newtonian hydrostatic equilibrium is inadequate because GM/(Rc²) ≈ 0.17 for a typical neutron star. In general relativity, pressure itself gravitates, and the equilibrium of a static spherical star is given by the Tolman–Oppenheimer–Volkoff (TOV) equation shown in the key idea, with dm/dr = 4πr²ρ, where ρ is the total mass-energy density. Each correction factor strengthens gravity: the pressure needed to support a heavier star itself gravitates. As a result there is a maximum mass for any equation of state, beyond which no static solution exists. Richard Tolman and, separately, J. Robert Oppenheimer and George Volkoff derived the equation in 1939; for an ideal gas of free neutrons Oppenheimer and Volkoff obtained a maximum of only about 0.7 M☉, a clear sign that nuclear forces are essential. If the equation of state is causal and known up to about twice nuclear density, the maximum cannot exceed about 3 M☉ (Rhoades and Ruffini 1974).

Each candidate equation of state P(ρ) predicts a mass–radius curve. Soft equations of state (lower pressure at a given density, for example with hyperons or quarks) give smaller radii and lower maximum masses; stiff ones give larger radii and higher maxima.

Measuring masses

The most precise neutron-star masses come from binary pulsars, where general-relativistic timing effects (periastron advance, the Einstein delay, the Shapiro delay of pulses passing the companion, orbital decay) give the masses individually. Double neutron-star systems cluster tightly near 1.25–1.45 M☉. The heaviest well-measured neutron stars set the most direct constraint on the equation of state: PSR J1614−2230 (1.97 ± 0.04 M☉ in the discovery paper of Demorest et al. 2010, revised to 1.908 ± 0.016 M☉ by longer timing), PSR J0348+0432 at 2.01 ± 0.04 M☉ (Antoniadis et al. 2013), and PSR J0740+6620 at 2.08 ± 0.07 M☉ (Fonseca et al. 2021), all measured through the Shapiro delay or the white-dwarf companion's spectrum. A heavier value, 2.35 ± 0.17 M☉, has been claimed for the black-widow pulsar PSR J0952−0607 from optical light-curve modelling, with larger systematic uncertainty. These masses rule out every equation of state whose maximum is below about 2 M☉.

Measuring radii

Radii are harder. Since 2017 NASA's Neutron star Interior Composition Explorer (NICER) on the International Space Station has modelled the X-ray pulse profiles from hot spots on rotating millisecond pulsars; light bending and Doppler effects encode the compactness M/R. Two independent teams obtained, for PSR J0030+0451, M ≈ 1.3–1.4 M☉ and R ≈ 12–13 km (Riley et al. 2019; Miller et al. 2019), and for the 2.08 M☉ PSR J0740+6620 radii of about 12.4 and 13.7 km respectively (2021), with uncertainties of about ±1 km and some sensitivity to hot-spot models. The tidal deformability measured from the gravitational waves of GW170817 independently favours radii near 11–13 km for a 1.4 M☉ star. Combined analyses now place the radius of a canonical 1.4 M☉ neutron star at roughly 11.5–13 km and the maximum non-rotating mass at about 2.2–2.4 M☉, though the upper end remains uncertain.

Cooling, rotation and the mass gap

Neutron stars cool by neutrino emission and, after roughly 10⁵ years, by surface photons; cooling curves probe the proton fraction and superfluid gaps. The fastest known pulsar, PSR J1748−2446ad, spins at 716 Hz (Hessels et al. 2006). Between the heaviest neutron stars and the lightest black holes in X-ray binaries (about 5 M☉) lies a sparsely populated "mass gap" of roughly 2.5–5 M☉. Gravitational-wave events such as GW190814, whose lighter component was about 2.6 M☉, and GW230529, with a component of about 2.5–4.5 M☉, show that objects in the gap exist, though their nature (very heavy neutron star or very light black hole) cannot always be determined.

✏️ Your Turn

(a) For a neutron star of 1.4 M☉ and radius 12 km, compute the compactness GM/(Rc²), the surface gravity and the escape speed as a fraction of c. (b) Compute the gravitational redshift factor 1 + z = (1 − R_{s}/R)^{−1/2} at its surface. (c) Estimate the maximum (Keplerian) spin frequency f = (1/2π)√(GM/R³), and compare it with the fastest known pulsar.

Answers: (a) M = 2.785 × 10³⁰ kg, so GM/(Rc²) = 1.859 × 10²⁰ / (1.2 × 10⁴ × 8.988 × 10¹⁶) = 0.172. Surface gravity g = GM/R² = 1.86 × 10²⁰ / 1.44 × 10⁸ = 1.3 × 10¹² m s⁻², about 1.3 × 10¹¹ times the Earth's. Escape speed √(2GM/R) = 1.76 × 10⁸ m s⁻¹ = 0.59c. (b) R_{s} = 2GM/c² = 4.14 km, so 1 + z = (1 − 4.14/12)^{−1/2} = (0.655)^{−1/2} = 1.24: an X-ray line emitted at the surface is shifted to lower energy by about 19 per cent, and a clock there runs about 19 per cent slow compared with one far away. (c) f = (1/2π)√(1.859 × 10²⁰ / 1.728 × 10¹²) = (1/2π) × 1.04 × 10⁴ s⁻¹ ≈ 1,650 Hz. Rigorous relativistic calculations, which include the star's rotational flattening, give mass-shedding limits of roughly 1.2–1.8 kHz for realistic equations of state; the fastest observed pulsar, at 716 Hz, is well below this, and the reason no faster pulsars are seen (gravitational-wave emission from accreting stars, magnetic torques, or selection effects) is still debated.

─────────────────────────────────
Lesson 3: Pulsars, Magnetars and Binary Pulsars
─────────────────────────────────

📌 Key idea of this section:

        Ė = 4π²IṖ/P³        τ_{c} = P/(2Ṗ)        B_{s} ≈ 3.2 × 10¹⁵ (PṖ)^{1/2} T        (I ≈ 10³⁸ kg m²)

The lighthouse model

Collapse conserves angular momentum and magnetic flux. A core of radius 10⁶ m shrinking to 10⁴ m spins up by a factor of 10⁴ and amplifies its surface field by 10⁴, so newborn neutron stars can rotate in milliseconds and carry fields of 10⁸–10⁹ T (10¹²–10¹³ gauss). Rotation of the magnetised star induces electric fields of order 10¹² V that fill a co-rotating magnetosphere with plasma (Goldreich and Julian 1969); field lines crossing the light cylinder, R_{L} = cP/2π, are open, and particles accelerated along them near the magnetic poles produce narrow beams of coherent radio emission. If the magnetic axis is inclined to the rotation axis, the beams sweep the sky like a lighthouse, and an observer in their path sees a pulse once per rotation. The radio emission mechanism itself is still not understood.

Since the discovery of the first pulsar by Jocelyn Bell and Antony Hewish in 1967, more than 3,500 pulsars have been catalogued, many recently by FAST in China and MeerKAT in South Africa. The Fermi telescope has found over 300 gamma-ray pulsars.

Spin-down

A pulsar's period P increases slowly, with derivative Ṗ, because the star loses rotational energy E = ½Iω² = 2π²I/P². The spin-down luminosity is Ė = −dE/dt = 4π²IṖ/P³. If the loss is due to magnetic dipole radiation, Ė ∝ B²ω⁴, so ω̇ ∝ −ω^{n} with braking index n = 3. Integrating from an initial period much shorter than the present one gives the characteristic age τ_{c} = P/(2Ṗ), and equating Ė with the dipole formula gives the surface field B_{s} ≈ 3.2 × 10¹⁵ (PṖ)^{1/2} T (often quoted as 3.2 × 10¹⁹ (PṖ)^{1/2} gauss). Measured braking indices of young pulsars are mostly between about 1 and 3, so the pure dipole picture is a simplification.

The P–Ṗ diagram plays the role for pulsars that the H–R diagram plays for stars. Ordinary pulsars (P ≈ 0.1–1 s, Ṗ ≈ 10⁻¹⁵–10⁻¹³) slow down over 10⁶–10⁷ years until radio emission stops at a "death line". Millisecond pulsars, with P ≈ 1.4–30 ms and Ṗ ≈ 10⁻²⁰–10⁻¹⁹, form a separate group with weak fields of 10⁴–10⁵ T and characteristic ages of billions of years. They are "recycled" pulsars, spun up by accretion from a companion in a low-mass X-ray binary, as confirmed by "transitional" systems that switch between the two states.

Glitches and the interior

Young pulsars occasionally spin up abruptly, by fractional amounts Δν/ν ≈ 10⁻⁹–10⁻⁵, followed by a slow recovery. The Vela pulsar glitches by about 10⁻⁶ roughly every three years. Glitches are attributed to the sudden transfer of angular momentum from a superfluid component in the inner crust or core, whose quantised vortices are pinned to the crustal lattice and then unpin.

Magnetars

A distinct class of neutron stars has slow spins (P ≈ 2–12 s) but very rapid spin-down, implying dipole fields of 10¹⁰–10¹¹ T (10¹⁴–10¹⁵ G), above the quantum critical field B_{Q} = m_{e}²c²/(eħ) = 4.4 × 10⁹ T at which the electron cyclotron energy equals its rest-mass energy. Their X-ray luminosities exceed their spin-down power, so they are powered by magnetic-field decay (Duncan and Thompson 1992); about 30 are known. On 27 December 2004 SGR 1806−20 emitted a giant flare that released about 2 × 10³⁹ J in a fraction of a second. On 28 April 2020 the Galactic magnetar SGR 1935+2154 produced a millisecond radio burst detected by CHIME and STARE2, the first fast radio burst traced to a known source and strong evidence that at least some extragalactic fast radio bursts come from magnetars.

Binary pulsars as relativistic laboratories

In a binary, a pulsar is a clock in orbit. Timing to microseconds over years gives the five Keplerian parameters (orbital period, projected semi-major axis, eccentricity, longitude and time of periastron) and, in relativistic systems, several "post-Keplerian" parameters that each depend on the two masses in a way specified by the theory of gravity: the advance of periastron ω̇, the time-dilation and gravitational-redshift term γ, the range and shape of the Shapiro delay, and the decay of the orbital period Ṗ_{b} caused by gravitational radiation. Two fix the masses; each further one is a test. The Hulse–Taylor binary PSR B1913+16 (discovered 1974; Case Study 3) provided the first evidence for gravitational waves. The double pulsar PSR J0737−3039A/B, discovered in 2003, the only system in which both neutron stars have been seen as pulsars, is the best laboratory: sixteen years of timing confirmed the general-relativistic prediction for orbital decay to 0.013 per cent (Kramer et al. 2021).

Pulsar timing arrays

A network of millisecond pulsars acts as a Galaxy-sized detector for gravitational waves with periods of years, which produce timing residuals correlated with the angular pattern of the Hellings–Downs curve. In June 2023 the NANOGrav, European, Parkes and Chinese pulsar timing arrays jointly reported evidence (at significances from roughly 2 to 4.6 standard deviations, depending on the array) for such a background at nanohertz frequencies. The most likely source is the population of supermassive black-hole binaries in galactic nuclei, though more exotic cosmological origins are not excluded.

✏️ Your Turn

(a) A magnetar has P = 5.0 s and Ṗ = 1.0 × 10⁻¹¹. Compute its spin-down luminosity, characteristic age and dipole field. Its X-ray luminosity is 10²⁸ W; what powers it? (b) A millisecond pulsar has P = 3.0 ms and Ṗ = 1.0 × 10⁻²⁰. Compute the same three quantities. (c) For the Vela pulsar, P = 0.0893 s and Ṗ = 1.25 × 10⁻¹³. Compute its characteristic age and compare it with the estimated age of the Vela supernova remnant, about 10,000–20,000 years.

Answers: (a) Ė = 4π² × 10³⁸ × 10⁻¹¹ / 125 = 3.2 × 10²⁶ W, roughly one solar luminosity. τ_{c} = 5 / (2 × 10⁻¹¹) = 2.5 × 10¹¹ s ≈ 7,900 years. B ≈ 3.2 × 10¹⁵ × (5 × 10⁻¹¹)^{1/2} = 2.3 × 10¹⁰ T (2.3 × 10¹⁴ G), about five times the quantum critical field. The X-ray luminosity exceeds Ė by a factor of about 30, so rotation cannot supply it; it must be drawn from the decay of the magnetic field. (b) Ė = 4π² × 10³⁸ × 10⁻²⁰ / (2.7 × 10⁻⁸) = 1.5 × 10²⁷ W. τ_{c} = 0.003 / (2 × 10⁻²⁰) = 1.5 × 10¹⁷ s ≈ 4.8 × 10⁹ years, comparable to the age of the Galactic disc; since the star was spun up by accretion, this is not a true age but an indication that spin-down since recycling has been very slow. B ≈ 3.2 × 10¹⁵ × (3 × 10⁻²³)^{1/2} = 1.8 × 10⁴ T (1.8 × 10⁸ G), some 10⁴ times weaker than an ordinary young pulsar. (c) τ_{c} = 0.0893 / (2.5 × 10⁻¹³) = 3.57 × 10¹¹ s ≈ 11,000 years, broadly consistent with the remnant; the agreement is only approximate because τ_{c} assumes n = 3 and a short initial period, and Vela's measured braking index is well below 3.

─────────────────────────────────
Lesson 4: General Relativity for Compact Objects
─────────────────────────────────

📌 Key idea of this section:

        ds² = −(1 − R_{s}/r) c²dt² + (1 − R_{s}/r)⁻¹ dr² + r²(dθ² + sin²θ dφ²)        R_{s} = 2GM/c²

The equivalence principle

General relativity rests on the observation that all bodies fall with the same acceleration in a gravitational field, whatever their composition. In a small, freely falling laboratory, gravity disappears locally and the laws of special relativity hold; gravity is therefore not a force in the usual sense but a property of spacetime geometry, and freely falling bodies follow geodesics, the straightest possible paths through curved spacetime. The weak equivalence principle has been tested by torsion balances (the Eötvös–Washington experiments) to parts in 10¹³ and by the MICROSCOPE satellite, whose final 2022 result shows that titanium and platinum fall at the same rate to about one part in 10¹⁵. Einstein's field equations, G_{μν} = (8πG/c⁴) T_{μν}, relate the curvature of spacetime (the Einstein tensor G_{μν}) to its energy and momentum content (the stress–energy tensor T_{μν}).

An immediate consequence of the equivalence principle, before any field equations are solved, is that clocks run at different rates at different gravitational potentials. In a weak field, a photon climbing a height h loses fractional frequency Δν/ν = gh/c², or more generally ΔΦ/c². Robert Pound and Glen Rebka measured it in 1959–1960 with the Mössbauer effect over the 22.5 m Jefferson Laboratory tower at Harvard, to about 10 per cent (later 1 per cent with Joseph Snider). Gravity Probe A (1976), a hydrogen maser launched to 10,000 km, confirmed it to about 1 part in 10⁴.

The Schwarzschild solution

Karl Schwarzschild found the exact solution for the vacuum outside a spherical mass in late 1915, weeks after Einstein's final field equations, while serving in the German army on the Russian front; it was published in 1916, and he died that May. The line element is shown in the key idea, where t is the time measured by a distant observer and r is defined so that a sphere at r has area 4πr². By Birkhoff's theorem it describes the exterior of any spherical body, static or collapsing, as well as a non-rotating black hole.

Two effects follow directly. First, a static clock at radius r runs slow relative to a distant one, dτ/dt = (1 − R_{s}/r)^{1/2}, and light escaping from r to infinity is redshifted by 1 + z = (1 − R_{s}/r)^{−1/2}. Second, orbits are modified. For a test particle with energy E and angular momentum L per unit mass, the radial motion obeys an effective potential

        V_{eff}(r) = −GM/r + L²/(2r²) − GML²/(c²r³)

The last term, absent in Newtonian gravity, causes the perihelion of a bound orbit to advance by Δφ = 6πGM/[c²a(1 − e²)] per orbit, and makes the potential turn over at small radius, so that orbits close to a black hole either plunge or become unstable (Lesson 5).

Classical tests in the Solar System

The three classical tests confirmed general relativity in the weak field, where GM/(rc²) ≪ 1. The anomalous advance of Mercury's perihelion, about 43 arcseconds per century beyond planetary perturbations, had been identified by Urbain Le Verrier in 1859 and was explained by Einstein in November 1915. The deflection of starlight grazing the Sun, 4GM☉/(c²R☉) = 1.75″, twice the value a Newtonian corpuscle argument gives, was measured by the eclipse expeditions led by Arthur Eddington and Frank Dyson in 1919, though with errors of order 20–30 per cent that were much debated; very-long-baseline radio interferometry now confirms it to about 0.01 per cent. The Shapiro delay of radio signals passing the Sun, measured with Cassini in 2002, confirmed the post-Newtonian parameter γ = 1 to about 2 parts in 10⁵.

From weak to strong fields

Solar System tests probe GM/(rc²) ~ 10⁻⁶–10⁻⁸. Compact objects reach GM/(rc²) ~ 0.2 for neutron stars and 0.5 at a black-hole horizon. Binary pulsars (Lesson 3) test the radiative and strong-self-gravity aspects of the theory; stellar orbits around Sagittarius A* (Lesson 9) probe GM/(rc²) ~ 10⁻⁴ around a supermassive object; gravitational waves from mergers (Lesson 10) and horizon-scale imaging (Case Studies) probe the strong, dynamical regime. No confirmed deviation from general relativity has been found in any of them, though the theory must fail at the Planck scale, ℓ_{P} = (Għ/c³)^{1/2} ≈ 1.6 × 10⁻³⁵ m.

✏️ Your Turn

(a) Compute the fractional frequency shift in the Pound–Rebka experiment (h = 22.5 m). (b) A GPS satellite orbits at r = 26,560 km. Using only the Earth's monopole potential (GM_{⊕} = 3.986 × 10¹⁴ m³ s⁻², R_{⊕} = 6,371 km), compute the gravitational and the velocity (special-relativistic) clock-rate offsets in microseconds per day relative to a clock on the ground, ignoring the Earth's rotation, and the net drift. What ranging error would accumulate in one day if it were not corrected? (c) Verify Mercury's relativistic perihelion advance of 43″ per century (a = 5.791 × 10¹⁰ m, e = 0.2056, orbital period 87.97 days).

Answers: (a) Δν/ν = gh/c² = 9.81 × 22.5 / (8.988 × 10¹⁶) = 2.46 × 10⁻¹⁵. (b) Gravitational: ΔΦ/c² = GM_{⊕}(1/R_{⊕} − 1/r)/c² = 3.986 × 10¹⁴ × (1.570 × 10⁻⁷ − 3.765 × 10⁻⁸) / 8.988 × 10¹⁶ = 5.29 × 10⁻¹⁰, or +45.7 μs per day (the satellite clock runs fast). Velocity: v = √(GM_{⊕}/r) = 3.87 km s⁻¹, and v²/(2c²) = 8.35 × 10⁻¹¹, or −7.2 μs per day. Net: about +38.5 μs per day; light travels 11.5 km in that time, so uncorrected positions would degrade by kilometres per day. In practice the satellite clocks are deliberately set slightly slow before launch, and a small correction is applied for orbital eccentricity. (c) Δφ = 6πGM☉/[c²a(1 − e²)] = 6π × 1.327 × 10²⁰ / (8.988 × 10¹⁶ × 5.791 × 10¹⁰ × 0.9577) = 5.02 × 10⁻⁷ rad per orbit. A century contains 36,525/87.97 = 415.2 orbits, giving 2.084 × 10⁻⁴ rad = 43.0″ per century.

─────────────────────────────────
Lesson 5: Schwarzschild Black Holes — Horizon, Photon Sphere and ISCO
─────────────────────────────────

📌 Key idea of this section:

        r_{H} = 2GM/c²     r_{ph} = 3GM/c²     r_{ISCO} = 6GM/c²     b_{c} = √27 GM/c²     η_{ISCO} = 1 − √(8/9) ≈ 5.7 %

The event horizon

At r = R_{s} the Schwarzschild metric's time coefficient vanishes and its radial coefficient diverges. This is not a physical singularity: the curvature there is finite, and coordinate systems such as those of Arthur Eddington (1924) and David Finkelstein (1958), or Martin Kruskal and George Szekeres (1960), are perfectly regular across it. Inside R_{s}, the coordinate r becomes timelike: decreasing r is as inevitable as the passage of time outside, and every future-directed path, including that of light, ends at r = 0, where the curvature does diverge. The event horizon is the boundary of the region from which no signal can reach distant observers. A freely falling observer notices nothing special at the horizon; a distant one sees the infalling body's signals redshift and fade within a few times GM/c³. The maximum proper time from horizon to singularity, for a body falling from rest at the horizon, is πGM/c³: about 0.15 ms for a 10 M☉ black hole and about a minute for Sagittarius A*.

The idea of a "dark star" goes back to John Michell (1784) and Pierre-Simon Laplace (1796), but the relativistic picture took decades to accept. J. Robert Oppenheimer and Hartland Snyder showed in 1939 that a collapsing pressure-free sphere crosses its horizon and is cut off from the outside; Roger Penrose proved in 1965, using the concept of a trapped surface, that once a trapped surface forms a singularity is inevitable, without any assumption of symmetry. This singularity theorem earned half of the 2020 Nobel Prize in Physics.

Photon orbits and the shadow

For light, the effective potential has a maximum at r = 3GM/c² = 1.5R_{s}: the photon sphere, where light can travel on unstable circular orbits. A photon from infinity is captured if its impact parameter b is less than b_{c} = √27 GM/c² ≈ 5.20 GM/c². A black hole silhouetted against surrounding emission therefore presents a dark "shadow" of angular diameter 2b_{c}/D ≈ 10.4 GM/(c²D), surrounded by a thin "photon ring" made of light that has orbited near the photon sphere. Spin changes the shadow diameter by less than about 4 per cent, making it a robust measure of mass-to-distance ratio. The Event Horizon Telescope images (Case Studies 7 and 8) show this structure, lit by hot plasma lensed into a ring.

Circular orbits and the ISCO

For massive particles the effective potential has both a minimum (stable circular orbit) and a maximum (unstable circular orbit) only if L is large enough. As L decreases the two merge, at r = 6GM/c² = 3R_{s}, the innermost stable circular orbit or ISCO. Inside it, circular orbits are unstable and gas plunges into the hole on roughly a dynamical time. A particle on the ISCO has specific energy E/(mc²) = √(8/9) ≈ 0.943, so a particle that spirals slowly in through a sequence of circular orbits, radiating away energy, can release 1 − √(8/9) ≈ 5.7 per cent of its rest-mass energy before plunging: about eight times the efficiency of hydrogen fusion (0.7 per cent). The orbital frequency at the ISCO, f = c³/(2π · 6^{3/2} GM) ≈ 2.2 kHz (M☉/M), sets the maximum frequency of quasi-periodic variability expected from the inner disc and the frequency at which a binary inspiral ends (Lesson 10).

Tidal forces

The tidal acceleration across a body of length ℓ at radius r is about 2GMℓ/r³. At the horizon of a stellar black hole it is enormous: for 10 M☉, R_{s} = 29.5 km and the stretching across a 2 m body is of order 10⁸ m s⁻², so an infalling human, or star, is torn apart ("spaghettified") well outside the horizon. Because R_{s} ∝ M, the tidal acceleration at the horizon scales as M⁻²; for Sagittarius A* it is about a thousandth of a metre per second squared over 2 m, and an observer could cross the horizon intact. The same scaling explains tidal disruption events: a Sun-like star is torn apart at the tidal radius r_{t} ≈ R_{*}(M/M_{*})^{1/3}, which lies outside the horizon only for black holes below about 10⁸ M☉. Above that mass, Sun-like stars are swallowed whole. Optical surveys now find dozens of tidal disruption flares per year.

Is it really a horizon?

The case for horizons rests on several arguments. Compact objects above about 3 M☉ cannot be neutron stars if general relativity and causality hold. Quiescent accreting black holes are far fainter than accreting neutron stars, consistent with energy being advected through a horizon (Narayan, Garcia and McClintock 1997), and they never show the thermonuclear X-ray bursts of matter striking a surface. Gravitational-wave ringdowns and shadow sizes agree with the Kerr metric. Exotic alternatives (boson stars, gravastars) are not excluded in every form, but none is required.

✏️ Your Turn

(a) Compute the predicted shadow angular diameter 2√27 GM/(c²D) for M87* (M = 6.5 × 10⁹ M☉, D = 16.8 Mpc) and Sagittarius A* (M = 4.0 × 10⁶ M☉, D = 8.18 kpc) in microarcseconds. (b) Compute the ISCO orbital period for a non-spinning black hole of 4.3 × 10⁶ M☉ and of 6.5 × 10⁹ M☉. (c) Compute the tidal acceleration across 2 m at the horizon of a 10 M☉ and a 4.3 × 10⁶ M☉ black hole.

Answers: (a) For M87*, GM/c² = 9.60 × 10¹² m (about 64 au), and D = 5.18 × 10²³ m, so 2√27 × 9.60 × 10¹² / 5.18 × 10²³ = 1.92 × 10⁻¹⁰ rad = 39.7 μas. For Sagittarius A*, GM/c² = 5.91 × 10⁹ m and D = 2.52 × 10²⁰ m, giving 2.43 × 10⁻¹⁰ rad = 50.2 μas. The EHT measured emission rings of 42 ± 3 μas and 51.8 ± 2.3 μas; the ring is expected to be slightly larger than the shadow edge, by an amount calibrated with simulations. (b) The period is 2π · 6^{3/2} GM/c³ = 92.3 GM/c³. For 4.3 × 10⁶ M☉, GM/c³ = 21.2 s and the period is 1,960 s ≈ 33 minutes, comparable to the timescales of flares from Sagittarius A* and of the orbiting hot spots seen by GRAVITY in 2018. For 6.5 × 10⁹ M☉, GM/c³ = 32,000 s and the period is about 34 days. (c) Δa = 2GMℓ/R_{s}³. For 10 M☉, R_{s} = 2.95 × 10⁴ m and Δa = 2 × 1.33 × 10²¹ × 2 / 2.57 × 10¹³ ≈ 2.1 × 10⁸ m s⁻², twenty million times the Earth's surface gravity. For 4.3 × 10⁶ M☉, R_{s} = 1.27 × 10¹⁰ m and Δa ≈ 1.1 × 10⁻³ m s⁻², imperceptible.

─────────────────────────────────
Lesson 6: Rotating Black Holes — Kerr Geometry, Ergosphere and No Hair
─────────────────────────────────

📌 Key idea of this section:

        a_{*} = cJ/(GM²) ≤ 1        r_{±} = (GM/c²)[1 ± √(1 − a_{*}²)]        M_{irr} = M √([1 + √(1 − a_{*}²)] / 2)

The Kerr solution

Astrophysical black holes form from rotating stars and grow by accreting gas with angular momentum, so they spin. Roy Kerr found the exact solution for a rotating black hole in 1963. In Boyer–Lindquist coordinates and geometric units (G = c = 1), with a = J/M,

        ds² = −(1 − 2Mr/Σ) dt² − (4Mar sin²θ/Σ) dt dφ + (Σ/Δ) dr² + Σ dθ² + (r² + a² + 2Ma²r sin²θ/Σ) sin²θ dφ²
        Σ = r² + a² cos²θ        Δ = r² − 2Mr + a²

The dimensionless spin a_{*} = cJ/(GM²) runs from 0 (Schwarzschild) to 1 (an "extremal" hole). The horizons lie where Δ = 0, at r_{±} given in the key idea; the outer one, r_{+}, is the event horizon, shrinking from 2GM/c² at a_{*} = 0 to GM/c² at a_{*} = 1. For a_{*} > 1 there would be no horizon and a naked singularity, which the cosmic censorship conjecture (Penrose 1969) asserts nature does not produce from realistic collapse.

Frame dragging and the ergosphere

The off-diagonal dt dφ term means that a rotating mass drags spacetime around with it: a locally non-rotating observer near the hole has angular velocity ω = −g_{tφ}/g_{φφ} relative to distant stars. Around the Earth, Gravity Probe B measured this Lense–Thirring effect as 37.2 ± 7.2 milliarcseconds per year against a predicted 39.2 (Everitt et al. 2011). Close to a Kerr black hole the dragging is so strong that inside the static limit, r_{E} = (GM/c²)[1 + √(1 − a_{*}² cos²θ)], no observer can remain at rest relative to the distant stars: everything must co-rotate. The region between the static limit and the horizon, which reaches 2GM/c² at the equator and touches the horizon at the poles, is the ergosphere. The horizon rotates with angular velocity Ω_{H} = a_{*}c³ / (2GM[1 + √(1 − a_{*}²)]).

Extracting rotational energy

Within the ergosphere, orbits with negative total energy (as measured from infinity) exist. Penrose showed in 1969 that a particle splitting in the ergosphere, one fragment falling in on a negative-energy orbit, lets the other escape with more energy than the original, at the cost of the hole's spin. The limit on such extraction comes from the area theorem proved by Stephen Hawking in 1971: in any classical process the horizon area A = 8π(GM/c²)² [1 + √(1 − a_{*}²)] cannot decrease. Demetrios Christodoulou (1970) defined the irreducible mass M_{irr} (key idea), which cannot decrease; the extractable rotational energy is (M − M_{irr})c², up to 1 − 1/√2 ≈ 29 per cent of the mass of an extremal hole. In astrophysics the relevant mechanism is electromagnetic: magnetic field lines threading the horizon, held there by an accretion disc, are twisted by frame dragging and carry away energy as Poynting flux (Blandford and Znajek 1977). This is the leading explanation for the most powerful jets; general-relativistic magnetohydrodynamic (GRMHD) simulations show it can exceed the accretion power in "magnetically arrested" discs.

Orbits and efficiency

Spin moves the ISCO for prograde orbits inwards, from 6GM/c² at a_{*} = 0 to 4.23 at a_{*} = 0.5, 2.32 at 0.9 and GM/c² at a_{*} = 1; for retrograde orbits it moves outwards to 9GM/c². The radiative efficiency of a thin disc, η = 1 − E_{ISCO}, rises correspondingly:

        a_{*}        r_{ISCO} (GM/c²)     η
        0            6.00                5.7 %
        0.5          4.23                8.2 %
        0.9          2.32               15.6 %
        0.998        1.24               32 %
        1            1.00               42 %

Kip Thorne showed in 1974 that capture of disc photons limits spin-up to a_{*} ≈ 0.998. James Bardeen showed in 1970 that a Schwarzschild hole accreting from a prograde thin disc reaches maximal spin once its mass has grown by a factor of √6 ≈ 2.4.

Measuring spin

Spin is measured in two main ways in X-ray binaries and active nuclei. Continuum fitting models the disc's thermal X-ray spectrum, assuming its inner edge lies at the ISCO; reflection spectroscopy models the iron Kα line near 6.4 keV, broadened and skewed by relativistic effects (first clearly seen in MCG−6-30-15 by Tanaka et al. 1995). Many X-ray binaries appear to spin rapidly, but the two methods do not always agree, and gravitational-wave measurements mostly find low effective spins for merging black holes, perhaps reflecting different formation channels.

No hair

The uniqueness theorems of Werner Israel (1967), Brandon Carter (1971), Hawking (1972) and David Robinson (1975) established that a stationary black hole in vacuum general relativity is described completely by three numbers: mass, angular momentum and electric charge (the Kerr–Newman family). Astrophysical black holes are expected to be essentially uncharged, since any net charge would be neutralised rapidly by surrounding plasma, so in practice they are Kerr black holes. A testable consequence is that all multipole moments are fixed by M and a; for example, the mass quadrupole is Q = −a²M (geometric units). Perturbed black holes ring down at a spectrum of quasi-normal-mode frequencies that depends only on M and a_{*}; measuring two or more modes in a gravitational-wave ringdown is a direct test of the theorem ("black-hole spectroscopy"), first attempted for GW150914 and with greater precision for later, louder events.

✏️ Your Turn

(a) Compute the outer horizon radius, in units of GM/c², and the irreducible mass of a black hole of 10 M☉ with a_{*} = 0.9. How much energy could in principle be extracted from it? (b) Compute the radiative efficiency of accretion onto an extremal (a_{*} = 1) Kerr black hole, given that E_{ISCO}/(mc²) = 1/√3, and compare it with the Schwarzschild value. (c) Compute the angular frequency of the horizon of the 10 M☉, a_{*} = 0.9 black hole and the corresponding rotation frequency in hertz.

Answers: (a) r_{+} = 1 + √(1 − 0.81) = 1 + 0.436 = 1.44 GM/c², or 21.2 km for 10 M☉ (compared with 29.5 km without spin). M_{irr} = 10 × √[(1 + 0.436)/2] = 10 × 0.847 = 8.47 M☉, so the extractable rotational energy is 1.53 M☉c² ≈ 2.7 × 10⁴⁷ J, about 3,000 times the kinetic energy of a typical supernova explosion (of order 10⁴⁴ J). (b) η = 1 − 1/√3 = 0.423, or 42 per cent, about seven times the Schwarzschild 5.7 per cent and sixty times hydrogen fusion. In practice the Thorne limit a_{*} = 0.998 gives η ≈ 32 per cent, and magnetic stresses at the ISCO can modify these numbers. (c) Ω_{H} = 0.9 × (2.998 × 10⁸)³ / [2 × 6.674 × 10⁻¹¹ × 1.989 × 10³¹ × 1.436] = 6.4 × 10³ rad s⁻¹, or about 1,000 Hz: the horizon of a stellar black hole spins at kilohertz rates, comparable to the fastest neutron stars.

─────────────────────────────────
Lesson 7: Accretion, the Eddington Limit and X-ray Binaries
─────────────────────────────────

📌 Key idea of this section:

        L = η Ṁ c²        L_{Edd} = 4πGMm_{p}c / σ_{T} ≈ 1.26 × 10³¹ W (M / M☉) ≈ 3.3 × 10⁴ L☉ (M / M☉)

Accretion as a power source

Gas falling onto a compact object converts gravitational potential energy into heat and radiation. The luminosity is L = ηṀc², where Ṁ is the accretion rate and the efficiency η is of order GM/(Rc²) for accretion onto a surface: about 10⁻⁴ for a white dwarf, about 0.1–0.2 for a neutron star, and 0.057–0.42 for a black hole depending on spin (Lesson 6).

The Eddington limit

Radiation exerts a force on the accreting plasma. For fully ionised hydrogen, electrons scatter photons with the Thomson cross-section σ_{T} and are coupled electrostatically to the protons, which provide the gravity. Equating the outward radiation force Lσ_{T}/(4πr²c) on each electron with the inward gravitational force GMm_{p}/r² on each proton gives the Eddington luminosity in the key idea, independent of radius. A source in steady spherical accretion cannot exceed it, which provides a lower limit to the mass of a luminous object, M > L/(1.26 × 10³¹ W) M☉. The corresponding Eddington accretion rate is Ṁ_{Edd} = L_{Edd}/(ηc²) ≈ 2.2 × 10⁻⁸ M☉ yr⁻¹ (M/M☉) for η = 0.1. The limit can be exceeded in non-spherical geometries. NuSTAR's discovery of pulsations from the ultraluminous X-ray source M82 X-2 (Bachetti et al. 2014) showed a neutron star radiating at over a hundred times its Eddington luminosity.

Accretion discs

Gas with angular momentum cannot fall directly inward; it settles into a disc in which it orbits at nearly the Keplerian speed and drifts slowly inwards as angular momentum is transported outwards. Nikolai Shakura and Rashid Sunyaev (1973) parametrised the turbulent stress as α times the pressure (α ≈ 0.01–0.1), Igor Novikov and Kip Thorne (1973) gave the relativistic version, and Steven Balbus and John Hawley (1991) identified the turbulence as the magnetorotational instability. In a steady, geometrically thin, optically thick disc, each annulus radiates locally the energy released by the viscous torque:

        σT(r)⁴ = (3GMṀ / 8πr³) [1 − (r_{in}/r)^{1/2}]

The temperature peaks just outside the inner edge, at r = (49/36) r_{in}, and scales as T_{max} ∝ (Ṁ/M²)^{1/4} ∝ (L/L_{Edd})^{1/4} M^{−1/4}. Discs around stellar-mass black holes therefore radiate thermal X-rays (kT ≈ 0.5–2 keV), while those around supermassive black holes radiate in the ultraviolet, producing the "big blue bump" in quasar spectra. At low accretion rates, below roughly one per cent of Eddington, the gas cannot cool efficiently and the flow becomes hot, geometrically thick and radiatively inefficient: an advection-dominated or radiatively inefficient accretion flow (Narayan and Yi 1994). This mode describes Sagittarius A* and M87*, which radiate far less than their gas supply would suggest.

X-ray binaries

In an X-ray binary a neutron star or black hole accretes from a companion star. In high-mass systems it feeds on an O or B star's wind (as in Cygnus X-1); in low-mass systems a small star overflows its Roche lobe, and most are transients that brighten by factors of 10⁶ or more in disc-instability outbursts.

The black-hole case relies on dynamics. Spectroscopy of the companion gives its orbital period P and radial-velocity semi-amplitude K, from which the mass function follows:

        f(M) = PK³ / (2πG) = M_{X}³ sin³i / (M_{X} + M_{*})²

The mass function is a strict lower limit on the compact object's mass M_{X}. When it exceeds about 3 M☉, the compact object cannot be a neutron star whatever the inclination or companion mass. A0620−00 (a 1975 X-ray nova in Monoceros) was the first case where the mass function itself, about 3 M☉ (McClintock and Remillard 1986), was decisive. About 20–25 black holes in X-ray binaries now have dynamical masses, mostly 5–15 M☉, with about 50 further candidates; Cygnus X-1 at about 21 M☉ is among the heaviest (Case Study 1). Gaia astrometry has added dormant black holes in wide, non-interacting binaries: Gaia BH1 (about 10 M☉, 2022), BH2 (about 9 M☉, 2023) and BH3 (about 33 M☉, 2024).

States, jets and variability

Accreting black holes cycle through distinct states during outbursts. In the hard state a power law from a hot corona dominates and a steady radio jet is present; in the soft state the thermal disc dominates and the jet switches off; transitions bring discrete, sometimes apparently superluminal ejections, first seen in GRS 1915+105 (Mirabel and Rodríguez 1994). These "microquasars" are scaled-down analogues of radio galaxies, varying in days rather than millennia.

✏️ Your Turn

(a) Compute the Eddington luminosity and the Eddington accretion rate (η = 0.1) for a 10 M☉ black hole, in watts, kg s⁻¹ and M☉ yr⁻¹. (b) Using the thin-disc formula with r_{in} = 6GM/c² and η = 0.057, estimate the peak disc temperature for a 10 M☉ and a 10⁸ M☉ black hole, each accreting at 10 per cent of the Eddington luminosity. (c) The X-ray nova A0620−00 has an orbital period of 7.75 hours and K = 457 km s⁻¹. Compute its mass function and draw a conclusion.

Answers: (a) L_{Edd} = 4π × 6.674 × 10⁻¹¹ × 1.989 × 10³¹ × 1.673 × 10⁻²⁷ × 2.998 × 10⁸ / 6.652 × 10⁻²⁹ = 1.26 × 10³² W. Ṁ_{Edd} = L_{Edd}/(0.1c²) = 1.26 × 10³² / 8.99 × 10¹⁵ = 1.4 × 10¹⁶ kg s⁻¹, or 2.2 × 10⁻⁷ M☉ yr⁻¹. (b) For 10 M☉, Ṁ = 0.1 × 1.26 × 10³² / (0.057 c²) = 2.5 × 10¹⁵ kg s⁻¹ and r_{in} = 88.6 km. At r = 1.36 r_{in} the formula gives T_{max} ≈ 4.9 × 10⁶ K, kT ≈ 0.4 keV; at higher Eddington fractions, and with the spectral hardening caused by electron scattering in the disc atmosphere (colour correction factor about 1.7), observed temperatures reach about 1 keV. For 10⁸ M☉, T scales as M^{−1/4} at fixed Eddington fraction, giving 4.9 × 10⁶ × (10⁷)^{−1/4} ≈ 8.6 × 10⁴ K, peaking in the far ultraviolet. (c) f(M) = PK³/(2πG) = 27,900 s × (4.57 × 10⁵ m s⁻¹)³ / (2π × 6.674 × 10⁻¹¹) = 6.3 × 10³⁰ kg ≈ 3.2 M☉. Since the true mass exceeds the mass function, the compact object is heavier than 3 M☉, above any plausible neutron-star maximum: it is a black hole. Including the inclination and companion mass, modern estimates are about 6–7 M☉.

─────────────────────────────────
Lesson 8: Active Galactic Nuclei, Quasars and Relativistic Jets
─────────────────────────────────

📌 Key idea of this section:

        β_{app} = β sin θ / (1 − β cos θ) ≤ γβ        δ = 1 / [γ(1 − β cos θ)]        M_{BH} = f R_{BLR} (Δv)² / G

The AGN zoo

About one to ten per cent of galaxies, depending on the luminosity threshold, host an active galactic nucleus whose emission does not come from stars. Carl Seyfert described in 1943 spiral galaxies with bright nuclei and broad emission lines. In 1963 Maarten Schmidt identified the optical counterpart of 3C 273 as a star-like object at redshift 0.158 (Case Study 2): the first quasar, a nucleus outshining its entire host galaxy. Today AGN are classified by luminosity (low-luminosity AGN, Seyferts and quasars, spanning more than six orders of magnitude), by the presence of broad lines (type 1) or only narrow lines (type 2), and by radio loudness: roughly ten per cent are radio-loud, with powerful jets.

The unified model (Antonucci 1993; Urry and Padovani 1995) attributes much of this diversity to orientation. Around the black hole, an accretion disc emits the optical-ultraviolet continuum and a corona the X-rays; clouds within light-days to light-months produce broad lines and slower gas out to hundreds of parsecs narrow lines; a dusty torus hides the broad-line region from edge-on viewers (type 2). Where a jet is present and points nearly towards us, its Doppler-boosted emission dominates and we see a blazar. Unification is incomplete: "changing-look" AGN that switch type within years show that some differences reflect real changes in accretion.

Weighing AGN black holes

In the broad-line region the gas is assumed to be virialised. The radius R_{BLR} is measured by reverberation mapping (Blandford and McKee 1982): the broad lines respond to changes in the continuum after a delay τ = R_{BLR}/c, typically days to months. The line width gives the velocity dispersion, and M_{BH} = fR_{BLR}(Δv)²/G, where the dimensionless factor f (of order unity) encodes the unknown geometry and is calibrated against the M–σ relation (Lesson 9). The resulting radius–luminosity relation, R_{BLR} ∝ L^{1/2}, allows single-spectrum mass estimates for tens of thousands of quasars, uncertain by factors of two to three. In 2018 the GRAVITY interferometer spatially resolved the broad-line region of 3C 273 itself, giving a mass of about 3 × 10⁸ M☉.

Relativistic jets

Jets are collimated outflows of magnetised plasma moving at bulk Lorentz factors γ ≈ 2–50, launched within tens of gravitational radii of the black hole, probably by the Blandford–Znajek process, and extending in some radio galaxies to hundreds of kiloparsecs. Two relativistic effects dominate their appearance. First, a blob moving at speed βc at angle θ to the line of sight appears to move across the sky at β_{app}c, as in the key idea, because it nearly keeps pace with its own light. For β close to 1 and small θ, β_{app} can greatly exceed 1: superluminal motion, predicted by Martin Rees in 1966 and observed with very-long-baseline interferometry in 3C 279 and 3C 273 from 1971. Second, emission is Doppler boosted by a factor δ^{p}, where δ is the Doppler factor and p ≈ 2–4, so approaching jets are greatly brightened and receding ones dimmed; this explains why many jets appear one-sided.

Feedback from jets is now recognised as a central process in galaxy evolution. Chandra images of clusters such as Perseus show cavities inflated by radio lobes, with powers of 10³⁵–10³⁸ W, enough to offset the cooling of the hot gas.

Quasar demographics

The space density of luminous quasars rose by a factor of about a hundred from the present to a peak at redshifts z ≈ 2–3 (a "quasar epoch" roughly 10–11 billion years ago), broadly tracking the cosmic star-formation history. Andrzej Sołtan argued in 1982 that the integrated light of quasars, divided by ηc², gives the mass density accreted onto black holes; comparing this with the mass density of black holes in nearby galaxies shows that most supermassive black-hole mass was assembled by radiatively efficient accretion during luminous phases, with η ≈ 0.1. The most distant known quasars lie at z ≈ 7.5–7.6, less than 700 million years after the Big Bang, and already host black holes of about 10⁹ M☉ (Bañados et al. 2018; Wang et al. 2021). JWST has since found broad-line AGN at z ≈ 4–10, including debated compact "little red dots", and Chandra detected X-rays from a black hole in UHZ1 at z ≈ 10 (Bogdán et al. 2024).

✏️ Your Turn

(a) A jet component moves at β = 0.99. Compute γ, the maximum apparent transverse speed and the viewing angle at which it occurs. What are β_{app} and δ at θ = 10°? (b) 3C 273 has a bolometric luminosity of roughly 4 × 10³⁹ W. Find the minimum black-hole mass consistent with the Eddington limit. (c) Use the Hubble law with H₀ = 70 km s⁻¹ Mpc⁻¹ to estimate the distance of 3C 273 (z = 0.158), and say why this is only approximate.

Answers: (a) γ = (1 − 0.99²)^{−1/2} = 7.09. Maximising β sin θ/(1 − β cos θ) gives cos θ = β, θ = 8.1°, and β_{app,max} = γβ = 7.0: the component appears to move at seven times the speed of light. At θ = 10°, β_{app} = 0.99 × 0.1736/(1 − 0.99 × 0.9848) = 6.9 and δ = 1/[7.09 × (1 − 0.975)] = 5.6, so with p = 3 the emission is boosted by a factor of about 180. (b) M > L/L_{Edd,☉} = 4 × 10³⁹ / 1.26 × 10³¹ = 3.2 × 10⁸ M☉, consistent with dynamical estimates of a few × 10⁸ M☉ and implying it radiates near its Eddington limit. The luminosity is about 10¹³ L☉. (c) D ≈ cz/H₀ = 0.158 × 299,800 / 70 ≈ 680 Mpc, about 2.2 billion light-years. At z = 0.16 the linear Hubble law is accurate only to about 10 per cent; a full cosmological calculation gives a luminosity distance of about 750 Mpc and a light-travel time of about 2 billion years, the exact values depending on the adopted H₀ (itself uncertain by several per cent, the "Hubble tension").

─────────────────────────────────
Lesson 9: Supermassive Black Holes, Sagittarius A* and Galaxy Co-evolution
─────────────────────────────────

📌 Key idea of this section:

        M_{BH} ≈ 3.1 × 10⁸ M☉ (σ / 200 km s⁻¹)^{4.4}   (scatter ≈ 0.3 dex)        M_{Sgr A*} ≈ 4.2–4.3 × 10⁶ M☉

Dynamical masses

Supermassive black holes of 10⁶ to about 10¹⁰ M☉ are found in the centres of essentially all massive galaxies. A black hole dominates the gravitational potential inside its sphere of influence, r_{inf} = GM_{BH}/σ², where σ is the stellar velocity dispersion of the surrounding bulge; for M_{BH} = 10⁸ M☉ and σ = 200 km s⁻¹ this is about 11 pc, which subtends less than a tenth of an arcsecond beyond about 20 Mpc. Masses are therefore measured by stellar dynamics (orbit-superposition models fitted to integral-field spectra), gas dynamics (Keplerian rotation of nuclear gas discs, including molecular gas mapped by ALMA), water-maser discs (NGC 4258, whose maser disc gives M = 4 × 10⁷ M☉ and a geometric distance accurate to about 1.5 per cent, used to calibrate the cosmic distance scale), reverberation mapping (Lesson 8), and, for two objects, horizon-scale imaging. The most massive measured black holes, in brightest cluster galaxies such as Holmberg 15A, reach a few × 10¹⁰ M☉.

Sagittarius A*

The compact radio source Sagittarius A* was discovered by Bruce Balick and Robert Brown in 1974 with the National Radio Astronomy Observatory interferometer at Green Bank. From the 1990s groups led by Reinhard Genzel (Max Planck Institute for Extraterrestrial Physics, with ESO telescopes) and Andrea Ghez (UCLA, with Keck) tracked stars around it in the near-infrared. Velocities rose towards Sgr A* as r^{−1/2}, as expected around a point mass, and by 2002–2003 both groups had followed the star S2 (S0-2) through pericentre (Case Study 4). Genzel and Ghez shared half of the 2020 Nobel Prize in Physics.

The modern values from the GRAVITY interferometer at the VLT are M ≈ 4.15–4.30 × 10⁶ M☉ and a distance R₀ ≈ 8.18–8.28 kpc, with statistical uncertainties now below about one per cent; the Keck group finds slightly lower values (about 4.0 × 10⁶ M☉ at 7.9–8.0 kpc), the mass and distance being strongly correlated in the fits. The radio source itself barely moves (Reid and Brunthaler 2020), so much of the mass must be attached to it. Sgr A* is extraordinarily dim, with a bolometric luminosity of order 10²⁹ W, about 10⁻⁹ of its Eddington luminosity, even though the hot gas around it would supply about 10⁻⁵ M☉ yr⁻¹ at the Bondi radius; most of this gas never reaches the horizon, being lost in outflows.

The M–σ relation

In 2000 Laura Ferrarese and David Merritt, and independently Karl Gebhardt and collaborators, found that black-hole mass correlates tightly with the velocity dispersion of the host bulge. In the compilation of John Kormendy and Luis Ho (2013) for classical bulges and elliptical galaxies, M_{BH} = 0.309 × 10⁹ M☉ (σ/200 km s⁻¹)^{4.38}, with an intrinsic scatter of about 0.3 dex, and the black hole contains about 0.5 per cent of the bulge stellar mass. Pseudobulges and bulgeless discs, including the Milky Way, generally lie below the relation. The correlation is surprising because the bulge extends far beyond the black hole's influence. It suggests co-evolution: either feedback from the growing black hole regulates star formation in its host (quasar-driven winds in gas-rich mergers, or kinetic jet feedback in massive haloes), or both grow from a common reservoir and the correlation is partly statistical, built up through repeated mergers. Cosmological simulations need such feedback to stop massive galaxies forming too many stars.

Growth and seeds

A black hole accreting at the Eddington rate with radiative efficiency η grows exponentially with e-folding (Salpeter) time t_{S} = [η/(1 − η)] σ_{T}c/(4πGm_{p}) ≈ 50 million years for η = 0.1. Quasars of 10⁹ M☉ at z ≈ 7.5 therefore pose a timing problem: growing from a 100 M☉ stellar seed requires sixteen e-folds, about 800 million years of continuous Eddington-limited accretion, longer than the age of the Universe at that redshift. Proposed solutions include heavy seeds of 10⁴–10⁶ M☉ formed by direct collapse of pristine gas clouds, runaway mergers in dense star clusters, or episodes of super-Eddington growth. JWST's discovery of abundant AGN at z > 5, apparently with black holes overmassive relative to their hosts, has sharpened rather than settled this question.

Binary supermassive black holes

Galaxy mergers should bring black holes together. Dynamical friction and stellar encounters shrink the binary until, at 10⁻³–10⁻² pc, gravitational radiation drives coalescence. Whether they bridge the "final parsec" quickly enough is a long-standing question; the 2023 pulsar-timing background suggests they do. The Laser Interferometer Space Antenna (LISA), adopted by ESA in 2024 for launch in the mid-2030s, will detect mergers of 10⁴–10⁷ M☉ black holes throughout the observable Universe.

✏️ Your Turn

(a) The orbit of S2 has semi-major axis 0.1251″ and period 16.05 years, and Sgr A* lies at R₀ = 8.178 kpc. Use Kepler's third law in solar units, M = a³/P² (a in au, P in years), to find the mass. (b) With e = 0.885, find the pericentre distance in au and in Schwarzschild radii, the pericentre speed, and the combined gravitational redshift and transverse Doppler shift, (GM/r_{p} + v_{p}²/2)/c, expressed as a velocity. (c) The Milky Way's bulge has σ ≈ 105 km s⁻¹. What mass does the Kormendy–Ho relation predict, and how does it compare with Sgr A*? (d) Compute the time for a 100 M☉ seed to grow to 10⁹ M☉ at the Eddington rate with η = 0.1.

Answers: (a) a = 0.1251 × 8,178 au = 1,023 au (an arcsecond at 1 pc subtends 1 au), so M = 1,023³ / 16.05² = 1.071 × 10⁹ / 257.6 = 4.16 × 10⁶ M☉, matching the GRAVITY value of 4.15 × 10⁶ M☉ for this distance. (b) r_{p} = a(1 − e) = 1,023 × 0.115 = 118 au = 1.76 × 10¹³ m. With R_{s} = 2GM/c² = 1.23 × 10¹⁰ m (0.082 au), r_{p} ≈ 1,400 R_{s}, about sixteen light-hours. v_{p} = [GM(1 + e)/r_{p}]^{1/2} = [5.51 × 10²⁶ × 1.885 / 1.76 × 10¹³]^{1/2} = 7.7 × 10⁶ m s⁻¹, about 7,700 km s⁻¹ or 2.6 per cent of c. The redshift is (GM/r_{p} + v_{p}²/2)/c = (3.13 × 10¹³ + 2.94 × 10¹³)/2.998 × 10⁸ ≈ 2.0 × 10⁵ m s⁻¹: about 200 km s⁻¹, split roughly equally between gravitational redshift and time dilation, and detected by GRAVITY in 2018. (c) M = 0.309 × 10⁹ × (105/200)^{4.38} = 0.309 × 10⁹ × 0.0595 ≈ 1.8 × 10⁷ M☉, about four times the measured mass; this is typical of galaxies with pseudobulges and well within the range found for disc galaxies. (d) t_{S} = (0.1/0.9) × σ_{T}c/(4πGm_{p}) = 0.111 × 1.42 × 10¹⁶ s = 1.58 × 10¹⁵ s = 50 Myr; ln(10⁷) = 16.1 e-folds, so t ≈ 810 Myr. The Universe at z = 7.5 was only about 700 Myr old.

─────────────────────────────────
Lesson 10: Gravitational Waves, Hawking Radiation and Open Questions
─────────────────────────────────

📌 Key idea of this section:

        ℳ = (m₁m₂)^{3/5} / (m₁ + m₂)^{1/5}        ḟ = (96/5) π^{8/3} (Gℳ/c³)^{5/3} f^{11/3}        T_{H} = ħc³ / (8πGMk_{B}) ≈ 6.2 × 10⁻⁸ K (M☉/M)

Gravitational radiation

Einstein predicted in 1916 that accelerated masses radiate gravitational waves: ripples of spacetime curvature travelling at c, transverse, with two polarisations (plus and cross) that stretch and squeeze space in perpendicular directions. The lowest radiating multipole is the quadrupole; the luminosity is L_{GW} = (G/5c⁵) ⟨d³Q_{ij}/dt³ d³Q_{ij}/dt³⟩ for the traceless quadrupole moment Q_{ij}. The prefactor G/c⁵ ≈ 2.8 × 10⁻⁵³ W⁻¹ makes laboratory sources hopeless, but for compact binaries moving at a significant fraction of c the luminosity approaches the natural scale c⁵/G ≈ 3.6 × 10⁵² W.

The inspiral chirp

A circular binary of masses m₁ and m₂ emits at twice its orbital frequency. As it loses energy, it shrinks and speeds up, and to leading order the frequency evolution depends only on the chirp mass ℳ (key idea). Integrating, the time remaining before coalescence from gravitational-wave frequency f is τ = (5/256)(Gℳ/c³)^{−5/3}(πf)^{−8/3}. The strain amplitude at distance D is h ≈ (4/D)(Gℳ/c²)^{5/3}(πf/c)^{2/3}, of order 10⁻²¹ for stellar-mass mergers at hundreds of megaparsecs. The inspiral ends roughly where the orbit reaches the ISCO, after which the bodies plunge and merge, and the remnant black hole rings down. Waveforms through merger required numerical relativity, achieved in 2005. Higher-order terms give the mass ratio and spins, and the amplitude gives the luminosity distance directly, making compact binaries "standard sirens".

Detectors and detections

LIGO's two interferometers, at Hanford (Washington) and Livingston (Louisiana), have 4 km arms; Virgo in Italy has 3 km arms and KAGRA in Japan, built underground with cryogenic mirrors, also 3 km. A strain of 10⁻²¹ changes a 4 km arm by 4 × 10⁻¹⁸ m, a few thousandths of a proton diameter, achieved with arm cavities holding hundreds of kilowatts of laser power, seismic isolation and squeezed light. The first detection, GW150914, came on 14 September 2015 (Case Study 5). By the end of the third observing run (2020), the catalogue GWTC-3 listed about 90 confident compact-binary mergers; the fourth run (May 2023 to November 2025) roughly tripled the total, with around 300 candidate events by its end. Most are binary black holes of 5–100 M☉; a few involve neutron stars. Highlights include GW170817 (Case Study 6); GW190521, whose remnant of about 140 M☉ is the first clear intermediate-mass black hole and whose components lie in the mass range where pair-instability supernovae should leave no remnant; and GW190814, with its 2.6 M☉ mystery component. Whether merging black holes form mainly in isolated binaries, in dense star clusters or elsewhere is an active question.

Hawking radiation

In 1974 Stephen Hawking showed, by applying quantum field theory on the curved background of a collapsing star, that a black hole emits thermal radiation at the temperature T_{H} in the key idea: the horizon converts vacuum fluctuations into a steady flux of particles. Jacob Bekenstein had argued in 1972 that a black hole must carry entropy proportional to its horizon area, to preserve the second law of thermodynamics when matter falls in; Hawking's result fixed the constant:

        S_{BH} = k_{B} c³ A / (4Għ) = k_{B} A / (4ℓ_{P}²)

A solar-mass black hole has T_{H} = 6.2 × 10⁻⁸ K, far colder than the 2.7 K cosmic microwave background, so all astrophysical black holes are currently absorbing more than they emit. Its entropy, about 10⁷⁷ k_{B}, exceeds the Sun's by some twenty orders of magnitude. Evaporation through Hawking radiation takes a time t ≈ 5120πG²M³/(ħc⁴) ≈ 2 × 10⁶⁷ yr (M/M☉)³ (counting only photon emission; additional particle species shorten it modestly). Only primordial black holes of about 5 × 10¹¹ kg (10¹⁵ g) or less, if they formed in the early Universe, would be completing their evaporation today, ending in a burst of gamma-rays; searches by Fermi and by ground-based gamma-ray observatories have found none, and primordial black holes are now constrained to be at most a small fraction of the dark matter over most mass ranges, although a window at asteroid-like masses of roughly 10¹⁴–10¹⁹ kg remains open. Hawking radiation has never been observed, although laboratory analogues in Bose–Einstein condensates (Steinhauer 2016, 2019) reproduce its character.

The information problem

If a black hole formed from a star in a pure quantum state evaporates into exactly thermal radiation, information about the initial state is lost, violating the unitarity of quantum mechanics. Hawking argued in 1976 that it is destroyed; most physicists now think it escapes in correlations in the radiation. Don Page showed in 1993 that, if evaporation is unitary, the entanglement entropy of the radiation must rise and then fall (the Page curve), turning over when the hole has lost about half its entropy. The AdS/CFT correspondence (Maldacena 1997) provides a framework in which evaporation is unitary, and 2019 calculations using "islands" reproduced the Page curve in semiclassical gravity. How the information escapes in a realistic four-dimensional black hole, and what this implies for the experience of an infalling observer (the "firewall" paradox of 2012), remain unresolved.

Open questions

The subject is unusually rich in open problems. What is the equation of state of matter above twice nuclear density, and do neutron-star cores contain quarks? How did the first supermassive black holes grow so fast, and what were their seeds? How exactly are jets launched and collimated, and how does black-hole feedback couple to galaxies? Is the Kerr metric exact for astrophysical black holes, or will precision ringdowns or next-generation horizon images (the planned next-generation EHT, space VLBI and the Black Hole Explorer concept) reveal deviations? And how is general relativity reconciled with quantum mechanics at the singularity and the horizon? LISA, the Einstein Telescope, Cosmic Explorer and the Square Kilometre Array are designed to address many of these.

✏️ Your Turn

(a) Compute the chirp mass of a binary of 36 M☉ and 29 M☉, and the time remaining to coalescence from a gravitational-wave frequency of 35 Hz. (b) For GW170817, ℳ = 1.188 M☉. How long did the signal spend in band above 24 Hz? (c) Compute the Hawking temperature of a black hole of 10¹² kg and the mass of a black hole whose temperature equals the 2.725 K cosmic microwave background. (d) Compute the evaporation time of a 1 M☉ black hole from the photon-only formula.

Answers: (a) ℳ = (36 × 29)^{3/5} / 65^{1/5} = 1,044^{0.6} / 65^{0.2} = 64.9 / 2.31 = 28.1 M☉. With Gℳ/c³ = 1.38 × 10⁻⁴ s, τ = (5/256)(1.38 × 10⁻⁴)^{−5/3}(π × 35)^{−8/3} ≈ 0.19 s, in agreement with GW150914's observed 0.2 s sweep from 35 Hz to merger (in the detector frame the masses appear larger by 1 + z ≈ 1.09, which shortens τ slightly). (b) Gℳ/c³ = 5.85 × 10⁻⁶ s, so τ = (5/256)(5.85 × 10⁻⁶)^{−5/3}(π × 24)^{−8/3} ≈ 100 s, in agreement with the roughly 100 s and some 3,000 cycles reported. (c) T_{H} = ħc³/(8πGMk_{B}) = 1.055 × 10⁻³⁴ × 2.694 × 10²⁵ / (8π × 6.674 × 10⁻¹¹ × 10¹² × 1.381 × 10⁻²³) = 1.2 × 10¹¹ K, hot enough to emit electrons, positrons and gamma-rays. Equating T_{H} with 2.725 K: M = 6.17 × 10⁻⁸ / 2.725 M☉ = 2.3 × 10⁻⁸ M☉ ≈ 4.5 × 10²² kg, about 60 per cent of the Moon’s mass; any larger black hole is colder than the present-day background. (d) t = 5120π × (6.674 × 10⁻¹¹)² × (1.989 × 10³⁰)³ / (1.055 × 10⁻³⁴ × (2.998 × 10⁸)⁴) = 6.6 × 10⁷⁴ s ≈ 2.1 × 10⁶⁷ years, some 10⁵⁷ times the present age of the Universe.

═════════════════════════════════════════════
Case Studies
═════════════════════════════════════════════

The eight case studies below follow the slow conversion of black holes from a mathematical curiosity into measured astrophysical objects. They span six decades and almost every observational window, and in each the assumptions needed to interpret the data matter as much as the headline result.

1971–1972 Cygnus X-1 — the first stellar-mass black hole

Cygnus X-1 was among the first X-ray sources found, detected by a team from the US Naval Research Laboratory (Bowyer, Byram, Chubb and Friedman) with Geiger counters on a suborbital Aerobee rocket in 1964. Uhuru, launched in December 1970, showed that its X-ray intensity flickered on timescales shorter than a second, implying an emitting region smaller than a light-second, and in 1971 a radio counterpart was discovered whose sudden appearance coincided with a change in the X-ray state. The accurate radio position picked out a ninth-magnitude blue supergiant, HDE 226868, of spectral type O9.7 Iab.

Two groups working independently, Louise Webster and Paul Murdin at the Royal Greenwich Observatory and Charles Thomas Bolton at the David Dunlap Observatory near Toronto, measured the supergiant's radial velocity and published in Nature in early 1972. The star moves in a circular orbit with a period of 5.6 days and a velocity semi-amplitude of about 75 km s⁻¹, giving a mass function f(M) ≈ 0.25 M☉. That number on its own is small, but the supergiant must have a mass of order 20 M☉ or more, and for any reasonable inclination the unseen companion then had to weigh several solar masses, more than a neutron star can. Cygnus X-1 therefore became the first widely accepted black-hole candidate, although the argument depended on the mass and distance of the supergiant, which were uncertain by large factors. Hawking famously bet Kip Thorne in 1974 that it was not a black hole, and conceded in 1990.

Modern measurements have made the case far stronger. A Very Long Baseline Array parallax gave a distance of 1.86 kpc in 2011, and Jerome Orosz and collaborators derived a black-hole mass of 14.8 ± 1.0 M☉. A revised parallax of 2.22 kpc (+0.18/−0.17) by James Miller-Jones and collaborators in 2021 raised the mass to 21.2 ± 2.2 M☉, with a companion of about 41 M☉, making Cygnus X-1 the most massive stellar black hole known in an X-ray binary in the Milky Way. Continuum fitting suggests near-maximal spin, though this is not settled.

The heavier mass has implications well beyond this one system. A black hole of over 20 M☉ forming in a high-metallicity environment like the Milky Way requires that its progenitor lost less mass through stellar winds than many models had assumed, linking X-ray binaries with the heavy black holes later found merging by LIGO and Virgo.

1963 3C 273 and the discovery of quasars

Many sources in the Third Cambridge Catalogue (3C) had no obvious optical counterpart. In August 1962 Cyril Hazard, M. B. Mackey and A. J. Shimmins used the 64-metre Parkes radio telescope in Australia to time the moments when the Moon passed in front of the source and when it re-emerged, obtaining a position to about an arcsecond and showing that the source had two components. One coincided with a thirteenth-magnitude star-like object.

At Palomar, Maarten Schmidt obtained a spectrum with the 200-inch Hale telescope. The broad emission lines matched no known pattern until, in February 1963, he realised that four of them were the Balmer lines of hydrogen at a redshift z = 0.158, i.e. at wavelengths 15.8 per cent longer than in the laboratory. His paper appeared in Nature on 16 March 1963 alongside Hazard's position, J. B. Oke's infrared spectrum and a paper by Jesse Greenstein and Thomas Matthews showing that 3C 48 lay at z = 0.367. Interpreted as cosmological, the redshift put 3C 273 at roughly two billion light-years, making it about a hundred times more luminous than the brightest galaxies. Archival plates showed that it varied over years, and later over weeks to months, so the emitting region was tiny. Non-cosmological interpretations, debated for two decades, were ruled out by the detection of host galaxies and associated clusters at the same redshift.

The energy problem drove the theory. Luminosities of 10³⁹–10⁴⁰ W from a region the size of the Solar System required an efficiency that only gravity could provide. In 1964 Edwin Salpeter and Yakov Zel'dovich proposed accretion onto massive collapsed objects, and in 1969 Donald Lynden-Bell set out the accretion-disc model and predicted that quiescent black holes should inhabit nearby galactic nuclei. The jet of 3C 273 extends for about 60 kpc and shows superluminal motions of several times c in its parsec-scale components. In 2018 the GRAVITY instrument at the VLT, using interferometry at 10 μas precision, spatially resolved the rotation of its broad-line region, giving a black-hole mass of about 3 × 10⁸ M☉ and a geometric confirmation of the reverberation-mapping method.

1974 PSR B1913+16 — the binary pulsar and gravitational radiation

In July 1974 Russell Hulse, a graduate student at the University of Massachusetts Amherst, was conducting a pulsar survey with the 305-metre Arecibo radio telescope in Puerto Rico under the supervision of Joseph Taylor. One new pulsar, with a 59-millisecond period, behaved erratically, its period changing by up to 80 μs from day to day. Hulse realised that the changes were periodic, repeating every 7.75 hours, and caused by Doppler shifts as the pulsar orbited an unseen companion. The orbit is highly eccentric (e = 0.617), with a projected semi-major axis of about 2.3 light-seconds, so the two stars approach to within about one solar radius at periastron.

The system turned out to be an ideal relativity laboratory. The periastron advances by 4.23 degrees per year, about 35,000 times faster than the relativistic advance of Mercury's perihelion, which immediately gives the total mass, 2.83 M☉. The combined time-dilation and gravitational-redshift term (γ ≈ 4.3 ms) then gives the individual masses, now determined as 1.438 and 1.390 M☉ (Weisberg and Huang 2016): two neutron stars. General relativity then predicts, with no free parameters, the rate at which the orbit should shrink through gravitational-wave emission. Taylor, Lee Fowler and Peter McCulloch reported in 1979, from data to 1978, that the orbital period was decreasing at the predicted rate within about 20 per cent. The measured decay is now Ṗ_{b} ≈ −2.42 × 10⁻¹² s s⁻¹, about 76 μs per year; after correcting for the relative acceleration of the pulsar and the Sun in the Galaxy, the ratio of observed to predicted decay is 0.9983 ± 0.0016.

Hulse and Taylor received the 1993 Nobel Prize in Physics for the discovery, which provided the first evidence for gravitational waves. The binary will merge in about 300 million years. Its pulsar's spin axis precesses (geodetic precession, about 1.2 degrees per year), so the pulse profile slowly changes, with a precession period of about 300 years, and the beam is expected to sweep out of our line of sight for a long interval within the next few decades.

1992–2020 S2 and the black hole at the centre of the Milky Way

The Galactic centre is hidden at optical wavelengths by about 30 magnitudes of extinction, and gas motions suggesting a central mass could be driven by non-gravitational forces; the decisive evidence came from stars in the near-infrared. From 1992, Reinhard Genzel's group used the ESO New Technology Telescope, and later the VLT with its adaptive-optics camera NACO and the SINFONI spectrograph; from 1995 Andrea Ghez's group used the 10-metre Keck telescopes. Both used speckle imaging, then adaptive optics. They measured proper motions of stars within a light-month of Sgr A* reaching about 1,000 km s⁻¹ (Eckart and Genzel 1996, 1997; Ghez et al. 1998), then accelerations (Ghez et al. 2000), implying a dark mass of about 2.6 million solar masses within 0.01 pc.

The star S2, a young B-type star of about 10–15 M☉, provided the clinching measurement. In 2002 it swung through pericentre, and Rainer Schödel, Genzel and collaborators (Nature 2002) and Ghez's group (2003) showed that it follows a Keplerian ellipse around a point at the radio position of Sgr A*, approaching to within about 17 light-hours. Its period is 16.05 years, its eccentricity 0.885 and its semi-major axis 0.125″ (about 1,000 au). Any alternative has to fit this mass within S2's pericentre; a cluster of stellar remnants that dense would evaporate or collapse quickly.

S2's 2018 pericentre passage, at about 7,700 km s⁻¹, made it a test particle for general relativity. Using GRAVITY, which combines the four 8-metre VLT unit telescopes to achieve astrometry at a few tens of microarcseconds, the GRAVITY Collaboration (2018) and, independently, the Keck group (Do et al. 2019) detected the combined gravitational redshift and transverse Doppler shift of about 200 km s⁻¹, at about 90 per cent of the general-relativistic prediction in the first analysis, with uncertainties of 10–20 per cent, and with improved agreement in later analyses. In 2020 GRAVITY reported the Schwarzschild precession of S2's orbit, 12 arcminutes per orbit, with an amplitude of 1.10 ± 0.19 times the general-relativistic value.

Genzel and Ghez shared half of the 2020 Nobel Prize in Physics "for the discovery of a supermassive compact object at the centre of our galaxy"; Ghez became the fourth woman awarded the physics prize. The other half went to Roger Penrose for showing that black-hole formation is a robust prediction of general relativity. Current mass estimates are 4.15–4.30 × 10⁶ M☉, depending on the adopted distance. Fainter stars on closer orbits, sought with GRAVITY+ and the Extremely Large Telescope, could reveal the hole's spin.

2015 GW150914 — the first direct detection of gravitational waves

On 14 September 2015 at 09:50:45 UTC, the two Advanced LIGO detectors, in an engineering run days before their first formal observing run, recorded a signal that swept up in frequency from 35 to about 250 Hz in two-tenths of a second, with a peak strain of 1.0 × 10⁻²¹. It reached Livingston 6.9 ms before Hanford. Its signal-to-noise ratio was 24, and the false-alarm rate was estimated at less than one in 203,000 years, a significance above 5.1 standard deviations. The discovery was announced on 11 February 2016.

Comparison with numerical-relativity waveforms showed that the source was a pair of black holes of about 36 and 29 M☉ (source frame, with uncertainties of ±4–5 M☉) merging at a luminosity distance of 410 (+160/−180) Mpc, corresponding to a redshift of about 0.09. The remnant had a mass of about 62 M☉ and a spin of about 0.67, so about 3.0 ± 0.5 M☉c², or 5 × 10⁴⁷ J, had been radiated as gravitational waves, mostly in the final tenths of a second; the peak power, about 3.6 × 10⁴⁹ W, exceeded the combined light output of all the stars in the observable Universe.

Black holes this massive had never been seen in X-ray binaries, implying low-metallicity progenitors with weak winds. The waveform agreed with general relativity in the strong-field, highly dynamical regime: the inspiral and ringdown gave consistent final masses and spins, the residual after subtracting the best-fitting waveform was consistent with noise, and the absence of dispersion bounded the graviton mass to below about 10⁻²² eV/c². Rainer Weiss, Barry Barish and Kip Thorne received the 2017 Nobel Prize in Physics for their contributions to LIGO and the observation of gravitational waves.

2017 GW170817 and the kilonova — multi-messenger astronomy

On 17 August 2017 at 12:41:04 UTC, LIGO recorded a signal that remained in the detectors' band for about 100 seconds and some 3,000 cycles, the signature of two neutron stars spiralling together. Its chirp mass, 1.188 (+0.004/−0.002) M☉, was measured to better than one per cent; the total mass was about 2.74 M☉, with component masses between about 1.17 and 1.60 M☉. Virgo's weak response, because the source lay near a blind spot of its antenna pattern, combined with the two LIGO detections to localise the source to 28 square degrees at a distance of about 40 Mpc. Just 1.7 seconds after the merger time, the Fermi Gamma-ray Burst Monitor and INTEGRAL detected a short gamma-ray burst, GRB 170817A, from the same region.

About 11 hours later, the One-Metre, Two-Hemisphere team using the Swope telescope at Las Campanas found a new optical source, SSS17a (AT 2017gfo), in the galaxy NGC 4993, and several other teams found it independently within the hour. Some seventy observatories followed it. It was a kilonova: a thermal transient powered by the radioactive decay of freshly synthesised r-process nuclei in a few hundredths of a solar mass of neutron-rich ejecta (estimates range from about 0.03 to 0.06 M☉). It faded from blue within a few days into a red, infrared-bright emission whose high opacity points to lanthanide-rich material, and strontium was later identified in its spectrum (Watson et al. 2019). Late-rising X-ray and radio emission, and VLBI superluminal motion (2018), showed a narrow jet viewed about 15–25 degrees off-axis.

The scientific yield was extraordinary. The 1.7 s delay over 40 Mpc limited the difference between the speed of gravity and the speed of light to between −3 × 10⁻¹⁵ and +7 × 10⁻¹⁶ of c, ruling out a large class of modified-gravity theories proposed to explain cosmic acceleration. The gravitational-wave distance and the host galaxy's recession velocity gave an independent Hubble constant of 70 (+12/−8) km s⁻¹ Mpc⁻¹. The limits on tidal deformation of the stars constrained the neutron-star radius to roughly 11–13 km, and the probable collapse of the remnant to a black hole after a short delay favoured a maximum neutron-star mass of about 2.2–2.3 M☉. It confirmed neutron-star mergers as sources of short gamma-ray bursts and a major r-process site.

2019 EHT M87* — the first image of a black hole

M87, a giant elliptical galaxy at the centre of the Virgo cluster, 16.8 Mpc away, has a jet first noted by Heber Curtis in 1918 as a "curious straight ray". Its central black hole was weighed by stellar dynamics at 6.6 × 10⁹ M☉ (Gebhardt et al. 2011) and by gas dynamics at 3.5 × 10⁹ M☉ (Walsh et al. 2013), a disagreement the Event Horizon Telescope could test because its predicted shadow, about 40 μas across for the larger mass, is the biggest in the sky except Sagittarius A*. Resolving it requires an angular resolution of order λ/D ≈ 1.3 mm / 10⁴ km ≈ 25 μas, achievable only by linking radio telescopes across the Earth.

The EHT observed M87 on four nights in April 2017 with eight telescopes at six locations: ALMA and APEX in Chile, the IRAM 30-metre telescope in Spain, the James Clerk Maxwell Telescope and Submillimeter Array on Maunakea, the Large Millimeter Telescope in Mexico, the Submillimeter Telescope in Arizona and the South Pole Telescope (which cannot see M87 but helps calibration). The several petabytes recorded were shipped on hard disks to correlators in Germany and the United States. Because the sparse array under-determines the image, independent teams worked "blind" with different methods before comparing results.

The result, published on 10 April 2019 in six papers, showed an asymmetric ring of diameter 42 ± 3 μas with a dark central depression, brighter in the south. Comparison with a large library of general-relativistic magnetohydrodynamic simulations gave M = (6.5 ± 0.7) × 10⁹ M☉, consistent with the stellar-dynamics mass and inconsistent with the lower gas-dynamics value. The brightness asymmetry is explained by Doppler beaming of plasma rotating clockwise as seen from Earth, with the black hole's spin axis pointing away from us and aligned with the large-scale jet. The size of the shadow agreed with the Kerr prediction to within about 17 per cent. Polarimetric images (2021) revealed ordered magnetic fields, and 2018 data (published 2024) showed a ring of the same size with its brightest region shifted by about 30 degrees, as expected for turbulent plasma around a fixed black hole.

2022 EHT Sagittarius A* — the black hole at home

Sagittarius A* is about 1,600 times less massive than M87* but about 2,000 times closer, so its shadow is slightly larger on the sky. It is, however, a much harder target. The gravitational timescale GM/c³ is about 20 seconds rather than about nine hours, so the structure can change within minutes, during a single observation; interstellar scattering by electrons in the Galactic plane blurs the image at 1.3 mm; and the source is visible from the northern-hemisphere sites only low in the sky. The EHT collaboration therefore needed five years and new methods, reconstructing thousands of images compatible with the data and grouping them, to present a representative image from the same April 2017 campaign.

The result, announced on 12 May 2022, showed a ring of diameter 51.8 ± 2.3 μas with three bright knots whose positions are not robust (they are partly artefacts of the sparse sampling). With a calibration from simulations, this implies M = 4.0 (+1.1/−0.6) × 10⁶ M☉, in excellent agreement with the masses from stellar orbits. Combined with M87*, it shows that the ring size scales with mass as general relativity predicts over a factor of about 1,600 in mass. Simulations favoured modest inclinations and strong magnetic fields, but no model matched every constraint, especially the low variability. Polarimetric images released in 2024 showed a spiral magnetic-field pattern strikingly similar to that around M87*, suggesting that strong ordered fields are common near black holes.

The two images confirm Kerr-like sizes but do not yet resolve the thin photon ring or measure spin; higher frequencies, more stations and space baselines aim to do both.

═════════════════════════════════════════════
References
═════════════════════════════════════════════

  1. Shapiro, S. L. & Teukolsky, S. A. (1983). Black Holes, White Dwarfs, and Neutron Stars: The Physics of Compact Objects. Wiley.
  2. Misner, C. W., Thorne, K. S. & Wheeler, J. A. (1973). Gravitation. W. H. Freeman.
  3. Frank, J., King, A. & Raine, D. (2002). Accretion Power in Astrophysics (3rd ed.). Cambridge University Press.
  4. Chandrasekhar, S. (1931). The maximum mass of ideal white dwarfs. Astrophysical Journal, 74, 81–82.
  5. Oppenheimer, J. R. & Volkoff, G. M. (1939). On massive neutron cores. Physical Review, 55, 374–381.
  6. Kerr, R. P. (1963). Gravitational field of a spinning mass as an example of algebraically special metrics. Physical Review Letters, 11, 237–238.
  7. Penrose, R. (1965). Gravitational collapse and space-time singularities. Physical Review Letters, 14, 57–59.
  8. Schmidt, M. (1963). 3C 273: a star-like object with large red-shift. Nature, 197, 1040.
  9. Hewish, A., Bell, S. J., Pilkington, J. D. H., Scott, P. F. & Collins, R. A. (1968). Observation of a rapidly pulsating radio source. Nature, 217, 709–713.
  10. Webster, B. L. & Murdin, P. (1972). Cygnus X-1 — a spectroscopic binary with a heavy companion? Nature, 235, 37–38.
  11. Bolton, C. T. (1972). Identification of Cygnus X-1 with HDE 226868. Nature, 235, 271–273.
  12. Shakura, N. I. & Sunyaev, R. A. (1973). Black holes in binary systems. Observational appearance. Astronomy and Astrophysics, 24, 337–355.
  13. Hawking, S. W. (1975). Particle creation by black holes. Communications in Mathematical Physics, 43, 199–220.
  14. Hulse, R. A. & Taylor, J. H. (1975). Discovery of a pulsar in a binary system. Astrophysical Journal Letters, 195, L51–L53.
  15. Blandford, R. D. & Znajek, R. L. (1977). Electromagnetic extraction of energy from Kerr black holes. Monthly Notices of the Royal Astronomical Society, 179, 433–456.
  16. Weisberg, J. M. & Huang, Y. (2016). Relativistic measurements from timing the binary pulsar PSR B1913+16. Astrophysical Journal, 829, 55.
  17. Kormendy, J. & Ho, L. C. (2013). Coevolution (or not) of supermassive black holes and host galaxies. Annual Review of Astronomy and Astrophysics, 51, 511–653.
  18. Schödel, R. et al. (2002). A star in a 15.2-year orbit around the supermassive black hole at the centre of the Milky Way. Nature, 419, 694–696.
  19. Ghez, A. M. et al. (2008). Measuring distance and properties of the Milky Way's central supermassive black hole with stellar orbits. Astrophysical Journal, 689, 1044–1062.
  20. GRAVITY Collaboration (Abuter, R. et al.) (2018). Detection of the gravitational redshift in the orbit of the star S2 near the Galactic centre massive black hole. Astronomy and Astrophysics, 615, L15.
  21. Abbott, B. P. et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2016). Observation of gravitational waves from a binary black hole merger. Physical Review Letters, 116, 061102.
  22. Abbott, B. P. et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2017). GW170817: Observation of gravitational waves from a binary neutron star inspiral. Physical Review Letters, 119, 161101.
  23. Event Horizon Telescope Collaboration (2019). First M87 Event Horizon Telescope results. I. The shadow of the supermassive black hole. Astrophysical Journal Letters, 875, L1.
  24. Event Horizon Telescope Collaboration (2022). First Sagittarius A* Event Horizon Telescope results. I. The shadow of the supermassive black hole in the center of the Milky Way. Astrophysical Journal Letters, 930, L12.
  25. Miller-Jones, J. C. A. et al. (2021). Cygnus X-1 contains a 21-solar mass black hole — implications for massive star winds. Science, 371, 1046–1049.

Stellar Astrophysics — An Advanced Course
══════════════════════════════════════════

Introduction
─────────────────────────────────

Stars are the basic luminous units of the visible Universe. They turn the primordial hydrogen and helium of the Big Bang into carbon, oxygen, silicon, iron and, through their explosive deaths and mergers, most of the heavier elements. They set the pace of galaxy evolution, provide the distance ladder on which cosmology rests, and in their collapsed remnants create the most extreme densities, magnetic fields and gravitational fields that can be studied anywhere. Yet a star is, to a remarkable degree, a simple object: a self-gravitating ball of plasma whose structure is fixed, to first order, by its mass and chemical composition and whose evolution is driven by the slow change of that composition through nuclear burning.

This course treats stellar astrophysics at the level of a first graduate course. It starts from the observational foundations (how distances, luminosities, temperatures, radii and masses are actually measured), builds the physical theory of stellar structure from the equations of hydrostatic equilibrium, energy generation and energy transport, and then follows stars from their formation in cold molecular clouds through the main sequence to their end states as white dwarfs, neutron stars and black holes. Throughout, we emphasise orders of magnitude, scaling relations and the limits of current knowledge: convection, rotation, mass loss and binary interaction remain genuinely difficult problems, and several headline numbers in the field are still uncertain at the ten-per-cent level or worse.

The kid version of this page tells the story of a star in a few pictures: a nebula, a protostar, a main-sequence star, a red giant or supergiant, and finally a white dwarf, neutron star or black hole. Every one of those stages is real, and every one has a quantitative physics behind it. The goal here is to make that physics explicit.

Notation follows common usage. Solar values are written with ☉: M☉ = 1.989 × 10³⁰ kg, R☉ = 6.957 × 10⁸ m, L☉ = 3.828 × 10²⁶ W (the IAU 2015 nominal value) and T_{eff,☉} = 5772 K. Other constants: G = 6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻², c = 2.998 × 10⁸ m s⁻¹, σ = 5.670 × 10⁻⁸ W m⁻² K⁻⁴, k_{B} = 1.381 × 10⁻²³ J K⁻¹, m_{p} = 1.673 × 10⁻²⁷ kg, 1 au = 1.496 × 10¹¹ m and 1 pc = 3.086 × 10¹⁶ m = 3.262 light-years.

In this course, you will:

  1. Derive stellar distances, luminosities, temperatures and radii from parallax, photometry and spectroscopy, and use the distance modulus fluently.
  2. Interpret the Hertzsprung–Russell diagram physically and measure stellar masses from binary orbits.
  3. Write down and use the equations of stellar structure, the virial theorem and the dynamical, thermal and nuclear timescales.
  4. Explain radiative and convective energy transport, opacity and the Eddington limit.
  5. Quantify hydrogen burning by the pp chain and CNO cycle, helium burning by the triple-alpha process, and the origin of the elements.
  6. Apply the Jeans criterion to star formation and describe the initial mass function.
  7. Follow stellar evolution from the main sequence to the final stages as a function of mass, and estimate lifetimes.
  8. Describe white dwarfs, neutron stars, pulsars and black holes, including the Chandrasekhar limit and the Schwarzschild radius.
  9. Distinguish core-collapse and thermonuclear supernovae, explain why Type Ia supernovae are standardisable candles, and interpret gravitational-wave signals from compact binaries.

─────────────────────────────────
Lesson 1: Measuring the Stars — Distance and Brightness
─────────────────────────────────

📌 Key idea of this section:

        d [pc] = 1 / p [arcsec]          m − M = 5 log₁₀(d / 10 pc)

Trigonometric parallax

As the Earth orbits the Sun, a nearby star appears to trace a small ellipse against much more distant background objects. The semi-major axis of that ellipse is the annual parallax p. For a baseline of 1 au and small angles, the distance is d = 1 au / tan p ≈ 1 au / p. The parsec is defined so that a star with p = 1 arcsecond lies at 1 pc, which is about 206,265 au. No star other than the Sun is that close: Proxima Centauri, the nearest, has p ≈ 0.768″ and lies 1.30 pc (4.25 light-years) away.

Parallax is the only purely geometric distance method that works for large numbers of stars, and it anchors almost every other method. The first reliable measurements were made in the late 1830s (Case Study 1). For more than a century afterwards, ground-based precision of roughly 0.01″ limited reliable parallaxes to stars within a few tens of parsecs. The ESA Hipparcos satellite (operating 1989–1993) reached about 1 milliarcsecond (mas) for some 118,000 stars. Its successor Gaia, launched in December 2013, measured positions, parallaxes and proper motions for about 1.5 billion sources in Data Release 3 (2022), with parallax uncertainties of roughly 0.02–0.03 mas for stars of magnitude G ≈ 15 and around 0.5 mas at G ≈ 20. Gaia parallaxes carry a small, magnitude- and colour-dependent zero-point offset of a few hundredths of a milliarcsecond that must be corrected in precision work.

Inverting a parallax is not as innocent as it looks. Because d = 1/p is a non-linear transformation, a parallax with a fractional error above about 10–20 per cent gives a biased and badly behaved distance; negative measured parallaxes are perfectly legitimate data. Modern analyses therefore treat distance as a parameter to be inferred with a prior (for example, a model of the Galaxy's stellar density), rather than simply inverting p. Selecting stars by parallax precision also introduces the Lutz–Kelker bias, a statistical tendency for measured parallaxes of a sample to be overestimated.

Magnitudes and fluxes

Astronomers retain the ancient magnitude scale, formalised by Norman Pogson in 1856 so that a difference of 5 magnitudes is exactly a factor of 100 in flux. The apparent magnitude of a source with flux F is

        m = −2.5 log₁₀(F / F₀)

where F₀ is the zero-point flux of the photometric system. Brighter objects have smaller (more negative) magnitudes: Sirius has V = −1.46, the faintest stars in Hubble deep fields are near magnitude 30. A difference of one magnitude is a flux ratio of 100^{1/5} ≈ 2.512.

The absolute magnitude M is the apparent magnitude the star would have at 10 pc. Because flux falls off as the inverse square of distance, m and M are related by the distance modulus

        μ ≡ m − M = 5 log₁₀ d − 5      (d in parsecs)

In practice interstellar dust dims and reddens starlight, so the observed relation is m − M = 5 log₁₀ d − 5 + A, where A is the extinction in the band concerned. In the V band, extinction in the Galactic plane averages roughly 1–2 magnitudes per kiloparsec but varies enormously from one sight line to another; towards the Galactic centre A_{V} is about 30 magnitudes.

Luminosity and bolometric corrections

The luminosity L is the total power radiated at all wavelengths. It corresponds to the bolometric magnitude M_{bol} = −2.5 log₁₀(L / L₀), where the IAU fixed the zero point in 2015 so that M_{bol} = 0 corresponds to L₀ = 3.0128 × 10²⁸ W; the Sun then has M_{bol,☉} = 4.74. A filter-based magnitude is converted to a bolometric one by a bolometric correction, BC = M_{bol} − M_{V}, which is small for Sun-like stars and large (several magnitudes) for very hot or very cool stars, whose energy emerges mostly in the ultraviolet or infrared.

The full chain is therefore: measure m in one or more bands, measure p (or infer d by other means), correct for extinction, apply a bolometric correction, and obtain L. Each step contributes uncertainty; for nearby, well-observed stars luminosities are now known to a few per cent, while for distant, dusty or very hot stars errors of a factor of two are not unusual.

Beyond parallax: the distance ladder

Parallaxes calibrate secondary indicators that reach further: main-sequence fitting of star clusters, the period–luminosity (Leavitt) relation of Cepheid variables discovered by Henrietta Swan Leavitt and published in 1912, the luminosity of the tip of the red-giant branch (M_{I} ≈ −4.0), and ultimately Type Ia supernovae (Lesson 10). Each rung inherits the systematic errors of the rung below, which is why improvements in parallax precision propagate all the way to measurements of the Hubble constant.

✏️ Your Turn

(a) The modern parallax of 61 Cygni A is about 0.286″. What is its distance in parsecs and in light-years? (b) A star has apparent magnitude m = 10.0 and lies at 1000 pc with negligible extinction. What is its absolute magnitude? (c) Sirius has V = −1.46 and d = 2.64 pc. Find M_{V}, and estimate L_{V}/L_{V,☉} given M_{V,☉} = 4.83.

Answers: (a) d = 1/0.286 = 3.50 pc; multiplying by 3.262 ly/pc gives 11.4 light-years. (b) M = m − 5 log₁₀(1000/10) = 10.0 − 5 × 2 = 0.0. (c) M_{V} = −1.46 − 5 log₁₀(2.64/10) = −1.46 + 2.89 = +1.43. The ratio of V-band luminosities is 10^{0.4(4.83 − 1.43)} = 10^{1.36} ≈ 23. (Sirius A's bolometric luminosity is about 25 L☉, close to this because its bolometric correction is modest.)

─────────────────────────────────
Lesson 2: Starlight — Blackbody Radiation, Spectra and Classification
─────────────────────────────────

📌 Key idea of this section:

        L = 4πR²σT_{eff}⁴          λ_{max} T = 2.898 × 10⁻³ m K

The blackbody approximation

A star is not a perfect blackbody, but its continuum emerges from layers that are close to local thermodynamic equilibrium, so the Planck function is a useful first approximation:

        B_{λ}(T) = (2hc² / λ⁵) · 1 / [exp(hc / λk_{B}T) − 1]

Two consequences follow. Wien's displacement law states that the peak of B_{λ} lies at λ_{max} = b/T with b = 2.898 × 10⁻³ m K. The Stefan–Boltzmann law states that the flux emitted from the surface is σT⁴. For a star these define the effective temperature: the temperature of a blackbody of the same radius that would radiate the same luminosity,

        L = 4πR²σT_{eff}⁴

This equation links the three most important observable quantities. If L is known from distance and photometry, and T_{eff} from colour or spectrum, R follows. Direct checks come from interferometry (which measures angular diameters of nearby giants and some dwarfs), eclipsing binaries and lunar occultations; agreement at the few-per-cent level is now routine for well-studied stars.

Colour indices

The ratio of fluxes in two bands measures temperature without needing the distance. The colour index B − V is about −0.3 for the hottest O stars, 0.0 for A0 stars such as Vega (by definition of the system), +0.65 for the Sun and about +1.5 to +2 for cool M dwarfs. Gaia uses its own broad bands, giving the BP − RP colour used in the Gaia Hertzsprung–Russell diagram shown on this page. Interstellar reddening, quantified by the colour excess E(B − V) = (B − V)_{observed} − (B − V)_{intrinsic}, must be removed; for diffuse Milky Way dust A_{V} ≈ 3.1 E(B − V), although the ratio varies between about 2 and 6 along different sight lines.

Spectral lines and the Saha equation

Stellar spectra show absorption lines formed where cooler outer layers absorb light from deeper, hotter layers. At Harvard, a classification originally ordered by hydrogen-line strength was rearranged into a temperature sequence, chiefly by Annie Jump Cannon, giving the familiar classes O, B, A, F, G, K and M, each subdivided 0–9. Cannon classified about 225,000 stars for the Henry Draper Catalogue published between 1918 and 1924. Cooler classes L, T and Y were added from the late 1990s onwards for brown dwarfs and the coolest stars.

Why should line strengths depend on temperature rather than composition? The answer came from Meghnad Saha's 1920 ionisation equation, which gives the ratio of successive ionisation stages in thermal equilibrium:

        n_{i+1} n_{e} / n_{i} = (2 g_{i+1} / g_{i}) (2πm_{e}k_{B}T / h²)^{3/2} exp(−χ_{i} / k_{B}T)

combined with the Boltzmann distribution of electrons among energy levels. Balmer lines require hydrogen atoms in the n = 2 level. In cool stars few atoms are excited to n = 2; in very hot stars most hydrogen is ionised. The Balmer lines therefore peak near 9,500–10,000 K, at spectral type A0–A2. Using this physics, Cecilia Payne showed in her 1925 doctoral thesis that stellar atmospheres are overwhelmingly hydrogen and helium, a conclusion so contrary to expectation that Henry Norris Russell initially persuaded her to describe it as probably spurious; he reached the same conclusion himself by 1929.

        Class   T_{eff} (K)        Main spectral features                Example
        O       ≳ 30,000          He II, highly ionised metals          ζ Puppis
        B       10,000–30,000     He I, H strengthening                 Rigel
        A       7,500–10,000      Strongest H Balmer lines              Vega, Sirius
        F       6,000–7,500       H weaker, Ca II H and K strengthen    Procyon
        G       5,200–6,000       Ca II strong, many metal lines        Sun
        K       3,700–5,200       Neutral metals, molecular bands       Arcturus
        M       2,400–3,700       TiO bands dominate                    Betelgeuse, Proxima

The boundary temperatures are approximate and differ slightly between calibrations and between dwarfs and giants.

Luminosity classes

At a given temperature, a giant star has a much lower surface gravity and lower atmospheric density than a dwarf. Lower density reduces collisional (pressure) broadening of lines and shifts the ionisation balance. W. W. Morgan, P. C. Keenan and E. Kellman exploited these effects in 1943 to define the MK luminosity classes: I (supergiants, with subclasses Ia and Ib), II (bright giants), III (giants), IV (subgiants) and V (dwarfs, i.e. main-sequence stars). The Sun is G2 V; Betelgeuse is M1–M2 Ia–ab; Arcturus is K1.5 III.

Spectroscopy as a measuring tool

A modern high-resolution spectrum yields, besides T_{eff} and surface gravity, the abundances of dozens of elements, the radial velocity (via the Doppler shift, now measurable to below 1 m s⁻¹ with the best spectrographs), the projected rotation velocity v sin i, magnetic field strengths through Zeeman splitting, and pulsation modes. Large spectroscopic surveys (SDSS/APOGEE, GALAH, LAMOST, Gaia's own spectrometers) have measured these quantities for millions of stars.

✏️ Your Turn

(a) Where does the Sun's blackbody spectrum peak (T_{eff} = 5772 K)? Where would that of a 3,600 K red supergiant and a 30,000 K O star peak? (b) Compute the surface flux of the Sun, σT_{eff}⁴, and confirm that 4πR☉² times this gives L☉. (c) Betelgeuse has T_{eff} ≈ 3,600 K and L ≈ 1 × 10⁵ L☉ (both uncertain by tens of per cent). Estimate its radius in solar radii.

Answers: (a) λ_{max} = 2.898 × 10⁻³ / 5772 = 5.02 × 10⁻⁷ m = 502 nm (blue-green). For 3,600 K, 805 nm (near infrared); for 30,000 K, 96.6 nm (far ultraviolet). (b) σT⁴ = 5.670 × 10⁻⁸ × 5772⁴ = 6.29 × 10⁷ W m⁻². Multiplying by 4π(6.957 × 10⁸ m)² = 6.08 × 10¹⁸ m² gives 3.83 × 10²⁶ W, which is L☉. (c) R/R☉ = (L/L☉)^{1/2} (T☉/T)² = 316 × (5772/3600)² = 316 × 2.57 ≈ 810 R☉. Published values range from roughly 650 to 1,000 R☉ depending on the adopted distance and the wavelength of the interferometric measurement; at ~800 R☉ the star would reach beyond the orbit of Mars if placed at the Sun's position.

─────────────────────────────────
Lesson 3: The Hertzsprung–Russell Diagram and Stellar Masses
─────────────────────────────────

📌 Key idea of this section:

        M₁ + M₂ = a³ / P²      (M in M☉, a in au, P in years)

The diagram

Around 1905–1911 Ejnar Hertzsprung noticed that stars of the same colour could differ enormously in luminosity, and he distinguished giants from dwarfs. Henry Norris Russell, working independently with stars of known parallax, presented a plot of absolute magnitude against spectral class in 1913 and published it in 1914 (Case Study 2). Plotted this way, about 90 per cent of stars lie on a diagonal band, the main sequence, running from hot luminous O stars to cool faint M dwarfs. Above it lie the giants and supergiants; far below it lie the white dwarfs.

The diagram can be drawn in observational coordinates (absolute magnitude against colour, a colour–magnitude diagram) or theoretical coordinates (log L against log T_{eff}, with temperature increasing to the left by convention). Lines of constant radius are straight lines in the theoretical plane, because log L = 2 log R + 4 log T_{eff} + constant. Main-sequence stars range from about 0.1 R☉ to about 15–20 R☉; red supergiants reach about 1,000–1,500 R☉; white dwarfs are about 0.01 R☉.

The Gaia Hertzsprung–Russell diagram (Gaia Collaboration, Babusiaux et al. 2018) contains about four million stars with precise parallaxes and shows features invisible in earlier data: a clear separation of the white-dwarf sequence into hydrogen- and helium-atmosphere branches, a double main sequence caused by unresolved binaries, and the thick and thin disc populations. A narrow gap in the M-dwarf main sequence near M_{G} ≈ 10 (the Jao gap, found in 2018) is thought to mark the mass, about 0.35 M☉, at which stars become fully convective.

Why a main sequence?

The main sequence is not an evolutionary track. It is the locus of stars that are burning hydrogen in their cores in near equilibrium, and position along it is set almost entirely by mass (with a secondary dependence on composition and age). Because stars spend about 90 per cent of their nuclear-burning lifetimes in this phase, most stars observed at any moment lie on it. The theoretical justification (Vogt–Russell theorem, stated loosely) is that the structure of a star in equilibrium is determined by its mass and composition profile.

Measuring masses: binary stars

Masses are measured directly only through gravity, and in practice almost entirely from binary stars. Kepler's third law, in Newton's form, is

        P² = 4π²a³ / [G(M₁ + M₂)]

which, in solar units, reduces to the key equation above. A visual binary with known distance gives a (from the angular semi-major axis) and P, hence the total mass; the ratio of the two stars' distances from the centre of mass gives M₁/M₂. Spectroscopic binaries give radial-velocity semi-amplitudes K₁ and K₂ but only the combinations M sin³i, because the inclination i is unknown. Eclipsing binaries, which must have i ≈ 90°, break that degeneracy; double-lined eclipsing binaries are the gold standard and deliver masses and radii accurate to better than 1–3 per cent for a few hundred systems. Astrometric orbits from Gaia, and asteroseismology (frequencies of stellar oscillations), now add many more masses of lower but useful accuracy.

The mass–luminosity relation

For main-sequence stars, these masses reveal a steep mass–luminosity relation, first derived empirically and explained physically by Eddington in 1924. Approximately,

        L / L☉ ≈ (M / M☉)^{α},   α ≈ 4 for 0.5–2 M☉,   ≈ 3.5 for 2–20 M☉,   flattening above

with α ≈ 2.3 for the lowest-mass stars and a nearly linear relation for the most massive stars, which approach the Eddington limit (Lesson 5). A single power law is only a crude summary: real relations depend on composition and age and scatter by tens of per cent. Main-sequence masses range from the hydrogen-burning limit near 0.075–0.08 M☉ (below which objects are brown dwarfs) to upper limits of order 150–300 M☉; the most massive known stars, in the R136 cluster of the Large Magellanic Cloud, have estimated present-day masses of roughly 150–250 M☉, with values revised as analysis methods improve.

The mass–radius relation on the main sequence is much shallower, roughly R ∝ M^{0.8} for low-mass stars and R ∝ M^{0.6} for high-mass stars.

✏️ Your Turn

(a) The Sirius A–B system has orbital period 50.1 yr and semi-major axis 19.8 au. What is the total mass? (b) Using L ∝ M^{3.5}, estimate the luminosity of a 2 M☉ main-sequence star. (c) A star's luminosity and effective temperature are 100 L☉ and 5,772 K. What is its radius, and in which region of the H–R diagram does it lie?

Answers: (a) M₁ + M₂ = 19.8³ / 50.1² = 7762 / 2510 = 3.09 M☉. Dynamical studies give 2.06 M☉ for Sirius A and 1.02 M☉ for the white dwarf Sirius B, total 3.08 M☉. (b) 2^{3.5} = 11.3, so L ≈ 11 L☉. Stellar models for solar composition give about 15–20 L☉, illustrating the crudeness of a single power law. (c) At the solar temperature, R/R☉ = (L/L☉)^{1/2} = 10, so R = 10 R☉. Such a star lies about five magnitudes above the main sequence at spectral type G: it is a giant (luminosity class III), for example a core-helium-burning clump star or a star ascending the red-giant branch.

─────────────────────────────────
Lesson 4: Stellar Structure — Equilibrium and Timescales
─────────────────────────────────

📌 Key idea of this section:

        dP/dr = −G m(r) ρ / r²          2K + Ω = 0

The equations of stellar structure

A spherically symmetric, non-rotating star in equilibrium obeys four differential equations, written here with radius r as the independent variable and m(r) the mass inside r:

        dm/dr = 4πr²ρ                                        (mass continuity)
        dP/dr = −G m ρ / r²                                  (hydrostatic equilibrium)
        dL/dr = 4πr²ρ (ε − ε_{ν})                            (energy generation)
        dT/dr = −(3κρL) / (64πσr²T³)       (radiative)       (energy transport)

Here ε is the nuclear energy generation rate per unit mass, ε_{ν} the energy lost to neutrinos, and κ the Rosseland mean opacity. Where the radiative gradient would exceed the adiabatic gradient, convection takes over and the last equation is replaced by an adiabatic (or mixing-length) temperature gradient (Lesson 5). Closing the system requires the constitutive relations: an equation of state P(ρ, T, composition), the opacity κ(ρ, T, composition) and the nuclear rates ε(ρ, T, composition). Boundary conditions are m = 0 and L = 0 at r = 0, and P ≈ 0, T ≈ T_{eff} at the surface. For a star evolving in time, the composition equations (and a term −T ds/dt in the energy equation) couple the sequence of models together.

Mass, not radius, is usually the better independent variable, because the mass coordinate of a fluid element changes only through mass loss or mixing. Modern stellar evolution codes such as MESA (Modules for Experiments in Stellar Astrophysics, first released in 2011) solve these equations implicitly on adaptive grids of a thousand or more zones.

Hydrostatic equilibrium and order-of-magnitude estimates

Replacing derivatives by ratios gives P_{c} ~ GM²/R⁴. For the Sun this is about 1 × 10¹⁵ Pa, while detailed solar models give a central pressure of about 2.5 × 10¹⁶ Pa; the factor of about 20 reflects the strong central concentration of real stars (the central density, about 1.5 × 10⁵ kg m⁻³, is about 100 times the mean of 1,410 kg m⁻³). The order-of-magnitude estimate still tells us that the centre of the Sun is under ~10¹¹ atmospheres of pressure.

Treating the gas as ideal, P = ρk_{B}T / (μm_{p}), with μ ≈ 0.6 the mean molecular weight of fully ionised solar material, gives a characteristic internal temperature

        T ~ GMμm_{p} / (k_{B}R) ≈ 1.4 × 10⁷ K   for the Sun

remarkably close to the modelled central temperature of 1.57 × 10⁷ K. Stars are hot inside because they are gravitationally bound: the temperature is set by the depth of the potential well, not by the nuclear reactions, which merely adjust themselves to supply what is radiated.

The virial theorem

Multiplying the hydrostatic equation by 4πr³ and integrating over the star gives, for an ideal monatomic gas, the virial theorem 2K + Ω = 0, where K is the total thermal kinetic energy and Ω ≈ −q GM²/R is the gravitational potential energy (q = 3/5 for a uniform sphere, about 1.5 for the Sun). The total energy is E = K + Ω = Ω/2 = −K. This has a famous and counterintuitive consequence: a star that loses energy by radiation contracts and heats up. Half of the gravitational energy released goes into raising the temperature, and half is radiated. Self-gravitating systems have a negative heat capacity, which is why a contracting protostar heats until fusion ignites and why exhausted cores contract and heat until the next fuel ignites.

Three timescales

Stellar evolution is organised by three very different timescales.

The dynamical (free-fall) timescale is the time to respond to a loss of pressure support, t_{dyn} ~ (Gρ̄)^{−1/2}. For the Sun this is about an hour; for a red supergiant months to years; for a white dwarf a few seconds. Stellar pulsation periods scale the same way, which is the physical root of the Cepheid period–luminosity relation.

The thermal or Kelvin–Helmholtz timescale is the time a star could shine on its gravitational energy alone, t_{KH} ~ GM²/(RL). Hermann von Helmholtz (1854) and William Thomson, later Lord Kelvin (1862), used this to argue that the Sun could be no older than a few tens of millions of years, in direct conflict with geology and Darwinian evolution. It is the time needed to restore thermal equilibrium after a perturbation, and it governs pre-main-sequence contraction and rapid evolutionary phases such as crossing the Hertzsprung gap.

The nuclear timescale is the time to burn a significant fraction of the fuel. For hydrogen burning, fusion releases 0.7 per cent of the rest-mass energy, and roughly 10 per cent of the star's mass is burned before it leaves the main sequence, so t_{nuc} ≈ 0.007 × 0.1 × Mc²/L.

        t_{dyn}  ≈ 1 hour  ≪  t_{KH} ≈ 3 × 10⁷ yr  ≪  t_{nuc} ≈ 10¹⁰ yr     (Sun)

The strict hierarchy is why stars can be modelled as sequences of hydrostatic and (mostly) thermal equilibrium states evolving on the nuclear timescale.

Polytropes

A useful idealisation is the polytrope, P = Kρ^{1+1/n}, which turns hydrostatic equilibrium plus Poisson's equation into the Lane–Emden equation. Polytropes of index n = 1.5 describe fully convective stars and non-relativistic degenerate white dwarfs; n = 3 approximates the Sun (the Eddington standard model) and also describes a fully relativistic degenerate gas, which is the key to the Chandrasekhar limit (Lesson 9).

✏️ Your Turn

(a) Compute the Sun's Kelvin–Helmholtz timescale GM☉²/(R☉L☉) in years. (b) Compute its nuclear timescale assuming 10 per cent of the mass is burned with an efficiency of 0.7 per cent. (c) Compute the Sun's mean density and its dynamical timescale (Gρ̄)^{−1/2}.

Answers: (a) GM² = 6.674 × 10⁻¹¹ × (1.989 × 10³⁰)² = 2.64 × 10⁵⁰ J m; dividing by R☉L☉ = 2.66 × 10³⁵ W m gives 9.9 × 10¹⁴ s = 3.1 × 10⁷ years. (b) 0.007 × 0.1 × 1.989 × 10³⁰ × (2.998 × 10⁸)² = 1.25 × 10⁴⁴ J; dividing by L☉ gives 3.27 × 10¹⁷ s ≈ 1.0 × 10¹⁰ years, the usual "10 billion years" main-sequence lifetime. (c) ρ̄ = M☉ / (4πR☉³/3) = 1,410 kg m⁻³, and (Gρ̄)^{−1/2} = (9.41 × 10⁻⁸ s⁻²)^{−1/2} = 3,260 s ≈ 54 minutes. (The formal free-fall time √(3π/32Gρ̄) is 1,770 s, about 30 minutes.)

─────────────────────────────────
Lesson 5: Energy Transport, Opacity and Stellar Models
─────────────────────────────────

📌 Key idea of this section:

        L_{Edd} = 4πGMm_{p}c / σ_{T} ≈ 3.3 × 10⁴ (M / M☉) L☉

Radiative diffusion

In most stellar interiors, photons travel only a tiny distance between interactions; in the solar interior the photon mean free path ℓ = 1/(κρ) is of order a millimetre to a centimetre. Energy therefore leaks out by diffusion, a random walk, and the radiative transfer equation reduces to the diffusion equation given in Lesson 4. A random walk of N steps of length ℓ covers a distance √N ℓ, so crossing a radius R takes about (R/ℓ)² steps and a time t ≈ R²/(ℓc). For the Sun this is tens of thousands to a few hundred thousand years, depending on how ℓ is averaged, which is why it is often said that the energy reaching us today was produced in the core long before human civilisation. The precise number is model-dependent and commonly quoted figures range over more than a factor of ten; the robust statement is that it is of order 10⁴–10⁵ years, vastly longer than the 2.3 seconds a photon would take to cross R☉ in free flight.

Opacity

The opacity κ (m² kg⁻¹) depends strongly on temperature, density and composition. The main contributions are: bound–bound absorption (spectral lines), bound–free absorption (photoionisation), free–free absorption (inverse bremsstrahlung), electron scattering and, in cool atmospheres, the negative hydrogen ion H⁻, which dominates the solar photosphere's continuum opacity. Bound–free and free–free opacity approximately follow Kramers' law, κ ∝ ρT^{−3.5}. Electron (Thomson) scattering gives a temperature-independent floor, κ_{es} = 0.020(1 + X) m² kg⁻¹, where X is the hydrogen mass fraction; this dominates in the hot interiors of massive stars.

Modern opacities come from large atomic-physics calculations, chiefly the OPAL tables from Lawrence Livermore (1990s) and the Opacity Project. Their adoption around 1992 resolved long-standing problems with Cepheid and β Cephei pulsation models, a striking example of atomic physics changing stellar astrophysics. In 2015 laboratory measurements at Sandia National Laboratories (Bailey et al.) found iron opacities at solar-interior-like conditions 30–400 per cent higher than predicted, a result still under scrutiny but potentially relevant to the solar abundance problem discussed below.

Convection

When the temperature gradient needed to carry the luminosity radiatively becomes too steep, the gas becomes convectively unstable. The Schwarzschild criterion states that convection occurs where

        ∇_{rad} > ∇_{ad},     where ∇ ≡ d ln T / d ln P

and ∇_{ad} = 0.4 for an ideal monatomic gas. Convection is favoured where opacity is high (cool envelopes, ionisation zones) or where energy generation is very centrally concentrated (the CNO-burning cores of stars above about 1.2–1.3 M☉). Consequently low-mass stars have radiative cores and convective envelopes (the Sun's convection zone occupies the outer 29 per cent of its radius, below 0.713 R☉ as measured by helioseismology), stars below about 0.35 M☉ are fully convective, and massive stars have convective cores and radiative envelopes. In regions of changing composition the Ledoux criterion, which includes the stabilising effect of a mean-molecular-weight gradient, applies instead.

Convection in stars is turbulent at Reynolds numbers of order 10¹⁰ or more and cannot be simulated directly over evolutionary times. One-dimensional models use mixing-length theory (Böhm-Vitense, 1958), in which a parcel travels a distance ℓ_{ML} = α_{ML}H_{P} (H_{P} being the pressure scale height) before dissolving. The parameter α_{ML} ≈ 1.6–2.0 is calibrated by requiring a solar model to reproduce the Sun's present radius. The extent of mixing beyond formal convective boundaries ("overshoot"), which strongly affects lifetimes and core masses of intermediate- and high-mass stars, is one of the largest uncertainties in stellar evolution and is now constrained by asteroseismology and eclipsing binaries.

The Eddington limit

Radiation carries momentum. If the outward radiation force on electrons (which drag ions along electrostatically) exceeds gravity, the outer layers are blown away. Equating the radiation force per proton, Lσ_{T}/(4πr²c), with gravity, GMm_{p}/r², gives the Eddington luminosity in the key equation above, where σ_{T} = 6.652 × 10⁻²⁹ m² is the Thomson cross-section (for pure ionised hydrogen). Its existence explains why the mass–luminosity relation must flatten for massive stars and helps explain the upper limit on stellar masses, the eruptions of luminous blue variables such as η Carinae (whose Great Eruption of the 1840s ejected an estimated 10–40 M☉) and the maximum steady luminosity of accreting black holes.

Solar models and helioseismology

A standard solar model is a 1 M☉ star evolved from a homogeneous composition for 4.57 billion years, with initial helium abundance and mixing length adjusted to reproduce today's luminosity and radius. Helioseismology, which inverts the frequencies of millions of solar acoustic modes, measures the internal sound speed to about 0.1 per cent, the depth of the convection zone and the internal rotation profile. Models built with the older solar heavy-element abundances (Grevesse & Sauval 1998) matched helioseismology very well; the revised, lower abundances of Asplund et al. (2009), derived from three-dimensional atmosphere models, produced significant disagreement. This "solar abundance problem" remains open; newer abundance determinations (Magg et al. 2022) moved back towards higher values, and CNO neutrino measurements by Borexino (2020) favour the high-metallicity models, though not yet decisively.

✏️ Your Turn

(a) Estimate the photon diffusion time from the solar centre to the surface, taking a uniform mean free path ℓ = 1 mm. (b) Compute L_{Edd} for a 60 M☉ star. If the star has L = 8 × 10⁵ L☉, what fraction of the Eddington limit is it radiating? (c) Explain qualitatively why a star whose energy generation scales as ε ∝ T¹⁸ has a convective core.

Answers: (a) t ≈ R☉²/(ℓc) = (6.957 × 10⁸)² / (10⁻³ × 2.998 × 10⁸) = 1.6 × 10¹² s ≈ 5 × 10⁴ years. With ℓ = 1 cm the result is ten times shorter (5 × 10³ years); the realistic value, with ℓ much smaller in the dense core, is usually quoted at 10⁴–10⁵ years or more. (b) L_{Edd} = 4πGM☉m_{p}c/σ_{T} = 1.26 × 10³¹ W = 3.29 × 10⁴ L☉ per solar mass, so for 60 M☉ it is 1.97 × 10⁶ L☉. The ratio is 8 × 10⁵ / 1.97 × 10⁶ ≈ 0.41. Because real opacity exceeds pure electron scattering in places, the local Eddington factor can be higher, which helps drive strong winds. (c) A very steep temperature dependence concentrates almost all of the energy release in a small central volume, so L(r)/m(r) is very large there; the radiative gradient ∇_{rad} ∝ κLP/(mT⁴) exceeds ∇_{ad} and convection sets in.

─────────────────────────────────
Lesson 6: Nuclear Fusion and Nucleosynthesis
─────────────────────────────────

📌 Key idea of this section:

        4 ¹H → ⁴He + 2e⁺ + 2ν_{e} + 26.73 MeV        (0.71 per cent of the rest mass)

The energy source

The mass of four hydrogen atoms (4 × 1.007825 u) exceeds that of a helium-4 atom (4.002603 u) by 0.02870 u, or 26.73 MeV. The idea that this mass difference powers the stars was set out by Arthur Eddington in 1920 (Case Study 3). Converting the Sun's luminosity into a mass-energy budget shows that it burns about 6 × 10¹¹ kg (600 million tonnes) of hydrogen per second and loses about 4.3 × 10⁹ kg of mass per second as radiation and neutrinos.

Quantum tunnelling and the Gamow peak

Two protons must approach to within about 1 fm (10⁻¹⁵ m) to fuse, where the Coulomb barrier is about 1.4 MeV. The mean thermal energy in the solar core, k_{B}T ≈ 1.35 keV, is about a thousand times smaller. Classically, fusion would be impossible. George Gamow's 1928 theory of quantum tunnelling, applied to stars by Robert Atkinson and Fritz Houtermans in 1929, resolves this: the tunnelling probability scales as exp(−2πη), with η = Z₁Z₂e²/(4πε₀ħv). Multiplying this rising factor by the falling Maxwell–Boltzmann tail produces the Gamow peak, a narrow window of energies, about 6 keV for p + p in the Sun, where nearly all reactions occur. The steepness of the result explains why nuclear rates are expressed as power laws ε ∝ ρT^{ν} with large ν near a given temperature.

The proton–proton chain

The first step, p + p → ²H + e⁺ + ν_{e}, requires one proton to convert into a neutron by the weak interaction during the brief encounter. It is so slow that the mean lifetime of a proton in the solar core against it is roughly 10¹⁰ years, which is precisely why the Sun lives so long. The full network has three main branches:

        pp-I:   p + p → ²H + e⁺ + ν;   ²H + p → ³He + γ;   ³He + ³He → ⁴He + 2p
        pp-II:  ³He + ⁴He → ⁷Be + γ;   ⁷Be + e⁻ → ⁷Li + ν;   ⁷Li + p → 2 ⁴He
        pp-III: ⁷Be + p → ⁸B + γ;   ⁸B → ⁸Be + e⁺ + ν;   ⁸Be → 2 ⁴He

In the Sun, pp-I terminates about 83–85 per cent of chains, pp-II about 15–17 per cent and pp-III about 0.02 per cent (model values). The rare pp-III branch nevertheless produces the high-energy ⁸B neutrinos (up to about 15 MeV) that dominated early solar-neutrino experiments. The pp chain's energy generation scales approximately as T⁴ near solar core conditions.

The CNO cycle

In 1938–1939 Hans Bethe and, independently, Carl Friedrich von Weizsäcker showed that carbon, nitrogen and oxygen can act as catalysts:

        ¹²C + p → ¹³N + γ;  ¹³N → ¹³C + e⁺ + ν;  ¹³C + p → ¹⁴N + γ
        ¹⁴N + p → ¹⁵O + γ;  ¹⁵O → ¹⁵N + e⁺ + ν;  ¹⁵N + p → ¹²C + ⁴He

The net reaction is again 4p → ⁴He, but because the Coulomb barriers are higher the rate is far more temperature-sensitive, ε_{CNO} ∝ T^{16–20}. The slowest step, ¹⁴N + p, converts most of the CNO nuclei into nitrogen-14 during equilibrium burning, which is why CNO-processed material is nitrogen-rich. The CNO cycle supplies about 1 per cent of the Sun's energy but dominates in stars above about 1.3 M☉, whose cores are hotter. Bethe received the 1967 Nobel Prize in Physics for this work. Borexino detected CNO neutrinos from the Sun in 2020, the first direct confirmation that the cycle operates in stars.

Helium burning and the triple-alpha process

There is no stable nucleus with mass number 5 or 8, so helium cannot burn by adding one alpha particle at a time. At temperatures of about 10⁸ K, two alpha particles form unstable ⁸Be (lifetime about 10⁻¹⁶ s), and occasionally a third alpha particle is captured before it decays: 3 ⁴He → ¹²C, releasing 7.27 MeV. Edwin Salpeter described this process in 1952. Fred Hoyle argued in 1953 that the observed abundance of carbon required a resonance in ¹²C near 7.7 MeV, and a level at 7.65 MeV was then found experimentally by Ward Whaling's group at Caltech, a celebrated example of a prediction based on the existence of the elements. The rate scales roughly as T⁴⁰ near 10⁸ K. Further capture, ¹²C(α, γ)¹⁶O, determines the carbon-to-oxygen ratio left in the core; its rate is still uncertain by tens of per cent and affects white-dwarf compositions, supernova models and even the predicted upper mass gap of black holes.

Advanced burning and the iron peak

In stars above about 8–10 M☉, successive core contractions ignite carbon (near 6–8 × 10⁸ K), neon (about 1.5 × 10⁹ K), oxygen (about 2 × 10⁹ K) and silicon burning (about 3 × 10⁹ K). Each stage releases less energy per unit mass while neutrino cooling (which escapes freely) grows steeply, so the stages accelerate: for a 15–25 M☉ star hydrogen burning lasts about 10⁷ years, helium about 10⁶ years, carbon hundreds to a few thousand years, neon and oxygen months to a year or so, and silicon about a day. Silicon burning produces nuclei near iron and nickel, at the peak of the binding-energy-per-nucleon curve (⁶²Ni has the highest binding energy per nucleon, ⁵⁶Fe the lowest mass per nucleon). Beyond the iron peak fusion consumes energy, so the core can no longer support itself by burning.

The origin of the elements

Elements heavier than iron are built mainly by neutron captures. In the slow (s-) process, neutron captures are slower than typical beta decays and the path follows the valley of stability; it operates chiefly in asymptotic-giant-branch stars, with neutrons from ¹³C(α, n)¹⁶O and ²²Ne(α, n)²⁵Mg. In the rapid (r-) process, enormous neutron fluxes drive nuclei far to the neutron-rich side before they decay; neutron-star mergers are now confirmed as one site (Case Study 8), while whether some core-collapse supernovae (including rare magnetorotational ones) contribute significantly is still debated. The p-process and νp-process make a handful of proton-rich isotopes. The synthesis framework was laid out in 1957 by Margaret Burbidge, Geoffrey Burbidge, William Fowler and Fred Hoyle ("B²FH") and independently by Alastair Cameron. Fowler shared the 1983 Nobel Prize in Physics with Chandrasekhar.

✏️ Your Turn

(a) Using atomic masses 1.007825 u and 4.002603 u, compute the energy released by converting four hydrogen atoms into one helium atom, and the fraction of the initial mass converted. (b) From L☉ and the solar constant 1,361 W m⁻², estimate the flux of solar neutrinos at Earth, given two neutrinos per 26.73 MeV released. (c) Compare k_{B}T at the solar centre (1.57 × 10⁷ K) with the p–p Coulomb barrier at 1 fm (1.44 MeV).

Answers: (a) Δm = 4 × 1.007825 − 4.002603 = 0.028697 u; × 931.494 MeV/u = 26.73 MeV. The fraction is 0.028697/4.0313 = 0.0071, i.e. 0.71 per cent (of which a few per cent, depending on branch, is carried off by neutrinos). (b) 26.73 MeV = 4.28 × 10⁻¹² J, so the reaction rate per square metre at Earth is 1,361 / 4.28 × 10⁻¹² = 3.18 × 10¹⁴ m⁻² s⁻¹, giving 6.4 × 10¹⁴ neutrinos m⁻² s⁻¹ = 6.4 × 10¹⁰ cm⁻² s⁻¹, in agreement with detailed models (about 6.5 × 10¹⁰ cm⁻² s⁻¹, mostly low-energy pp neutrinos). (c) k_{B}T = 1.381 × 10⁻²³ × 1.57 × 10⁷ J = 2.17 × 10⁻¹⁶ J = 1.35 keV. The barrier is 1440/1.35 ≈ 1,000 times larger; fusion proceeds only through tunnelling in the far tail of the energy distribution.

─────────────────────────────────
Lesson 7: Star Formation and the Initial Mass Function
─────────────────────────────────

📌 Key idea of this section:

        M_{J} = (5k_{B}T / Gμm_{H})^{3/2} (3 / 4πρ)^{1/2}          t_{ff} = (3π / 32Gρ)^{1/2}

Molecular clouds

Stars form in cold, dense molecular clouds, mostly of H₂, with temperatures of about 10–20 K and densities in cores of 10⁴–10⁶ molecules per cubic centimetre. Giant molecular clouds have masses of 10⁴–10⁷ M☉ and sizes of tens of parsecs. Because H₂ has no permanent dipole and is very hard to excite at 10 K, clouds are traced by carbon monoxide emission, dust continuum emission and dust extinction. Herschel imaging (2009–2013) showed that dense gas is organised into filaments with a characteristic width near 0.1 pc, and that most prestellar cores lie along them. The Milky Way as a whole converts gas into stars at only about 1–2 M☉ per year, and clouds convert only a few per cent of their mass into stars per free-fall time: star formation is slow and inefficient, regulated by turbulence, magnetic fields and feedback from young stars.

The Jeans criterion

James Jeans showed in 1902 that a uniform gas of temperature T and density ρ is unstable to gravitational collapse on scales larger than the Jeans length, λ_{J} ≈ c_{s}(π/Gρ)^{1/2}, where c_{s} is the sound speed. The corresponding Jeans mass, in the form derived from the virial theorem, is the key equation above (other conventions differ by factors of order unity). M_{J} ∝ T^{3/2}ρ^{−1/2}: cold, dense gas is most unstable. As a collapsing cloud stays nearly isothermal (it radiates efficiently while optically thin), its density rises and its Jeans mass falls, which suggests hierarchical fragmentation; fragmentation stops when the gas becomes optically thick and heats up, at a minimum fragment mass of a few thousandths of a solar mass.

Protostars and pre-main-sequence evolution

A collapsing core forms a hydrostatic protostar surrounded by an infalling envelope and, because of angular momentum, a disc. Observationally, young stellar objects are classified from Class 0 (deeply embedded, envelope mass exceeding stellar mass) through Class I and II (classical T Tauri stars with discs) to Class III (discs largely gone), over a total of a few million years. Accretion is episodic, as shown by outbursting FU Orionis objects. Bipolar outflows and jets carry away angular momentum; Herbig–Haro objects are where these jets strike surrounding gas. ALMA has resolved protoplanetary discs with rings and gaps, notably HL Tauri in 2014, showing that planet formation begins while the star is still very young.

Once accretion slows, a low-mass pre-main-sequence star contracts on its Kelvin–Helmholtz timescale. Fully convective stars descend nearly vertically on the H–R diagram along the Hayashi track (Chushiro Hayashi, 1961), then stars above roughly 0.5 M☉ develop radiative cores and move left along the Henyey track to the zero-age main sequence. A solar-mass star takes about 30–50 million years to reach the main sequence, a 10 M☉ star only about 10⁵ years. Massive stars actually reach the main sequence while still accreting, which raised the long-standing question of how radiation pressure fails to halt their growth; three-dimensional simulations and observations suggest accretion through discs and filaments, with radiation escaping through cavities.

The initial mass function

The distribution of stellar masses at birth is the initial mass function (IMF). Edwin Salpeter showed in 1955 that for masses above about 1 M☉ the number of stars per unit mass follows dN/dM ∝ M^{−2.35}. Below about 0.5–1 M☉ the IMF flattens; common forms are Kroupa's (2001) broken power law, with slope −1.3 between 0.08 and 0.5 M☉, and Chabrier's (2003) log-normal form at low masses. The IMF appears remarkably similar across most Milky Way environments, but there is evidence, still debated, for bottom-heavy IMFs in the cores of massive elliptical galaxies and for top-heavy IMFs in some starbursts and in the early Universe. The IMF determines how much light, how many supernovae and how many compact remnants a stellar population produces.

The IMF has a striking implication: most stars are low-mass M dwarfs (about three-quarters of stars in the solar neighbourhood), yet the rare massive stars dominate the light of young populations, the ionising radiation, the supernova rate and the production of oxygen and other alpha elements.

✏️ Your Turn

(a) Calculate the Jeans mass for a molecular cloud core with T = 10 K and n(H₂) = 10⁴ cm⁻³, taking μ = 2.33 and m_{H} = 1.674 × 10⁻²⁷ kg. (b) Compute its free-fall time. (c) For a Salpeter IMF from 0.1 to 100 M☉, what fraction of stars by number, and of mass, is in stars above 8 M☉?

Answers: (a) n = 10¹⁰ m⁻³, so ρ = nμm_{H} = 3.90 × 10⁻¹⁷ kg m⁻³. Then (5k_{B}T/Gμm_{H})^{3/2} = (6.905 × 10⁻²² J / 2.603 × 10⁻³⁷ kg m³ s⁻²)^{3/2} and (3/4πρ)^{1/2} combine to M_{J} ≈ 1.07 × 10³¹ kg ≈ 5.4 M☉. (b) t_{ff} = (3π/(32 × 6.674 × 10⁻¹¹ × 3.90 × 10⁻¹⁷))^{1/2} = 1.06 × 10¹³ s ≈ 3.4 × 10⁵ years. (c) Number fraction: ∫M^{−2.35}dM over 8–100 divided by the same over 0.1–100 = (8^{−1.35} − 100^{−1.35})/(0.1^{−1.35} − 100^{−1.35}) ≈ 0.0026, about one star in 400. Mass fraction: ∫M^{−1.35}dM gives (8^{−0.35} − 100^{−0.35})/(0.1^{−0.35} − 100^{−0.35}) ≈ 0.14, about 14 per cent. With a Kroupa IMF, which has fewer low-mass stars, both fractions are larger.

─────────────────────────────────
Lesson 8: Stellar Evolution — From the Main Sequence to the Final Stages
─────────────────────────────────

📌 Key idea of this section:

        t_{MS} ∝ M / L ≈ 10¹⁰ yr (M / M☉)^{−2.5}

Life on the main sequence

On the main sequence a star burns hydrogen in its core. As hydrogen is converted to helium, the mean molecular weight rises, and to maintain pressure the core contracts and heats slightly; luminosity rises slowly. The Sun arrived on the main sequence about 4.57 billion years ago roughly 30 per cent fainter than today, a fact that creates the "faint young Sun paradox" for the climate of the early Earth. It will grow about 10 per cent more luminous every billion years, which will end liquid water on Earth's surface in roughly 1–1.5 billion years (estimates vary with climate model).

Because the fuel available is proportional to M and the rate at which it is consumed is L, the main-sequence lifetime scales as M/L. With L ∝ M^{3.5}, t_{MS} ∝ M^{−2.5}. A 0.1 M☉ red dwarf, fully convective so that it can burn almost all of its hydrogen, will live for trillions of years, far longer than the present age of the Universe (13.8 billion years), so no red dwarf has yet left the main sequence. A 25 M☉ star lives about 7 million years. Cluster colour–magnitude diagrams turn this into a clock: the main-sequence turnoff of a cluster marks the mass whose lifetime equals the cluster's age. Globular clusters have turnoff masses near 0.8 M☉ and ages of about 11–13 billion years, a classical lower limit on the age of the Universe.

Low-mass stars: the red-giant branch and helium flash

When core hydrogen is exhausted in a star like the Sun, hydrogen burning moves to a shell around an inert helium core. The core contracts, the envelope expands and cools, and the star climbs the red-giant branch (RGB), reaching a radius of more than 100 R☉ and a luminosity of a few thousand L☉ at the tip. In stars below about 2 M☉ the helium core becomes electron-degenerate; its pressure no longer depends on temperature, so when helium ignites at about 10⁸ K and a core mass of about 0.47 M☉, the energy release raises the temperature without expanding the core, and burning runs away in the helium flash. The flash releases an enormous luminosity internally (of order 10¹⁰ L☉ for seconds) but is absorbed by the envelope and is not directly visible. Because all such stars ignite helium at nearly the same core mass, the RGB tip has nearly constant luminosity (M_{I} ≈ −4.0), a valuable distance indicator.

Helium burning and the asymptotic giant branch

After ignition, stars settle on the horizontal branch (in metal-poor populations) or the red clump (in metal-rich ones), burning helium in the core for about 10⁸ years. When core helium is exhausted, the star has a carbon–oxygen core, a helium-burning shell and a hydrogen-burning shell, and it ascends the asymptotic giant branch (AGB). The helium shell is thermally unstable and undergoes periodic thermal pulses every 10⁴–10⁵ years, which drive the s-process and dredge carbon and s-process elements to the surface, creating carbon stars. AGB stars pulsate as long-period (Mira) variables and lose mass in slow, dusty winds at rates up to 10⁻⁵–10⁻⁴ M☉ per year. They are a principal source of the Galaxy's dust and of carbon, nitrogen and s-process elements.

Planetary nebulae and white dwarfs

When the envelope has been almost entirely lost, the hot exposed core (over 30,000 K, eventually above 100,000 K) ionises the ejected gas, which glows as a planetary nebula for some 10⁴ years. The core then cools as a white dwarf. The initial–final mass relation, calibrated with white dwarfs in star clusters, shows that stars of initial mass 1 to about 8 M☉ (the upper boundary is uncertain, perhaps 6–10 M☉) leave white dwarfs of about 0.55 to about 1.3 M☉; the typical field white dwarf is about 0.6 M☉. The Sun will end as a white dwarf of roughly 0.5–0.55 M☉. Whether the expanding Sun will engulf the Earth is genuinely uncertain: its maximum radius on the RGB and AGB is comparable to 1 au, while mass loss will widen Earth's orbit.

Massive stars

Stars above about 8–10 M☉ ignite carbon non-degenerately and proceed through all the burning stages of Lesson 6, building an onion-skin structure of shells (H, He, C, Ne, O, Si) around an iron core. On the H–R diagram they move almost horizontally, becoming blue supergiants, yellow supergiants and red supergiants; Betelgeuse and Antares are red supergiants of roughly 12–20 M☉. Stellar winds, driven by radiation pressure on metal lines, remove much of the envelope of the most massive stars; stars above roughly 25–30 M☉ at solar metallicity can lose their hydrogen envelopes altogether and become Wolf–Rayet stars. Rates of mass loss are uncertain by factors of two to three, and clumping in winds led to downward revisions in the 2000s, increasing the importance of eruptive mass loss and binary interaction.

Binary interaction is not a detail. Studies of O stars (Sana et al. 2012) indicate that more than 70 per cent of massive stars exchange mass with a companion during their lives, and that roughly a quarter to a third of them merge. Mass transfer strips envelopes, spins up stars, creates blue stragglers and produces the progenitors of most stripped-envelope supernovae (Types Ib and Ic). Single-star evolution is therefore an idealisation for many massive stars.

Very massive and metal-poor stars

Stars with helium cores of about 65–130 M☉ are expected to encounter the pair-instability: at high temperatures photons convert to electron–positron pairs, softening the equation of state and triggering collapse and explosive oxygen burning that disrupts the whole star without leaving a remnant. Slightly less massive cores undergo pulsational pair-instability episodes. This predicts a gap in the black-hole mass distribution between roughly 50 and 130 M☉, the exact edges depending on the uncertain ¹²C(α, γ)¹⁶O rate. The detection of GW190521 (2020), a merger involving a black hole of about 85 M☉, challenged this picture and is usually explained by hierarchical mergers or uncertainties in the models.

✏️ Your Turn

(a) Using t_{MS} = 10¹⁰ yr (M/M☉)^{−2.5}, estimate the main-sequence lifetimes of 0.5, 2 and 10 M☉ stars. (b) A star cluster has a main-sequence turnoff at 2.5 M☉. Estimate its age. (c) Estimate the age of a cluster with a turnoff of 1 M☉, and state why the result is only approximate.

Answers: (a) 0.5 M☉: 10¹⁰ × 0.5^{−2.5} = 5.7 × 10¹⁰ yr; 2 M☉: 1.8 × 10⁹ yr; 10 M☉: 3.2 × 10⁷ yr. Detailed models give roughly 1 × 10⁹ yr for 2 M☉ and 2–2.5 × 10⁷ yr for 10 M☉, so the simple scaling overestimates at higher masses. (b) Solving 2.5^{−2.5} × 10¹⁰ yr: 2.5^{2.5} = 9.9, so t ≈ 1.0 × 10⁹ years; equivalently, a 1 Gyr cluster has turnoff mass 10^{0.4} = 2.5 M☉. (c) The lifetime of a 1 M☉ star is about 10¹⁰ yr, so the cluster is about 10 billion years old. In practice ages come from fitting isochrones, and depend on composition, convective overshoot, helium abundance and distance; for old globular clusters the systematic uncertainty is about 1–2 billion years.

─────────────────────────────────
Lesson 9: Compact Remnants — White Dwarfs, Neutron Stars and Black Holes
─────────────────────────────────

📌 Key idea of this section:

        M_{Ch} ≈ 5.83 / μ_{e}² M☉ ≈ 1.4 M☉          R_{s} = 2GM / c² ≈ 2.95 km (M / M☉)

Degeneracy pressure

When nuclear burning ends, a stellar core can avoid collapse only through a pressure that does not depend on temperature. Electrons obey the Pauli exclusion principle; compressed to high density, they fill all momentum states up to the Fermi momentum, which rises as n_{e}^{1/3}. Ralph Fowler showed in 1926 that this degeneracy pressure supports white dwarfs. For non-relativistic electrons P ∝ ρ^{5/3}, which leads to a mass–radius relation R ∝ M^{−1/3}: more massive white dwarfs are smaller. When the electrons become relativistic, P ∝ ρ^{4/3}, the n = 3 polytrope, and there is a unique mass at which a stable configuration exists.

The Chandrasekhar limit

Subrahmanyan Chandrasekhar derived this maximum in 1930–1931: for a white dwarf with μ_{e} = 2 nucleons per electron (as for helium, carbon or oxygen), the limit is about 1.46 M☉ for an idealised non-rotating star; Coulomb corrections, general relativity and electron captures reduce the practical maximum to about 1.37–1.38 M☉ for carbon–oxygen white dwarfs. Chandrasekhar's result, initially attacked by Eddington in 1935, earned him a share of the 1983 Nobel Prize in Physics. Above this mass, degeneracy pressure cannot halt collapse.

White dwarfs

The first white dwarf identified as such, Sirius B, was predicted from the wobble of Sirius by Friedrich Bessel in 1844 and first seen by Alvan Graham Clark in 1862. Walter Adams's 1915 spectrum showed it to be hot despite its faintness, implying a radius comparable to the Earth's. Modern values are M = 1.02 M☉, R ≈ 0.0084 R☉ (about 5,800 km) and T_{eff} ≈ 25,000 K; its gravitational redshift, measured with Hubble at about 80 km s⁻¹, agrees with general relativity. White dwarfs have no energy source and cool over billions of years; their interiors eventually crystallise, a process detected directly in the Gaia H–R diagram in 2019 (Tremblay et al.) as a pile-up caused by released latent heat. Because cooling is well understood, the faint end of the white-dwarf luminosity function gives an independent age for the Galactic disc of about 8–11 billion years.

Neutron stars

Above the Chandrasekhar mass, electrons are captured onto protons (inverse beta decay) and the core collapses to nuclear density, about 2.8 × 10¹⁷ kg m⁻³, where neutron degeneracy and the repulsive nuclear force halt it. Walter Baade and Fritz Zwicky proposed in 1934 that supernovae produce neutron stars. A neutron star of 1.4 M☉ has a radius of about 11–13 km (NICER X-ray timing and GW170817 tidal-deformability measurements now constrain this to roughly ±1 km), a surface gravity about 10¹¹ times Earth's and an escape speed more than half the speed of light. The maximum mass depends on the unknown equation of state of dense matter (the Tolman–Oppenheimer–Volkoff limit); observed masses of about 2.0–2.1 M☉ (PSR J0348+0432, PSR J0740+6620 at 2.08 ± 0.07 M☉) imply a maximum of at least about 2.1 M☉, and most estimates fall in the range 2.2–2.4 M☉.

Pulsars

Conservation of angular momentum and magnetic flux during collapse produces neutron stars that spin rapidly and have magnetic fields of 10⁸–10⁹ tesla (10¹²–10¹³ gauss) or more. Beams of radio emission along the magnetic axis, misaligned with the rotation axis, sweep past Earth like a lighthouse: a pulsar (Case Study 4). Pulsars slow down as they radiate their rotational energy E = ½Iω², where I ≈ 10³⁸ kg m² is the moment of inertia. The spin-down luminosity, characteristic age and dipole field are

        Ė = 4π²IṖ / P³          τ_{c} = P / 2Ṗ          B ≈ 3.2 × 10¹⁵ (PṖ)^{1/2} T

Over 3,000 radio pulsars are known. Millisecond pulsars, spun up by accretion from a companion, are extraordinarily stable clocks; pulsar timing arrays (NANOGrav, EPTA, PPTA, CPTA) reported evidence in June 2023 for a nanohertz gravitational-wave background, probably from supermassive black-hole binaries. Magnetars have fields of 10¹⁰–10¹¹ T and power giant flares and some fast radio bursts, as shown by the 2020 burst from SGR 1935+2154.

Black holes

If the remnant exceeds the maximum neutron-star mass, nothing known can stop collapse. Karl Schwarzschild found the exact spherically symmetric vacuum solution of Einstein's equations in 1916; its event horizon has radius R_{s} = 2GM/c². Rotating black holes are described by the Kerr solution (1963) and, by the no-hair results, by mass and spin alone (charge being negligible astrophysically). The innermost stable circular orbit lies at 3R_{s} for a non-rotating hole, which sets the inner edge of accretion discs and the maximum orbital frequency of inspiralling binaries.

Stellar-mass black holes were first identified in X-ray binaries: Cygnus X-1, discovered in 1964, was argued in 1972 to contain a compact object too massive to be a neutron star; its black-hole mass is now estimated at about 21 M☉ (Miller-Jones et al. 2021). About twenty X-ray binaries have dynamically measured black-hole masses, typically 5–20 M☉, and Gaia astrometry has found dormant black holes in wide binaries (Gaia BH1, BH2 and in 2024 Gaia BH3, at about 33 M☉). Gravitational-wave detectors had observed about 90 compact-binary mergers by the end of the third observing run (2020), and the fourth run (2023–2025) added well over 200 further candidates, mostly binary black holes of 5–100 M☉. Supermassive black holes are beyond our scope, but the Event Horizon Telescope images of M87* (2019) and Sagittarius A* (2022) confirmed the predicted horizon-scale shadow.

✏️ Your Turn

(a) Compute the mean density of Sirius B (1.02 M☉, R = 5,800 km) and of a 1.4 M☉ neutron star of radius 12 km. (b) The Crab pulsar has P = 0.0334 s and Ṗ = 4.21 × 10⁻¹³. Compute its spin-down luminosity, characteristic age and dipole field, and compare the age with the supernova of AD 1054. (c) Compute the Schwarzschild radius of a 62 M☉ black hole and of the Sun.

Answers: (a) Sirius B: 2.03 × 10³⁰ kg / (4π(5.8 × 10⁶ m)³/3) = 2.5 × 10⁹ kg m⁻³, about 2.5 tonnes per cubic centimetre. Neutron star: 2.78 × 10³⁰ kg / 7.24 × 10¹² m³ = 3.8 × 10¹⁷ kg m⁻³, slightly above nuclear density. (b) Ė = 4π² × 10³⁸ × 4.21 × 10⁻¹³ / 0.0334³ = 4.5 × 10³¹ W, roughly 10⁵ L☉, which powers the whole Crab Nebula's synchrotron emission. τ_{c} = 0.0334 / (2 × 4.21 × 10⁻¹³) = 3.97 × 10¹⁰ s ≈ 1,260 years; the true age (972 years in 2026) is smaller because the formula assumes a birth period much shorter than today's, whereas the Crab was probably born with P₀ ≈ 19 ms, and because its braking index (about 2.5) differs from the pure-dipole value of 3. B ≈ 3.2 × 10¹⁵ × (0.0334 × 4.21 × 10⁻¹³)^{1/2} = 3.8 × 10⁸ T (3.8 × 10¹² G). (c) R_{s} = 2GM/c² = 2.95 km per solar mass, so 2.95 km for the Sun and 183 km for 62 M☉ (the remnant of GW150914).

─────────────────────────────────
Lesson 10: Supernovae, Close Binaries and Gravitational Waves
─────────────────────────────────

📌 Key idea of this section:

        E_{bind} ≈ (3/5) GM_{NS}² / R_{NS} ≈ 3 × 10⁴⁶ J,  ~99 % carried away by neutrinos

Classification

Supernovae are classified by their spectra near peak light. Type II show hydrogen; Type I do not. Type Ia show strong silicon absorption, Type Ib show helium but no hydrogen, and Type Ic show neither hydrogen nor helium (broad-lined Ic events accompany long gamma-ray bursts). Physically, the division is different: Type Ia are thermonuclear explosions of white dwarfs, while Types II, Ib and Ic are core-collapse events in massive stars, the Ib and Ic having lost their outer envelopes beforehand by winds or binary stripping. Type II are further divided by light curve into II-P (plateau, the most common, from red supergiants), II-L, IIn (interacting with dense circumstellar material) and IIb.

Core collapse

When the iron core of a massive star reaches roughly 1.3–2 M☉, electron captures and photodisintegration of iron remove pressure support and the core collapses in a few tenths of a second, reaching about a quarter of the speed of light. At nuclear density the inner core stiffens and rebounds, launching a shock. The shock stalls at a radius of about 100–200 km within tens of milliseconds, sapped by photodisintegration and neutrino losses. What revives it is still being worked out: the leading mechanism is heating by a small fraction of the enormous neutrino flux, aided by multidimensional convection and the standing accretion shock instability. Three-dimensional simulations began producing successful explosions consistently only in the late 2010s, and whether a given star explodes or collapses quietly to a black hole depends on its core structure in a complicated, non-monotonic way. Searches for "failed supernovae" have found a few candidates in which a red supergiant vanished.

The energy budget is dominated by the gravitational binding energy of the new neutron star, about 3 × 10⁴⁶ J. Roughly 99 per cent leaves as neutrinos of all flavours over about 10 seconds; about 10⁴⁴ J (the "foe", 10⁵¹ erg) goes into the kinetic energy of the ejecta, and only about 10⁴² J into light. Core-collapse supernovae occur in the Milky Way at roughly 1.5–3 per century; the last observed with the naked eye in the Galaxy was in 1604 (Kepler's, a Type Ia), and the youngest known Galactic remnant, G1.9+0.3, exploded around 1900 but was hidden by dust.

Thermonuclear (Type Ia) supernovae

A carbon–oxygen white dwarf approaching the Chandrasekhar mass ignites carbon in its degenerate core. Because degenerate matter cannot expand to cool, burning runs away, a flame (probably transitioning from subsonic deflagration to supersonic detonation) incinerates the star, and no remnant is left. About 0.3–0.8 M☉ of radioactive ⁵⁶Ni is produced; its decay chain ⁵⁶Ni → ⁵⁶Co → ⁵⁶Fe (half-lives 6.1 and 77.2 days) powers the light curve, as first proposed by Truran, Arnett and Cameron (1967) and by Colgate and McKee (1969). Type Ia supernovae are the main source of iron in the Universe.

The progenitor problem remains unsolved. In the single-degenerate scenario a white dwarf accretes from a non-degenerate companion; in the double-degenerate scenario two white dwarfs merge. Neither the predicted surviving companions nor the expected hydrogen from them are generally seen, and several lines of evidence, including the existence of sub-Chandrasekhar explosions triggered by a surface helium detonation (the "double-detonation" model), suggest that more than one channel contributes. The nearby SN 2011fe in M101 ruled out a red-giant companion for that event.

Standardisable candles

Type Ia supernovae reach peak absolute magnitudes of M_{B} ≈ −19.3, with an intrinsic scatter of about 0.3–0.5 magnitudes. Mark Phillips showed in 1993 that brighter events decline more slowly (the Phillips relation, often quantified by Δm₁₅, the B-band decline in the first 15 days after peak). Correcting for decline rate and colour reduces the scatter to about 0.12–0.15 magnitudes, about 6–7 per cent in distance, and they can be seen to redshifts above 1. This is the basis of the 1998 discovery of cosmic acceleration (Case Study 7). Today the SH0ES collaboration, calibrating supernovae with Cepheids anchored on parallaxes, finds a Hubble constant of about 73 km s⁻¹ Mpc⁻¹, while the cosmic microwave background (Planck) implies about 67.4 km s⁻¹ Mpc⁻¹, a roughly 5σ "Hubble tension" whose resolution, whether systematic error or new physics, is one of the main open questions in cosmology. Independent calibrations with the tip of the red-giant branch give intermediate values near 70, and JWST observations, which have confirmed the Hubble Space Telescope Cepheid photometry, have so far not resolved the disagreement.

Close binaries and compact-object mergers

Mass transfer in close binaries produces cataclysmic variables and classical novae (thermonuclear runaways on accreting white dwarfs), X-ray binaries, millisecond pulsars and, ultimately, double compact objects. A double compact binary loses orbital energy to gravitational radiation. The first evidence came from the Hulse–Taylor binary pulsar PSR B1913+16, discovered in 1974, whose orbital period of 7.75 hours shrinks at the rate predicted by general relativity to within about 0.2 per cent; Russell Hulse and Joseph Taylor received the 1993 Nobel Prize in Physics.

To leading (quadrupole) order, the gravitational-wave frequency evolution depends on the masses only through the chirp mass,

        𝓜 = (m₁m₂)^{3/5} / (m₁ + m₂)^{1/5}

which is therefore the best-measured parameter of an inspiral. The signal frequency is twice the orbital frequency, rising until merger. A crude estimate of the frequency at the end of the inspiral, taking the innermost stable circular orbit of a test particle around total mass M, is f_{GW} ≈ c³/(6^{3/2}πGM) ≈ 4.4 kHz (M☉/M). The LIGO detectors (two 4-km interferometers at Hanford and Livingston), joined by Virgo in Italy (from 2017) and KAGRA in Japan (from 2020), are sensitive from about 10 Hz to a few kHz, matching stellar-mass compact binaries (Case Study 8).

Open questions

Major open problems include the core-collapse explosion mechanism and the mapping from progenitor mass to remnant; the progenitors of Type Ia supernovae; the formation channels of merging black holes (isolated binaries, dense clusters, or other routes); the neutron-star equation of state; the origin of r-process elements and of the lightest neutron stars and heaviest black holes; the role of rotation and magnetic fields in massive-star evolution; and the solar abundance problem. A Galactic core-collapse supernova, expected on average every 30–60 years, would deliver thousands of neutrino events to Super-Kamiokande, IceCube, JUNO and DUNE and possibly a gravitational-wave signal, testing these ideas directly.

✏️ Your Turn

(a) A Type Ia supernova reaches peak m_{B} = 16.7 with negligible extinction. Taking M_{B} = −19.3, find its distance. (b) Compute the chirp mass of a binary with m₁ = 36 M☉ and m₂ = 29 M☉, and estimate f_{GW} at the ISCO for M = 65 M☉. (c) Late Type Ia and SN 1987A light curves are powered by ⁵⁶Co decay (mean life 111.4 days). By how many magnitudes per 100 days should the luminosity fall if all the decay energy is trapped?

Answers: (a) μ = 16.7 − (−19.3) = 36.0, so d = 10^{36.0/5 + 1} pc = 10^{8.2} pc = 1.58 × 10⁸ pc ≈ 158 Mpc. (b) 𝓜 = (36 × 29)^{0.6} / 65^{0.2} = 28.1 M☉, close to the published source-frame value for GW150914 of about 28 M☉ (about 30 M☉ in the detector frame, which is redshifted by a factor 1 + z). f_{GW} ≈ 4.4 kHz / 65 ≈ 68 Hz; the observed signal swept from about 35 Hz to a peak near 150–250 Hz because the final plunge and merger extend beyond the ISCO estimate. (c) L ∝ exp(−t/τ), so Δm = 2.5 log₁₀(e) × Δt/τ = 1.0857 × 100/111.4 = 0.98 magnitudes per 100 days, exactly the decline observed in SN 1987A during 1987–1988 before gamma rays began to escape.

═════════════════════════════════════════════
Case Studies
═════════════════════════════════════════════

The following case studies trace how stellar astrophysics was built, from the first measurement of a stellar distance to the first gravitational waves from colliding stellar remnants. Each illustrates a particular combination of instrument, theory and interpretation, and each left questions that are still being worked on.

1838 Bessel and 61 Cygni — the first stellar parallax

Since Aristarchus and Copernicus, the absence of measurable stellar parallax had been an argument against the Earth's motion. By the 1830s the Earth's orbit was not in doubt, but parallaxes are so small that measuring one required instruments and methods able to detect shifts below a third of an arcsecond, comparable to the apparent width of a coin seen from more than ten kilometres away. Three astronomers succeeded almost simultaneously. Friedrich Wilhelm Bessel at Königsberg announced in late 1838 a parallax of 0.314″ (published as 0.3136″) for 61 Cygni; Thomas Henderson at the Cape of Good Hope had measured α Centauri in 1832–1833 but published only in 1839; and Friedrich Georg Wilhelm Struve at Dorpat published a value for Vega in 1837 and a revised one in 1840.

Bessel's choice of target was shrewd. 61 Cygni was not bright but had the largest proper motion then known (about 5.2″ per year, which earned it the name "Bessel's Flying Star"), suggesting it was nearby. He used a Fraunhofer heliometer, a refractor whose objective lens was split in two so that the two half-images could be displaced to measure small angles between stars, and measured 61 Cygni relative to two faint comparison stars repeatedly over more than a year, carefully modelling refraction and temperature effects on the instrument.

His value, 0.314″, implies a distance of about 3.2 pc (10.4 light-years). The modern value from Gaia is about 0.286″, or 3.5 pc (11.4 light-years); Bessel's error of about 10 per cent was remarkable for the time. Henderson's α Centauri value of about 1″ was larger than the true 0.75″, while Struve's Vega values varied considerably, partly because Vega's parallax (0.13″) is much smaller.

The result established the scale of interstellar space and showed that even the nearest stars lie hundreds of thousands of astronomical units away. It opened the possibility of converting apparent brightness into true luminosity, the step on which Hertzsprung and Russell built their diagram. Photographic parallaxes from the 1900s, Hipparcos in the 1990s and Gaia from 2014 onwards extended the method from a handful of stars to more than a billion; Gaia's best parallaxes are about a thousand times more precise than Bessel's.

1911–1914 Hertzsprung, Russell and the diagram of the stars

By 1900 the Harvard spectral classification provided a temperature-like sequence for hundreds of thousands of stars, and a few hundred parallaxes gave luminosities. Ejnar Hertzsprung, a Danish chemical engineer turned astronomer, noticed in papers of 1905 and 1907 that red stars came in two very different kinds: luminous stars with narrow spectral lines and faint ones with normal lines. He called them giants and dwarfs (the terms came into general use later). In 1911 he published colour–magnitude diagrams for the Pleiades and Hyades clusters, where all stars share the same distance.

Henry Norris Russell at Princeton reached the same conclusion independently, using parallaxes measured in part by himself and Arthur Hinks. He presented a plot of absolute magnitude against spectral class at a scientific meeting in December 1913 and published it in 1914, in Nature and in Popular Astronomy ("Relations between the spectra and other characteristics of the stars"). The plot showed the main sequence and a separate group of giants.

Russell interpreted the diagram as an evolutionary sequence, with stars contracting from red giants to hot dwarfs and then cooling down the main sequence. This was wrong, but reasonable without knowledge of nuclear energy. The correct reading came only after the theory of stellar structure and nuclear burning: the main sequence is a sequence in mass at fixed evolutionary stage, and stars move off it into the giant region when core hydrogen is exhausted. By the 1950s cluster H–R diagrams compared with stellar models (Sandage and Schwarzschild 1952; Hoyle and Schwarzschild 1955) had turned turnoff points into ages.

The diagram has remained central. Gaia DR2 (2018) produced the most detailed version yet, from about four million stars with excellent parallaxes, revealing fine structure such as the double white-dwarf sequence, the crystallisation pile-up and the Jao gap. Modern ages, metallicities and masses for exoplanet hosts and Galactic archaeology still rest on fitting stars to model isochrones in this plane.

1920 Eddington and the source of stellar energy

At the 1920 meeting of the British Association for the Advancement of Science in Cardiff, Arthur Stanley Eddington gave a presidential address to its mathematics and physics section titled "The Internal Constitution of the Stars". Francis Aston had just measured, with his mass spectrograph, that the helium atom is lighter than four hydrogen atoms by about 0.8 per cent (modern value 0.71 per cent). Eddington pointed out that if a star contained a few per cent hydrogen and could convert it into helium, it could shine for billions of years, resolving the contradiction between Kelvin's timescale and geological evidence that the Earth was far older than tens of millions of years.

Eddington's argument was heuristic: classical physics said the Sun's centre was far too cold for nuclei to overcome their Coulomb repulsion. He famously answered critics who said the stars were not hot enough by telling them to "go and find a hotter place", a remark in his 1926 book. The missing piece was quantum tunnelling (Gamow 1928), applied to stars by Atkinson and Houtermans in 1929. In 1938 Bethe and Critchfield worked out the proton–proton reaction, and in 1939 Bethe's paper "Energy Production in Stars" gave a quantitative theory of the pp chain and the CNO cycle, with energy rates matching the Sun's luminosity.

Eddington's broader legacy was the physics of stellar interiors: radiative equilibrium, the role of radiation pressure, the mass–luminosity relation (1924) and the Eddington luminosity, presented in his 1926 monograph of the same title as the address. Some of his views did not survive (he long held the interior to be radiative throughout and resisted the Chandrasekhar limit). The final, direct confirmation that nuclear fusion powers the Sun came only with solar-neutrino experiments, and the detection of pp neutrinos by Borexino in 2014 showed that the first reaction in the pp chain is happening now in the solar core.

1967 Jocelyn Bell Burnell and the discovery of pulsars

In 1967 Jocelyn Bell, a Cambridge graduate student supervised by Antony Hewish, was operating the Interplanetary Scintillation Array at the Mullard Radio Astronomy Observatory: a 1.8-hectare (4.5-acre) field of more than 1,000 posts and 2,000 dipoles working at 81.5 MHz, which she had helped to build. It was designed to study the twinkling of compact radio sources caused by the solar wind. Its output was recorded on chart paper, about 30 metres per day, which she analysed by hand. In August 1967 she noticed a small anomaly, "a bit of scruff", that recurred at the same sidereal time.

High-speed recordings in November 1967 showed a train of pulses separated by 1.337 seconds and stable to better than one part in 10⁷. The precision suggested an artificial source, and the group half-seriously labelled it "LGM-1" (for "Little Green Men"). Bell soon found a second source in a different part of the sky with a period of about 1.2 s, making an artificial explanation implausible. The discovery paper, by Hewish, Bell, Pilkington, Scott and Collins, was published in Nature in February 1968. The short pulse durations (tens of milliseconds) limited the emitting region to a few thousand kilometres, and the dispersion of pulse arrival times with frequency placed the source within the Galaxy.

The source, now PSR B1919+21, was soon interpreted by Thomas Gold (1968), following earlier suggestions by Franco Pacini (1967), as a rotating magnetised neutron star. White dwarfs could not spin or pulsate this fast without breaking apart. The discovery in 1968 of the 33-millisecond pulsar in the Crab Nebula, at the site of the supernova of 1054, and its measured slow-down, which supplied exactly the power the nebula radiates, confirmed the model and linked neutron stars to supernovae as Baade and Zwicky had proposed.

Hewish and Martin Ryle shared the 1974 Nobel Prize in Physics; the exclusion of Bell has been widely discussed ever since, and she has repeatedly commented on it with notable generosity. In 2018 she received the Special Breakthrough Prize in Fundamental Physics and donated the US$3 million to fund graduate studentships for under-represented groups in physics. Pulsars went on to test general relativity (the Hulse–Taylor binary of 1974 and the double pulsar of 2003), to provide the first known exoplanets (around PSR B1257+12, 1992) and to form galactic-scale gravitational-wave detectors.

1968–2002 The solar neutrino problem and its resolution

If fusion powers the Sun, about 6.5 × 10¹⁰ neutrinos cm⁻² s⁻¹ should pass through the Earth. Raymond Davis Jr. built a detector containing 615 tonnes of the cleaning fluid perchloroethylene (C₂Cl₄) in the Homestake gold mine, South Dakota, 1,478 m underground. A solar neutrino could convert ³⁷Cl into radioactive ³⁷Ar (threshold 0.814 MeV, sensitive mainly to ⁸B and ⁷Be neutrinos), and every few weeks a few argon atoms were extracted and counted. John Bahcall computed the expected rate. The first results (Davis, Harmer and Hoffman 1968) were already too low, and the final average over 1970–1994 was 2.56 ± 0.23 SNU (solar neutrino units, 10⁻³⁶ captures per target atom per second), about one-third of the standard-solar-model prediction of about 8 SNU.

For two decades the discrepancy was treated with suspicion on all sides: perhaps the experiment missed atoms, perhaps the solar model's central temperature was slightly wrong (the ⁸B flux scales roughly as T_{c}^{24}), or perhaps neutrinos changed in flight. Kamiokande in Japan (from 1987) detected ⁸B neutrinos in real time by electron scattering in water, confirmed that they came from the direction of the Sun, and measured about half of the expected flux. The gallium experiments SAGE and GALLEX in the 1990s, sensitive to the low-energy pp neutrinos whose flux is fixed by the solar luminosity, measured about 55–60 per cent of predictions. Helioseismology meanwhile confirmed the solar model's sound-speed profile to a fraction of a per cent, leaving little room for an astrophysical solution.

The resolution was neutrino flavour transformation. Bruno Pontecorvo had suggested neutrino oscillations in 1957–1968; Lincoln Wolfenstein (1978) and Stanislav Mikheyev and Alexei Smirnov (1985) showed that neutrino interactions with electrons in matter can greatly enhance the conversion of electron neutrinos inside the Sun (the MSW effect). In 1998 Super-Kamiokande found decisive evidence for oscillation of atmospheric neutrinos. In 2001–2002 the Sudbury Neutrino Observatory in Canada, using 1,000 tonnes of heavy water, measured both the electron-neutrino flux (charged-current reactions) and the total flux of all flavours (neutral-current reactions on deuterium). The total ⁸B flux, about 5 × 10⁶ cm⁻² s⁻¹, agreed with the solar model, while only about one-third arrived as electron neutrinos.

The episode confirmed the standard solar model and showed that neutrinos have mass, physics beyond the original Standard Model of particle physics. Davis and Masatoshi Koshiba shared the 2002 Nobel Prize in Physics (with Riccardo Giacconi for X-ray astronomy), and Takaaki Kajita and Arthur McDonald received the 2015 prize for the discovery of neutrino oscillations. Borexino later measured the pp, ⁷Be, pep and CNO neutrinos individually, turning the Sun into a calibrated neutrino source and a probe of its own core composition.

1987 SN 1987A — a supernova on our doorstep

On 23–24 February 1987 a supernova was seen in the Large Magellanic Cloud, about 50 kpc (roughly 160,000–170,000 light-years) away, the nearest observed since Kepler's of 1604. Ian Shelton at Las Campanas Observatory in Chile found it on a photographic plate, and Oscar Duhalde noticed it by eye the same night. For the first time the progenitor was known in advance: Sanduleak −69° 202, a blue supergiant of about 18–20 M☉. That the star was blue rather than red was a surprise, now attributed to low metallicity or, more probably, to a merger with a companion some 20,000 years before the explosion.

A few hours before the first light from the explosion was recorded, neutrino detectors recorded a burst from the collapse: 11 events in Kamiokande-II (Japan), 8 in IMB (Ohio, USA) and 5 in Baksan (USSR), all within about 13 seconds, on 23 February at 07:35 UT. These two dozen events matched the predictions of core-collapse theory: a total energy of about 3 × 10⁴⁶ J emitted in neutrinos over seconds, with mean energies of 10–15 MeV. They also set upper limits on the neutrino mass (roughly below 15–20 eV from the spread in arrival times) and demonstrated that neutrinos travel at essentially the speed of light.

The light curve was unusual, rising slowly to a peak of V ≈ 2.9 in May 1987 because the compact blue progenitor lost much energy to adiabatic expansion. From mid-1987 the luminosity declined at almost exactly the rate of ⁵⁶Co decay, implying about 0.07 M☉ of ⁵⁶Ni had been synthesised; the detection of ⁵⁶Co gamma-ray lines and of early X-rays showed that the ejecta were mixed more than one-dimensional models predicted. Hubble images from 1990 showed a ring of gas, ejected by the progenitor about 20,000 years earlier, which the blast wave began to light up in hot spots from the mid-1990s.

For decades the expected neutron star was not seen. ALMA found a warm dust "blob" in 2019 consistent with a hidden source, and in 2024 JWST spectroscopy (Fransson et al.) detected narrow emission lines of ionised argon at the centre that are best explained by a young neutron star or pulsar-wind nebula ionising the surrounding ejecta. SN 1987A remains the best-studied supernova and the template for testing explosion and neutrino physics, and it underlines what a modern Galactic supernova, likely to produce thousands of neutrino events, could teach.

1998 Type Ia supernovae and the accelerating Universe

By the early 1990s two teams set out to measure the deceleration of cosmic expansion using Type Ia supernovae as standardised candles: the Supernova Cosmology Project led by Saul Perlmutter at Lawrence Berkeley National Laboratory (from 1988) and the High-Z Supernova Search Team led by Brian Schmidt, with Adam Riess as lead author of its key paper. Both relied on Mark Phillips's 1993 width–luminosity relation, on CCD cameras on 4-m telescopes that could find supernovae in batches (by comparing images taken weeks apart just before new moon), and on follow-up with Hubble and the Keck telescopes.

Both teams found that distant supernovae, at redshifts around 0.3–0.9, were on average 10–15 per cent more distant (about 0.2–0.3 magnitudes fainter) than expected in a low-density universe (Ω_{m} ≈ 0.2) without a cosmological constant. Riess et al. (1998, Astronomical Journal, 16 high-redshift supernovae) and Perlmutter et al. (1999, Astrophysical Journal, 42 high-redshift supernovae) concluded that the expansion is accelerating, requiring a positive cosmological constant or "dark energy" with Ω_{Λ} ≈ 0.7.

The result was checked against alternatives: grey intergalactic dust that dims without reddening, evolution of supernova properties with cosmic time, and selection effects. Observations of supernovae at z > 1, where the Universe was decelerating and supernovae appear relatively brighter, ruled out simple dust or evolution models by 2004. Independent evidence came from the cosmic microwave background (flat geometry, Ω_{total} ≈ 1, combined with Ω_{m} ≈ 0.3) and baryon acoustic oscillations. Perlmutter, Schmidt and Riess shared the 2011 Nobel Prize in Physics.

The physics of a white-dwarf explosion thus became a pillar of cosmology. Current samples (Pantheon+, DES, ZTF and soon the Rubin Observatory's Legacy Survey of Space and Time, which may find hundreds of thousands) aim to test whether dark energy evolves; combined analyses with DESI baryon acoustic oscillation data in 2024–2025 hinted at evolving dark energy at the 2.5–4σ level, a result not yet established. Systematic uncertainties in the supernova standardisation, including dependence on host-galaxy mass and dust, are now the limiting factor.

2015–2017 GW150914 and GW170817 — hearing stars collide

On 14 September 2015 at 09:50:45 UTC, the two Advanced LIGO detectors, in their final days of engineering running before the first observing run, recorded a signal now called GW150914. It arrived at Livingston 6.9 ms before Hanford, swept upward in frequency from about 35 to 250 Hz over about 0.2 seconds and reached a peak strain of 1.0 × 10⁻²¹, changing the relative length of the 4-km arms by about 4 × 10⁻¹⁸ m, roughly 1/400 of a proton's diameter. The combined signal-to-noise ratio was 24. Comparison with numerical-relativity waveforms showed the merger of two black holes of about 36 and 29 M☉ at a luminosity distance of about 410 Mpc (with an uncertainty of roughly ±40 per cent), forming a 62 M☉ black hole. About 3.0 ± 0.5 M☉c² (about 5 × 10⁴⁷ J) was radiated as gravitational waves, with a peak power of about 3.6 × 10⁴⁹ W, more than the combined light output of all the stars in the observable Universe.

The detection (announced in February 2016) was the first direct observation of gravitational waves and of a binary black hole, and it showed that stellar black holes heavier than any known from X-ray binaries exist and merge within the age of the Universe. Rainer Weiss, Barry Barish and Kip Thorne shared the 2017 Nobel Prize in Physics. The waveform agreed with general relativity in the strong-field regime and allowed the first tests of the "ringdown" of the final black hole.

On 17 August 2017 at 12:41:04 UTC, LIGO and Virgo recorded GW170817, a much longer signal (about 100 seconds in the detectors' band) from two neutron stars with a chirp mass of 1.188 M☉ and total mass about 2.74 M☉, at about 40 Mpc. The Fermi Gamma-ray Burst Monitor detected a short gamma-ray burst, GRB 170817A, 1.7 seconds after the merger, and the three-detector localisation (about 28 square degrees) let astronomers find an optical counterpart, the kilonova AT 2017gfo in the galaxy NGC 4993, about 11 hours later. Some 70 observatories on all continents followed it from radio to gamma rays.

The kilonova's rapid evolution from blue to red, with a reddening attributed to the high opacity of lanthanides, showed that a few hundredths of a solar mass of r-process material had been made, establishing neutron-star mergers as an r-process site; strontium was later identified in its spectrum. The 1.7-second delay over 130 million light-years constrained the difference between the speed of gravity and of light to less than about one part in 10¹⁵, ruling out a large class of modified-gravity theories. The tidal deformation of the stars constrained neutron-star radii to about 11–13 km, and the event yielded a "standard siren" measurement of the Hubble constant, 70 (+12, −8) km s⁻¹ Mpc⁻¹, independent of the distance ladder. Open questions include whether such mergers produce enough r-process elements early enough to explain the oldest stars, and why no second neutron-star merger with a bright electromagnetic counterpart has so far been found in later observing runs.

═════════════════════════════════════════════
References
═════════════════════════════════════════════

  1. Carroll, B. W. & Ostlie, D. A. (2007). An Introduction to Modern Astrophysics (2nd ed.). Pearson Addison-Wesley (reissued by Cambridge University Press, 2017).
  2. Kippenhahn, R., Weigert, A. & Weiss, A. (2012). Stellar Structure and Evolution (2nd ed.). Springer.
  3. Prialnik, D. (2009). An Introduction to the Theory of Stellar Structure and Evolution (2nd ed.). Cambridge University Press.
  4. Clayton, D. D. (1968). Principles of Stellar Evolution and Nucleosynthesis. McGraw-Hill.
  5. Shapiro, S. L. & Teukolsky, S. A. (1983). Black Holes, White Dwarfs, and Neutron Stars: The Physics of Compact Objects. Wiley.
  6. Bahcall, J. N. (1989). Neutrino Astrophysics. Cambridge University Press.
  7. Bessel, F. W. (1838). Bestimmung der Entfernung des 61sten Sterns des Schwans. Astronomische Nachrichten, 16, 65–96.
  8. Russell, H. N. (1914). Relations between the spectra and other characteristics of the stars. Popular Astronomy, 22, 275–294.
  9. Eddington, A. S. (1920). The internal constitution of the stars. The Observatory, 43, 341–358.
  10. Chandrasekhar, S. (1931). The maximum mass of ideal white dwarfs. Astrophysical Journal, 74, 81–82.
  11. Bethe, H. A. (1939). Energy production in stars. Physical Review, 55, 434–456.
  12. Salpeter, E. E. (1955). The luminosity function and stellar evolution. Astrophysical Journal, 121, 161–167.
  13. Burbidge, E. M., Burbidge, G. R., Fowler, W. A. & Hoyle, F. (1957). Synthesis of the elements in stars. Reviews of Modern Physics, 29, 547–650.
  14. Hewish, A., Bell, S. J., Pilkington, J. D. H., Scott, P. F. & Collins, R. A. (1968). Observation of a rapidly pulsating radio source. Nature, 217, 709–713.
  15. Davis, R., Jr., Harmer, D. S. & Hoffman, K. C. (1968). Search for neutrinos from the Sun. Physical Review Letters, 20, 1205–1209.
  16. Hulse, R. A. & Taylor, J. H. (1975). Discovery of a pulsar in a binary system. Astrophysical Journal Letters, 195, L51–L53.
  17. Hirata, K. et al. (1987). Observation of a neutrino burst from the supernova SN1987A. Physical Review Letters, 58, 1490–1493.
  18. Arnett, W. D., Bahcall, J. N., Kirshner, R. P. & Woosley, S. E. (1989). Supernova 1987A. Annual Review of Astronomy and Astrophysics, 27, 629–700.
  19. Riess, A. G. et al. (1998). Observational evidence from supernovae for an accelerating universe and a cosmological constant. Astronomical Journal, 116, 1009–1038.
  20. Perlmutter, S. et al. (1999). Measurements of Ω and Λ from 42 high-redshift supernovae. Astrophysical Journal, 517, 565–586.
  21. Ahmad, Q. R. et al. (SNO Collaboration) (2002). Direct evidence for neutrino flavor transformation from neutral-current interactions in the Sudbury Neutrino Observatory. Physical Review Letters, 89, 011301.
  22. Abbott, B. P. et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2016). Observation of gravitational waves from a binary black hole merger. Physical Review Letters, 116, 061102.
  23. Abbott, B. P. et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2017). GW170817: Observation of gravitational waves from a binary neutron star inspiral. Physical Review Letters, 119, 161101.
  24. Abbott, B. P. et al. (2017). Multi-messenger observations of a binary neutron star merger. Astrophysical Journal Letters, 848, L12.
  25. Gaia Collaboration, Babusiaux, C. et al. (2018). Gaia Data Release 2: Observational Hertzsprung-Russell diagrams. Astronomy & Astrophysics, 616, A10.

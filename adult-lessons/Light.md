Light and Telescopes — An Advanced Course
══════════════════════════════════════════

Introduction
─────────────────────────────────

Almost everything we know about the Universe beyond the Solar System has arrived as electromagnetic radiation. A handful of other messengers (cosmic rays, neutrinos, gravitational waves and a few meteorites) supplement it, but the overwhelming majority of astrophysical knowledge has been extracted from photons: how many arrive, from which direction, at what wavelengths, with what polarisation and at what times. Astronomy is therefore, at its core, the science of collecting light and decoding it, and the telescope and the spectrograph are its two essential instruments.

This course treats light and astronomical instrumentation at the level of a first graduate course in observational astrophysics. It begins with the physics of light itself: Maxwell's electromagnetic waves, the quantum of energy E = hν, and the long history of measuring the speed of light. It then follows the radiation from source to detector. We examine thermal radiation, spectral lines and what shifts and splits them, and photometry, then turn to the instruments: telescope optics, atmospheric blurring and adaptive optics, detectors, and interferometers that synthesise apertures thousands of kilometres across. Throughout, the emphasis is on numbers and limits: the faintest object, the finest detail and the smallest velocity that can be measured.

Constants used throughout (SI values; h, c and k_{B} are exact by definition since 2019): c = 299,792,458 m s⁻¹, h = 6.62607015 × 10⁻³⁴ J s, k_{B} = 1.380649 × 10⁻²³ J K⁻¹, σ = 5.670374 × 10⁻⁸ W m⁻² K⁻⁴, e = 1.602176634 × 10⁻¹⁹ C, m_{e} = 9.109 × 10⁻³¹ kg, and hc = 1239.84 eV nm. One radian is 206,265 arcseconds (″); 1 mas is a milliarcsecond and 1 µas a microarcsecond. Wavelengths of spectral lines are quoted in air for the optical unless stated otherwise.

In this course, you will:

  1. Explain light as an electromagnetic wave and as a stream of photons, and trace how the speed of light was measured from Rømer to its fixed modern value.
  2. Describe the electromagnetic spectrum, the atmospheric windows and the physical processes that close them.
  3. Use the Planck function, Wien's law and the Stefan–Boltzmann law to interpret thermal radiation from stars, planets and the cosmic microwave background.
  4. Apply Kirchhoff's laws, the Rydberg formula and the Boltzmann and Saha equations to atomic spectra.
  5. Measure velocities, temperatures, pressures and magnetic fields from Doppler shifts, line broadening and the Zeeman effect.
  6. Work fluently with magnitudes, photometric systems, colours and atmospheric extinction.
  7. Calculate the light-gathering power, diffraction limit, focal ratio and plate scale of a telescope, and recognise the principal optical aberrations.
  8. Quantify astronomical seeing with the Fried parameter and explain how adaptive optics and space telescopes overcome it.
  9. Describe modern detectors and compute the signal-to-noise ratio of an observation with the CCD equation.
  10. Explain interferometry and aperture synthesis from the optical to the radio, and place electromagnetic astronomy within multi-messenger astronomy.

─────────────────────────────────
Lesson 1: The Nature of Light — Waves, Photons and the Speed of Light
─────────────────────────────────

📌 Key idea of this section:

        c = 1/√(μ₀ε₀)          E = hν = hc/λ          p = h/λ

Maxwell's electromagnetic waves

Between 1861 and 1865 James Clerk Maxwell unified the known laws of electricity and magnetism into a single set of equations and, by adding the displacement current to Ampère's law, showed that they admit travelling-wave solutions. In vacuum, with no charges or currents, the equations read

        ∇·E = 0          ∇·B = 0
        ∇×E = −∂B/∂t     ∇×B = μ₀ε₀ ∂E/∂t

Taking the curl of the third equation and substituting the fourth gives the wave equation ∇²E = μ₀ε₀ ∂²E/∂t², whose solutions propagate at speed 1/√(μ₀ε₀). Using the laboratory values of the electric and magnetic constants, Maxwell found a speed indistinguishable from the measured speed of light and concluded, in his 1865 paper "A dynamical theory of the electromagnetic field", that light is an electromagnetic disturbance. Heinrich Hertz generated and detected radio waves in the laboratory in 1887–1888, confirming that electromagnetic waves exist at wavelengths far longer than visible light.

A plane wave in vacuum is transverse: E and B are perpendicular to each other and to the direction of propagation, with |B| = |E|/c. The energy flux is carried by the Poynting vector S = E × B/μ₀, whose time average for a sinusoidal wave of amplitude E₀ is ⟨S⟩ = ε₀cE₀²/2. The orientation of E defines the polarisation. Polarisation is itself a diagnostic: synchrotron radiation is strongly linearly polarised, aligned dust grains polarise starlight, and the polarisation of the cosmic microwave background is searched for the imprint of primordial gravitational waves.

Photons and the quantum of light

Wave theory failed in two famous places at the end of the nineteenth century: it could not reproduce the spectrum of thermal radiation (Lesson 3), and it could not explain the photoelectric effect, in which the maximum energy of electrons ejected from a metal depends on the frequency of the light but not on its intensity. In 1900 Max Planck introduced the quantum of action h to derive the blackbody spectrum, and in 1905 Albert Einstein proposed that light itself carries energy in discrete quanta of E = hν, so that a photoelectron emerges with kinetic energy K_{max} = hν − W, where W is the work function of the metal. Robert Millikan confirmed the linear relation in 1914–1916, and Einstein received the 1921 Nobel Prize in Physics for this work. Arthur Compton's 1923 X-ray scattering experiments showed that photons also carry momentum p = h/λ = E/c.

Photon energies span an enormous range. A visible photon at 500 nm carries about 2.5 eV, enough to break a weak chemical bond or to lift an electron across the band gap of silicon (1.12 eV), which is why silicon detectors work in the optical. A 21-cm radio photon carries only 5.9 µeV, while very-high-energy gamma rays detected by Cherenkov telescopes exceed 10¹² eV. One watt of 500-nm light is about 2.5 × 10¹⁸ photons per second.

Measuring the speed of light

The first evidence that light travels at a finite speed was astronomical. In 1676 Ole Rømer, working at the Paris Observatory, noticed that the eclipses of Jupiter's moon Io occurred progressively later than predicted as the Earth moved away from Jupiter and earlier as it approached. He correctly attributed the discrepancy to the time light takes to cross the varying Earth–Jupiter distance and estimated that light needs about 22 minutes to cross the diameter of the Earth's orbit (the modern value is about 16.6 minutes). Christiaan Huygens combined Rømer's delay with the then-current estimate of the astronomical unit to obtain a speed of roughly 2.1–2.2 × 10⁸ m s⁻¹, the right order of magnitude.

In 1729 James Bradley announced the aberration of starlight: every star traces a small ellipse of semi-major axis about 20.5″ over a year because the observed direction of light depends on the Earth's orbital velocity, tan α ≈ v/c. This gave c/v ≈ 10,000 and a light-travel time from the Sun of a little over eight minutes, close to the modern 499.0 s.

Terrestrial measurements began in 1849, when Hippolyte Fizeau sent light through the gaps of a rotating toothed wheel to a mirror about 8.6 km away (between Suresnes and Montmartre in Paris) and back. At a particular rotation rate the returning light is blocked by the next tooth. With 720 teeth, he found the first eclipse at about 12.6 revolutions per second and derived roughly 315,000 km s⁻¹, about 5 per cent high. Léon Foucault's rotating-mirror method (1862) gave 298,000 ± 500 km s⁻¹, and Albert Michelson refined rotating-mirror measurements over half a century, reaching 299,796 ± 4 km s⁻¹ with a 35-km path between Mount Wilson and Mount San Antonio in 1926.

Laser measurements in 1972 at the US National Bureau of Standards gave 299,792,456.2 ± 1.1 m s⁻¹, limited by the definition of the metre itself. In 1983 the General Conference on Weights and Measures therefore redefined the metre as the distance light travels in vacuum in 1/299,792,458 of a second. Since then c is exact by definition, and "measuring the speed of light" has become a way of realising the metre.

✏️ Your Turn

(a) Calculate the energy in electronvolts and the momentum of a 500-nm photon. (b) The light-travel time across 1 au (1.496 × 10¹¹ m) is the quantity Rømer was effectively measuring. Calculate it. (c) In Fizeau's apparatus (720 teeth, one-way distance 8633 m), light passing through a gap is first blocked when the wheel advances by half a tooth period during the round trip. Find the rotation rate for the first eclipse using the modern c, and the value of c implied by an observed rate of 12.6 rev s⁻¹.

Answers: (a) E = hc/λ = 1239.84 eV nm / 500 nm = 2.48 eV (3.97 × 10⁻¹⁹ J); p = h/λ = 6.626 × 10⁻³⁴ / 5.00 × 10⁻⁷ = 1.33 × 10⁻²⁷ kg m s⁻¹. (b) t = 1.496 × 10¹¹ / 2.998 × 10⁸ = 499 s, or 8 min 19 s. (c) The round-trip time is 2d/c = 5.76 × 10⁻⁵ s. The wheel must turn by 1/(2 × 720) of a revolution in that time, so f = c/(4dN) = 2.998 × 10⁸ / (4 × 8633 × 720) = 12.06 rev s⁻¹. Conversely c = 4dNf = 4 × 8633 × 720 × 12.6 = 3.13 × 10⁸ m s⁻¹, about 4.5 per cent high; Fizeau's own reduction gave about 3.15 × 10⁸ m s⁻¹. The difficulty of judging the exact moment of minimum brightness by eye dominated the error.

─────────────────────────────────
Lesson 2: The Electromagnetic Spectrum and the Atmospheric Windows
─────────────────────────────────

📌 Key idea of this section:

        λν = c          E [eV] = 1239.84 / λ [nm]          f_{p} ≈ 8.98 √(n_{e} [m⁻³]) Hz

The bands of the spectrum

The electromagnetic spectrum is continuous; its division into bands reflects the technologies used to detect each region and the physical processes that dominate it. Approximate boundaries (they vary between authors) are:

        Band            Wavelength            Photon energy       Typical sources
        Gamma rays      < 0.01 nm             > 100 keV           nuclear lines, pulsars, GRBs, AGN jets
        X-rays          0.01–10 nm            0.1–100 keV         10⁶–10⁸ K gas, accretion discs
        Ultraviolet     10–400 nm             3–120 eV            hot stars, quasars
        Visible         400–700 nm            1.8–3.1 eV          stars, ionised gas
        Infrared        0.7–350 µm            3.5 meV–1.8 eV      cool stars, dust, planets
        Submillimetre   0.35–1 mm             1.2–3.5 meV         cold dust, molecules
        Radio           > 1 mm                < 1.2 meV           synchrotron, H I 21 cm, CMB, pulsars

The infrared is subdivided into the near-infrared (about 0.7–5 µm), mid-infrared (5–30 µm) and far-infrared (30–350 µm). A complete picture of almost any source requires observations across many bands.

Why the atmosphere is opaque

The Earth's atmosphere has a column density of about 10.3 tonnes per square metre (1033 g cm⁻² at sea level), equivalent to about 10 m of water. It is transparent in only a few windows. Gamma rays and X-rays are absorbed by photoionisation and Compton scattering high in the atmosphere; even hard X-rays penetrate only to altitudes of about 30–40 km, so balloons, rockets and satellites are required. Ultraviolet radiation shortward of about 300 nm is absorbed by ozone in the Hartley band (200–300 nm) and, below about 200 nm, by molecular oxygen and nitrogen. The optical window from about 300 nm to 1 µm is wide open apart from some molecular bands, which is no coincidence: it overlaps the peak of the solar spectrum, and terrestrial eyes evolved to use it.

In the infrared, water vapour, carbon dioxide, ozone and methane absorb strongly in vibration–rotation bands. Between them lie windows that define the standard near- and mid-infrared photometric bands: J (1.25 µm), H (1.65 µm), K (2.2 µm), L (3.5 µm), M (4.8 µm), N (10 µm) and Q (20 µm). Even within a window, thermal emission from the atmosphere and telescope dominates the background beyond about 2.3 µm, and variable OH airglow lines dominate between 1 and 2 µm. In the far-infrared from about 30 µm to 300 µm the atmosphere is essentially opaque from any ground site, while partial submillimetre windows (near 350, 450 and 850 µm) open at high, dry sites such as Mauna Kea (4200 m) and the Chajnantor plateau (about 5000 m), where the precipitable water vapour is often below 1 mm.

The radio window extends from about 1 cm (with partial windows down to about 0.3 mm at dry sites) to wavelengths of 10–30 m. Its long-wavelength edge is set by the ionosphere. A plasma reflects radiation below its plasma frequency

        f_{p} = (1/2π) √(n_{e}e² / (ε₀m_{e})) ≈ 8.98 √(n_{e}) Hz      (n_{e} in m⁻³)

The daytime F2 layer of the ionosphere has peak electron densities of order 10¹¹–10¹² m⁻³, giving cut-offs of about 3–10 MHz (30–100 m), and the ionosphere distorts and scintillates signals well above that frequency.

Turbulence, scattering and light pollution

Even within the windows, Rayleigh scattering by molecules (cross-section σ ∝ λ⁻⁴) dims starlight more strongly at short wavelengths, turbulence blurs images (Lesson 8), and artificial light, satellite streaks and radio interference add background. Radio astronomy is protected only in narrow allocated bands, such as 1400–1427 MHz around the neutral hydrogen line.

✏️ Your Turn

(a) What are the photon energy and frequency of an X-ray of wavelength 1 nm, and of the 21-cm hydrogen line (ν = 1420.406 MHz)? (b) The F2 layer of the ionosphere has a peak electron density of 10¹² m⁻³. Below what frequency and above what wavelength is cosmic radio emission reflected back into space? (c) Rayleigh scattering scales as λ⁻⁴. By what factor is 400-nm light scattered more strongly than 700-nm light?

Answers: (a) E = 1239.84 / 1 = 1240 eV ≈ 1.24 keV, ν = c/λ = 3.00 × 10¹⁷ Hz. For the 21-cm line, λ = c/ν = 0.2111 m and E = hν = 6.626 × 10⁻³⁴ × 1.4204 × 10⁹ = 9.41 × 10⁻²⁵ J = 5.87 × 10⁻⁶ eV. (b) f_{p} = 8.98 × √(10¹²) = 8.98 × 10⁶ Hz ≈ 9.0 MHz, corresponding to λ = c/f ≈ 33 m. (c) (700/400)⁴ = 1.75⁴ = 9.4.

─────────────────────────────────
Lesson 3: Blackbody Radiation — Planck, Wien and Stefan–Boltzmann
─────────────────────────────────

📌 Key idea of this section:

        B_{λ}(T) = (2hc²/λ⁵) · 1/(e^{hc/λk_{B}T} − 1)          λ_{max}T = 2.898 × 10⁻³ m K          F = σT⁴

Kirchhoff's radiation law and the blackbody

In 1859–1860 Gustav Kirchhoff showed from thermodynamic arguments that, in thermal equilibrium, the ratio of a body's emissivity to its absorptivity at each wavelength is a universal function of wavelength and temperature alone. A perfect absorber, a blackbody, therefore emits a universal spectrum. A small hole in the wall of an isothermal cavity approximates one closely, and the problem of finding this spectrum occupied physicists for forty years.

The specific intensity of blackbody radiation is given by the Planck function, in wavelength or frequency form,

        B_{λ}(T) = (2hc²/λ⁵) / (e^{hc/λk_{B}T} − 1)          [W m⁻² sr⁻¹ m⁻¹]
        B_{ν}(T) = (2hν³/c²) / (e^{hν/k_{B}T} − 1)           [W m⁻² sr⁻¹ Hz⁻¹]

Planck found the formula empirically in October 1900, fitting new long-wavelength measurements by Rubens and Kurlbaum, and derived it in December 1900 by assuming that the energy of oscillators is quantised in units of hν. Two limits are important. For hν ≪ k_{B}T (radio and often far-infrared), the exponential can be expanded to give the Rayleigh–Jeans law B_{ν} ≈ 2ν²k_{B}T/c², linear in T; integrating it over all frequencies would give infinite energy, the "ultraviolet catastrophe" of classical physics. For hν ≫ k_{B}T, the Wien approximation B_{ν} ≈ (2hν³/c²) e^{−hν/k_{B}T} applies, and the intensity falls exponentially.

Wien's displacement law and the Stefan–Boltzmann law

Differentiating B_{λ} gives the wavelength of maximum intensity, λ_{max} = b/T with b = 2.898 × 10⁻³ m K. Differentiating B_{ν} gives a different peak, ν_{max} = 5.879 × 10¹⁰ Hz K⁻¹ × T; the two peaks do not correspond to the same wavelength (λ_{max}ν_{max} ≈ 0.57c) because the distributions per unit wavelength and per unit frequency differ by a Jacobian. Integrating over all wavelengths and over a hemisphere gives the flux leaving the surface of a blackbody,

        F = πB(T) = σT⁴          σ = 2π⁵k_{B}⁴/(15c²h³) = 5.670 × 10⁻⁸ W m⁻² K⁻⁴

The T⁴ law was found empirically by Josef Stefan in 1879 and derived thermodynamically by Ludwig Boltzmann in 1884. For a spherical star of radius R, the luminosity is L = 4πR²σT_{eff}⁴, which defines the effective temperature. Real stars are not perfect blackbodies, but T_{eff} remains a precise definition.

Thermal radiation across astronomy

The same physics applies from the hottest to the coldest sources. The Sun's photosphere (T_{eff} = 5772 K) peaks near 500 nm; a 3500-K red giant peaks near 830 nm; a 30,000-K B star peaks near 97 nm, in the far ultraviolet, so most of its output is invisible from the ground. Planets, at tens to hundreds of kelvins, emit in the mid- and far-infrared, as does the warm environment of every ground-based telescope.

The most perfect blackbody known is the cosmic microwave background (CMB). The COBE satellite's FIRAS instrument showed in the early 1990s that it follows a Planck spectrum with deviations smaller than 50 parts per million of the peak intensity; the current best temperature is T = 2.72548 ± 0.00057 K (Fixsen 2009). Its intensity peaks at 160.2 GHz in frequency units and at 1.06 mm in wavelength units. The CMB photon number density, n = 16πζ(3)(k_{B}T/hc)³ ≈ 411 cm⁻³, exceeds that of baryons by a factor of about 1.6 × 10⁹, one of the basic numbers of cosmology.

Brightness temperature

Because the Planck function is monotonic in T at fixed wavelength, any measured specific intensity can be expressed as the temperature a blackbody would need to produce it, the brightness temperature T_{B}. In the Rayleigh–Jeans regime T_{B} = c²I_{ν}/(2k_{B}ν²) = λ²I_{ν}/(2k_{B}), which is why radio astronomers report intensities in kelvins. Brightness temperatures far above any plausible physical temperature reveal non-thermal or coherent emission: pulsars reach T_{B} > 10²⁵ K, and compact radio cores of quasars approach 10¹²–10¹³ K, near the inverse-Compton limit for incoherent synchrotron sources.

✏️ Your Turn

(a) Find λ_{max} for the Sun (5772 K) and for the CMB (2.7255 K). (b) Using R☉ = 6.957 × 10⁸ m and T_{eff} = 5772 K, compute the solar luminosity. (c) The Earth receives 1361 W m⁻² from the Sun and reflects about 30 per cent. Assuming it radiates as a blackbody over its whole surface, find its equilibrium temperature and peak emission wavelength.

Answers: (a) λ_{max} = 2.898 × 10⁻³ / 5772 = 5.02 × 10⁻⁷ m = 502 nm; for the CMB, 2.898 × 10⁻³ / 2.7255 = 1.063 × 10⁻³ m = 1.06 mm. (b) L = 4π(6.957 × 10⁸)² × 5.670 × 10⁻⁸ × 5772⁴ = 3.83 × 10²⁶ W, matching the IAU nominal value of 3.828 × 10²⁶ W (in fact T_{eff} is defined from L and R). (c) Absorbed power πR²(1 − 0.3)S equals emitted power 4πR²σT⁴, so T = [0.7 × 1361 / (4 × 5.670 × 10⁻⁸)]^{1/4} = 255 K, and λ_{max} = 2.898 × 10⁻³ / 255 = 11.4 µm. The observed mean surface temperature (about 288 K) is higher because of the greenhouse effect.

─────────────────────────────────
Lesson 4: Spectroscopy I — Kirchhoff's Laws and Atomic Spectra
─────────────────────────────────

📌 Key idea of this section:

        1/λ = R_{H} (1/n₁² − 1/n₂²)          n_{j}/n_{i} = (g_{j}/g_{i}) e^{−(E_{j} − E_{i})/k_{B}T}

Kirchhoff's three laws of spectroscopy

Working with Robert Bunsen at Heidelberg in 1859–1860, Kirchhoff established the empirical rules that underpin astronomical spectroscopy. In their usual textbook form: a hot, dense body (solid, liquid or optically thick gas) produces a continuous spectrum; a hot, low-density gas produces an emission-line spectrum, with lines at wavelengths characteristic of its chemical composition; and a cooler, low-density gas in front of a hotter continuous source produces an absorption-line spectrum, dark lines at the same characteristic wavelengths. The dark lines that Joseph von Fraunhofer had mapped in the solar spectrum in 1814 (Case Study 2) could therefore be read as a chemical analysis of the Sun's atmosphere.

The physical basis is the radiative transfer equation along a ray, dI_{ν}/dτ_{ν} = −I_{ν} + S_{ν}, where τ_{ν} is the optical depth and S_{ν} the source function (equal to B_{ν}(T) in local thermodynamic equilibrium). For a uniform slab its solution is I_{ν} = I_{ν}(0) e^{−τ_{ν}} + S_{ν}(1 − e^{−τ_{ν}}). An optically thick slab (τ ≫ 1) emits the Planck function regardless of composition; an optically thin slab with no background emits only where τ_{ν} is large, that is, at line wavelengths; and a slab in front of a brighter background produces absorption lines when S_{ν} is smaller than I_{ν}(0). Kirchhoff's three laws are therefore three limits of one equation, and in a stellar atmosphere, where temperature falls outwards, absorption lines form because line photons escape from higher, cooler layers than continuum photons.

Energy levels and the hydrogen spectrum

Lines arise from transitions between discrete energy levels. In 1885 Johann Balmer found that the visible lines of hydrogen obey a simple formula, generalised by Johannes Rydberg in 1888 and explained by Niels Bohr's 1913 model, in which the levels of hydrogen have energies E_{n} = −13.6 eV / n². A transition from an upper level n₂ to a lower level n₁ emits a photon with

        1/λ = R_{H} (1/n₁² − 1/n₂²)          R_{H} = 1.09678 × 10⁷ m⁻¹

The Rydberg constant for hydrogen is slightly smaller than R_{∞} = 1.0973732 × 10⁷ m⁻¹ because of the finite mass of the proton. Series are named by their lower level: Lyman (n₁ = 1, ultraviolet), Balmer (n₁ = 2, visible), Paschen (n₁ = 3, near-infrared), Brackett (n₁ = 4) and so on. The principal Balmer lines are:

        Line    Transition    λ (air)      λ (vacuum)
        Hα      3 → 2         656.28 nm    656.46 nm
        Hβ      4 → 2         486.13 nm    486.27 nm
        Hγ      5 → 2         434.05 nm    434.17 nm
        Hδ      6 → 2         410.17 nm    410.29 nm
        limit   ∞ → 2         364.6 nm     364.7 nm

Lyman α at 121.57 nm, intrinsically the strongest hydrogen line, lies in the ultraviolet and is observable from the ground only when redshifted beyond about 310 nm, that is for redshifts z ≳ 1.55. Beyond each series limit the spectrum shows a continuum of bound–free absorption; the Lyman limit at 91.2 nm makes neutral hydrogen opaque to ionising radiation.

Selection rules, forbidden lines and molecular bands

Electric-dipole transitions obey selection rules (in particular, the orbital angular momentum of the electron changes by ±1 and the parity changes). Transitions that violate them can still occur by magnetic-dipole or electric-quadrupole processes, but with transition probabilities millions of times smaller. Such "forbidden" lines, written in square brackets such as [O III] 500.7 nm, are suppressed by collisions in laboratory gases but become prominent in low-density nebulae where an excited ion waits seconds to minutes before radiating. Ira Bowen identified the green "nebulium" lines as forbidden [O III] in 1927. Forbidden-line ratios measure electron densities and temperatures in nebulae. The 21-cm line of neutral hydrogen, a hyperfine transition with a lifetime of about 11 million years, is the extreme example; predicted by Hendrik van de Hulst in 1944 and detected by Harold Ewen and Edward Purcell in 1951, it maps cold hydrogen throughout the Galaxy and beyond.

Molecules add vibrational and rotational levels. Rotational transitions of CO (the J = 1 → 0 line at 115.27 GHz) are the standard tracer of molecular gas, and more than 300 molecular species have now been identified in interstellar and circumstellar space. TiO bands dominate the optical spectra of M stars, and water, methane and carbon dioxide bands the infrared spectra of planets, brown dwarfs and exoplanet atmospheres.

Excitation and ionisation: Boltzmann and Saha

Line strengths depend on how many atoms are in the right state. In local thermodynamic equilibrium the populations of levels i and j follow the Boltzmann distribution, and the ratio of successive ionisation stages follows the Saha equation,

        n_{j}/n_{i} = (g_{j}/g_{i}) exp[−(E_{j} − E_{i}) / k_{B}T]
        n_{II} n_{e} / n_{I} = (2 U_{II}/U_{I}) (2πm_{e}k_{B}T/h²)^{3/2} exp(−χ / k_{B}T)

where g are statistical weights, U partition functions and χ the ionisation energy. Balmer lines need hydrogen atoms in the n = 2 level, 10.2 eV above the ground state, which requires temperatures near 10,000 K; at much higher temperatures hydrogen becomes almost fully ionised. The Balmer lines therefore peak in strength in A0 stars (T_{eff} ≈ 9500–10,000 K) and weaken in both hotter and cooler stars. This interplay explains the Harvard spectral sequence O B A F G K M as a temperature sequence, and in 1925 Cecilia Payne used the Saha equation to show that hydrogen and helium are by far the most abundant elements in stellar atmospheres, overturning the belief that stars had roughly Earth-like compositions.

✏️ Your Turn

(a) Using R_{H} = 1.09678 × 10⁷ m⁻¹, compute the vacuum wavelengths of Hα, Lyman α and the Balmer limit. (b) At what redshift does Lyman α (121.57 nm) reach the 310-nm atmospheric cut-off, and where would it appear for a galaxy at z = 6? (c) Find the ratio of hydrogen atoms in n = 2 to n = 1 (g_{n} = 2n², energy difference 10.20 eV) at T = 10,000 K, ignoring ionisation.

Answers: (a) Hα: 1/λ = 1.09678 × 10⁷ × (1/4 − 1/9) = 1.5233 × 10⁶ m⁻¹, λ = 656.5 nm. Lyman α: 1/λ = 1.09678 × 10⁷ × 3/4, λ = 121.6 nm. Balmer limit: λ = 4/R_{H} = 364.7 nm. (b) 1 + z = 310/121.57 = 2.55, so z ≈ 1.55; at z = 6, λ = 7 × 121.57 = 851 nm, in the near-infrared. (c) n₂/n₁ = (8/2) exp(−10.20 / 0.8617) = 4 × e^{−11.84} = 4 × 7.2 × 10⁻⁶ = 2.9 × 10⁻⁵, using k_{B}T = 0.8617 eV. Even at 10,000 K only about 3 atoms in 100,000 are in the n = 2 level, yet that is enough to make the Balmer lines strong.

─────────────────────────────────
Lesson 5: Spectroscopy II — Doppler Shifts, Line Broadening and the Zeeman Effect
─────────────────────────────────

📌 Key idea of this section:

        z = (λ_{obs} − λ_{emit}) / λ_{emit} ≈ v_{r}/c          Δλ_{FWHM} = (λ/c) √(8 ln2 · k_{B}T/m)          Δλ_{B} ∝ g λ² B

The Doppler effect and radial velocities

Christian Doppler proposed in 1842 that the observed frequency of a wave depends on the relative motion of source and observer, and Fizeau independently pointed out in 1848 that the shift should be visible in spectral lines. For a source receding at radial velocity v_{r} ≪ c, a line emitted at λ_{emit} is observed at

        λ_{obs} = λ_{emit}(1 + v_{r}/c)          z ≡ Δλ/λ ≈ v_{r}/c

Reliable stellar radial velocities came with photographic spectroscopy (Hermann Vogel at Potsdam, from 1888). For speeds approaching c the special-relativistic formula is

        1 + z = √[(1 + β)/(1 − β)]          β = v_{r}/c

which includes the time dilation of the moving source; even purely transverse motion produces a redshift 1 + z = γ. Redshifts of distant galaxies are not Doppler shifts in this sense but the stretching of wavelengths by cosmic expansion, 1 + z = a(t_{obs})/a(t_{emit}), where a is the scale factor. Vesto Slipher measured large redshifts of spiral nebulae at Lowell Observatory between 1912 and 1917, and Edwin Hubble combined such velocities with distances in 1929 to establish the velocity–distance relation, v ≈ H₀d, now understood as a consequence of expansion. The most distant spectroscopically confirmed galaxies observed by JWST lie beyond z = 14, seen when the Universe was less than 300 million years old.

Precision radial velocities

Radial velocity measurement has become an exquisitely precise technique. A planet of mass M_{p} on a circular orbit of period P around a star of mass M_{*} makes the star wobble with semi-amplitude

        K = (2πG/P)^{1/3} · M_{p} sin i / (M_{*} + M_{p})^{2/3}

Jupiter induces K ≈ 12.5 m s⁻¹ on the Sun; the Earth only 9 cm s⁻¹. Michel Mayor and Didier Queloz announced 51 Pegasi b in 1995 from a 4.23-day oscillation with K ≈ 56–59 m s⁻¹, implying a planet of at least about half a Jupiter mass at only 0.05 au. Reaching such precision requires stabilised spectrographs and an exact wavelength reference (an iodine cell, a thorium–argon lamp or a laser frequency comb). A shift of 1 m s⁻¹ corresponds to Δλ/λ = 3.3 × 10⁻⁹, a few thousandths of a pixel on the detector. HARPS (2003) reached below 1 m s⁻¹, and ESPRESSO on the VLT has demonstrated precision of a few tens of cm s⁻¹ on short timescales; the practical limit for detecting Earth analogues is now stellar "jitter" from granulation, oscillations and magnetic activity rather than the instruments.

Mechanisms of line broadening

No spectral line is infinitely narrow, and the line profile carries information about the physical conditions where it forms. Three classes of mechanism dominate.

Natural (radiation) broadening follows from the finite lifetime of the levels involved: the energy uncertainty ΔE ≈ ħ/Δt gives a Lorentzian profile of full width Δν = (Γ_{upper} + Γ_{lower})/2π, where Γ are the total decay rates. It is tiny for optical lines but its Lorentzian wings matter for very strong lines such as Lyman α.

Thermal Doppler broadening arises because atoms have a Maxwellian distribution of line-of-sight velocities with dispersion σ_{v} = √(k_{B}T/m). The result is a Gaussian profile with full width at half maximum

        Δλ_{FWHM} = (λ/c) √(8 ln 2 · k_{B}T / m) = 2.355 (λ/c) σ_{v}

Unresolved turbulent motions ("microturbulence") add in quadrature; comparing lines of light and heavy elements separates thermal from turbulent broadening.

Pressure (collisional) broadening arises when nearby particles perturb the emitting atom. For hydrogen in hot stellar atmospheres the dominant process is the linear Stark effect due to the electric fields of nearby ions and electrons; for metal lines in cool stars, van der Waals interactions with neutral hydrogen dominate. Pressure broadening produces Lorentzian wings whose width grows with density, so the wings of strong lines measure surface gravity: the Balmer lines of white dwarfs (log g ≈ 8 in cgs units) are tens of nanometres wide, whereas those of supergiants are narrow.

A Gaussian core with Lorentzian wings is a Voigt profile. Bulk motions add further broadening: rotation spreads a line over ±v sin i, winds produce P Cygni profiles, and accretion discs give double-peaked lines.

The Zeeman effect and astrophysical magnetic fields

In 1896 Pieter Zeeman observed that sodium lines broaden and split in a magnetic field; Hendrik Lorentz explained the effect, and the two shared the 1902 Nobel Prize in Physics. In a field B, a level with total angular momentum quantum number J splits into 2J + 1 sublevels separated in energy by gμ_{B}B, where μ_{B} = 9.274 × 10⁻²⁴ J T⁻¹ is the Bohr magneton and g the Landé factor. In the simplest (normal or triplet) case a line splits into an unshifted π component and two σ components displaced by

        Δλ_{B} = eλ²gB / (4πm_{e}c) ≈ 4.67 × 10⁻¹³ g λ² B          (Δλ and λ in Å, B in gauss)

The σ components are circularly polarised in opposite senses when viewed along the field and linearly polarised when viewed across it. Because Δλ_{B} grows as λ² while the Doppler width grows only as λ, Zeeman splitting is easier to measure in the infrared. In 1908 George Ellery Hale used the Zeeman effect to discover kilogauss magnetic fields in sunspots, the first detection of a magnetic field beyond the Earth. Today spectropolarimetry maps the solar field continuously, and Zeeman–Doppler imaging reconstructs magnetic maps of rotating stars. In the radio, Zeeman splitting of the 21-cm and OH lines measures microgauss fields in interstellar clouds.

✏️ Your Turn

(a) Hα (656.28 nm) is observed at 656.50 nm in a star. What is its radial velocity? (b) Calculate the thermal velocity dispersion, the FWHM in km s⁻¹ and the FWHM in nm of Hα in gas at 10,000 K (m_{H} = 1.674 × 10⁻²⁷ kg). (c) Find the σ-component displacement of the Fe I 630.25-nm line (g = 2.5) in a 3000-G sunspot, and compare it with the thermal FWHM of iron (m = 55.85 u) at 5800 K. (d) What velocity does z = 1 correspond to under the special-relativistic Doppler formula, and why is this not the physical recession velocity of a galaxy at z = 1?

Answers: (a) v_{r} = c Δλ/λ = 2.998 × 10⁵ × 0.22/656.28 = +100 km s⁻¹ (receding). (b) σ_{v} = √(1.381 × 10⁻²³ × 10⁴ / 1.674 × 10⁻²⁷) = 9.08 km s⁻¹; FWHM = 2.355 × 9.08 = 21.4 km s⁻¹; Δλ = 656.28 × 21.4 / 2.998 × 10⁵ = 0.047 nm. (c) Δλ_{B} = 4.67 × 10⁻¹³ × 2.5 × 6302.5² × 3000 = 0.139 Å = 13.9 pm. For iron, σ_{v} = √(k_{B} × 5800 / (55.85 × 1.661 × 10⁻²⁷)) = 0.93 km s⁻¹, so the FWHM is 2.19 km s⁻¹, or 4.6 pm at 630.25 nm. The Zeeman displacement is about three times the thermal width, which is why this line is a favourite of solar magnetographs (real solar lines are broadened further by turbulence, but the splitting remains measurable). (d) (1 + z)² = 4 = (1 + β)/(1 − β) gives β = 3/5, v = 0.6c. Cosmological redshift reflects the expansion of space while the light travels; a "recession velocity" depends on the cosmological model and on the definition of distance. In the standard ΛCDM model (H₀ ≈ 68 km s⁻¹ Mpc⁻¹, Ω_{m} ≈ 0.31) the present proper distance of a galaxy at z = 1 is about 3.4 Gpc, and H₀ times that distance is about 0.77c.

─────────────────────────────────
Lesson 6: Magnitudes and Photometry
─────────────────────────────────

📌 Key idea of this section:

        m₁ − m₂ = −2.5 log₁₀(F₁/F₂)          m_{AB} = −2.5 log₁₀(f_{ν} / 3631 Jy)          m(X) = m₀ + kX

The magnitude scale

Hipparchus and Ptolemy sorted naked-eye stars into six classes of brightness, from first magnitude (the brightest) to sixth (the faintest visible). In 1856 Norman Pogson put the system on a quantitative footing by defining a difference of 5 magnitudes as exactly a factor of 100 in flux, close to the ratio the ancient classes implied, because the eye responds roughly logarithmically to brightness. Thus

        m₁ − m₂ = −2.5 log₁₀(F₁/F₂)          F₁/F₂ = 10^{−0.4(m₁ − m₂)}

One magnitude is a factor 100^{1/5} = 2.512; 0.01 magnitude corresponds to about 0.9 per cent in flux, so "millimagnitude" photometry means precision of order 0.1 per cent. Reference values give a sense of scale: the Sun has V = −26.74, the full Moon about −12.7, Venus at its brightest −4.9, Sirius −1.46, Vega about 0.03, the naked-eye limit under a dark sky about +6 to +6.5, and the faintest galaxies in the Hubble and JWST deep fields about +30 to +31. The full range spans 57 magnitudes, a flux ratio of about 10²³.

Absolute magnitude M is the apparent magnitude a source would have at 10 pc, so that m − M = 5 log₁₀(d/10 pc) + A, where A is the extinction by interstellar dust (treated in the Stars course). Bolometric magnitudes refer to the total flux at all wavelengths; the IAU in 2015 fixed M_{bol} = 0 at L₀ = 3.0128 × 10²⁸ W, giving the Sun M_{bol,☉} = 4.74.

Photometric systems and colours

A magnitude has meaning only for a defined passband. The Johnson–Morgan UBV system (1953) used photomultiplier tubes and coloured-glass filters, with effective wavelengths near 365, 440 and 550 nm; it was extended to R and I in the red and to J, H, K, L, M in the infrared. Its zero point is set so that Vega (more precisely the mean of a group of A0 V stars) has a magnitude of about zero in every band: a "Vega system". The colour index B − V is a temperature indicator: about −0.3 for hot O and B stars, 0.0 for A0 stars, +0.65 for the Sun and about +1.5 or more for M stars.

Modern surveys often use the AB system of Oke and Gunn (1983), in which the zero point corresponds to a constant flux density per unit frequency,

        m_{AB} = −2.5 log₁₀ f_{ν} − 48.60      (f_{ν} in erg s⁻¹ cm⁻² Hz⁻¹)

equivalent to a zero-point flux density of 3631 Jy (1 Jy = 10⁻²⁶ W m⁻² Hz⁻¹). An AB magnitude converts immediately to a physical flux density, which makes it convenient across wide wavelength ranges; the Sloan Digital Sky Survey ugriz system, the LSST bands of the Vera C. Rubin Observatory and the JWST NIRCam calibrations are AB-based. Offsets between Vega and AB magnitudes are small in the optical (V_{AB} − V_{Vega} ≈ 0.02) but substantial in the infrared (K_{AB} − K_{Vega} ≈ +1.85).

How many photons does a star deliver?

A star of V = 0 delivers a flux density of about 3.6 × 10⁻¹¹ W m⁻² nm⁻¹ at 550 nm, about 1000 photons per second per square centimetre per ångström, or roughly 9 × 10⁹ photons per second per square metre through the 88-nm-wide V band above the atmosphere. Each additional 5 magnitudes divides this by 100. These numbers, combined with collecting area and efficiency, determine the signal in every observation (Lesson 9).

Atmospheric extinction and calibration

Starlight is dimmed by scattering and absorption in the atmosphere by an amount proportional to the path length, expressed as the airmass X ≈ sec z for zenith distance z up to about 60° (with small corrections beyond). The observed magnitude is

        m(X) = m₀ + k_{λ}X

where m₀ is the magnitude above the atmosphere and k_{λ} the extinction coefficient. At a good site k_{V} is typically 0.1–0.2 mag per airmass, rising steeply in the blue and ultraviolet (k_{U} ≈ 0.4–0.6) because of Rayleigh scattering and ozone, and varying with aerosols, dust and volcanic activity. The classical (Bouguer) method observes standard stars over a range of airmasses on a photometric night and fits a straight line to find k and the instrumental zero point.

Photometry in practice

On images, flux is measured by aperture photometry, by fitting the point-spread function (essential in crowded fields) or by difference imaging. Differential photometry against comparison stars in the same field cancels most atmospheric effects. From space, Kepler (2009–2018) reached tens of parts per million over hours on bright stars, enough to detect the 84-ppm transit of an Earth-sized planet across a Sun-like star.

Extended sources are described by surface brightness, in magnitudes per square arcsecond. Because both the flux and the solid angle of an extended object fall as 1/d², surface brightness is independent of distance in a static Euclidean universe; in an expanding universe it falls as (1 + z)⁴ (Tolman dimming), one reason distant galaxies are so hard to detect. The darkest ground-based skies reach about 21.5–22 V mag arcsec⁻², and the zodiacal light seen from orbit about 22.5–23, so space offers a modest gain in darkness but a large gain in resolution.

✏️ Your Turn

(a) Two stars differ by 7.5 magnitudes. What is their flux ratio? (b) A star has m = 12.30 at airmass 1.2 and m = 12.42 at airmass 2.0. Find the extinction coefficient and the magnitude above the atmosphere. (c) Using 9 × 10⁹ photons s⁻¹ m⁻² for V = 0, how many V-band photons per hour does a V = 25 galaxy deliver to an 8.2-m telescope (collecting area about 50 m² after the central obstruction) with 50 per cent overall throughput? (d) What is the AB magnitude of a source with f_{ν} = 1 µJy?

Answers: (a) 10^{0.4 × 7.5} = 10³ = 1000. (b) k = (12.42 − 12.30)/(2.0 − 1.2) = 0.15 mag per airmass; m₀ = 12.30 − 0.15 × 1.2 = 12.12. (c) The photon flux at V = 25 is 9 × 10⁹ × 10⁻¹⁰ = 0.9 photon s⁻¹ m⁻²; multiplying by 50 m² and 0.5 gives about 22 photons per second, or about 8 × 10⁴ per hour. Such a galaxy is easily detected in total counts; the difficulty is that the sky background is far brighter (Lesson 9). (d) m_{AB} = −2.5 log₁₀(10⁻⁶ / 3631) = −2.5 × (−9.56) = 23.9.

─────────────────────────────────
Lesson 7: Telescopes and Optics
─────────────────────────────────

📌 Key idea of this section:

        Light grasp ∝ D²          θ_{min} ≈ 1.22 λ/D          N = f/D          plate scale = 206265″ / f

The two jobs of a telescope

A telescope does two things: it collects light over an aperture of diameter D, and it forms an image in which angles on the sky are mapped onto positions in the focal plane. Light-gathering power is proportional to the collecting area, πD²/4 less any central obstruction. A 10-m telescope collects about two million times more light than a dark-adapted human pupil of 7 mm, which corresponds to an increase in limiting magnitude of 5 log₁₀(10/0.007) ≈ 15.8 magnitudes, all else being equal. This is why the history of astronomy is, to a large extent, a history of ever-larger apertures:

        Year    Telescope                               Aperture
        1609    Galileo's refractors                    about 1.5–3.7 cm
        1668    Newton's first reflector                about 3.3 cm
        1789    Herschel's "40-foot"                    1.26 m
        1845    Rosse's "Leviathan", Birr Castle        1.83 m
        1897    Yerkes refractor (largest refractor)    1.02 m
        1917    Hooker telescope, Mount Wilson          2.54 m
        1948    Hale telescope, Palomar                 5.1 m
        1993    Keck I, Mauna Kea (segmented)           10 m
        2021    JWST (segmented, in space)              6.5 m
        2020s   ELT, Armazones (under construction)     39 m

Diffraction: the fundamental limit

Even a perfect telescope cannot focus a point source to a point. Diffraction at a circular aperture produces the Airy pattern, whose intensity is I(θ) = I₀[2J₁(x)/x]² with x = πDθ/λ and J₁ the Bessel function of the first kind. The central Airy disc contains 84 per cent of the light, and its first dark ring lies at

        θ = 1.22 λ/D      (radians)

Rayleigh's criterion takes this as the smallest separation at which two equal point sources can be distinguished. The full width at half maximum of the Airy core is about 1.03 λ/D. Some useful values: the 2.4-m Hubble Space Telescope at 500 nm has θ = 0.052″; JWST (6.5 m) at 2 µm has θ = 0.077″; a 10-m Keck telescope at 2.2 µm has θ = 0.055″; and the 39-m ELT at 2.2 µm will reach about 0.014″. Central obstructions and support spiders move light into the rings and produce diffraction spikes.

Focal length, focal ratio and plate scale

The focal length f of a telescope sets the image scale: an angle θ on the sky maps to a distance s = fθ in the focal plane, so the plate scale is 206265/f arcseconds per unit length. Hubble, with an effective focal length of 57.6 m (f/24), has a scale of 3.58″ per millimetre, so a 15-µm pixel subtends 0.054″, roughly matching the diffraction limit at 500 nm. Nyquist sampling requires about two pixels per resolution element.

The focal ratio N = f/D (written f/N) determines the brightness of the image of an extended source: the image irradiance scales as 1/N², which is why "fast" systems (small N, such as f/1.2 for a survey camera) suit wide-field imaging of faint, diffuse objects, while slow systems give larger images suited to spectroscopy and high-resolution work. For point sources in the diffraction or seeing limit, what matters is the aperture and the size of the image relative to the pixels, not N alone. For visual use, the magnification with an eyepiece of focal length f_{e} is M = f/f_{e}.

Refractors and reflectors

The first telescopes were refractors, using lenses. A single lens suffers from chromatic aberration because the refractive index of glass depends on wavelength, so blue light focuses closer to the lens than red. Newton concluded wrongly that the problem could not be solved with lenses and built a reflecting telescope in 1668 (Case Study 1). Achromatic doublets combining crown and flint glass were made by Chester Moor Hall in the 1730s and commercialised by John Dollond from 1758; apochromats with three elements or special glasses bring three wavelengths to a common focus.

Refractors reached their limit with the 1.02-m Yerkes lens of 1897: a lens can be supported only at its edge and sags, thick glass absorbs, and both surfaces and the glass interior must be flawless. Mirrors avoid all these problems: they are achromatic, they can be supported across the whole back surface, and only one surface needs to be optically accurate. Every major research telescope built since the early twentieth century has been a reflector, with mirrors made from low-expansion glass-ceramics (Zerodur, ULE) or, in space, from beryllium or silicon carbide, coated with aluminium, silver or, for the infrared, gold.

Reflector designs

A spherical mirror is easy to make but suffers from spherical aberration: rays striking the edge focus closer than those near the centre. A paraboloid brings all rays parallel to its axis to a perfect focus, and is the basis of the prime-focus and Newtonian designs. Two-mirror systems fold the light path. In the Gregorian (proposed by James Gregory in 1663) a concave ellipsoidal secondary sits beyond the prime focus; in the Cassegrain (described in 1672) a convex hyperboloidal secondary intercepts the light before the focus and sends it back through a hole in the primary. The Ritchey–Chrétien design, devised by George Willis Ritchey and Henri Chrétien in the early twentieth century, uses two hyperboloids to cancel both spherical aberration and coma, giving a wide, sharp field; Hubble, Keck, the VLT unit telescopes and most large modern telescopes use it or variants of it. Bernhard Schmidt's camera (1930) uses a spherical mirror with a thin aspheric corrector plate at its centre of curvature to give sharp images over many degrees, and Schmidt telescopes produced the great photographic sky surveys. Three-mirror anastigmats extend the corrected field further and are used in JWST, Euclid and the Rubin Observatory.

Large modern primaries are thin, actively controlled mirrors. The VLT's 8.2-m primaries are only 17.5 cm thick and rest on 150 actuators ("active optics", pioneered by ESO's New Technology Telescope in 1989). Alternatively, mirrors are made of segments: the Keck primaries consist of 36 hexagonal segments of 1.8 m, phased to a fraction of a wavelength by edge sensors and actuators; the ELT will have 798 segments of about 1.4 m. The Giant Magellan Telescope combines seven 8.4-m mirrors.

Aberrations

Optical imperfections are classified by their dependence on aperture and field angle. The five monochromatic (Seidel) aberrations of third-order theory are:

        Aberration         Appearance                                  Field dependence
        Spherical          blur, the same everywhere in the field      none (present on axis)
        Coma               comet-like flares pointing radially         ∝ field angle
        Astigmatism        different foci for two perpendicular fans   ∝ (field angle)²
        Field curvature    sharp focus only on a curved surface        ∝ (field angle)²
        Distortion         sharp images at displaced positions         ∝ (field angle)³

Lenses add longitudinal and lateral chromatic aberration. A paraboloid has no spherical aberration on axis but strong coma off axis, which limits a fast Newtonian to a small useful field. Today the quality of an optical system is usually expressed as a wavefront error (in nanometres rms) or as a Strehl ratio, the peak intensity of the actual image relative to a perfect diffraction-limited one. The Maréchal approximation, S ≈ exp[−(2πσ/λ)²] for rms wavefront error σ, shows why a system "diffraction-limited" in the infrared may be badly aberrated in the visible: a wavefront error of 100 nm rms gives S ≈ 0.92 at 2.2 µm but only about 0.21 at 500 nm.

✏️ Your Turn

(a) Compute the Rayleigh diffraction limit of the dark-adapted human eye (D = 7 mm) at 550 nm, and of Hubble (D = 2.4 m) at 500 nm. (b) By how many magnitudes does a 10-m telescope extend the limiting magnitude relative to a 7-mm pupil, if limiting flux scales inversely with collecting area? (c) Hubble's effective focal length is 57.6 m. What is its plate scale, and what angle does a 15-µm pixel subtend? (d) The 305-m Arecibo dish observed the 21-cm line. Estimate its diffraction-limited beam size.

Answers: (a) Eye: θ = 1.22 × 5.5 × 10⁻⁷ / 0.007 = 9.6 × 10⁻⁵ rad = 19.8″, although the real eye resolves only about 1′ because of the spacing of retinal cones and optical imperfections. Hubble: θ = 1.22 × 5 × 10⁻⁷ / 2.4 = 2.54 × 10⁻⁷ rad = 0.052″. (b) The area ratio is (10/0.007)² = 2.0 × 10⁶, so Δm = 2.5 log₁₀(2.0 × 10⁶) = 15.8 magnitudes. (c) 206265/57,600 mm = 3.58″ per mm; a 15-µm pixel subtends 3.58 × 0.015 = 0.054″. (d) θ = 1.22 × 0.211 / 305 = 8.4 × 10⁻⁴ rad = 2.9 arcminutes; the actual beam at 1.4 GHz was about 3.5′ because the illuminated area was smaller than the full dish (Case Study 4).

─────────────────────────────────
Lesson 8: Seeing, Adaptive Optics and Space Telescopes
─────────────────────────────────

📌 Key idea of this section:

        FWHM_{seeing} ≈ 0.98 λ/r₀          r₀ ∝ λ^{6/5}          S ≈ exp(−σ_{φ}²)

Atmospheric turbulence

Turbulent mixing of air at slightly different temperatures produces fluctuations in refractive index (n − 1 ≈ 2.9 × 10⁻⁴ at sea level, varying by about 10⁻⁶ per kelvin). A stellar wavefront becomes corrugated, and the image in a large telescope breaks into moving speckles whose long-exposure envelope is the seeing disc. Short exposures freeze the speckles, which is exploited by speckle interferometry (Antoine Labeyrie, 1970) and lucky imaging.

Andrei Kolmogorov's 1941 theory of fully developed turbulence predicts that velocity, and hence temperature and refractive-index, fluctuations follow a power law across an "inertial range" between an outer scale (tens of metres) and an inner scale (millimetres). The refractive-index structure function is D_{n}(r) = C_{n}² r^{2/3}, where the structure constant C_{n}² varies with altitude and is concentrated in a ground layer and in a few thin layers, often near the tropopause jet stream. In 1966 David Fried showed that the integrated effect can be summarised by a single length, the Fried parameter

        r₀ = [0.423 k² sec z ∫ C_{n}²(h) dh]^{−3/5}          k = 2π/λ

r₀ is the diameter of a telescope whose diffraction limit equals the seeing: apertures smaller than r₀ are diffraction-limited, larger ones are seeing-limited. The seeing FWHM is about 0.98 λ/r₀. Because r₀ ∝ λ^{6/5}, the seeing improves slowly with wavelength (FWHM ∝ λ^{−1/5}), whereas the diffraction limit grows as λ. At the best sites, such as Mauna Kea, Cerro Paranal and La Palma, median r₀ at 500 nm is about 10–20 cm and median seeing is roughly 0.5–0.9″; the very best nights reach about 0.3″. A 10-m telescope working in the visible therefore resolves no better than a 15-cm amateur telescope, and its advantage over a small telescope lies in light-gathering, not resolution.

Two other parameters describe the time and angle over which the turbulence is coherent. The coherence time τ₀ ≈ 0.314 r₀/v̄, where v̄ is a weighted wind speed, is a few milliseconds in the visible. The isoplanatic angle θ₀ ≈ 0.314 r₀/h̄, where h̄ is a weighted turbulence altitude, is a few arcseconds in the visible. Both scale as λ^{6/5}, so correction is far easier in the infrared.

Adaptive optics

The modern solution is to measure and correct the wavefront in real time. Horace Babcock proposed the idea in 1953, but the technology was first developed for defence applications; the first astronomical adaptive optics systems came into use around 1989–1990 (notably the COME-ON prototype, tested at the Observatoire de Haute-Provence and then on ESO's 3.6-m telescope at La Silla). A classical adaptive optics (AO) system has three components: a wavefront sensor (often a Shack–Hartmann array of lenslets or a pyramid sensor) that measures the local tilt of the wavefront across the pupil; a deformable mirror, usually conjugate to the pupil, with hundreds to thousands of actuators; and a real-time computer that converts the measurements into actuator commands at rates of about 0.5–3 kHz.

The required number of corrected modes scales roughly as (D/r₀)², which for an 8-m telescope is about 80 in the K band but close to 3000 at 500 nm; together with the shorter coherence time and smaller isoplanatic angle, this is why AO works best in the near-infrared. Correction quality is measured by the Strehl ratio, S ≈ exp(−σ_{φ}²) for residual phase variance σ_{φ}². Classical systems on 8–10-m telescopes deliver Strehl ratios of roughly 30–60 per cent in the K band in good conditions, and extreme AO systems built for imaging exoplanets, such as SPHERE on the VLT and the Gemini Planet Imager, reach about 90 per cent in the H band on bright stars.

AO needs a reference source bright enough to measure the wavefront within the isoplanatic angle of the target. Natural guide stars of sufficient brightness are rare in most fields, so artificial "laser guide stars" are used. Rayleigh beacons use light back-scattered by air molecules at 10–20 km altitude; sodium beacons excite the 589-nm D lines in the layer of sodium atoms deposited by meteors at about 90 km, as first proposed in the early 1980s (by William Happer for defence work and, in the open literature, by Renaud Foy and Antoine Labeyrie in 1985). Laser guide stars cannot sense the overall image motion (tip–tilt), because the laser beam is deflected equally on the way up and down, so a faint natural star is still required for tip–tilt. Multi-conjugate and tomographic systems use several lasers and deformable mirrors to correct wider fields. All of the extremely large telescopes now under construction are designed around adaptive optics, and the ELT's fourth mirror is itself a deformable mirror about 2.4 m across with more than 5000 actuators.

Going to space

Above the atmosphere there is no seeing, no airglow from OH, no absorption in the ultraviolet, X-ray and far-infrared, and no day–night cycle for some orbits. Space telescopes are also more stable, but costly, limited in aperture by launch vehicles and hard to service. Among the landmark missions:

        Mission          Launch      Aperture      Wavelengths          Highlights
        Hubble (HST)     1990        2.4 m         0.1–2.5 µm           deep fields, H₀, dark energy, exoplanet atmospheres
        Compton GRO      1991        —             20 keV–30 GeV        gamma-ray bursts isotropic on the sky
        Chandra          1999        1.2 m         0.1–10 keV           0.5″ X-ray images
        Spitzer          2003        0.85 m        3.6–160 µm           dusty star formation, exoplanet thermal emission
        Kepler           2009        0.95 m        0.42–0.9 µm          thousands of transiting exoplanets
        Planck           2009        1.5 m         0.35–10 mm           CMB anisotropy at the cosmic-variance limit
        Gaia             2013        1.45 × 0.5 m  0.33–1.05 µm         astrometry of ~1.8 × 10⁹ sources
        JWST             2021        6.5 m         0.6–28.5 µm          galaxies at z > 10, exoplanet spectroscopy
        Euclid           2023        1.2 m         0.55–2.0 µm          weak lensing over 14,000 deg²

X-ray telescopes face a special problem: X-rays penetrate or are absorbed by normal mirrors and reflect only at grazing incidence, typically within about 1° of the surface. Wolter telescopes (designed by Hans Wolter in 1952) therefore use nested paraboloid–hyperboloid shells that look like barrels; Chandra's mirrors, polished to a surface roughness of a few ångströms, deliver 0.5″ images.

Infrared telescopes must be cold, because a telescope at temperature T glows like a blackbody peaking at 2898/T µm. JWST is passively cooled to below 50 K by its five-layer sunshield, and its mid-infrared instrument is cooled further to about 7 K by a cryocooler (Case Study 8).

✏️ Your Turn

(a) On a night with r₀ = 15 cm at 500 nm, what is the seeing FWHM at 500 nm? (b) Scale r₀ to 2.2 µm and find the seeing there; compare it with the diffraction limit of an 8-m telescope at 2.2 µm. (c) Estimate the number of corrected modes (D/r₀)² needed by an 8-m telescope at 500 nm and at 2.2 µm, and the coherence time τ₀ at each wavelength for v̄ = 10 m s⁻¹. (d) An AO system leaves a residual wavefront error of 200 nm rms. What Strehl ratio does it deliver at 2.2 µm?

Answers: (a) FWHM = 0.98 × 5 × 10⁻⁷ / 0.15 = 3.27 × 10⁻⁶ rad = 0.67″. (b) r₀(2.2 µm) = 0.15 × (2.2/0.5)^{1.2} = 0.89 m, so FWHM = 0.98 × 2.2 × 10⁻⁶ / 0.89 = 0.50″. The diffraction limit is 1.22 × 2.2 × 10⁻⁶ / 8 = 0.069″, about seven times sharper. (c) At 500 nm, (8/0.15)² ≈ 2800; at 2.2 µm, (8/0.89)² ≈ 81. τ₀ = 0.314 × 0.15/10 = 4.7 ms in the visible and 0.314 × 0.89/10 = 28 ms at 2.2 µm. (d) σ_{φ} = 2π × 200/2200 = 0.571 rad, so S ≈ exp(−0.326) = 0.72.

─────────────────────────────────
Lesson 9: Detectors and the Signal-to-Noise Ratio
─────────────────────────────────

📌 Key idea of this section:

        S/N = N_{*} / √(N_{*} + n_{pix}(N_{S} + N_{D} + N_{R}²))

From the eye to the photographic plate

For most of history the detector was the human eye, with a quantum efficiency (the fraction of incident photons that produce a signal) of a few per cent and an integration time of about 0.1 s. Photography, applied to astronomy from the 1840s (the first daguerreotype of the Moon dates from 1840, and of a star, Vega, from 1850), introduced long exposures and permanent, measurable records. Plates have quantum efficiencies of only about 0.5–4 per cent and a non-linear response, but their large areas made possible the great sky surveys.

Charge-coupled devices

The charge-coupled device (CCD), invented by Willard Boyle and George Smith at Bell Laboratories in 1969 (Nobel Prize in Physics, 2009), transformed optical astronomy within about a decade of the first astronomical tests in the mid-1970s. A CCD is a silicon chip divided into pixels by electrodes. An incident photon with energy above the silicon band gap (1.12 eV, corresponding to a cut-off near 1.1 µm) creates an electron–hole pair, and the electrons are collected in the potential well of the pixel. After the exposure, clocking voltages on the electrodes shift the charge packets row by row to an output amplifier, where each is converted to a voltage and digitised. The key properties are:

        Property                     Typical scientific CCD
        Quantum efficiency           > 90 % at peak (back-illuminated, AR-coated); lower in UV and beyond 1 µm
        Read noise                   2–5 e⁻ rms per pixel
        Dark current                 about 0.001–0.01 e⁻ pixel⁻¹ s⁻¹ (cooled to about −100 °C)
        Full-well capacity           about 10⁵ e⁻
        Linearity                    better than 1 % up to near full well
        Charge-transfer efficiency   > 0.99999 per transfer

Back-illuminated, thinned CCDs, coated with anti-reflection layers, reach quantum efficiencies above 90 per cent, thirty to a hundred times higher than photographic plates. Data reduction corrects for bias, dark current, pixel-to-pixel sensitivity (flat fields), cosmic rays and, in space, radiation damage to charge transfer. CMOS sensors, with an amplifier in each pixel, now rival CCDs for many purposes.

Detectors beyond the optical

Infrared arrays use semiconductors with smaller band gaps, bonded pixel by pixel to a silicon readout circuit. Mercury cadmium telluride (HgCdTe), with a band gap tuned by its composition, covers about 0.6–5 µm; JWST's NIRCam and NIRSpec use 2048 × 2048-pixel HgCdTe arrays (HAWAII-2RG). Arsenic-doped silicon (Si:As) arrays cover about 5–28 µm and are used in JWST's MIRI. They are read non-destructively many times per exposure, which flags cosmic rays and averages down read noise.

At longer wavelengths, photon energies are too small for photoconductors and bolometers measure the heating of an absorber instead; the Planck High Frequency Instrument used bolometers cooled to 0.1 K, and large arrays of superconducting transition-edge sensors now dominate submillimetre and CMB experiments. Radio telescopes detect the electric field itself with antennas and coherent amplifiers (Lesson 10). At high energies, X-ray CCDs record the energy of each photon from the charge it liberates, achieving energy resolution of about 100–150 eV at 6 keV; X-ray microcalorimeters, such as the Resolve instrument on XRISM (launched 2023), measure the tiny temperature rise from each photon and reach about 5 eV.

Noise and the signal-to-noise ratio

Photon arrival is a Poisson process: if N photons are expected, the standard deviation of the count is √N. Even a perfect detector therefore has a fundamental "shot noise", and the best possible signal-to-noise ratio of a measurement of N photons is √N. In a real observation the source signal shares pixels with other contributions: the sky background, dark current and read noise. The standard CCD equation gives the signal-to-noise ratio of a source producing N_{*} electrons spread over n_{pix} pixels,

        S/N = N_{*} / √[N_{*} + n_{pix}(N_{S} + N_{D} + N_{R}²)]

where N_{S} and N_{D} are the sky and dark electrons per pixel and N_{R} is the read noise per pixel. Three regimes follow. When the source dominates (bright stars), S/N ≈ √N_{*} ∝ √t. When the sky or dark current dominates (faint objects), S/N ≈ N_{*} / √(n_{pix}N_{S}), also ∝ √t, but with a smaller coefficient; to gain a factor of two in S/N requires four times the exposure. When read noise dominates (short exposures, high spectral resolution, very dark backgrounds), S/N ∝ t, and it pays to take few long exposures rather than many short ones.

The background-limited regime explains several features of modern astronomy. For a seeing-limited point source, the number of sky pixels is set by the seeing disc, so S/N ∝ D √t × (seeing)⁻¹: halving the seeing is as valuable as doubling the aperture. For a diffraction-limited point source, the image area shrinks as (λ/D)², so S/N ∝ D² √t: the time to reach a given S/N falls as D⁴. This scaling is one of the strongest arguments for adaptive optics on extremely large telescopes and for space telescopes, whose backgrounds are also lower. In the infrared from the ground, the thermal background of the atmosphere and telescope can exceed the source by factors of millions, and observations must be made by rapidly alternating between source and sky ("chopping and nodding").

✏️ Your Turn

(a) A star produces 10,000 electrons spread over 20 pixels. Each pixel also receives 100 sky electrons, dark current is negligible and the read noise is 5 e⁻. Calculate S/N. (b) A faint galaxy produces only 500 electrons in the same aperture and conditions. Calculate S/N, and estimate S/N if the exposure is made four times longer. (c) By what factor does the time needed to reach a fixed S/N on a faint, background-limited point source fall when moving from an 8-m to a 39-m telescope, if both are diffraction-limited? (d) If a photographic plate has a quantum efficiency of 2 per cent and a CCD 90 per cent, how much longer must the plate be exposed to collect the same number of detected photons?

Answers: (a) Noise = √[10,000 + 20 × (100 + 25)] = √12,500 = 111.8, so S/N = 10,000/111.8 = 89. (b) Noise = √[500 + 2500] = 54.8, S/N = 9.1. With four times the exposure, N_{*} = 2000 and N_{S} = 400 per pixel: noise = √[2000 + 20 × 425] = √10,500 = 102.5, S/N = 19.5, slightly more than double because the read noise becomes relatively less important. (c) The time scales as D⁻⁴, so the gain is (39/8)⁴ = 565. (d) 90/2 = 45 times longer, ignoring the plate's additional non-linearity ("reciprocity failure"), which makes long photographic exposures even less efficient.

─────────────────────────────────
Lesson 10: Interferometry, Radio Astronomy and Multi-Messenger Astronomy
─────────────────────────────────

📌 Key idea of this section:

        θ ≈ λ/B          V(u, v) = ∬ I(l, m) e^{−2πi(ul + vm)} dl dm          ΔT = T_{sys} / √(Δν τ)

The principle of interferometry

The diffraction limit θ ≈ λ/D ties resolution to aperture. Interferometry escapes the tie by combining light from separate telescopes. Two telescopes separated by a baseline B, observing a point source, produce interference fringes whose spacing on the sky is λ/B; an extended source produces fringes of reduced contrast, because fringes from different parts of the source are slightly displaced and partly wash out. The fringe contrast, or visibility, measured on a baseline therefore samples the structure of the source on angular scales of about λ/B.

The van Cittert–Zernike theorem makes this precise: the complex visibility V(u, v) measured on a baseline whose projection onto the sky, in units of wavelength, is (u, v) equals the two-dimensional Fourier transform of the sky brightness distribution I(l, m). Each baseline measures one Fourier component. As the Earth rotates, the projected baselines sweep out tracks in the (u, v) plane ("Earth-rotation synthesis"), and with many telescopes the Fourier plane can be filled well enough to reconstruct an image whose resolution corresponds to the longest baseline. Gaps in (u, v) coverage make the reconstruction non-unique, and algorithms such as CLEAN (Högbom, 1974) produce plausible images.

Optical interferometry

Fizeau suggested in 1868 that masking a telescope aperture with two holes would allow the diameters of stars to be measured. Michelson applied the idea to Jupiter's moons in 1891 and, with Francis Pease, built a 6-m (20-foot) beam carrying movable mirrors on the 100-inch Hooker telescope. In December 1920 they found that the fringes from Betelgeuse vanished at a mirror separation of about 3 m, giving an angular diameter of 0.047″, the first direct measurement of the size of a star other than the Sun (published in 1921). For a uniform disc of diameter θ, the visibility first falls to zero at B = 1.22λ/θ.

Optical interferometry is technically demanding because path lengths must be equalised to a fraction of a wavelength (with delay lines that move continuously as the Earth rotates), and atmospheric turbulence scrambles the phase on millisecond timescales. Robert Hanbury Brown and Richard Twiss sidestepped the phase problem with intensity interferometry, measuring 32 hot stars at Narrabri, Australia, in the 1960s and 1970s. Modern facilities include the Very Large Telescope Interferometer (Case Study 7) and the CHARA array on Mount Wilson (six 1-m telescopes, baselines up to 331 m). Combining three or more telescopes allows the closure phase, the sum of the phases around a triangle of baselines, to be measured; it is immune to telescope-specific atmospheric phase errors, and it underlies imaging at both optical and radio wavelengths.

Radio astronomy

Radio astronomy began in 1932–1933, when Karl Jansky of Bell Telephone Laboratories, investigating sources of static at 20.5 MHz (14.6 m), found emission whose direction followed sidereal time and came from the Milky Way, strongest towards Sagittarius. Grote Reber built a 9.6-m dish in his garden in 1937 and made the first radio maps of the sky. After the Second World War, radar technology fuelled rapid growth: the 21-cm line, quasars, the CMB and pulsars all came from radio astronomy.

A radio telescope measures power. The power per unit bandwidth delivered by an antenna is conveniently expressed as an antenna temperature T_{A}, the temperature of a resistor that would deliver the same noise power, P = k_{B}T_{A}Δν. The total system temperature T_{sys} includes receiver noise, spillover from the ground, atmospheric emission and the CMB. The sensitivity of a total-power measurement is given by the radiometer equation,

        ΔT = T_{sys} / √(Δν τ)

where Δν is the bandwidth and τ the integration time. Flux densities are measured in janskys (1 Jy = 10⁻²⁶ W m⁻² Hz⁻¹); the strongest radio sources in the sky have flux densities of thousands of janskys, while deep surveys reach the microjansky level.

Aperture synthesis and VLBI

Martin Ryle and colleagues at Cambridge developed aperture synthesis in the 1950s and 1960s, culminating in the One-Mile Telescope (1964) and the 5-km Ryle Telescope; Ryle shared the 1974 Nobel Prize in Physics with Antony Hewish. The Karl G. Jansky Very Large Array in New Mexico (dedicated 1980) consists of 27 antennas of 25 m arranged in a Y shape with arms up to 21 km long, reconfigured between compact and extended arrays with maximum baselines from about 1 km to 36 km. The Atacama Large Millimeter/submillimeter Array (ALMA), inaugurated in 2013 at 5000 m on the Chajnantor plateau in Chile, has 66 antennas (fifty-four 12-m and twelve 7-m dishes) and baselines up to 16 km, giving resolutions of around 10 milliarcseconds at its highest frequencies.

In very-long-baseline interferometry (VLBI), first achieved in 1967, the signals are not linked in real time: each telescope records its data with timestamps from a hydrogen maser clock, and the recordings are later correlated. Baselines span continents and have even reached into space (RadioAstron, 2011–2019, up to about 350,000 km). The Very Long Baseline Array, ten 25-m antennas from Hawaii to the US Virgin Islands with a maximum baseline of about 8600 km, reaches sub-milliarcsecond resolution at centimetre wavelengths. VLBI of quasars also defines the celestial reference frame and measures the Earth's rotation and continental drift.

The Event Horizon Telescope (EHT) pushes VLBI to a wavelength of 1.3 mm (230 GHz), linking telescopes from Hawaii to Spain and the South Pole into an Earth-sized aperture with resolution of about 25 µas. In April 2019 the collaboration published the image of the ring around the supermassive black hole in M87, with a diameter of 42 ± 3 µas, consistent with the shadow predicted by general relativity for a black hole of about 6.5 × 10⁹ M☉ at a distance of 16.8 Mpc; in 2022 it published the image of Sagittarius A*, the black hole at the centre of the Milky Way, with a ring diameter of about 52 µas.

Multi-messenger astronomy

Electromagnetic radiation is no longer the only window on the Universe. Neutrinos from the Sun were first detected in the 1960s, and about two dozen neutrinos from supernova SN 1987A were recorded in February 1987, a few hours before the optical light was seen.

The decisive moment for multi-messenger astronomy came on 17 August 2017, when LIGO and Virgo detected gravitational waves from the merger of two neutron stars (GW170817), and the Fermi and INTEGRAL satellites recorded a short gamma-ray burst, GRB 170817A, about 1.7 s after the merger. Within hours a kilonova was found in the galaxy NGC 4993, about 40 Mpc away, and about 70 observatories followed it from the ultraviolet to the radio. The near-simultaneous arrival of gravitational waves and gamma rays after a journey of about 130 million years constrained the speed of gravitational waves to equal the speed of light within about one part in 10¹⁵, ruling out many modified-gravity theories. In September 2017 the IceCube neutrino observatory at the South Pole detected a high-energy neutrino (IceCube-170922A) coincident with a gamma-ray flare of the blazar TXS 0506+056, the first evidence for a specific source of high-energy cosmic neutrinos. In this new style of astronomy, light remains the principal, but no longer the only, messenger.

✏️ Your Turn

(a) Michelson and Pease found the fringes of Betelgeuse vanishing at a separation of about 3.07 m (121 inches) at an effective wavelength of 575 nm. What uniform-disc angular diameter does this imply? (b) What is the angular resolution λ/B of the VLTI at 2.2 µm with a 130-m baseline, of the VLBA at 6 cm with an 8600-km baseline, and of the EHT at 1.3 mm with a 10,700-km baseline? (c) A radio receiver has T_{sys} = 25 K and a bandwidth of 500 MHz. What is the rms noise after 60 s of integration? (d) GW170817 and its gamma-ray burst arrived 1.7 s apart after travelling 40 Mpc. If the entire delay were due to a difference in propagation speed, what fractional difference would it imply?

Answers: (a) θ = 1.22λ/B = 1.22 × 5.75 × 10⁻⁷ / 3.07 = 2.28 × 10⁻⁷ rad = 0.047″. At Betelgeuse's distance of roughly 150–220 pc (the distance is still uncertain), this corresponds to a radius of roughly 750–1100 times that of the Sun (modern measurements, allowing for limb darkening, give a slightly smaller angular diameter of about 0.042″). (b) VLTI: 2.2 × 10⁻⁶ / 130 = 1.69 × 10⁻⁸ rad = 3.5 mas. VLBA: 0.06 / 8.6 × 10⁶ = 7.0 × 10⁻⁹ rad = 1.4 mas. EHT: 1.3 × 10⁻³ / 1.07 × 10⁷ = 1.2 × 10⁻¹⁰ rad = 25 µas. (c) ΔT = 25 / √(5 × 10⁸ × 60) = 25 / 1.73 × 10⁵ = 1.4 × 10⁻⁴ K = 0.14 mK. (d) The travel time is d/c = (40 × 3.086 × 10²² m)/(3.00 × 10⁸ m s⁻¹) = 4.1 × 10¹⁵ s, so Δv/v ≈ 1.7 / 4.1 × 10¹⁵ ≈ 4 × 10⁻¹⁶. The published bound allowing for an unknown intrinsic emission delay of up to 10 s is −3 × 10⁻¹⁵ < Δv/c < +7 × 10⁻¹⁶.

═════════════════════════════════════════════
Case Studies
═════════════════════════════════════════════

The following case studies trace how the physics of light and the craft of building telescopes developed together, from a prism in a darkened room in seventeenth-century England to a folded observatory unfolding itself 1.5 million kilometres from the Earth.

1666–1672 Newton's prism and the first reflecting telescope

In the mid-1660s Isaac Newton, then a young fellow of Trinity College, Cambridge, passed a narrow beam of sunlight through a glass prism in a darkened room and observed that the image on the far wall was not a circle but an elongated spectrum about five times longer than it was wide. Newton's "experimentum crucis" isolated one colour from the first prism with a slit and sent it through a second prism: the selected light was refracted again by the same amount but did not change colour. He concluded that white light is a mixture of rays of different "refrangibility", each corresponding to a colour, and that a prism merely sorts them.

The same insight explained the chromatic aberration of telescope lenses, which focus different colours at different distances. Believing (wrongly, as it turned out) that the dispersion of all glasses was proportional to their mean refraction, so that no combination of lenses could be free of colour, Newton turned to mirrors, which reflect all colours alike. In 1668 he built a small reflector with a spherical primary mirror of speculum metal (an alloy of copper and tin) about 3.3 cm across, a flat diagonal mirror that directed light to an eyepiece at the side of the tube, and a tube only about 15 cm long. It magnified about 35–40 times, rivalling refractors far longer. A second instrument reached the Royal Society in late 1671, and Newton was elected a Fellow in January 1672.

His paper "New Theory about Light and Colours", published in the Philosophical Transactions in February 1672, set off long disputes with Robert Hooke and others, and Newton's fuller account appeared only in the Opticks of 1704. Speculum tarnished quickly and reflected only about 60 per cent of the light, so reflectors became practical only with John Hadley in the 1720s and William Herschel in the 1780s. Newton's error about lenses was overturned by the invention of the achromatic doublet (Lesson 7), but his design, and the conclusion that white light is a mixture of colours, remain at the root of spectroscopy and of every large telescope built since.

1814–1868 Fraunhofer lines and the chemistry of the stars

In 1802 William Hyde Wollaston noticed a few dark gaps in the solar spectrum but took them for natural boundaries between colours. Joseph von Fraunhofer, an optician in Munich who was trying to measure the refractive indices of glass precisely, rediscovered the lines in 1814 with a far better prism and a small telescope, and mapped 574 of them, labelling the most prominent with letters from A in the red to H in the violet (K and other labels were added by later observers). He used the fixed lines as references for testing glass and, from 1821, measured their wavelengths with some of the first diffraction gratings.

        Line    Wavelength (nm)    Origin
        A       759.4              O₂ in the Earth's atmosphere (telluric)
        B       686.7              O₂ (telluric)
        C       656.3              hydrogen Hα
        D₁, D₂  589.6, 589.0       neutral sodium
        E       527.0              neutral iron
        F       486.1              hydrogen Hβ
        G       430.8              CH molecule and iron
        H, K    396.8, 393.4       singly ionised calcium

The explanation came in 1859–1860, when Kirchhoff and Bunsen, using the nearly colourless flame of Bunsen's burner, showed that each element emits a unique set of bright lines, and that a sodium flame placed in front of a brighter continuous source absorbs light at exactly the wavelength of the solar D lines. Kirchhoff concluded that sodium, iron, calcium, magnesium and other elements are present in the cool outer layers of the Sun. The method was immediately productive: Kirchhoff and Bunsen discovered caesium (1860) and rubidium (1861) from their spectral lines. During the total solar eclipse of 18 August 1868, Jules Janssen observed a bright yellow line in the solar prominences, and Norman Lockyer, observing the prominences in daylight later that year, showed it was distinct from the sodium D lines; at 587.6 nm it became known as D₃. Lockyer attributed it to a new element, helium, which William Ramsay isolated on Earth only in 1895.

The lesson was profound. Auguste Comte had written in 1835 that the chemical composition of the stars would forever remain unknowable; within a quarter of a century spectroscopy had made it routine. In the 1860s William Huggins and William Allen Miller showed that stars are made of familiar elements, and Huggins that some nebulae are glowing gas.

1887 The Michelson–Morley experiment

Nineteenth-century physics held that light waves, like sound waves, needed a medium, the "luminiferous ether", which filled space and through which the Earth moved at its orbital speed of about 30 km s⁻¹. Light should therefore travel at slightly different speeds relative to the Earth in different directions. The effect is second order in v/c (about 10⁻⁸), so Albert Michelson invented a sufficiently sensitive instrument, the interferometer that bears his name: a half-silvered mirror splits a light beam into two perpendicular arms, mirrors return the beams, and the recombined light forms interference fringes whose position depends on the difference in optical path length to a fraction of a wavelength.

After an inconclusive first attempt in Potsdam in 1881, Michelson and the chemist Edward Morley built an improved instrument at the Case School of Applied Science and Western Reserve University in Cleveland. The optics sat on a sandstone slab floating on mercury so that it could be rotated smoothly, and repeated reflections gave an effective arm length of about 11 m. If the ether existed, rotating the apparatus through 90° should have shifted the fringes by about 0.4 of a fringe for a wavelength of about 550 nm. In July 1887 they observed for six hours spread over several days and found a shift that was, in their words, certainly less than one-twentieth of the expected value and probably less than one-fortieth, consistent with zero.

The null result could not be explained without radical changes to physics. George FitzGerald (1889) and Hendrik Lorentz (1892) proposed that bodies moving through the ether contract along the direction of motion by exactly the factor needed to hide it. In 1905 Albert Einstein built special relativity on the postulate that the speed of light in vacuum is the same for all inertial observers, making the ether superfluous; how directly the experiment influenced him is debated, but it became the theory's canonical experimental foundation. Michelson received the 1907 Nobel Prize in Physics, the first American to win a science Nobel, for his precision optical instruments. Modern laser versions confirm the isotropy of the speed of light to better than one part in 10¹⁷, and the Michelson interferometer, scaled to 4-km arms, is the design of the LIGO detectors.

1963–2020 Arecibo and FAST — the giant single dishes

The Arecibo Observatory in Puerto Rico, conceived by William Gordon of Cornell University to study the ionosphere by radar, was completed in 1963. Its fixed 305-m spherical reflector filled a limestone sinkhole, and a 900-tonne receiver platform hung about 150 m above it from three towers pointed at sources up to about 20° from the zenith. A spherical reflector focuses light not to a point but along a line, so Arecibo originally used long "line feeds"; a 1997 upgrade added a Gregorian dome with two shaped subreflectors that corrected the spherical aberration and allowed broad-band receivers.

For 53 years Arecibo was the largest single-dish radio telescope in the world, and its science was extraordinarily diverse. Radar showed in 1965 that Mercury rotates in about 59 days, not its 88-day orbital period. Russell Hulse and Joseph Taylor discovered the binary pulsar PSR B1913+16 with Arecibo in 1974; its orbital decay provided the first evidence for gravitational waves and earned them the 1993 Nobel Prize in Physics. The first millisecond pulsar (1982) and the first confirmed exoplanets, orbiting the pulsar PSR B1257+12 (Aleksander Wolszczan and Dale Frail, 1992), were also Arecibo discoveries. Its collapse came quickly: an auxiliary support cable slipped from its socket on 10 August 2020, a main cable broke on 6 November, and after engineers judged that the structure could not be stabilised safely, the National Science Foundation announced its decommissioning on 19 November. On 1 December 2020 further cables failed and the platform fell into the dish.

China's Five-hundred-meter Aperture Spherical radio Telescope (FAST), in a natural karst depression in Guizhou Province, was conceived by Nan Rendong in the 1990s and completed in September 2016. Its reflector is an active surface of about 4450 triangular panels moved by actuators so that a 300-m-diameter portion is deformed into a paraboloid in real time, tracking sources up to 40° from the zenith. A 30-tonne feed cabin hangs from six cables. FAST operates from about 70 MHz to 3 GHz, and its 19-beam receiver at 1.05–1.45 GHz makes it a very efficient survey instrument. After commissioning it entered formal operations in January 2020, and it has discovered more than 1000 new pulsars. Both show how the diffraction limit (about 3′ at 21 cm for a 300-m aperture) drives radio telescopes to enormous size.

1965 Penzias and Wilson — the cosmic microwave background

In 1964 Arno Penzias and Robert Wilson of Bell Telephone Laboratories began using a 20-foot (about 6-m) horn-reflector antenna at Crawford Hill, Holmdel, New Jersey, built originally for satellite communications experiments, to make absolute measurements of radio emission from the Milky Way. The horn had exceptionally low ground pickup, and the receiver was compared against a liquid-helium-cooled reference load. At a wavelength of 7.35 cm (4080 MHz), they found an excess antenna temperature of about 3.5 K that they could not remove. It was the same in every direction, did not vary with the time of day or season, and remained after they had removed a pair of pigeons nesting in the horn and cleaned out what they politely described as a "white dielectric material".

At the same time, Robert Dicke, Jim Peebles, Peter Roll and David Wilkinson at Princeton, about 50 km away, were building a radiometer to search for thermal radiation left over from a hot early universe. When the two groups learned of each other's work in early 1965, they published companion papers in the Astrophysical Journal: Penzias and Wilson's "A measurement of excess antenna temperature at 4080 Mc/s", reporting 3.5 ± 1.0 K, and the Princeton group's interpretation of it as cosmic blackbody radiation. Ralph Alpher and Robert Herman had predicted a relic radiation of about 5 K in 1948, and Andrew McKellar had inferred about 2.3 K from interstellar CN molecules in 1941, but neither result had been followed up.

The discovery was decisive evidence for the hot Big Bang over the steady-state theory, and Penzias and Wilson shared the 1978 Nobel Prize in Physics. NASA's COBE satellite (launched November 1989) showed with its FIRAS spectrometer that the spectrum is a blackbody to within 50 parts per million, and its DMR instrument discovered temperature anisotropies of about one part in 10⁵ (1992); John Mather and George Smoot shared the 2006 Nobel Prize for these results. WMAP (2001–2010) and Planck (2009–2013) mapped the anisotropies in detail, yielding the age (13.8 billion years), geometry and composition of the Universe. The current best temperature is 2.72548 ± 0.00057 K, and the dipole anisotropy of about 3.36 mK reveals the motion of the Solar System at about 370 km s⁻¹ relative to the CMB.

1990–1993 Hubble's flawed mirror and its repair

The Hubble Space Telescope, a 2.4-m Ritchey–Chrétien telescope, was launched by the Space Shuttle Discovery on 24 April 1990 (mission STS-31) and deployed into low Earth orbit the next day. Within weeks it was clear that its images were badly blurred. Instead of concentrating about 70 per cent of the light of a star into a core 0.1″ in radius, as specified, the telescope put only about 10–15 per cent there, surrounding each star with a broad halo. Analysis of the star images showed classic spherical aberration: the primary mirror had been figured with great precision to the wrong shape. Its conic constant was about −1.0139 instead of the design value of −1.0023, so that the edge of the mirror was too flat by about 2.2 µm, roughly one-fiftieth of the width of a human hair.

The investigation board chaired by Lew Allen reported in November 1990 that the fault lay in the reflective null corrector, the optical test device used to guide the polishing of the mirror at the Perkin-Elmer Corporation in the early 1980s. A field lens in the corrector was spaced about 1.3 mm out of position, because the laser used to set its spacing had been reflected from a worn spot on the cap of a metering rod instead of from the intended reference surface, and the mirror had been polished to match the faulty test. Two cruder tests had indicated a problem but were discounted.

Because the error was precisely known, it could be cancelled by optics with an equal and opposite aberration; meanwhile astronomers used image deconvolution (notably the Richardson–Lucy algorithm). In December 1993 the Space Shuttle Endeavour (STS-61) carried astronauts to Hubble for the first servicing mission; in five spacewalks they installed the Wide Field and Planetary Camera 2, with corrective optics built into its relay mirrors, and COSTAR (Corrective Optics Space Telescope Axial Replacement), a set of small deployable mirrors that corrected the beam for the other instruments, replacing the High Speed Photometer; they also replaced the solar arrays and gyroscopes. Images released in January 1994 showed that Hubble had reached its design performance. All later instruments carried their own correction, and COSTAR was removed in 2009 during the fifth and final servicing mission.

The episode left lasting lessons: independent cross-checks of critical tests, end-to-end optical testing, and the value of servicing. Hubble went on to become one of the most productive scientific instruments in history, and is still operating more than 35 years after launch.

1998–2018 The VLT Interferometer and the Galactic-centre black hole

ESO's Very Large Telescope on Cerro Paranal, Chile, at an altitude of 2635 m, consists of four 8.2-m unit telescopes (the first, Antu, saw first light in 1998) and four movable 1.8-m auxiliary telescopes. It was designed from the start as an interferometer: light from up to four telescopes travels through underground tunnels to delay lines, where mirrors on moving carriages equalise path lengths to a fraction of a micrometre. The first fringes were obtained in 2001. Baselines between unit telescopes range from about 47 to 130 m and those between auxiliary telescopes up to about 200 m, giving resolutions of about 2–4 mas in the near-infrared, equivalent to a single telescope 130–200 m across.

Early instruments (MIDI, AMBER) studied dusty tori of active galactic nuclei, evolved stars and young discs; PIONIER and MATISSE (2018) added four-telescope imaging. The most ambitious, GRAVITY, which began operating in 2016, combines four telescopes in the K band, uses adaptive optics on each, and stabilises the fringes by tracking a reference star with a fringe tracker, allowing long coherent exposures and astrometry with a precision of tens of microarcseconds.

GRAVITY's flagship target was the star S2, which orbits Sagittarius A*, the 4-million-solar-mass black hole at the centre of the Milky Way, every 16 years. S2 passed its closest point, about 120 au from the black hole, in May 2018, at about 7700 km s⁻¹, roughly 2.5 per cent of the speed of light. Combining GRAVITY astrometry with radial velocities from the SINFONI spectrograph, the GRAVITY Collaboration detected the combined gravitational redshift and transverse Doppler shift predicted by general relativity, about 200 km s⁻¹ in velocity terms, with a fit parameter of f = 0.90 ± 0.09 (statistical) ± 0.15 (systematic) where general relativity predicts 1. In 2020 they reported the precession of S2's orbit by about 12′ per orbit, as predicted by general relativity. The long-term monitoring of stars at the Galactic centre by the groups of Reinhard Genzel (with the VLT) and Andrea Ghez (with Keck) earned them a share of the 2020 Nobel Prize in Physics. The GRAVITY+ upgrade, with laser guide stars on all four unit telescopes, is extending the technique to fainter targets.

2021–2022 JWST — unfolding an observatory in space

The James Webb Space Telescope was launched on an Ariane 5 rocket from Kourou, French Guiana, on 25 December 2021, as a collaboration of NASA, ESA and the Canadian Space Agency. Its primary mirror is 6.5 m across, about 25 m² in collecting area, more than six times that of Hubble, but far too large for any launch fairing. It is therefore made of 18 gold-coated hexagonal beryllium segments, folded for launch. To observe faint infrared sources from 0.6 to 28.5 µm, the telescope must be colder than about 50 K, which is achieved passively by a five-layer sunshield of aluminium-coated Kapton about 21 m by 14 m, the size of a tennis court, that keeps the Sun, Earth and Moon permanently on one side. The Sun-facing layer can reach about 380 K, while the outermost layer on the cold side sits near 40 K.

The deployment sequence was one of the most complex ever attempted in space, with about 344 single-point failure items. Over the following two weeks the sunshield was unfolded and tensioned (completed on 4 January 2022), the secondary mirror was deployed on its tripod (5 January) and the two side wings of the primary mirror were latched into place (8 January). On 24 January 2022 JWST entered its orbit around the Sun–Earth L2 point, about 1.5 million km from the Earth. Because the launch had been so accurate, little propellant was needed for course corrections, and NASA estimated that enough remains for well over 20 years of operations.

Over the next months the 18 segments, each with seven actuators, were aligned from 18 separate star images into one, reaching diffraction-limited performance down to about 1 µm, better than the 2-µm specification. Its first full-colour images were released on 11–12 July 2022, including a deep field of the galaxy cluster SMACS 0723. A micrometeoroid struck one segment in May 2022, causing a small, correctable deformation. JWST's first years have produced spectroscopically confirmed galaxies at redshifts beyond 14, unexpectedly abundant bright galaxies and massive black holes in the early Universe, and detailed transmission spectra of exoplanet atmospheres, including the first unambiguous detection of carbon dioxide in an exoplanet atmosphere (WASP-39b, 2022). Its lifetime cost of about 10 billion US dollars, and delays from an original launch target in the late 2000s, made it a lesson in managing large science projects.

═════════════════════════════════════════════
References
═════════════════════════════════════════════

  1. Rybicki, G. B. & Lightman, A. P. (1979). Radiative Processes in Astrophysics. Wiley.
  2. Born, M. & Wolf, E. (1999). Principles of Optics (7th ed.). Cambridge University Press.
  3. Schroeder, D. J. (2000). Astronomical Optics (2nd ed.). Academic Press.
  4. Hardy, J. W. (1998). Adaptive Optics for Astronomical Telescopes. Oxford University Press.
  5. Howell, S. B. (2006). Handbook of CCD Astronomy (2nd ed.). Cambridge University Press.
  6. Thompson, A. R., Moran, J. M. & Swenson, G. W. (2017). Interferometry and Synthesis in Radio Astronomy (3rd ed.). Springer.
  7. Newton, I. (1672). A letter of Mr. Isaac Newton containing his new theory about light and colors. Philosophical Transactions of the Royal Society, 6, 3075–3087.
  8. Maxwell, J. C. (1865). A dynamical theory of the electromagnetic field. Philosophical Transactions of the Royal Society of London, 155, 459–512.
  9. Kirchhoff, G. (1860). Ueber das Verhältniss zwischen dem Emissionsvermögen und dem Absorptionsvermögen der Körper für Wärme und Licht. Annalen der Physik und Chemie, 109, 275–301.
  10. Michelson, A. A. & Morley, E. W. (1887). On the relative motion of the Earth and the luminiferous ether. American Journal of Science, 34, 333–345.
  11. Planck, M. (1901). Ueber das Gesetz der Energieverteilung im Normalspectrum. Annalen der Physik, 4, 553–563.
  12. Einstein, A. (1905). Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt. Annalen der Physik, 17, 132–148.
  13. Hale, G. E. (1908). On the probable existence of a magnetic field in sun-spots. Astrophysical Journal, 28, 315–343.
  14. Michelson, A. A. & Pease, F. G. (1921). Measurement of the diameter of α Orionis with the interferometer. Astrophysical Journal, 53, 249–259.
  15. Penzias, A. A. & Wilson, R. W. (1965). A measurement of excess antenna temperature at 4080 Mc/s. Astrophysical Journal, 142, 419–421.
  16. Dicke, R. H., Peebles, P. J. E., Roll, P. G. & Wilkinson, D. T. (1965). Cosmic black-body radiation. Astrophysical Journal, 142, 414–419.
  17. Fried, D. L. (1966). Optical resolution through a randomly inhomogeneous medium for very long and very short exposures. Journal of the Optical Society of America, 56, 1372–1379.
  18. Oke, J. B. & Gunn, J. E. (1983). Secondary standard stars for absolute spectrophotometry. Astrophysical Journal, 266, 713–717.
  19. Allen, L. et al. (1990). The Hubble Space Telescope Optical Systems Failure Report. NASA Technical Memorandum NASA-TM-103443.
  20. Mayor, M. & Queloz, D. (1995). A Jupiter-mass companion to a solar-type star. Nature, 378, 355–359.
  21. Gardner, J. P. et al. (2006). The James Webb Space Telescope. Space Science Reviews, 123, 485–606.
  22. Fixsen, D. J. (2009). The temperature of the cosmic microwave background. Astrophysical Journal, 707, 916–920.
  23. Abbott, B. P. et al. (LIGO Scientific Collaboration, Virgo Collaboration, Fermi Gamma-ray Burst Monitor and INTEGRAL) (2017). Gravitational waves and gamma-rays from a binary neutron star merger: GW170817 and GRB 170817A. Astrophysical Journal Letters, 848, L13.
  24. GRAVITY Collaboration (2018). Detection of the gravitational redshift in the orbit of the star S2 near the Galactic centre massive black hole. Astronomy & Astrophysics, 615, L15.
  25. Event Horizon Telescope Collaboration (2019). First M87 Event Horizon Telescope results. I. The shadow of the supermassive black hole. Astrophysical Journal Letters, 875, L1.

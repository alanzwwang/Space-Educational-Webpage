# Space Academy 🚀

**Version:** V.1.5.0

<!-- WHATS-NEW:README:START -->
## 🆕 What's New in V.1.5.0

- NEW!!! Adult Mode: press "Switch to adult mode" at the top right
- 7 graduate-level courses: Planetary Science, Lunar Science, Stellar Astrophysics, Exoplanets, Black Holes, Light and Telescopes, Galaxies and Cosmology
- About 70 technical lessons with worked exercises, plus 56 case studies (51 Pegasi b, Kepler-22b, Sagittarius A*, 3C 273 and more)
- An adult Assessment with brand-new questions every time
- The kid Astronaut Exam is now random: different questions and shuffled answers every time, so no memorising!
- Kid Mode is still the default, and you can switch back any time

### Earlier updates

- **V.1.3.0:** NEW!!! This What's New pop-up: every update now tells you what changed
- **V.1.2.0:** Version badge on the page, New README

_When you open it, a What's New pop-up shows this once per version. Add `?whatsnew` to the address to see it again._
<!-- WHATS-NEW:README:END -->

An educational space webpage by Alan.

- **Planets**: tap each of the eight planets for NASA facts, and switch between cool sizes and true sizes.
- **Moon phases**: slide through a lunar month and watch the Moon change shape. Earth and the Moon are drawn to exact scale (the Moon is 27.3% of Earth's width).
- **Life of a star**: follow a Sun-sized star and a giant star from nebula to the end.
- **Astronaut Exam**: a 10-question quiz with badges. Every exam is different: questions come at random from a bank of 30 plus number questions made up on the spot, and the answers are shuffled.
- **Adult Mode** (`adult/`, or press "Switch to adult mode" at the top right): 7 graduate-level courses (Planetary Science, Lunar Science, Stellar Astrophysics, Exoplanets, Black Holes, Light and Telescopes, Galaxies and Cosmology) with worked exercises, case studies and references, plus an Assessment with new questions every time.

Plain HTML, CSS and JavaScript. Open `index.html` in a browser, or publish it with GitHub Pages.

Facts from NASA.

## How Adult Mode is made

- Each course is written in `adult-lessons/<Name>.md` (plain text: Introduction, Lesson N, Case Studies, References).
- `tools/adult/<slug>.json` holds its description and pictures (files in `img/adult/`, credited on each course page). Assessment questions are made by `tools/adult/space.quiz.js`.
- `node tools/build-adult.cjs` builds the `adult/` pages (style: `adult/adult.css`, Arial) and keeps the "Switch to adult mode" button on the kid page. Don't edit `adult/**/*.html` by hand.

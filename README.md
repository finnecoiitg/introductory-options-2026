# Introductory Options - course site (v2)

Static site (HTML/CSS/JS, no build step). Works on GitHub Pages.

Live site: https://finnecoiitg.github.io/introductory-options-2026/

## Editing
All course content is in `js/data.js`:
- `startDate`: when Day 1 opens (IST). Day N opens N-1 days later at the same time.
- `releaseLabel`, `whatsapp`, `registration`: release time text, mentor group link, register button (leave "" to hide).
- `days[]`: titles, topics and links. A link left as "" shows "Coming soon".
- `optional: true` on a topic marks it "Optional" and leaves it out of the counts on the day card.
- Checkpoint notebook, submission and quiz links are marked TODO.

## Preview
To see later days, change `startDate` in your own copy to an earlier date and open the page. Do not publish that change.

## How days open
The page reads the time from the web server (the `Date` header), so changing the clock on a phone or laptop does not open a day early. A new day opens by itself on a page that is already open. If the server's time cannot be read, the page uses the device clock.

This hides later days on the page only. Their titles and links can still be read in `js/data.js`, so add quiz and form links when you are happy for people to see them.

## Open-source sources
- Fonts (SIL OFL, via Fontsource): Apfel Grotezk, Ronzino, Necto Mono (Collletttivo); Departure Mono (Helena Zhang).
- Icons: pixelarticons (MIT). Patterns: pattern.css (MIT).
- Colours: Bauhaus palette pins on Pinterest (#0477BF #F2B705 #F2E2C4 #A6290D #261D11 #EB5C37 #026C80 #1C4E62 #1B7754).

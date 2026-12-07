# Motion

Motion is part of the brand's voice, so its **character** comes from the concept like type and colour do. Every site has a baseline of polished interaction; what the concept decides is how that motion feels (slow or quick, soft or crisp) and, for a premium build, the one idea that moves.

## The baseline (every site, standard and premium)

A site without these feels unfinished, whatever the business. Give each the character of the concept:

- **Reveal on scroll:** sections and their cards, steps and list items arrive as they come into view (a short fade and rise, or a stagger for lists). Once per element. The first screen is visible at once: never make a visitor wait for the headline or the main button.
- **Hover and focus states:** every card, button, link and image that can be clicked answers the pointer (a lift, a shadow, a colour or underline change, a small image zoom inside its frame) in 150 to 250 ms, and the same state shows on keyboard focus.
- **Buttons that respond:** a pressed state on click or tap, not only on hover.
- **A header that reacts to scrolling:** for example it gains a background or shrinks once the page scrolls (CSS scroll-driven animation, or a class from a small script), so the menu and the main action stay at hand.
- **Smooth in-page jumps** to sections, off for visitors who prefer reduced motion.

## Decide the character

Write one sentence: "Motion here says ___." It sets the speed, distance and easing of the baseline. Examples of the reasoning (not a menu):

- A tea house: "take your time". Slow, long fades (800 ms or more); hover states change colour, never jump.
- A law firm: "orderly, nothing hidden". Crisp, short reveals in reading order; underlines that draw in on hover.
- An emergency repair service: "help is fast". The first screen is instant and fixed; quick, short reveals below it; the call button gives a clear pressed state.
- A children's play centre: "lively and safe". Soft, rounded easing, a gentle stagger on activity cards, never flashing.
- A fitness studio: "energy with control". Quick, crisp transitions on interaction and short, firm reveals.

## Conceptual animation (premium builds)

A premium build adds **one or two signature animations that tell the concept's story**, not decoration. They come from the concept's governing metaphor and the trade: a dispatch board whose rows tick in as it scrolls into view, a route line that draws itself between neighbourhood stops, steam that rises from a drawn stove, a timetable that fills day by day, a pipe diagram whose water flows to the fixture being described. Build them with SVG and CSS (stroke drawing, `animation-timeline: view()`) or a small script, keep them under a second or tied to the scroll, and give them a still final state for reduced motion. Ask: would a visitor remember this site by this moment? If any business could have it, it is decoration: replace it.

A standard build has the baseline only.

## Craft

- **Duration:** 150 to 300 ms for interface feedback (hover, menu, button); 400 to 900 ms for entrances. Longer only when slowness is the message.
- **Easing:** ease-out for things arriving, ease-in for things leaving, never linear for movement. Pick one easing curve for the whole site and reuse it.
- **Distance:** small. A fade-up of 12 to 24 px reads as calm; 80 px reads as a slide show.
- **Move only `transform` and `opacity`.** Animating layout properties (width, top, margin) causes jank on phones.
- **Once.** Reveal-on-scroll runs once per element; never re-hide content when it leaves the screen.
- **No autoplaying carousels** for important content; if a slider exists, it has buttons, keyboard access, and autoplay off (`data-lb-interval="0"`) unless the concept truly needs it.
- **Counting numbers** only for real numbers the owner gave, and only one or two on a page.
- **Parallax** only on decorative layers, small speed, never on text.

## Respect the visitor

- **Reduced motion:** visitors who set "reduce motion" see everything in its final state, with no movement. The engine's presets do this for you. Your own script must check `matchMedia('(prefers-reduced-motion: reduce)')` and your CSS must put movement inside `@media (prefers-reduced-motion: no-preference)`.
- **No content hidden without script:** never write CSS that hides content (`opacity: 0`) unless it only applies when your script has run (a class your script adds to `<html>` or the section) and the motion is allowed. If the script fails, everything must be visible.
- **Nothing flashes** more than three times a second. No motion that moves the page under a reading eye (no scroll-jacking, no auto-scrolling).
- **Motion without script:** CSS scroll-driven animations (`animation-timeline: scroll()` or `view()`) inside `@supports (animation-timeline: scroll())` and `@media (prefers-reduced-motion: no-preference)` move things with the scroll and need no JavaScript; browsers without support simply show the still state.
- **Performance:** one small script for all motion; prefer the presets (`data-lb-animate`, see [technical-contract.md](technical-contract.md)) which load only on pages that use them. Use `IntersectionObserver`, never scroll listeners that run on every frame.

## Your own motion, safely

```js
// section js: `section` is this section's element
if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  section.classList.add('m-ready');                      // CSS hides only under .m-ready
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('m-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  section.querySelectorAll('[data-m]').forEach((el) => io.observe(el));
}
```

```css
@media (prefers-reduced-motion: no-preference) {
  .m-ready [data-m] { opacity: 0; transform: translateY(16px); transition: opacity .6s var(--ease), transform .6s var(--ease); }
  .m-ready [data-m].m-in { opacity: 1; transform: none; }
}
```

## Check it

In the critique round, take `screenshot_site` with `full_page: true` (it scrolls the page first, so reveals have run) and look for anything still invisible. Check the baseline: hover and focus on every clickable card and button, reveals below the first screen, a header that reacts to scrolling. Then ask for each extra moving thing: what does this say, and would the site be worse without it? If the answer is "no", remove it.

# Design

The site replicates the look of the original Squarespace gswam.me. Change the look only when the owner asks.

- **Every page opens with a full-bleed photo hero** (`components/Hero.tsx`): white centered serif title over the image, 32% black scrim. Home plays a muted looping drone video over its poster.
- **Header** is fixed over the hero: lowercase nav on the left, "GS" centered. It turns solid black once the page scrolls.
- **Type**: Cormorant Garamond (400/500) for headings, bio copy and buttons; Helvetica Neue stack at 15px for lists and body.
- **Color**: white page, black text, 6px black bars between sections, sage pill (`--accent`) for buttons on photos, black pill on white. Light only.
- **Images** are square-cornered with no outline. Portrait is a circle.
- **Motion**: CSS only. Hero intro once per session; reduced motion hides the video and keeps the poster.

Tokens live in `src/app/globals.css`.

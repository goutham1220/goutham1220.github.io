# Design

Personal site: quiet, editorial, photo-forward. Text and photographs are the loudest things on the page.
Tokens live in `src/app/globals.css` (`:root` + `@theme inline`). That file is the only place a color,
font, shadow, or easing is defined. Before building or changing UI, read this file.

## Color (oklch, warm neutral hue 70–85)

- **paper**: page background. **sunken**: hover fill and image placeholders.
- **ink**: headings, primary text, primary button fill. **ink-2**: running copy. **ink-3**: metadata,
  eyebrows, inactive nav. Never use ink-3 for paragraphs; it is too light for reading.
- **line**: hairline dividers (`border-(length:--hairline) border-line`).
- **accent**: selection tint only. Links are ink with an underline, not accent-colored.
- Dark mode flips the variables under `prefers-color-scheme`. Never write `dark:` overrides or raw hex in components.

## Type

- Inter for everything; Instrument Serif (`.display`, 400 only, never bold) for h1/h2 and the wordmark.
- `.eyebrow` for small uppercase labels. `.copy` for running text (65ch cap, styled links).
- Headings use sentence case and `text-wrap: balance`.

## Surfaces

- Photos get `.photo` (12px radius, 1px inset outline at 10% black/white). No drop shadows on photos.
- Depth comes from hairlines, not cards. There is no card component on purpose.

## Controls

- `.btn .btn-primary` (one per view) and `.btn .btn-secondary`. 44px min height, press = `scale(0.97)`.
- Tap targets are at least 44px (`min-h-11`).

## Motion

- The only entrance animation is the home hero intro (`.intro`, once per session, opacity-only under reduced motion).
- No scroll-triggered animation. Hover = color or brightness over 150ms. No hover scale or lift.

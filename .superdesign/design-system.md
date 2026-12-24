# Design system — Rikaz Amjad portfolio

## Product context
Single-page scroll-story portfolio for a full-stack software engineer. Sections are "acts" that hand objects to each other as you scroll (inspired by sweet-tape.com's interconnected sections): a keycap globe in the hero sheds its skill keycaps, which land in the Capabilities section; a 3D cartoon version of the developer reclines under the manifesto and should travel into the "Core Engineering Stack" cards below.

Key sections: Hero (keycap orb + "I'M RIKAZ AMJAD"), Capabilities // Technical Skill Set (flying keycap row, scroll-scrubbed manifesto, reclining character, Core Engineering Stack sticky cards), Selected Works, Timeline, Social Proof, Contact Terminal, Footer.

JTBD: a recruiter/client should understand in seconds what he builds (frontend, backend, data, devops) and feel craft and personality.

## Colour (hard constraint — no other hues)
- Deep plum `#370232` — dark chapter background, primary text on light
- Plum surfaces `#4A0E44`, `#5A1653`, amethyst `#744470`; near-black plum `#140112` for the card deck backdrop
- Cream `#F2EEE5` — light chapter background, text on dark; light elevated `#E7E2D7`
- Electric yellow `#FFD000` — the ONLY accent (focal points, highlights, active states, keycaps)
- Muted on dark `#D1B8CE`, subtle `#A3849F`; muted on light `#744470`
No gradients other than subtle plum radial glows. No blue, green, pink, neon, or purple outside these values.

## Typography
- Display: Hobeaux Bold (chunky, rounded, playful), uppercase, leading 0.9, rendered as "3D pop" type: cream or yellow fill with a stacked hard drop-shadow in deep plum.
- Body: Geist Sans 14–16px, relaxed leading.
- Labels / meta: Geist Mono, uppercase, letter-spacing 0.2em, 10–12px, e.g. `01 // FRONTEND SYSTEMS`.

## Shape, depth, texture
- Cards: radius 24px, 1px border (white/15 on dark, plum/15 on light), deep soft shadow `0 24px 60px rgba(0,0,0,.35)`.
- Keycap motif: mechanical keycaps — 10px radius, 5px darker bottom edge, mono bold legend, slight tilt; colours from the palette (plum cap + cream legend, yellow cap + plum legend). Skills are shown as keycaps, not pills.
- Dot-grid background texture (plum dots on cream, faint cream dots on plum).
- Hand-drawn touches welcome: thin scribbled arrows / short handwritten notes in cream or yellow pointing to the next thing.

## Layout
Max content width 94rem; cards max ~1020px; generous padding (24–40px). Stacking cards: each card is sticky, the previous card scales down slightly (to ~0.88–0.96) as the next slides over it.

## Motion
Ease `cubic-bezier(0.16,1,0.3,1)`. Everything is scroll-driven (Lenis smooth scroll); objects travel between sections rather than fading in place. Respect prefers-reduced-motion.

## Imagery
No stock photos. Visuals are coded, on-brand illustrations (UI mockups, flow diagrams, schemas, pipelines) built from the palette, plus the 3D character render (cap, clear glasses, black hoodie, brown wide pants, sandals, coffee cup).

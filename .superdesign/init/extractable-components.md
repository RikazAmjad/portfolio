# Extractable components

## Navbar
- Source: `src/components/navigation/Navbar.tsx`
- Category: layout
- Description: Fixed top bar with brand logo + RIKAZ AMJAD / SOFTWARE ENGINEER, round menu button opening full-screen nav
- Extractable props: activeItem (string, default "home")
- Hardcoded: logo, labels, colors

## Footer
- Source: `src/components/sections/Footer.tsx`
- Category: layout
- Description: Directory links, operations, UTC clock, back-to-top
- Extractable props: none
- Hardcoded: all content

## SkillCard (StackingCards card)
- Source: `src/components/ui/stacking-card.tsx`
- Category: basic
- Description: Sticky stacking card with number, category, badge, Hobeaux title, description, skill chips, CTA, and right-hand visual panel
- Extractable props: number, category, title, badge, color, textColor
- Hardcoded: layout, chip styles

## Keycap
- Source: `src/components/sections/PhilosophySection.tsx` (FlyingCap)
- Category: basic
- Description: Mechanical keycap chip: rounded 10px, 5px darker bottom border, mono bold legend
- Extractable props: label, cap color, legend color
- Hardcoded: shape, shadow

## Button
- Source: `src/components/ui/button.tsx`
- Category: basic
- Description: shadcn button variants
- Extractable props: variant, size
- Hardcoded: styles

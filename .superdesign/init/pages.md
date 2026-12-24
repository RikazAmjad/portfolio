# Page dependency trees

## / (Home)
Entry: src/app/page.tsx
Dependencies:
- src/components/sections/HeroSection.tsx
  - src/components/ui/keycap-orb.tsx
  - src/lib/keycap-handoff.ts
    - src/components/ui/keycap-orb.tsx
  - src/components/providers/PreloaderProvider.tsx
- src/components/sections/PhilosophySection.tsx
  - src/components/ui/stacking-card.tsx
    - src/lib/utils.ts
  - src/components/canvas/CharacterCanvas.tsx
  - src/lib/keycap-handoff.ts
- src/components/sections/SelectedWorks.tsx
  - src/components/sections/ProjectModal.tsx
- src/components/sections/TimelineSection.tsx
  - src/components/ui/timeline.tsx
- src/components/sections/SocialProof.tsx
  - src/components/ui/cobe-globe-bars.tsx
  - src/components/ui/testimonials-13.tsx
    - src/components/ui/testimonials-13-utils/logos.tsx
    - src/components/ui/avatar.tsx
      - src/lib/utils.ts
    - src/components/ui/button.tsx
      - src/lib/utils.ts
    - src/components/ui/testimonials-13-utils/marquee.tsx
      - src/lib/utils.ts
    - src/lib/utils.ts
- src/components/sections/ContactTerminal.tsx
  - src/lib/sound.ts
  - src/components/ui/liquid-mercury-canvas.tsx
- src/components/sections/Footer.tsx
  - src/components/ui/pushpin-tear-footer.tsx
- src/components/sections/LogoRevealIntro.tsx
  - src/components/ui/liquid-glass-logo-reveal.tsx
    - src/lib/utils.ts
  - src/lib/brand-logo.ts

## Target for current design work: Core Engineering Stack
src/components/sections/PhilosophySection.tsx → src/components/ui/stacking-card.tsx (+ src/components/canvas/CharacterCanvas.tsx, src/lib/keycap-handoff.ts)

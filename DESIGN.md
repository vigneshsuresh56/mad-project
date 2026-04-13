# Design Brief

## Tone
Premium, sleek, tech-forward. Modern urban parking as a frictionless, trustworthy digital experience.

## Differentiation
Vibrant accent-driven design with glassmorphic navigation, pulsing availability indicators, animated gradients on hero, and layered depth for visual interest. Map-inspired visual hierarchy for parking context.

## Palette

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| Primary | `0.52 0.18 142` (Emerald) | `0.62 0.21 142` | CTAs, active states, primary actions |
| Secondary | `0.60 0.16 174` (Cyan) | `0.70 0.19 174` | Secondary actions, navigation focus |
| Accent | `0.65 0.24 87` (Gold) | `0.75 0.28 87` | Highlights, premium features, success |
| Foreground | `0.12 0 0` (Near-black) | `0.96 0 0` (Near-white) | Text, primary content |
| Background | `0.98 0 0` (Off-white) | `0.10 0 0` (Deep charcoal) | Page background |
| Card | `0.96 0 0` | `0.14 0 0` | Elevated cards, modals |
| Border | `0.88 0 0` | `0.25 0 0` | Subtle dividers, input borders |

## Typography
- **Display:** Bricolage Grotesque (bold, geometric, tech-forward headlines)
- **Body:** General Sans (clean, readable, professional copy)
- **Mono:** Geist Mono (data displays, code snippets)

## Elevation & Depth
- **L0 (flat):** Page background, content zones
- **L1 (subtle):** Borders, dividers, shadow-xs
- **L2 (card):** Cards, elevated containers, shadow-md
- **L3 (modal/popover):** Modals, popovers, dropdowns, shadow-lg + backdrop blur

## Structural Zones

| Zone | Treatment | Details |
|------|-----------|---------|
| Header/Nav | Glass effect | Semi-transparent backdrop blur, border-white/10, elevated |
| Hero | Gradient + animation | Primary → Secondary → Accent gradient, animated elements |
| Content sections | Alternating | bg-card with border on even, bg-muted/10 on odd |
| Data/Charts | Primary accent | Chart tokens match palette, emerald dominant |
| CTA zones | Accent highlight | Gold accent color for premium actions |
| Footer | Dark with accent | bg-card with accent-colored accent blocks |

## Component Patterns
- **Buttons:** Primary (emerald fill), Secondary (cyan outline), Accent (gold), Destructive (red)
- **Cards:** Border + shadow, hover scale-up + glow effect
- **Inputs:** Border-focus on primary color, clear visual feedback
- **Navigation:** Glassmorphic active state underline in accent

## Motion
- **Entrance:** fade-in 0.5s, float-gentle 3s for floating elements
- **Interaction:** transition-smooth on all interactive elements (0.3s cubic-bezier)
- **Availability:** pulse-subtle 2s opacity loop on parking spot indicators
- **Choreography:** Stagger entrance animations for feature cards (50ms between each)

## Constraints
- No neon glows or excessive saturation
- Dark mode: high contrast text (0.96), muted accents on L2 elements
- Radius: 12px (0.75rem) for modern tech feel, consistent across components
- Spacing: 8px grid base, maintain breathing room

## Signature Detail
Pulsing green dot indicator on available parking spots with subtle glow. Represents real-time availability and acts as the app's visual anchor. Combined with glassmorphic header and animated gradient hero, creates distinctive premium parking tech aesthetic.

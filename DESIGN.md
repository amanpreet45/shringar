# Design Brief

## Direction

Warm Editorial Luxury — Premium Indian ethnic wear e-commerce inspired by Tata CLiQ, celebrating cultural textiles through refined product-centric design.

## Tone

Sophisticated, warm, and celebratory — deep burgundy and gold accents on cream, evoking the richness of traditional Indian fabrics without coldness.

## Differentiation

Warm metallic gold accents on discount badges and wishlist interactions create a distinctive, culturally celebratory touch reflecting the heritage of ethnic wear.

## Color Palette

| Token      | OKLCH           | Role                         |
|------------|-----------------|------------------------------|
| background | 0.97 0.008 75   | Warm cream page foundation   |
| foreground | 0.18 0.015 50   | Dark brown text on light     |
| card       | 0.96 0.015 75   | Champagne product cards      |
| primary    | 0.45 0.14 320   | Deep burgundy/magenta CTAs   |
| accent     | 0.7 0.14 80     | Warm metallic gold badges    |
| muted      | 0.93 0.01 75    | Subtle section backgrounds   |

## Typography

- Display: Space Grotesk — Hero, section headings, navigation labels (modern, clean, editorial precision)
- Body: Figtree — Product descriptions, UI text, body copy (friendly, readable, refined)
- Scale: Hero text 5xl-7xl bold tight, h2 3xl-5xl bold, labels sm uppercase, body base-lg

## Elevation & Depth

Subtle card elevation with refined shadows; product cards float above cream background with border and soft shadow, creating premium visual hierarchy without clutter.

## Structural Zones

| Zone    | Background       | Border                  | Notes                                |
|---------|------------------|-------------------------|--------------------------------------|
| Header  | bg-card          | border-b border-border  | Navigation bar with logo/search/cart |
| Content | bg-background    | —                       | Alternating sections with bg-muted   |
| Footer  | bg-muted/40      | border-t border-border  | Links and info with elegant top line |

## Spacing & Rhythm

Spacious layout with 2rem gaps between sections, 1rem card padding, and consistent 0.5rem micro-spacing for badge/text grouping — premium product-focused density.

## Component Patterns

- Buttons: Deep burgundy bg, white text, hover opacity-90, 8px border-radius
- Cards: Champagne background, border 1px, soft shadow, 8px radius, hover-lifted effect
- Badges: Gold background, brown text, full border-radius (pill shape), 6px padding

## Motion

Entrance: Smooth fade-in on page load (200ms). Hover: Opacity and subtle lift on cards/buttons (300ms cubic-bezier). No bouncy or playful animations.

## Constraints

- Use OKLCH tokens only; no raw hex or arbitrary colors
- Keep border-radius consistent: 8px (lg), 6px (md), 4px (sm)
- Typography hierarchy through size/weight, not color alone
- Avoid gradients; depth through layers and shadows

## Signature Detail

Warm gold accents on discount badges and wishlist interactions — a distinctive cultural celebration of ethnic textile heritage, setting this platform apart from generic e-commerce.

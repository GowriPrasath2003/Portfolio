---
name: Electric Indigo & Charcoal
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is built for high-impact creative portfolios and technical showcases. It utilizes a **Modern Corporate** style infused with **Dark Mode Minimalism**, emphasizing clarity and technical precision. The visual narrative is driven by deep charcoal surfaces that allow vibrant indigo and electric blue accents to "pop," creating a sense of energy and digital sophistication. 

The aesthetic is professional yet forward-leaning, designed to evoke a feeling of innovation and reliability. It avoids unnecessary ornamentation, relying instead on strict grid alignment, generous whitespace, and high-contrast typography to guide the user's focus toward content and imagery.

## Colors
The palette is centered on a deep **Charcoal (#121212)** foundation to minimize eye strain and maximize the luminosity of accent colors. 

- **Primary Indigo (#6366f1):** Used for main actions, brand identifiers, and active states.
- **Electric Blue Accent (#38bdf8):** Reserved for highlights, secondary call-to-actions, and data visualization to provide a cool-toned contrast.
- **Neutral Hierarchy:** Pure white is used for primary headings to ensure maximum contrast (WCAG AAA), while muted slate-greys are used for secondary body text to maintain visual hierarchy without clutter.
- **Surfaces:** Use subtle increments of grey for elevated surfaces (cards, modals) to create depth against the pure charcoal background.

## Typography
This design system exclusively employs **Montserrat** to achieve a clean, geometric, and modern feel. 

- **Weight Strategy:** Use Bold (700) for large displays and Semi-Bold (600) for headlines to establish a strong structural anchor. Regular (400) is used for all body copy to ensure legibility.
- **Scaling:** For mobile devices, display sizes are reduced significantly to prevent horizontal overflow and maintain a comfortable reading rhythm.
- **Captions & Labels:** Small labels should use uppercase with increased letter spacing (0.05em) to provide a "technical" or "architectural" aesthetic.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a maximum container width of 1280px. 

- **The 8px Square:** All spacing, padding, and margins are derived from an 8px base unit (8, 16, 24, 32, 48, 64, 80).
- **Desktop:** Utilize a 12-column grid with 24px gutters. Content should be centered with 40px outer margins.
- **Mobile:** Reflow to a single-column layout with 16px side margins. 
- **Vertical Rhythm:** Use generous vertical padding (minimum 80px) between major sections to emphasize the "Lumina" focus on individual portfolio pieces.

## Elevation & Depth
Depth is conveyed through **Tonal Layering** and **Low-Contrast Outlines** rather than heavy shadows, maintaining a sleek, flat appearance.

- **Stacking:** The base background is the darkest (#121212). Elements placed "above" it (cards, menus) should use a slightly lighter grey (#1e1e1e).
- **Borders:** Define boundaries using 1px solid borders in a low-opacity white (e.g., `rgba(255, 255, 255, 0.1)`) or the secondary electric blue for focused states.
- **Accents:** Use a subtle glow effect (outer glow) on primary buttons using the Indigo color at 20% opacity to simulate an "electric" luminescence.

## Shapes
The design system adopts a **Rounded** shape language to soften the high-contrast "technological" colors.

- **Base Radius:** Standard UI elements like buttons and input fields use a 0.5rem (8px) corner radius.
- **Large Elements:** Cards and containers use `rounded-lg` (16px) or `rounded-xl` (24px) to create a clear container-child relationship.
- **Icons:** Icons should feature rounded caps and joins to match the typography and container curves.

## Components
- **Buttons:** Primary buttons use a solid Indigo (#6366f1) fill with white text. Secondary buttons use an Electric Blue (#38bdf8) outline with a transparent background. Both feature an 8px corner radius.
- **Cards:** Cards use the elevated surface color (#1e1e1e) with a subtle 1px border. On hover, the border color should transition to Indigo.
- **Input Fields:** Dark grey backgrounds with a 1px border. Upon focus, the border turns Electric Blue with a subtle 4px blur glow.
- **Chips/Tags:** Small, pill-shaped tags with a low-opacity Indigo background and solid Indigo text for categorization.
- **Lists:** Horizontal dividers should be thin (1px) and use a subtle dark grey (`#2d2d2d`) to separate items without breaking visual flow.
- **Interactive States:** All hoverable elements should exhibit a 200ms ease-in-out transition, typically brightening the color or increasing the border luminosity.
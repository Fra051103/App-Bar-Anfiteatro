---
name: Notturno Indaco
colors:
  surface: '#111221'
  surface-dim: '#111221'
  surface-bright: '#373849'
  surface-container-lowest: '#0c0d1c'
  surface-container-low: '#191a2a'
  surface-container: '#1d1e2e'
  surface-container-high: '#282939'
  surface-container-highest: '#333344'
  on-surface: '#e2e0f7'
  on-surface-variant: '#bfc9bb'
  inverse-surface: '#e2e0f7'
  inverse-on-surface: '#2e2f40'
  outline: '#8a9386'
  outline-variant: '#40493e'
  surface-tint: '#8ad88d'
  primary: '#8ad88d'
  on-primary: '#003910'
  primary-container: '#2e7a3a'
  on-primary-container: '#b7ffb7'
  inverse-primary: '#1e6c2e'
  secondary: '#c3c3ea'
  on-secondary: '#2c2e4c'
  secondary-container: '#424464'
  on-secondary-container: '#b1b2d7'
  tertiary: '#ffb1c3'
  on-tertiary: '#5f102e'
  tertiary-container: '#aa4c68'
  on-tertiary-container: '#ffe7eb'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#a5f5a7'
  primary-fixed-dim: '#8ad88d'
  on-primary-fixed: '#002106'
  on-primary-fixed-variant: '#00531b'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#c3c3ea'
  on-secondary-fixed: '#171936'
  on-secondary-fixed-variant: '#424464'
  tertiary-fixed: '#ffd9e0'
  tertiary-fixed-dim: '#ffb1c3'
  on-tertiary-fixed: '#3f0019'
  on-tertiary-fixed-variant: '#7c2844'
  background: '#111221'
  on-background: '#e2e0f7'
  surface-variant: '#333344'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  margin: 1.5rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 2rem
  space-xl: 3rem
---

## Brand & Style

This design system embodies the atmosphere of a refined, modern evening lounge and café. It is tailored for guests and patrons seeking an intimate, unhurried digital experience—whether browsing an evening menu, reserving a table, or managing orders. The interface evokes calm sophistication through generous whitespace, soft contrasts, and quiet confidence, avoiding flashy effects, heavy gradients, or visual noise.

The aesthetic blends **Minimalism** with **Tonal Dark UI**:
- **Minimalism:** Clean layouts with ample breathing room, restrained typography, and a strictly controlled color palette.
- **Tonal Depth:** Subtle separation between the deep indigo canvas and elevated surfaces, reinforced by hairline borders rather than dramatic shadows.

## Colors

The palette is strictly derived from the Anfiteatro Caffè identity and optimized for low-light evening legibility. No additional colors outside this set should be introduced.

- **Canvas Background (`#0A0B1A`):** Near-black indigo used for the primary application background, creating a deep, restful backdrop.
- **Surface & Cards (`#141633`):** Dark indigo used for elevated containers, cards, modals, and bottom sheets.
- **Subtle Borders (`#24274A`):** Muted indigo-slate reserved for 1px hairline dividers, card outlines, and input borders.
- **Primary Accent (`#2E7A3A`):** Deep botanical green used exclusively for primary action buttons, active/selected category states, and price indicators.
- **Primary Text (`#ECEAE3`):** Warm cream-white for headings, body copy, and primary labels, ensuring soft, glare-free contrast against dark indigo.
- **Secondary Text (`#9A9CB5`):** Lavender-grey for supporting descriptions, metadata, timestamps, and inactive icons.
- **Error & Destructive (`#D9706F`):** Soft, muted red for validation errors, destructive actions (e.g., delete), and alert states.

## Typography

Typography pairs the editorial elegance of **Playfair Display** for titles with the clean, functional clarity of **Inter** for body text, prices, and interactive controls.

- **Headlines (`Playfair Display`):** Used for page titles, section headers, and featured menu categories. Generous line heights preserve an airy, refined rhythm. On mobile viewports, display and large headline sizes scale down (`display-lg-mobile`, `headline-lg-mobile`) to maintain balance without crowding.
- **Body & UI (`Inter`):** Used for all descriptions, ingredient lists, buttons, chips, and form inputs. Medium and semibold weights provide clear hierarchy without harsh contrast.

## Layout & Spacing

This design system uses a **12-column fluid grid** with generous outer margins and breathing room between elements to reinforce a calm, uncluttered evening experience.

- **Mobile (< 640px):** 4-column fluid grid with `1.5rem` (24px) outer margins and `1rem` (16px) gutters. Cards stack vertically with `1.25rem` (`space-md`) gaps.
- **Tablet (640px – 1024px):** 8-column fluid grid with `2rem` outer margins and `1.25rem` gutters. Menu items and cards arrange in 2-column grids.
- **Desktop (> 1024px):** 12-column fluid grid centered within a maximum container width of `1200px`, using `1.25rem` gutters and `2rem`–`3rem` section spacing (`space-lg` to `space-xl`).

## Elevation & Depth

Visual hierarchy is achieved through **tonal layering** and **low-contrast outlines** rather than drop shadows or glassmorphism, keeping the interface quiet and free of distracting effects.

- **Base Layer:** The `#0A0B1A` canvas sits at the lowest level.
- **Elevated Surfaces:** Cards, dialogs, and navigation bars use `#141633` paired with a crisp `1px solid #24274A` border.
- **No Heavy Shadows:** Avoid ambient or colored glow shadows. Separation is communicated strictly through the subtle tonal step between `#0A0B1A` and `#141633` and the `#24274A` hairline border.

## Shapes

The shape language features **soft, approachable rounded corners** (`12px` to `16px`) that echo the organic curves of the Anfiteatro Caffè logo.

- **Standard Controls (Buttons, Inputs, Chips):** `12px` (`0.75rem`) border radius.
- **Containers (Cards, Modals, Bottom Sheets):** `16px` (`1rem`) border radius.
- **Circular Elements:** Avatars and icon-only badges use full circular rounding (`9999px`).

## Components

All interactive components use **thin, 1.5px stroke line icons** in `#ECEAE3` (active) or `#9A9CB5` (inactive) to maintain visual lightness.

- **Buttons:** Primary buttons are **solid and wide** (full-width on mobile, generous horizontal padding on desktop), filled with `#2E7A3A`, `#ECEAE3` text in `label-lg`, and `12px` rounded corners. Secondary buttons use a transparent background with a `1px solid #24274A` border and `#ECEAE3` text. Destructive actions use `#D9706F` text or outline.
- **Cards:** Dark indigo (`#141633`) surfaces with `1px solid #24274A` borders, `16px` (`1rem`) corner radius, and `space-md` (`1.25rem`) internal padding.
- **Menu & Product Items:** Display the item title in `title-md` (`#ECEAE3`), description in `body-md` (`#9A9CB5`), and price prominently in `#2E7A3A` (`title-md`).
- **Category Chips:** Pill-like or `12px`-rounded tags. Unselected chips use `#141633` with a `#24274A` border and `#9A9CB5` text. The selected category chip is filled with `#2E7A3A` and `#ECEAE3` text.
- **Input Fields:** `#141633` background, `1px solid #24274A` border, `12px` radius, `#ECEAE3` input text, and `#9A9CB5` placeholder text. Error states switch the border and helper text to `#D9706F`.
- **Lists:** Clean vertical lists separated by `1px solid #24274A` hairline dividers with `space-sm` to `space-md` vertical padding.
- **Checkboxes & Radio Buttons:** `1.5px` stroke borders in `#24274A` (unchecked) transitioning to solid `#2E7A3A` fill with `#ECEAE3` check/dot when selected.
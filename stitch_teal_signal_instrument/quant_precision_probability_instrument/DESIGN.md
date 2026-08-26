---
name: Quant-Precision Probability Instrument
colors:
  surface: '#0e1513'
  surface-dim: '#0e1513'
  surface-bright: '#343b39'
  surface-container-lowest: '#090f0e'
  surface-container-low: '#161d1b'
  surface-container: '#1a211f'
  surface-container-high: '#252b2a'
  surface-container-highest: '#2f3634'
  on-surface: '#dde4e1'
  on-surface-variant: '#bbcac5'
  inverse-surface: '#dde4e1'
  inverse-on-surface: '#2b3230'
  outline: '#859490'
  outline-variant: '#3c4946'
  surface-tint: '#4ddcc6'
  primary: '#b5fff0'
  on-primary: '#003730'
  primary-container: '#5eead4'
  on-primary-container: '#00675b'
  inverse-primary: '#006b5e'
  secondary: '#ffb95f'
  on-secondary: '#472a00'
  secondary-container: '#ee9800'
  on-secondary-container: '#5b3800'
  tertiary: '#ffefd7'
  on-tertiary: '#412d00'
  tertiary-container: '#ffcd6c'
  on-tertiary-container: '#775600'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ef9e2'
  primary-fixed-dim: '#4ddcc6'
  on-primary-fixed: '#00201b'
  on-primary-fixed-variant: '#005047'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#ffdea5'
  tertiary-fixed-dim: '#f0bf60'
  on-tertiary-fixed: '#261900'
  on-tertiary-fixed-variant: '#5d4200'
  background: '#0e1513'
  on-background: '#dde4e1'
  surface-variant: '#2f3634'
typography:
  hero-num:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Newsreader
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: IBM Plex Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.08em
  data-mono:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
spacing:
  unit: 4px
  container-padding: 24px
  gutter: 1px
  element-gap: 12px
  module-margin: 20px
---

## Brand & Style

The design system is centered on the concept of a "Precision Instrument"—a high-density, technical interface designed for professional risk assessment and probabilistic modeling. It rejects the "friendly" trends of modern SaaS in favor of a focused, clinical aesthetic that prioritizes information density over white space.

The style is a hybrid of **Minimalism** and **Technical Brutalism**. It utilizes high-contrast typography and razor-sharp structural elements to evoke the feeling of a hardware terminal or a scientific readout. There are no decorative flourishes, gradients, or shadows; every visual element serves a functional purpose in the hierarchy of data.

**Target Audience:** Quantitative analysts, risk managers, and professional traders who require high-density data visualization and instant cognitive processing of complex signals.

## Colors

The palette is strictly functional and optimized for long-duration focus in dark environments. 

- **The Void (#0B0E11):** Used for the primary canvas and base background.
- **The Surface (#141920):** Used for compartmentalizing data modules and cards.
- **Signal Teal (#5EEAD4):** Reserved for median values, active signals, and positive delta indicators.
- **Warning Amber (#F59E0B):** Reserved for downside risk, volatility warnings, and negative probability thresholds.
- **Structured Grey:** Text and borders follow a strict hierarchy to ensure the UI recedes while data pops.

Avoid any use of blues, purples, or decorative gradients. Use the border color for all structural separation.

## Typography

This design system uses a high-contrast typographic pairing to distinguish between "The Narrative" (Newsreader) and "The Data" (IBM Plex Sans).

- **Newsreader (Serif):** Used for hero numbers, critical probability outcomes, and section headers. It provides an authoritative, "journal of record" feel to the calculations.
- **IBM Plex Sans:** Used for all UI controls, labels, and secondary data. 
- **Tabular Figures:** For all numerical data, `font-variant-numeric: tabular-nums` or `font-feature-settings: 'tnum'` is mandatory. This ensures that columns of numbers align vertically for rapid visual scanning and comparison.

Hierarchy is driven by size and color (Primary vs. Muted) rather than excessive weight.

## Layout & Spacing

The layout philosophy is a **Structured Modular Grid**. The interface should feel like a single cohesive sheet divided by hairline borders rather than floating cards.

- **Grid:** Use a 12-column grid for desktop.
- **Separation:** Instead of standard margins, use 1px hairline borders (`#2A2F38`) to divide modules. This maximizes screen real estate and reinforces the "instrument" aesthetic.
- **Density:** Use tight vertical spacing. The base unit is 4px, but most internal module padding should be 12px or 16px.
- **Mobile:** On small screens, modules stack vertically. Maintain the 1px border separation between stacked items to preserve the technical feel.

## Elevation & Depth

This system avoids all shadows and traditional Z-axis elevation. Depth is conveyed exclusively through **Tonal Layering** and **Borders**.

1. **Level 0 (Base):** Background `#0B0E11` for the global canvas.
2. **Level 1 (Module):** Surface `#141920` for individual tool windows or data blocks.
3. **Hierarchy:** Active states or hovered items are indicated by a 1px border highlight using the Primary or Muted text color, never a shadow.
4. **Dividers:** All dividers are 1px solid `#2A2F38`. No "soft" transitions or blurs.

## Shapes

The shape language is uncompromisingly linear. 

- **Primary Corners:** 0px (Sharp) for all major containers and modules.
- **UI Elements:** A maximum of 4px radius may be applied to interactive inputs or small buttons to provide a subtle hint of affordance, but 0px is preferred wherever possible.
- **No Pill Shapes:** All buttons, tags, and chips must be rectangular.

## Components

### Buttons & Controls
- **Style:** Rectangular, 1px solid border. 
- **Primary:** Background `#5EEAD4`, text `#0B0E11`, no border.
- **Secondary:** Transparent background, 1px border `#2A2F38`, text `#E8EAED`.
- **States:** Hover should invert the colors or brighten the border.

### Data Inputs
- **Style:** Underlined or fully boxed with a 1px hairline.
- **Focus:** Border changes to `#5EEAD4`.
- **Typography:** Always use tabular-mono for numeric inputs.

### Chips / Tags
- **Style:** Small, sharp-cornered rectangles.
- **Text:** Uppercase, 11px label font.
- **Colors:** Use Muted Text color for the border and text.

### Cards & Modules
- **Style:** No shadows. Surface `#141920` with a 1px border.
- **Header:** Often separated by a horizontal 1px line from the content.

### Data Visualizations
- **Charts:** Use thin 1px lines. 
- **Fills:** Use low-opacity (10-15%) versions of Teal or Amber for probability cones or area charts. 
- **Ticks:** All axis ticks and labels should use the 11px label font.
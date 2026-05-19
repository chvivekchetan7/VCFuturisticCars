---
name: Zenith Automotive Experience
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#afc6ff'
  on-secondary: '#002d6d'
  secondary-container: '#548dff'
  on-secondary-container: '#002760'
  tertiary: '#f6f5f5'
  on-tertiary: '#2f3131'
  tertiary-container: '#d9d9d9'
  on-tertiary-container: '#5e5f5f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#d9e2ff'
  secondary-fixed-dim: '#afc6ff'
  on-secondary-fixed: '#001944'
  on-secondary-fixed-variant: '#00429a'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
  data-point:
    fontFamily: JetBrains Mono
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 24px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max-width: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

This design system embodies the "Futuristic Luxury" of a 2035 automotive showroom. The brand personality is elite, visionary, and technologically superior, targeting high-net-worth individuals and tech enthusiasts. The UI should evoke the feeling of a high-performance vehicle dashboard—precise, immersive, and sleek.

The design style is a hybrid of **Glassmorphism** and **Corporate Modernism**, infused with **Cyberpunk** lighting. It utilizes deep matte surfaces contrasted with glowing interactive elements and metallic accents. Key aesthetic principles include:
- **Optical Depth:** Layers of frosted glass over high-fidelity vehicle renders.
- **Precision:** Fine hairline borders and hyper-legible data visualizations.
- **Luminescence:** Interactive states are defined by soft glows (Neon Cyan) rather than traditional fills.
- **Materiality:** Use of textures suggesting carbon fiber and brushed aluminum in background treatments.

## Colors

The palette is strictly dark-mode, designed to make the vehicle photography and UI glows pop with maximum contrast.

- **Primary (Neon Cyan):** Used for critical data, active states, and focus indicators. It represents the "electric" soul of the product.
- **Secondary (Electric Blue):** Used for subtle gradients and secondary interactions.
- **Neutral (Matte Black / Carbon Gray):** The foundation of the interface. Surfaces should use a gradient from `#1A1A1C` to `#050505` to simulate carbon fiber depth.
- **Silver Chrome:** Reserved for iconography and hairline borders to provide a metallic, premium finish.

## Typography

The typography system balances futuristic aggression with technical precision.

- **Display & Headlines:** **Sora** provides a wide, geometric stance that feels modern and architectural. Use heavy weights for vehicle specs and model names.
- **Body:** **Hanken Grotesk** offers a sharp, contemporary feel for long-form descriptions and specifications.
- **Technical Labels:** **JetBrains Mono** is used for all "dashboard" data, such as torque, range, and battery percentages, to evoke a developer/engineering aesthetic.

Always use tighter letter spacing for large headlines to maintain a "locked-in" automotive look.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to maintain a cinematic, widescreen presentation, transitioning to a fluid model for mobile.

- **Desktop (1440px):** 12-column grid. Use wide margins (64px) to allow the vehicle visuals to breathe.
- **Tablet (768px - 1024px):** 8-column grid. Margins reduce to 32px.
- **Mobile (Under 768px):** 4-column grid. Margins at 16px. Content stacks vertically with a focus on immersive full-bleed imagery.

Spacing follows an 8px base unit. Use generous vertical padding between sections (120px+) to create a high-end gallery feel.

## Elevation & Depth

Depth is created through **Glassmorphism** and light-source simulation rather than traditional shadows.

- **Surface Tiers:**
    - **Base:** `#050505` (Matte Black).
    - **Mid:** Glass panels with 10% opacity white fill and 40px Backdrop Blur.
    - **Top:** Glass panels with 20% opacity white fill and 60px Backdrop Blur.
- **Glows:** Instead of drop shadows, use `box-shadow: 0 0 15px rgba(0, 240, 255, 0.3)` for active elements.
- **Hairlines:** Use 0.5px or 1px borders with a linear gradient (Chrome to Transparent) to define edges of glass panels.

## Shapes

The shape language is "Technical Soft-Edge." Elements use a **0.25rem (4px)** base radius to maintain a precise, machined appearance without being sharp or aggressive.

- **Buttons & Inputs:** Use the standard 4px radius.
- **Featured Cards:** Use `rounded-lg` (8px) for large glass sections.
- **Interactive Gauges:** Circular or semi-circular arcs for battery and speed indicators.
- **Decorative Elements:** 45-degree chamfered corners are encouraged for a "stealth-fighter" aesthetic in small UI details like tags or pagination.

## Components

- **Primary Button:** Ghost style with a 1px Chrome border. On hover, the border glows Neon Cyan and the text gains a slight outer glow.
- **Glass Cards:** Background-blur (40px) with a subtle diagonal gradient overlay to simulate carbon fiber weave.
- **Data Chips:** Small, monospaced text blocks with a Neon Cyan leading edge (2px left border).
- **Interactive Sliders:** Thin Silver Chrome tracks with a glowing Neon Cyan thumb. The thumb should emit a soft glow onto the track.
- **Input Fields:** Underlined style with the label in JetBrains Mono. The line turns into a Neon Cyan glow upon focus.
- **Navigation:** Top-fixed, ultra-thin (48px) glass bar with blurred background. Links are in Label Caps.
- **Vehicle HUD Gauges:** Circular progress indicators using "Electric Blue" to "Neon Cyan" conic gradients for battery and performance metrics.
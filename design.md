# Design Style Guide

## Design Philosophy
**Modern Industrial Aesthetic**: Clean, professional design that reflects the industrial equipment sector while maintaining contemporary sophistication. The design should convey trust, reliability, and technological advancement.

**International Appeal**: Neutral color palette with universal design principles that work across different cultures and markets. Professional typography and clear information hierarchy.

## Color Palette
**Primary Colors**:
- Deep Charcoal: #2C3E50 (main text, headers)
- Steel Blue: #34495E (secondary elements, borders)
- Industrial Orange: #E67E22 (CTA buttons, bid indicators)
- Clean White: #FFFFFF (backgrounds, cards)

**Accent Colors**:
- Success Green: #27AE60 (winning bids, positive status)
- Warning Amber: #F39C12 (pending bids, alerts)
- Error Red: #E74C3C (outbid notifications, errors)
- Light Gray: #ECF0F1 (subtle backgrounds, dividers)

## Typography
**Display Font**: "Inter" - Modern, clean sans-serif for headings and navigation
**Body Font**: "Source Sans Pro" - Highly readable for body text and descriptions
**Monospace Font**: "JetBrains Mono" - For bid prices and technical specifications

**Hierarchy**:
- H1: 48px, Bold, Deep Charcoal
- H2: 36px, Semibold, Steel Blue  
- H3: 24px, Medium, Deep Charcoal
- Body: 16px, Regular, Steel Blue
- Small: 14px, Regular, Light Gray

## Visual Language
**Geometric Precision**: Clean lines, consistent spacing, grid-based layouts that reflect industrial precision and reliability.

**Subtle Depth**: Minimal shadows and elevation to create hierarchy without overwhelming the content.

**Professional Imagery**: High-quality industrial equipment photography with consistent lighting and composition.

**Icon System**: Simple, geometric icons that complement the industrial theme.

## Visual Effects & Animations
**Libraries Used**:
- Anime.js: Smooth micro-interactions and state transitions
- ECharts.js: Bid activity charts and analytics
- Splide.js: Product carousels and image galleries
- p5.js: Subtle background particle effects
- Pixi.js: Interactive bid visualization

**Effect Implementations**:
- **Text Effects**: Color cycling emphasis on bid prices, gradient text animations for CTAs
- **Image Effects**: Ken Burns pan/zoom on hero images, displacement hover reveals
- **Background**: Subtle liquid-metal displacement effect using Pixi.js
- **Scroll Motion**: 16px vertical translation with 200ms timing, opacity transitions
- **Hover Effects**: 3D tilt on product cards, shadow expansion, color morphing on buttons

## Layout Principles
**Grid System**: 12-column responsive grid with consistent gutters
**Spacing**: 8px base unit system for consistent rhythm
**Containers**: Max-width 1200px with responsive padding
**Cards**: Subtle borders, minimal shadows, clean typography

## Interactive Elements
**Buttons**: Rounded corners (8px), solid fills with hover states, clear hierarchy
**Forms**: Clean inputs with focus states, inline validation, consistent spacing
**Modals**: Centered overlays with backdrop blur, smooth entry/exit animations
**Navigation**: Sticky header with transparent background, smooth scroll behavior

## Responsive Design
**Breakpoints**:
- Mobile: 320px - 768px
- Tablet: 768px - 1024px  
- Desktop: 1024px+

**Mobile Adaptations**: Simplified navigation, touch-friendly buttons, optimized image sizes

## Accessibility
**Color Contrast**: Minimum 4.5:1 ratio for all text
**Focus States**: Clear visual indicators for keyboard navigation
**Alt Text**: Descriptive text for all images and icons
**Semantic HTML**: Proper heading hierarchy and landmark elements
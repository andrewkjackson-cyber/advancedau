# Advanced Peptides Australia - Storefront Redesign

## Design System
- **Fonts**: Space Grotesk (display), Inter (body)
- **Primary**: Green-teal (160 84% 39%) — shifted from blue-teal to differentiate from competitor
- **Accent**: Electric purple (280 70% 55%) — secondary pop color
- **Palette**: White/charcoal + green-teal + electric purple, gold for stars
- **Tokens**: charcoal, teal, teal-light, teal-muted, electric, electric-muted, surface-elevated, surface-sunken
- **Effects**: Glassmorphism (.glass, .glass-dark), gradient text (.gradient-text), glow shadows (.glow-primary, .glow-accent)
- **Style**: Bold & energetic, premium scientific, high-trust

## Visual Features
- Scrolling marquee announcement bar
- Hero particles/molecular animation (CSS-based)
- Glassmorphism cards throughout
- Scroll-triggered reveal animations (useScrollReveal hook)
- Gradient decorative blobs

## Architecture
- Layout: AnnouncementBar + Header + Main + Footer + CartDrawer
- Pages: Home, Shop, ProductDetail, Cart, COA, Contact, Privacy, Terms, Search, 404
- State: Zustand cartStore
- Components: home/HeroParticles.tsx for hero effects

## Compliance
- "Research Use Only" on announcement bar, product pages, cart, footer
- No therapeutic/medical claims

## Shopify Integration
- Using Storefront API via hooks/useShopifyProducts
- Cart synced with Shopify checkout

## Competitor Differentiation
- Competitor (elitepeptidesaustralia.com) uses light blue teal, static layout
- We use green-teal + purple accent, glassmorphism, particles, marquee, scroll animations

# Portfolio Redesign — Immersive 3D Experience

## What This Is

A complete frontend redesign of Andrew Zhang's personal portfolio, transforming it from a standard section-based website into an immersive 3D experience. Visitors navigate a spatial world with camera movement between zones, interact with floating project cards, and explore skills/experience through interactive data visualizations. Built on the existing Next.js 15 foundation with Three.js/React Three Fiber for WebGL.

## Core Value

The portfolio must feel like an experience, not a webpage — spatial navigation, 3D depth, and motion at every touchpoint, while clearly communicating Andrew's skills, projects, and contact info.

## Requirements

### Validated

- ✓ Home page with hero section and personal introduction — existing
- ✓ About section with skills, experience, and education — existing
- ✓ Portfolio section showcasing projects with descriptions and links — existing
- ✓ Contact section with form and social/contact links — existing
- ✓ Resume download available — existing
- ✓ Responsive header with navigation — existing
- ✓ Animated section transitions — existing
- ✓ Next.js App Router with TypeScript — existing

### Active

- [ ] Dramatic intro/loader animation that reveals the site on landing
- [ ] 3D spatial world with camera-based zone navigation (replaces traditional page routing)
- [ ] Floating interactive project cards in 3D space
- [ ] Interactive data visualization for skills (3D node graphs or similar)
- [ ] Spatial timeline for experience/education
- [ ] Contact zone with both links and a minimal stylized form
- [ ] Light, clean color palette with 3D WebGL scenes (not the typical dark-techy look)
- [ ] Custom typography pairing that feels premium/unique
- [ ] Smooth camera transitions between zones with easing
- [ ] Desktop-first full 3D experience
- [ ] Mobile fallback — simplified but functional, still impressive
- [ ] Preserve all existing content (bio, skills, projects, experience, education, contact info, resume)
- [ ] Performance optimization — loading states, asset preloading, acceptable frame rates

### Out of Scope

- Backend/API integration — static portfolio, no server-side data
- CMS or dynamic content management — content stays in code
- Dark theme — user explicitly chose light and clean
- VR/AR experiences — standard screen-based 3D only
- Blog or writing section — not in current site, not requested

## Context

- **Existing codebase:** Next.js 15.4.5, React 19, Tailwind CSS 4, Framer Motion. Currently a standard section-based portfolio with scroll-triggered animations.
- **Design inspiration:** unseen.co — spatial 3D layouts, WebGL effects, unconventional navigation, dramatic motion. User wants the spatial/motion aspects but with a light clean aesthetic instead of dark.
- **Content to preserve:** Personal bio, 3 featured projects (ContactOrganizer, B-Link, third project), skills (React, Next.js, Python, etc.), work experience, education, contact info (email, phone, socials), resume PDF.
- **Codebase map available:** `.planning/codebase/` has full architecture, stack, structure, conventions, and concerns analysis.

## Constraints

- **Tech stack**: Must stay on Next.js + React (existing foundation). Add Three.js/React Three Fiber for 3D.
- **Performance**: WebGL scenes must maintain 30+ FPS on mid-range hardware. Intro animation should complete in under 3 seconds.
- **Accessibility**: Core content must be accessible even if 3D fails to load. Text remains readable.
- **Mobile**: Desktop-first but mobile must be functional — graceful degradation, not broken.
- **Content parity**: All information currently on the site must be preserved in the redesign.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Three.js/R3F for 3D | Full WebGL scenes needed, R3F integrates well with React/Next.js ecosystem | — Pending |
| Light color palette | Differentiate from typical dark 3D portfolios, user preference | — Pending |
| Spatial camera navigation | Core UX concept — zones instead of pages, inspired by unseen.co | — Pending |
| Desktop-first approach | 3D experience is the differentiator; mobile gets simplified version | — Pending |
| Keep Framer Motion | Use alongside R3F for 2D UI animations and transitions | — Pending |

---
*Last updated: 2026-02-13 after initialization*

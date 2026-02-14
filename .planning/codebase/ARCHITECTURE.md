# Architecture

**Analysis Date:** 2026-02-13

## Pattern Overview

**Overall:** Next.js 15 Server/Client Hybrid with Static Marketing Pages

**Key Characteristics:**
- Next.js App Router with server components as default, client components where needed (animations, interactivity)
- Static-generated portfolio site with client-side enhancements (no backend services)
- Section-based layout pattern with consistent spacing and animation strategies
- Tailwind CSS v4 with custom theme variables for consistent styling
- Framer Motion for scroll-triggered and interactive animations throughout

## Layers

**Presentation Layer (Next.js Pages):**
- Purpose: Route handlers for user-facing pages, rendering content sections
- Location: `src/app/`
- Contains: Page components (`page.tsx`), root layout, global styles
- Depends on: Components, animations, styling
- Used by: Browser clients directly

**Component Layer:**
- Purpose: Reusable UI components with animation and state management
- Location: `src/components/`
- Contains: Header, Footer, AnimatedSection, LoadingSpinner
- Depends on: Framer Motion, Lucide React, Next.js Image/Link
- Used by: Pages and other components

**Styling Layer:**
- Purpose: Global CSS, design tokens, utility classes
- Location: `src/app/globals.css`, Tailwind v4 configuration
- Contains: Custom CSS variables for theme, animation keyframes, component classes (.card, .btn-primary), responsive breakpoints
- Depends on: CSS Custom Properties, Tailwind directives
- Used by: All components and pages

**Static Assets Layer:**
- Purpose: Images, PDFs, SVG icons
- Location: `public/`
- Contains: Hero images (user.png, background.png), project thumbnails (work-1.png, work-2.png, work-3.png), resume PDF
- Used by: Pages via Next.js Image component with optimization

## Data Flow

**Page Load → Component Render → Animation Trigger:**

1. User navigates to page (e.g., `/portfolio`)
2. Next.js renders RootLayout + Page component (server-side initially)
3. "use client" directive enables client-side hydration for interactive features
4. Header mounts with scroll listener to detect scroll position
5. Sections with AnimatedSection trigger entrance animations via whileInView
6. User interactions (hover, click, tab selection) trigger local state updates via Framer Motion

**Form Submission Flow (Contact Page):**

1. User fills contact form fields
2. Form state tracked in React useState hook
3. On submit: Loading state triggered, 1s delay simulates processing
4. Success/error message displays with motion animation
5. Form clears on success, messages auto-dismiss after 5s

**State Management:**
- Component-level state only (useState hooks)
- No global state management library needed
- Local state for: Header mobile menu, About page active tab, Contact form data/status, Portfolio category filter

## Key Abstractions

**AnimatedSection Component:**
- Purpose: Provide reusable enter animation for sections visible in viewport
- Examples: `src/components/AnimatedSection.tsx`
- Pattern: Wraps children in motion.div with whileInView trigger, supports direction, delay, duration customization
- Used in: All pages (about, portfolio, contact) for consistent scroll-triggered animations

**Section Layout Pattern:**
- Purpose: Consistent spacing and container management across all pages
- Pattern: `.section-padding-xl` (120px) wraps content in `.container-custom` (max-width: 1200px, centered)
- Examples: Home hero section, About tabs section, Portfolio grid section
- Responsive: Reduces padding on tablet/mobile via media queries

**Card Component:**
- Purpose: Styled container for project cards, skill cards, stat cards
- Pattern: `.card` class with border, hover effect to highlight primary color
- Examples: Portfolio project cards, About skill category cards, home stats cards
- Interactive: Hover scale effect on images inside cards (group-hover:scale-105)

**Button Abstraction:**
- Purpose: Consistent button styles for CTAs
- Pattern: `.btn-primary` (solid blue) and `.btn-outline` (border only)
- Examples: All CTA buttons across site
- Behavior: Primary has hover color change, outline has border/text color change

## Entry Points

**Root Entry:**
- Location: `src/app/layout.tsx`
- Triggers: Next.js server startup, all page requests
- Responsibilities: Configure metadata, setup fonts (Outfit, JetBrains Mono), wrap all pages in Header/Footer, apply theme

**Page Entry Points:**
- `src/app/page.tsx`: Home page with hero, about preview, featured projects, CTA
- `src/app/about/page.tsx`: Full About page with tabbed interface (skills, experience, education)
- `src/app/portfolio/page.tsx`: Portfolio page with filtered project grid and category selector
- `src/app/contact/page.tsx`: Contact page with form, contact info, social links, FAQs

**Client Components:**
- `src/components/Header.tsx`: Navigation with scroll detection, mobile menu toggle
- `src/components/Footer.tsx`: Site footer with links and social
- `src/components/AnimatedSection.tsx`: Animation wrapper for scroll-triggered effects

## Error Handling

**Strategy:** Client-side only, no error boundaries implemented

**Patterns:**
- Contact form has try/catch with console.log on submit (no actual API call)
- Form status states: idle, loading, success, error with visual feedback (color-coded message)
- No API error handling (no backend integration)
- No 404 or 5xx error pages defined (Next.js defaults used)

## Cross-Cutting Concerns

**Logging:** Browser console.log only (form submission logs form data)

**Validation:**
- HTML form validation (required attributes on contact form inputs)
- Email type validation on email field
- No programmatic validation layer

**Authentication:** None - public portfolio site with no auth

**Responsive Design:**
- Breakpoints: Mobile (default), tablet (768px), desktop (1024px), large (1280px+)
- Tailwind responsive classes (md:, lg:) used throughout
- Custom media query breakpoints in globals.css for section padding adjustments
- clamp() typography for fluid scaling between mobile and desktop

**Accessibility:**
- Focus-visible outlines (2px blue with offset)
- Selection color matches theme (blue)
- Reduced motion media query respects prefers-reduced-motion
- Semantic HTML (header, main, footer tags)
- ARIA labels on icon buttons (aria-label)
- Heading hierarchy (h1, h2, h3) respected

---

*Architecture analysis: 2026-02-13*

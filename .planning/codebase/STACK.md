# Technology Stack

**Analysis Date:** 2026-02-13

## Languages

**Primary:**
- JavaScript/TypeScript - Web application (frontend and configuration)
- CSS3 - Styling (via Tailwind CSS)

**Version Control:**
- TypeScript 5.x - Static typing throughout the codebase

## Runtime

**Environment:**
- Node.js (version not specified in .nvmrc, inferred from package.json dependencies)

**Package Manager:**
- npm
- Lockfile: `package-lock.json` (present, version 3 format)

## Frameworks

**Core:**
- Next.js 15.4.5 - React framework with App Router, server/client components
- React 19.1.0 - UI library
- React DOM 19.1.0 - DOM rendering

**Animation & Motion:**
- framer-motion 12.23.12 - Declarative animation library for React components

**Styling:**
- Tailwind CSS 4 - Utility-first CSS framework with PostCSS plugin
- @tailwindcss/postcss 4 - Tailwind CSS PostCSS plugin

**Icons & UI:**
- lucide-react 0.536.0 - Icon library (Menu, X, Mail, Phone, MapPin, Send, Github, Linkedin, Facebook, Download, CheckCircle, AlertCircle, ArrowDown, ExternalLink)
- @heroicons/react 2.2.0 - Additional icon library (appears in package.json but not actively used in current codebase)

**Build & Dev:**
- Next.js CLI - Development server and build tooling

## Key Dependencies

**Critical:**
- framer-motion - Motion/animation library enabling IntersectionObserver-based animations throughout components (`AnimatedSection`, `Header`, page animations)
- lucide-react - Icon system used in navigation, contact, and CTA sections
- Tailwind CSS 4 - All utility classes for layout, spacing, colors, and responsive design

**Infrastructure:**
- @tailwindcss/postcss - Enables Tailwind CSS compilation
- postcss - CSS processing via `postcss.config.mjs`
- eslint - Code linting (via next/core-web-vitals config)
- typescript - Type safety

## Configuration

**Environment:**
- No `.env` file present in codebase (environment configuration not detected)
- Static configuration only - no runtime environment variables loaded

**Build:**
- `next.config.ts` - Next.js configuration with image optimization settings
  - Image formats: webp, avif
  - Device sizes: [640, 750, 828, 1080, 1200, 1920, 2048]
  - Compression enabled
  - React Strict Mode enabled
  - Security: poweredByHeader disabled

- `tsconfig.json` - TypeScript configuration
  - Target: ES2017
  - Module resolution: bundler
  - Path alias: `@/*` → `./src/*`
  - JSX: preserve (for Next.js handling)
  - Strict mode enabled

- `eslint.config.mjs` - ESLint configuration
  - Extends: next/core-web-vitals, next/typescript
  - Uses @eslint/eslintrc for compatibility

- `postcss.config.mjs` - PostCSS configuration
  - Plugin: @tailwindcss/postcss

## Platform Requirements

**Development:**
- Node.js runtime
- npm package manager
- TypeScript 5.x
- Modern browser for development testing

**Production:**
- Deployment target: Node.js runtime (Vercel recommended based on .gitignore reference)
- Static export optional (no `output: 'export'` in next.config.ts, defaults to SSR/ISR)

## Font Dependencies

**Google Fonts (imported via next/font):**
- Outfit (weights: 300, 400, 500, 600, 700, 800) - Primary sans-serif font
- JetBrains Mono (weights: 400, 500, 600) - Monospace font for code/technical text

---

*Stack analysis: 2026-02-13*

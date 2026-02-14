# Codebase Structure

**Analysis Date:** 2026-02-13

## Directory Layout

```
andrew_zhang_portfolio/
├── src/
│   ├── app/                    # Next.js App Router pages and layout
│   │   ├── layout.tsx          # Root layout with Header/Footer
│   │   ├── globals.css         # Global styles and design tokens
│   │   ├── page.tsx            # Home page
│   │   ├── about/
│   │   │   └── page.tsx        # About page with tabbed interface
│   │   ├── portfolio/
│   │   │   └── page.tsx        # Portfolio/projects page with filtering
│   │   └── contact/
│   │       └── page.tsx        # Contact page with form and FAQs
│   └── components/             # Reusable React components
│       ├── Header.tsx          # Navigation header with scroll detection
│       ├── Footer.tsx          # Site footer
│       ├── AnimatedSection.tsx # Scroll-triggered animation wrapper
│       ├── LoadingSpinner.tsx  # Loading spinner component
│       └── ui/                 # UI component subdirectory (empty)
├── public/                     # Static assets
│   ├── user.png               # Andrew's profile image
│   ├── background.png         # Hero section background
│   ├── phone-background.png   # Mobile phone mockup background
│   ├── work-1.png             # Project 1 thumbnail
│   ├── work-2.png             # Project 2 thumbnail
│   ├── work-3.png             # Project 3 thumbnail
│   ├── AndrewZhang2025Resume.pdf  # Downloadable resume
│   ├── logo.png               # Logo asset
│   ├── file.svg               # File icon
│   ├── globe.svg              # Globe icon
│   └── window.svg             # Window icon
├── .planning/                 # Planning and analysis documents
│   └── codebase/              # Codebase documentation
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── next.config.ts             # Next.js configuration
├── postcss.config.mjs         # PostCSS config for Tailwind
├── eslint.config.mjs          # ESLint configuration
├── .gitignore                 # Git ignore rules
└── .git/                      # Git repository
```

## Directory Purposes

**src/app/**
- Purpose: Next.js App Router pages and global application layout
- Contains: Page components, root layout, global styles
- Key files: `layout.tsx` (root wrapper), `globals.css` (theme and utilities), page.tsx files for each route

**src/components/**
- Purpose: Reusable React components shared across pages
- Contains: Layout components (Header, Footer), animation components (AnimatedSection), utility components (LoadingSpinner)
- Key files: `Header.tsx` (sticky navigation), `AnimatedSection.tsx` (scroll triggers), `Footer.tsx` (site-wide footer)

**public/**
- Purpose: Static assets served directly by Next.js without optimization (except images via Image component)
- Contains: Images, PDFs, SVG icons
- Key files: User profile image, project screenshots, resume PDF
- Note: Images referenced via Image component benefit from Next.js automatic optimization (WebP, AVIF, responsive sizes)

**src/components/ui/**
- Purpose: Reserved for future UI component library expansion
- Currently: Empty directory

## Key File Locations

**Entry Points:**
- `src/app/layout.tsx`: Root HTML structure, font imports, Header/Footer wrapper
- `src/app/page.tsx`: Home page with hero, about preview, featured projects, CTA sections
- `src/app/about/page.tsx`: About page with tabbed content (skills, experience, education)
- `src/app/portfolio/page.tsx`: Projects showcase with category filtering
- `src/app/contact/page.tsx`: Contact form, contact info, FAQs

**Configuration:**
- `package.json`: Dependencies (Next.js, React, Framer Motion, Tailwind, Lucide icons), build scripts
- `tsconfig.json`: TypeScript compiler options, path alias `@/*` → `src/*`
- `next.config.ts`: Image optimization settings (formats, sizes), compression, React strict mode
- `postcss.config.mjs`: Tailwind CSS processing
- `eslint.config.mjs`: Linting rules

**Core Logic & Styling:**
- `src/app/globals.css`: Custom CSS variables for theme (colors, fonts), animation keyframes, utility classes (.card, .btn-primary, .section-padding-xl)
- `src/components/AnimatedSection.tsx`: Reusable animation logic for scroll-triggered entrance effects
- `src/components/Header.tsx`: Scroll listener, mobile menu state, active link detection
- `src/components/Footer.tsx`: Consistent footer with links and social icons

**Assets:**
- `public/user.png`: Andrew's profile photo used on home, about hero, contact CTA
- `public/background.png`: Hero section gradient background
- `public/work-1.png`, `work-2.png`, `work-3.png`: Project thumbnail images
- `public/AndrewZhang2025Resume.pdf`: Resume download link used across site

## Naming Conventions

**Files:**
- Page components: `page.tsx` (Next.js convention)
- Component files: PascalCase (e.g., `Header.tsx`, `AnimatedSection.tsx`)
- Config files: lowercase with extensions (e.g., `tsconfig.json`, `next.config.ts`)
- Assets: kebab-case or descriptive names (e.g., `work-1.png`, `AndrewZhang2025Resume.pdf`)

**Directories:**
- Feature directories: lowercase (e.g., `about/`, `portfolio/`, `contact/`)
- Component directory: lowercase plural `components/`
- Asset directory: lowercase `public/`
- Utility directories: lowercase `ui/`

**CSS Classes:**
- Utility classes: lowercase with hyphens (e.g., `.section-padding-xl`, `.container-custom`)
- Component-specific classes: lowercase (e.g., `.card`, `.glass`, `.btn-primary`)
- State classes: prefix with state name (e.g., `.animate-bounce`, `.group-hover:scale-105`)
- Theme variables: double dash (e.g., `--background`, `--primary`)

**Variables/Functions:**
- React components: PascalCase (e.g., `Header`, `AnimatedSection`, `Portfolio`)
- Functions: camelCase (e.g., `scrollToNext`, `handleInputChange`, `handleSubmit`)
- Constants: UPPER_SNAKE_CASE (e.g., used in data arrays: `projects`, `navLinks`, `skills` in component code)
- Hooks: `use` prefix (e.g., `useState`, `useEffect`, `usePathname`)

## Where to Add New Code

**New Feature (Page):**
- Primary code: `src/app/[feature-name]/page.tsx`
- Layout if needed: Create layout.tsx in same directory for feature-specific layout
- Styling: Add classes to `src/app/globals.css` or component inline styles
- Assets: Place images in `public/` and reference via Image component

**New Component/Module:**
- Implementation: `src/components/ComponentName.tsx`
- Type definition: Inline interfaces at top of file (AnimatedSectionProps pattern)
- Export: Named export at bottom of file (`export default ComponentName`)
- Use in pages: Import from `@/components/ComponentName`

**Utilities/Helpers:**
- Shared helpers: Create new file in `src/components/` or new `src/lib/` directory if helpers grow large
- Animation utilities: Add new motion variants directly in component or create shared variants file
- Constants/data: Inline in components (see portfolio.tsx projects array, contact.tsx faqs array)

**Styling:**
- Global styles: Add to `src/app/globals.css`
- Component styles: Inline via `className` and `style` props (Tailwind + inline styles pattern used throughout)
- No separate CSS/SCSS modules currently in use
- Theme updates: Modify CSS custom properties in `:root` in globals.css

## Special Directories

**`.planning/codebase/`:**
- Purpose: GSD analysis and documentation (ARCHITECTURE.md, STRUCTURE.md, etc.)
- Generated: Yes (by Claude Code GSD)
- Committed: Yes (should be committed to git)

**`.next/`:**
- Purpose: Next.js build output directory
- Generated: Yes (by `npm run build`)
- Committed: No (in .gitignore)

**`node_modules/`:**
- Purpose: Installed dependencies from package.json
- Generated: Yes (by npm/yarn install)
- Committed: No (in .gitignore)

**`.git/`:**
- Purpose: Git repository metadata and history
- Generated: Yes (by git init)
- Committed: No (not a source file)

## File Size Guidelines

**Pages:** 300-500 lines (larger pages: home ~375 lines, portfolio ~385 lines, contact ~490 lines, about ~497 lines)

**Components:** 50-200 lines (Header ~123 lines, AnimatedSection ~70 lines, Footer ~126 lines)

**Styling:** Single globals.css file at 382 lines containing all global styles

## Import Path Usage

**Path alias in use:** `@/` points to `src/`

**Examples:**
- `import Header from "@/components/Header"` (from page or component)
- `import AnimatedSection from "@/components/AnimatedSection"` (used in multiple pages)
- Import structure: React/Next.js imports first, then local imports from `@/`

---

*Structure analysis: 2026-02-13*

# Coding Conventions

**Analysis Date:** 2026-02-13

## Naming Patterns

**Files:**
- Page files: `page.tsx` in directory structure (e.g., `src/app/about/page.tsx`)
- Component files: PascalCase with `.tsx` extension (e.g., `AnimatedSection.tsx`, `Header.tsx`)
- No underscores or hyphens in component names; all single-word or concatenated (e.g., `LoadingSpinner.tsx` not `loading-spinner.tsx`)

**Functions:**
- Component functions: PascalCase (e.g., `Home()`, `Contact()`, `Header()`)
- Event handlers: camelCase with `handle` prefix (e.g., `handleInputChange()`, `handleSubmit()`, `handleScroll()`)
- Utility functions: camelCase (e.g., `scrollToNext()`, `getInitialPosition()`)
- Hook initialization: lowercase with `use` prefix per React standard (e.g., `useState()`, `useEffect()`, `usePathname()`)

**Variables:**
- Component state: camelCase (e.g., `isScrolled`, `isMobileMenuOpen`, `formStatus`, `activeTab`)
- Boolean variables: prefix with `is`, `has`, or similar (e.g., `isScrolled`, `isMobileMenuOpen`)
- Data objects: camelCase (e.g., `formData`, `contactInfo`, `socialLinks`)
- CSS class names: kebab-case (e.g., `section-padding-xl`, `btn-primary`, `card`)

**Types:**
- Interfaces: PascalCase with `Props` suffix (e.g., `AnimatedSectionProps`, `LoadingSpinnerProps`)
- TypeScript type unions: camelCase with pipe syntax (e.g., `"idle" | "loading" | "success" | "error"`)
- Literal type values: lowercase quoted strings (e.g., `"up" | "down" | "left" | "right"`)

## Code Style

**Formatting:**
- No explicit formatter detected (no .prettierrc or prettier config)
- Code follows implicit conventions: 2-space indentation throughout
- String quotes: double quotes for JSX and general code (e.g., `className="text-lg"`, `href="/about"`)
- Semicolons: present throughout; statements end with semicolons
- Line length: reasonable wrapping observed; no strict enforcement

**Linting:**
- ESLint enabled via `eslint.config.mjs`
- Configuration: `next/core-web-vitals` and `next/typescript` rules
- File: `/Users/andrewz/Documents/GithubRepos/andrew_zhang_portfolio/eslint.config.mjs`

**TypeScript Strict Mode:**
- Enabled: `"strict": true` in `tsconfig.json`
- Implications: all types must be explicitly declared; no implicit `any` types
- Example from codebase: `formStatus: "idle" | "loading" | "success" | "error"` shows explicit type unions

## Import Organization

**Order:**
1. React and Next.js imports (e.g., `import { useState }`, `import type { Metadata }`)
2. Third-party library imports (e.g., `import { motion }`, `import { Mail, Phone }` from lucide-react)
3. Internal component/utility imports (e.g., `import AnimatedSection from "@/components/AnimatedSection"`)
4. Empty line between groups

**Example from `src/app/page.tsx`:**
```typescript
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  Download,
  GithubIcon,
  LinkedinIcon,
  ExternalLink
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
```

**Path Aliases:**
- `@/*` maps to `./src/*` (defined in `tsconfig.json`)
- Used consistently: `@/components/Header`, `@/components/AnimatedSection`

**Client Components:**
- `"use client"` directive at top of files requiring browser interactivity
- Applied to all component files with state, event handlers, or DOM interaction (e.g., `Header.tsx`, `AnimatedSection.tsx`, `contact/page.tsx`)
- Root layout uses server component by default (no `"use client"` in `layout.tsx`)

## Error Handling

**Patterns:**
- Try-catch blocks for async operations (e.g., in `handleSubmit()` in `src/app/contact/page.tsx`)
- Catch blocks set UI state to `"error"` status (line 54-56: `catch { setFormStatus("error"); ... }`)
- User-facing error messages stored in state (e.g., `statusMessage`)
- Fallback/default behavior: form auto-resets after 5 seconds (line 59-62)
- No console error logging observed; errors handled via UI state

**Observable in `src/app/contact/page.tsx` lines 41-63:**
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setFormStatus("loading");

  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form submitted:", formData);

    setFormStatus("success");
    setStatusMessage("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  } catch {
    setFormStatus("error");
    setStatusMessage("Something went wrong. Please try again.");
  }

  setTimeout(() => {
    setFormStatus("idle");
    setStatusMessage("");
  }, 5000);
};
```

## Logging

**Framework:** Native `console.log()` only

**Patterns:**
- Minimal logging observed; only form submission logged (line 47 in `src/app/contact/page.tsx`)
- No persistent logging infrastructure (no Winston, Pino, or similar)
- Console output: `console.log("Form submitted:", formData)`
- Production code does not appear to log on success/failure paths

## Comments

**When to Comment:**
- Minimal comments in codebase; code is self-documenting through clear naming
- CSS file uses section headers: `/* ANIMATIONS */`, `/* TEXT STYLES */`, etc. (see `src/app/globals.css`)
- No JSDoc/TSDoc comments observed in component files
- Inline comments rare; only found in CSS for organization

**JSDoc/TSDoc:**
- Not used in this codebase
- Interface/type documentation handled through naming (e.g., `AnimatedSectionProps` is self-documenting)

## Function Design

**Size:**
- Most functions: 5-30 lines
- Larger functions used for component rendering (page components can be 100+ lines due to JSX content)
- Helper functions extracted: `getInitialPosition()`, `getAnimatePosition()` in `AnimatedSection.tsx` (10-15 lines each)

**Parameters:**
- Destructured props from interfaces (e.g., `{ children, className = "", delay = 0, ... }` in `AnimatedSection.tsx` line 15-22)
- Default parameters used for optional props (e.g., `className = ""`, `delay = 0`)
- No positional arguments beyond 2; objects/destructuring preferred

**Return Values:**
- Components return JSX (motion.div, section, etc.)
- Event handlers return `void` (implicitly)
- No early returns observed in handlers; sequential state updates
- Query functions return typed data (e.g., arrays of skill objects, contact info objects)

## Module Design

**Exports:**
- Default exports only: `export default function ComponentName()`
- No named exports observed
- Each component file exports single responsibility

**Example from `src/components/AnimatedSection.tsx` line 69:**
```typescript
export default AnimatedSection;
```

**Barrel Files:**
- Not used; imports are direct from component files
- Example: `import AnimatedSection from "@/components/AnimatedSection"` not from barrel

**Component Props Pattern:**
- Props interface defined at file top
- Component function receives destructured props with defaults
- Example from `LoadingSpinner.tsx` (lines 5-10):
```typescript
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LoadingSpinner = ({ size = 'md', className = '' }: LoadingSpinnerProps) => {
```

## Styling

**Approach:**
- Tailwind CSS classes primary (e.g., `className="text-lg text-muted"`)
- Custom CSS utilities in `src/app/globals.css` for common patterns (`.btn-primary`, `.card`, `.section-padding-xl`)
- Inline styles used for dynamic values or layout control (e.g., `style={{ marginBottom: "1.5rem" }}`)
- CSS variables for theme colors: `--background`, `--primary`, `--muted` (defined in `src/app/globals.css` lines 3-12)

**Pattern in `src/app/page.tsx` lines 82-100:**
```typescript
<motion.p
  variants={itemVariants}
  className="text-lg text-muted"
  style={{ marginBottom: "2.5rem" }}
>
  A passionate software engineer dedicated to solving complex
  problems through innovative solutions and cutting-edge technology.
</motion.p>
```

## Animation

**Framework:** Framer Motion (v12.23.12)

**Pattern:**
- Variant objects defined at component/function scope (e.g., `containerVariants`, `itemVariants` in page components)
- Standard motion API: `initial`, `animate`, `whileInView`, `transition`, `viewport`
- Easing functions: hardcoded arrays (e.g., `ease: [0.4, 0, 0.2, 1]` in `AnimatedSection.tsx` line 58)
- Viewport-triggered animations: `whileInView` with `viewport={{ once: true, amount: 0.1 }}` (AnimatedSection.tsx lines 54-60)

---

*Convention analysis: 2026-02-13*

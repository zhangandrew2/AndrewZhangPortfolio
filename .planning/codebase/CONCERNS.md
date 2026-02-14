# Codebase Concerns

**Analysis Date:** 2026-02-13

## Tech Debt

**Hardcoded Email and Contact Information:**
- Issue: Personal contact details (email, phone) hardcoded in multiple files
- Files: `src/app/contact/page.tsx` (lines 69-76), `src/components/Footer.tsx` (lines 26-32, 108-109)
- Impact: Changing contact info requires code changes; security risk if repository is public; difficult to maintain single source of truth
- Fix approach: Move to environment variables or a shared configuration file (`src/config/contact.ts` or `.env` variables)

**Form Submission Without Backend Integration:**
- Issue: Contact form in `src/app/contact/page.tsx` (lines 41-63) simulates submission with a 1-second delay but never actually sends data
- Files: `src/app/contact/page.tsx` (lines 41-63)
- Impact: Users may believe messages are sent when they are actually discarded; no persistence or notification mechanism exists
- Fix approach: Integrate with email service (SendGrid, Nodemailer, Resend, or similar) to actually deliver contact form submissions

**Hardcoded Project Data:**
- Issue: Project information hardcoded as array literals in component state
- Files: `src/app/portfolio/page.tsx` (lines 18-82), `src/app/about/page.tsx` (lines 71-113)
- Impact: Adding/updating projects requires code changes; portfolio isn't dynamic; data structure tightly coupled to UI
- Fix approach: Extract to `src/data/projects.ts` and `src/data/experiences.ts` files, or implement a CMS

**Hardcoded Static Content:**
- Issue: All text content, skills, education details hardcoded in page components
- Files: `src/app/about/page.tsx` (lines 26-136), `src/app/page.tsx` (lines 195-239)
- Impact: Content updates require code changes and redeploy; not maintainable for frequent updates
- Fix approach: Create content configuration files (`src/data/skills.ts`, `src/data/education.ts`) or use MDX for content management

**No Environment Variable Validation:**
- Issue: No validation or error handling for missing environment variables
- Files: Entire project - missing `.env.example` file
- Impact: Deploying to production without required config could fail silently or with unclear errors
- Fix approach: Create `.env.example` file documenting all required variables; add runtime validation in `src/config/` setup

## Missing Critical Features

**No Testing Infrastructure:**
- What's not tested: Zero test files in source code; no unit, integration, or e2e tests
- Files: No test files found under `src/`
- Risk: Changes could break functionality undetected; refactoring has no safety net
- Priority: High - especially for contact form, animation logic, and page routing

**No Error Boundary / Error Handling:**
- Issue: No error boundaries for React components; no try-catch in async operations
- Files: All page components and client components
- Risk: Runtime errors crash the app with blank screen instead of graceful fallback
- Recommendation: Add `error.tsx` and `not-found.tsx` files in app directory; wrap async operations with error handling

**No Loading States for API Calls:**
- Issue: While form has loading state, page data loading (if it were from an API) has no skeleton/loading UI
- Files: Would affect future API integration in `src/app/portfolio/page.tsx`, `src/app/about/page.tsx`
- Risk: Perceived slow performance; poor UX during data fetching
- Recommendation: Implement loading skeletons before integrating backend API

**No Analytics or Monitoring:**
- Issue: No analytics tracking, error logging, or performance monitoring
- Files: Entire application
- Risk: Cannot track user engagement, identify performance issues, or debug production errors
- Recommendation: Integrate Vercel Analytics, Sentry for error tracking, or similar service

## Fragile Areas

**Animation State Not Synchronized with Route Changes:**
- Files: `src/components/Header.tsx` (lines 14-25), `src/components/AnimatedSection.tsx`
- Why fragile: Mobile menu state doesn't fully reset on route change - animation state could be inconsistent
- Safe modification: Ensure all animation states reset in route change handlers; test on actual device
- Test coverage: No tests for animation lifecycle

**Form Component State Management:**
- Files: `src/app/contact/page.tsx` (lines 20-63)
- Why fragile: Manual state management for form submission; multiple state updates with timeouts could cause race conditions
- Safe modification: Use React Hook Form or similar library for robust form handling; implement proper cleanup
- Test coverage: No tests for form state transitions

**Hardcoded Image Paths Without Fallbacks:**
- Files: `src/app/page.tsx` (lines 49-56, 70-77), `src/app/portfolio/page.tsx` (lines 185-190)
- Why fragile: Missing images will break layout and visual hierarchy; no error handling
- Safe modification: Add `onError` handlers to Next.js Image components; provide fallback UI
- Test coverage: No tests for missing image scenarios

**Client-Side Heavy Portfolio:**
- Files: All page files marked with `"use client"`
- Why fragile: Heavy framer-motion usage means animations won't work without JavaScript; no graceful degradation
- Safe modification: Move static content to server components; keep animations in client components only
- Test coverage: No tests for JavaScript-disabled scenarios

## Security Considerations

**Public Contact Information Exposure:**
- Risk: Email and phone numbers hardcoded in public repository and visible in browser console
- Files: `src/app/contact/page.tsx` (lines 69-76), `src/components/Footer.tsx` (lines 26-32)
- Current mitigation: None - info is publicly visible
- Recommendations:
  - Consider using environment variables to control visibility
  - Implement rate limiting on contact form if integrated with real email service
  - Monitor for spam/abuse once form is functional

**No CSRF Protection:**
- Risk: Contact form endpoint (when implemented) could be vulnerable to CSRF attacks
- Files: `src/app/contact/page.tsx` (lines 41-63)
- Current mitigation: None
- Recommendations:
  - Implement CSRF token validation when creating backend endpoint
  - Use `next/csrf` or similar library for protection

**Missing Security Headers:**
- Risk: No explicit security headers configured
- Files: `next.config.ts` missing `headers()` export
- Current mitigation: Next.js provides some defaults
- Recommendations:
  - Add security headers in `next.config.ts` (CSP, X-Frame-Options, etc.)
  - Enable HSTS if using HTTPS

**Dependency Vulnerability Risk:**
- Risk: Using framer-motion 12.23.12, which may have security updates available
- Files: `package.json` (lines 13-17)
- Current mitigation: Using npm which should warn on install
- Recommendations:
  - Run `npm audit` regularly
  - Keep dependencies updated
  - Use Dependabot on GitHub for automated PRs

## Performance Bottlenecks

**Unoptimized Images:**
- Problem: Background image on hero section has opacity and gradient overlay - potential performance hit
- Files: `src/app/page.tsx` (lines 49-56)
- Cause: Image is loaded even on slower connections; opacity/blur effects computed on every render
- Improvement path: Use Next.js Image optimization; consider CSS filters instead of layered divs; use WebP format

**Multiple Animation Libraries:**
- Problem: framer-motion used extensively for animations; potential bundle size impact
- Files: All client components using `import { motion } from 'framer-motion'`
- Cause: framer-motion is powerful but adds ~50KB to bundle
- Improvement path: Audit whether all animations are necessary; consider CSS animations for simpler cases

**No Code Splitting / Route-Based Splitting:**
- Problem: All pages bundled together even though users only visit one page at a time
- Files: App structure uses Next.js routing but could benefit from explicit splitting
- Cause: Next.js does automatic splitting but dynamic imports could help
- Improvement path: Use `React.lazy()` and `Suspense` for non-critical components; lazy-load portfolio images

**Large CSS Bundle:**
- Problem: `src/app/globals.css` is comprehensive but all rules loaded on every page
- Files: `src/app/globals.css` (382 lines)
- Cause: Single global stylesheet; Tailwind includes all utilities
- Improvement path: Use Tailwind CSS PurgeCSS more aggressively; consider CSS Modules for scoped styles

## Scaling Limits

**Static Portfolio Data:**
- Current capacity: Hardcoded array of 3 projects
- Limit: Adding more projects requires code changes and redeploy
- Scaling path:
  - Short term: Move to `src/data/projects.ts`
  - Medium term: Integrate with headless CMS (Contentful, Sanity)
  - Long term: Build admin dashboard with database backend

**No Caching Strategy:**
- Current capacity: Every visit fetches everything from origin
- Limit: High server load if traffic increases
- Scaling path:
  - Enable Next.js static generation / ISR for portfolio pages
  - Use CDN caching headers
  - Implement image optimization caching

**Contact Form Has No Storage:**
- Current capacity: 0 messages stored
- Limit: Form doesn't actually work when integrated
- Scaling path:
  - Implement serverless function (Next.js API routes or Vercel Functions) to receive submissions
  - Store in database (Supabase, MongoDB, PostgreSQL)
  - Implement spam/rate limiting

## Known Bugs

**Mobile Menu Animation Inconsistency:**
- Symptoms: Mobile menu could remain in intermediate animation state during rapid navigation
- Files: `src/components/Header.tsx` (lines 14-25, 88-117)
- Trigger: Click mobile menu, immediately navigate to another page
- Workaround: Menu closes on route change (line 23-25) but animation might not fully complete

**Form Status Message Cleanup:**
- Symptoms: Success/error message might flicker or not display full duration
- Files: `src/app/contact/page.tsx` (lines 59-62)
- Trigger: Submit form and immediately refresh page
- Workaround: Timeout cleanup prevents memory leaks but could miss user's perception of message

## Dependencies at Risk

**Next.js Major Version:**
- Risk: Using Next.js 15.4.5 (latest); version bumps could introduce breaking changes
- Impact: App could break on next major upgrade
- Migration plan: Monitor Next.js changelog; plan for periodic upgrades; consider pinning to 15.x

**React 19 - Experimental Version:**
- Risk: React 19.1.0 is still relatively new; ecosystem not fully stabilized
- Impact: Some third-party libraries may have compatibility issues
- Migration plan: Monitor for library updates; test thoroughly; consider fallback to React 18 if issues arise

---

*Concerns audit: 2026-02-13*

# External Integrations

**Analysis Date:** 2026-02-13

## APIs & External Services

**Social Media & Professional Networks:**
- GitHub - Developer profile linking
  - Integration: External links (no API calls)
  - URLs: https://github.com/zhangandrew2
  - Usage: Portfolio projects link to GitHub repos (ContactOrganizer, B-Link Social Media App)

- LinkedIn - Professional networking
  - Integration: External links (no API calls)
  - URLs: https://linkedin.com/in/zhangandrew2
  - Usage: Social link in header and contact pages

- Facebook - Social media
  - Integration: External links (no API calls)
  - URLs: https://facebook.com/zhangandrew03
  - Usage: Social link in contact page

## Data Storage

**Databases:**
- None detected - Static website with client-side state only

**File Storage:**
- Local filesystem only
  - Public assets: `/public/` directory
    - Images: background.png, user.png, work-1.png, work-2.png, work-3.png
    - Resume: AndrewZhang2025Resume.pdf
  - No cloud storage integration

**Caching:**
- Browser caching via Next.js image optimization
- No persistent cache service detected (Redis, Memcached, etc.)

## Authentication & Identity

**Auth Provider:**
- None - Static portfolio website
- No user authentication system

## Monitoring & Observability

**Error Tracking:**
- None detected - No Sentry, Rollbar, or similar service

**Logs:**
- Browser console only (client-side logging)
- No server-side logging or analytics platform detected

## CI/CD & Deployment

**Hosting:**
- Likely Vercel (based on `.vercel/` directory reference in .gitignore)
- Static or SSR hosting capability

**CI Pipeline:**
- None detected - No GitHub Actions, CircleCI, or similar config files

## Environment Configuration

**Required env vars:**
- None detected - Static website with no runtime configuration

**Secrets location:**
- Not applicable - No external API keys or secrets required

## Webhooks & Callbacks

**Incoming:**
- None detected

**Outgoing:**
- Contact form: Currently client-side only
  - Location: `/src/app/contact/page.tsx` lines 41-63
  - Behavior: Simulated submission (1-second timeout, no actual backend integration)
  - Form data captured but not transmitted to external service
  - No email sending service integrated (Nodemailer, SendGrid, etc.)

## Content Management

**No CMS Integration:**
- Content is hardcoded in React components
- Static project data in `/src/app/page.tsx` (featured projects section)
- Static FAQ data in `/src/app/contact/page.tsx`
- Static skills/experience data in `/src/app/about/page.tsx`
- Resume file: Static PDF at `/public/AndrewZhang2025Resume.pdf`

## Static Assets

**Image Optimization:**
- Next.js Image component with optimization
  - Formats: WebP, AVIF fallback to original
  - Multiple device sizes served via next/image
  - Usage: Background image, profile image, project thumbnails

## External Dependencies Summary

**Critical Gap:**
- Contact form has no backend integration
  - Form submission is simulated with setTimeout
  - No email delivery system
  - Messages not persisted anywhere
  - This is a non-functional feature

---

*Integration audit: 2026-02-13*

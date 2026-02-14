# Testing Patterns

**Analysis Date:** 2026-02-13

## Test Framework

**Status:** Not implemented

- No test runner detected (Jest, Vitest, Playwright, Cypress not in dependencies)
- No test files found in codebase
- `package.json` contains no test scripts (only `dev`, `build`, `start`, `lint`)
- No test configuration files present (jest.config.js, vitest.config.ts, etc.)

## What Exists

**Dev Dependencies (from `package.json`):**
- ESLint (v9) for linting
- TypeScript (v5) for type checking
- Tailwind CSS (v4) for styling
- No testing framework dependencies

## Recommendation: Test Implementation Path

**For unit testing components:**
- Recommended: Vitest + React Testing Library
- Alternative: Jest + React Testing Library
- Install: `npm install --save-dev vitest @testing-library/react @testing-library/jest-dom`

**For e2e testing:**
- Recommended: Playwright or Cypress
- Next.js compatible; works well with this Next.js 15.4.5 project

**For integration testing:**
- Recommended: Vitest + MSW (Mock Service Worker) if backend integration added

## Current Code Quality Measures

**Instead of unit tests, codebase relies on:**

1. **TypeScript strict mode:** `"strict": true` in `tsconfig.json` (line 7)
   - Catches type errors at compile time
   - Interfaces enforce prop shape (e.g., `AnimatedSectionProps` in `src/components/AnimatedSection.tsx` lines 6-13)

2. **ESLint with Next.js rules:** `next/core-web-vitals` and `next/typescript` (line 13 in `eslint.config.mjs`)
   - Enforces best practices automatically
   - Runs on `npm run lint`

3. **Manual component testing via browser:**
   - Components built and tested via `npm run dev` (Next.js dev server)
   - Visual inspection of animations and interactions

## Component Examples That Would Benefit From Tests

### 1. `AnimatedSection.tsx`

**Location:** `src/components/AnimatedSection.tsx`

**Testable Logic:**
- `getInitialPosition()` function returns correct transform values based on `direction` prop
- `getAnimatePosition()` function returns correct animation target based on `direction` prop
- Component renders children
- Correct `viewport` settings applied for scroll-triggered animations

**Example test structure (if Vitest + RTL were added):**
```typescript
describe('AnimatedSection', () => {
  it('returns correct initial position for "up" direction', () => {
    const result = getInitialPosition('up');
    expect(result).toEqual({ opacity: 0, y: 30 });
  });

  it('renders children correctly', () => {
    render(
      <AnimatedSection>
        <div>Test content</div>
      </AnimatedSection>
    );
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('applies custom className to container', () => {
    const { container } = render(
      <AnimatedSection className="custom-class">
        Content
      </AnimatedSection>
    );
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });
});
```

### 2. `Header.tsx` Event Handlers

**Location:** `src/components/Header.tsx`

**Testable Logic:**
- `handleScroll()` sets `isScrolled` state correctly based on scroll position (line 15-17)
- Mobile menu closes on pathname change (line 23-25)
- Navigation links highlight correctly based on current route (line 62-65)
- Menu toggle button works correctly (line 74)

**Example test structure:**
```typescript
describe('Header', () => {
  it('updates isScrolled state when scrolling past threshold', () => {
    render(<Header />);
    fireEvent.scroll(window, { y: 25 });
    // Assert className contains scroll state indicator
  });

  it('closes mobile menu when route changes', () => {
    render(<Header />);
    // Open menu
    const menuButton = screen.getByRole('button', { name: /toggle mobile menu/i });
    fireEvent.click(menuButton);
    // Navigate to different route
    // Assert menu is closed
  });

  it('highlights active navigation link', () => {
    // Mock usePathname to return '/about'
    const aboutLink = screen.getByRole('link', { name: /about/i });
    expect(aboutLink).toHaveClass('text-accent');
  });
});
```

### 3. `contact/page.tsx` Form Handling

**Location:** `src/app/contact/page.tsx`

**Testable Logic:**
- Form submission updates `formStatus` from `"idle"` → `"loading"` → `"success"` (lines 41-63)
- Form data updates correctly on input change (lines 31-39)
- Success message displays after submission (lines 49-52)
- Form resets after successful submission (line 53)
- Error state on form error (lines 54-56)
- Timeout clears status after 5 seconds (lines 59-62)

**Example test structure:**
```typescript
describe('Contact page form', () => {
  it('updates form data on input change', async () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText('Your Name');
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    expect(nameInput).toHaveValue('John Doe');
  });

  it('submits form and shows success message', async () => {
    render(<Contact />);
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument();
    });
  });

  it('resets form after successful submission', async () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText('Your Name');
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });

    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(nameInput).toHaveValue('');
    });
  });

  it('clears status message after 5 seconds', async () => {
    render(<Contact />);
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument();
    }, { timeout: 1000 });

    // Wait past 5 second timeout
    await waitFor(() => {
      expect(screen.queryByText(/thank you for your message/i)).not.toBeInTheDocument();
    }, { timeout: 6000 });
  });
});
```

### 4. `LoadingSpinner.tsx` Props

**Location:** `src/components/LoadingSpinner.tsx`

**Testable Logic:**
- Correct size class applied based on `size` prop (lines 11-15)
- Custom `className` merged correctly (line 18)
- Default size is `"md"` (line 10)
- Spinner animates continuously (line 21-26)

**Example test structure:**
```typescript
describe('LoadingSpinner', () => {
  it('applies correct size class for "sm"', () => {
    const { container } = render(<LoadingSpinner size="sm" />);
    expect(container.querySelector('.w-6')).toBeInTheDocument();
  });

  it('applies correct size class for "lg"', () => {
    const { container } = render(<LoadingSpinner size="lg" />);
    expect(container.querySelector('.w-16')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <LoadingSpinner className="custom-class" />
    );
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });

  it('uses "md" as default size', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.w-10')).toBeInTheDocument();
  });
});
```

## Manual Testing Observations

**Current testing approach relies on:**
1. Browser dev tools for component interaction testing
2. Visual inspection of animations (Framer Motion effects)
3. TypeScript compilation for type safety
4. ESLint for code quality

**Testing the animations (Framer Motion) would require:**
- Vitest with special configuration for motion.div
- `vi.mock('framer-motion')` for unit tests
- Playwright/Cypress for e2e validation of smooth scroll behavior, fade-in effects, etc.

## Coverage Analysis

**No test coverage measurement tools installed.**

If testing were implemented, focus areas with highest risk:
1. Form handling in `src/app/contact/page.tsx` (user input, state management, async operations)
2. State management in `src/components/Header.tsx` (scroll detection, mobile menu toggle)
3. Animation timing in `AnimatedSection.tsx` (viewport calculations, animation triggers)
4. Conditional rendering in `src/app/about/page.tsx` (tab switching, content display)

## Setting Up Testing (Quick Start)

**Install testing dependencies:**
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom
npm install --save-dev @vitest/ui
```

**Create `vitest.config.ts`:**
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
```

**Create `src/test/setup.ts`:**
```typescript
import '@testing-library/jest-dom';
import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => cleanup());
```

**Update `package.json` scripts:**
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

**Create first test file:**
```
src/components/__tests__/AnimatedSection.test.tsx
src/components/__tests__/LoadingSpinner.test.tsx
src/app/__tests__/contact.test.tsx
```

---

*Testing analysis: 2026-02-13*

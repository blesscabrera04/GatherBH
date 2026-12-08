# GatherBH Design System V1

The feature-based React structure is preserved. The color palette is purple, deep purple, cream, sky blue on dark sections, and yellow for playful highlights.

- `src/styles/tokens.css`: shared colors, typography families, spacing, and radii
- `src/styles/global.css`: focus visibility and site-wide defaults
- `src/styles/typography.css`: readable sizing across customer and business pages
- `src/styles/components.css`: reusable `.gh-` styles for future components
- `src/styles/refresh.css`: applied visual polish for existing pages
- `src/styles/index.css` and `business.css`: retained to preserve established layouts

The existing guest browsing and Surprise Me flow and simulated customer/business login are preserved. Claims and business actions are still demo-only.

After running `npm install` and `npm run dev`, test the site at desktop and mobile widths. Run WAVE on deployed pages. The previous 28 contrast issues, 23 small-text alerts, and skipped heading level cannot be considered resolved without a new browser accessibility scan.

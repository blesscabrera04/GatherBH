# GatherBH — feature-based React frontend

This is a refactor of the GatherBH demo prototype, **not** a new backend.

## Run on Mac / VS Code
1. Open this `GatherBH` folder in VS Code.
2. In Terminal run `npm install` (first time only).
3. Run `npm run dev`, then open the URL displayed.
4. Run `npm run build` before submitting.

## Where to edit
- `src/features/public/HomePage.tsx`: public landing page
- `src/features/auth/AuthPage.tsx`: login and registration demo
- `src/features/auth/SessionContext.tsx`: temporary signed-in account state
- `src/features/customer/`: customer screens and navigation
- `src/features/business/BusinessPortal.tsx`: business layout, state and navigation
- `src/features/business/DashboardPage.tsx`, `ManageOffersPage.tsx`, `CustomerClaimsPage.tsx`, `BusinessProfilePage.tsx`: individual business pages
- `src/features/business/businessData.ts`: sample business data
- `src/components/Icons.tsx`: shared icons and logo
- `src/data/marketplace.ts`: sample activities and customer claims
- `src/types/index.ts`: common TypeScript types
- `src/app/App.tsx`: page selection and account routing
- `src/styles/index.css` and `src/styles/business.css`: website appearance

## Notes
- Demo login accepts a valid-looking email and a password of at least six characters; it is **not real authentication**.
- Customer claims are stored in browser localStorage, not a database. The business claims are currently separate sample data.
- No React Router added yet; navigation preserves the original in-memory page selection so existing behaviors remain stable.
- Original colors and the earlier larger-text CSS are included; refine styling in `src/styles`.
- No `node_modules` is bundled; install them locally with npm.

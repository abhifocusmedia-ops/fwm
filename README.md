# Focus Web Media redesign

Next.js App Router + React + TypeScript. New project, not a patch to the existing website.

## Run locally
Install Node.js 20 or newer, then `npm install`, `npm run dev`. Open http://localhost:3000. For production run `npm run build` and `npm start`.

## Customize
- `lib/data.ts`: services, project images, clients.
- `app/globals.css`: color tokens, layouts, responsive CSS.
- `public/logo.svg`: temporary text-only wordmark; replace with the official logo, keeping the filename or update Brand in components/ui.tsx.
- Project photography uses URLs from the existing site. Download approved originals to public/images and change the data URLs before deployment, especially if replacing the existing domain. Some images may fail; the UI includes a fallback. The supplied project images were not bundled because direct network access was unavailable.
- Project detail pages are visual portfolio entries, not verified results-based case studies. Add approved briefs, deliverables and results. Client names are text rather than unapproved logo artwork.
- Contact form opens an email draft in the visitor's email app; it does not submit to a server. Add a secure backend/email provider before production. WhatsApp uses the published phone number; confirm that it is WhatsApp-enabled.
- Source reference: https://focuswebmedia.in/ and /clients.
- Palette is an approximation, not official brand tokens.

## Verification
Source files are supplied. Install dependencies and run typecheck/build locally; dependency installation and browser testing were not available in the generation environment.

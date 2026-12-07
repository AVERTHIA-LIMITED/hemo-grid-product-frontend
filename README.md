# hemo-grid-product-frontend

The Hemogrid website, built with Nuxt 4 and Tailwind CSS 4. Hemogrid is a product of Averthia Limited.

## Run it locally

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Partner form

The partner form saves each request to Postgres (Neon) and emails the team (Resend).

1. Copy `.env.example` to `.env` and fill in the four values.
2. Run `server/database/schema.sql` once on the database.

Until the values are set, the form prints submissions to the terminal in development and refuses them in production.

## Where things are

- `app/pages`: one file per page
- `app/components/marketing`: the website's sections
- `app/components/ui`: shared building blocks, such as buttons and form fields
- `app/data/marketing`: the site's copy and company details, kept out of the templates
- `server/api/partner.post.ts`: the partner form endpoint
- `docs/photo-credits.md`: where each photo comes from, and its licence

## Commands

- `npm run build`: production build
- `npx eslint .`: check the code

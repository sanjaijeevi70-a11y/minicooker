# Mini Cooker

The site runs on Next.js and uses Supabase for the database-backed collection page.
The original `index.html` is retained unchanged; the Next.js home page is served at `/`.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set your Supabase project URL and publishable key.
3. Start the development server with `npm run dev`.

The Supabase `minicooker` table must provide `id` and `name` columns and allow the
site's public client to read the collection. Never put a Supabase secret/service-role
key in a `NEXT_PUBLIC_` variable or commit `.env.local`.

The contact and order screens currently provide the supplied front-end experience;
they do not store submissions in Supabase.

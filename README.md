# Manas Ranjan Sethi’s portfolio

A Next.js portfolio for Flutter and mobile engineering work. The home page
links to the GI Bud case study, a print-friendly résumé, and public contact
profiles.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before
opening a PR.

The live site defaults to `https://manas-portfolio-livid.vercel.app`.
Set `NEXT_PUBLIC_BASE_URL` to the production origin if the domain changes.
Canonical links, the sitemap, and robots metadata use this setting.

Update profile links and project URLs in `src/lib/portfolio.ts`.
Update résumé content in `src/app/resume/page.tsx`. The résumé prints from
the browser and both old PDF URLs redirect to it. Contact links open a mail
client or LinkedIn and require no SMTP configuration.

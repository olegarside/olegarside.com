# olegarside.com

Online CV of Ole Garside – Measurement & Analytics / Technical SEO, Greater Vancouver.

Static site built with [Astro](https://astro.build), no client-side framework. Lighthouse (mobile): 100 / 100 / 100 / 100.

## Content

All CV text lives in [`src/data/cv.ts`](src/data/cv.ts). The page, meta tags and the Schema.org
`ProfilePage` + `Person` JSON-LD are generated from it, so content and structured data never drift apart.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
```

## Tracking (GTM + Consent Mode v2)

Tracking is off unless `PUBLIC_GTM_ID` is set at build time (see `.env.example`).

When it is set:

- Consent Mode v2 defaults: all storage `denied`; a small banner asks for analytics consent only.
  `ad_storage`, `ad_user_data` and `ad_personalization` always stay denied (no ads on this site).
- The choice is stored in `localStorage` (`og_consent`) and can be changed via "Privacy settings" in the footer.
- Container IDs live in `src/data/tracking.ts` (web container `GTM-WLGBFVL6`; optional `sgtmUrl` for the tagging server).
- Data layer events for GTM:

| event | parameters | fired when |
|---|---|---|
| `consent_default` | `consent_analytics`, `consent_source` | every page load, before GTM (restored choice or default `denied`) |
| `consent_update` | `consent_analytics`, `consent_state`, `consent_source` | visitor answers the banner |
| `contact_click` | `link_url`, `link_text` | mailto link clicked |
| `profile_click` | `link_url`, `link_text` | LinkedIn / GitHub clicked |
| `section_view` | `section_id` | a CV section is 40% visible (once per page view) |
| `company_click`, `credential_click`, `resume_download` | `link_url`, `link_text` | employer / certificate / resume links |

In GTM: Google tag (GA4) on Initialization – All Pages, plus GA4 event tags on Custom Event triggers for the events above.
Mark `contact_click` as a key event in GA4.

## Deployment (Cloudflare Workers, static assets)

The site deploys as a Cloudflare Worker that only serves static files (`wrangler.jsonc` → `./dist`). No server code.

1. Cloudflare dashboard → Workers & Pages → Create → Import a repository → `olegarside/olegarside.com`.
2. Project name `olegarside-com` (must match `name` in `wrangler.jsonc`).
3. Build command `npm run build`, deploy command `npx wrangler deploy`.
4. Build variables: `NODE_VERSION=22`, optional `PUBLIC_GTM_ID=GTM-…`.
5. Worker → Settings → Domains & Routes → add `olegarside.com` and `www.olegarside.com` as Custom Domains;
   redirect www → apex with a Redirect Rule on the zone.

Every push to `main` deploys to production; other branches get preview URLs.
`public/_headers` sets security headers and long-term caching for hashed assets.

## SEO checklist after go-live

- Google Search Console: add a Domain property, submit `https://olegarside.com/sitemap-index.xml`.
- Rich Results Test / Schema Markup Validator on the home page.
- Add the URL to LinkedIn (Contact info → Website) and the resume header so `sameAs` links both ways.

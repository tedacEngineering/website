# TEDAC Engineering Limited: company website

React 18 + Vite + Tailwind CSS + React Router. Domain: **tedacengineering.com**

## 1. Run locally
```bash
npm install
cp .env.example .env      # then add your form endpoint (see section 3)
npm run dev               # http://localhost:5173
npm run build             # production build in /dist
npm run preview           # test the production build
```
Requires Node 18+.

## 2. Content and images
| What | Where |
|---|---|
| Company details, services, policies, partners, clients, projects, fallback news | `src/data/site.js` |
| Photos, logos, favicons and the social preview image | Generated from the client's original files by `node scripts/import-assets.mjs ../tedac_files` into `public/` |
| Which photo goes where | The `PAGE` and `PROJECTS` tables at the top of `scripts/import-assets.mjs` (change a file key, run the script again) |
| Email, phone, social links | `SITE` object in `src/data/site.js` (phone and social icons only appear once filled in) |

Phone: the final brochure shows no phone number, so none is displayed. Add one to `SITE.phone` and `SITE.tel` to show it in the header, footer and contact page.

Brand: colours follow the TEDAC Official Brand Colour Specification (Corporate Navy `#003B8E`, Engineering Blue `#0A3D91`, Golden Yellow `#F5C518`, Bright Yellow `#FFC72C`, Slate Grey `#6B7280`, Off White `#F5F7FA`). Blue leads, yellow is used for calls to action and key markers. Darker navy shades (`navy-900`, `navy-950`) are deeper tints of the same blue for dark sections, and `gold-deep` is a darker amber used only for small text on white so it stays readable.

## 3. Admin: let the client edit news and jobs (Sanity CMS)
The site reads news and job openings from Sanity (free plan is enough). Edits appear on the live site within seconds, with no rebuild.
1. Create a free project at https://www.sanity.io/manage. Note the **Project ID**; keep the dataset `production`.
2. In the same dashboard open **API, CORS origins** and add `https://tedacengineering.com`, `https://www.tedacengineering.com` and `http://localhost:5173` (tick "Allow credentials" off).
3. Website: put the ID in `.env` as `VITE_SANITY_PROJECT_ID=...` (and in your host's environment variables).
4. Studio (the admin screen):
```bash
cd studio
npm install
cp .env.example .env     # set SANITY_STUDIO_PROJECT_ID
npm run dev              # local admin at http://localhost:3333
npm run deploy           # publishes a hosted admin, e.g. https://tedac.sanity.studio
```
5. In Manage, Members: invite the client by email. They log in at the studio URL and use **News article** and **Job opening**. "Show on website" hides a job without deleting it.

Until a project ID is set (or if Sanity is unreachable) the site shows three project-update articles written from the company's project descriptions and no job vacancies. Once connected, only Sanity content is shown.

## 4. Forms (contact, quote requests, job applications)
1. Create a free form at https://formspree.io (or Getform / Basin) and set the notification email to the client's inbox.
2. Copy the endpoint URL into `.env` as `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx`.
3. Add the same variable in your host's dashboard (Vercel/Netlify: Environment Variables) before building.

Without an endpoint, forms fall back to opening the visitor's email app. CV uploads need a plan that supports file uploads (Formspree paid plans), or use your own API endpoint that accepts `multipart/form-data`.

## 5. Deploy to tedacengineering.com
**Option A: Vercel (recommended, free)**
1. Push the project to GitHub. Import it at vercel.com (framework: Vite; build `npm run build`; output `dist`).
2. Add `VITE_FORM_ENDPOINT` under Settings, Environment Variables.
3. Settings, Domains: add `tedacengineering.com` and `www.tedacengineering.com`.
4. At the domain registrar set `A` record `@` to `76.76.21.21` and `CNAME` `www` to `cname.vercel-dns.com`. HTTPS is automatic. `vercel.json` already handles page refreshes.

**Option B: Netlify**: build `npm run build`, publish `dist`. `public/_redirects` is included. Add the domain under Domain management.

**Option C: cPanel / shared hosting**: run `npm run build`, upload the *contents* of `dist/` (including the hidden `.htaccess`) to `public_html`. Enable SSL (AutoSSL / Let's Encrypt).

After launch: submit `https://tedacengineering.com/sitemap.xml` to Google Search Console, create a Google Business Profile for the Port Harcourt address, and re-check the sitemap if you add pages.

## 6. SEO notes
Per-page titles, descriptions, canonical URLs, Open Graph tags and Organization JSON-LD are handled by `src/components/Seo.jsx`. Because this is a single-page app, Google renders it with JavaScript. For stronger SEO later, add pre-rendering (for example `vite-react-ssg` or Netlify/Vercel prerendering).

## 7. Structure
```
src/
  components/  Navbar, Footer, Layout, Logo, Seo, Forms, Ui (shared blocks)
  pages/       Home, About, Services, ServiceDetail, Projects, News, NewsPost, Careers, Contact, Policies, Partners, NotFound
  data/        site.js (content), images.js (image map)
  hooks/       useForm.js, useContent.js (Sanity news and jobs)
  lib/         sanity.js
studio/        Sanity admin (schemas for news and jobs)
```
Design language: engineering-drawing sheet (zone-marked frame, dimension-line labels, corner brackets, clipped corners echoing the logo, flowing pipe divider). Palette: see section 2. Type: Playfair Display (headings), Manrope (body and numbers), IBM Plex Mono (drawing annotations).

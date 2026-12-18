# Abhynex website

A fast, static React website for Abhynex (React + TypeScript + Vite + Tailwind). There is no backend, no database and no login, so it deploys as plain files on Vercel or Netlify.

## Pages
Home, Services (+ detail), Portfolio (+ case studies with screenshots), Pricing, About, Contact, FAQ, Get a quote (5 steps), Privacy, Terms. Dark and light themes, splash screen, mobile menu, SEO tags, sitemap and robots.txt.

## Run locally
```
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```

## Edit your content
- Services, portfolio projects, plans, FAQs: `src/data/content.ts`
- Portfolio images: `public/portfolio/` (name the file after the project slug, then add the slug to `IMAGES` in `src/components/ui/index.tsx`)
- Email, WhatsApp (default 91 9623616575), domain: copy `.env.example` to `.env` and fill it in

## How the forms work (no backend)
- **Default:** after the visitor fills the quote or contact form, they get a ready-written message and press "Send by email" or "Send on WhatsApp". Nothing is stored on a server.
- **Optional automatic delivery:** create a free form endpoint (for example Formspree), put its URL in `VITE_FORM_ENDPOINT`, and every enquiry lands in your inbox without the visitor opening an email app.

## Deploy
Vercel or Netlify: import the GitHub repo, build command `npm run build`, output directory `dist`. `vercel.json` and `netlify.toml` already handle page routing, security headers and caching. Add these environment variables in the dashboard: `VITE_SITE_URL` (your final domain, no trailing slash), `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, and optionally `VITE_FORM_ENDPOINT`.

### Deploy on GitHub Pages (free)
1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository open **Settings, Pages** and set **Source** to **GitHub Actions**.
3. Push again (or run the workflow from the **Actions** tab). The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.
4. Your site opens at `https://YOUR-USERNAME.github.io/REPO-NAME/` (or `https://YOUR-USERNAME.github.io/` if the repository is named `YOUR-USERNAME.github.io`).
5. Custom domain: add a file `public/CNAME` containing only your domain (for example `abhynex.com`), push, then set the domain in **Settings, Pages**.

Notes: opening a deep link such as `/portfolio` works through `404.html`, but GitHub serves it with a 404 status code, which is slightly worse for search ranking than Vercel or Netlify. Environment variables are not needed: the number and email are built in, and `VITE_FORM_ENDPOINT` can be added later as a repository variable (Settings, Secrets and variables, Actions, Variables) if you want automatic form delivery.

## Known limits
Built without running `npm install` or a browser here, so run `npm run build` first and fix any small type errors. Not included: client login, dashboards, online payments, file uploads (visitors attach files by replying to the email).

# Sasidhar Behara: portfolio

Personal site for Sasidhar Behara, DevOps engineer in Hyderabad. Espresso brown,
warm stone paper and aged brass, set in Bodoni Moda and Jost. The hero draws his
delivery pipeline (Git, Azure DevOps, ACR, Kubernetes, Grafana) as a single
engraved line, and each project has a fine-line architecture drawing.

## Tech stack

- **Vite 8 + React 19**
- **Tailwind CSS v4**: tokens and light/dark palettes in `src/index.css`
- **Motion**: hero entrance and pipeline animation
- **Lenis**: smooth scrolling
- **lucide-react**: icons
- **EmailJS**: contact form with no backend
- **Hosting**: GitHub Pages via GitHub Actions (Azure VM option in `deploy/azure/`)

Light and dark themes follow the visitor's system setting. Animation is off for
visitors who prefer reduced motion.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in ./dist
npm run preview
npm run lint
```

## Editing content

Everything on the page comes from `src/data/site.js`: intro, pipeline stages,
experience, measured results, projects, toolkit, certification and education.
The phone number is left empty so it stays off the public site; fill in
`profile.phone` to show it in Contact.

## Contact form

Copy `.env.example` to `.env` and add the EmailJS service ID, template ID and
public key (template variables: `from_name`, `reply_to`, `message`). Without
them, the form opens the visitor's mail app with the message filled in.

## Hosting on GitHub Pages (free)

`.github/workflows/deploy.yml` builds and publishes the site on every push to
`main`. It works out the base path itself, so the same file works for a
`<username>.github.io` repo, a project repo, or a custom domain.

1. Create a **public** repo on GitHub and push this project to `main`.
2. In the repo, open **Settings, Pages** and set **Source** to **GitHub Actions**.
3. Push again (or run the workflow from the Actions tab). The site goes live at
   the URL shown in the deploy job.
4. Optional: add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and
   `VITE_EMAILJS_PUBLIC_KEY` as repository secrets for the contact form.

### Custom domain: sasidharsinfo.com

1. **Settings, Pages, Custom domain**: enter `sasidharsinfo.com` and save.
   (No CNAME file is needed when deploying with Actions.)
2. At the domain registrar, add these DNS records:

   | Type  | Name  | Value                    |
   |-------|-------|--------------------------|
   | A     | `@`   | 185.199.108.153          |
   | A     | `@`   | 185.199.109.153          |
   | A     | `@`   | 185.199.110.153          |
   | A     | `@`   | 185.199.111.153          |
   | CNAME | `www` | `<username>.github.io`   |

3. Once the DNS check passes, tick **Enforce HTTPS**.

## Alternative: Azure VM with NGINX

`deploy/azure/` holds an Azure DevOps pipeline and an NGINX site config for
hosting on an Azure VM instead. Point the Azure pipeline at
`deploy/azure/azure-pipelines.yml`.

## Project structure

```
src/
  data/site.js           All content
  index.css              Tokens, palettes, type styles
  App.jsx
  components/
    Navbar.jsx
    Hero.jsx             Name, intro, links
    Pipeline.jsx         Animated delivery pipeline
    Section.jsx          Shared section frame
    Experience.jsx       TECH5 role, results, areas of work
    Projects.jsx
    Diagrams.jsx         SVG architecture drawings
    Toolkit.jsx          Skills, certification, education
    Contact.jsx          EmailJS form with mail-app fallback
    Footer.jsx
    SmoothScroll.jsx
    BrandIcons.jsx
public/favicon.svg       SB monogram
```

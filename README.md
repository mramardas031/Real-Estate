# Real-Estate

Website for Legacy Residences, built with React, Vite and Tailwind CSS.

```
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run lint
```

Content lives in `src/data/`. Everything there is placeholder text to replace before launch.
The contact form opens the visitor's email app until `enquiryEndpoint` is set in
`src/data/company.js`.

## Deploying

Needs Node 22.22 or newer (`.nvmrc` asks for 24, and hosts read it or `engines` in `package.json`).

- **Vercel or Netlify**: import the repository and deploy. `vercel.json` and `netlify.toml` hold
  all the settings.
- **Any other host**: run `npm ci && npm run build` and upload `dist/`. The site must be at the
  root of a domain, and the host must serve `index.html` for all routes.

Everything in `public/` is published. Keep reference pictures and unused originals in
`design-source/`, which is not.

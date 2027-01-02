![paulfrederiksen.com](docs/images/header.png)

# paulfrederiksen.com

Source for the film photography portfolio at [paulfrederiksen.com](https://paulfrederiksen.com), built with [Astro](https://astro.build) and Tailwind CSS and deployed to Cloudflare Pages.

## Develop

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Layout

- `src/` – pages, layouts and components
- `public/` – static assets served as-is
- `.github/workflows/deploy.yml` – builds the site on every push to `main`; production hosting is Cloudflare Pages

## License

Photographs and written content are © Paul Frederiksen, all rights reserved. Please don't reuse the images without permission.

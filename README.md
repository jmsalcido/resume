# Jose Salcido

Personal website built with React, TypeScript, Vite, and Tailwind CSS.

- [Home](src/components/Home.tsx) serves `/`.
- [Résumé](src/components/Resume.tsx) serves `/resume`.
- [App](src/App.tsx) redirects the old experience, skills, and contact URLs to résumé sections.

Edit the content in [src/data](src/data) and the shared styles in [src/index.css](src/index.css). Follow the [brand guide](design/README.md).

## Development

Use the Node version in `.node-version`. Run `npm ci` and then `npm run dev`.

Run `npm run lint` and `npm run build` before deploying. Use `npm run preview` to check the production build locally. Netlify serves `dist/` with the fallback in [netlify.toml](netlify.toml).

PostHog reads `VITE_PUBLIC_POSTHOG_KEY` and `VITE_PUBLIC_POSTHOG_HOST` from the environment or `.env.local`.

## License

MIT

# EastAfricaOSS

The EastAfricaOSS community website. It introduces the community, shares its projects and events, and helps people find ways to contribute.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
git clone https://github.com/EastAfricaOSS/eastafricaoss.git
cd eastafricaoss
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Checks

Run these before opening a pull request:

```bash
npm run lint
npm run build
```

GitHub Actions runs the same checks for pushes and pull requests.

## Project structure

- `src/pages/` contains the home, about, projects, events, and community pages.
- `src/components/` contains shared layout, footer, and home page sections.
- `src/data/links.js` contains community and social links.
- `src/data/projects.js` and `src/data/events.js` contain the displayed project and event data.
- `public/` contains the site logo, favicon, and image assets.
- `src/styles.css` and `tailwind.config.js` configure Tailwind CSS v3.

## Contributing

1. Fork the repository and create a branch for your change.
2. Install dependencies with `npm ci`.
3. Make and test your change with the checks above.
4. Open a pull request describing what changed.

Before a public launch, replace the placeholder social/contact links in `src/data/links.js` and sample event in `src/data/events.js` with confirmed community information. Choose and add a license before describing the repository as reusable open-source software.

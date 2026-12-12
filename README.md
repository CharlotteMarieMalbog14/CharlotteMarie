# Charlotte Marie Malbog — Portfolio

A responsive personal portfolio built with React and Vite.

## What is included

- Home, skills, education, credentials, and contact sections
- TESDA National Certificate II and cybersecurity webinar participation, with privacy-redacted certificate previews
- Three project pages with static interface mockups
- Responsive navigation and page transitions
- Reduced-motion support
- Client-side contact form validation

The project pages show static interface previews, not completed inventory, HR, or appointment applications. Their Django/MySQL workflows are proposed and are not connected to a backend. The contact form does not deliver messages; use the email link on the site.

## Tech

- React, Vite, JavaScript
- CSS
- React Router
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deployment

The public source repository is [CharlotteMarieMalbog14/CharlotteMarie](https://github.com/CharlotteMarieMalbog14/CharlotteMarie). For Vercel, import the repository, use the Vite preset, run `npm run build`, and set the output directory to `dist`.

# Next.js Portfolio

A simple, fast portfolio website built with Next.js, showing page-based routing, styling, images, and server-side rendering.

## Scripts

- `npm run dev` - Start the dev server at http://localhost:3000
- `npm run build` - Build for production
- `npm run start` - Start the production server

## Structure

- `pages/` - Routes (index, about, projects, contact) using file-based routing
- `components/` - Reusable UI (Layout, ProjectCard)
- `styles/` - CSS Modules and global styles
- `public/images` - Static assets (profile and project images)
- `lib/projects.js` - Sample project data

## SSR example

The home page (`pages/index.js`) uses `getServerSideProps` to render the current server time and featured projects at request time.

## Deploy

The easiest deploy is Vercel:

1. Push this folder to a Git repository.
2. Import it in https://vercel.com/new (framework will be detected as Next.js).
3. Build and deploy with defaults.

Alternatively, any Node host works:

1. `npm run build`
2. `npm run start` (binds to `PORT`, default 3000)

## Customize

- Update `components/Layout.jsx` links and title.
- Replace images in `public/images` and project data in `lib/projects.js`.
- Edit styles in CSS Modules for your branding.
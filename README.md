# Websual Health — Hospital Website Template

A modern hospital and clinic landing page with an online appointment booking flow, built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Home page** (`/`): a hero section with glass navigation, plus sections for services, facilities, nearby hospitals, testimonials, and the footer.
- **Appointment booking** (`/book`): a form for patient details and clinical details, a calendar date picker, a time slot picker, and a confirmation screen.
- Responsive layout with a mobile menu.
- Animations built with Framer Motion.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- Tailwind CSS
- [Framer Motion](https://motion.dev) for animation
- [lucide-react](https://lucide.dev) for icons
- shadcn-style UI components (`src/components/ui`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Run ESLint                   |

## Project structure

```
src/
  app/
    page.tsx          # Home page
    book/page.tsx     # Appointment booking page
    layout.tsx        # Root layout and metadata
    globals.css       # Tailwind layers and theme variables
  components/ui/      # Button, AnimatedTooltip
  lib/utils.ts        # cn() class name helper
public/               # Hospital and doctor images
```

## Deploy

You can deploy the app to [Vercel](https://vercel.com/new) or any host that supports Next.js.

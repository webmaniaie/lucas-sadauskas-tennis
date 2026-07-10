# Premium Tennis Coach Website Template

A config-driven single-page website for a personal tennis coach, built with Next.js App Router, Tailwind CSS, GSAP, Lenis, react-three-fiber, Zustand, react-hook-form, and zod.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run build:stress
```

Lighthouse check after `npm run build` and `npm run start`:

```bash
npm run audit:lighthouse
```

## Project Structure

```text
app/                  Next.js App Router pages, metadata, global CSS
components/           Shared UI, motion, 3D, and section components
components/sections/  Page sections in display order
config/               Coach content and stress-test config
lib/                  Availability, calendar, theme, and formatting helpers
services/             Mock payment boundary
store/                Zustand booking state
public/coach/         Coach media assets such as maps and favicons
```

## Rebuild for a New Coach in 15 Minutes

1. Open `config/coach.config.ts`.
2. Replace `coach.firstName`, `coach.lastName`, `tagline`, and `shortBio`.
3. Replace `coach.photos.hero`, `about.photo`, and `coach.photos.gallery`.
4. Update `credentials`, `about`, `services`, `testimonials`, `faq`, `schedule`, and `contacts`.
5. Adjust `copy.booking` if the booking labels, payment note, calendar filename, or field placeholders should change.
6. Put any local media in `public/coach/` and reference it with paths such as `/coach/photo.webp`.
7. Run `npm run typecheck`, `npm run lint`, and `npm run build`.

No component should need personal copy, prices, names, or photos changed directly.

## Stress Config

`config/stress.config.ts` stretches long names, extra stats, additional photos, and a fourth service card.

```bash
npm run build:stress
```

The normal demo build remains:

```bash
npm run build
```

## Switch to Padel

In `config/coach.config.ts`, change:

```ts
theme: {
  sport: "padel",
  ...
}
```

`lib/sport-copy.ts` already includes a padel vocabulary and blue-accent fallback theme. Update the coach copy and photos for padel, then rebuild.

## Booking and Payment

The booking wizard uses Zustand so selections survive section jumps and scrolling. Availability is deterministic and mocked from `config.schedule`.

Payment is intentionally mocked in `services/payment.ts`:

```ts
// MOCK PAYMENT - replace with Stripe integration.
```

The current interface is shaped so a Stripe implementation can replace `processPayment()` without rewriting the UI.

## Deployment to Vercel

1. Push the repository to GitHub.
2. Import the repo in Vercel.
3. Keep the default Next.js build command: `npm run build`.
4. Deploy.

No environment variables are required for this mock demo.

The local Vercel CLI is not authenticated in this workspace. Running `npx vercel whoami`
starts the Vercel device login flow, so preview deployment requires signing in first.

## Demo Media Credits

Demo imagery uses free Unsplash photos:

- Rezli: https://unsplash.com/photos/a-couple-of-men-playing-tennis-nEjXmbSVm88
- gaspar zaldo: https://unsplash.com/photos/a-person-playing-tennis--ITL06Hw-DM
- Jorgen Hendriksen: https://unsplash.com/photos/a-tennis-ball-on-a-court-IPvM5oJcunY
- Sergio Arteaga: https://unsplash.com/photos/a-tennis-ball-sitting-on-a-tennis-court-bB2gObI5usk
- Matthias David: https://unsplash.com/photos/tennis-ball-on-tennis-court-0wbYOLZwDPY
- Guillherme Schneider: https://unsplash.com/photos/aerial-view-of-four-tennis-courts-la41hJ0prtQ
- Treesan: https://unsplash.com/photos/two-men-playing-tennis-on-a-tennis-court-kFcVDudabOk
- The Drink Break: https://unsplash.com/photos/a-tennis-racket-laying-on-a-tennis-court-7Kxj6jAzi0k
- Ahmed: https://unsplash.com/photos/a-tennis-ball-and-racket-on-a-tennis-court-dSeZlnp8DOA

## Completion Checklist

- Config-driven coach content: implemented in `config/coach.config.ts`.
- Config-driven service features and booking UI copy: implemented in `config/coach.config.ts`.
- Padel theme/vocabulary switch: implemented in `lib/sport-copy.ts`.
- Preloader, smooth scroll, custom cursor, GSAP reveals: implemented.
- Hero 3D tennis ball with device fallback: implemented.
- Stats, about, services, gallery, testimonials, booking, FAQ, contact/footer: implemented.
- Mock booking availability and mock payment success: implemented.
- `.ics` calendar download: implemented.
- Stress config: included in `config/stress.config.ts`.
- Verified commands: `npm run typecheck`, `npm run lint`, `npm run build`, `npm run build:stress`.
- Local Lighthouse on production server: Performance 88, Accessibility 100, SEO 100.

Use Chrome DevTools Performance and Lighthouse on the target deployment before final client delivery.

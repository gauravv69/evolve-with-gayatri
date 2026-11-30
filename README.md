# Gayatri: Relationship Coaching (frontend)

A multilingual (English, Marathi, Hindi) React + TypeScript frontend for a relationship coaching business, with a public website, an 8-step booking flow and a separate admin dashboard.

**This is frontend only.** There is no backend, payment processing or real authentication. All data is mock data held in memory and resets when the page reloads.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript (strict)
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

## Routes

| Route | Page |
| --- | --- |
| `/language` | Language selection (shown on first visit) |
| `/` `/about` `/services` `/book` `/contact` `/faq` | Public pages |
| `/privacy` `/terms` | Placeholder legal pages |
| `/admin/login` | Mock sign-in (any email and password) |
| `/admin` | Dashboard |
| `/admin/appointments` `calendar` `availability` `services` `customers` `payments` `profile` `website` | Admin pages |

The footer has an "Admin demo" link.

## Languages

Translations live in `src/locales/{en,mr,hi}/common.json` and were written by hand (no automatic translation). The chosen language is saved in `localStorage` (`gc.lang`), and the first visit redirects to `/language`. The Marathi and Hindi copy should be reviewed by a native speaker before launch.

The admin dashboard is English only.

## Architecture

```
src/
  app/            router, providers, layouts
  components/     ui (Button, Modal, Field...), common, layout
  features/       language, home, about, services, booking, contact, faq, admin/*
  services/       bookingService, serviceService, availabilityService, paymentService, customerService, mockDb
  data/mock/      mock data builders
  hooks/          data hooks, toast, mock admin auth
  locales/        en, mr, hi
  types/ config/ lib/utils/ styles/
```

### Preparing for Supabase and Razorpay

- UI components never import mock data. They call hooks in `hooks/useData.ts`, and mutations go through the files in `src/services/`.
- `src/services/mockDb.ts` is the only in-memory store. To integrate Supabase, reimplement each service function against Supabase and replace the store hooks in `hooks/useData.ts` with fetched data.
- Slot generation is a pure function (`computeSlots` in `availabilityService.ts`). Reuse it in an Edge Function so that availability is enforced on the server too.
- `hooks/useAdminAuth.tsx` is a mock. Replace its `login` and `logout` with Supabase Auth.
- Booking creation (`bookingService.create`) produces a `pending` request. Payment is meant to be requested only after approval; the Razorpay order should be created by an Edge Function at that point. Email notifications (Resend) would be triggered by status changes in `bookingService.setStatus`.
- Customers are currently derived from bookings. In Supabase they would be their own table.

## Notes and known limitations

- All client content is **sample content**: biography, testimonials (labelled as samples), contact details, prices and photos. Replace them in `src/config/site.ts`, `src/locales/*` and `src/data/mock/`.
- Photos load from Unsplash URLs (see `SITE.images` in `src/config/site.ts`). If an image fails to load, a soft tinted block is shown instead. Replace them with the client's own photography, or download them into `public/`.
- If an admin edits a built-in service's name or description, the public site shows that text as written in every language. Per-language fields would be needed in the database.
- Admin changes (services, availability, approvals) do affect the public booking page during a session, because both read the same in-memory store.
- Charts are small hand-written SVG components (no chart dependency).

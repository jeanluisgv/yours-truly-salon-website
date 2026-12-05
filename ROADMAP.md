# Roadmap

This plan may change. Stage 1 is the priority: a complete business website that can run on its own indefinitely. Stage 2 adds the complex features one phase at a time, without disrupting what customers already use.

---

# Stage 1: Business website (priority)

The business gets a professional website it can use right away. Customers can learn about the business, see services and prices, view work, and get in touch. There are no accounts, no staff dashboard and no integrations beyond the contact form.

## Phase 0: Lean foundation

**Goal:** the minimum setup needed to build and deploy the customer site. Nothing for later stages is built yet.

- [x] Create the repo, `package.json`, TypeScript config, `.gitignore`
- [x] Set up Vite + React + React Router + Tailwind for the customer site only (`index.html`)
- [x] Create a small Cloudflare Worker (Hono) that serves the site's static files. Starting on a Worker now means later stages add to the same setup instead of moving hosting.
- [x] `wrangler.jsonc` with static assets and the main domain route (no D1/R2 yet)
- [ ] Connect the domain to Cloudflare; connect GitHub for automatic deploys
- [x] Basic shared UI components in `src/ui/` (Button, Input, Section, Card)

**Done when:** a placeholder page is live at yourbusiness.com and every push to GitHub deploys automatically.

## Phase 1: Business website

**Goal:** a complete, polished business website that works on its own.

### Pages

- [ ] Home: hero, short intro, featured services, call to action ("Call or text us to book" for now)
- [ ] Services & pricing: each service with description, duration and price
- [ ] Gallery / portfolio: photos of work
- [ ] About / team: the business story and staff bios
- [ ] Products (showcase only): photos and descriptions, no cart ("Available in store")
- [ ] Hours & location: opening hours, address, embedded map, parking or directions notes
- [ ] Contact: phone, email, social links, contact form
- [ ] FAQ and policies: booking, cancellations, deposits (as they work today)
- [ ] Privacy Policy and Terms

### Content structure

- [ ] Keep services, products, team and hours in structured content files (e.g. `src/content/services.ts`), not hard-coded into pages. In Stage 2 this data moves into the database with minimal page changes.
- [ ] Website images in `src/assets/`, optimized (WebP, correct sizes)

### Functionality

- [ ] Contact form: Zod validation, Turnstile bot protection, rate limiting; sends the message to the business email through Resend (one Worker route)
- [ ] Mobile-first, responsive layout; accessibility basics (contrast, alt text, keyboard navigation)
- [ ] SEO: prerender every page, titles and descriptions, Open Graph tags, `robots.txt`, sitemap, structured data (LocalBusiness: hours, address, phone)
- [ ] Link the site from the Google Business Profile and social accounts
- [ ] Cloudflare Web Analytics

**Done when:** the website is live and fully usable as the business's main site: fast on phones, findable on Google, and the contact form reliably reaches the business. Stage 1 is complete here.

---

# Stage 2: Intricate features

## Phase 2: App foundation

**Goal:** the groundwork shared by all the complex features.

- [ ] Add D1 + Drizzle; move services, products, team and hours from content files into the database (pages read through the API)
- [ ] Add R2 binding
- [ ] Add the staff site: `staff/index.html` entry, staff.yourbusiness.com route, hostname routing in the Worker
- [ ] Two Better Auth instances: customers (open signup, `cust_session`) and staff (no signup, long sessions, `staff_session`); `requireCustomer` / `requireStaff` / `requireAdmin` middleware
- [ ] `scripts/create-staff.ts` for the first admin account
- [ ] Staff PWA shell: manifest, icons, service worker scoped to `/staff/`
- [ ] Staff dashboard pages to edit services, products, team and hours (replacing content-file edits)
- [ ] Customer account pages: sign up, log in, profile
- [ ] Vitest set up; first tests

**Done when:** the public site works exactly as before (now reading from D1), customers can create accounts, staff can log in to their own installable dashboard, and neither type of account can access the other site.

## Phase 3: Scheduling + deposits

**Goal:** online booking with specific employees and manual deposits. Highest-risk phase.

- [ ] Schema: `staff_services`, `staff_hours`, `time_off`, `bookings`, `deposits` (services gain `deposit_required` and `deposit_amount`)
- [ ] Staff schedule management: hours, time off, services per employee
- [ ] `shared/availability.ts`: pure slot calculation with thorough tests (buffers, time off, DST days)
- [ ] `shared/time.ts`: store UTC, display America/Chicago
- [ ] Customer booking flow: service → employee → time → details → SMS opt-in checkbox (unchecked) → submit; replaces "Call or text us to book"
- [ ] Double-booking protection (`db.batch()` overlap check + insert), with concurrency tests
- [ ] Deposits: `pending_deposit` → Zelle instructions + screenshot upload (R2) → staff confirm after checking the bank → `confirmed`; `jobs/deposits.ts` expires unpaid holds
- [ ] Staff calendar: day/week view, cancel, reschedule, no-show/completed
- [ ] Customer "My bookings" with cancellation rules
- [ ] Color consultation form with photo uploads (R2), attached to the booking
- [ ] Confirmation emails via Resend
- [ ] SMS Terms page

**Then:** submit Twilio toll-free verification and Trust Hub registration. The live site now has the SMS opt-in checkbox and SMS Terms page, which reviewers look for.

## Phase 4: Google Calendar sync

- [ ] Business Google account with one calendar per employee, shared to each employee
- [ ] `services/gcal.ts`: events on create/reschedule/cancel; free/busy read-back into availability
- [ ] `jobs/gcal-sync.ts` for periodic re-sync

**Done when:** bookings appear on each employee's phone calendar, and personal blocks remove slots from the booking page.

## Phase 5: Communication

### Texting

- [ ] `conversations`, `messages`, `message_media`; `shared/gsm.ts` `sanitize()` + segment counter
- [ ] `services/sms.ts` with dev mode → Twilio trial → live after verification
- [ ] `twilio-sms` webhook (signature check, MMS to R2, STOP/START/HELP)
- [ ] Staff shared inbox: threads, assignment, sender names, media display
- [ ] Automatic texts: confirmations, reminders, deposit received, consultation link

### Calls

- [ ] Incoming: forward to `BUSINESS_PHONE` → voicemail → R2 → inbox
- [ ] Masked callback: "Call" button → employee's phone → "press 1" → customer sees the business number; claim lock; call log

### Push notifications

- [ ] VAPID keys, `push_subscriptions`, Workers-compatible Web Push; alerts for messages, voicemails, deposits, bookings

**Done when:** customers text and call one business number, staff handle everything from the dashboard, and customers only ever see the business number.

## Phase 6: Waitlist

- [ ] `waitlist` table; "Join waitlist" in the booking flow
- [ ] On cancellation or expired deposit: SMS offer with a `/claim/:token` link; `jobs/waitlist.ts` expires offers and moves down the list
- [ ] Staff waitlist page

## Phase 7: Shop + card payments

- [ ] Turn the Products showcase into a working shop: cart, pickup window
- [ ] Staff product management with image upload (browser resize → R2); `GET /images/*` with caching
- [ ] `shared/pricing.ts` recomputed on the server
- [ ] Square: Web Payments SDK + Payments API, idempotency keys, webhook verification
- [ ] Zelle orders → `awaiting_payment` → staff mark paid
- [ ] Card deposits connected to the Phase 3 deposit page (fee passed on; check surcharge rules first)
- [ ] Staff orders page: paid → ready → picked up, refunds; "ready for pickup" text

## Phase 8: Polish

- [ ] Email receipts, reports (sales, bookings, no-shows, texting usage)
- [ ] Sentry, Playwright end-to-end tests (booking, checkout, inbox, waitlist claim)
- [ ] Security review, `jobs/cleanup.ts` for data retention, optional Cloudflare Access on the staff site
- [ ] README and staff training

---

# How the website evolves

| After | What customers see |
| --- | --- |
| Stage 1 | A complete business website: services, prices, gallery, products, hours, contact form |
| Phase 2 | Same website, plus optional customer accounts |
| Phase 3 | "Book online" replaces "Call or text to book" |
| Phase 5 | Texts and calls go through the business number |
| Phase 6 | Waitlist offers when slots open |
| Phase 7 | Products become purchasable for pickup |

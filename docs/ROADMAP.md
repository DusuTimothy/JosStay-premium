# JosStay — Roadmap

_Last updated: 2026-12-02. This is the working roadmap: what is done, what blocks a "finished product" presentation, and what must happen before real money. Update this file at the end of each session; keep `docs/STATE.md` as the short summary._

Live:
- Client: `https://jos-stay-premium.vercel.app`
- API: `https://josstay-premium.onrender.com`
- Repo head at last audit: `7b4fd90`

---

## Status at a glance

| Area | Status | Notes |
| --- | --- | --- |
| Auth, verification, password reset | Done (provider email untested live) | Brevo delivery not yet proven |
| Booking + Paystack (init/verify/webhook, idempotency, money-safety flags) | Done (live keys/payment untested) | Test mode checked; no controlled live payment yet |
| Guest refund requests + admin review | Done | Manual Paystack refunds only |
| Host payouts Phase 1 (ledger, request, admin manual settlement) | Done (needs live smoke test) | Phase 2 automated transfers deferred |
| Admin under `/account` (reviews/refunds/payouts) | Done | Legacy `/admin/*` redirects |
| PWA installable web app | Done | Not a Play/App Store native app |
| Search map + room-aware availability calendar | Done and verified live | Map markers are area-center offsets, not exact addresses |
| Production data (real listings) | **Not done** | Live API returns 1 published property |
| Demo/prototype copy removal | Done (pending owner details) | Demo strings removed from footer, map, host, help |
| Legal pages (privacy/terms/cookies) | Drafted | Nigeria-specific drafts; needs counsel review + business details — `docs/LEGAL.md` |
| Analytics + cookie consent | Not started | Deferred |
| Automated tests | None | Verification is manual + build/check scripts |

---

## Phase A — Presentation blockers (do first)

Goal: remove anything that makes the live site look unfinished in front of an audience.

### A1. Remove demo/prototype copy (done — confirm owner details)
- [x] Footer on every page: "Prototype uses replaceable sample content" — replaced with legal links and support email.
- [x] Map view: "Sample locations · demo data" — now "Approximate area locations".
- [x] Host page: "Sample host data · verification is simulated in this demo." — replaced with verification copy.
- [x] Help centre: demo payment answer rewritten to match the real full-payment flow.
- [x] Help centre email: `support@josstay.demo` — replaced with `NEXT_PUBLIC_SUPPORT_EMAIL` (default `support@josstay.app`).
- [x] Help centre: env-var helper text removed.
- [x] Checkout, account signup and host signup now link to the legal pages.
- [ ] Owner to confirm real support email and WhatsApp number before presenting.

Decisions needed from owner before launch:
- Real support email address (`NEXT_PUBLIC_SUPPORT_EMAIL`).
- Real support WhatsApp number (`NEXT_PUBLIC_SUPPORT_WHATSAPP_NUMBER`).
- Legal entity name, RC number and registered address (`NEXT_PUBLIC_LEGAL_*`).
- Whether to show "approximate location" on the map or hide the map until real coordinates exist.

### A2. Real inventory (biggest content gap)
- [ ] Produce `db/listings.json` with 5–10 polished Jos listings: real photos, amenities, house rules, prices, descriptions, policies.
- [ ] Add real `latitude`/`longitude` per property (map is otherwise approximate).
- [ ] Dry run: `npm --workspace @josstay/server run db:import-listings -- <file> --dry-run`
- [ ] Import, then `npm --workspace @josstay/server run db:clear-sample -- --yes`
- [ ] Verify `GET /api/properties` shows the new count, amenities, prices, and photos.

Current live data: 1 published property (`Dusu Rayfield Center`), empty amenities, 0 reviews, thin description, no exact coordinates.

### A3. Legal pages (drafted — needs review)
Route these on the client:
- [x] `/privacy`
- [x] `/terms` (includes cancellation/refund policy)
- [x] `/cookies`
- [x] Link them in the footer, help centre, checkout and signup.
- [ ] Confirm business details/entity registration and have a Nigerian-qualified lawyer review — see `docs/LEGAL.md`.
- [ ] Assess NDPA registration/DPO obligations and sign provider DPAs.

### A4. Demonstrable booking state
- [ ] Create one controlled paid booking on a second account.
- [ ] Confirm booked nights are disabled in the property calendar and mobile date sheet for another user.
- [ ] Confirm a date range cannot cross a booked night.
- [ ] Keep the test booking so the calendar can be demonstrated.

Currently the only live listing has 0 unavailable dates, so blocked-date behavior cannot be shown.

### A5. Flight + stay
- [ ] Keep "coming soon" per prior decision.
- [ ] For a "finished product" presentation, either hide the flight CTA or present it explicitly as roadmap. Do not imply it is bookable.

---

## Phase B — Real-money readiness

Goal: safe to take a real payment end to end.

### B1. Email (Brevo)
- [ ] Direct API test.
- [ ] Signup verification email received.
- [ ] Password reset email received.
- [ ] Procedure: `docs/TESTING.md`.

### B2. Paystack
- [ ] Live keys in Render.
- [ ] Live webhook URL configured: `https://josstay-premium.onrender.com/api/payments/paystack/webhook`
- [ ] One controlled live payment, then verify booking state.
- [ ] Manual refund of the full charged amount (`total + payment_fee`) and record reference.
- [ ] Reconciliation check for duplicate/late/mismatched charges (`metadata.requiresRefund`).

### B3. Payouts Phase 1 smoke test
- [ ] Host bank account verification.
- [ ] Request payout → reserve ledger → admin review → manual mark-paid.
- [ ] Cancel/release path.
- [ ] Confirm one-open-request rule and minimum/hold settings.

### B4. Infrastructure and secrets
- [ ] Confirm Render runs latest `main`; start command, `PORT`, `TRUST_PROXY`, `JWT_SECRET`, `CLIENT_ORIGIN` (exact Vercel origin).
- [ ] Apply migrations: `20261124120000_booking_payment_fee.sql`, `20261124130000_host_payouts_phase1.sql`.
- [ ] Decide Redis requirement vs. optional; document outage behavior.
- [ ] Rotate exposed secrets: Cloudinary, Brevo, admin password, DB credentials.
- [ ] Add error monitoring + uptime alerts.
- [ ] Remove harmless logged-out `401` refresh request from browser console before technical demos.

### B5. FAQ content accuracy
- [ ] Fix FAQ answer that says payouts are T+1; actual rule is `check_in + 24h` hold, ₦10,000 minimum, manual settlement.
- [ ] Fix FAQ answer that says "In production, selected stays will offer a part-payment option" — part-payment is not implemented.

---

## Phase C — Polish

- [ ] Register `josstay.com.ng`, connect it to Vercel and create `support@josstay.com.ng` — step-by-step guide in `docs/DOMAIN_AND_SUPPORT.md`.
- [ ] Real-device PWA install test (Android Chrome, iPhone Safari).
- [ ] Confirm Render is not on a sleeping/free instance (cold starts).
- [ ] Add analytics overview (host + admin) — deferred.
- [ ] Cookie consent banner aligned with the cookie policy — deferred.
- [ ] Add automated tests where practical (payment state machine, availability, refund/payout transitions).

---

## Deferred / out of scope (do not build without a new decision)

- Automated Paystack refund API calls — refunds stay manual.
- Automated Paystack host transfers — Phase 2.
- Flight booking — "coming soon" only.
- Separate `/admin` app — admin stays under `/account`.
- Guest service fee — removed; do not reintroduce.
- Host listing delete — user said not to implement.

---

## Locked decisions (reference)

- Admin entry `/account`; tools at `/account/admin/{reviews,refunds,payouts}`; old `/admin/*` redirect.
- Guest price = nightly + cleaning (+ extras) − discounts; no guest service fee.
- Commission: 10% of stay total, deducted from host; Paystack fee is a pass-through line, absorbed only on refunds.
- Refunds return `bookings.total + bookings.payment_fee`.
- Refund lifecycle: `pending_review → approved → refunded`, `pending_review → rejected`, `pending_review → cancelled`.
- Submitting a refund request does not cancel the booking.
- Payout defaults: 10% commission, 24h hold after check-in, ₦10,000 minimum.
- PWA caches static assets only; never caches HTML/API/auth/booking/payment responses.
- Availability is room-aware, 180-day horizon; server double-booking constraint is authoritative.

---

## Verification quick reference

```bash
npm --workspace @josstay/server run db:migrate
npm --workspace @josstay/server run db:verify
npm --workspace @josstay/client run build
node --check apps/server/src/<file>.js     # per changed server file
git diff --check
```

Live smoke checks:
- `GET https://josstay-premium.onrender.com/health` → `backend: "postgres"`, `sampleData: false`
- `GET https://josstay-premium.onrender.com/api/properties?limit=5`
- `GET /api/properties/:slug/availability?roomId=...` → 180 days
- Load `/search` → Map view renders markers, no `Invalid LatLng` error
- Load a property → availability loads, booked nights disabled

---

## Next session order

1. Register `josstay.com.ng` and create `support@josstay.com.ng` (`docs/DOMAIN_AND_SUPPORT.md`).
2. Get owner answers: support WhatsApp number, legal entity details, map policy.
3. Import A2 (real listings) once inventory data exists.
4. Create A4 test booking and verify blocked dates.
5. Send `/privacy`, `/terms`, `/cookies` for Nigerian counsel review (`docs/LEGAL.md`).
6. Then move to Phase B provider verification.

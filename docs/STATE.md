# JosStay — Current State

_Last updated: 2026-11-30. Keep this short; update it at the end of each working session._

## Stack / deploy
- Client: Next.js 14 on Vercel — `https://jos-stay-premium.vercel.app`
- API: Express on Render — `https://josstay-premium.onrender.com`
- Planned canonical domain: `https://josstay.com.ng` with `support@josstay.com.ng`; step-by-step in `docs/DOMAIN_AND_SUPPORT.md`.
- Data: Aiven PostgreSQL (+ optional Redis/Valkey, `rediss://`, TLS CA at `certs/aiven-ca.pem`)
- Production requires `DATA_BACKEND=postgres`; Redis is optional and must not block startup.

## Auth
- JWT access token in memory + HttpOnly rotating refresh cookie; CORS locked to `CLIENT_ORIGIN`.
- Google sign-in (`POST /api/auth/google`) verifies GIS credential; links/creates accounts and marks email verified.
- Email/password signup requires verification before sign-in (`403` `details.code=EMAIL_NOT_VERIFIED`); reset tokens are hashed/single-use and revoke sessions.
- `db:create-user` creates pre-verified accounts (operator action).

## Bookings / payments
- Server-priced bookings; idempotency keys; Paystack init/verify/webhook (HMAC SHA512).
- Guest price = nightly + cleaning (+ extras) − discounts. The 7% guest service fee was removed; the platform earns 10% host commission only.
- Paystack processing fee is passed through to the guest (grossed up, configurable per channel, stored in `bookings.payment_fee`); the platform absorbs it only on refunds, which return the full charged amount.
- Checkout link reuse per booking; unpaid pending bookings expire to `abandoned` after `PAYMENT_PENDING_TTL_MINUTES` (default 30).
- Money safety: amount mismatch, duplicate successful charge, and late success on unavailable dates are recorded as `metadata.requiresRefund=true` instead of silently ignored.
- Property availability is room-aware (`GET /api/properties/:slug/availability?roomId=...`, 180-day horizon); the property calendar disables booked nights and rejects date ranges that cross them. Server-side double-booking checks remain authoritative.
- Guests can create tracked refund requests from **My bookings → Request refund** (`public.refund_requests`, one open request per booking); admins review them under `/account/admin/refunds`. Guests can cancel while pending; admin approval, manual Paystack refund, and refund-reference recording stay separate.
- **Refunds are manual only** — no Paystack refund API calls. Runbook: `docs/REFUND_RUNBOOK.md`.

## Admin
- Single entry point: `/account`. Admin users see the **Admin dashboard** plus a **My account** section.
- Tools: `/account/admin/reviews` (approve/reject/suspend, reviewer audit `reviewed_by`/`reviewed_at`), `/account/admin/refunds` (manual resolve notes, resolver metadata), `/account/admin/payouts` (approve/reject/mark-paid with reviewer/settlement audit).
- Legacy `/admin`, `/admin/reviews`, `/admin/refunds`, `/admin/payouts` redirect into `/account/...`.

## Host payouts
- Phase 1 is implemented: ledger (`host_earnings`), reserve-on-request, verified Paystack-resolved bank account, one open request per host, admin review, and manual mark-paid. See `docs/PAYOUTS.md`.
- Host UI: Payouts tab in `/host/dashboard` (`PayoutsPanel`). Admin UI: `/account/admin/payouts`.
- Commission remains 10% of stay total, deducted from host gross; Paystack processing fee is not commissionable.
- Payout availability defaults to `check_in + 24h` (`PAYOUT_HOLD_HOURS`); minimum request ₦10,000 (`PAYOUT_MIN_AMOUNT`).
- Phase 2 (automated Paystack transfers + transfer webhooks) is deferred. No transfer API is called by the app.

## PWA
- Installable web app: `/manifest.webmanifest`, 192/512 icons, maskable icon, Apple touch icon, standalone display.
- `public/sw.js` caches only same-origin static assets and icons; HTML, `_next/data`, API, auth, booking, payment, refund, and payout responses are never cached.
- Header and mobile menu expose an **Install app** button; Chromium uses `beforeinstallprompt`, iOS/Android fall back to step-by-step instructions.
- Offline mode only shows a retry page; bookings and payments still require internet.

## Client conventions
- Search map markers use a deterministic hash of the property id for demo offsets, so UUID ids no longer produce invalid `LatLng` values.
- Phone inputs accept local Nigerian formats and normalize to `+234` on submit (`apps/client/lib/phone.js`).
- No analytics/tracking scripts and no cookie consent banner yet.

## Legal and content
- `/privacy`, `/terms`, `/cookies` added (NDPA/FCCPA-oriented drafts) and linked from the footer, help centre, checkout, account signup and host signup.
- Business/entity details are env-driven (`NEXT_PUBLIC_LEGAL_*`, `NEXT_PUBLIC_SUPPORT_EMAIL`); review memo and open legal questions in `docs/LEGAL.md`.
- Demo/prototype copy removed from the footer, map, host landing page and help centre. Support email defaults to `support@josstay.app` until configured.

## Useful commands
```bash
npm run dev                                  # client + server
npm --workspace @josstay/client run build    # client build
npm --workspace @josstay/server run db:migrate
npm --workspace @josstay/server run db:import-listings -- <file> --dry-run
npm --workspace @josstay/server run db:clear-sample -- --yes
npm --workspace @josstay/server run db:verify
```
Server scripts that hit the DB may need `DB_FORCE_IPV4=true` in this environment.

## Open work
See `docs/ROADMAP.md` for the ordered plan (presentation blockers → real-money readiness → polish) and `docs/PRODUCTION_READINESS.md` for the full checklist. Current priorities:
1. Run `db:migrate` before/with the next deploy — `20261124120000_booking_payment_fee.sql` (booking queries read `bookings.payment_fee`) and `20261124130000_host_payouts_phase1.sql` (payout ledger/tables). Then confirm Vercel/Render deployed latest `main`; Render start command + `REDIS_URL`/TLS vars.
2. Brevo test (direct API, signup verification, password reset) — procedure in `docs/TESTING.md`.
3. Paystack test-mode checks and controlled live payment — procedure in `docs/TESTING.md`.
4. Rotate exposed secrets (Cloudinary, Brevo, admin password, DB credentials).
5. Real inventory import (`db/listings.json` → dry-run → import → `db:clear-sample`).
6. Demo/placeholder cleanup — visible copy cleaned; host dashboard sample-mode internals remain only as a demo-backend fallback (inactive in production). Legal pages drafted, pending counsel review.
7. Payout Phase 1 smoke test after migration: host bank verification, request/reserve, admin review, manual mark-paid, and cancellation/release. Phase 2 automation remains deferred (`docs/PAYOUTS.md`).
8. Pipeline: analytics overview (host + admin) and cookie consent + cookie policy.

## Notes
- Live audit 2026-12-02: map and availability calendar verified on the deployed site; demo/prototype copy and the fake support email have since been removed; `/privacy`, `/terms`, `/cookies` added and verified locally; live API still returns 1 published property with no exact coordinates. Details in `docs/ROADMAP.md` and `docs/LEGAL.md`.
- DB baseline after last cleanup: demo seed present (10 properties, 20 rooms), 0 real listings.
- No automated test suite; verification is `node --check`, client build, and manual smoke tests.
- Known gap: no `/admin` index (by design now); admin lives under `/account`.

# Legal Documents — Review Memo

_Last updated: 2026-12-02._

This memo records the legal pages added to the client, the business details still to be confirmed, and the Nigerian-law points that need a qualified lawyer’s sign-off before launch.

> These pages are a counsel-style first draft. They are written to be substantively usable, but they are **not a substitute for review by a Nigerian-qualified legal practitioner** admitted to practise, particularly on consumer, data protection and payment matters. Have counsel review before relying on them in a dispute.

## Documents shipped

| Route | File | Covers |
| --- | --- | --- |
| `/privacy` | `apps/client/app/privacy/page.js` | NDPA 2023 duties: lawful bases, data categories, sharing, transfers, retention, rights, breach, NDPC complaints |
| `/terms` | `apps/client/app/terms/page.js` | Marketplace role, bookings, pricing, Paystack pass-through fee, manual refunds, host commission/payouts, liability, governing law |
| `/cookies` | `apps/client/app/cookies/page.js` | Actual cookie/localStorage/service-worker inventory, third-party cookies, controls |
| Shared layout | `apps/client/components/legal/LegalLayout.jsx` | Page shell, TOC, tables, callouts |
| Config | `apps/client/lib/legal.js`, `apps/client/lib/contact.js` | Entity name, registration, address, jurisdiction, support email |

Consent/acceptance points added:
- Checkout checkbox links to Terms and Privacy.
- Account signup states that creating an account accepts Terms and Privacy.
- Host signup links to the host terms (Terms of Service).
- Footer exposes Privacy, Terms and Cookies on every page.
- Help centre links all three policies.

## Business details to confirm (env vars)

Set these in Vercel before launch; the pages fall back to generic values.

```bash
NEXT_PUBLIC_LEGAL_ENTITY_NAME=            # registered company/business name
NEXT_PUBLIC_LEGAL_ENTITY_REGISTRATION=    # RC number, if registered
NEXT_PUBLIC_LEGAL_ADDRESS=                # full registered/business address
NEXT_PUBLIC_LEGAL_JURISDICTION=           # default: Plateau State, Nigeria
NEXT_PUBLIC_SUPPORT_EMAIL=                # default: support@josstay.app
NEXT_PUBLIC_SUPPORT_WHATSAPP_NUMBER=      # default: 2348083658788
```

**Owner decision (2 Dec 2026):** register `josstay.com.ng` and use `support@josstay.com.ng`. Once live, set `NEXT_PUBLIC_SUPPORT_EMAIL=support@josstay.com.ng` and update the legal website URL. Registration guide: `docs/DOMAIN_AND_SUPPORT.md`.

**Do not launch with the fallback email unless `josstay.app` is a domain you control and monitor.** The old `support@josstay.demo` address has been removed.

## Assumptions the drafts rely on

Confirm each one; if any is wrong, the corresponding clause must change.

1. **Merchant/collection model.** JosStay collects guest payment through Paystack and later settles hosts manually. The Terms describe JosStay as facilitating payment, not as the accommodation provider. If Paystack’s merchant structure makes JosStay the merchant of record, the payment, refund and chargeback clauses need adjusting.
2. **Contract counterparty.** The stay contract is described as guest-to-host. If JosStay contracts directly with guests, the liability and cancellation sections need rework.
3. **Commission and fees.** 10% host commission, no guest service fee, Paystack processing fee passed through and absorbed on refunds. Confirmed against `docs/PAYOUTS.md` and current checkout code.
4. **Refund timing.** Refunds are manual and return `bookings.total + bookings.payment_fee`. No fixed statutory refund deadline is promised beyond “several business days” because settlement depends on Paystack/banks.
5. **Payout timing.** Phase 1 manual payouts: 24-hour hold after check-in, ₦10,000 minimum, manual review/settlement. Phase 2 automation is not promised.
6. **Data location.** Providers (Vercel, Render, Aiven, Paystack, Brevo, Cloudinary, Google) may process outside Nigeria. The international-transfer clause assumes appropriate safeguards are in place; confirm the actual mechanisms and sign DPAs.
7. **Cookies.** Only essential cookie plus local storage and service-worker cache are used today. If analytics, pixels or advertising are added, the Cookie Policy and a consent banner are required.
8. **Eligibility.** Platform is 18+. No age verification beyond account declaration; confirm this is acceptable for the risk profile.
9. **Map.** Property map pins are approximate area locations, not exact addresses. The Terms and the map UI now say so.

## Nigerian-law compliance checklist

- [ ] **NDPA registration.** Assess whether JosStay is a “data controller of major importance” under the NDPA 2023 and, if so, register with the Nigeria Data Protection Commission (NDPC).
- [ ] **Data Protection Officer.** Decide whether a DPO is required; if appointed, publish contact details and notify the NDPC.
- [ ] **Records of processing / DPIA.** Keep a record of processing activities and run a DPIA for identity verification, payment fraud checks and any profiling.
- [ ] **Data processing agreements.** Sign DPAs with Paystack, Brevo, Cloudinary, Vercel, Render and Aiven that meet NDPA Article 28-equivalent requirements.
- [ ] **Cross-border transfer mechanism.** Document the basis for each transfer (adequacy decision, standard clauses, or another NDPA mechanism).
- [ ] **Breach response.** Written procedure with NDPC notification and individual notification where risk is likely; test it.
- [ ] **Consumer protection (FCCPA 2018).** Ensure no clause unfairly limits refunds, liability or access to redress; the Terms already preserve non-excludable rights, but counsel should review the liability cap.
- [ ] **Payment/PCI scope.** Confirm Paystack handles card data and that no card data touches JosStay servers or logs; keep the integration in Paystack’s hosted/inline flow.
- [ ] **Tax.** Confirm VAT treatment of the 10% commission and any withholding/tax obligations for host payouts; add tax language if needed.
- [ ] **Corporate details.** Confirm legal entity, RC number, registered address and signatory authority.
- [ ] **Dispute clause.** Confirm whether the chosen forum (Plateau State courts) is enforceable and commercially appropriate; consider arbitration or mediation for cross-state users.
- [ ] **Host authority and tenancy.** Confirm the proof-of-authority requirement is enough to prevent unauthorised subletting; consider a warranty and indemnity specific to tenancy restrictions.
- [ ] **Marketing consent.** Confirm opt-in records and unsubscribe handling meet NDPA and NCC rules.
- [ ] **Accessibility.** Legal pages are plain HTML with headings and tables; run a WCAG spot check before launch.

## Known gaps in the current legal set

- No standalone **Cancellation & Refund Policy** page. The policy is inside Terms section 7 and the Help centre. Consider a dedicated page if support volume grows.
- No **Acceptable Use** or **Host Standards** page; prohibited conduct is inside Terms section 10.
- No **Copyright/DMCA-style takedown** procedure for listing photos.
- No **law enforcement request** policy.
- No **subprocessor list** page. The Privacy Policy names categories, not every vendor.
- No **cookie consent banner** because only essential cookies are used; required if non-essential tracking is added.
- Terms do not yet state a **booking modification fee** or **chargeback** process. Add once operations are defined.

## Change log

- 2026-12-02: Added `/privacy`, `/terms`, `/cookies`; replaced demo support email and prototype copy; added legal links at footer, help, checkout, signup and host signup.

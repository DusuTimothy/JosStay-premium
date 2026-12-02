# JosStay Domain & Support Setup — Simple Guide

_Last updated: 2 December 2026. Status: not started._

This guide takes you from “no domain” to a working `https://josstay.com.ng` website and a real `support@josstay.com.ng` inbox.

You do **not** need to understand DNS to follow this. Every technical term is explained at the end.

---

## The short version

1. Buy **josstay.com.ng** at Whogohost (~₦3,000 first year).
2. Point the domain to Vercel (your website host).
3. Create **support@josstay.com.ng** with Zoho Mail.
4. Update two settings so JosStay uses the new domain.
5. Test everything.

Total time: about **1–2 hours of clicking**, plus waiting for DNS (usually 10 minutes to 2 hours, sometimes up to 48 hours).

---

## What it costs

| Item | First year | Renewal | Notes |
|---|---:|---:|---|
| `josstay.com.ng` at Whogohost | ~₦3,000 | ~₦7,200/year | Price seen 2 Dec 2026; confirm at checkout |
| Zoho Mail | ₦0 if free plan is available | ~₦1,400/month if Lite | One mailbox is enough for Phase 1 |
| **Total** | **~₦3,000–20,000** | **~₦7,200–24,000/year** | Depends on email plan |

Add 7.5% VAT if the registrar charges it.

> **Renewal is the real cost.** Year one is cheap; year two is about ₦7,200. Turn on auto-renew and set a calendar reminder.

---

## Part 1 — Buy the domain

### Before you start

- Use a laptop, not a phone. Registrar dashboards are easier on desktop.
- Have your business details ready (or your personal details if the business is not registered yet).
- Use an email you already check. **Do not** enter `support@josstay.com.ng` yet — that inbox does not exist.

### Steps

- [ ] Open **https://www.whogohost.com/domain-registration**
- [ ] Create an account or log in.
- [ ] Search for **`josstay.com.ng`**.
- [ ] Confirm it shows as available. (It had no DNS records on 2 Dec 2026, so it should be available.)
- [ ] Add it to the cart.
- [ ] Choose **1 year** (you can renew later).
- [ ] Remove any extra add-ons you do not need (site builder, hosting, extra DNS).
- [ ] Fill in the registrant details:
  - **Name:** your registered business name if you have one, otherwise your full name.
  - **Email:** a mailbox you check daily.
  - **Phone:** a number you answer.
  - **Address:** your Jos business address (or a business address you are comfortable being public).
- [ ] Pay by card, bank transfer or USSD.
- [ ] Wait for the confirmation email. Activation is usually minutes, sometimes up to 24 hours.
- [ ] Save the Whogohost login details somewhere safe.

### What to avoid

- Do not buy hosting. Your site is hosted on Vercel; you only need the domain.
- Do not pay for “domain privacy” unless Whogohost specifically recommends it for `.com.ng`. It is usually unnecessary.
- Do not let the registrar auto-add a website builder or email package you did not plan to use.

### If Whogohost gives you trouble

Other NiRA-accredited registrars that sell `.com.ng`:

- DomainKing — `domainking.ng`
- QServers — `qservers.net`
- Web4Africa — `web4africa.com`

Prices may differ slightly. The steps are the same.

---

## Part 2 — Connect the domain to Vercel

You have two options. **Option A is simpler** and is what I recommend.

### Option A — Use Vercel’s nameservers (recommended)

Think of nameservers as the address book that tells the internet where your website lives.

- [ ] In Vercel, open your JosStay project.
- [ ] Go to **Settings → Domains**.
- [ ] Add `josstay.com.ng`.
- [ ] Add `www.josstay.com.ng`.
- [ ] Vercel will show two or more **nameservers** (they look like `ns1.vercel-dns.com`).
- [ ] In Whogohost, open the domain → **Nameservers** / **DNS Settings**.
- [ ] Replace the existing nameservers with the exact ones Vercel shows.
- [ ] Save.
- [ ] Wait. Vercel will automatically issue the SSL certificate (the padlock) once it sees the domain.

### Option B — Keep Whogohost DNS and add records

Use this only if you prefer to manage DNS at Whogohost.

In Whogohost’s DNS editor, add:

| Type | Name / Host | Value | What it does |
|---|---|---|---|
| `A` | `@` | The A record value Vercel shows | Points the main domain to Vercel |
| `CNAME` | `www` | The CNAME value Vercel shows | Points `www` to Vercel |

Vercel shows the exact values in **Settings → Domains**. Historically these have been `76.76.21.21` and `cname.vercel-dns.com`, but **use whatever your dashboard shows** — Vercel occasionally changes them.

### Important

- Do **not** delete the old `jos-stay-premium.vercel.app` domain until the new domain works.
- In Vercel, set `josstay.com.ng` as the **primary** domain and redirect `www` to it (or the other way round, but pick one).
- Keep the old Vercel URL redirecting to the new domain for at least a month, so old links and emails still work.

---

## Part 3 — Create `support@josstay.com.ng`

Use **Zoho Mail**. It is the cheapest reliable option for a custom domain.

### Steps

- [ ] Go to **https://www.zoho.com/mail/** and create an account.
- [ ] Choose “Add a domain” and enter `josstay.com.ng`.
- [ ] Zoho will give you a **TXT record** to prove you own the domain. Add it in Vercel DNS or Whogohost DNS.
- [ ] Verify the domain in Zoho.
- [ ] Add Zoho’s **MX records** (mail routing):

| Type | Name | Value | Priority | What it does |
|---|---|---|---|---|
| `MX` | `@` | `mx.zoho.com` | 10 | Receives email |
| `MX` | `@` | `mx2.zoho.com` | 20 | Backup mail server |
| `MX` | `@` | `mx3.zoho.com` | 50 | Backup mail server |

> If Zoho gives you different values (for example `mx.zoho.eu`), use exactly what Zoho shows.

- [ ] Add the **SPF** record Zoho gives you. It usually looks like:

| Type | Name | Value |
|---|---|---|
| `TXT` | `@` | `v=spf1 include:zoho.com ~all` |

- [ ] Add the **DKIM** record Zoho gives you. This proves your emails are really from you and helps them avoid spam.
- [ ] Create the mailbox `support@josstay.com.ng`.
- [ ] Send a test email from your personal account to `support@josstay.com.ng`.
- [ ] Reply from `support@josstay.com.ng` to your personal account.

### If Zoho’s free plan is unavailable

Use **Zoho Mail Lite** (~$1/user/month) or **Google Workspace** (~$7.20/user/month). Both work. Zoho is cheaper for one mailbox.

---

## Part 4 — Tell JosStay about the new domain

This is the step most people forget. The website code has settings that still point to the old Vercel URL.

### In Vercel (client settings)

- [ ] Open the JosStay client project → **Settings → Environment Variables**.
- [ ] Set:

```bash
NEXT_PUBLIC_SUPPORT_EMAIL=support@josstay.com.ng
```

- [ ] If these exist, update them too:

```bash
NEXT_PUBLIC_LEGAL_WEBSITE=https://josstay.com.ng
NEXT_PUBLIC_SITE_URL=https://josstay.com.ng
```

- [ ] Redeploy the client after changing any `NEXT_PUBLIC_*` value. These values are baked into the build, so a normal code deploy is not enough.

### In Render (API settings)

- [ ] Open the JosStay API service → **Environment**.
- [ ] Set:

```bash
CLIENT_ORIGIN=https://josstay.com.ng,https://www.josstay.com.ng
```

- [ ] Save and let Render redeploy.

**Why this matters:** verification and password-reset emails build their links from `CLIENT_ORIGIN`. If it is wrong, users click a link to the old domain or get an error.

### In Google Cloud Console (only if Google sign-in is enabled)

- [ ] Open the OAuth client used by JosStay.
- [ ] Under **Authorized JavaScript origins**, add:
  - `https://josstay.com.ng`
  - `https://www.josstay.com.ng`
- [ ] Save.

Without this, “Continue with Google” fails on the new domain.

### In Paystack (only if callback URLs are configured)

- [ ] Add `https://josstay.com.ng` and `https://www.josstay.com.ng` wherever Paystack asks for allowed callback/origin URLs.
- [ ] Keep the existing Render webhook URL unchanged: `https://josstay-premium.onrender.com/api/payments/paystack/webhook`

### In the code (I can do this for you)

Once you confirm the domain is live, these defaults should be updated:

- `apps/client/lib/contact.js` — fallback support email.
- `apps/client/lib/legal.js` — legal website URL and fallback address.
- `docs/STATE.md` and `docs/ROADMAP.md` — canonical URL.
- Any docs that still mention `jos-stay-premium.vercel.app`.

---

## Part 5 — Test everything

Do these in order. Do not skip the email tests.

### Website

- [ ] `https://josstay.com.ng` loads the homepage.
- [ ] `https://www.josstay.com.ng` also works, or redirects to the non-www version.
- [ ] The browser shows a padlock (valid SSL).
- [ ] `/search`, `/help`, `/privacy`, `/terms`, `/cookies` all load.
- [ ] The footer shows `support@josstay.com.ng`.
- [ ] The old `jos-stay-premium.vercel.app` link redirects to the new domain.

### Accounts

- [ ] Create a test account with a real email you can open.
- [ ] The verification email arrives and the link goes to `https://josstay.com.ng/...`, not the old URL.
- [ ] Password reset email arrives and the link works.
- [ ] Google sign-in works (if enabled).
- [ ] Log out and log back in.

### Booking and payment

- [ ] Search and open a property.
- [ ] Start a test booking.
- [ ] Paystack checkout opens.
- [ ] After payment, you return to `https://josstay.com.ng/confirmation/...`.
- [ ] Receipt/confirmation email arrives.

### Email deliverability

- [ ] Send from Gmail → `support@josstay.com.ng`; it arrives.
- [ ] Reply from `support@josstay.com.ng` → Gmail; it arrives, not in spam.
- [ ] Check the email headers show SPF and DKIM pass (Zoho shows this in the message details).

### Mobile / PWA

- [ ] Open the site on your phone.
- [ ] “Install app” still works.
- [ ] If you installed the old PWA, uninstall and reinstall from the new domain.

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| “This site can’t be reached” | DNS not propagated yet | Wait 1–2 hours; up to 48 hours. Check nameservers are saved correctly. |
| “Not secure” / no padlock | SSL still issuing | Wait 10–30 minutes after DNS resolves. Check Vercel domain status. |
| Vercel shows “Invalid Configuration” | Wrong A/CNAME or wrong project | Copy the exact values Vercel shows; make sure the domain is added to the right project. |
| `www` works but main domain doesn’t (or vice versa) | One record missing | Add both domains in Vercel and both DNS records. |
| Email not arriving | MX records missing or wrong | Recheck MX values and priority; wait 30 minutes. |
| Email goes to spam | SPF/DKIM missing | Add both records exactly as Zoho shows; wait, then retest. |
| Verification link goes to old domain | `CLIENT_ORIGIN` not updated | Update Render `CLIENT_ORIGIN`, redeploy, request a new email. |
| Google sign-in fails | New origin not authorised | Add the new domain in Google Cloud Console. |
| Payment redirect fails | Paystack callback not updated | Add the new domain to Paystack allowed URLs. |
| “Domain already registered” | Someone bought it, or typo | Check the spelling; check WHOIS; choose a backup name. |

---

## Words explained

| Term | Plain meaning |
|---|---|
| **Registrar** | The shop where you buy and renew a domain (Whogohost). |
| **DNS** | The internet’s address book. It turns a name into a server. |
| **Nameserver** | The server that holds your DNS records. Vercel can hold them for you. |
| **A record** | Tells the domain which IP address the website lives on. |
| **CNAME** | An alias; commonly used so `www` points to the same place as the main domain. |
| **MX record** | Tells the internet where to deliver email for your domain. |
| **TXT record** | A small text note used to prove ownership or improve email trust. |
| **SPF** | A list of servers allowed to send email as your domain. |
| **DKIM** | A cryptographic signature that proves an email really came from you. |
| **Propagation** | The waiting time while DNS changes spread across the internet. |
| **SSL / padlock** | The certificate that makes `https://` secure. Vercel issues it automatically. |
| **WHOIS** | The public record of who owns a domain. Keep it accurate. |

---

## One-page checklist

- [ ] Buy `josstay.com.ng` at Whogohost.
- [ ] Add the domain in Vercel.
- [ ] Point nameservers to Vercel (or add A/CNAME records).
- [ ] Wait for the padlock.
- [ ] Create `support@josstay.com.ng` in Zoho.
- [ ] Add TXT, MX, SPF and DKIM records.
- [ ] Test send and receive.
- [ ] Set `NEXT_PUBLIC_SUPPORT_EMAIL` in Vercel.
- [ ] Set `CLIENT_ORIGIN` in Render.
- [ ] Add the new domain to Google sign-in and Paystack.
- [ ] Redeploy Vercel and Render.
- [ ] Test signup, verification, reset, booking and payment.
- [ ] Keep the old Vercel URL redirecting.

---

## Support model after the domain is live

Publish one consistent set of details everywhere:

| Channel | Details | Use for |
|---|---|---|
| WhatsApp | One dedicated business number | Fastest guest/host questions |
| Email | `support@josstay.com.ng` | Refunds, payouts, privacy, complaints |
| Help centre | `/help` | Repeat questions and policies |

Recommended promise:

- First reply within **2 business hours** on WhatsApp.
- First reply within **1 business day** on email.
- Urgent check-in/payment issues within **30 minutes during support hours**.
- Hours: **8:00 AM – 10:00 PM WAT, daily**.

Never ask for card numbers, CVV, OTPs, passwords or bank credentials on WhatsApp.

---

## What to send me when it is done

Send:

1. Confirmation that `https://josstay.com.ng` loads with a padlock.
2. Confirmation that `support@josstay.com.ng` can send and receive.
3. Whether you used Vercel nameservers or Whogohost DNS.

Then I will update the code defaults, legal website URL, docs and final env checklist.

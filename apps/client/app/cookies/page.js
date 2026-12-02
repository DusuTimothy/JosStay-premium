import Link from "next/link";
import {
  LegalCallout,
  LegalList,
  LegalPage,
  LegalSection,
  LegalTable,
} from "@/components/legal/LegalLayout";
import { LEGAL_CONTACT_EMAIL } from "@/lib/legal";

export const metadata = {
  title: "Cookie Policy — JosStay",
  description:
    "The cookies and browser storage JosStay uses, why we use them, and how to control them.",
};

const sections = [
  { id: "what", title: "1. What cookies and similar technologies are" },
  { id: "approach", title: "2. Our approach" },
  { id: "essential", title: "3. Essential cookies and storage" },
  { id: "third-party", title: "4. Third-party cookies" },
  { id: "analytics", title: "5. Analytics and advertising" },
  { id: "manage", title: "6. How to manage cookies" },
  { id: "changes", title: "7. Changes and contact" },
];

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="This policy explains the cookies and browser storage JosStay uses, what they do, and how you can control them. It should be read with our Privacy Policy."
      sections={sections}
    >
      <LegalCallout>
        JosStay currently uses only essential cookies and local storage needed to
        sign you in, remember your currency and keep an unfinished booking. We do
        not use advertising cookies or third-party analytics.
      </LegalCallout>

      <LegalSection id="what" title="1. What cookies and similar technologies are">
        <p>
          Cookies are small text files placed on your device by a website. They
          can be session cookies, which disappear when you close the browser, or
          persistent cookies, which remain for a set period. We also use browser
          local storage and service-worker caches, which work in a similar way
          but are not sent with every request.
        </p>
        <p>
          Cookies can be first-party (set by JosStay) or third-party (set by
          another service you interact with through our site).
        </p>
      </LegalSection>

      <LegalSection id="approach" title="2. Our approach">
        <p>
          We keep tracking to a minimum. The items below are either strictly
          necessary to provide a service you requested, or functional
          preferences. Because we do not currently use non-essential analytics or
          advertising cookies, we do not show a cookie consent banner. If we add
          non-essential cookies, we will ask for consent first and update this
          policy.
        </p>
      </LegalSection>

      <LegalSection id="essential" title="3. Essential cookies and storage">
        <LegalTable
          head={["Name", "Type", "Purpose", "Duration"]}
          rows={[
            [
              "josstay_refresh",
              "First-party cookie (HttpOnly, Secure, SameSite=None in production)",
              "Holds a rotating refresh token so you stay signed in securely. JavaScript cannot read it; it is only sent to the API authentication paths.",
              "Set by the server for the refresh-token lifetime, then renewed on rotation. Cleared when you log out.",
            ],
            [
              "josstay-currency",
              "Local storage",
              "Remembers whether you prefer to view prices in NGN or another supported display currency.",
              "Until you clear browser storage.",
            ],
            [
              "josstay-draft",
              "Local storage",
              "Keeps an unfinished booking draft so you do not lose your dates and guest details if you navigate away.",
              "Until you complete or clear the draft, or clear browser storage.",
            ],
            [
              "JosStay service worker cache",
              "Cache Storage",
              "Stores static assets such as icons and styles so the installed app opens faster and can show an offline retry page. It does not cache bookings, payments, auth or API responses.",
              "Until the cache is updated or cleared.",
            ],
          ]}
        />
        <p>
          These items are essential to login, checkout or a preference you chose.
          Blocking them may prevent you from signing in or completing a booking.
        </p>
      </LegalSection>

      <LegalSection id="third-party" title="4. Third-party cookies">
        <p>
          Some third parties may set cookies or similar identifiers when you
          choose to use their features:
        </p>
        <LegalList
          items={[
            "Paystack: when you open checkout or make a payment, Paystack may set cookies or use device signals to process the payment, prevent fraud and meet legal obligations.",
            "Google: if you choose “Continue with Google”, Google Identity Services may set cookies as part of the sign-in flow.",
            "Our infrastructure providers: our hosting and content delivery providers may process request logs and set strictly necessary operational cookies.",
          ]}
        />
        <p>
          These providers control their own cookies. Please read their privacy and
          cookie policies for details.
        </p>
      </LegalSection>

      <LegalSection id="analytics" title="5. Analytics and advertising">
        <p>
          We do not currently run third-party advertising, remarketing or
          analytics cookies. We use server-side logs to monitor reliability and
          security; those logs may include IP address and request metadata, as
          described in our{" "}
          <Link href="/privacy" className="font-medium text-plum-700 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <p>
          If we introduce analytics or advertising tools, we will update this
          policy, request consent where required, and give you a way to opt out.
        </p>
      </LegalSection>

      <LegalSection id="manage" title="6. How to manage cookies">
        <p>You can control cookies and storage in several ways:</p>
        <LegalList
          items={[
            "Use your browser settings to view, block or delete cookies and site data. The help pages for Chrome, Safari, Firefox and Edge explain how.",
            "Use a private or incognito window to avoid persistent storage after you close it.",
            "Clear the JosStay site data in your browser to remove local storage and the service-worker cache.",
            "Log out of JosStay to clear the refresh cookie immediately.",
          ]}
        />
        <p>
          If you block the essential refresh cookie, you may be signed out
          repeatedly and unable to complete checkout. Clearing the service-worker
          cache may make the installed app slower on the next launch.
        </p>
        <p>
          We do not currently respond to “Do Not Track” signals because we do not
          track you across sites. If that changes, we will update this policy.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="7. Changes and contact">
        <p>
          We may update this policy when our use of cookies changes. We will post
          the new version with a revised “last updated” date. Material changes
          will be communicated by email or on the platform where appropriate.
        </p>
        <p>
          Questions about cookies can be sent to{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="font-medium text-plum-700 hover:underline"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}

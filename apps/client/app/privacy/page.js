import Link from "next/link";
import {
  LegalCallout,
  LegalList,
  LegalPage,
  LegalSection,
  LegalTable,
} from "@/components/legal/LegalLayout";
import {
  LEGAL_ADDRESS,
  LEGAL_CONTACT_EMAIL,
  LEGAL_ENTITY_NAME,
  LEGAL_WEBSITE,
  entityLine,
} from "@/lib/legal";

export const metadata = {
  title: "Privacy Policy — JosStay",
  description:
    "How JosStay collects, uses, shares and protects personal data under the Nigeria Data Protection Act 2023.",
};

const sections = [
  { id: "who-we-are", title: "1. Who we are" },
  { id: "scope", title: "2. Scope of this policy" },
  { id: "collect", title: "3. Information we collect" },
  { id: "use", title: "4. How and why we use information" },
  { id: "share", title: "5. Who we share information with" },
  { id: "transfers", title: "6. International transfers" },
  { id: "retention", title: "7. How long we keep information" },
  { id: "security", title: "8. How we protect information" },
  { id: "rights", title: "9. Your rights" },
  { id: "cookies", title: "10. Cookies and similar technologies" },
  { id: "marketing", title: "11. Marketing" },
  { id: "children", title: "12. Children" },
  { id: "changes", title: "13. Changes to this policy" },
  { id: "contact", title: "14. Contact and complaints" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This policy explains how ${LEGAL_ENTITY_NAME} collects, uses, shares and protects personal data when you use our website, apps and booking services. It is written to meet the Nigeria Data Protection Act 2023 (NDPA) and applies to guests, hosts and visitors.`}
      sections={sections}
    >
      <LegalCallout>
        In short: we collect only what we need to run bookings and payments, we
        never store your full card details, we share booking information with
        the host you book and with Paystack to process payment, and you can ask
        us to access, correct or delete your data.
      </LegalCallout>

      <LegalSection id="who-we-are" title="1. Who we are">
        <p>
          {entityLine()} (“JosStay”, “we”, “us” or “our”) is the data controller
          responsible for personal data processed through the JosStay platform.
        </p>
        <p>
          Registered or business address: {LEGAL_ADDRESS}. Website:{" "}
          <a href={LEGAL_WEBSITE} className="font-medium text-plum-700 hover:underline">
            {LEGAL_WEBSITE}
          </a>
          . Privacy contact:{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="font-medium text-plum-700 hover:underline"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>
          .
        </p>
        <p>
          Where we process data on behalf of a host, or where a host processes
          guest data independently, that host may also be a data controller for
          the limited information needed to deliver the stay. Hosts are required
          to handle guest data lawfully and only for the booking.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="2. Scope of this policy">
        <p>
          This policy covers personal data we process when you browse JosStay,
          create an account, list a property, make or receive a booking, make a
          payment, request a refund or payout, contact support, or install our
          progressive web app.
        </p>
        <p>
          It does not cover third-party websites or services that we link to,
          including Paystack checkout, Google sign-in, Cloudinary image hosting
          and any host’s own systems. Those services have their own privacy
          policies.
        </p>
      </LegalSection>

      <LegalSection id="collect" title="3. Information we collect">
        <p>We collect the following categories of information:</p>
        <LegalTable
          head={["Category", "Examples", "Source"]}
          rows={[
            [
              "Account details",
              "Name, email address, phone number, password hash, profile photo, account role (guest, host, admin).",
              "You, or Google if you sign in with Google.",
            ],
            [
              "Identity and verification",
              "Government-issued ID, proof of ownership or authority to list, selfie or liveness check where required, verification status.",
              "You or your host, uploaded through the platform.",
            ],
            [
              "Booking details",
              "Property, room, dates, guest count, special requests, booking reference, cancellation and refund history.",
              "You, the host, and our booking system.",
            ],
            [
              "Payment details",
              "Transaction reference, amount, currency, payment channel, Paystack status, refund reference. We do not receive or store your full card number, CVV or bank credentials.",
              "You and Paystack.",
            ],
            [
              "Host payout details",
              "Bank name, account number, account name, Paystack recipient code, payout requests and settlement notes.",
              "You and Paystack.",
            ],
            [
              "Communications",
              "Messages to support, refund or payout notes, complaints and responses.",
              "You and our team.",
            ],
            [
              "Technical and usage data",
              "IP address, device and browser type, approximate location derived from IP, pages viewed, referral source, error logs and security events.",
              "Automatically when you use the platform.",
            ],
            [
              "Cookie and local storage data",
              "Session refresh cookie, currency preference, unfinished booking draft. See our Cookie Policy.",
              "Automatically when you use the platform.",
            ],
          ]}
        />
        <p>
          We do not intentionally collect sensitive categories such as health
          data, religious beliefs or biometric data, except where an identity
          document you upload happens to contain such information. Please redact
          anything not required for verification.
        </p>
      </LegalSection>

      <LegalSection id="use" title="4. How and why we use information">
        <p>
          Under the NDPA we must have a lawful basis for each use. The table
          below summarises our purposes and bases.
        </p>
        <LegalTable
          head={["Purpose", "Lawful basis"]}
          rows={[
            [
              "Create and manage your account, authenticate you and keep sessions secure.",
              "Performance of a contract; legitimate interests in security.",
            ],
            [
              "Process bookings, send confirmations and receipts, and coordinate with hosts.",
              "Performance of a contract.",
            ],
            [
              "Process payments, refunds and host payouts through Paystack.",
              "Performance of a contract; legal obligations (tax and financial records).",
            ],
            [
              "Verify hosts and listings, prevent fraud, and enforce our Terms.",
              "Legitimate interests; legal obligations; consent where required.",
            ],
            [
              "Respond to support requests, complaints and refund reviews.",
              "Performance of a contract; legitimate interests.",
            ],
            [
              "Send service messages such as verification, password reset and booking updates.",
              "Performance of a contract; legal obligations.",
            ],
            [
              "Send marketing about JosStay where permitted.",
              "Consent, or legitimate interests where the law allows, with an easy opt-out.",
            ],
            [
              "Monitor reliability, debug errors and improve the product.",
              "Legitimate interests in operating and improving the service.",
            ],
            [
              "Comply with lawful requests from regulators, courts or law enforcement.",
              "Legal obligation.",
            ],
          ]}
        />
        <p>
          Where we rely on consent, you may withdraw it at any time. Withdrawal
          does not affect processing already carried out, and it may mean we can
          no longer provide a feature that depends on that consent.
        </p>
      </LegalSection>

      <LegalSection id="share" title="5. Who we share information with">
        <p>We share personal data only as needed for the purposes above:</p>
        <LegalList
          items={[
            "Hosts: your name, contact details, guest count, dates and any requests you submit, so they can prepare for and manage your stay. Hosts must not use this information for unrelated marketing.",
            "Payment providers: Paystack processes card, bank transfer and USSD payments, refunds and host settlements. Paystack receives the information needed to process the transaction and manage fraud risk.",
            "Email and messaging providers: our transactional email provider receives your email address and the content needed to deliver verification, reset and booking emails.",
            "Media and document storage: our image and document provider stores listing photos and verification documents you upload.",
            "Hosting and infrastructure: our web host, API host and database provider process data on our instructions under contract.",
            "Professional advisers: lawyers, accountants and auditors where necessary, under confidentiality obligations.",
            "Authorities: regulators, courts or law enforcement where we are legally required or where disclosure is necessary to protect rights, safety or the integrity of the platform.",
            "Business transfers: a buyer or successor in the event of a merger, acquisition or sale of assets, subject to equivalent protections.",
          ]}
        />
        <p>
          We do not sell personal data. We do not share your full card details
          because we never receive them.
        </p>
      </LegalSection>

      <LegalSection id="transfers" title="6. International transfers">
        <p>
          Some of our service providers process data outside Nigeria. Where we
          transfer personal data out of Nigeria, we rely on an adequacy
          decision, appropriate safeguards such as standard contractual clauses,
          or another lawful transfer mechanism under the NDPA. You may contact
          us for more information about the safeguards used for a particular
          transfer.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="7. How long we keep information">
        <p>
          We keep personal data only for as long as needed for the purpose it
          was collected, then delete or anonymise it. Typical periods are:
        </p>
        <LegalList
          items={[
            "Account and profile data: while your account is active, then up to 12 months after closure unless a legal hold applies.",
            "Booking, payment, refund and payout records: up to 7 years where required for tax, accounting, fraud prevention and dispute resolution.",
            "Identity and verification documents: for the life of the host relationship and a reasonable period afterwards, then deleted or archived securely.",
            "Support conversations: up to 3 years from the last interaction.",
            "Security and server logs: typically 30 to 180 days, unless needed to investigate an incident.",
            "Marketing preferences: until you opt out, plus a short suppression record so we do not contact you again.",
          ]}
        />
        <p>
          Where we cannot delete data immediately because it is in a backup, we
          isolate it and delete it when the backup cycle completes.
        </p>
      </LegalSection>

      <LegalSection id="security" title="8. How we protect information">
        <p>
          We use administrative, technical and organisational safeguards,
          including encrypted connections (HTTPS), hashed passwords, hashed and
          single-use reset tokens, HTTP-only refresh cookies, access controls,
          least-privilege database roles, signed payment webhooks, and audit
          trails for admin actions.
        </p>
        <p>
          No system is completely secure. If a personal data breach occurs that
          is likely to result in a risk to your rights, we will notify the
          Nigeria Data Protection Commission and affected individuals as
          required by the NDPA.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="9. Your rights">
        <p>Subject to legal limits, you have the right to:</p>
        <LegalList
          items={[
            "Be informed about how your data is used.",
            "Access the personal data we hold about you and receive a copy.",
            "Correct inaccurate or incomplete data.",
            "Request deletion of data we no longer need or are not legally required to keep.",
            "Restrict or object to certain processing, including direct marketing.",
            "Receive your data in a structured, commonly used, machine-readable format and request transfer where technically feasible.",
            "Withdraw consent where processing is based on consent.",
            "Lodge a complaint with the Nigeria Data Protection Commission.",
          ]}
        />
        <p>
          To exercise a right, email{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="font-medium text-plum-700 hover:underline"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>{" "}
          from the address linked to your account. We may need to verify your
          identity before acting. We aim to respond within 30 days, or within any
          shorter period required by law. If we cannot comply, we will explain
          why.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="10. Cookies and similar technologies">
        <p>
          We use a small number of essential cookies and browser storage to keep
          you signed in and remember basic preferences. We do not currently use
          advertising cookies or third-party analytics. Read our{" "}
          <Link href="/cookies" className="font-medium text-plum-700 hover:underline">
            Cookie Policy
          </Link>{" "}
          for the specific items and how to control them.
        </p>
      </LegalSection>

      <LegalSection id="marketing" title="11. Marketing">
        <p>
          We may send you product updates or offers where you have opted in or
          where the law permits soft opt-in marketing to existing customers. You
          can opt out at any time using the unsubscribe link in the message or by
          contacting us. We still send essential service messages, such as
          verification, password reset and booking confirmations.
        </p>
      </LegalSection>

      <LegalSection id="children" title="12. Children">
        <p>
          JosStay is for adults aged 18 and over. We do not knowingly collect
          personal data from children. If you believe a child has provided data,
          contact us and we will delete it. Guests under 18 may stay only as part
          of a booking made and supervised by a responsible adult, in line with
          the property’s rules.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="13. Changes to this policy">
        <p>
          We may update this policy to reflect changes in the law or our
          services. We will post the new version with a revised “last updated”
          date and, for material changes, give reasonable notice by email or on
          the platform before the change takes effect.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="14. Contact and complaints">
        <p>
          Questions, requests or complaints about privacy can be sent to{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="font-medium text-plum-700 hover:underline"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>
          . We will try to resolve the issue promptly.
        </p>
        <p>
          If you are not satisfied, you may complain to the Nigeria Data
          Protection Commission (NDPC) at{" "}
          <a
            href="https://ndpc.gov.ng"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-plum-700 hover:underline"
          >
            ndpc.gov.ng
          </a>
          . You can also seek a remedy in court.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

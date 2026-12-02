import Link from "next/link";
import {
  LegalCallout,
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/legal/LegalLayout";
import {
  LEGAL_ADDRESS,
  LEGAL_CONTACT_EMAIL,
  LEGAL_ENTITY_NAME,
  LEGAL_JURISDICTION,
  entityLine,
} from "@/lib/legal";

export const metadata = {
  title: "Terms of Service — JosStay",
  description:
    "The terms that govern guest bookings, host listings, payments, refunds and payouts on JosStay.",
};

const sections = [
  { id: "agreement", title: "1. Agreement to these terms" },
  { id: "definitions", title: "2. Definitions" },
  { id: "eligibility", title: "3. Eligibility and accounts" },
  { id: "role", title: "4. Our role" },
  { id: "bookings", title: "5. Bookings" },
  { id: "pricing", title: "6. Prices, fees and payment" },
  { id: "cancellation", title: "7. Cancellations, changes and refunds" },
  { id: "hosts", title: "8. Host terms" },
  { id: "guests", title: "9. Guest terms" },
  { id: "conduct", title: "10. Prohibited conduct" },
  { id: "verification", title: "11. Verification and disclaimers" },
  { id: "liability", title: "12. Limitation of liability" },
  { id: "indemnity", title: "13. Indemnity" },
  { id: "termination", title: "14. Suspension and termination" },
  { id: "ip", title: "15. Intellectual property" },
  { id: "third-parties", title: "16. Third-party services" },
  { id: "disputes", title: "17. Disputes and governing law" },
  { id: "changes", title: "18. Changes to these terms" },
  { id: "contact", title: "19. Contact" },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These terms govern your use of ${LEGAL_ENTITY_NAME} and any booking, listing, payment, refund or payout made through it. By using JosStay, you agree to these terms. If you do not agree, do not use the platform.`}
      sections={sections}
    >
      <LegalCallout>
        Key points: JosStay is a booking platform, not the property owner. The
        stay contract is between you and the host. Guests pay the nightly price,
        cleaning and extras shown at checkout, plus the disclosed Paystack
        processing fee; there is no guest service fee. Refunds are reviewed
        manually and, when approved, return the full amount charged. Hosts pay a
        10% commission.
      </LegalCallout>

      <LegalSection id="agreement" title="1. Agreement to these terms">
        <p>
          These Terms of Service (“Terms”) form a binding agreement between you
          and {entityLine()} (“JosStay”, “we”, “us” or “our”). They apply
          together with our{" "}
          <Link href="/privacy" className="font-medium text-plum-700 hover:underline">
            Privacy Policy
          </Link>
          ,{" "}
          <Link href="/cookies" className="font-medium text-plum-700 hover:underline">
            Cookie Policy
          </Link>{" "}
          and any property-specific rules shown on a listing or at checkout.
        </p>
        <p>
          If you use JosStay for a business, you confirm that you have authority
          to bind that business to these Terms.
        </p>
      </LegalSection>

      <LegalSection id="definitions" title="2. Definitions">
        <LegalList
          items={[
            "“Guest” means a person who searches for, books or stays at a property.",
            "“Host” means a person or business that lists a property or room on JosStay.",
            "“Property” means the accommodation listed by a host, including a hotel, apartment, shortlet or guest house.",
            "“Booking” means a confirmed reservation of a property for specific dates.",
            "“Platform” means the JosStay website, progressive web app, APIs and related services.",
            "“Payment Provider” means Paystack or another provider we use to process payments.",
          ]}
        />
      </LegalSection>

      <LegalSection id="eligibility" title="3. Eligibility and accounts">
        <LegalList
          items={[
            "You must be at least 18 years old and legally able to enter into contracts.",
            "You must provide accurate, current information and keep it up to date.",
            "You are responsible for activity under your account and for keeping your password and devices secure.",
            "You must tell us promptly if you suspect unauthorised access or fraud.",
            "We may refuse, suspend or close an account where we reasonably believe these Terms have been breached, fraud is involved, or the law requires it.",
          ]}
        />
      </LegalSection>

      <LegalSection id="role" title="4. Our role">
        <p>
          JosStay operates an online marketplace that connects guests with hosts.
          We are not the owner, operator, manager or agent of any property, and we
          do not provide the accommodation itself. The contract for the stay is
          between the guest and the host.
        </p>
        <p>
          We facilitate discovery, booking records, payment collection through
          the Payment Provider, refund coordination and host settlement. We may
          also help resolve disputes, but we are not a party to the stay contract
          except where these Terms say otherwise.
        </p>
        <p>
          Hosts are independent businesses. They set their own prices,
          availability, house rules and cancellation policy, subject to these
          Terms and applicable law.
        </p>
      </LegalSection>

      <LegalSection id="bookings" title="5. Bookings">
        <LegalList
          items={[
            "A booking is confirmed only when payment is successfully authorised (or the applicable payment method is confirmed) and you receive a booking confirmation with a reference.",
            "Availability shown on the platform is indicative until a booking is confirmed. We use server-side checks and database constraints to prevent double bookings, but errors can occur.",
            "You must provide accurate guest details, including the correct number of guests. A host may refuse entry or charge an additional fee for undeclared guests, subject to the listing rules and applicable law.",
            "Special requests are not guaranteed unless the host confirms them in writing.",
            "You must comply with the property’s house rules, check-in and check-out times, and any lawful security requirements.",
            "If a booking cannot be honoured because of a host cancellation or a material listing error, we will help you rebook or refund the amount charged, in line with section 7.",
          ]}
        />
      </LegalSection>

      <LegalSection id="pricing" title="6. Prices, fees and payment">
        <p>
          The price shown at checkout is the total you pay for the stay. It is
          made up of:
        </p>
        <LegalList
          items={[
            "the nightly rate multiplied by the number of nights;",
            "cleaning fees and any extras selected;",
            "less any discounts or promotions applied; and",
            "the Paystack processing fee, shown as a separate pass-through line where applicable.",
          ]}
        />
        <p>
          <strong className="font-semibold text-ink">No guest service fee.</strong>{" "}
          JosStay does not add a guest service fee to the stay price. Our revenue
          comes from a commission charged to hosts.
        </p>
        <p>
          <strong className="font-semibold text-ink">Processing fee.</strong> The
          Payment Provider charges a fee to process a transaction. We disclose
          that fee at checkout and include it in the amount charged. The fee is
          calculated by the Payment Provider’s rates and may vary by payment
          channel. When a refund is approved, we return the full amount charged,
          including the processing fee, and JosStay absorbs the processing fee.
        </p>
        <p>
          All amounts are in Nigerian Naira (₦) unless stated otherwise. Prices
          may change before a booking is confirmed, but changes do not affect an
          already confirmed booking. You are responsible for any taxes that apply
          to your stay, except taxes we are legally required to collect.
        </p>
        <p>
          Payments are processed by the Payment Provider. We do not store your
          full card number, CVV or bank credentials. By paying, you also agree to
          the Payment Provider’s terms. A payment is not complete until the
          Payment Provider confirms it to us.
        </p>
      </LegalSection>

      <LegalSection id="cancellation" title="7. Cancellations, changes and refunds">
        <p>
          Each property displays a cancellation policy before you book. The
          policy shown on the listing and repeated at checkout and in your
          confirmation applies to your booking. Where these Terms and a
          property-specific policy conflict, the policy that gives the guest the
          greater protection applies to the extent required by law.
        </p>
        <p>
          <strong className="font-semibold text-ink">How refunds work.</strong>{" "}
          Refunds are reviewed manually by our team. Submitting a refund request
          does not automatically cancel your booking or guarantee a refund. If a
          request is approved, we return the full amount charged for the booking,
          including the processing fee, to your original payment method through
          the Payment Provider. The time for the money to appear depends on the
          Payment Provider and your bank, and is typically several business days.
        </p>
        <p>
          A request may be declined where the cancellation policy does not allow
          a refund, where the stay has already been used, where there is evidence
          of fraud or abuse, or where the request falls outside the applicable
          policy. We will give a reason.
        </p>
        <p>
          <strong className="font-semibold text-ink">Host cancellations.</strong>{" "}
          If a host cancels a confirmed booking, you will receive a full refund of
          the amount charged. We will also try to help you find an alternative
          stay, but we do not guarantee availability or price.
        </p>
        <p>
          <strong className="font-semibold text-ink">Changes.</strong> Date or
          guest changes are subject to the host’s approval, availability and any
          price difference. A change may be treated as a cancellation and
          rebooking under the property policy.
        </p>
        <p>
          Nothing in this section limits any non-excludable right you have under
          the Federal Competition and Consumer Protection Act 2018 or other
          applicable Nigerian law.
        </p>
      </LegalSection>

      <LegalSection id="hosts" title="8. Host terms">
        <p>If you list a property, you additionally agree that:</p>
        <LegalList
          items={[
            "You have the legal right to list and rent the property, and you will provide proof of ownership or authority when asked.",
            "Your listing is accurate: photos, amenities, location, capacity, house rules, fees and cancellation policy must be complete and not misleading. The map pin is approximate unless exact coordinates are shown.",
            "You will keep your calendar and pricing up to date and honour every confirmed booking.",
            "You will treat guests lawfully and without unlawful discrimination, and comply with applicable safety, tax, registration and hospitality rules.",
            "You will not redirect guests to pay outside the platform to avoid commission or consumer protections.",
            "You are responsible for the property, your staff and your own tax obligations.",
            "You will handle guest data only for the booking and in line with the NDPA and our Privacy Policy.",
          ]}
        />
        <p>
          <strong className="font-semibold text-ink">Commission.</strong> JosStay
          charges hosts a commission of 10% of the stay total (nightly rate plus
          cleaning and extras, before the processing fee). Commission is deducted
          from the host’s gross earnings and is not charged to guests.
        </p>
        <p>
          <strong className="font-semibold text-ink">Payouts.</strong> Phase 1
          payouts are manual. Earnings become available after the configured hold
          period following check-in, currently 24 hours. You may request a payout
          once your available balance meets the minimum, currently ₦10,000. We
          review each request, may ask for verification, and settle manually to a
          verified Nigerian bank account through the Payment Provider or a bank
          transfer. We may withhold or reverse a payout where a booking is
          cancelled, refunded, disputed, suspected of fraud, or where required by
          law.
        </p>
      </LegalSection>

      <LegalSection id="guests" title="9. Guest terms">
        <LegalList
          items={[
            "You will use the property only for lawful accommodation and respect the host’s house rules, neighbours and property.",
            "You are responsible for damage, missing items, excessive cleaning or rule breaches caused by you or your party, as allowed by the listing rules and law.",
            "You will not sublet the property or allow more guests than declared without the host’s agreement.",
            "You will provide valid identification at check-in where required.",
            "You will report safety issues, misrepresentation or urgent problems to us and the host promptly.",
          ]}
        />
      </LegalSection>

      <LegalSection id="conduct" title="10. Prohibited conduct">
        <p>You must not:</p>
        <LegalList
          items={[
            "use the platform for fraud, money laundering, illegal stays, prostitution, drug activity or any criminal purpose;",
            "impersonate another person or misrepresent your identity, affiliation or authority;",
            "scrape, crawl, reverse engineer or overload the platform, or bypass security or access controls;",
            "upload malware, unlawful content, or content that infringes another person’s rights;",
            "harass, threaten, discriminate against or harm guests, hosts or our team;",
            "manipulate reviews, prices, availability or payment flows;",
            "circumvent commission or encourage off-platform payment for a JosStay booking.",
          ]}
        />
      </LegalSection>

      <LegalSection id="verification" title="11. Verification and disclaimers">
        <p>
          We may verify identities, ownership documents and listings, and we may
          display a “Verified” badge. Verification reduces risk but is not a
          guarantee of the property’s condition, the host’s conduct or the
          accuracy of every detail. You should satisfy yourself before booking.
        </p>
        <p>
          The platform is provided on an “as available” basis. We do not warrant
          uninterrupted or error-free operation, and we may suspend access for
          maintenance, security or legal reasons. Nothing in these Terms excludes
          a warranty or condition that cannot be excluded by Nigerian law.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="12. Limitation of liability">
        <p>
          To the maximum extent permitted by law, JosStay is not liable for
          indirect, incidental, special or consequential loss, loss of profit,
          loss of opportunity, or loss arising from a host’s or guest’s acts or
          omissions.
        </p>
        <p>
          To the maximum extent permitted by law, our total liability arising out
          of or relating to a booking is limited to the total amount you paid for
          that booking through JosStay. Where a claim does not relate to a
          booking, our total liability is limited to ₦100,000.
        </p>
        <p>
          Nothing in these Terms limits liability for fraud, wilful misconduct,
          death or personal injury caused by negligence, or any liability that
          cannot be limited or excluded under Nigerian law, including
          non-excludable consumer rights.
        </p>
      </LegalSection>

      <LegalSection id="indemnity" title="13. Indemnity">
        <p>
          To the extent permitted by law, you agree to indemnify JosStay against
          claims, losses, liabilities and reasonable costs arising from your
          breach of these Terms, your unlawful use of the platform, your content,
          or your violation of another person’s rights. This does not apply to the
          extent the loss is caused by our own negligence or breach.
        </p>
      </LegalSection>

      <LegalSection id="termination" title="14. Suspension and termination">
        <p>
          We may suspend or terminate your access if you breach these Terms,
          pose a risk to users or the platform, or where required by law. You may
          stop using the platform at any time and may ask us to close your
          account. Termination does not affect rights and obligations that arose
          before it, including payment, refund, payout, indemnity and liability
          provisions.
        </p>
      </LegalSection>

      <LegalSection id="ip" title="15. Intellectual property">
        <p>
          The JosStay name, logo, design, software and content are owned by us or
          our licensors and are protected by law. You may not copy, modify,
          distribute or use them without permission, except for normal use of the
          platform.
        </p>
        <p>
          You keep ownership of content you upload, such as listing photos and
          reviews. You grant us a non-exclusive, worldwide, royalty-free licence
          to host, display, resize and promote that content for operating and
          marketing the platform. You confirm you have the rights needed to grant
          this licence.
        </p>
      </LegalSection>

      <LegalSection id="third-parties" title="16. Third-party services">
        <p>
          The platform integrates third-party services, including Paystack for
          payments and payouts, Google for sign-in, our email provider for
          transactional messages, and Cloudinary for media storage. Those
          services have their own terms and privacy policies. We are not
          responsible for their acts or omissions, but we choose providers
          carefully and require appropriate protections.
        </p>
      </LegalSection>

      <LegalSection id="disputes" title="17. Disputes and governing law">
        <p>
          These Terms are governed by the laws of the Federal Republic of
          Nigeria. Before starting formal proceedings, we ask that you contact us
          so we can try to resolve the issue amicably within 30 days.
        </p>
        <p>
          If a dispute is not resolved amicably, it may be brought before the
          courts of {LEGAL_JURISDICTION}. Nothing in this section prevents you
          from using a consumer protection body or seeking urgent relief where
          the law allows.
        </p>
        <p>Business address: {LEGAL_ADDRESS}.</p>
      </LegalSection>

      <LegalSection id="changes" title="18. Changes to these terms">
        <p>
          We may update these Terms from time to time. We will post the updated
          version with a new “last updated” date. For material changes, we will
          give reasonable notice by email or on the platform. Changes apply to
          bookings made after the effective date, unless the law requires
          otherwise. Continued use after the effective date means you accept the
          updated Terms.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="19. Contact">
        <p>
          Questions about these Terms can be sent to{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="font-medium text-plum-700 hover:underline"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>{" "}
          or through the{" "}
          <Link href="/help" className="font-medium text-plum-700 hover:underline">
            Help centre
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}

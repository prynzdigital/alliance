import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSettings } from "@/lib/cms/content";
import { telHref } from "@/lib/cms/settings";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SOC Alliance collects, uses, and protects the information you share through this website.",
};

// Describes only what this site actually does: its forms save to the admin
// Inbox, donations run through the embedded Donorbox form, the only cookie
// it sets is the staff sign-in cookie, and it has no analytics or ad trackers.
const LAST_UPDATED = "November 28, 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-text-muted">{children}</div>
    </section>
  );
}

export default async function PrivacyPolicyPage() {
  const settings = await getSettings();
  const org = settings.org_full_name;

  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="How we collect, use, and protect the information you share with us."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-text-muted">Last updated: {LAST_UPDATED}</p>
          <p className="mt-4 text-base leading-relaxed text-text">
            {org} (&ldquo;SOC Alliance,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy.
            This policy explains what information this website collects, how we use it, and the
            choices you have.
          </p>

          <Section title="Information you give us">
            <p>We collect information only when you choose to share it through a form on this site:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong className="text-text">Contact, volunteer, and mentoring forms:</strong> your name,
                email address or phone number, and the message or interests you send us.
              </li>
              <li>
                <strong className="text-text">Newsletter sign-up:</strong> your email address.
              </li>
            </ul>
            <p>
              Please don&rsquo;t include sensitive personal details in a message unless you&rsquo;re
              comfortable sharing them with our team.
            </p>
          </Section>

          <Section title="Donations">
            <p>
              Donations are made through Donorbox, whose form is embedded on our Donate page. Your
              payment details go directly to Donorbox and its payment processors; they are not stored
              on this website. Donorbox&rsquo;s handling of your information is described in its own
              privacy policy.
            </p>
          </Section>

          <Section title="Information collected automatically">
            <p>
              This website does not use advertising or analytics trackers. Like any website, our
              hosting provider automatically processes basic technical information, such as your IP
              address and browser type, to deliver the site and keep it secure.
            </p>
            <p>
              The only cookie this site sets is a sign-in cookie used by SOC Alliance staff when they
              log in to manage the website. Embedded services, such as the Donorbox form, may set
              their own cookies.
            </p>
          </Section>

          <Section title="How we use your information">
            <ul className="list-disc space-y-1 pl-5">
              <li>To reply to your message or request.</li>
              <li>To follow up about volunteering, mentoring, careers, or partnerships you asked about.</li>
              <li>To send newsletters and updates, if you signed up for them.</li>
            </ul>
            <p>We do not sell or rent your personal information.</p>
          </Section>

          <Section title="Who can see it">
            <p>
              Form submissions are stored in a password-protected system that only authorized SOC
              Alliance staff and volunteers can access. We use service providers to host this website,
              store its data, and send email; they handle your information only to provide those
              services to us. We may also share information if required by law.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              You can ask us to see, correct, or delete the information you&rsquo;ve sent us, or to stop
              sending you newsletters, at any time by contacting us using the details below.
            </p>
          </Section>

          <Section title="Children">
            <p>
              This website is not directed to children under 13, and we do not knowingly collect their
              personal information.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              We may update this policy from time to time. The date at the top of this page shows when
              it was last changed.
            </p>
          </Section>

          <Section title="Contact us">
            <p>Questions about this policy or your information? Reach us at:</p>
            <address className="not-italic">
              {org}
              <br />
              {settings.contact_address}
              <br />
              <a href={`mailto:${settings.contact_email}`} className="font-semibold text-primary hover:underline">
                {settings.contact_email}
              </a>
              {" · "}
              <a href={telHref(settings.contact_phone)} className="font-semibold text-primary hover:underline">
                {settings.contact_phone}
              </a>
            </address>
            <p>
              Or send us a message through our{" "}
              <Link href="/contact" className="font-semibold text-primary hover:underline">
                contact form
              </Link>
              .
            </p>
          </Section>
        </div>
      </Container>
    </>
  );
}

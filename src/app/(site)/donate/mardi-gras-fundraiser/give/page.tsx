import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { DonorboxWidget } from "@/components/DonorboxWidget";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { getEvents, getSettings } from "@/lib/cms/content";
import { formatEventDate, getEventStatus } from "@/lib/events";

export const metadata: Metadata = {
  title: "Give to the Mardi Gras Scholarship Fundraiser",
  description:
    "Sponsor or give to the Omega Mardi Gras Scholarship Fundraiser and help fund scholarships for Chicagoland students.",
};

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} aria-hidden {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The Mardi Gras gala's own Donorbox campaign (separate from the general Donate
// form). The campaign name is editable under Site Settings → Donations.
export default async function MardiGrasGivePage() {
  const [settings, events] = await Promise.all([getSettings(), getEvents()]);
  const nextEdition = events
    .filter((e) => e.title.includes("Omega Mardi Gras") && getEventStatus(e.date) === "upcoming")
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  const points = [
    "Proceeds fund scholarships for students across Chicagoland.",
    "The gala has raised more than $100,000 in scholarships over the years.",
    "In 2026, five students each received a $2,000 scholarship.",
  ];

  return (
    <>
      <PageHeader
        title="Give to the Mardi Gras Scholarship Fundraiser"
        description="Sponsor or give to the Omega Mardi Gras Scholarship Fundraiser and help fund scholarships for Chicagoland students."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donate", href: "/donate" },
          { label: "Mardi Gras Scholarship Fundraiser", href: "/donate/mardi-gras-fundraiser" },
          { label: "Give" },
        ]}
        image="/omega-gras.jpg"
        imageAlt="A gold Mardi Gras mask surrounded by festive confetti and ribbon"
      />

      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_minmax(0,500px)] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow={nextEdition ? nextEdition.title : "Omega Mardi Gras"}
              title="Your Gift Funds Futures"
            />
            {nextEdition && (
              <p
                className="mt-4 text-2xl font-extrabold text-secondary-dark"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <time dateTime={nextEdition.date}>{formatEventDate(nextEdition.date)}</time>
              </p>
            )}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted">
              The Omega Mardi Gras Scholarship Fundraiser is co-hosted by SOC Alliance and the Sigma
              Omega Chapter of Omega Psi Phi Fraternity, Inc. Sponsor the gala or make a gift in the
              form, and your support helps fund scholarships.
            </p>

            <ul className="mt-6 flex flex-col gap-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-text">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary-dark">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm">
              <Link href="/programs/scholarship#recipients-2026" className="font-semibold text-primary hover:underline">
                Meet the 2026 scholarship recipients &rarr;
              </Link>
            </p>

            {nextEdition?.image && (
              <div className="relative mt-8 hidden max-w-sm overflow-hidden rounded-card shadow-lg lg:block">
                <Image
                  src={nextEdition.image}
                  alt={nextEdition.imageAlt}
                  width={1200}
                  height={1680}
                  sizes="384px"
                  className="h-auto w-full"
                />
              </div>
            )}

            <p className="mt-8 rounded-card border border-black/10 bg-surface p-5 text-sm text-text-muted">
              <span className="font-semibold text-text">Tax-deductible.</span> SOC Alliance is a
              501(c)(3) public charity, EIN {settings.org_ein}. Gifts are tax-deductible to the extent
              allowed by law.
            </p>
          </Reveal>

          <Reveal delay={75}>
            <div id="give" className="relative isolate z-0 scroll-mt-40 rounded-card bg-background p-2 shadow-xl ring-1 ring-black/5">
              <DonorboxWidget campaign={settings.mardi_gras_donorbox_campaign} />
            </div>
            <p className="mt-4 text-center text-sm text-text-muted">
              Want to give to SOC Alliance&rsquo;s general fund instead?{" "}
              <Link href="/donate" className="font-semibold text-primary hover:underline">
                Donate here
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </Container>
    </>
  );
}

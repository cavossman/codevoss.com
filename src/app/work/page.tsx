import { Metadata } from "next";
import AtticfileShot from "@/components/AtticfileShot";
import JsonLd from "@/components/JsonLd";
import UnitTimeline from "@/components/UnitTimeline";
import { atticfileSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Work | CodeVoss",
  description:
    "Products designed, built and run by CodeVoss: Atticfile, a record of your home, and a management platform for self-storage operators.",
};

const atticfile = [
  {
    title: "Reminders people act on",
    body: "Each system comes with its usual upkeep already scheduled. Reminders arrive by email in the morning, local time, and can be snoozed, skipped or turned off one task at a time.",
  },
  {
    title: "Projects from quote to final payment",
    body: "Quotes sit side by side until one is accepted. Deposits and payments are tracked from there, and spending adds up by year, system and contractor.",
  },
  {
    title: "Shared with care",
    body: "Owners invite family by email and choose who can edit and which properties they see. Automated tests check that one household can't reach another's records.",
  },
  {
    title: "Floor plans",
    body: "A room scanned with Apple's RoomPlan becomes a 2D plan, with the furnace, water heater and everything else pinned where it stands.",
  },
];

const storage = [
  {
    title: "A ledger that's never edited",
    body: "Charges, payments, credits and refunds are only ever added. A mistake is fixed with a reversing entry, so the history always explains the balance.",
  },
  {
    title: "A database per customer",
    body: "Each storage company's records live in their own database, which keeps them separate and makes backups and departures simple.",
  },
  {
    title: "A portal for tenants",
    body: "Tenants sign in with an emailed link, so there's no password to forget. They can see what they owe, print receipts and give notice.",
  },
  {
    title: "An API from the start",
    body: "Facilities, units, rentals and payments are all available through a documented API, with keys limited to what each integration needs.",
  },
];

const Details = ({ items }: { items: { title: string; body: string }[] }) => (
  <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
    {items.map(({ title, body }) => (
      <div key={title}>
        <dt className="text-lg font-semibold">{title}</dt>
        <dd className="mt-2 max-w-prose leading-relaxed text-muted">{body}</dd>
      </div>
    ))}
  </dl>
);

const WorkPage = () => (
  <>
    <JsonLd data={atticfileSchema} />
    <section className="wrap pb-16 pt-12 lg:pb-20 lg:pt-20">
      <h1 className="max-w-4xl">Products we design, build and run</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        These two are our own, so we can show you how they work inside. Client
        projects get the same care.
      </p>
    </section>

    <section id="atticfile" className="border-t border-line bg-dark-light">
      <div className="wrap band">
        <h2>Atticfile</h2>
        <p className="mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          A home record for homeowners and small landlords: what&apos;s in the
          house, what&apos;s been done to it and what&apos;s due next, with the
          manuals, receipts and warranties alongside.
        </p>
        <AtticfileShot />
        <Details items={atticfile} />
        <p className="mt-12 text-muted">
          <span className="font-semibold text-white">Built with:</span> Laravel
          for Rust, React, TypeScript and PostgreSQL.
        </p>
        <a href="https://atticfile.com" className="btn mt-8">
          Visit atticfile.com
        </a>
      </div>
    </section>

    <section id="storage" className="border-y border-line">
      <div className="wrap band">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2>Self-storage management platform</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Software for storage operators to run their facilities: units and
              rates, move-ins and move-outs, invoices, late fees, sales tax,
              protection plans and what each tenant owes.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              It&apos;s in private development. If you run storage facilities
              and would like to see it, <a href="#contact" className="link">get in touch</a>.
            </p>
          </div>
          <UnitTimeline />
        </div>
        <Details items={storage} />
        <p className="mt-12 text-muted">
          <span className="font-semibold text-white">Built with:</span> Laravel
          for Rust, React, TypeScript and PostgreSQL.
        </p>
      </div>
    </section>
  </>
);

export default WorkPage;

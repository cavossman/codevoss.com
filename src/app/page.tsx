import Link from "next/link";
import { Metadata } from "next";
import AtticfileShot from "@/components/AtticfileShot";
import Process from "@/components/Process";
import ServiceList from "@/components/ServiceList";
import UnitTimeline from "@/components/UnitTimeline";

export const metadata: Metadata = {
  title: "CodeVoss | Custom Web Applications, Websites and APIs",
  description:
    "CodeVoss is a small software studio that designs, builds and hosts web applications, websites and APIs, including products of its own.",
};

const HomePage = () => (
  <>
    <section className="wrap pb-16 pt-12 lg:pb-24 lg:pt-20">
      <h1 className="max-w-4xl">
        From concept to code, and the years after launch
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        CodeVoss is a small software studio. We design, build and host web
        applications for businesses that have outgrown spreadsheets and
        off-the-shelf tools, and we run products of our own.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href="#contact" className="btn">
          Start a project
        </a>
        <Link href="/work" className="link">
          See our work
        </Link>
      </div>
    </section>

    <section className="border-y border-line bg-dark-light">
      <div className="wrap band space-y-20 lg:space-y-28">
        <div>
          <AtticfileShot />
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-12">
            <h2>Atticfile keeps the record of a home</h2>
            <div>
              <p className="text-lg leading-relaxed text-muted">
                Our product for homeowners and small landlords. It tracks the
                systems in a house, files their paperwork and emails a reminder
                when upkeep is due.
              </p>
              <a
                href="https://atticfile.com"
                className="link mt-5 inline-block"
              >
                Visit atticfile.com
              </a>
            </div>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2>A platform for running self-storage facilities</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Rentals, billing, late fees and a tenant portal for storage
              operators. The rules that matter most, like never renting one unit
              twice, are enforced by the database itself. It&apos;s in private
              development.
            </p>
            <Link href="/work#storage" className="link mt-5 inline-block">
              How it&apos;s built
            </Link>
          </div>
          <UnitTimeline />
        </div>
      </div>
    </section>

    <section className="wrap band pb-0 lg:pb-0">
      <h2 className="mb-10">What we can build for you</h2>
      <ServiceList />
    </section>

    <Process />
  </>
);

export default HomePage;

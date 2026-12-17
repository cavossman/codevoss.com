import Link from "next/link";
import JsonLd from "./JsonLd";
import { serviceSchema } from "@/lib/schema";
import { Service, services } from "@/lib/services";

const ServicePage = ({ service }: { service: Service }) => (
  <>
    <JsonLd data={serviceSchema(service)} />
    <section className="wrap pb-16 pt-12 lg:pb-24 lg:pt-20">
      <nav aria-label="Breadcrumb" className="mb-5 text-muted">
        <Link href="/services" className="hover:text-primary">
          Services
        </Link>{" "}
        / <span aria-current="page">{service.name}</span>
      </nav>
      <h1 className="max-w-4xl">{service.heading}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        {service.intro}
      </p>
      <a href="#contact" className="btn mt-8">
        Start a project
      </a>
    </section>

    <section className="border-y border-line bg-dark-light">
      <div className="wrap band">
        <h2>What we can do</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {service.includes.map(({ title, body }) => (
            <div key={title}>
              <dt className="text-lg font-semibold">{title}</dt>
              <dd className="mt-2 max-w-prose leading-relaxed text-muted">
                {body}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-muted">
          <span className="font-semibold text-white">Tools we use:</span>{" "}
          {service.tools}.
        </p>
      </div>
    </section>

    <section className="wrap band grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
      <div>
        <h2>{service.example.heading}</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
          {service.example.body}
        </p>
        <Link href="/work" className="link mt-6 inline-block">
          See our work
        </Link>
      </div>
      <nav aria-label="Other services">
        <h2 className="text-lg sm:text-lg lg:text-lg">Other services</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {services
            .filter(({ slug }) => slug !== service.slug)
            .map(({ slug, name }) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="block py-3 hover:text-primary"
                >
                  {name}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </section>
  </>
);

export default ServicePage;

import Link from "next/link";
import { services } from "@/lib/services";

const ServiceList = () => (
  <ul className="divide-y divide-line border-y border-line">
    {services.map(({ slug, name, summary }) => (
      <li key={slug}>
        <Link
          href={`/services/${slug}`}
          className="group grid gap-2 py-6 md:grid-cols-2 md:gap-12 lg:py-8"
        >
          <h3 className="transition-colors group-hover:text-primary lg:text-2xl">
            {name}
          </h3>
          <p className="leading-relaxed text-muted">{summary}</p>
        </Link>
      </li>
    ))}
  </ul>
);

export default ServiceList;

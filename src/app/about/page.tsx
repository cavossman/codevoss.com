import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | CodeVoss",
  description:
    "CodeVoss is a software studio founded in 2024 by Collin and Jenny Vossman.",
};

const people = [
  {
    name: "Collin Vossman",
    body: "Collin writes the software. His background is in ecommerce, APIs, cloud infrastructure and automation, and he works mostly in Laravel, React and, lately, Rust.",
  },
  {
    name: "Jenny Vossman",
    body: "Jenny brings years in marketing and strategy. She keeps projects focused on the people who will use them and how they'll find them.",
  },
];

const beliefs = [
  {
    title: "Start with the smallest useful version",
    body: "Something people can use next month teaches you more than a long specification.",
  },
  {
    title: "Put the important rules where they can't be skipped",
    body: "If a unit must never be rented twice, or one customer must never see another's data, we enforce it in the database and test it.",
  },
  {
    title: "Write for the person using it",
    body: "Plain labels, helpful error messages and emails worth opening are part of the job.",
  },
];

const AboutPage = () => (
  <>
    <section className="wrap pb-16 pt-12 lg:pb-24 lg:pt-20">
      <h1 className="max-w-4xl">A small studio, run by the people you talk to</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Collin and Jenny Vossman founded CodeVoss in 2024. We build software for
        other businesses and <Link href="/work" className="link">products of our own</Link>,
        and each makes us better at the other.
      </p>
    </section>

    <section className="border-y border-line bg-dark-light">
      <div className="wrap band grid gap-12 md:grid-cols-2 md:gap-16">
        {people.map(({ name, body }) => (
          <div key={name}>
            <h2>{name}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="wrap band">
      <h2>How we like to work</h2>
      <dl className="mt-10 divide-y divide-line border-y border-line">
        {beliefs.map(({ title, body }) => (
          <div key={title} className="grid gap-2 py-6 md:grid-cols-2 md:gap-12">
            <dt className="text-lg font-semibold">{title}</dt>
            <dd className="leading-relaxed text-muted">{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  </>
);

export default AboutPage;

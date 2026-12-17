import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | CodeVoss",
  robots: { index: false },
};

const NotFound = () => (
  <section className="wrap pb-16 pt-12 lg:pb-24 lg:pt-20">
    <h1>We can&apos;t find that page</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
      It may have moved, or the address may have a typo. Try{" "}
      <Link href="/services" className="link">our services</Link> or{" "}
      <Link href="/work" className="link">our work</Link>.
    </p>
    <Link href="/" className="btn mt-8">
      Go to the home page
    </Link>
  </section>
);

export default NotFound;

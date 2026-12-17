import Link from "next/link";
import Logo from "./Logo";
import ContactForm from "./ContactForm";
import { services } from "@/lib/services";

const Footer = () => (
  <footer>
    <section id="contact" className="bg-primary text-black">
      <div className="wrap band grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="lg:text-5xl">Tell us what you&apos;re working on</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            A few sentences is plenty: what you do, what&apos;s slowing you
            down, and any dates that matter. We&apos;ll reply by email.
          </p>
        </div>
        <div className="rounded-lg bg-dark-light p-6 text-white sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
    <div className="wrap flex flex-col justify-between gap-10 py-12 sm:flex-row">
      <div>
        <Logo />
        <p className="mt-3 text-muted">CodeVoss LLC</p>
      </div>
      <nav aria-label="Footer" className="flex gap-12 sm:gap-20">
        <ul className="space-y-2">
          <li>
            <Link href="/work" className="hover:text-primary">
              Work
            </Link>
          </li>
          <li>
            <Link href="/services" className="hover:text-primary">
              Services
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-primary">
              About
            </Link>
          </li>
        </ul>
        <ul className="space-y-2 text-muted">
          {services.map(({ slug, name }) => (
            <li key={slug}>
              <Link href={`/services/${slug}`} className="hover:text-primary">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);

export default Footer;

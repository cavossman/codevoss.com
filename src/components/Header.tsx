"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="wrap flex items-center justify-between gap-4 py-5">
      <Link href="/" aria-label="CodeVoss home">
        <Logo />
      </Link>
      <nav aria-label="Main" className="flex items-center gap-5 sm:gap-8">
        {links.map(({ href, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`py-2 transition-colors hover:text-primary ${
                active
                  ? "underline decoration-primary decoration-2 underline-offset-8"
                  : ""
              }`}
            >
              {label}
            </Link>
          );
        })}
        <a href="#contact" className="btn hidden px-4 py-2 sm:inline-block">
          Start a project
        </a>
      </nav>
    </header>
  );
};

export default Header;

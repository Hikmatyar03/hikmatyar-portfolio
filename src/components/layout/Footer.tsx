import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

// Shared on every route: one closing statement, two distinct actions
// (write to me / book a call), then the small print.

const CURRENT_YEAR = new Date().getFullYear();

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-24 md:mt-32 border-t border-text/[0.1]">
      <div className="container pt-20 md:pt-28 pb-10">
        <h2
          className="font-display text-text max-w-[14ch]"
          style={{ fontSize: "clamp(3rem, 8vw, 7.5rem)", lineHeight: 0.9, letterSpacing: "-0.025em" }}
        >
          Got a brand worth building?
        </h2>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-10 md:mt-12">
          <Link
            href="/contact"
            id="footer-cta-project"
            data-cursor="true"
            data-cursor-text="Contact"
            className="group inline-flex items-center gap-3 h-12 px-6 rounded-sharp bg-accent text-on-accent font-body text-[1rem] font-medium whitespace-nowrap transition-transform duration-micro ease-micro hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            Start a project
            <ArrowRight size={18} weight="bold" aria-hidden="true" className="transition-transform duration-micro group-hover:translate-x-0.5" />
          </Link>
          <a
            href="https://cal.com/hikmatyar"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="true"
            data-cursor-text="Book"
            className="inline-flex items-center gap-2 font-body text-[1rem] text-text/80 hover:text-text border-b border-text/25 hover:border-text pb-0.5 whitespace-nowrap transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Book a call
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-24 md:mt-32 pt-8 border-t border-text/[0.1] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-body text-body text-text/50">Brand identity, campaign design, growth systems.</p>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 list-none m-0 p-0">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-body text-body text-text/60 hover:text-text transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="font-body text-body text-text/40">© {CURRENT_YEAR} Hikmatyar</p>
        </div>
      </div>
    </footer>
  );
}

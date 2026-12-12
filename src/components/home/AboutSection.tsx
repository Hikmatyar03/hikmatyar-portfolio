"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import type { ClientLogo } from "@/lib/logos";

interface AboutSectionProps {
  copy?: string;
  logos?: ClientLogo[];
}

// Fallback copy if siteSettings.aboutShortCopy is not yet set in Sanity
const FALLBACK_COPY =
  "I work across brand identity, campaign design and growth automation, three disciplines that sharpen each other. A brand without campaigns stays invisible. A campaign without identity is forgettable. Growth without a brand to grow is noise. I build all three as a single system.";

const FACTS = [
  { term: "Practice", detail: "Independent, one designer end to end" },
  { term: "Clients", detail: "B2B and consumer brands" },
  { term: "Range", detail: "From Shawls & Soul to mehbob.mov" },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ClientLogos({ logos }: { logos: ClientLogo[] }) {
  // Two copies of the row make the loop seamless; the second is hidden from screen readers.
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-16 md:gap-24 pr-16 md:pr-24 list-none m-0 p-0" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <li key={`${hidden ? "b" : "a"}-${logo.src}`} className="client-logo-item shrink-0">
          <Image
            src={logo.src}
            alt={hidden ? "" : logo.alt}
            width={200}
            height={40}
            className="client-logo h-8 md:h-10 w-auto object-contain"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mt-28 md:mt-40">
      <p className="container font-body text-body text-text/50 mb-8">Brands I have worked with</p>
      <div className="relative overflow-hidden border-y border-text/[0.1] py-10 md:py-12">
        {/* UX reason: a slow loop shows breadth of clients without a long list; pauses on hover, static for reduced motion */}
        <div className="marquee-track" style={{ ["--marquee-duration" as string]: "40s" }}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}

export default function AboutSection({ copy, logos }: AboutSectionProps) {
  const reduce = useReducedMotion();
  const displayCopy = copy && copy !== "[PLACEHOLDER COPY]" ? copy : FALLBACK_COPY;

  return (
    <section id="about" aria-labelledby="about-title" className="pt-32 md:pt-48">
      <div className="container">
        <h2
          id="about-title"
          className="font-display text-text mb-14 md:mb-20"
          style={{ fontSize: "clamp(3.25rem, 9vw, 8.5rem)", lineHeight: 0.88, letterSpacing: "-0.025em" }}
        >
          Intent over volume.
        </h2>

        <div className="grid grid-cols-mobile gap-grid-mobile md:grid-cols-tablet md:gap-grid-tablet lg:grid-cols-desktop lg:gap-grid-laptop xl:gap-grid-desktop gap-y-10 items-start">
          <motion.div
            className="col-span-4 md:col-span-3 lg:col-span-4"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            // UX reason: the portrait arrives first so the copy beside it reads as a person speaking
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-text/[0.04]" data-cursor="true" data-cursor-text="Hikmatyar">
              <Image
                src="/placeholder-media/about/portrait.png"
                alt="Hikmatyar, brand identity designer"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            className="col-span-4 md:col-span-3 lg:col-span-6 lg:col-start-6"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <p className="font-body text-body-lg md:text-[1.35rem] text-text/85 leading-relaxed">
              {displayCopy}
            </p>

            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-text/[0.12] pt-8 m-0">
              {FACTS.map((f) => (
                <div key={f.term}>
                  <dt className="font-body text-[0.9rem] text-text/45">{f.term}</dt>
                  <dd className="font-body text-body text-text mt-2 m-0 leading-snug">{f.detail}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/about"
              data-cursor="true"
              data-cursor-text="Open"
              className="group inline-flex items-center gap-2 mt-10 font-body text-[1rem] text-text/70 hover:text-text border-b border-text/25 hover:border-text pb-0.5 transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              More about me
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-micro group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {logos && logos.length > 0 && <ClientLogos logos={logos} />}
    </section>
  );
}

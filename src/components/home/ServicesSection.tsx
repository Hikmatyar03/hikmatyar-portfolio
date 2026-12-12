"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import type { ServicePillar } from "@/lib/types";

interface ServicesSectionProps {
  pillars: ServicePillar[];
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ServicesSection({ pillars }: ServicesSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-title" className="container pt-32 md:pt-48">
      <div className="grid grid-cols-mobile gap-grid-mobile md:grid-cols-tablet md:gap-grid-tablet lg:grid-cols-desktop lg:gap-grid-laptop xl:gap-grid-desktop">
        <h2
          id="services-title"
          className="col-span-4 md:col-span-6 lg:col-span-8 font-display text-text text-5xl md:text-7xl mb-6"
          style={{ lineHeight: 0.92, letterSpacing: "-0.02em" }}
        >
          Three disciplines, one system.
        </h2>
        <p className="col-span-4 md:col-span-5 lg:col-span-6 font-body text-body-lg text-text/65 leading-relaxed mb-14 md:mb-20">
          Identity gives a brand its shape, campaigns give it a voice, and growth work puts it in front of the right people.
        </p>
      </div>

      <ul className="list-none m-0 p-0 border-t border-text/[0.12]">
        {pillars.map((pillar, i) => (
          <motion.li
            key={pillar._id}
            className="group border-b border-text/[0.12]"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            // UX reason: rows settle in sequence so each discipline is read on its own
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
          >
            <div className="grid grid-cols-mobile gap-grid-mobile md:grid-cols-tablet md:gap-grid-tablet lg:grid-cols-desktop lg:gap-grid-laptop xl:gap-grid-desktop gap-y-4 py-8 md:py-12 items-baseline">
              <h3
                className="col-span-4 md:col-span-6 lg:col-span-6 font-display text-text text-4xl md:text-6xl transition-transform duration-ui ease-ui lg:group-hover:translate-x-2 motion-reduce:transform-none"
                style={{ lineHeight: 0.95, letterSpacing: "-0.015em" }}
              >
                {pillar.name}
              </h3>
              <p className="col-span-4 md:col-span-3 lg:col-span-4 font-body text-body-lg text-text/75 leading-relaxed">
                {pillar.oneLineDescription}
              </p>
              {pillar.capabilityWords && pillar.capabilityWords.length > 0 && (
                <ul className="col-span-4 md:col-span-3 lg:col-span-2 list-none m-0 p-0 font-body text-[0.95rem] text-text/50 leading-7">
                  {pillar.capabilityWords.map((word) => (
                    <li key={word}>{word}</li>
                  ))}
                </ul>
              )}
            </div>
          </motion.li>
        ))}
      </ul>

      <Link
        href="/services"
        data-cursor="true"
        data-cursor-text="Open"
        className="group inline-flex items-center gap-2 mt-10 font-body text-[1rem] text-text/70 hover:text-text border-b border-text/25 hover:border-text pb-0.5 transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        How each engagement works
        <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-micro group-hover:translate-x-0.5" />
      </Link>
    </section>
  );
}

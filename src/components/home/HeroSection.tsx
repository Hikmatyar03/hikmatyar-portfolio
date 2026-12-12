"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown } from "@phosphor-icons/react";

interface HeroSectionProps {
  headline: string;
  subline?: string;
}

const DEFAULT_SUBLINE =
  "I build identity systems, campaigns and the growth engine behind them, for founders who want to be remembered.";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HeroSection({ headline, subline }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  // Reduced motion: never autoplay; the poster frame stands in for the reel.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduce) {
      v.pause();
    } else {
      v.play().catch(() => {
        /* autoplay blocked: poster stays visible */
      });
    }
  }, [reduce]);

  const words = headline.split(" ");
  const copy = subline ?? DEFAULT_SUBLINE;
  const afterHeadline = 0.15 + words.length * 0.06;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[100dvh] flex items-end pt-24 pb-12 md:pb-16"
    >
      <div className="container w-full grid grid-cols-mobile gap-grid-mobile md:grid-cols-tablet md:gap-grid-tablet lg:grid-cols-desktop lg:gap-grid-laptop xl:gap-grid-desktop items-end gap-y-10">
        {/* ── Copy: bottom-left, carries the whole message ── */}
        <div className="col-span-4 md:col-span-6 lg:col-span-7 lg:pb-2">
          <h1
            className="font-display text-text tracking-tight"
            style={{ fontSize: "clamp(3rem, 6.4vw, 6.25rem)", lineHeight: 0.92 }}
          >
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.22em] last:mr-0">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  // UX reason: word-by-word rise paces the headline so it is read, not scanned
                  transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="font-body text-body-lg md:text-[1.25rem] text-text/70 mt-6 md:mt-8 max-w-[34ch] leading-relaxed"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            // UX reason: supporting line lands after the headline so hierarchy is felt
            transition={{ duration: 0.6, ease: EASE, delay: afterHeadline }}
          >
            {copy}
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-8 md:mt-10"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: afterHeadline + 0.1 }}
          >
            <Link
              href="/contact"
              data-cursor="true"
              data-cursor-text="Contact"
              className="group inline-flex items-center gap-3 h-12 px-6 rounded-sharp bg-accent text-on-accent font-body text-[1rem] font-medium whitespace-nowrap transition-transform duration-micro ease-micro hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              Start a project
              <ArrowRight
                size={18}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-micro group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href="#featured-work"
              data-cursor="true"
              data-cursor-text="Work"
              className="group inline-flex items-center gap-2 font-body text-[1rem] text-text/80 hover:text-text whitespace-nowrap border-b border-text/25 hover:border-text pb-0.5 transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              See the work
              <ArrowDown
                size={16}
                aria-hidden="true"
                className="transition-transform duration-micro group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>

        {/* ── Reel: real work as the hero visual ── */}
        <motion.figure
          className="col-span-4 md:col-span-6 lg:col-span-5 m-0"
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          // UX reason: the reel uncovers once, so the eye lands on the work after the headline
          transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
        >
          <div className="relative w-full aspect-[16/10] lg:aspect-[4/5] max-h-[68dvh] overflow-hidden bg-text/[0.04]">
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              width={1600}
              height={900}
              poster="/placeholder-media/hero/studio-buntu-reel-poster.jpg"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Studio Buntu identity reel"
            >
              <source src="/placeholder-media/hero/studio-buntu-reel-1600.mp4" type="video/mp4" />
            </video>
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-body text-[0.9rem] text-text/55">
            <span>Studio Buntu, identity and motion</span>
            <Link
              href="/work/studio-buntu"
              className="text-text/80 hover:text-text border-b border-text/25 hover:border-text transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              View case
            </Link>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

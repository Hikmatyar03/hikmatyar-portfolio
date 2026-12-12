"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import type { CaseStudy, ProjectMedia } from "@/lib/types";

interface FeaturedWorkProps {
  studies: CaseStudy[];
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const slugOf = (s: CaseStudy) => (typeof s.slug === "string" ? s.slug : s.slug.current);
const isVideo = (m?: ProjectMedia) =>
  !m?.url || m.mediaType === "video" || /\.(mp4|mov|webm)$/i.test(m.url);

/**
 * The hero already plays the Studio Buntu reel, so features prefer a still:
 * the hero image when it is one, otherwise the first gallery image.
 * `orientation` picks a portrait still for the second feature to vary rhythm.
 */
function pickStill(study: CaseStudy, orientation: "landscape" | "portrait"): ProjectMedia | null {
  const pool = [study.heroMedia, ...(study.gallery ?? [])].filter(
    (m): m is ProjectMedia => Boolean(m && !isVideo(m)),
  );
  if (!pool.length) return null;
  if (orientation === "portrait") {
    const portrait = pool.find((m) => /editorial|portrait|0[345]\.png$/i.test(m.url ?? ""));
    if (portrait) return portrait;
  }
  return pool[0];
}

function ProjectMeta({ study, className = "" }: { study: CaseStudy; className?: string }) {
  const slug = slugOf(study);
  return (
    <div className={className}>
      <h3
        className="font-display text-text text-4xl md:text-5xl"
        style={{ lineHeight: 0.95, letterSpacing: "-0.015em" }}
      >
        {study.title}
      </h3>
      <p className="font-body text-[0.95rem] text-text/50 mt-3">
        {study.pillar?.name}
        {study.year ? ` · ${study.year}` : ""}
      </p>
      <p className="font-body text-body text-text/75 mt-5 max-w-[42ch] leading-relaxed">
        {study.description}
      </p>
      <Link
        href={`/work/${slug}`}
        data-cursor="true"
        data-cursor-text="Open"
        className="group inline-flex items-center gap-2 mt-6 font-body text-[1rem] text-text border-b border-text/25 hover:border-text pb-0.5 transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        View case
        <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-micro group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

function FeatureImage({
  study,
  media,
  aspect,
  sizes,
}: {
  study: CaseStudy;
  media: ProjectMedia;
  aspect: string;
  sizes: string;
}) {
  const reduce = useReducedMotion();
  return (
    <Link
      href={`/work/${slugOf(study)}`}
      data-cursor="true"
      data-cursor-text="View"
      aria-label={`${study.title} case study`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
    >
      <motion.div
        className={`relative w-full overflow-hidden bg-text/[0.04] ${aspect}`}
        initial={reduce ? false : { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        // UX reason: the frame opens as it enters, pacing one project at a time
        transition={{ duration: 0.9, ease: EASE }}
      >
        <Image
          src={media.url as string}
          alt={media.alt ?? study.title}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </motion.div>
    </Link>
  );
}

export default function FeaturedWork({ studies }: FeaturedWorkProps) {
  const withMedia = studies
    .map((s, i) => ({ s, still: pickStill(s, i === 1 ? "portrait" : "landscape") }))
    .filter((x): x is { s: CaseStudy; still: ProjectMedia } => Boolean(x.still));

  const [first, second] = withMedia;
  const featuredIds = new Set(withMedia.slice(0, 2).map((x) => x.s._id));
  const rest = studies.filter((s) => !featuredIds.has(s._id));

  if (!studies.length) return null;

  return (
    <section id="featured-work" aria-labelledby="featured-work-title" className="container pt-28 md:pt-40 pb-8">
      <div className="flex items-end justify-between gap-6 mb-12 md:mb-16">
        <h2
          id="featured-work-title"
          className="font-display text-text text-5xl md:text-7xl"
          style={{ lineHeight: 0.92, letterSpacing: "-0.02em" }}
        >
          Selected work
        </h2>
        <Link
          href="/work"
          id="featured-work-all-link"
          data-cursor="true"
          data-cursor-text="View all"
          className="group shrink-0 inline-flex items-center gap-2 font-body text-[1rem] text-text/70 hover:text-text border-b border-text/25 hover:border-text pb-0.5 transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          All work ({studies.length})
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* Feature 1: wide still, copy hangs off the right edge */}
      {first && (
        <article className="grid grid-cols-mobile gap-grid-mobile md:grid-cols-tablet md:gap-grid-tablet lg:grid-cols-desktop lg:gap-grid-laptop xl:gap-grid-desktop gap-y-8 items-end">
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <FeatureImage
              study={first.s}
              media={first.still}
              aspect="aspect-[16/10]"
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
          </div>
          <ProjectMeta study={first.s} className="col-span-4 md:col-span-5 lg:col-span-4 lg:pl-4" />
        </article>
      )}

      {/* Feature 2: portrait still pushed right, copy dropped low on the left */}
      {second && (
        <article className="grid grid-cols-mobile gap-grid-mobile md:grid-cols-tablet md:gap-grid-tablet lg:grid-cols-desktop lg:gap-grid-laptop xl:gap-grid-desktop gap-y-8 mt-24 md:mt-36 items-end">
          <div className="col-span-4 md:col-span-4 md:col-start-3 lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <FeatureImage
              study={second.s}
              media={second.still}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 66vw, 100vw"
            />
          </div>
          <ProjectMeta
            study={second.s}
            className="col-span-4 md:col-span-5 lg:col-span-5 lg:col-start-2 lg:row-start-1 lg:pb-16"
          />
        </article>
      )}

      {/* Projects without media yet: named, linked, never shown as an empty frame */}
      {rest.length > 0 && (
        <p className="mt-24 md:mt-32 font-body text-body-lg text-text/55 max-w-[60ch]">
          Also in the archive:{" "}
          {rest.map((s, i) => (
            <span key={s._id}>
              <Link
                href={`/work/${slugOf(s)}`}
                className="text-text border-b border-text/25 hover:border-text transition-colors duration-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {s.title}
              </Link>
              {i < rest.length - 2 ? ", " : i === rest.length - 2 ? " and " : "."}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

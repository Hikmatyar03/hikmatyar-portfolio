"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close overlay when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const rm = prefersReducedMotion;

  // Section-reveal tier: 650ms, ease-out, 80ms stagger per child
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: rm ? 0 : 0.08,
        delayChildren: rm ? 0 : 0.05,
      },
    },
    exit: {
      transition: {
        staggerChildren: rm ? 0 : 0.04,
        staggerDirection: -1,
      },
    },
  };

  const linkVariants: Variants = {
    hidden: { opacity: 0, y: rm ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      // UX reason: staggered entrance paces the eye across menu items, making the overlay feel intentional not sudden
      transition: { duration: rm ? 0.01 : 0.65, ease: [0.0, 0.0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      y: rm ? 0 : 12,
      transition: { duration: rm ? 0.01 : 0.3, ease: [0.4, 0.0, 1, 1] },
    },
  };

  const overlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      // UX reason: fade confirms the overlay is a distinct layer above page content
      transition: { duration: rm ? 0.01 : 0.25, ease: [0.0, 0.0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      transition: { duration: rm ? 0.01 : 0.2, ease: [0.4, 0.0, 1, 1] },
    },
  };

  return (
    <>
      {/* ── Full-width editorial bar: one line, 64px, sharp ── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-text/[0.08] bg-bg/85 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-6">
          {/* Wordmark */}
          <Link
            href="/"
            data-cursor="true"
            data-cursor-text="Home"
            className="font-display text-text hover:text-accent transition-colors duration-micro ease-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg shrink-0"
            style={{ fontSize: "1.35rem", letterSpacing: "-0.01em", lineHeight: 1 }}
            aria-label="Hikmatyar, home"
          >
            Hikmatyar
          </Link>

          <div className="flex items-center gap-2 md:gap-8">
            {/* Desktop navigation */}
            <nav aria-label="Primary navigation" className="hidden md:block">
              <ul className="flex items-center gap-7 list-none m-0 p-0">
                {NAV_LINKS.map(({ href, label }) => {
                  const isActive = pathname?.startsWith(href) ?? false;
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        data-cursor="true"
                        data-cursor-text="Open"
                        className={[
                          "relative font-body text-[0.95rem] py-1 inline-block",
                          "transition-colors duration-micro ease-micro",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                          // Active state: accent underline confirms the current route
                          "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-micro",
                          isActive
                            ? "text-text after:scale-x-100"
                            : "text-text/60 hover:text-text after:scale-x-0",
                        ].join(" ")}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Theme toggle */}
            <button
              type="button"
              id="theme-toggle"
              data-cursor="true"
              data-cursor-text="Theme"
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-sharp border border-text/[0.14] text-text/70 hover:text-text hover:border-text/40 transition-colors duration-micro ease-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shrink-0"
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                  : "Toggle theme"
              }
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun size={16} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={16} weight="regular" aria-hidden="true" />
                )
              ) : (
                <span className="w-4 h-4 block" />
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              id="mobile-menu-toggle"
              data-cursor="true"
              data-cursor-text="Menu"
              className="md:hidden font-body text-[0.95rem] text-text h-9 px-3 rounded-sharp border border-text/[0.14] hover:border-text/40 transition-colors duration-micro ease-micro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* ── Full-screen mobile overlay with frosted backdrop ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-2xl flex flex-col justify-end md:hidden"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Nav items anchored to bottom — editorial, confident */}
            <nav className="container pb-16" aria-label="Mobile navigation">
              <motion.ul
                className="list-none m-0 p-0 flex flex-col gap-2"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {NAV_LINKS.map(({ href, label }) => {
                  const isActive = pathname?.startsWith(href) ?? false;
                  return (
                    <motion.li key={href} variants={linkVariants}>
                      <Link
                        href={href}
                        className={[
                          "font-display block transition-colors duration-micro ease-micro",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                          isActive ? "text-accent" : "text-text hover:text-accent",
                        ].join(" ")}
                        style={{
                          fontSize: "clamp(2.75rem, 10vw, 5.5rem)",
                          lineHeight: "0.92",
                          letterSpacing: "-0.02em",
                        }}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        {label}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* Eyebrow label & theme switcher row */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-text/[0.08]">
                <p className="font-body text-body text-text/50">
                  Brand identity designer
                </p>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="font-body text-body text-text/70 hover:text-text flex items-center gap-2 h-9 px-3 rounded-sharp border border-text/[0.14]"
                >
                  {mounted && resolvedTheme === "dark" ? <Sun size={16} weight="regular" aria-hidden="true" /> : <Moon size={16} weight="regular" aria-hidden="true" />}
                  <span>{mounted && resolvedTheme === "dark" ? "Light mode" : "Dark mode"}</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


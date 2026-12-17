"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Pause, Play, Sun, X } from "lucide-react";
import { useMotionPreferences } from "./MotionPreferencesContext";

const NAV_LINKS = [
  { id: "hero", label: "Overview", href: "#hero" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "resume", label: "Resume", href: "#resume" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

const emptySubscribe = () => () => {};

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { isMotionPaused, toggleMotionPaused, effectiveTheme, toggleTheme } =
    useMotionPreferences();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const themeLabel =
    mounted && effectiveTheme === "light"
      ? "Switch to dark theme"
      : "Switch to light theme";

  const motionLabel = isMotionPaused
    ? "Play ambient motion"
    : "Pause ambient motion";

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 sm:pt-4 pointer-events-none">
      <div className="w-full pointer-events-auto">
        <div className="liquid-navbar liquid-sheen relative overflow-hidden rounded-2xl sm:rounded-full px-3 py-2 sm:px-4 sm:py-2 flex items-center justify-between gap-2">
          {/* Continuous scroll-flow progress ribbon */}
          {!isMotionPaused && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-400 opacity-85"
            />
          )}
          {/* Brand Signature */}
          <a
            href="#hero"
            className="touch-target inline-flex items-center gap-2.5 rounded-full px-2 py-1 text-sm font-semibold tracking-tight transition-transform hover:scale-[1.02]"
          >
            <span
              aria-hidden="true"
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-blue-500 to-blue-600 text-xs font-bold text-white shadow-[0_0_18px_rgba(56,189,248,0.45)]"
            >
              AS
            </span>
            <span className="font-display font-bold tracking-tight text-[var(--text-primary)]">
              Akash S
            </span>
          </a>

          {/* Desktop Navigation Pills */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="liquid-tab-active absolute inset-0 z-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Controls: Motion Pause/Play, Theme Switch, Mobile Menu */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMotionPaused}
              aria-label={motionLabel}
              className="touch-target liquid-pill inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-2.5 sm:px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {isMotionPaused ? (
                <Play aria-hidden="true" className="h-3.5 w-3.5 text-cyan-400" />
              ) : (
                <Pause aria-hidden="true" className="h-3.5 w-3.5 text-cyan-400" />
              )}
              <span className="hidden lg:inline">
                {isMotionPaused ? "Play" : "Pause"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              className="touch-target liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {mounted && effectiveTheme === "light" ? (
                <Moon aria-hidden="true" className="h-4 w-4 text-[var(--accent-violet)]" />
              ) : (
                <Sun aria-hidden="true" className="h-4 w-4 text-[var(--accent-amber)]" />
              )}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(14,165,233,0.5)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Hire Me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="touch-target md:hidden liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glass Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-2 liquid-menu-drawer liquid-sheen rounded-2xl p-3 flex flex-col gap-1.5"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveId(link.id);
                      setMobileOpen(false);
                    }}
                    className={`touch-target flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors ${
                      isActive
                        ? "liquid-tab-active font-bold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-primary)]/85 hover:bg-[var(--surface-chip)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]"
                      />
                    )}
                  </a>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

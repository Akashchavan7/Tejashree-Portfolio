"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll, type Variants } from "framer-motion";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { NAV_LINKS, TOP_HREF } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { lockScroll, unlockScroll } from "@/lib/scroller";
import { cn, EASE } from "@/lib/utils";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

const menuList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } },
};

const menuItem: Variants = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
};

/** Two hairlines that fold into a cross. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block h-3 w-[1.375rem]">
      <span
        className={cn(
          "absolute right-0 h-[1.5px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "top-[5px] w-full rotate-45" : "top-0 w-full",
        )}
      />
      <span
        className={cn(
          "absolute right-0 h-[1.5px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "top-[5px] w-full -rotate-45" : "top-[10px] w-[62%]",
        )}
      />
    </span>
  );
}

function Monogram() {
  return (
    <a
      href={TOP_HREF}
      aria-label={`${PROFILE.name}, back to top`}
      className="group flex items-center gap-3 rounded-xl pr-2"
    >
      <span className="bg-brand grid size-10 place-items-center rounded-xl text-[0.95rem] font-bold leading-none tracking-tight text-white shadow-[0_8px_24px_-8px_rgba(138,92,255,0.9)] transition-transform duration-500 group-hover:rotate-[-8deg]">
        {PROFILE.initials}
      </span>
      <span className="hidden leading-tight sm:block">
        <span className="block text-[0.95rem] font-semibold tracking-tight text-white">
          {PROFILE.name}
        </span>
        <span className="block text-[0.72rem] text-mist-2">{PROFILE.title}</span>
      </span>
    </a>
  );
}

/**
 * Floating glass navigation. A marker slides to the section in view; on small
 * screens the links move into a slim side panel.
 */
export function SiteHeader() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [marker, setMarker] = useState<{ left: number; width: number } | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const toggleRef = useRef<HTMLButtonElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 24));

  // Slide the marker under the active link.
  useEffect(() => {
    const place = () => {
      const el = active ? linkRefs.current[active] : null;
      setMarker(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // While the menu is open: hold the page still and let Escape close it.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-[90] px-3 pt-3 md:px-6 md:pt-5"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3, ease: EASE }}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1500px] items-center justify-between gap-4 rounded-2xl border py-2 pl-2 pr-2 transition-[background-color,border-color,box-shadow] duration-500",
            scrolled
              ? "border-white/12 bg-night-900/88 shadow-[0_18px_50px_-22px_rgba(2,3,20,0.9)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Monogram />

          <nav aria-label="Primary" className="relative hidden lg:block">
            {marker ? (
              <m.span
                aria-hidden
                className="bg-brand absolute bottom-0 h-[3px] w-5 rounded-full"
                initial={false}
                animate={{ left: marker.left + marker.width / 2 - 10 }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            ) : null}
            <ul className="relative flex items-center">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    ref={(node) => {
                      linkRefs.current[link.id] = node;
                    }}
                    href={`/#${link.id}`}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2.5 text-[0.92rem] font-medium transition-colors duration-300",
                      active === link.id ? "text-white" : "text-mist-2 hover:text-white",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-brand hidden min-h-11 rounded-xl px-5 text-[0.88rem] sm:inline-flex"
            >
              <Download size={16} aria-hidden />
              Resume
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-11 place-items-center rounded-full text-mist transition-colors duration-300 hover:text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open ? (
          <>
            <m.div
              aria-hidden
              className="fixed inset-0 z-[80] bg-night-950/55 backdrop-blur-[3px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setOpen(false)}
            />
            <m.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[85] flex w-[min(20rem,84vw)] flex-col overflow-y-auto border-l border-white/10 bg-night-900 px-6 pb-8 pt-24 lg:hidden"
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <m.ul variants={menuList} initial="hidden" animate="show">
                {NAV_LINKS.map((link, index) => (
                  <m.li key={link.id} variants={menuItem} className="border-b border-white/[0.07]">
                    <a
                      href={`/#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? "location" : undefined}
                      className={cn(
                        "flex items-center gap-4 py-3.5 text-[1.02rem] transition-colors duration-300",
                        active === link.id ? "text-white" : "text-mist-2 hover:text-white",
                      )}
                    >
                      <span className="w-5 text-[0.7rem] font-medium tabular-nums text-mist-3">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                      {active === link.id ? (
                        <span aria-hidden className="bg-brand ml-auto size-1.5 rounded-full" />
                      ) : null}
                    </a>
                  </m.li>
                ))}
              </m.ul>

              <m.div
                className="mt-auto flex flex-col gap-1 pt-10 text-[0.88rem] text-mist-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
              >
                <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 py-2 hover:text-white">
                  <Mail size={15} aria-hidden className="text-mist-3" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-3 py-2 hover:text-white">
                  <Phone size={15} aria-hidden className="text-mist-3" />
                  {PROFILE.phoneDisplay}
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="mt-4 inline-flex min-h-11 items-center justify-between rounded-full border border-white/15 px-5 text-[0.9rem] font-medium text-white transition-colors duration-300 hover:border-white/40"
                >
                  Download Resume
                  <ArrowUpRight size={16} aria-hidden className="text-mist-2" />
                </a>
              </m.div>
            </m.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

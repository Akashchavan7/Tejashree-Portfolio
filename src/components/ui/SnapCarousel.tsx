"use client";

import {
  Children,
  useCallback,
  type CSSProperties,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { m, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { cn, EASE } from "@/lib/utils";

const track: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const slide: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

type SnapCarouselProps = {
  children: ReactNode;
  /** Names the carousel for assistive technology, e.g. "Skills". */
  label: string;
  /** Layout of the track. Give it grid classes at a breakpoint to stop it sliding there. */
  className?: string;
  /** Slide on its own every few seconds until the visitor takes over. */
  autoplay?: boolean;
  /** Brings this slide into view whenever the value changes. */
  focusIndex?: number;
  /** From tablets up, stop sliding and lay the slides out in this many columns. */
  gridColumns?: number;
  /**
   * Lay the slides on a curve: the centred one faces you, the others tilt and
   * drop away to either side as they move off centre. Give the carousel the
   * full width of the page for this.
   */
  arc?: boolean;
  /** Extra classes for the row of controls, e.g. to keep it in the page column. */
  controlsClassName?: string;
};

/**
 * A swipeable row built on native scroll snapping, so touch, trackpad and
 * keyboard all work without scripts. Scripts add the arrows, the progress
 * line, mouse dragging and the optional auto-slide. When the track is laid
 * out as a grid and has nothing to scroll, the controls remove themselves.
 */
export function SnapCarousel({
  children,
  label,
  className,
  autoplay = false,
  focusIndex,
  gridColumns,
  arc = false,
  controlsClassName,
}: SnapCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef(focusIndex);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const reduceMotion = useReducedMotion();
  const count = Children.count(children);

  const [state, setState] = useState({ active: 0, progress: 0, start: true, end: false, scrollable: false });
  const [playing, setPlaying] = useState(autoplay);
  const [held, setHeld] = useState(false);

  /** Where a slide has to sit for the track's snap alignment. */
  const offsetFor = useCallback((el: HTMLElement) => {
    const list = trackRef.current;
    if (!list) return 0;
    const centred = getComputedStyle(el).scrollSnapAlign.includes("center");
    const padding = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
    return centred ? el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2 : el.offsetLeft - padding;
  }, []);

  const go = useCallback(
    (index: number) => {
      const list = trackRef.current;
      const el = list?.children[Math.max(0, Math.min(count - 1, index))] as HTMLElement | undefined;
      if (!list || !el) return;
      list.scrollTo({ left: offsetFor(el), behavior: reduceMotion ? "auto" : "smooth" });
    },
    [count, offsetFor, reduceMotion],
  );

  // Track which slide leads, and how far along the row we are.
  useEffect(() => {
    const list = trackRef.current;
    if (!list) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = list.scrollWidth - list.clientWidth;
      const slides = Array.from(list.children) as HTMLElement[];
      // Distance between neighbouring slides, for the arc's unit of offset.
      const pitch =
        slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : (slides[0]?.offsetWidth ?? 1);
      const centre = list.scrollLeft + list.clientWidth / 2;
      let active = 0;
      let nearest = Infinity;
      slides.forEach((child, index) => {
        const distance = Math.abs(offsetFor(child) - list.scrollLeft);
        if (distance < nearest) {
          nearest = distance;
          active = index;
        }
        child.dataset.active = "false";
        if (arc) {
          // Signed offset from the centre in slides, held to a few either side.
          const offset = Math.max(
            -3,
            Math.min(3, (child.offsetLeft + child.offsetWidth / 2 - centre) / pitch),
          );
          child.style.setProperty("--d", offset.toFixed(3));
          child.style.setProperty("--ad", Math.abs(offset).toFixed(3));
        }
      });
      slides[active]?.setAttribute("data-active", "true");
      const along = max > 4 ? list.scrollLeft / max : 1;
      setState({
        active,
        progress: arc
          ? 1 / slides.length + (1 - 1 / slides.length) * along
          : max > 4
            ? (list.scrollLeft + list.clientWidth) / list.scrollWidth
            : 1,
        start: list.scrollLeft <= 4,
        end: list.scrollLeft >= max - 4,
        scrollable: max > 4,
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    list.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(list);
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", schedule);
      resize.disconnect();
    };
  }, [arc, count, offsetFor]);

  // Auto-slide: one card at a time, back to the start after the last. It waits
  // while the pointer or focus is on the row, and while the row is off screen.
  useEffect(() => {
    const list = trackRef.current;
    if (!list || !playing || held || reduceMotion || !state.scrollable) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
      threshold: 0.6,
    });
    observer.observe(list);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden) return;
      const max = list.scrollWidth - list.clientWidth;
      go(list.scrollLeft >= max - 4 ? 0 : state.active + 1);
    }, 2800);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [go, held, playing, reduceMotion, state.active, state.scrollable]);

  useEffect(() => {
    if (focusIndex === undefined || focusIndex === lastFocus.current) return;
    lastFocus.current = focusIndex;
    setPlaying(false);
    go(focusIndex);
  }, [focusIndex, go]);

  // Mouse dragging. Touch already scrolls natively, so it is left alone.
  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !state.scrollable) return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: event.currentTarget.scrollLeft,
    };
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const current = drag.current;
    if (!current.active) return;
    const delta = event.clientX - current.startX;
    if (!current.moved && Math.abs(delta) < 6) return;
    if (!current.moved) {
      current.moved = true;
      setPlaying(false);
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    event.currentTarget.scrollLeft = current.startLeft - delta;
  };
  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    delete event.currentTarget.dataset.dragging;
  };

  const step = (direction: 1 | -1) => {
    setPlaying(false);
    go(state.active + direction);
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <m.ul
        ref={trackRef}
        className={cn("snap-track", className)}
        style={gridColumns ? ({ "--snap-cols": gridColumns } as CSSProperties) : undefined}
        data-grid={gridColumns ? "true" : undefined}
        data-arc={arc ? "true" : undefined}
        data-scrollable={state.scrollable}
        data-start={state.start}
        data-end={state.end}
        variants={track}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={() => setPlaying(false)}
      >
        {children}
      </m.ul>

      {state.scrollable ? (
        <div className={cn("relative z-10 mt-7 flex items-center gap-4 md:mt-9", controlsClassName)}>
          <p className="t-eyebrow shrink-0 tabular-nums text-ink-3" aria-hidden>
            <span className="text-ink">{String(state.active + 1).padStart(2, "0")}</span> /{" "}
            {String(count).padStart(2, "0")}
          </p>

          <div aria-hidden className="relative h-px flex-1 bg-cloud-300">
            <div
              className="bg-brand absolute inset-y-[-0.5px] left-0 w-full origin-left rounded-full transition-transform duration-500 ease-out"
              style={{ transform: `scaleX(${state.progress})` }}
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {autoplay && !reduceMotion ? (
              <button
                type="button"
                className="snap-button"
                aria-label={playing ? `Pause ${label} auto-slide` : `Play ${label} auto-slide`}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
              </button>
            ) : null}
            <button
              type="button"
              className="snap-button"
              aria-label={`Previous: ${label}`}
              disabled={state.start}
              onClick={() => step(-1)}
            >
              <ArrowLeft size={17} aria-hidden />
            </button>
            <button
              type="button"
              className="snap-button"
              aria-label={`Next: ${label}`}
              disabled={state.end}
              onClick={() => step(1)}
            >
              <ArrowRight size={17} aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** One slide. The list item carries the snap point, the middle layer the entrance, the inner layer the arc. */
export function SnapSlide({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <li className={cn("snap-slide", className)}>
      <m.div variants={slide} className="h-full">
        <div className="snap-arc h-full">{children}</div>
      </m.div>
    </li>
  );
}

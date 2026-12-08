"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { m, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { cn, EASE } from "@/lib/utils";

/** A looping row is rendered three times over; the visitor always sits in the middle copy. */
const COPIES = 3;

const track: Variants = { hidden: {}, show: {} };

// Slides rise in one after another, starting from the one in view.
const slide: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (order: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay: Math.min(order, 8) * 0.07 },
  }),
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
  /** Go round endlessly: after the last slide comes the first again, in both directions. */
  loop?: boolean;
  /** Extra classes for the row of controls, e.g. to keep it in the page column. */
  controlsClassName?: string;
};

type SlideElement = ReactElement<SnapSlideProps>;

/**
 * A swipeable row built on native scroll snapping, so touch, trackpad and
 * keyboard all work without scripts. Scripts add the arrows, the progress
 * line, mouse dragging, the loop and the optional auto-slide. When the track
 * is laid out as a grid and has nothing to scroll, the controls remove themselves.
 */
export function SnapCarousel({
  children,
  label,
  className,
  autoplay = false,
  focusIndex,
  gridColumns,
  arc = false,
  loop = false,
  controlsClassName,
}: SnapCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef(focusIndex);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const touching = useRef(false);
  const reduceMotion = useReducedMotion();

  const items = Children.toArray(children).filter(isValidElement) as SlideElement[];
  const count = items.length;
  const copies = loop ? COPIES : 1;
  /** Index of the first real slide: the start of the middle copy when looping. */
  const home = loop ? count : 0;
  const total = count * copies;

  // The copies either side of the real slides are hidden from assistive technology.
  const slides = Array.from({ length: copies }, (_, copy) =>
    items.map((item, index) =>
      cloneElement(item, {
        key: `${copy}-${item.key ?? index}`,
        clone: loop && copy !== 1,
        order: Math.abs(copy * count + index - home),
      }),
    ),
  ).flat();

  const [state, setState] = useState({
    active: home,
    progress: 0,
    start: !loop,
    end: false,
    scrollable: false,
  });
  const activeRef = useRef(home);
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

  /** The slide currently sitting at the snap position. */
  const nearestIndex = useCallback(() => {
    const list = trackRef.current;
    if (!list) return 0;
    let active = 0;
    let nearest = Infinity;
    Array.from(list.children).forEach((child, index) => {
      const distance = Math.abs(offsetFor(child as HTMLElement) - list.scrollLeft);
      if (distance < nearest) {
        nearest = distance;
        active = index;
      }
    });
    return active;
  }, [offsetFor]);

  const go = useCallback(
    (index: number) => {
      const list = trackRef.current;
      const el = list?.children[Math.max(0, Math.min(total - 1, index))] as HTMLElement | undefined;
      if (!list || !el) return;
      list.scrollTo({ left: offsetFor(el), behavior: reduceMotion ? "auto" : "smooth" });
    },
    [total, offsetFor, reduceMotion],
  );

  // Track which slide leads and how far along the row we are; when looping,
  // quietly hop back to the middle copy each time the row comes to rest.
  useEffect(() => {
    const list = trackRef.current;
    if (!list) return;
    let frame = 0;
    let settleTimer = 0;

    const measure = () => {
      frame = 0;
      const max = list.scrollWidth - list.clientWidth;
      const els = Array.from(list.children) as HTMLElement[];
      const active = nearestIndex();
      if (arc) {
        // Distance between neighbouring slides is the arc's unit of offset.
        const pitch = els.length > 1 ? els[1].offsetLeft - els[0].offsetLeft : (els[0]?.offsetWidth ?? 1);
        const centre = list.scrollLeft + list.clientWidth / 2;
        els.forEach((child) => {
          const offset = Math.max(
            -3,
            Math.min(3, (child.offsetLeft + child.offsetWidth / 2 - centre) / pitch),
          );
          child.style.setProperty("--d", offset.toFixed(3));
          child.style.setProperty("--ad", Math.abs(offset).toFixed(3));
        });
      }
      els.forEach((child, index) => (child.dataset.active = String(index === active)));
      activeRef.current = active;

      const along = max > 4 ? list.scrollLeft / max : 1;
      setState({
        active,
        progress: loop
          ? ((active % count) + 1) / count
          : arc
            ? 1 / count + (1 - 1 / count) * along
            : max > 4
              ? (list.scrollLeft + list.clientWidth) / list.scrollWidth
              : 1,
        start: !loop && list.scrollLeft <= 4,
        end: !loop && list.scrollLeft >= max - 4,
        scrollable: max > 4,
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    // The copies are identical, so moving by exactly one copy's width is invisible.
    const recentre = () => {
      if (!loop || drag.current.active || touching.current || count === 0) return;
      const els = list.children as HTMLCollectionOf<HTMLElement>;
      const copyWidth = els[count].offsetLeft - els[0].offsetLeft;
      const active = nearestIndex();
      if (active < count) list.scrollLeft += copyWidth;
      else if (active >= count * 2) list.scrollLeft -= copyWidth;
    };
    // "scrollend" is not sent reliably everywhere, so the row counts as at
    // rest once it has been still for a moment, and no finger is on it.
    const settle = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(recentre, 160);
    };
    const onScroll = () => {
      schedule();
      settle();
    };
    const onTouchEnd = () => {
      touching.current = false;
      settle();
    };

    if (loop && count > 0) {
      const first = list.children[count] as HTMLElement | undefined;
      if (first) list.scrollLeft = offsetFor(first);
    }
    measure();
    list.addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("touchend", onTouchEnd, { passive: true });
    list.addEventListener("touchcancel", onTouchEnd, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(list);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      list.removeEventListener("scroll", onScroll);
      list.removeEventListener("touchend", onTouchEnd);
      list.removeEventListener("touchcancel", onTouchEnd);
      resize.disconnect();
    };
  }, [arc, count, loop, nearestIndex, offsetFor]);

  // Auto-slide: one card at a time. Without a loop it returns to the start
  // after the last. It waits while the pointer or focus is on the row, and
  // while the row is off screen.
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
      go(!loop && list.scrollLeft >= max - 4 ? 0 : activeRef.current + 1);
    }, 2800);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [go, held, loop, playing, reduceMotion, state.scrollable]);

  // Bring a slide into view on request, by the shortest way round.
  useEffect(() => {
    if (focusIndex === undefined || focusIndex === lastFocus.current) return;
    lastFocus.current = focusIndex;
    setPlaying(false);
    const current = activeRef.current;
    const target = Array.from({ length: copies }, (_, copy) => focusIndex + copy * count).reduce(
      (best, index) => (Math.abs(index - current) < Math.abs(best - current) ? index : best),
    );
    go(target);
  }, [copies, count, focusIndex, go]);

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
    const moved = drag.current.moved;
    drag.current.active = false;
    delete event.currentTarget.dataset.dragging;
    if (moved) go(nearestIndex());
  };

  const step = (direction: 1 | -1) => {
    setPlaying(false);
    go(activeRef.current + direction);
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
        onTouchStart={() => {
          touching.current = true;
          setPlaying(false);
        }}
      >
        {slides}
      </m.ul>

      {state.scrollable ? (
        <div className={cn("relative z-10 mt-7 flex items-center gap-4 md:mt-9", controlsClassName)}>
          <p className="t-eyebrow shrink-0 tabular-nums text-ink-3" aria-hidden>
            <span className="text-ink">{String((state.active % count) + 1).padStart(2, "0")}</span> /{" "}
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

type SnapSlideProps = {
  children: ReactNode;
  className?: string;
  /** Set by SnapCarousel on the looping copies. */
  clone?: boolean;
  /** Set by SnapCarousel: how many slides away from the first one in view. */
  order?: number;
};

/** One slide. The list item carries the snap point, the middle layer the entrance, the inner layer the arc. */
export function SnapSlide({ children, className, clone = false, order = 0 }: SnapSlideProps) {
  return (
    <li className={cn("snap-slide", className)} aria-hidden={clone || undefined}>
      <m.div variants={slide} custom={order} className="h-full">
        <div className="snap-arc h-full">{children}</div>
      </m.div>
    </li>
  );
}

"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import styles from "./logo-loop.module.css";

// Line-layout adaptation of React Bits LogoLoop by David Haz. See REACT-BITS-LICENSE.md.
type Logo = { id: string; title: string; node: ReactNode; href?: string };

type LogoLoopProps = {
  logos: Logo[];
  ariaLabel: string;
  speed: number;
  direction: "left" | "right";
  logoHeight: number;
  gap: number;
  hoverSpeed: number;
  fadeOutWidth: number;
  draggable: boolean;
};

type Drag = {
  id: number;
  x: number;
  y: number;
  offset: number;
  active: boolean;
  samples: [time: number, clientX: number][];
};

const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 400;
const MAX_PUSH = 260;
const PUSH_TAU = 0.35;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function fadeMask(size: number) {
  const span = clamp(size, 0, 0.5) * 100;
  if (!span) return "none";
  const stops = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return (t * t * t * (t * (t * 6 - 15) + 10)).toFixed(4);
  });
  const leading = stops.map(
    (alpha, i) => `rgb(0 0 0 / ${alpha}) ${(span * i) / 12}%`,
  );
  const trailing = stops
    .map((alpha, i) => `rgb(0 0 0 / ${alpha}) ${100 - (span * i) / 12}%`)
    .reverse();
  return `linear-gradient(to right, ${[...leading, ...trailing].join(", ")})`;
}

export function LogoLoop({
  logos,
  ariaLabel,
  speed,
  direction,
  logoHeight,
  gap,
  hoverSpeed,
  fadeOutWidth,
  draggable,
}: LogoLoopProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(1);

  useEffect(() => {
    const root = rootRef.current!;
    const track = trackRef.current!;
    const first = firstRef.current!;
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const dirSign = direction === "left" ? 1 : -1;
    let period = 0;
    let offset = 0;
    let velocity = 0;
    let push = 0;
    let scrolled = { y: window.scrollY, at: 0 };
    let raf = 0;
    let last = 0;
    let glide = false;
    let visible = typeof IntersectionObserver === "undefined";
    let hovered = false;
    let focused = false;
    let drag: Drag | null = null;
    let suppressUntil = 0;

    const wrap = (value: number) => ((value % period) + period) % period;
    const render = () => {
      track.style.transform = `translate3d(${-offset}px, 0px, 0px)`;
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = last = velocity = 0;
      glide = false;
    };
    const canRun = () =>
      period > 0 &&
      visible &&
      !document.hidden &&
      !query.matches &&
      !focused &&
      !drag;
    const frame = (now: number) => {
      raf = 0;
      if (!canRun()) return stop();
      const dt = last ? clamp((now - last) / 1000, 0, 0.1) : 0;
      last = now;
      push *= Math.exp(-dt / PUSH_TAU);
      if (push < 1) push = 0;
      const target = (hovered ? hoverSpeed : speed + push) * dirSign;
      velocity +=
        (target - velocity) *
        (1 - Math.exp(-dt / (glide ? GLIDE_TAU : SMOOTH_TAU)));
      if (Math.abs(velocity - target) < 0.01) {
        velocity = target;
        glide = false;
      }
      offset = wrap(offset + velocity * dt);
      render();
      if (velocity || target) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!canRun() || (hovered && hoverSpeed === 0 && !glide)) return stop();
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    function clearDrag() {
      const pointer = drag?.id;
      drag = null;
      delete root.dataset.dragging;
      if (pointer !== undefined && root.hasPointerCapture(pointer)) {
        root.releasePointerCapture(pointer);
      }
    }

    function revealFocusedLogo() {
      const link = document.activeElement;
      if (
        !(link instanceof HTMLElement) ||
        !first.contains(link) ||
        !link.matches(":focus-visible")
      )
        return;
      const item = link.closest("li");
      if (!item) return;
      const { left, right } = item.getBoundingClientRect();
      const viewport = root.getBoundingClientRect();
      if (left < viewport.left + 4 || right > viewport.right - 4) {
        offset = clamp(
          offset + (left + right - viewport.left - viewport.right) / 2,
          0,
          period - 0.001,
        );
        render();
      }
    }

    function measure() {
      if (query.matches) {
        clearDrag();
        setCopies(1);
        stop();
        track.style.removeProperty("transform");
        return;
      }
      period = first.getBoundingClientRect().width;
      if (!period) return stop();
      setCopies(Math.ceil(root.clientWidth / period) + 1);
      offset = wrap(offset);
      render();
      if (focused) revealFocusedLogo();
      wake();
    }

    function onDown(event: PointerEvent) {
      if (
        !draggable ||
        query.matches ||
        !period ||
        !event.isPrimary ||
        event.button !== 0
      )
        return;
      suppressUntil = 0;
      stop();
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        active: false,
        offset,
        samples: [],
      };
    }

    function onMove(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      const along = event.clientX - drag.x;
      const across = event.clientY - drag.y;
      if (!drag.active) {
        if (
          Math.abs(across) > DRAG_THRESHOLD &&
          Math.abs(across) > Math.abs(along)
        ) {
          clearDrag();
          return wake();
        }
        if (Math.abs(along) < DRAG_THRESHOLD) return;
        drag.active = true;
        root.setPointerCapture(event.pointerId);
        root.dataset.dragging = "";
      }
      offset = wrap(drag.offset - along);
      render();
      const now = performance.now();
      drag.samples.push([now, event.clientX]);
      while (drag.samples.length > 2 && now - drag.samples[0][0] > 100)
        drag.samples.shift();
    }

    function endDrag(event: PointerEvent, cancelled: boolean) {
      if (!drag || event.pointerId !== drag.id) return;
      const { active, samples } = drag;
      clearDrag();
      if (active) {
        const now = performance.now();
        suppressUntil = now + 400;
        const start = samples[0];
        const end = samples.at(-1);
        if (
          !cancelled &&
          end &&
          end[0] > start[0] &&
          now - end[0] < 80 &&
          !hovered
        ) {
          velocity = clamp(
            (1000 * (start[1] - end[1])) / (end[0] - start[0]),
            -MAX_FLING,
            MAX_FLING,
          );
          glide = Math.abs(velocity) > 30;
        }
      }
      if (focused) revealFocusedLogo();
      wake();
    }

    // Scrolling drives the logos along faster, easing back to their own pace.
    window.addEventListener(
      "scroll",
      () => {
        const at = performance.now();
        const y = window.scrollY;
        const elapsed = at - scrolled.at;
        if (elapsed < 120 && elapsed > 0)
          push = clamp((Math.abs(y - scrolled.y) / elapsed) * 180, push, MAX_PUSH);
        scrolled = { y, at };
      },
      { ...options, passive: true },
    );
    root.addEventListener(
      "pointerenter",
      (event) => {
        hovered = event.pointerType !== "touch";
        wake();
      },
      options,
    );
    root.addEventListener(
      "pointerleave",
      () => {
        hovered = false;
        wake();
      },
      options,
    );
    root.addEventListener("pointerdown", onDown, options);
    root.addEventListener("pointermove", onMove, options);
    window.addEventListener(
      "pointerup",
      (event) => endDrag(event, false),
      options,
    );
    window.addEventListener(
      "pointercancel",
      (event) => endDrag(event, true),
      options,
    );
    root.addEventListener(
      "lostpointercapture",
      (event) => endDrag(event, true),
      options,
    );
    root.addEventListener(
      "click",
      (event) => {
        if (event.detail > 0 && performance.now() < suppressUntil) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
      { ...options, capture: true },
    );
    root.addEventListener(
      "mousedown",
      (event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("[aria-hidden=true] a")
        ) {
          event.preventDefault();
        }
      },
      options,
    );
    root.addEventListener(
      "focusin",
      () => {
        focused = true;
        stop();
        if (!drag && !query.matches && period) revealFocusedLogo();
      },
      options,
    );
    root.addEventListener(
      "focusout",
      (event) => {
        if (root.contains(event.relatedTarget as Node | null)) return;
        focused = false;
        wake();
      },
      options,
    );

    const resize = new ResizeObserver(measure);
    resize.observe(root);
    resize.observe(first);
    const intersection =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            wake();
          })
        : null;
    intersection?.observe(root);
    query.addEventListener("change", measure, options);
    document.addEventListener("visibilitychange", wake, options);
    root.dataset.ready = "";
    root.dataset.draggable = String(draggable);

    return () => {
      listeners.abort();
      resize.disconnect();
      intersection?.disconnect();
      stop();
      clearDrag();
      delete root.dataset.ready;
      delete root.dataset.draggable;
      track.style.removeProperty("transform");
    };
  }, [direction, draggable, hoverSpeed, speed]);

  const lists = useMemo(
    () =>
      Array.from({ length: copies }, (_, copy) => (
        <ul
          key={copy}
          ref={copy === 0 ? firstRef : undefined}
          role="list"
          className={styles.list}
          aria-hidden={copy > 0 || undefined}
        >
          {logos.map(({ id, title, node, href }) => {
            const content = (
              <>
                {node}
                <span className="sr-only">{title}</span>
              </>
            );
            return (
              <li key={id} className={styles.item}>
                {href ? (
                  <a
                    className={styles.content}
                    href={href}
                    draggable={false}
                    tabIndex={copy > 0 ? -1 : undefined}
                    aria-label={`Visit ${title}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={styles.content}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )),
    [copies, logos],
  );

  return (
    <div className={styles.gallery}>
      <div
        ref={rootRef}
        className={styles.loop}
        role="region"
        aria-label={ariaLabel}
        style={
          {
            "--loop-gap": `${gap}px`,
            "--logo-height": `${logoHeight}px`,
            "--edge-mask": fadeMask(fadeOutWidth),
          } as CSSProperties
        }
      >
        <div ref={trackRef} className={styles.track}>
          {lists}
        </div>
      </div>
    </div>
  );
}

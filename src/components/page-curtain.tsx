"use client";

import { animate } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext, Suspense, useContext, useEffect, useRef, useTransition,
  type ComponentProps, type ReactNode,
} from "react";
import { selectCurtainPreset, type CurtainPhase, type CurtainOrigin } from "./curtain-presets";
import styles from "./page-curtain.module.css";

type LinkProps = ComponentProps<typeof Link>;
type NavigationOptions = Pick<LinkProps, "replace" | "scroll" | "transitionTypes">;
type Navigation = {
  origin: string;
  activation: CurtainOrigin;
  preset: ReturnType<typeof selectCurtainPreset>;
  phase: "cover" | "waiting" | "reveal";
  animation?: { stop: () => void };
  timeout?: number;
};

const navigateWithCurtain = createContext<
  ((href: string, options: NavigationOptions, activation: CurtainOrigin | null) => boolean) | null
>(null);
const ease = [0.45, 0, 0.2, 1] as const;

function play(panel: HTMLDivElement, navigation: Navigation, phase: CurtainPhase) {
  const { activation, preset } = navigation;
  const keyframes = preset.effect(phase, {
    ...activation,
    width: panel.clientWidth,
    height: panel.clientHeight,
  });
  panel.style.clipPath = keyframes[0];
  return animate(panel, { clipPath: keyframes }, { duration: preset.duration, ease });
}

function RouteCommit({ onCommit, pending }: {
  onCommit: (pathname: string) => void;
  pending: boolean;
}) {
  const pathname = usePathname();
  useEffect(() => {
    if (!pending) onCommit(pathname);
  }, [onCommit, pathname, pending]);
  return null;
}

export function PageCurtain({ children, enabled = true }: {
  children: ReactNode;
  enabled?: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const curtain = useRef<HTMLDivElement>(null);
  const active = useRef<Navigation | null>(null);
  const previous = useRef<string | null>(null);

  function reset() {
    const current = active.current;
    active.current = null;
    if (current) {
      window.clearTimeout(current.timeout);
      current.animation?.stop();
    }
    if (curtain.current) {
      curtain.current.hidden = true;
      curtain.current.style.removeProperty("clip-path");
      delete curtain.current.dataset.preset;
    }
  }

  useEffect(() => {
    window.addEventListener("popstate", reset);
    return () => {
      window.removeEventListener("popstate", reset);
      reset();
    };
  }, []);

  function begin(
    href: string,
    { scroll, replace, transitionTypes }: NavigationOptions,
    activation: CurtainOrigin | null,
  ) {
    const panel = curtain.current;
    const destination = new URL(href, location.href);
    if (destination.origin !== location.origin) return false;
    const samePage = destination.pathname === location.pathname;
    if (samePage && destination.hash) return false;
    if (active.current) return true;
    if (samePage || !enabled || !panel || matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.querySelector("#som-intro[open]")?.getClientRects().length) return false;

    const preset = selectCurtainPreset(previous.current, Math.random());
    previous.current = preset.id;
    const current: Navigation = {
      origin: location.pathname,
      activation: activation ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      phase: "cover",
      preset,
    };
    active.current = current;
    panel.dataset.phase = "cover";
    panel.dataset.preset = preset.id;
    panel.hidden = false;

    const animation = play(panel, current, "cover");
    current.animation = animation;
    void animation.then(() => {
      if (active.current !== current) return;
      panel.style.clipPath = "none";
      current.phase = "waiting";
      panel.dataset.phase = "waiting";
      // Fail open if navigation is interrupted or the server never responds.
      current.timeout = window.setTimeout(reset, 12_000);
      startTransition(() => {
        const method = replace ? router.replace : router.push;
        method(destination.pathname + destination.search + destination.hash, { scroll, transitionTypes });
      });
    });
    return true;
  }

  function onCommit(pathname: string) {
    const panel = curtain.current;
    const current = active.current;
    if (!panel || current?.phase !== "waiting" || pathname === current.origin) return;

    current.phase = "reveal";
    const main = Array.from(document.querySelectorAll("main")).find((element) => element.getClientRects().length);
    const images = Array.from(main?.querySelectorAll<HTMLImageElement>("img") ?? []).filter((image) => {
      if (image.loading === "lazy") return false;
      const bounds = image.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top < window.innerHeight;
    });

    void Promise.allSettled(images.map((image) => image.decode())).then(() => {
      if (active.current !== current) return;
      window.clearTimeout(current.timeout);
      panel.dataset.phase = "reveal";
      if (main) {
        if (!main.hasAttribute("tabindex")) main.tabIndex = -1;
        main.focus({ preventScroll: true });
      }

      const animation = play(panel, current, "reveal");
      current.animation = animation;
      void animation.then(() => {
        if (active.current === current) reset();
      });
    });
  }

  return (
    <navigateWithCurtain.Provider value={begin}>
      <Suspense>
        <RouteCommit onCommit={onCommit} pending={pending} />
      </Suspense>
      <div ref={curtain} className={styles.curtain} aria-hidden="true" hidden />
      {children}
    </navigateWithCurtain.Provider>
  );
}

export function CurtainLink({ href, onClick, onNavigate, ...props }: LinkProps) {
  const navigate = useContext(navigateWithCurtain);
  const activation = useRef<CurtainOrigin | null>(null);
  return (
    <Link
      {...props}
      href={href}
      onClick={(event) => {
        if (event.detail > 0) {
          activation.current = { x: event.clientX, y: event.clientY };
        } else {
          const bounds = event.currentTarget.getBoundingClientRect();
          activation.current = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
        }
        queueMicrotask(() => { activation.current = null; });
        onClick?.(event);
      }}
      onNavigate={(event) => {
        let cancelled = false;
        onNavigate?.({ preventDefault: () => {
          cancelled = true;
          event.preventDefault();
        } });
        if (!cancelled && typeof href === "string" && navigate?.(href, props, activation.current)) {
          event.preventDefault();
        }
      }}
    />
  );
}

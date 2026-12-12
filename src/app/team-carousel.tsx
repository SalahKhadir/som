"use client";

import Image from "next/image";
import { animate, inView, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { teamCategories, teamMembers, type TeamMember } from "@/content/team";
import styles from "./home.module.css";

const memberCount = teamMembers.length;
const visibleNeighbors = 3;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const spring = { type: "spring", stiffness: 420, damping: 42, restDelta: 0.001 } as const;

function wrap(index: number) {
  return ((index % memberCount) + memberCount) % memberCount;
}

function offsetFrom(index: number, center: number) {
  const half = memberCount / 2;
  return wrap(index - center + half) - half;
}

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// "waiting": far below the fold. "near": about to be seen. "used": being browsed.
type Loading = "waiting" | "near" | "used";

type Drag = {
  pointerId: number;
  originX: number;
  originY: number;
  lastX: number;
  lastTime: number;
  velocity: number;
  start: number;
  step: number;
  tracking: boolean;
};

function TeamPortrait({
  member,
  index,
  active,
  position,
  fan,
  loadRadius,
  reducedMotion,
  onSelect,
}: {
  member: TeamMember;
  index: number;
  active: number;
  position: MotionValue<number>;
  fan: MotionValue<number>;
  loadRadius: number;
  reducedMotion: boolean;
  onSelect: (index: number, moveFocus: boolean) => void;
}) {
  const distanceFromActive = Math.abs(offsetFrom(index, active));
  const isActive = index === active;
  const isNearby = distanceFromActive <= visibleNeighbors;
  const [imageFailed, setImageFailed] = useState(false);
  const offset = useTransform(position, (center) => offsetFrom(index, center));
  const transform = useTransform([offset, fan], ([relative, open]: number[]) => {
    const distance = Math.abs(relative);
    const direction = Math.sign(relative);
    const near = Math.min(distance, 1);
    const farther = Math.max(distance - 1, 0);
    const x = open * direction * (near * 70 + farther * 42);
    const depth = reducedMotion ? 0 : -96 * near - 72 * farther;
    const angle = reducedMotion ? 0 : -open * direction * (42 * near + Math.min(farther, 2) * 3);
    const scale = 1 - Math.min(distance, 4) * 0.07;

    return `translate3d(${x}%, 0, ${depth}px) rotateY(${angle}deg) scale(${scale})`;
  });
  const distance = useTransform(offset, Math.abs);
  const opacity = useTransform(distance, [3, 3.75], [1, 0]);
  const shade = useTransform(distance, [0, 1, 2, 3], [0, 0.16, 0.34, 0.53]);
  const zIndex = useTransform(distance, (relative) => memberCount - Math.round(relative * 2));

  return (
    <motion.div
      className={styles.teamPortrait}
      data-member={member.id}
      data-current={isActive ? "true" : undefined}
      data-outer={distanceFromActive === visibleNeighbors ? "true" : undefined}
      aria-hidden={!isNearby}
      style={{ transform, opacity, zIndex }}
    >
      {distanceFromActive <= loadRadius && (
        member.portraitPath && !imageFailed ? (
          <Image
            src={member.portraitPath}
            alt={`Portrait of ${member.displayName}`}
            width={2048}
            height={2560}
            sizes="(max-width: 599px) 70vw, (max-width: 945px) 39vw, 368px"
            draggable={false}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className={styles.portraitPlaceholder}>Portrait unavailable</span>
        )
      )}
      <motion.span aria-hidden className={styles.teamPortraitShade} style={{ opacity: shade }} />
      {isNearby && !isActive && (
        <button
          className={styles.teamPreview}
          type="button"
          aria-label={`Show ${member.displayName}`}
          tabIndex={-1}
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => onSelect(index, document.activeElement === event.currentTarget)}
        />
      )}
    </motion.div>
  );
}

export function TeamCarousel() {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState<Loading>("waiting");
  const position = useMotionValue(0);
  const fan = useMotionValue(1);
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const previousButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const member = teamMembers[active];

  useEffect(() => {
    if (reducedMotion) position.jump(target.current);
    return () => position.stop();
  }, [position, reducedMotion]);

  useEffect(
    () =>
      inView(
        stage.current!,
        () => setLoading((current) => (current === "waiting" ? "near" : current)),
        { margin: "100% 0px" },
      ),
    [],
  );

  // The portraits wait as one stack below the fold, then fan out once.
  useEffect(() => {
    const element = stage.current!;
    if (reducedMotion || element.getBoundingClientRect().top < window.innerHeight) return;

    fan.jump(0);
    const stop = inView(
      element,
      () => {
        animate(fan, 1, { type: "spring", stiffness: 90, damping: 15 });
      },
      { amount: 0.35 },
    );
    return () => {
      stop();
      fan.jump(1);
    };
  }, [fan, reducedMotion]);

  function select(next: number, velocity = 0) {
    target.current = next;
    setLoading("used");
    setActive(wrap(next));

    if (reducedMotion) {
      position.jump(next);
    } else {
      animate(position, next, { ...spring, velocity });
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      select(target.current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;

    setLoading("used");
    suppressClick.current = false;
    drag.current = {
      pointerId: event.pointerId,
      originX: event.clientX,
      originY: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      start: 0,
      step: Math.max(80, (event.currentTarget.firstElementChild?.clientWidth ?? 0) * 0.7),
      tracking: false,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || event.pointerId !== gesture.pointerId) return;

    const dx = event.clientX - gesture.originX;
    const dy = event.clientY - gesture.originY;
    if (!gesture.tracking) {
      if (Math.abs(dy) > 6 && Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      if (Math.abs(dx) < 6) return;

      gesture.tracking = true;
      gesture.start = position.get();
      position.stop();
      event.currentTarget.setPointerCapture(event.pointerId);
      suppressClick.current = true;
      setDragging(true);
    }

    const elapsed = Math.max(1, event.timeStamp - gesture.lastTime);
    gesture.velocity = (gesture.lastX - event.clientX) / elapsed / gesture.step * 1000;
    gesture.lastX = event.clientX;
    gesture.lastTime = event.timeStamp;
    const travel = -dx / gesture.step;
    const limited = Math.max(-1, Math.min(1, travel));
    if (!reducedMotion) position.set(gesture.start + limited + (travel - limited) * 0.12);
  }

  function finishGesture(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || event.pointerId !== gesture.pointerId) return;

    drag.current = null;
    if (!gesture.tracking) return;
    setDragging(false);

    if (cancelled) {
      select(target.current);
      return;
    }

    const travel = (gesture.originX - event.clientX) / gesture.step;
    const velocity = event.timeStamp - gesture.lastTime < 90 ? gesture.velocity : 0;
    const projection = Math.max(-0.32, Math.min(0.32, velocity * 0.12));
    const projected = Math.max(-1, Math.min(1, travel + projection));
    const next = Math.round(gesture.start + projected);
    select(next, Math.max(-3, Math.min(3, velocity)));
  }

  return (
    <div
      className={styles.teamGallery}
      role="group"
      aria-label="Team portraits"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stage}
        className={styles.teamStage}
        data-dragging={dragging ? "true" : undefined}
        data-loading={loading}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishGesture}
        onPointerCancel={(event) => finishGesture(event, true)}
        onLostPointerCapture={(event) => {
          // Implicit touch capture moves from the portrait to the stage when dragging starts.
          if (event.target === event.currentTarget) finishGesture(event, true);
        }}
        onPointerLeave={(event) => {
          if (!drag.current?.tracking) finishGesture(event, true);
        }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {teamMembers.map((portrait, index) => (
          <TeamPortrait
            key={portrait.id}
            member={portrait}
            index={index}
            active={active}
            position={position}
            fan={fan}
            loadRadius={loading === "used" ? visibleNeighbors + 1 : visibleNeighbors}
            reducedMotion={reducedMotion}
            onSelect={(selected, moveFocus) => {
              if (moveFocus) previousButton.current?.focus({ preventScroll: true });
              select(target.current + offsetFrom(selected, target.current));
            }}
          />
        ))}
      </div>

      <div className={styles.teamCaptionRow}>
        <button
          className={styles.teamControl}
          type="button"
          aria-label="Previous team member"
          ref={previousButton}
          onClick={() => select(target.current - 1)}
        >
          <span className={styles.teamEar} aria-hidden="true" />
        </button>
        <div className={styles.teamCaption} role="status" aria-atomic="true">
          <p className={styles.teamCategory}>{teamCategories[member.group]}</p>
          <h3 className={styles.teamMemberName}>
            <span key={member.id} className="sound-in">{member.displayName}</span>
          </h3>
          <p className={styles.teamMemberRole}>{member.role}</p>
          <span className="sr-only">{active + 1} of {memberCount}</span>
        </div>
        <button
          className={styles.teamControl}
          type="button"
          aria-label="Next team member"
          onClick={() => select(target.current + 1)}
        >
          <span className={`${styles.teamEar} ${styles.teamEarRight}`} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

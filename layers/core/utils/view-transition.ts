/**
 * Animated whole-page changes (theme, language) using the browser's View Transitions.
 * Browsers without them, and people who asked for reduced motion, get the instant change.
 * The CSS for each kind lives in motion.css under html[data-vt="..."].
 */
import type { ViewTransitionKind } from "../types/view-transition";

// The theme change grows out of the last click or tap.
let point: { x: number; y: number } | null = null;

export function trackPointer() {
  window.addEventListener(
    "pointerdown",
    (e) => (point = { x: e.clientX, y: e.clientY }),
    {
      capture: true,
      passive: true,
    },
  );
}

/** Where the user last pressed; the top centre before any press. */
export function lastPointer() {
  return point ?? { x: window.innerWidth / 2, y: window.innerHeight / 3 };
}

function revealFromPointer(root: HTMLElement) {
  const x = point?.x ?? window.innerWidth / 2;
  const y = point?.y ?? 0;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  root.animate(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${radius}px at ${x}px ${y}px)`,
      ],
    },
    {
      duration: 500,
      easing: "ease-in-out",
      pseudoElement: "::view-transition-new(root)",
    },
  );
}

export async function withViewTransition(
  update: () => unknown,
  kind: ViewTransitionKind,
) {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    await update();
    return;
  }

  const root = document.documentElement;
  root.dataset.vt = kind;
  const transition = document.startViewTransition(async () => {
    await update();
    await nextTick(); // let Vue paint the new state before the browser captures it
  });

  if (kind === "theme") {
    // `ready` rejects when the browser skips the animation; the change still applies.
    transition.ready.then(() => revealFromPointer(root)).catch(() => {});
  }

  try {
    await transition.finished;
  } finally {
    delete root.dataset.vt;
  }
}
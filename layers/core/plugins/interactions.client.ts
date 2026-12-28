/**
 * Pointer interactions, ported from the portfolio and driven by one delegated listener:
 *  - cards: a glow follows the pointer (--mx / --my) and the card tilts toward it;
 *  - buttons with an arrow icon: pulled gently toward the pointer.
 * Mouse-like pointers only. Reduced motion keeps the glow and drops the movement.
 */
const CARD = ".sm-card";
const MAGNET = ".sm-btn:has([class*='sm-arrow'])";
const EASING = 0.16;

interface Motion {
  kind: "card" | "magnet";
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

export default defineNuxtPlugin(() => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motions = new Map<HTMLElement, Motion>();
  let frame = 0;
  let card: HTMLElement | null = null;
  let magnet: HTMLElement | null = null;

  const tick = () => {
    frame = 0;
    motions.forEach((m, el) => {
      m.x += (m.targetX - m.x) * EASING;
      m.y += (m.targetY - m.y) * EASING;
      const settled =
        !m.targetX && !m.targetY && Math.abs(m.x) < 0.02 && Math.abs(m.y) < 0.02;
      if (settled) {
        el.style.transform = "";
        motions.delete(el);
        return;
      }
      el.style.transform =
        m.kind === "card"
          ? `perspective(900px) rotateX(${m.y.toFixed(2)}deg) rotateY(${m.x.toFixed(2)}deg)`
          : `translate(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px)`;
    });
    if (motions.size) frame = requestAnimationFrame(tick);
  };

  const aim = (el: HTMLElement, kind: Motion["kind"], targetX: number, targetY: number) => {
    const m = motions.get(el) ?? { kind, x: 0, y: 0, targetX, targetY };
    m.targetX = targetX;
    m.targetY = targetY;
    motions.set(el, m);
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const release = (el: HTMLElement | null, kind: Motion["kind"]) => {
    if (!el) return;
    if (motions.has(el)) aim(el, kind, 0, 0);
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const target = event.target as Element | null;
    // A dialog is a panel to work in, not a card to tilt.
    const found = target?.closest<HTMLElement>(CARD) ?? null;
    const nextCard = found?.tagName === "DIALOG" ? null : found;
    const nextMagnet = target?.closest<HTMLElement>(MAGNET) ?? null;

    if (card !== nextCard) release(card, "card");
    if (magnet !== nextMagnet) release(magnet, "magnet");
    card = nextCard;
    magnet = nextMagnet;

    if (card) {
      const rect = card.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      card.style.setProperty("--mx", `${px}px`);
      card.style.setProperty("--my", `${py}px`);
      if (!reduced.matches) {
        const tilt = tiltAngles(px, py, rect.width, rect.height);
        aim(card, "card", tilt.x, tilt.y);
      }
    }

    if (magnet && !reduced.matches) {
      const rect = magnet.getBoundingClientRect();
      aim(
        magnet,
        "magnet",
        magnetOffset(event.clientX - (rect.left + rect.width / 2)),
        magnetOffset(event.clientY - (rect.top + rect.height / 2)),
      );
    }
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    release(card, "card");
    release(magnet, "magnet");
    card = magnet = null;
  });
});

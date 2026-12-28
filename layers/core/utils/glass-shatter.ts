/**
 * Page change as breaking glass, without sound. `freezePage` lays a copy of the
 * current screen over the app, cut into shards; calling the returned function
 * after the next page has rendered makes the shards fall away.
 * Plain DOM clipping and 3D transforms: no canvas, WebGL or screenshot library.
 */
import type { Point, Shard } from "../types/shatter";

const SVG = "http://www.w3.org/2000/svg";

/** A still copy of the screen as it looks now. */
function copyScreen(source: HTMLElement): HTMLElement {
  const copy = source.cloneNode(true) as HTMLElement;
  // cloneNode drops what the user typed or picked.
  const fields = "input, select, textarea";
  const originals = source.querySelectorAll<HTMLInputElement>(fields);
  copy.querySelectorAll<HTMLInputElement>(fields).forEach((field, i) => {
    field.value = originals[i]!.value;
    field.checked = originals[i]!.checked;
  });
  copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  copy.removeAttribute("id");
  copy.style.cssText = `position:absolute;left:0;top:${-window.scrollY}px;width:100%`;
  // Sticky elements cannot stick inside the copy, so move them down by the scroll distance.
  copy
    .querySelector("aside")
    ?.style.setProperty("transform", `translateY(${window.scrollY}px)`);
  return copy;
}

function createShard(shard: Shard, screen: HTMLElement): HTMLElement {
  const piece = document.createElement("div");
  piece.className = "sm-shard";
  const polygon = shard.corners.map((c) => `${c.x}px ${c.y}px`).join(",");
  piece.style.clipPath = `polygon(${polygon})`;
  piece.style.transformOrigin = `${shard.centre.x}px ${shard.centre.y}px`;

  // The crack line and the light catching the glass.
  const edge = document.createElementNS(SVG, "svg");
  edge.classList.add("sm-shard-edge");
  const outline = document.createElementNS(SVG, "polygon");
  outline.setAttribute(
    "points",
    shard.corners.map((c) => `${c.x},${c.y}`).join(" "),
  );
  edge.append(outline);

  piece.append(screen.cloneNode(true), edge);
  return piece;
}

function fall(piece: HTMLElement, shard: Shard, impact: Point, reach: number) {
  const dx = shard.centre.x - impact.x;
  const dy = shard.centre.y - impact.y;
  const distance = Math.hypot(dx, dy) || 1;
  const push = 60 + Math.random() * 140;
  const spin = () => (Math.random() - 0.5) * 110;

  return piece.animate(
    [
      {
        transform: "translate3d(0,0,0) rotateX(0) rotateY(0) rotateZ(0)",
        opacity: 1,
      },
      {
        offset: 0.35,
        transform: `translate3d(${(dx / distance) * push * 0.4}px, ${(dy / distance) * push * 0.4}px, 60px) rotateX(${spin() * 0.3}deg) rotateY(${spin() * 0.3}deg) rotateZ(${spin() * 0.1}deg)`,
        opacity: 1,
      },
      {
        transform: `translate3d(${(dx / distance) * push}px, ${(dy / distance) * push + window.innerHeight * 0.8}px, 180px) rotateX(${spin()}deg) rotateY(${spin()}deg) rotateZ(${spin() * 0.6}deg)`,
        opacity: 0,
      },
    ],
    // Shards near the impact let go first.
    {
      duration: 750,
      delay: 110 + (distance / reach) * 180,
      easing: "cubic-bezier(.45,.05,.75,.6)",
      fill: "forwards",
    },
  ).finished;
}

export function freezePage(
  source: HTMLElement,
  impact: Point,
): { shatter: () => void; remove: () => void } {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  // Each shard holds a full copy of the screen, so small screens get fewer of them.
  const small = width < 768;
  const shards = fracture(
    width,
    height,
    impact,
    small ? 6 : 8,
    small ? [0.3, 1] : [0.14, 0.42, 1],
  );

  const pane = document.createElement("div");
  pane.className = "sm-shatter";
  pane.setAttribute("aria-hidden", "true");
  pane.inert = true;
  const screen = copyScreen(source);
  const pieces = shards.map((shard) => createShard(shard, screen));
  pane.append(...pieces);
  document.body.append(pane);

  const remove = () => pane.remove();
  const shatter = () => {
    pane.classList.add("sm-shatter-cracked");
    const reach = Math.hypot(width, height);
    // Remove the pane even if an animation is cancelled, so it can never stay on screen.
    Promise.allSettled(
      pieces.map((piece, i) => fall(piece, shards[i]!, impact, reach)),
    ).then(remove);
  };
  return { shatter, remove };
}
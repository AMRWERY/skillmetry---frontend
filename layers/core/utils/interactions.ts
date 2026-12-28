/** Numbers taken from the portfolio's pointer interactions. */
const MAX_TILT_DEG = 4;
/** Cards larger than this tilt proportionally less. */
const FULL_TILT_WIDTH = 360;
const FULL_TILT_HEIGHT = 200;
const MAGNET_PULL = 0.28;
const MAGNET_MAX_PX = 10;

/** rotateY follows the pointer's x; rotateX is its y, inverted. */
export function tiltAngles(px: number, py: number, width: number, height: number) {
  const nx = (px / width - 0.5) * 2;
  const ny = (py / height - 0.5) * 2;
  const maxY = MAX_TILT_DEG * Math.min(1, FULL_TILT_WIDTH / width);
  const maxX = MAX_TILT_DEG * Math.min(1, FULL_TILT_HEIGHT / height);
  return { x: nx * maxY + 0, y: -ny * maxX + 0 };
}

export function magnetOffset(distance: number): number {
  const pulled = Math.round(distance * MAGNET_PULL * 100) / 100;
  return Math.max(-MAGNET_MAX_PX, Math.min(MAGNET_MAX_PX, pulled));
}

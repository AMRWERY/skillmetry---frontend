import type { Point, Shard } from "../types/shatter";

const between = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Cracks a width × height pane like struck glass: rays leave the impact point and
 * rings cross them. Neighbouring shards share corners, so the pane has no gaps.
 */
export function fracture(
  width: number,
  height: number,
  impact: Point,
  rays: number,
  rings: number[],
): Shard[] {
  const reach = Math.hypot(
    Math.max(impact.x, width - impact.x),
    Math.max(impact.y, height - impact.y),
  );
  const angles = Array.from(
    { length: rays },
    (_, i) => ((i + between(-0.3, 0.3)) / rays) * Math.PI * 2,
  );

  // grid[ray][ring] is where that ray meets that ring; ring 0 is the impact point itself.
  const grid = angles.map((angle) => [
    impact,
    ...rings.map((ring, i) => {
      // The last ring lies well outside the pane so the shards reach every corner.
      const radius =
        i === rings.length - 1 ? reach * 2 : reach * ring * between(0.75, 1.25);
      return {
        x: impact.x + Math.cos(angle) * radius,
        y: impact.y + Math.sin(angle) * radius,
      };
    }),
  ]);

  return grid.flatMap((ray, i) => {
    const next = grid[(i + 1) % rays]!;
    return rings.map((_, ring) => {
      const corners =
        ring === 0
          ? [impact, ray[1]!, next[1]!]
          : [ray[ring]!, ray[ring + 1]!, next[ring + 1]!, next[ring]!];
      // Centre of the visible part, which is what a shard should spin around.
      const inside = corners.map((c) => ({
        x: Math.min(width, Math.max(0, c.x)),
        y: Math.min(height, Math.max(0, c.y)),
      }));
      const centre = {
        x: inside.reduce((sum, c) => sum + c.x, 0) / inside.length,
        y: inside.reduce((sum, c) => sum + c.y, 0) / inside.length,
      };
      return { corners, centre };
    });
  });
}
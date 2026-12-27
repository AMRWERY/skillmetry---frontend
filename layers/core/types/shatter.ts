export interface Point {
  x: number;
  y: number;
}

export interface Shard {
  /** Corners in viewport pixels, in drawing order. */
  corners: Point[];
  centre: Point;
}

/// <reference path="./vector.d.ts" />
/// <reference path="./object.d.ts" />

interface Physics {}

/**
 * Physics settings and collision queries for the current game.
 *
 * @see {@link https://api.tabletopsimulator.com/physics/ | Physics}
 */
interface PhysicsConstructor {
  /** How far play extends from the center. Ranges from 0 to 1 and defaults to 0.5. */
  play_area: number;

  /**
   * Traces a ray or sweeps a sphere or box. Returns hits in contact order, nearest first.
   * Check for an empty array before reading the first hit.
   *
   * Running 30 or more casts at once can stall or crash the game. Spread large batches
   * across frames.
   *
   * @example
   * ```ts
   * const hits = Physics.cast({
   *   type: CastType.Ray,
   *   origin: Vector(0, 10, 0),
   *   direction: Vector(0, -1, 0),
   *   max_distance: 12,
   * });
   * const first = hits[0];
   * if (first !== undefined) log(first.hit_object.getGUID(), 'Nearest hit');
   * ```
   * @see {@link https://api.tabletopsimulator.com/physics/#cast | cast}
   */
  cast(this: void, parameters: CastParameters): HitObjects[];

  /**
   * Returns the gravity vector. Its length gives the strength of the pull.
   *
   * @example
   * ```ts
   * const gravity = Physics.getGravity();
   * log(gravity.magnitude(), 'Gravity strength');
   * ```
   * @see {@link https://api.tabletopsimulator.com/physics/#getgravity | getGravity}
   */
  getGravity(this: void): Vector;

  /**
   * Sets gravity for the whole game. A negative Y component pulls objects downward.
   *
   * @example
   * ```ts
   * const halfGravity = Physics.getGravity().scale(0.5);
   * Physics.setGravity(halfGravity);
   * ```
   * @see {@link https://api.tabletopsimulator.com/physics/#setgravity | setGravity}
   */
  setGravity(this: void, direction: VectorInput): boolean;
}

/**
 * Finds objects with casts and controls the play area and gravity.
 *
 * @see {@link https://api.tabletopsimulator.com/physics/ | Physics}
 */
declare var Physics: PhysicsConstructor;

/**
 * Shape to trace with `Physics.cast`. Rays ignore `size` and `orientation`.
 *
 * @see {@link https://api.tabletopsimulator.com/physics/#cast | Cast shapes}
 */
declare const enum CastType {
  Ray = 1,
  Sphere = 2,
  Box = 3,
}

/**
 * Shape, starting position and travel for a single cast. For a stationary sphere,
 * set `max_distance` to 0 and use the same radius on all three axes.
 *
 * @example
 * ```ts
 * const nearby = Physics.cast({
 *   type: CastType.Sphere,
 *   origin: self.getPosition(),
 *   size: Vector(3, 3, 3),
 *   direction: Vector(0, 1, 0),
 *   max_distance: 0,
 * });
 * log(nearby.length, 'Objects in range');
 * ```
 * @see {@link https://api.tabletopsimulator.com/physics/#cast | Cast parameters}
 */
type CastParameters = {
  /** Starting position in world coordinates. */
  origin?: VectorInput;

  /** Direction of travel. Without a direction the shape stays at its origin. */
  direction?: VectorInput;

  /** Choose a ray, sphere or box with `CastType`. */
  type?: CastType;

  /** Sphere radius on each axis or box dimensions. */
  size?: VectorInput;

  /** Rotation of the box in degrees. Defaults to no rotation. */
  orientation?: VectorInput;

  /** Maximum travel distance. Defaults to infinity. Use 0 to test only the starting volume. */
  max_distance?: number;

  /** Draws the cast for inspection. Results return immediately, before the animation finishes. */
  debug?: boolean;
};

/**
 * One contact in the array returned by `Physics.cast`.
 *
 * @see {@link https://api.tabletopsimulator.com/physics/#cast | Cast results}
 */
type HitObjects = {
  /** Point of contact in world coordinates. */
  point: Vector;

  /** Surface normal at the contact point. */
  normal: Vector;

  /** Distance from the cast origin to the contact point. */
  distance: number;

  /** The object the cast touched. */
  hit_object: GObject;
};

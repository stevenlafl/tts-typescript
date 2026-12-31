interface Time {}

/**
 * Unity's frame and physics clocks.
 * @see {@link https://api.tabletopsimulator.com/time/ | Time}
 */
interface TimeConstructor {
  /** Seconds since the game started. Subtract an earlier reading to measure elapsed time. */
  readonly time: number;

  /** Seconds since the previous frame. Multiply a speed by this to get the distance per frame. */
  readonly delta_time: number;

  /** Seconds between physics updates. */
  readonly fixed_delta_time: number;

  /** Seconds from game startup to the start of the most recent physics update. */
  readonly fixed_time: number;

  /** Number of frames since the game started. */
  readonly frame_count: number;
}

/**
 * Read the game clock or count frames. Use `Wait` to schedule a callback.
 *
 * @example
 * ```ts
 * const start = Time.time;
 * Wait.frames(() => log(Time.time - start, 'Seconds for 60 frames'), 60);
 * ```
 * @see {@link https://api.tabletopsimulator.com/time/ | Time}
 */
declare var Time: TimeConstructor;

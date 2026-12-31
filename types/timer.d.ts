interface Timer {}

/**
 * Callbacks scheduled by name. Global and all object scripts share the same identifiers.
 * @see {@link https://api.tabletopsimulator.com/timer/ | Timer}
 */
interface TimerConstructor {
  /**
   * Call a named function after a delay. The timer removes itself after the last call.
   * In an object script, put the callback on `globalThis` so TTS can find it by name.
   *
   * @deprecated Use `Wait.time` for seconds or `Wait.frames` for frames.
   * @example
   * ```ts
   * Object.assign(globalThis, {
   *   remind(this: void, data: { message: string }) {
   *     print(data.message);
   *   },
   * });
   * Timer.create({
   *   identifier: 'turn-' + self.getGUID(),
   *   function_name: 'remind',
   *   parameters: { message: 'Ten seconds left!' },
   *   delay: 50,
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/timer/#create | Timer.create}
   */
  create(this: void, parameters: CreateTimer): boolean;

  /**
   * Cancel a named timer before its next call. Use the same identifier you passed to `create`.
   *
   * @deprecated For callbacks scheduled with `Wait`, pass the numeric ID to `Wait.stop`.
   * @example
   * ```ts
   * Timer.destroy('turn-' + self.getGUID());
   * ```
   * @see {@link https://api.tabletopsimulator.com/timer/#destroy | Timer.destroy}
   */
  destroy(this: void, identifier: string): boolean;
}

/**
 * Schedule a function by name. Global and all object scripts share the same timer identifiers.
 *
 * @deprecated Use `Wait.time` or `Wait.frames` to schedule a callback directly.
 * @see {@link https://api.tabletopsimulator.com/timer/ | Timer}
 */
declare var Timer: TimerConstructor;

/**
 * Settings for a named timer.
 * @see {@link https://api.tabletopsimulator.com/timer/#create | Timer.create}
 */
type CreateTimer = {
  /** Unique name across all scripts. Include the object's GUID to keep copies independent. */
  identifier: string;

  /** Global name of the callback in the owner's script. */
  function_name: string;

  /** Script that defines the callback. Defaults to the object that created the timer. */
  function_owner?: GObject | Global;

  /** Optional table passed to the callback as its argument. */
  parameters?: Record<string, any>;

  /** Seconds before each call. The default of 0 waits one frame. */
  delay?: number;

  /** Total calls. Defaults to 1. Set to 0 to repeat until cancelled. */
  repetitions?: number;
};

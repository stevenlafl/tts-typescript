interface Wait {}

/**
 * Read string and number IDs by index. For object IDs, use `results.get(object)`.
 * @see {@link https://api.tabletopsimulator.com/wait/#collect | Wait.collect}
 */
type WaitResults<Id extends AnyNotNil, Value> = [Id] extends [string | number]
  ? Partial<Record<Id, Value>>
  : ReadonlyLuaMap<Id, Value>;

/**
 * Tracks one response per ID. Call `add` and `reset` on the collection so TypeScriptToLua
 * passes it as the Lua receiver.
 * @see {@link https://api.tabletopsimulator.com/wait/#collect | Wait.collect}
 */
interface WaitCollection<Id extends AnyNotNil, Values extends unknown[]> {
  /** The first value submitted for each ID that has responded so far. */
  readonly results: WaitResults<Id, Values[0]>;

  /**
   * Records a response. The final expected response triggers `on_finished`.
   *
   * @example
   * ```ts
   * const picks = Wait.collect<GObject, [string]>([self], (results) => {
   *   log(results.get(self));
   * });
   * Player.White.showInputDialog('Name this token', (name) => picks.add(self, name));
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#collect | WaitCollection.add}
   */
  add(this: this, id: Id, ...values: Values): void;

  /**
   * Clears the responses so the same IDs can answer again with the same callbacks.
   *
   * @example
   * ```ts
   * const rolls = Wait.collect<'Red' | 'Blue', [number]>(['Red', 'Blue'], (scores) => log(scores));
   * rolls.add('Red', 4);
   * rolls.add('Blue', 4);
   * if (rolls.results.Red === rolls.results.Blue) rolls.reset();
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#collect | WaitCollection.reset}
   */
  reset(this: this): void;
}

/**
 * Schedules callbacks and gathers responses from several sources.
 * @see {@link https://api.tabletopsimulator.com/wait/ | Wait}
 */
interface WaitConstructor {
  /** A response for this ID already exists. */
  readonly COLLECT_DUPLICATE: 1;
  /** The ID was missing from the list passed to `Wait.collect`. */
  readonly COLLECT_UNKNOWN: 2;

  /**
   * Calls `on_finished` once every expected ID has responded. Give each participant a unique ID.
   * In TTS 2.0, `on_add` receives just the values after the ID. Only the first value goes into
   * `results`. For duplicate or unknown IDs, `on_error` receives the reason, ID and values.
   *
   * @example
   * ```ts
   * const bids = Wait.collect<'White' | 'Blue', [number, string]>(
   *   ['White', 'Blue'],
   *   (results) => log(results),
   *   (amount, item) => log(amount, item)
   * );
   * bids.add('White', 5, 'Wool');
   * bids.add('Blue', 3, 'Clay');
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#collect | Wait.collect}
   */
  collect<Id extends AnyNotNil, Values extends unknown[] = unknown[]>(
    this: void,
    expected_ids: readonly Id[],
    on_finished: (this: void, results: WaitResults<Id, Values[0]>) => void,
    on_add?: (this: void, ...values: Values) => void,
    on_error?: (
      this: void,
      reason: WaitConstructor['COLLECT_DUPLICATE' | 'COLLECT_UNKNOWN'],
      id: unknown,
      ...values: Values
    ) => void
  ): WaitCollection<Id, Values>;

  /**
   * Checks `conditionFunc` repeatedly and runs `toRunFunc` once it returns true.
   * Set a timeout in seconds to give up and run `timeoutFunc` instead. By default there's no deadline.
   *
   * @returns The ID to pass to `Wait.stop`.
   * @example
   * ```ts
   * Wait.condition(
   *   () => Player.White.broadcast('Your seat is ready.'),
   *   () => Player.White.seated,
   *   30,
   *   () => printToAll('White is still open.')
   * );
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#condition | Wait.condition}
   */
  condition(
    this: void,
    toRunFunc: (this: void) => void,
    conditionFunc: (this: void) => boolean,
    timeout?: number,
    timeoutFunc?: (this: void) => void
  ): number;

  /**
   * Runs the callback after the requested number of frames. Omit the count for the next frame.
   *
   * @returns The ID to pass to `Wait.stop`.
   * @example
   * ```ts
   * Wait.frames(() => log(Player.White.getSelectedObjects()));
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#frames | Wait.frames}
   */
  frames(this: void, toRunFunc: (this: void) => void, numberFrames?: number): number;

  /**
   * Cancels one callback by the ID returned by `Wait.time`, `Wait.frames` or `Wait.condition`.
   *
   * @example
   * ```ts
   * const reminder = Wait.time(() => Player.White.print('Ready to play?'), 20);
   * Player.White.showConfirmDialog('Ready?', () => Wait.stop(reminder));
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#stop | Wait.stop}
   */
  stop(this: void, id: number): boolean;

  /**
   * Cancels all scheduled waits, including repeating timers. Use `Wait.stop` for one callback.
   *
   * @example
   * ```ts
   * Wait.time(() => printToAll('Round starts soon.'), 10);
   * Wait.time(() => printToAll('Start!'), 15);
   * Player.White.showConfirmDialog('Cancel all timers?', () => Wait.stopAll());
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#stopall | Wait.stopAll}
   */
  stopAll(this: void): void;

  /**
   * Runs the callback after a delay in seconds. The delay also applies between repetitions.
   * The default is one call. Pass `-1` to repeat until canceled.
   *
   * @returns The ID to pass to `Wait.stop`.
   * @example
   * ```ts
   * let secondsLeft = 3;
   * Wait.time(() => {
   *   secondsLeft -= 1;
   *   broadcastToAll(secondsLeft === 0 ? 'Go!' : `${secondsLeft}`);
   * }, 1, 3);
   * ```
   * @see {@link https://api.tabletopsimulator.com/wait/#time | Wait.time}
   */
  time(this: void, toRunFunc: (this: void) => void, seconds: number, repetitions?: number): number;
}

/**
 * Schedules work without pausing the script. The line after a `Wait` call runs immediately.
 * @see {@link https://api.tabletopsimulator.com/wait/ | Wait}
 */
declare var Wait: WaitConstructor;

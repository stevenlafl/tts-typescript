/**
 * Controls for the number shown on a Counter object.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/counter/ | Counter}
 */
interface Counter {
  /**
   * Resets the displayed number to zero.
   *
   * @example
   * ```ts
   * self.Counter?.clear();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/counter/#clear | clear}
   */
  clear(this: void): boolean;

  /**
   * Subtracts one from the displayed number.
   *
   * @example
   * ```ts
   * const lives = self.Counter;
   * if (lives && lives.getValue() > 0) lives.decrement();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/counter/#decrement | decrement}
   */
  decrement(this: void): boolean;

  /**
   * Reads the same number as `self.getValue()` on a Counter.
   *
   * @example
   * ```ts
   * const score = self.Counter?.getValue();
   * if (score !== undefined && score >= 10) broadcastToAll('Game over');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/counter/#getvalue | getValue}
   */
  getValue(this: void): number;

  /**
   * Adds one to the displayed number.
   *
   * @example
   * ```ts
   * const round = self.Counter;
   * if (round) {
   *   round.increment();
   *   log(round.getValue(), 'New round');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/counter/#increment | increment}
   */
  increment(this: void): boolean;

  /**
   * Replaces the displayed number. To add several points, read the current value first.
   *
   * @example
   * ```ts
   * const score = self.Counter;
   * if (score) score.setValue(score.getValue() + 5);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/counter/#setvalue | setValue}
   */
  setValue(this: void, value: number): boolean;
}

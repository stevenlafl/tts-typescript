/**
 * The Digital Clock can show the host's time, count up as a stopwatch or count down as a timer.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/clock/ | Clock}
 */
interface Clock {
  /** Whether the clock is paused. */
  paused: boolean;

  /**
   * Returns elapsed seconds on the stopwatch, remaining seconds on the timer, or 0 in clock mode.
   *
   * @example
   * ```ts
   * const clock = self.Clock;
   * if (clock) log(clock.getValue(), 'Seconds');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/clock/#getvalue | getValue}
   */
  getValue(this: void): number;

  /**
   * Pauses or resumes the stopwatch or timer. Check {@link Clock.paused} before toggling.
   *
   * @example
   * ```ts
   * const clock = self.Clock;
   * if (clock && !clock.paused) clock.pauseStart();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/clock/#pausestart | pauseStart}
   */
  pauseStart(this: void): boolean;

  /**
   * Sets a countdown in seconds and leaves it paused. Call {@link Clock.pauseStart} to begin.
   *
   * @example
   * ```ts
   * const clock = self.Clock;
   * if (clock) {
   *   clock.setValue(90);
   *   clock.pauseStart();
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/clock/#setvalue | setValue}
   */
  setValue(this: void, seconds: number): boolean;

  /**
   * Clears the timer or stopwatch and displays the host's current time.
   *
   * @example
   * ```ts
   * self.Clock?.showCurrentTime();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/clock/#showcurrenttime | showCurrentTime}
   */
  showCurrentTime(this: void): boolean;

  /**
   * Starts counting up from zero. Calling this again resets the stopwatch.
   *
   * @example
   * ```ts
   * self.Clock?.startStopwatch();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/clock/#startstopwatch | startStopwatch}
   */
  startStopwatch(this: void): boolean;
}

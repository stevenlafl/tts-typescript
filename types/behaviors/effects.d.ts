/**
 * Named effects on Custom Objects and AssetBundles. A selected loop survives saves and late joins.
 * Triggers play once and replace any trigger already running.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/ | Effects}
 */
interface Effects {
  /**
   * Returns the selected loop's zero-based index, or `-1` for Off.
   * Playing a trigger leaves this selection intact.
   *
   * @example
   * ```ts
   * if (self.Effects?.getLoopingEffectIndex() === -1) log('Looping is off');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#getloopingeffectindex | getLoopingEffectIndex}
   */
  getLoopingEffectIndex(this: void): number;

  /**
   * Lists each loop's name and playback index. Returns `undefined` when there are no loops.
   *
   * @example
   * ```ts
   * for (const loop of self.Effects?.getLoopingEffects() ?? []) {
   *   log(loop.index, loop.name);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#getloopingeffects | getLoopingEffects}
   */
  getLoopingEffects(this: void): LoopingEffect[] | undefined;

  /**
   * Lists each trigger's name and playback index. Returns `undefined` when there are no triggers.
   *
   * @example
   * ```ts
   * for (const trigger of self.Effects?.getTriggerEffects() ?? []) {
   *   if (trigger.name === 'Attack') {
   *     self.Effects?.playTriggerEffect(trigger.index);
   *     break;
   *   }
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#gettriggereffects | getTriggerEffects}
   */
  getTriggerEffects(this: void): LoopingEffect[] | undefined;

  /**
   * Selects a loop by its zero-based index. Pass `-1` for Off.
   * An AssetBundle remembers the selection while it loads.
   *
   * @example
   * ```ts
   * const effects = self.Effects;
   * const loop = effects?.getLoopingEffects()?.[0];
   * if (loop && effects?.getLoopingEffectIndex() === -1) {
   *   effects.playLoopingEffect(loop.index);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#playloopingeffect | playLoopingEffect}
   */
  playLoopingEffect(this: void, index: number): boolean;

  /**
   * Plays a trigger by its zero-based index, replacing any trigger already running.
   *
   * @example
   * ```ts
   * const effects = self.Effects;
   * const first = effects?.getTriggerEffects()?.[0];
   * if (first) effects?.playTriggerEffect(first.index);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#playtriggereffect | playTriggerEffect}
   */
  playTriggerEffect(this: void, index: number): boolean;

  /**
   * Turns looping off and cancels any current trigger.
   * To keep the loop, call {@link Effects.stopTriggerEffect}.
   *
   * @example
   * ```ts
   * self.Effects?.stopLoopingEffect();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#function-summary | stopLoopingEffect}
   */
  stopLoopingEffect(this: void): boolean;

  /**
   * Cancels the current trigger and resumes the selected loop, if any.
   *
   * @example
   * ```ts
   * self.Effects?.stopTriggerEffect();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#function-summary | stopTriggerEffect}
   */
  stopTriggerEffect(this: void): boolean;
}

/**
 * A loop or trigger listed by {@link Effects}.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/#function-details | Effect lists}
 */
type LoopingEffect = {
  /** Zero-based index to pass to the matching playback method. */
  index: number;
  /** Name shown in the object's context menu. */
  name: string;
};

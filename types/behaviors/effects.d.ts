/** Named effects on Custom Objects and AssetBundles. */
interface Effects {
  /** The selected loop's zero-based index, or -1 when looping is off. */
  getLoopingEffectIndex(this: void): number;

  /** Returns nil when the object has no looping effects. */
  getLoopingEffects(this: void): LoopingEffect[] | undefined;

  /** Returns nil when the object has no trigger effects. */
  getTriggerEffects(this: void): LoopingEffect[] | undefined;

  /** Select a loop by its zero-based index, or pass -1 to turn looping off. */
  playLoopingEffect(this: void, index: number): boolean;

  /** Play a trigger by its zero-based index. */
  playTriggerEffect(this: void, index: number): boolean;

  /** Turn the loop off and cancel the current trigger. */
  stopLoopingEffect(this: void): boolean;

  /** Stop the current trigger and resume the selected loop. */
  stopTriggerEffect(this: void): boolean;
}

type LoopingEffect = {
  index: number;
  name: string;
};

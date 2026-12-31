function objectEffectsTest(this: void, obj: GObject) {
  const ordinaryObject: Pick<GObject, 'Effects' | 'TextTool'> = {};
  if (obj.TextTool) {
    const text: string = obj.TextTool.getValue();
  }
  if (obj.Effects) {
    const selected: number = obj.Effects.getLoopingEffectIndex();
    const loops = obj.Effects.getLoopingEffects();
    if (loops && loops.length > 0) {
      const name: string = loops[0].name;
      const started: boolean = obj.Effects.playLoopingEffect(loops[0].index);
    }
    const triggers = obj.Effects.getTriggerEffects();
    if (triggers && triggers.length > 0) {
      const started: boolean = obj.Effects.playTriggerEffect(triggers[0].index);
    }
    const stopped: boolean = obj.Effects.stopTriggerEffect();
    // @ts-expect-error The effect index must be a number.
    obj.Effects.playLoopingEffect('Idle');
  }
  if (obj.AssetBundle) {
    const stopped: boolean = obj.AssetBundle.stopLoopingEffect();
  }
}

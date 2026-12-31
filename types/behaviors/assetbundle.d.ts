/// <reference path="./effects.d.ts" />

/**
 * On a Custom AssetBundle, `self.AssetBundle` and `self.Effects` control the same effects.
 *
 * @example
 * ```ts
 * const loops = self.AssetBundle?.getLoopingEffects();
 * if (loops) log(loops, 'Available loops');
 * ```
 * @see {@link https://api.tabletopsimulator.com/behavior/assetbundle/ | AssetBundle}
 */
interface AssetBundle extends Effects {}

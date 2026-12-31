/// <reference path="./color.d.ts" />

interface Lighting {}

/**
 * Source of ambient light. The gradient blends sky, horizon and ground colors.
 *
 * @see {@link https://api.tabletopsimulator.com/lighting/#ambient_type | Ambient light source}
 */
declare const enum LightSource {
  Background = 1,
  Gradient = 2,
}

/**
 * Settings in the Lighting menu. Call `Lighting.apply()` after the last change.
 *
 * @see {@link https://api.tabletopsimulator.com/lighting/ | Lighting}
 */
interface LightingConstructor {
  /** Strength of the ambient light, from 0 to 4. */
  ambient_intensity: number;

  /** Use `LightSource.Background` for the backdrop or `LightSource.Gradient` for custom colors. */
  ambient_type: LightSource;

  /** Strength of the light shining straight down on the table, from 0 to 4. */
  light_intensity: number;

  /** Strength of the color correction from the lookup table (LUT). */
  lut_contribution: number;

  /** Index of the selected color lookup table. */
  lut_index: number;

  /** Image URL for a custom lookup table, or `undefined` when unset. */
  lut_url: string | undefined;

  /** Strength of background reflections on shiny objects, from 0 to 1. */
  reflection_intensity: number;

  /**
   * Applies all pending lighting changes together.
   *
   * @example
   * ```ts
   * Lighting.light_intensity = 0.5;
   * Lighting.ambient_intensity = 1.5;
   * Lighting.apply();
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#apply | apply}
   */
  apply(this: void): boolean;

  /**
   * Returns the horizon color between the sky and ground in the ambient gradient.
   *
   * @example
   * ```ts
   * const horizon = Lighting.getAmbientEquatorColor();
   * log(horizon.toHex(false), 'Horizon RGB');
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#getambientequatorcolor | getAmbientEquatorColor}
   */
  getAmbientEquatorColor(this: void): Color;

  /**
   * Returns the color at the bottom of the ambient gradient.
   *
   * @example
   * ```ts
   * const ground = Lighting.getAmbientGroundColor();
   * const sky = Lighting.getAmbientSkyColor();
   * log(ground.equals(sky), 'Ground and sky match');
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#getambientgroundcolor | getAmbientGroundColor}
   */
  getAmbientGroundColor(this: void): Color;

  /**
   * Returns the color at the top of the ambient gradient.
   *
   * @example
   * ```ts
   * const sky = Lighting.getAmbientSkyColor();
   * Lighting.setLightColor(sky);
   * Lighting.apply();
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#getambientskycolor | getAmbientSkyColor}
   */
  getAmbientSkyColor(this: void): Color;

  /**
   * Returns the color of the light shining down on the table.
   *
   * @example
   * ```ts
   * const overhead = Lighting.getLightColor();
   * log(overhead.toHex(false), 'Overhead light RGB');
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#getlightcolor | getLightColor}
   */
  getLightColor(this: void): Color;

  /**
   * Sets the horizon color. It affects the scene only in gradient mode.
   *
   * @example
   * ```ts
   * const sky = Lighting.getAmbientSkyColor();
   * const ground = Lighting.getAmbientGroundColor();
   * Lighting.ambient_type = LightSource.Gradient;
   * Lighting.setAmbientEquatorColor(sky.lerp(ground, 0.5));
   * Lighting.apply();
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#setambientequatorcolor | setAmbientEquatorColor}
   */
  setAmbientEquatorColor(this: void, tint: ColorInput): boolean;

  /**
   * Sets the color of ambient light from below. Select gradient mode to see it.
   *
   * @example
   * ```ts
   * Lighting.ambient_type = LightSource.Gradient;
   * Lighting.setAmbientGroundColor(Color(0.25, 0.15, 0.1));
   * Lighting.apply();
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#setambientgroundcolor | setAmbientGroundColor}
   */
  setAmbientGroundColor(this: void, tint: ColorInput): boolean;

  /**
   * Sets the color of ambient light from above. Select gradient mode to see it.
   *
   * @example
   * ```ts
   * Lighting.ambient_type = LightSource.Gradient;
   * Lighting.setAmbientSkyColor(Color(0.55, 0.72, 1));
   * Lighting.apply();
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#setambientskycolor | setAmbientSkyColor}
   */
  setAmbientSkyColor(this: void, tint: ColorInput): boolean;

  /**
   * Tints the overhead light. Set `light_intensity` separately to change its brightness.
   *
   * @example
   * ```ts
   * Lighting.setLightColor(Color(1, 0.85, 0.6));
   * Lighting.apply();
   * ```
   * @see {@link https://api.tabletopsimulator.com/lighting/#setlightcolor | setLightColor}
   */
  setLightColor(this: void, tint: ColorInput): boolean;
}

/**
 * Controls lighting and color correction for the scene. Finish each batch of edits
 * with `Lighting.apply()`.
 *
 * @see {@link https://api.tabletopsimulator.com/lighting/ | Lighting}
 */
declare var Lighting: LightingConstructor;

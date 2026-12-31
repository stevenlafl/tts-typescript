interface Backgrounds {}

/**
 * The named backdrops and custom images available through `Backgrounds`.
 *
 * @see {@link https://api.tabletopsimulator.com/backgrounds/ | Backgrounds}
 */
interface BackgroundsConstructor {
  /**
   * Returns the internal name, such as `Sky_Downtown`. For a custom image, keep the URL too.
   *
   * @example
   * ```ts
   * log(Backgrounds.getBackground(), 'Current background');
   * ```
   * @see {@link https://api.tabletopsimulator.com/backgrounds/#function-summary | getBackground}
   */
  getBackground(this: void): string;

  /**
   * Returns the image URL for a custom background or `undefined` for a built-in one.
   *
   * @example
   * ```ts
   * const backdrop = Backgrounds.getCustomURL() ?? Backgrounds.getBackground();
   * log(backdrop, 'Backdrop');
   * ```
   * @see {@link https://api.tabletopsimulator.com/backgrounds/#function-summary | getCustomURL}
   */
  getCustomURL(this: void): string | undefined;

  /**
   * Switches to a background by display name. Passing the internal `Sky_Downtown` name
   * here throws in TTS 20.0.8.15. Use `setCustomURL` for an image URL.
   *
   * @example
   * ```ts
   * Backgrounds.setBackground('Downtown');
   * ```
   * @see {@link https://api.tabletopsimulator.com/backgrounds/#function-summary | setBackground}
   */
  setBackground(this: void, name: string): boolean;

  /**
   * Loads an image as the new background. You can call this on a built-in background.
   *
   * @example
   * ```ts
   * function showPanorama(url: string) {
   *   if (url !== Backgrounds.getCustomURL()) Backgrounds.setCustomURL(url);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/backgrounds/#function-summary | setCustomURL}
   */
  setCustomURL(this: void, url: string): boolean;
}

/**
 * Controls the backdrop around the table. Use `Tables` to change the playing surface.
 *
 * @see {@link https://api.tabletopsimulator.com/backgrounds/ | Backgrounds}
 */
declare var Backgrounds: BackgroundsConstructor;

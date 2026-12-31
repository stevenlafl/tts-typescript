/**
 * The web browser on a Tablet object.
 *
 * @example
 * ```ts
 * if (self.Browser) self.Browser.url = 'https://api.tabletopsimulator.com/';
 * ```
 * @see {@link https://api.tabletopsimulator.com/behavior/browser/ | Browser}
 */
interface Browser {
  /** The requested page address. Assign a URL to navigate there. */
  url: string;

  /** Width in pixels at which the Tablet renders the page. */
  pixel_width: number;
}

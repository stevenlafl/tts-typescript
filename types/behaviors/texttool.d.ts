/// <reference path="../color.d.ts" />

/**
 * Text and font settings for a 3D Text object on the table.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/texttool/ | TextTool}
 */
interface TextTool {
  /**
   * Returns the current font color as a {@link Color}.
   *
   * @example
   * ```ts
   * const color = self.TextTool?.getFontColor();
   * if (color) log(color.toHex(), 'Label color');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/texttool/#getfontcolor | getFontColor}
   */
  getFontColor(this: void): Color;

  /**
   * Returns the current font size as a whole number.
   *
   * @example
   * ```ts
   * const label = self.TextTool;
   * if (label) label.setFontSize(label.getFontSize() + 2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/texttool/#getfontsize | getFontSize}
   */
  getFontSize(this: void): number;

  /**
   * Reads the same text as `self.getValue()` on a 3D Text object.
   *
   * @example
   * ```ts
   * const label = self.TextTool;
   * if (label && label.getValue() === '') label.setValue('Reserve');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/texttool/#getvalue | getValue}
   */
  getValue(this: void): string;

  /**
   * Changes the color of the entire label.
   *
   * @example
   * ```ts
   * self.TextTool?.setFontColor(Color(1, 0.8, 0.2));
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/texttool/#setfontcolor | setFontColor}
   */
  setFontColor(this: void, font_color: Color): boolean;

  /**
   * Sets the font size for the entire label. Use a whole number.
   *
   * @example
   * ```ts
   * self.TextTool?.setFontSize(36);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/texttool/#setfontsize | setFontSize}
   */
  setFontSize(this: void, font_size: number): boolean;

  /**
   * Replaces the displayed text.
   *
   * @example
   * ```ts
   * self.TextTool?.setValue('Draw pile');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/texttool/#setvalue | setValue}
   */
  setValue(this: void, text: string): boolean;
}

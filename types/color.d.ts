/**
 * The 16 player seats. A table can have fewer hand zones.
 * @see {@link https://api.tabletopsimulator.com/player/colors/ | Player colors}
 */
declare type PlayerSeatColor =
  | 'White'
  | 'Brown'
  | 'Red'
  | 'Orange'
  | 'Yellow'
  | 'Green'
  | 'Teal'
  | 'Blue'
  | 'Purple'
  | 'Pink'
  | 'Navy'
  | 'Pine'
  | 'Mint'
  | 'Tan'
  | 'Sky'
  | 'Plum';

/**
 * Player colors include Grey for spectators and Black for the Game Master.
 * @see {@link https://api.tabletopsimulator.com/player/colors/ | Player colors}
 */
declare type PlayerColor = PlayerSeatColor | 'Grey' | 'Black';

/** A player color or `'Nobody'`, which has no built-in tint. */
declare type ColorLiteral = PlayerColor | 'Nobody';

type ColorLiteralIgnoreCase = ColorLiteral | Uppercase<ColorLiteral> | Lowercase<ColorLiteral>;

/** Red, green, blue and alpha channels. */
type ColorLetterKeys = 'r' | 'g' | 'b' | 'a';
/** Lua indices 1 through 4 correspond to r, g, b and a. */
type ColorNumberKeys = 1 | 2 | 3 | 4;
/** To build a tint from a tuple, spread the channels into separate arguments with `Color(...rgba)`. */
type ColorTuple = [r: number, g: number, b: number, a?: number];

type ColorLetters = {
  [key in ColorLetterKeys]?: number;
};

/** At least one named channel is needed. TTS ignores numeric keys in this constructor. */
type NamedColorInput = ColorLetters &
  {
    [K in ColorLetterKeys]: Record<K, number>;
  }[ColorLetterKeys];

type ColorLettersGuaranteed = {
  [key in ColorLetterKeys]: number;
};

type ColorNumbers = {
  [key in ColorNumberKeys]?: number;
};

/**
 * A table of color channels for TTS settings. Use named keys when passing a table to `Color(...)`.
 * @see {@link https://api.tabletopsimulator.com/types/#color | Color keys}
 */
interface ColorInput extends ColorLetters, ColorNumbers {}

/**
 * An RGBA tint. Alpha ranges from 0 for transparent to 1 for opaque.
 * Each channel has a name and a Lua index. For example, `tint.a` and `tint[4]` both read alpha.
 * @see {@link https://api.tabletopsimulator.com/color/#element-access-summary | Color}
 */
interface Color extends Required<ColorInput> {
  /**
   * Changes one channel by name or Lua index and returns this color.
   *
   * @example
   * ```ts
   * const tint = self.getColorTint().setAt('a', 0.5);
   * self.setColorTint(tint);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#setat | Color.setAt}
   */
  setAt(k: ColorLetterKeys | ColorNumberKeys, value: number): this;

  /**
   * Replaces the RGB channels in place, with optional alpha. This call returns no value.
   *
   * @example
   * ```ts
   * const tint = self.getColorTint();
   * tint.set(1, 0.75, 0, 1);
   * self.setColorTint(tint);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#set | Color.set}
   */
  set(r: number, g: number, b: number, a?: number): void;

  /**
   * Returns red, green, blue and alpha as four separate Lua values.
   *
   * @example
   * ```ts
   * const [r, g, b, a] = self.getColorTint().get();
   * const dimmer = Color(r / 2, g / 2, b / 2, a);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#get | Color.get}
   */
  get(): LuaMultiReturn<Required<ColorTuple>>;

  /**
   * Creates a separate color. Editing its channels leaves the original intact.
   *
   * @example
   * ```ts
   * const original = Color.Sky;
   * const translucent = original.copy().setAt('a', 0.4);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#copy | Color.copy}
   */
  copy(): Color;

  /**
   * Formats the color as hex digits without a leading `#`. Pass `false` to omit alpha.
   *
   * @example
   * ```ts
   * const rgb = Color(1, 0, 0).toHex(false); // "ff0000"
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#tohex | Color.toHex}
   */
  toHex(includeAlpha?: boolean): string;

  /**
   * Finds a matching color name or returns `undefined`. The default tolerance is 0.01.
   * Use brackets because TypeScriptToLua compiles `.toString()` to Lua's `tostring`.
   *
   * @example
   * ```ts
   * const tint = self.getColorTint();
   * const name = tint['toString'](0.01) ?? tint.toHex(false);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#tostring | Color.toString}
   */
  toString(tolerance?: number): string | undefined;

  /**
   * Checks whether two colors match within a tolerance. The default is 0.01.
   *
   * @example
   * ```ts
   * const tint = self.getColorTint();
   * const isBlue = tint.equals(Color.Blue.copy(), 0.01);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#equals | Color.equals}
   */
  equals(otherCol: Color, tolerance?: number): boolean;

  /**
   * Blends toward `otherCol` and returns a new color. Use 0 for this color and 1 for `otherCol`.
   *
   * @example
   * ```ts
   * const orange = Color(1, 0, 0).lerp(Color(1, 1, 0), 0.5);
   * self.setColorTint(orange);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#lerp | Color.lerp}
   */
  lerp(otherCol: Color, fraction: number): Color;

  /**
   * Returns one string with the channel values and an optional label.
   *
   * @example
   * ```ts
   * print(self.getColorTint().dump('Tint'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#dump | Color.dump}
   */
  dump(prefix?: string): string;
}

/**
 * Creates tints and looks up colors by name. Built-in player colors such as
 * `Color.Mint` always exist. Check custom names before using them.
 * @see {@link https://api.tabletopsimulator.com/color/#colorblue | Named colors}
 */
type ColorConstructor = {
  [index in PlayerColor | Uppercase<PlayerColor> | Lowercase<PlayerColor>]: Color;
} & {
  [index: string]: Color | undefined;
} & {
  /**
   * Creates a tint from RGB values between 0 and 1. Alpha defaults to 1, fully opaque.
   *
   * @example
   * ```ts
   * const amber = Color(1, 180 / 255, 30 / 255);
   * self.setColorTint(amber);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#colornew | Color}
   */
  (this: void, r: number, g: number, b: number, a?: number): Color;

  /**
   * Reads named channels from a table. Missing RGB values default to 0 and alpha to 1.
   * TTS ignores numeric keys here, so passing a tuple as one argument gives opaque black.
   *
   * @example
   * ```ts
   * const violet = Color({ r: 0.6, g: 0.2, b: 1, a: 0.75 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#colornew | Color}
   */
  (this: void, t: NamedColorInput): Color;

  /**
   * Creates the same tint as `Color(...)`. Pass separate channels or a table with named keys.
   *
   * @example
   * ```ts
   * const channels: ColorTuple = [1, 0.65, 0];
   * const amber = Color.new(...channels);
   * self.setColorTint(amber);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#colornew | Color.new}
   */
  new: (this: void, r: number | NamedColorInput, g?: number, b?: number, a?: number) => Color;

  /**
   * Looks up a built-in player color by name. Capitalization does not affect the lookup.
   *
   * @example
   * ```ts
   * const navy = Color.fromString('navy');
   * self.setColorTint(navy);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#colorfromstring | Color.fromString}
   */
  fromString(
    this: void,
    colorStr: PlayerColor | Uppercase<PlayerColor> | Lowercase<PlayerColor>
  ): Color;

  /**
   * Looks up a built-in or custom color. Unknown names return `undefined`.
   *
   * @example
   * ```ts
   * const tint = Color.fromString(self.getName()) ?? Color.White;
   * self.setColorTint(tint);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#colorfromstring | Color.fromString}
   */
  fromString(this: void, colorStr: string): Color | undefined;

  /**
   * Reads `RRGGBB` or `RRGGBBAA` with or without a leading `#`.
   *
   * @example
   * ```ts
   * const amber = Color.fromHex('#ffaa00');
   * const translucent = Color.fromHex('ffaa0080');
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#constructors-summary | Color.fromHex}
   */
  fromHex(this: void, hexStr: string): Color;

  /**
   * Changes one channel of `color` by letter or by its Lua index and returns the same color.
   *
   * @example
   * ```ts
   * const tint = Color.Teal.copy();
   * Color.setAt(tint, 4, 0.5); // Half opacity
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#setat | Color.setAt}
   */
  setAt(this: void, color: Color, key: ColorLetterKeys | ColorNumberKeys, value: number): Color;

  /**
   * Updates `color` in place and returns no value. Use `Color.setAt` to chain changes.
   *
   * @example
   * ```ts
   * const tint = self.getColorTint();
   * Color.set(tint, 0.1, 0.4, 0.8);
   * self.setColorTint(tint);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#set | Color.set}
   */
  set(this: void, color: Color, r: number, g: number, b: number, a?: number): void;

  /**
   * Unpacks `color` into four Lua return values in red, green, blue, alpha order.
   *
   * @example
   * ```ts
   * const [r, g, b, a] = Color.get(Color.Pine);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#get | Color.get}
   */
  get(this: void, color: Color): LuaMultiReturn<Required<ColorTuple>>;

  /**
   * Copies all four channels into a new color that can change independently.
   *
   * @example
   * ```ts
   * const pale = Color.copy(Color.Sky);
   * pale.setAt('r', 0.9);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#copy | Color.copy}
   */
  copy(this: void, color: Color): Color;

  /**
   * Returns hex digits for RGB and, by default, alpha. Add a leading `#` if needed.
   *
   * @example
   * ```ts
   * const hex = '#' + Color.toHex(self.getColorTint(), false);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#tohex | Color.toHex}
   */
  toHex(this: void, color: Color, includeAlpha?: boolean): string;

  /**
   * Returns the matching name or `undefined` when no color is close enough.
   * Use brackets to keep TypeScriptToLua from replacing the call with `tostring(Color)`.
   *
   * @example
   * ```ts
   * const name = Color['toString'](self.getColorTint(), 0.01);
   * print(name ?? 'Custom tint');
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#tostring | Color.toString}
   */
  toString(this: void, color: Color, tolerance?: number): string | undefined;

  /**
   * Compares two colors using a tolerance of 0.01 unless you supply another value.
   *
   * @example
   * ```ts
   * const matches = Color.equals(self.getColorTint(), Color.Mint.copy(), 0.02);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#equals | Color.equals}
   */
  equals(this: void, color: Color, other: Color, tolerance?: number): boolean;

  /**
   * Returns a blend of two colors. A fraction of 0 gives `color` and 1 gives `other`.
   *
   * @example
   * ```ts
   * const highlight = Color.lerp(self.getColorTint(), Color.White, 0.25);
   * self.setColorTint(highlight);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#lerp | Color.lerp}
   */
  lerp(this: void, color: Color, other: Color, fraction: number): Color;

  /**
   * Formats a color and an optional label as one string for logging.
   *
   * @example
   * ```ts
   * print(Color.dump(self.getColorTint(), 'Current tint'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#dump | Color.dump}
   */
  dump(this: void, color: ColorInput, prefix?: string): string;

  /**
   * Names available in this script, including custom colors added with `Color.Add`.
   *
   * @example
   * ```ts
   * for (const name of Color.list) print(name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#colorlist | Color.list}
   */
  list: string[];

  /**
   * Adds or replaces a case-insensitive name in this script.
   * Replacing a color keeps one entry in `Color.list` and leaves player seats unchanged.
   *
   * @example
   * ```ts
   * Color.Add('Copper', Color(0.72, 0.45, 0.2));
   * const copper = Color.fromString('copper');
   * ```
   * @see {@link https://api.tabletopsimulator.com/color/#coloradd | Color.Add}
   */
  Add(this: void, name: string, yourColor: ColorInput): void;
};

/**
 * Creates RGBA tints and looks up named colors. TypeScriptToLua compiles
 * `tint.copy()` to `tint:copy()` and keeps `Color.copy(tint)` as a dot call.
 *
 * @example
 * ```ts
 * const highlight = Color.Navy.lerp(Color.White, 0.3);
 * self.setColorTint(highlight);
 * ```
 * @see {@link https://api.tabletopsimulator.com/color/ | Color}
 */
declare var Color: ColorConstructor;

/**
 * Use JSON to pass structured data from `onSave` to `onLoad`.
 * Store an object's GUID in the data and look it up with {@link getObjectFromGUID} after loading.
 *
 * @see {@link https://api.tabletopsimulator.com/json/ | JSON}
 */
interface JSON {
  /**
   * Decodes JSON text into a Lua value. Check the shape of data from another script
   * or a previous version of your save before using it. The type argument only gives
   * the editor your expected shape. It doesn't validate the input at runtime.
   *
   * @example
   * ```ts
   * const state = JSON.decode<{ round: number }>('{"round":3}');
   * if (typeof state?.round === 'number') log(state.round);
   * ```
   * @see {@link https://api.tabletopsimulator.com/json/#decode | JSON.decode}
   */
  decode<T = any>(this: void, json_string: string): T | undefined;

  /**
   * Writes a value or table as compact JSON. Use GUIDs for game objects.
   *
   * @example
   * ```ts
   * const script: typeof globalThis & { onSave?: (this: void) => string } = globalThis;
   * script.onSave = () => JSON.encode({ round: 3, marker: self.getGUID() });
   * ```
   * @see {@link https://api.tabletopsimulator.com/json/#encode | JSON.encode}
   */
  encode(this: void, data: any): string;

  /**
   * Formats JSON with indentation so you can inspect nested tables in the log.
   *
   * @example
   * ```ts
   * log(JSON.encode_pretty({ scores: { White: 3, Blue: 5 } }));
   * ```
   * @see {@link https://api.tabletopsimulator.com/json/#encode_pretty | JSON.encode_pretty}
   */
  encode_pretty(this: void, data: any): string;
}

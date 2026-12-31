/// <reference path="./color.d.ts" />

/**
 * The game's Global script and its controls for the whole table.
 * @see {@link https://api.tabletopsimulator.com/intro/#global-script | Global script}
 */
type Global = typeof Global;

/**
 * Methods shared by Global and individual objects. In an object script, `self` targets the object.
 * @see {@link https://api.tabletopsimulator.com/object/#global-function | Global functions}
 */
interface GlobalConstructor {
  /** UI Builder document owned by this script. Use `UI` for legacy XML. */
  readonly VisualUI: VisualUIConstructor;

  /**
   * Adds a decal without disturbing existing decals. Use world coordinates on Global
   * and local coordinates on an object.
   *
   * @example
   * ```ts
   * Global.addDecal({
   *   name: 'Start',
   *   url: 'https://api.tabletopsimulator.com/img/TSIcon.png',
   *   position: Vector(-4, 1, 0),
   *   rotation: Vector(90, 0, 0),
   *   scale: Vector(2, 2, 2),
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#adddecal | addDecal}
   */
  addDecal(this: void, parameters: AddDecalParameters): boolean;

  /**
   * Runs a named function in another script and returns its result. Pass at most one argument.
   * Pass a table, even `{}`, if you need to keep a copy of a table the function returns.
   * Without a table argument, the other script still owns the returned table.
   *
   * @example
   * ```ts
   * // From an object script, call getScore in Global.
   * const score = Global.call<number>('getScore', { color: 'White' });
   * if (typeof score === 'number') log(score, 'White');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#call | call}
   */
  call<T = any>(this: void, func_name: string, func_params?: unknown): T | undefined;

  /**
   * Reads the decals on this object or the world. When there are none, TTS can return `undefined`.
   *
   * @example
   * ```ts
   * for (const decal of Global.getDecals() ?? []) log(decal.position, decal.name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getdecals | getDecals}
   */
  getDecals(this: void): Required<AddDecalParameters>[] | undefined;

  /**
   * Reads the Lua source attached to Global or an object. TTS converts CRLF line endings to LF.
   *
   * @example
   * ```ts
   * const scripted = getObjects().filter(obj => obj.getLuaScript() !== '');
   * log(scripted.length, 'Objects with scripts');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getluascript | getLuaScript}
   */
  getLuaScript(this: void): string;

  /**
   * Lists this object's snap points in local coordinates. Global lists unattached points in world coordinates.
   *
   * @example
   * ```ts
   * const slots = Global.getSnapPoints().filter(point => point.tags.includes('Card'));
   * log(slots.length, 'Card slots');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getsnappoints | getSnapPoints}
   */
  getSnapPoints(this: void): Required<SnapPoint>[];

  /**
   * Reads a named Lua table from another script. Returns `undefined` if the table is missing.
   * Use `getVar` for a single number, string or boolean.
   *
   * @example
   * ```ts
   * const scores = Global.getTable<Partial<Record<PlayerSeatColor, number>>>('scores');
   * if (scores) log(scores.White, 'White score');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#gettable | getTable}
   */
  getTable<T extends object = any>(this: void, table_name: string): T | undefined;

  /**
   * Reads a global variable in the target script. Returns `undefined` if the variable is missing.
   * Use `getTable` for Lua tables.
   *
   * @example
   * ```ts
   * const round = Global.getVar<number>('round');
   * if (typeof round === 'number') print(`Round ${round}`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getvar | getVar}
   */
  getVar<T = any>(this: void, var_name: string): T | undefined;

  /**
   * Reads the lines drawn on this object or the world. TTS can return `undefined` for an empty drawing.
   *
   * @example
   * ```ts
   * const lines = Global.getVectorLines() ?? [];
   * log(lines.length, 'Lines on the table');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getvectorlines | getVectorLines}
   */
  getVectorLines(this: void): VectorLine[] | undefined;

  /**
   * Replaces all decals on this object or the world. Pass `[]` to remove them all.
   *
   * @example
   * ```ts
   * const decals = self.getDecals() ?? [];
   * self.setDecals(decals.filter(decal => decal.name !== 'Damage'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setdecals | setDecals}
   */
  setDecals(this: void, parameters: AddDecalParameters[]): boolean;

  /**
   * Replaces the stored Lua source. Reload an object to start its new script.
   * Global runs new source at its next restart. Code that edits other scripts may need host approval.
   *
   * @example
   * ```ts
   * spawnObject({
   *   type: 'BlockSquare',
   *   position: Vector(0, 3, 0),
   *   callback_function: block => {
   *     if (block.setLuaScript('function onLoad() self.setName("Start") end')) block.reload();
   *   },
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setluascript | setLuaScript}
   */
  setLuaScript(this: void, script: string): boolean;

  /**
   * Replaces all snap points. To add one, include the existing points in the new list.
   * Use world coordinates on Global and local coordinates on an object.
   *
   * @example
   * ```ts
   * Global.setSnapPoints([
   *   ...Global.getSnapPoints(),
   *   { position: { x: 3, y: 1, z: 0 }, tags: ['Card'] },
   * ]);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setsnappoints | setSnapPoints}
   */
  setSnapPoints(this: void, snap_points: SnapPoint<VectorInput>[]): boolean;

  /**
   * Creates or replaces a named Lua table in the target script. Use `setVar` for numbers and strings.
   *
   * @example
   * ```ts
   * Global.setTable('scores', { White: 3, Blue: 5 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#settable | setTable}
   */
  setTable(this: void, table_name: string, data: Record<string, any>): boolean;

  /**
   * Sets a global variable in the target script. Use `setTable` for a Lua table.
   *
   * @example
   * ```ts
   * Global.setVar('round', 2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setvar | setVar}
   */
  setVar(this: void, var_name: string, data: any): boolean;

  /**
   * Replaces the drawing with connected point sequences.
   * TTS keeps the previous lines and returns false for invalid data such as negative thickness.
   *
   * @example
   * ```ts
   * Global.setVectorLines([
   *   { points: [Vector(-3, 1, 0), Vector(3, 1, 0)], color: Color(1, 0, 0), thickness: 0.1 },
   * ]);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setvectorlines | setVectorLines}
   */
  setVectorLines(this: void, parameters: VectorLineParameter[]): boolean;
}

/**
 * The shared Global script. Use it from object scripts to access the table's UI and settings.
 * @see {@link https://api.tabletopsimulator.com/intro/#global-script | Global script}
 */
declare var Global: GlobalConstructor & {
  /** Legacy XML interface for the whole table. */
  readonly UI: UIConstructor;

  /**
   * Reads the identifier TTS uses for Global.
   *
   * @example
   * ```ts
   * log(Global.getGUID(), 'Global script ID');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getguid | getGUID}
   */
  getGUID(this: void): string;

  /**
   * Lists the live objects in the game world. The standalone {@link getObjects} works from any script.
   *
   * @example
   * ```ts
   * const zones = Global.getObjects().filter(obj => obj.type === 'Hand');
   * log(zones.length, 'Hand zones');
   * ```
   * @see {@link https://api.tabletopsimulator.com/base/#getobjects | getObjects}
   */
  getObjects(this: void): GObject[];
};

/**
 * Returns Lua's runtime type name for a value. An absent value has type `nil`.
 *
 * @example
 * ```ts
 * const value = Global.getVar('round');
 * if (type(value) === 'nil') print('The round has not started.');
 * ```
 * @see {@link https://api.tabletopsimulator.com/lua-in-tabletop-simulator/#lua-standard-libraries | Lua standard libraries}
 */
declare function type(this: void, obj: any): string;

/** Script window debugger. In TTS, open Help > Scripting API > Debug. */
declare var Debug: {
  /**
   * Pauses here in Debug or Parity Check mode. By default the Script window must be open.
   * The breakpoint setting can force or suppress a stop. Default execution mode ignores this call.
   *
   * @example
   * ```ts
   * if (getObjectsWithTag('Start').length !== 1) Debug.breakpoint();
   * ```
   * @see {@link https://api.tabletopsimulator.com/overview/#in-game-lua-editor | In-game Lua editor}
   */
  breakpoint(this: void): void;
};

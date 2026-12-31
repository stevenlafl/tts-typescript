/**
 * TTS 2.0 UI Builder controls. Use `VisualUI` for Global or `self.VisualUI`
 * for an object. Each script handles callbacks for its own document.
 * The document and image URLs are public. Put private data in seat-specific
 * values or rows. Attach a document before reading or editing its controls.
 *
 * In TTS, open Help > Scripting API > VisualUI for the full reference.
 * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Legacy XML UI}
 */
interface VisualUIConstructor {
  /**
   * True while this local view builds or loads visible images. False can also
   * mean a load failed or the document detached. Other players load independently.
   */
  readonly loading: boolean;

  /**
   * Attaches a UI Builder document as JSON or a table. Pass an empty string
   * to detach it. Define callbacks in the owner's script and fill lists after
   * attaching the document.
   *
   * @example
   * ```ts
   * VisualUI.setDocument(
   *   {
   *     format: 'tts-ui',
   *     version: 1,
   *     id: 'scores',
   *     root: 'scoreboard',
   *     nodes: {
   *       scoreboard: { component: 'tts.stack', children: ['points'] },
   *       points: { component: 'tts.text', props: { text: '0' } },
   *     },
   *   },
   *   { space: 'screen-fit', anchor: 'top-right' }
   * );
   * ```
   * @see {@link https://api.tabletopsimulator.com/intro/#object-scripts | Object scripts}
   */
  setDocument(
    this: void,
    source: string | VisualUIDocument,
    placement?: VisualUIPlacement
  ): boolean;

  /**
   * Returns the saved JSON and placement as two Lua values. Set `runtime` to
   * include unsaved edits. Rows stay separate. A detached UI returns an empty
   * string and an empty placement table.
   *
   * @example
   * ```ts
   * const [json, placement] = VisualUI.getDocument({ runtime: true });
   * if (json !== '') log({ design: JSON.decode(json), placement });
   * ```
   * @see {@link https://api.tabletopsimulator.com/json/#decode | JSON.decode}
   */
  getDocument(
    this: void,
    options?: { runtime?: boolean }
  ): LuaMultiReturn<[string, VisualUIPlacement]>;

  /**
   * Replaces rows by collection name. Use unique string keys and only fields
   * bound to controls in the row. Supply the rows again in `onLoad`.
   *
   * @example
   * ```ts
   * // The stock collection binds a label to the name field.
   * VisualUI.setItems('stock', [
   *   { key: 'tent', name: 'Tent' },
   *   { key: 'rope', name: 'Rope' },
   * ]);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onload | onLoad}
   */
  setItems(this: void, list: string, rows: VisualUIRow[], options?: VisualUISeat): boolean;

  /**
   * Copies the rows for a collection name, including any nested lists.
   * Pass a player color to read that seat's rows.
   *
   * @example
   * ```ts
   * const rows = VisualUI.getItems('stock', { player_color: 'White' });
   * for (const row of rows) log(row.key);
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/colors/ | Player colors}
   */
  getItems(this: void, list: string, options?: VisualUISeat): VisualUIRow[];

  /**
   * Scrolls a `tts.scroll` outside a list for the seat's current viewers.
   * Offsets start at the top left in panel units and stop at the content edges.
   * Returns false if no viewer received the request. Grey targets spectators.
   *
   * @example
   * ```ts
   * VisualUI.scrollTo('details', 0, 0, { player_color: 'White' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/colors/ | Player colors}
   */
  scrollTo(this: void, id: string, x: number, y: number, options: Required<VisualUISeat>): boolean;

  /**
   * Reads one property by control ID. To read a value bound to a row,
   * pass the callback's `event.items` in the options.
   *
   * @example
   * ```ts
   * const text = VisualUI.getProperty('points', 'text', { player_color: 'Blue' });
   * if (typeof text === 'string') log(text);
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/colors/ | Player colors}
   */
  getProperty(this: void, id: string, name: string, options?: VisualUIReadOptions): unknown;

  /**
   * Copies the control's properties, including defaults and row values.
   * For a control inside a list, identify the row with `items`.
   *
   * @example
   * ```ts
   * const points = VisualUI.getProperties('points', { player_color: 'Blue' });
   * if (points.visible === true) log(points.text);
   * ```
   * @see {@link https://api.tabletopsimulator.com/intro/#player | Player identity}
   */
  getProperties(this: void, id: string, options?: VisualUIReadOptions): Record<string, unknown>;

  /**
   * Changes an unbound property. Pass `undefined` to clear the override.
   * Use a `restore` edit to recover the saved value. For a bound property,
   * change the row with {@link VisualUI.setItems}.
   *
   * @example
   * ```ts
   * VisualUI.setProperty('points', 'text', '12', { player_color: 'Blue' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/colors/ | Player colors}
   */
  setProperty(
    this: void,
    id: string,
    name: string,
    value: unknown,
    options?: VisualUISeat
  ): boolean;

  /**
   * Changes several unbound properties together. One invalid entry cancels
   * the whole update. Use {@link VisualUI.edit} to clear individual fields.
   *
   * @example
   * ```ts
   * VisualUI.setProperties('points', { text: '12', visible: true });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setattributes | Legacy XML equivalent}
   */
  setProperties(
    this: void,
    id: string,
    properties: Record<string, unknown>,
    options?: VisualUISeat
  ): boolean;

  /**
   * Sets a control's `visible` property to true. A color override stays with
   * that seat when its occupant changes.
   *
   * @example
   * ```ts
   * VisualUI.show('handSummary', { player_color: 'White' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#show | Legacy XML equivalent}
   */
  show(this: void, id: string, options?: VisualUISeat): boolean;

  /**
   * Hides the control and disables input to it and its children. Pass a color
   * to hide it only for that seat.
   *
   * @example
   * ```ts
   * VisualUI.hide('handSummary', { player_color: 'White' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#hide | Legacy XML equivalent}
   */
  hide(this: void, id: string, options?: VisualUISeat): boolean;

  /**
   * Adds one child to a container for everyone. Use {@link VisualUI.edit}
   * to add a parent and its children in one update.
   *
   * @example
   * ```ts
   * VisualUI.add('scoreboard', 'bonus', { component: 'tts.text', props: { text: '+2' } });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Legacy XML UI}
   */
  add(this: void, parent: string, id: string, control: VisualUIControl, index?: number): boolean;

  /**
   * Removes a control and all its children for everyone. The root must remain
   * in place. To detach the whole document, call `setDocument('')`.
   *
   * @example
   * ```ts
   * VisualUI.remove('bonus');
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Legacy XML UI}
   */
  remove(this: void, id: string): boolean;

  /**
   * Moves a control and its children to a new parent or position for everyone.
   * Supply an index to place it among the parent's children.
   *
   * @example
   * ```ts
   * VisualUI.move('bonus', 'scoreboard', 1);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Legacy XML UI}
   */
  move(this: void, id: string, parent: string, index?: number): boolean;

  /**
   * Reads a style after applying defaults and named styles. Theme tokens stay
   * as strings. Linked lengths keep their base and offset. Pass a state or part
   * to inspect a specific variant.
   *
   * @example
   * ```ts
   * const color = VisualUI.getStyle('draw', 'color', { state: 'hovered', part: 'label' });
   * log(color);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML defaults}
   */
  getStyle(
    this: void,
    id: string,
    name: string,
    options?: VisualUIStyleOptions
  ): VisualUIStyleValue | undefined;

  /**
   * Copies the styles at the document's attachment width. Linked values and
   * theme tokens stay as authored, independent of a player's local theme.
   *
   * @example
   * ```ts
   * const styles = VisualUI.getStyles('points');
   * log({ fontSize: styles.fontSize, opacity: styles.opacity });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML defaults}
   */
  getStyles(this: void, id: string, options?: VisualUIStyleOptions): VisualUIStyles;

  /**
   * Overrides one style, optionally for a specific state or part.
   * Pass `undefined` to remove that override.
   *
   * @example
   * ```ts
   * VisualUI.setStyle('points', 'opacity', 0.5);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML defaults}
   */
  setStyle(
    this: void,
    id: string,
    name: string,
    value: VisualUIStyleValue | undefined,
    options?: VisualUIStyleOptions
  ): boolean;

  /**
   * Applies several styles together. If any style is invalid, none change.
   * Use {@link VisualUI.edit} to clear individual overrides.
   *
   * @example
   * ```ts
   * VisualUI.setStyles('points', { opacity: 1, fontSize: 24 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML defaults}
   */
  setStyles(
    this: void,
    id: string,
    styles: VisualUIStyles,
    options?: VisualUIStyleOptions
  ): boolean;

  /**
   * Copies the control's named styles in the order they apply.
   *
   * @example
   * ```ts
   * for (const name of VisualUI.getClasses('points')) log(name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML classes}
   */
  getClasses(this: void, id: string, options?: VisualUISeat): string[];

  /**
   * Replaces the ordered list of named styles. Each style must exist and
   * match the component. An empty array or `undefined` clears the list.
   * Local styles still take precedence.
   *
   * @example
   * ```ts
   * // Copy the shared styles between two text controls.
   * VisualUI.setClasses('bonus', VisualUI.getClasses('points'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setclass | Legacy XML equivalent}
   */
  setClasses(
    this: void,
    id: string,
    classes: string[] | undefined,
    options?: VisualUISeat
  ): boolean;

  /**
   * Copies the document's image library, keyed by asset ID. Attach a
   * document before reading it. Listing images does not preload them.
   *
   * @example
   * ```ts
   * const badge = VisualUI.getAssets().badge;
   * if (badge !== undefined) log(badge.url, badge.name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getcustomassets | Legacy XML image list}
   */
  getAssets(this: void): Record<string, CustomAsset>;

  /**
   * Replaces the image library with up to 128 entries. Pass `undefined` to
   * clear it. Image controls still use direct URLs, so changing the library
   * leaves displayed images alone.
   *
   * @example
   * ```ts
   * const assets = VisualUI.getAssets();
   * if (assets.badge !== undefined) {
   *   assets.badge.name = 'Winner';
   *   VisualUI.setAssets(assets);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setcustomassets | Legacy XML image list}
   */
  setAssets(this: void, assets: Record<string, CustomAsset> | undefined): boolean;

  /**
   * Copies the attached document's own appearance settings. The copy
   * excludes inherited theme values.
   *
   * @example
   * ```ts
   * const appearance = VisualUI.getAppearance();
   * if (appearance.palette) log(appearance.palette);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML defaults}
   */
  getAppearance(this: void): VisualUIAppearance;

  /**
   * Replaces the entire local appearance map. Pass `undefined` to inherit
   * the theme. A `restore` edit recovers the saved map.
   *
   * @example
   * ```ts
   * // Preview the inherited theme for three seconds.
   * const appearance = VisualUI.getAppearance();
   * VisualUI.setAppearance(undefined);
   * Wait.time(() => VisualUI.setAppearance(appearance), 3);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/defaults/ | Legacy XML defaults}
   */
  setAppearance(this: void, appearance: VisualUIAppearance | undefined): boolean;

  /**
   * Applies 1 to 128 changes together, up to 64 KiB. If any edit fails,
   * none take effect. Remove a binding before writing a literal to the same
   * field. Use `restore` to recover one saved field without resetting the rest.
   *
   * @example
   * ```ts
   * VisualUI.edit([
   *   { op: 'property', id: 'points', name: 'text', value: '12' },
   *   { op: 'restore', target: 'style', id: 'points', name: 'opacity' },
   * ]);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Legacy XML UI}
   */
  edit(this: void, edits: VisualUIEdit[], options?: VisualUISeat): boolean;

  /**
   * Reverts the design and placement to their saved state. This clears
   * every seat's overrides and keeps the list rows.
   *
   * @example
   * ```ts
   * // Discard the preview on this object only.
   * self.VisualUI.reset();
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Legacy XML UI}
   */
  reset(this: void): boolean;

  /**
   * Saves the shared design and placement for
   * `getDocument()`, `reset()` and the next game save. Restore seat overrides
   * and list rows separately in `onLoad`.
   *
   * @example
   * ```ts
   * if (VisualUI.setStyle('points', 'fontSize', 24)) VisualUI.save();
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onload | onLoad}
   */
  save(this: void): boolean;
}

/**
 * Global controls for the UI Builder document. In TTS, open Help > Scripting API > VisualUI.
 * @see {@link https://api.tabletopsimulator.com/ui/ | Legacy XML UI}
 */
declare var VisualUI: VisualUIConstructor;

/** Where {@link VisualUI.setDocument} places a panel and how large it appears. */
type VisualUIPlacement = {
  /** Global defaults to `screen`. Objects default to `object`. Use `screen-fit` to shrink oversized panels. */
  space?: 'screen' | 'screen-fit' | 'object';
  /** Panel width in design pixels, from 32 to 4096. */
  width?: number;
  /** Panel height in design pixels, from 32 to 4096. */
  height?: number;
  /** Screen point for the offsets. Defaults to the center. */
  anchor?: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  /** Horizontal HUD offset. Positive moves right with a center anchor. */
  x?: number;
  /** Vertical HUD offset. Positive moves down with a center anchor. */
  y?: number;
  /** Panel center in inches relative to the object. */
  position?: VectorTuple;
  /** Rotation in degrees relative to the object. */
  rotation?: VectorTuple;
  /** Inches per design pixel on an object. Accepts 0.0001 to 1 and defaults to 0.01. */
  units_per_pixel?: number;
};

/** Omit the color for shared values. Overrides follow the seat when players change places. */
type VisualUISeat = { player_color?: PlayerColor };

/** Pass `event.items` to read properties from the row that triggered a callback. */
type VisualUIReadOptions = VisualUISeat & { items?: object };

/** Target a style variant such as a button's `label` part in the `hovered` state. */
type VisualUIStyleOptions = VisualUISeat & { state?: string; part?: string };

/** Linked styles preserve their base and offset until a client lays out the control. */
type VisualUIStyleValue = string | number | { base: unknown; offset: unknown };
type VisualUIStyles = Record<string, VisualUIStyleValue>;

/** Each key must be unique in the list. Put nested rows under their collection name. */
type VisualUIRow = { key: string; [name: string]: unknown };

/** Document settings replaced as a unit by {@link VisualUI.setAppearance}. */
type VisualUIAppearance = Partial<
  Record<'controls' | 'palette' | 'blur' | 'styles' | 'rules' | 'responsive', unknown>
>;

/** A UI Builder document in the same format as the JSON accepted by {@link VisualUI.setDocument}. */
type VisualUIDocument = {
  format: 'tts-ui';
  version: 1;
  /** Document identifier. */
  id: string;
  /** ID of the top-level control in `nodes`. */
  root: string;
  /** Controls keyed by the IDs used for reads, edits and callbacks. */
  nodes: Record<string, VisualUIControl>;
  /** Image metadata keyed by asset ID. Controls use image URLs directly. */
  assets?: Record<string, CustomAsset>;
  [field: string]: unknown;
};

/** One node in a UI Builder document. */
type VisualUIControl = {
  /** Component name, such as `tts.stack`, `tts.text` or `tts.button`. */
  component: string;
  /** Child control IDs in display order. */
  children?: string[];
  /** Literal property values, such as `text` for a label. */
  props?: Record<string, unknown>;
  /** Local overrides take precedence over named styles. */
  style?: VisualUIStyles;
  /** Each binding reads a named field from the current row. */
  bindings?: Record<string, { field: string }>;
  /** Map event names to owner callbacks. An object's primary activation can also invoke a game action. */
  events?: Record<string, { callback: string } | { gameAction: string }>;
  [field: string]: unknown;
};

/**
 * The owner's callback receives a player followed by this event. `id` names the
 * control and `key` identifies its row in a list. A completed click needs a
 * separate activation binding for each button. The values are 0 for primary,
 * 1 for secondary and 2 for middle.
 */
type VisualUIEvent = { kind: 'event'; id: string; items: object; key?: string } & (
  | { event: 'activate'; value: 0 }
  | { event: 'activate-secondary'; value: 1 }
  | { event: 'activate-tertiary'; value: 2 }
  | { event: 'pointer-down' | 'pointer-up'; value: 0 | 1 | 2 }
  | { event: 'pointer-enter' | 'pointer-exit'; value?: never }
  | { event: 'change'; value?: unknown }
);

/** Changes one placement setting using its Lua name, such as `units_per_pixel`. */
type VisualUIPlacementEdit = {
  [K in keyof VisualUIPlacement]-?: { op: 'placement'; name: K; value?: VisualUIPlacement[K] };
}[keyof VisualUIPlacement];

/** One operation in a batch for {@link VisualUI.edit}. */
type VisualUIEdit =
  | { op: 'property' | 'binding' | 'event'; id: string; name: string; value?: unknown }
  | {
      op: 'style';
      id: string;
      name: string;
      state?: string;
      part?: string;
      value?: VisualUIStyleValue;
    }
  | VisualUIPlacementEdit
  | { op: 'classes'; id: string; value?: string[] }
  | { op: 'assets'; value?: Record<string, CustomAsset> }
  | { op: 'appearance'; value?: VisualUIAppearance }
  | { op: 'add'; id: string; parent: string; value: VisualUIControl; index?: number }
  | { op: 'move'; id: string; parent: string; index?: number }
  | { op: 'remove'; id: string }
  | ({ op: 'restore'; value?: never } & VisualUIRestoreTarget);

/** Identifies the saved field or map to restore. A restore operation takes no value. */
type VisualUIRestoreTarget =
  | { target: 'property' | 'event' | 'binding'; id: string; name: string }
  | { target: 'style'; id: string; name: string; state?: string; part?: string }
  | { target: 'placement'; name: keyof VisualUIPlacement }
  | { target: 'classes'; id: string }
  | { target: 'assets' | 'appearance' };

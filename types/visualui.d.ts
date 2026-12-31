/** TTS 2.0 UI Builder documents. Use UI for legacy XML. */
interface VisualUIConstructor {
  /** Tracks loading in the local view only. */
  readonly loading: boolean;

  /** An empty string detaches the document. */
  setDocument(
    this: void,
    source: string | VisualUIDocument,
    placement?: VisualUIPlacement
  ): boolean;
  /** Returns the saved design unless runtime is true. List rows are stored separately. */
  getDocument(
    this: void,
    options?: { runtime?: boolean }
  ): LuaMultiReturn<[string, VisualUIPlacement]>;

  /** Supply fresh rows in onLoad. Each key must be unique within its list. */
  setItems(this: void, list: string, rows: VisualUIRow[], options?: VisualUISeat): boolean;
  getItems(this: void, list: string, options?: VisualUISeat): VisualUIRow[];
  scrollTo(this: void, id: string, x: number, y: number, options: Required<VisualUISeat>): boolean;

  getProperty(this: void, id: string, name: string, options?: VisualUIReadOptions): unknown;
  getProperties(this: void, id: string, options?: VisualUIReadOptions): Record<string, unknown>;
  setProperty(
    this: void,
    id: string,
    name: string,
    value: unknown,
    options?: VisualUISeat
  ): boolean;
  setProperties(
    this: void,
    id: string,
    properties: Record<string, unknown>,
    options?: VisualUISeat
  ): boolean;
  show(this: void, id: string, options?: VisualUISeat): boolean;
  hide(this: void, id: string, options?: VisualUISeat): boolean;

  add(this: void, parent: string, id: string, control: VisualUIControl, index?: number): boolean;
  remove(this: void, id: string): boolean;
  move(this: void, id: string, parent: string, index?: number): boolean;

  getStyle(
    this: void,
    id: string,
    name: string,
    options?: VisualUIStyleOptions
  ): VisualUIStyleValue | undefined;
  getStyles(this: void, id: string, options?: VisualUIStyleOptions): VisualUIStyles;
  setStyle(
    this: void,
    id: string,
    name: string,
    value: VisualUIStyleValue | undefined,
    options?: VisualUIStyleOptions
  ): boolean;
  setStyles(
    this: void,
    id: string,
    styles: VisualUIStyles,
    options?: VisualUIStyleOptions
  ): boolean;
  getClasses(this: void, id: string, options?: VisualUISeat): string[];
  setClasses(
    this: void,
    id: string,
    classes: string[] | undefined,
    options?: VisualUISeat
  ): boolean;
  getAssets(this: void): Record<string, CustomAsset>;
  setAssets(this: void, assets: Record<string, CustomAsset> | undefined): boolean;
  getAppearance(this: void): VisualUIAppearance;
  setAppearance(this: void, appearance: VisualUIAppearance | undefined): boolean;

  /** Applies a batch of up to 128 edits atomically. */
  edit(this: void, edits: VisualUIEdit[], options?: VisualUISeat): boolean;
  /** Reverts runtime edits and seat overrides, keeping list rows. */
  reset(this: void): boolean;
  /** Saves the shared design and placement. */
  save(this: void): boolean;
}

declare var VisualUI: VisualUIConstructor;

type VisualUIPlacement = {
  space?: 'screen' | 'screen-fit' | 'object';
  width?: number;
  height?: number;
  anchor?: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  x?: number;
  y?: number;
  position?: VectorTuple;
  rotation?: VectorTuple;
  units_per_pixel?: number;
};

type VisualUISeat = { player_color?: PlayerColor };
type VisualUIReadOptions = VisualUISeat & { items?: object };
type VisualUIStyleOptions = VisualUISeat & { state?: string; part?: string };
type VisualUIStyleValue = string | number | { base: unknown; offset: unknown };
type VisualUIStyles = Record<string, VisualUIStyleValue>;
type VisualUIRow = { key: string; [name: string]: unknown };
type VisualUIAppearance = Partial<
  Record<'controls' | 'palette' | 'blur' | 'styles' | 'rules' | 'responsive', unknown>
>;

type VisualUIDocument = {
  format: 'tts-ui';
  version: 1;
  id: string;
  root: string;
  nodes: Record<string, VisualUIControl>;
  assets?: Record<string, CustomAsset>;
  [field: string]: unknown;
};

type VisualUIControl = {
  component: string;
  children?: string[];
  props?: Record<string, unknown>;
  style?: VisualUIStyles;
  bindings?: Record<string, { field: string }>;
  events?: Record<string, { callback: string } | { gameAction: string }>;
  [field: string]: unknown;
};

/** Second argument of a callback defined on the document owner. */
type VisualUIEvent = { kind: 'event'; id: string; items: object; key?: string } & (
  | { event: 'activate'; value: 0 }
  | { event: 'activate-secondary'; value: 1 }
  | { event: 'activate-tertiary'; value: 2 }
  | { event: 'pointer-down' | 'pointer-up'; value: 0 | 1 | 2 }
  | { event: 'pointer-enter' | 'pointer-exit'; value?: never }
  | { event: 'change'; value?: unknown }
);

type VisualUIPlacementEdit = {
  [K in keyof VisualUIPlacement]-?: { op: 'placement'; name: K; value?: VisualUIPlacement[K] };
}[keyof VisualUIPlacement];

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

type VisualUIRestoreTarget =
  | { target: 'property' | 'event' | 'binding'; id: string; name: string }
  | { target: 'style'; id: string; name: string; state?: string; part?: string }
  | { target: 'placement'; name: keyof VisualUIPlacement }
  | { target: 'classes'; id: string }
  | { target: 'assets' | 'appearance' };

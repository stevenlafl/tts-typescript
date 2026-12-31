/// <reference path="./color.d.ts" />

interface Grid {}

/**
 * Cell shapes for `Grid.type`. For squares, choose `Rectangles` and set `sizeX` and `sizeY` equal.
 *
 * @see {@link https://api.tabletopsimulator.com/grid/#type | Grid type}
 */
declare const enum GridType {
  Rectangles = 1,
  HorizontalHexes = 2,
  VerticalHexes = 3,
}

/**
 * Where pieces with `use_grid` enabled can snap.
 *
 * @see {@link https://api.tabletopsimulator.com/grid/#snapping | Grid snapping}
 */
declare const enum SnapMethod {
  Off = 1,
  Lines = 2,
  Center = 3,
  Both = 4,
}

/**
 * Settings shared by every object that uses the grid.
 *
 * @see {@link https://api.tabletopsimulator.com/grid/#member-variables | Grid settings}
 */
interface GridConstructor {
  /** Cell shape and hexagon orientation. */
  type: GridType;

  /** Shows the grid lines. Set `snapping` separately to control how pieces move. */
  show_lines: boolean;

  /** Line color. Use `opacity` to adjust how much of the board shows through. */
  color: Color;

  /** Opacity of the grid lines. */
  opacity: number;

  /** Draws thick lines when true and thin lines when false. */
  thick_lines: boolean;

  /** Snaps pieces to lines, cell centers or both. Use `SnapMethod.Off` for free placement. */
  snapping: SnapMethod;

  /** Horizontal offset of the grid origin. */
  offsetX: number;

  /** Vertical offset of the grid origin within the grid plane. */
  offsetY: number;

  /** Width of one cell. */
  sizeX: number;

  /** Height of one cell. */
  sizeY: number;
}

/**
 * Aligns the grid with the board and controls where pieces snap.
 *
 * @example
 * ```ts
 * Grid.type = GridType.Rectangles;
 * Grid.sizeX = 2;
 * Grid.sizeY = 2;
 * Grid.show_lines = true;
 * Grid.snapping = SnapMethod.Center;
 * ```
 * @see {@link https://api.tabletopsimulator.com/grid/ | Grid}
 */
declare var Grid: GridConstructor;

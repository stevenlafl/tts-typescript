/// <reference path="./object.d.ts" />

interface Tables {}

/**
 * Table selection and custom artwork controls on `Tables`.
 *
 * @see {@link https://api.tabletopsimulator.com/tables/ | Tables}
 */
interface TablesConstructor {
  /**
   * Returns the image URL for a custom table or `undefined` for a built-in table.
   *
   * @example
   * ```ts
   * const image = Tables.getCustomURL();
   * if (image !== undefined) log(image, 'Table image');
   * ```
   * @see {@link https://api.tabletopsimulator.com/tables/#getcustomurl | getCustomURL}
   */
  getCustomURL(this: void): string | undefined;

  /**
   * Returns the table's internal name. For example, the Poker table returns `'Table_Poker'`.
   *
   * @example
   * ```ts
   * if (Tables.getTable() !== 'Table_Poker') Tables.setTable('Poker');
   * ```
   * @see {@link https://api.tabletopsimulator.com/tables/#gettable | getTable}
   */
  getTable(this: void): TableNames;

  /**
   * Returns the table itself so you can inspect its position or bounds.
   *
   * @example
   * ```ts
   * const table = Tables.getTableObject();
   * log(table.getBounds().size, 'Table dimensions');
   * ```
   * @see {@link https://api.tabletopsimulator.com/tables/#gettableobject | getTableObject}
   */
  getTableObject(this: void): GObject;

  /**
   * Changes the image on a custom table. Select a custom table first with `setTable`.
   * Built-in tables ignore this call.
   *
   * @example
   * ```ts
   * function changeMap(url: string) {
   *   const table = Tables.getTable();
   *   if (table !== 'Table_Custom' && table !== 'Table_Custom_Square') return false;
   *   return Tables.setCustomURL(url);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/tables/#setcustomurl | setCustomURL}
   */
  setCustomURL(this: void, url: string): boolean;

  /**
   * Replaces the table by its display name or the internal name from `getTable()`.
   *
   * @example
   * ```ts
   * if (Tables.getTable() === 'Table_None') Tables.setTable('Rectangle');
   * ```
   * @see {@link https://api.tabletopsimulator.com/tables/#settable | setTable}
   */
  setTable(this: void, name: AllTableNames): boolean;
}

/**
 * Selects the playing surface and changes the artwork on custom tables.
 *
 * @see {@link https://api.tabletopsimulator.com/tables/ | Tables}
 */
declare var Tables: TablesConstructor;

/**
 * Internal table names returned by `Tables.getTable()` and accepted by `Tables.setTable()`.
 *
 * @see {@link https://api.tabletopsimulator.com/tables/#table-names | Table names}
 */
type TableNames =
  | 'Table_Circular'
  | 'Table_Custom'
  | 'Table_Custom_Square'
  | 'Table_Glass'
  | 'Table_Hexagon'
  | 'Table_None'
  | 'Table_Octagon'
  | 'Table_Plastic'
  | 'Table_Poker'
  | 'Table_RPG'
  | 'Table_Square';

/**
 * Display names accepted by `Tables.setTable()`.
 *
 * @see {@link https://api.tabletopsimulator.com/tables/#human-readable-names | Display names}
 */
type HumanReadableNames =
  | 'Custom Rectangle'
  | 'Custom Square'
  | 'Hexagon'
  | 'None'
  | 'Octagon'
  | 'Poker'
  | 'Rectangle'
  | 'Round'
  | 'Round Glass'
  | 'Round Plastic'
  | 'Square';

/** Either spelling accepted by `Tables.setTable()`, such as `'Round'` or `'Table_Circular'`. */
type AllTableNames = TableNames | HumanReadableNames;

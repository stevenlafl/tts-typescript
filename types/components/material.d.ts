/// <reference path="gameobject.d.ts" />

/**
 * A Unity renderer material. The shader determines which properties you can read or change.
 *
 * @see {@link https://api.tabletopsimulator.com/components/material/ | Material}
 */
interface Material {
  /** The Unity object whose renderer uses this material. */
  game_object: GameObject;

  /** Name of the shader that draws this material. */
  shader: string;

  /**
   * Reads a shader property by its exact name, including any leading underscore.
   *
   * @example
   * ```ts
   * const material = self.getMaterials()[0];
   * if (material?.getVars()._Color !== undefined) log(material.get('_Color'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/material/#get | get}
   */
  get(this: void, name: string): any;

  /**
   * Maps shader property names to their type names. Check this map before setting a property.
   *
   * @example
   * ```ts
   * for (const material of self.getMaterials()) {
   *   log(material.getVars(), material.shader);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/material/#getvars | getVars}
   */
  getVars(this: void): Record<string, string>;

  /**
   * Writes a shader property. Match the value to the type in {@link Material.getVars}.
   *
   * @example
   * ```ts
   * for (const material of self.getMaterials()) {
   *   if (material.getVars()._Color !== undefined) material.set('_Color', Color(0.9, 0.6, 0.2));
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/material/#set | set}
   */
  set(this: void, name: string, value: any): boolean;
}

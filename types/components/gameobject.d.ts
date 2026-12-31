/// <reference path="material.d.ts" />
/// <reference path="component.d.ts" />

/**
 * A node in the Unity hierarchy. Reach it through an object's children or {@link Component.game_object}.
 *
 * @see {@link https://api.tabletopsimulator.com/components/gameobject/ | GameObject}
 */
interface GameObject {
  /** Unity name to pass to the parent's {@link GameObject.getChild}. */
  name: string;

  /**
   * Finds a child by its Unity name. Returns `undefined` if no child matches.
   *
   * @example
   * ```ts
   * const tower = self.getChild('Tower');
   * tower?.getChild('Beacon')?.getComponent('Light')?.set('enabled', true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getchild | getChild}
   */
  getChild(this: void, name: string): GameObject | undefined;

  /**
   * Lists the immediate children. Call this on a child to explore the next level.
   *
   * @example
   * ```ts
   * const tower = self.getChild('Tower');
   * if (tower) {
   *   for (const child of tower.getChildren()) log(child.name);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getchildren | getChildren}
   */
  getChildren(this: void): GameObject[];

  /**
   * Looks for a named component on this node only. Returns `undefined` if it is missing.
   *
   * @example
   * ```ts
   * const bell = self.getChild('Bell');
   * bell?.getComponent('AudioSource')?.set('mute', true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getcomponent | getComponent}
   */
  getComponent(this: void, name: string): Component | undefined;

  /**
   * Searches this node first, then its descendants in depth-first order.
   * Returns the first matching component or `undefined`.
   *
   * @example
   * ```ts
   * const light = self.getChild('Tower')?.getComponentInChildren('Light');
   * if (light) log(light.game_object.name, 'Light source');
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getcomponentinchildren | getComponentInChildren}
   */
  getComponentInChildren(this: void, name: string): Component | undefined;

  /**
   * Lists components on this node. Pass a name to keep only matching components.
   *
   * @example
   * ```ts
   * const root = self.getComponent('MeshRenderer')?.game_object;
   * if (root) {
   *   for (const component of root.getComponents()) log(component.name);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getcomponents | getComponents}
   */
  getComponents(this: void, name?: string): Component[];

  /**
   * Lists components on this node and its descendants in depth-first order.
   * Omit `name` to include every component.
   *
   * @example
   * ```ts
   * const tower = self.getChild('Tower');
   * if (tower) {
   *   for (const light of tower.getComponentsInChildren('Light')) {
   *     light.set('enabled', false);
   *   }
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getcomponentsinchildren | getComponentsInChildren}
   */
  getComponentsInChildren(this: void, name?: string): Component[];

  /**
   * Lists materials on this node.
   * Use {@link GameObject.getMaterialsInChildren} to include descendants.
   *
   * @example
   * ```ts
   * const roof = self.getChild('Roof');
   * if (roof) {
   *   for (const material of roof.getMaterials()) log(material.shader);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getmaterials | getMaterials}
   */
  getMaterials(this: void): Material[];

  /**
   * Lists materials on this node and its descendants in depth-first order.
   *
   * @example
   * ```ts
   * const tower = self.getChild('Tower');
   * if (tower) {
   *   for (const material of tower.getMaterialsInChildren()) {
   *     log(material.shader, material.game_object.name);
   *   }
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/gameobject/#getmaterialsinchildren | getMaterialsInChildren}
   */
  getMaterialsInChildren(this: void): Material[];
}

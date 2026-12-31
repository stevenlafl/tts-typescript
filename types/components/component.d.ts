/// <reference path="gameobject.d.ts" />

/**
 * A Unity component attached to a {@link GameObject}. Use `getVars` to discover its properties.
 *
 * @see {@link https://api.tabletopsimulator.com/components/component/ | Component}
 */
interface Component {
  /** The Unity object that owns this component. */
  game_object: GameObject;

  /** Component name to pass to {@link GameObject.getComponent}, such as `MeshRenderer`. */
  name: string;

  /**
   * Reads a property by name. Its type depends on the component.
   *
   * @example
   * ```ts
   * const renderer = self.getComponent('MeshRenderer');
   * if (renderer) log(renderer.get('receiveShadows'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/component/#get | get}
   */
  get(this: void, name: string): any;

  /**
   * Maps property names to Unity type names. Use {@link Component.get} to read a value.
   *
   * @example
   * ```ts
   * const collider = self.getComponent('BoxCollider');
   * if (collider) log(collider.getVars(), 'Box collider properties');
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/component/#getvars | getVars}
   */
  getVars(this: void): Record<string, string>;

  /**
   * Sets a property by name. Check its type with {@link Component.getVars}.
   *
   * @example
   * ```ts
   * self.getComponent('AudioSource')?.set('mute', true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/component/#set | set}
   */
  set(this: void, name: string, value: any): boolean;
}

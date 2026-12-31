/// <reference path="../object.d.ts" />

/**
 * Animations and combat callbacks for RPG Kit figurines.
 * Both callbacks are `undefined` until a script assigns them.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/rpgfigurine/ | RPGFigurine}
 */
interface RPGFigurine {
  /**
   * Assign a callback to receive the figurines in this attacker's arc.
   * The game also calls {@link RPGFigurine.onHit} on each target that has a handler.
   *
   * @example
   * ```ts
   * if (self.RPGFigurine) {
   *   self.RPGFigurine.onAttack = targets => {
   *     for (const target of targets) log(target.getName(), 'Hit');
   *   };
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/rpgfigurine/#onattack | onAttack}
   */
  onAttack?(this: void, hitObjects: GObject[]): void;

  /**
   * Assign a callback to receive the attacker when another figurine hits this one.
   *
   * @example
   * ```ts
   * if (self.RPGFigurine) {
   *   self.RPGFigurine.onHit = attacker => {
   *     log(attacker.getName(), 'Attacker');
   *   };
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/rpgfigurine/#onhit | onHit}
   */
  onHit?(this: void, attacker: GObject): void;

  /**
   * Plays one of the figurine's attack animations at random.
   *
   * @example
   * ```ts
   * self.RPGFigurine?.attack();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/rpgfigurine/#attack | attack}
   */
  attack(this: void): boolean;

  /**
   * Switches the figurine's mode. The available modes depend on the model.
   *
   * @example
   * ```ts
   * self.RPGFigurine?.changeMode();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/rpgfigurine/#changemode | changeMode}
   */
  changeMode(this: void): boolean;

  /**
   * Plays the death animation. Calling it on a dead figurine brings it back to life.
   *
   * @example
   * ```ts
   * self.RPGFigurine?.die();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/rpgfigurine/#die | die}
   */
  die(this: void): boolean;
}

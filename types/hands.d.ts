/**
 * Visibility rules for the contents of hand zones.
 * @see {@link https://api.tabletopsimulator.com/hands/#hiding | Hands.hiding}
 */
declare const enum HidingState {
  /** Only the owner sees the contents. */
  Default = 1,
  /** Everyone except the owner sees the contents. */
  Reverse = 2,
  /** Everyone sees the contents. */
  Disable = 3,
}

/**
 * Hand zone settings shared by all players.
 * @see {@link https://api.tabletopsimulator.com/hands/ | Hands}
 */
interface HandsConstructor {
  /** Whether hand zones hold objects. */
  enable: boolean;

  /** Disable hand zones while their seats are empty. */
  disable_unused: boolean;

  /** Set to `HidingState.Reverse` for games where players see only other players' hands. */
  hiding: HidingState;

  /**
   * Returns the hand zones themselves. Use `Player.White.getHandObjects()` to read a zone's contents.
   *
   * @example
   * ```ts
   * for (const zone of Hands.getHands()) {
   *   log(zone.getPosition(), zone.getGUID());
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/hands/#function-summary | Hands.getHands}
   */
  getHands(this: void): GObject[];
}

/**
 * Controls hand zones across the table. Use `Player` to work with one seat's hands.
 * @see {@link https://api.tabletopsimulator.com/hands/ | Hands}
 */
declare var Hands: HandsConstructor;

/// <reference path="../player.d.ts" />

/**
 * Search controls for bags, decks and stacks.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/container/ | Container}
 */
interface Container {
  /**
   * Opens the search window for one player.
   * On a deck, `max_card` limits the search to that many cards from the top.
   *
   * @example
   * ```ts
   * if (Player.White.seated) self.Container?.search(Player.White, 3);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/container/#search | search}
   */
  search(this: void, player: Player, max_card?: number): boolean;
}

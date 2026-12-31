interface Turns {}

/**
 * Settings and controls from the Turns menu.
 * @see {@link https://api.tabletopsimulator.com/turns/ | Turns}
 */
interface TurnsConstructor {
  /** Whether the game tracks whose turn it is. */
  enable: boolean;

  /** Set to `TurnOrderType.Custom` to use the sequence in `Turns.order`. */
  type: TurnOrderType;

  /** Player colors in the configured turn sequence. */
  order: ColorLiteral[];

  /** Advance through the turn order in reverse. */
  reverse_order: boolean;

  /** Skip players with empty hands. */
  skip_empty_hands: boolean;

  /** Block players from interacting with objects outside their turn. TTS uses this spelling. */
  disable_interactations: boolean;

  /** Allow the active player to pass the turn to another player. */
  pass_turns: boolean;

  /** Active player color. A new table can have no current turn. */
  turn_color: ColorLiteral | undefined;

  /**
   * Ends the current turn. Check the active color again if a dialog delays the decision.
   *
   * @example
   * ```ts
   * if (Turns.enable && Turns.turn_color === 'White') {
   *   Player.White.showConfirmDialog('End your turn?', (color) => {
   *     if (Turns.enable && Turns.turn_color === color) Turns.endTurn();
   *   });
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/turns/#endturn | Turns.endTurn}
   */
  endTurn(this: void): boolean;

  /**
   * Lists player colors in the current turn order.
   *
   * @example
   * ```ts
   * printToAll(Turns.getTurnOrder().join(' > '));
   * ```
   * @see {@link https://api.tabletopsimulator.com/turns/#getturnorder | Turns.getTurnOrder}
   */
  getTurnOrder(this: void): PlayerColor[];

  /**
   * Looks ahead one turn without advancing play.
   *
   * @example
   * ```ts
   * if (Turns.enable) printToAll(`${Turns.getNextTurnColor()} goes next.`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/turns/#getnextturncolor | Turns.getNextTurnColor}
   */
  getNextTurnColor(this: void): ColorLiteral;

  /**
   * Finds the color before the active player in the turn order.
   *
   * @example
   * ```ts
   * if (Turns.enable && Turns.getPreviousTurnColor() === 'White') {
   *   Player.White.print('Pass the dice to the active player.');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/turns/#getpreviousturncolor | Turns.getPreviousTurnColor}
   */
  getPreviousTurnColor(this: void): ColorLiteral;
}

/**
 * How TTS chooses the turn order.
 * @see {@link https://api.tabletopsimulator.com/turns/#type | Turns.type}
 */
declare const enum TurnOrderType {
  Auto = 1,
  Custom = 2,
}

/**
 * Controls the turn sequence and the rules for acting out of turn.
 * @see {@link https://api.tabletopsimulator.com/turns/ | Turns}
 */
declare var Turns: TurnsConstructor;

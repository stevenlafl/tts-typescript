interface Info {}

/**
 * Fields in the game's Options > Info menu.
 *
 * @see {@link https://api.tabletopsimulator.com/info/#member-variables | Game information}
 */
interface InfoConstructor {
  /** Complexity rating listed for the game. */
  complexity: string | undefined;

  /** Game or mod title. */
  name: string;

  /** Minimum and maximum player counts, or `undefined` if unset. */
  number_of_players: [number, number] | undefined;

  /** Estimated play time as a range, or `undefined` if unset. */
  playing_time: [number, number] | undefined;

  /** Tags players can use to find the game. */
  tags: string[];

  /** Category of the mod. */
  type: string | undefined;
}

/**
 * Game details that players can search in the server list and Steam Workshop.
 *
 * @example
 * ```ts
 * Info.name = 'Harbor Race';
 * Info.number_of_players = [2, 4];
 * ```
 * @see {@link https://api.tabletopsimulator.com/info/ | Info}
 */
declare var Info: InfoConstructor;

/**
 * Controls how a Layout Zone groups and arranges the objects inside it.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/layoutzone/ | LayoutZone}
 */
interface LayoutZone {
  /**
   * Returns all current {@link LayoutZoneOptions}, including defaults for settings you left out.
   *
   * @example
   * ```ts
   * const zone = self.LayoutZone;
   * if (zone) log(zone.getOptions().max_objects_per_new_group, 'New group size');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/layoutzone/#getoptions | getOptions}
   */
  getOptions(this: void): Required<LayoutZoneOptions>;

  /**
   * Rebuilds groups using `max_objects_per_new_group`.
   * Call this after a drop if `manual_only` is on.
   *
   * @example
   * ```ts
   * const zone = self.LayoutZone;
   * if (zone?.getOptions().manual_only) zone.layout();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/layoutzone/#layout | layout}
   */
  layout(this: void): boolean;

  /**
   * Changes only the options you supply.
   * To regroup objects already in the zone, call {@link LayoutZone.layout}.
   *
   * @example
   * ```ts
   * const zone = self.LayoutZone;
   * if (zone) {
   *   zone.setOptions({ manual_only: true, max_objects_per_new_group: 4 });
   *   zone.layout();
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/layoutzone/#setoptions | setOptions}
   */
  setOptions(this: void, options: LayoutZoneOptions): boolean;
}

/**
 * Settings for {@link LayoutZone.setOptions}. {@link LayoutZone.getOptions} returns every field.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/layoutzone/#options | Layout Zone options}
 */
type LayoutZoneOptions = {
  /** When moving between full groups, trade places with the object under the drop. */
  allow_swapping?: boolean;

  /** Alternate between up and right within a group to make tricks easier to count. */
  alternate_direction?: boolean;

  /** Number of cards per deck when `combine_into_decks` is on. */
  cards_per_deck?: number;

  /** Combine incoming cards into decks of `cards_per_deck` cards. */
  combine_into_decks?: boolean;

  /** Direction in which groups fill the zone. This also sets the starting corner. */
  direction?: number;

  /** Horizontal gap between groups. */
  horizontal_group_padding?: number;

  /** Horizontal offset between successive objects in a group. */
  horizontal_spread?: number;

  /** Close the gap as soon as someone picks up or removes a group. */
  instant_refill?: boolean;

  /** Wait for a call to {@link LayoutZone.layout} before arranging objects. */
  manual_only?: boolean;

  /** Limit when adding to an existing group. Use 0 to let the available space set the limit. */
  max_objects_per_group?: number;

  /** Size limit for each new group. Use 0 to fit as many objects as the zone allows. */
  max_objects_per_new_group?: number;

  /** Direction in which objects spread within each group. */
  meld_direction?: number;

  /** Reverse the sort order within each group. */
  meld_reverse_sort?: boolean;

  /** Sort order for objects within each group. */
  meld_sort?: number;

  /** Sort existing groups as well as new ones. */
  meld_sort_existing?: boolean;

  /** Which side faces up when an object enters the zone. */
  new_object_facing?: number;

  /** Shuffle the objects each time the zone arranges them. */
  randomize?: boolean;

  /** Split incoming decks into individual cards. */
  split_added_decks?: boolean;

  /** Picking up a card also lifts the cards above it. */
  sticky_cards?: boolean;

  /** Arrange face-down objects dropped in the zone. */
  trigger_for_face_down?: boolean;

  /** Arrange face-up objects dropped in the zone. */
  trigger_for_face_up?: boolean;

  /** Include objects other than cards when dropped in the zone. */
  trigger_for_non_cards?: boolean;

  /** Vertical gap between groups. */
  vertical_group_padding?: number;

  /** Vertical offset between successive objects in a group. */
  vertical_spread?: number;
};

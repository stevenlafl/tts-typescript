/**
 * One player or seat. Check `seated` before using account details or changing player settings.
 * A seat can have hand zones even while it's empty.
 * @see {@link https://api.tabletopsimulator.com/player/instance/ | Player instance}
 */
interface Player {
  /** True for the host and promoted players. */
  readonly admin: boolean | undefined;

  /** Whether the player's blindfold is on. */
  blindfolded: boolean | undefined;

  /** Seat color, `Black` for the Game Master or `Grey` for a spectator. */
  readonly color: PlayerColor;

  /** Whether this player hosts the game. */
  readonly host: boolean | undefined;

  /** How high the player lifts objects, from 0 to 1. An empty seat can report -1. */
  lift_height: number;

  /** Compare with `Player.Medium.Desktop` or `Player.Medium.VR`. Empty seats return `undefined`. */
  readonly medium: PlayerMedium | undefined;

  /** True when the host has promoted this player. */
  promoted: boolean | undefined;

  /** True when a player occupies this color. */
  readonly seated: boolean;

  /** Steam account ID as text. Empty seats have no ID. */
  readonly steam_id: string | undefined;

  /** The player's Steam display name, which can change. */
  readonly steam_name: string | undefined;

  /** A player without a team has the value `'None'`. An empty seat returns `undefined`. */
  team: Team | undefined;

  /**
   * Makes the player's camera follow an object. The optional offset defaults to zero.
   *
   * @example
   * ```ts
   * Player.White.attachCameraToObject({ object: self, offset: { x: 0, y: 4, z: -6 } });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#attachcameratoobject | player.attachCameraToObject}
   */
  attachCameraToObject(this: void, parameters: AttachCameraToObjectParameters): boolean;

  /**
   * Shows a private message on screen and in chat. Tint the text with a player color name
   * or a color table. The default is white.
   *
   * @example
   * ```ts
   * Player.White.broadcast('Your turn to bid.', { r: 1, g: 0.8, b: 0.2 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#broadcast | player.broadcast}
   * @see {@link https://api.tabletopsimulator.com/types/#strings | Named colors}
   */
  broadcast(this: void, message: string, message_color?: ColorInput | PlayerColor): boolean;

  /**
   * Moves this player to another color. Use `'Grey'` to join the spectators.
   *
   * @example
   * ```ts
   * if (Player.White.seated && !Player.Green.seated && Player.Green.getHandCount() > 0) {
   *   Player.White.changeColor('Green');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#changecolor | player.changeColor}
   */
  changeColor(this: void, player_color: PlayerColor): boolean;

  /**
   * Clears the player's selection.
   *
   * @example
   * ```ts
   * Player.White.clearSelectedObjects();
   * self.addToPlayerSelection('White');
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#clearselectedobjects | player.clearSelectedObjects}
   */
  clearSelectedObjects(this: void): boolean;

  /**
   * Copies the objects to this player's clipboard for a later `paste`.
   *
   * @example
   * ```ts
   * const pieces = Player.White.getSelectedObjects();
   * if (pieces.length > 0) Player.White.copy(pieces);
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#copy | player.copy}
   */
  copy(this: void, objects: GObject[]): boolean;

  /**
   * Returns all stashed cards to this player's hand.
   *
   * @example
   * ```ts
   * for (const player of Player.getPlayers()) {
   *   if (player.hasHandStash()) player.drawHandStash();
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#drawhandstash | player.drawHandStash}
   */
  drawHandStash(this: void): boolean;

  /**
   * Counts this color's hand zones. Each color numbers its own zones from 1 in creation order.
   *
   * @example
   * ```ts
   * for (let index = 1; index <= Player.White.getHandCount(); index++) {
   *   log(Player.White.getHandObjects(index).length, `Hand ${index}`);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#gethandcount | player.getHandCount}
   */
  getHandCount(this: void): number;

  /**
   * Lists objects inside a hand zone. The first zone is 1 and is the default.
   * Use `getHoldingObjects` for pieces the player has picked up.
   *
   * @example
   * ```ts
   * if (Player.White.getHandCount() >= 2) {
   *   const count = Player.White.getHandObjects(2).length;
   *   Player.White.print(`Your second hand holds ${count} objects.`);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#gethandobjects | player.getHandObjects}
   */
  getHandObjects(this: void, hand_index?: number): GObject[];

  /**
   * Reads a hand zone's position, rotation, scale and local axes. Zone numbers start at 1.
   * Omit the index to read the first zone.
   *
   * @example
   * ```ts
   * if (Player.White.getHandCount() > 0) {
   *   const hand = Player.White.getHandTransform();
   *   Player.White.lookAt({ position: hand.position, pitch: 75, distance: 12 });
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#gethandtransform | player.getHandTransform}
   */
  getHandTransform(this: void, hand_index?: number): Transform;

  /**
   * Lists objects the player has picked up and is still holding.
   *
   * @example
   * ```ts
   * if (Player.White.getHoldingObjects().length > 0) {
   *   Player.White.print('Drop your pieces before ending the turn.');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#getholdingobjects | player.getHoldingObjects}
   */
  getHoldingObjects(this: void): GObject[];

  /**
   * Returns the object under the pointer, or `undefined` over empty space.
   *
   * @example
   * ```ts
   * const piece = Player.White.getHoverObject();
   * if (piece) Player.White.print(piece.getName());
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#gethoverobject | player.getHoverObject}
   */
  getHoverObject(this: void): GObject | undefined;

  /**
   * Returns the player's pointer position in world coordinates.
   *
   * @example
   * ```ts
   * const target = Player.White.getPointerPosition();
   * Player.White.pingTable(target);
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#getpointerposition | player.getPointerPosition}
   */
  getPointerPosition(this: void): Vector;

  /**
   * Reads the pointer's rotation around the Y axis.
   *
   * @example
   * ```ts
   * const yaw = Player.White.getPointerRotation();
   * self.setRotation({ x: 0, y: yaw, z: 0 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#getpointerrotation | player.getPointerRotation}
   */
  getPointerRotation(this: void): number;

  /**
   * Lists the objects in the player's area selection.
   *
   * @example
   * ```ts
   * for (const piece of Player.White.getSelectedObjects()) {
   *   log(piece.getGUID(), piece.getName());
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#getselectedobjects | player.getSelectedObjects}
   */
  getSelectedObjects(this: void): GObject[];

  /**
   * Checks whether the player's primary hand has stashed cards ready to draw.
   *
   * @example
   * ```ts
   * if (Player.White.hasHandStash()) Player.White.print('You still have stashed cards.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#drawhandstash | player.hasHandStash}
   */
  hasHandStash(this: void): boolean;

  /**
   * Removes the player from the room.
   *
   * @example
   * ```ts
   * if (Player.White.host && Player.Blue.seated) {
   *   const id = Player.Blue.steam_id;
   *   Player.White.showConfirmDialog('Kick Blue from the room?', () => {
   *     if (id && Player.Blue.steam_id === id) Player.Blue.kick();
   *   });
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#kick | player.kick}
   */
  kick(this: void): boolean;

  /**
   * Switches to third-person view and aims the camera at a world position.
   *
   * @example
   * ```ts
   * Player.White.lookAt({ position: self.getPosition(), pitch: 60, yaw: 180, distance: 15 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#lookat | player.lookAt}
   */
  lookAt(this: void, parameters: LookAtParameters): boolean;

  /**
   * Mutes the player's voice chat or unmutes it if already muted.
   *
   * @example
   * ```ts
   * if (Player.White.host && Player.Blue.seated) {
   *   const id = Player.Blue.steam_id;
   *   Player.White.showConfirmDialog('Toggle voice chat for Blue?', () => {
   *     if (id && Player.Blue.steam_id === id) Player.Blue.mute();
   *   });
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#mute | player.mute}
   */
  mute(this: void): boolean;

  /**
   * Pastes the contents of the player's clipboard at a world position.
   *
   * @example
   * ```ts
   * if (Player.White.copy([self])) Player.White.paste(Player.White.getPointerPosition());
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#paste | player.paste}
   */
  paste(this: void, position: VectorInput): boolean;

  /**
   * Pings a world position as if the player pressed Tab there.
   *
   * @example
   * ```ts
   * Player.White.pingTable(self.getPosition());
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#pingtable | player.pingTable}
   */
  pingTable(this: void, position: VectorInput): boolean;

  /**
   * Writes to this player's chat in the given color or white. Use `broadcast` to show the
   * message on screen too.
   *
   * @example
   * ```ts
   * Player.White.print('Your bid is sealed.', 'Green');
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#print | player.print}
   * @see {@link https://api.tabletopsimulator.com/types/#strings | Named colors}
   */
  print(this: void, message: string, message_color?: ColorInput | PlayerColor): boolean;

  /**
   * Toggles promotion, which grants most host privileges. Check `admin` before granting access.
   *
   * @example
   * ```ts
   * if (Player.White.host && Player.Blue.admin === false) {
   *   const id = Player.Blue.steam_id;
   *   Player.White.showConfirmDialog('Promote Blue?', () => {
   *     if (id && Player.Blue.steam_id === id && !Player.Blue.admin) Player.Blue.promote();
   *   });
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#promote | player.promote}
   */
  promote(this: void): boolean;

  /**
   * Switches the player's view to first person, third person or top down.
   *
   * @example
   * ```ts
   * if (Player.White.medium === Player.Medium.Desktop) {
   *   Player.White.setCameraMode('TopDown');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#setcameramode | player.setCameraMode}
   */
  setCameraMode(this: void, camera_mode: 'ThirdPerson' | 'FirstPerson' | 'TopDown'): boolean;

  /**
   * Places the stash inside the primary hand zone. Each coordinate runs from -1 to 1.
   * The second argument selects a rotation by index.
   *
   * @example
   * ```ts
   * if (Player.White.getHandCount() > 0) {
   *   Player.White.setHandStashLocation({ x: 0.8, y: 0, z: 0 }, 1);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#sethandstashlocation | player.setHandStashLocation}
   */
  setHandStashLocation(this: void, position: VectorInput, rotation_index: number): boolean;

  /**
   * Moves, rotates or resizes a hand zone. The first zone is 1 and is the default.
   *
   * @example
   * ```ts
   * if (Player.White.getHandCount() >= 2) {
   *   const { rotation, scale } = Player.White.getHandTransform(2);
   *   Player.White.setHandTransform({ position: { x: 6, y: 2, z: -8 }, rotation, scale }, 2);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#sethandtransform | player.setHandTransform}
   */
  setHandTransform(this: void, parameters: TransformInput, hand_index?: number): boolean;

  /**
   * Applies the game's colors and blur for one player. Pass version 1 `tts-theme` JSON from
   * the Theme Editor, legacy theme text or an empty string to clear the game theme.
   * Invalid theme text returns `false` and leaves the current theme in place.
   *
   * @example
   * ```ts
   * const theme = JSON.encode({
   *   format: 'tts-theme',
   *   version: 1,
   *   name: 'Forest',
   *   base: 'dark',
   *   appearance: { palette: { buttonBackground: '#285A42FF' } },
   * });
   * Player.White.setUITheme(theme);
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#setuitheme | player.setUITheme}
   */
  setUITheme(this: void, theme: string): boolean;

  /**
   * Shows a message box to this player.
   *
   * @example
   * ```ts
   * Player.White.showInfoDialog('Choose two cards to keep. Pass the rest to your left.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showinfodialog | player.showInfoDialog}
   */
  showInfoDialog(this: void, info: string): boolean;

  /**
   * Asks for confirmation. Only OK runs the callback, which receives the player's color.
   *
   * @example
   * ```ts
   * Player.White.showConfirmDialog('Roll this die?', (color) => {
   *   self.roll();
   *   printToAll(`${color} rolled the die.`);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showconfirmdialog | player.showConfirmDialog}
   */
  showConfirmDialog(
    this: void,
    info: string,
    callback: (this: void, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Opens a blank text field. OK sends the text and the player's color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showInputDialog((text) => self.setName(text));
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showinputdialog | player.showInputDialog}
   */
  showInputDialog(
    this: void,
    callback: (this: void, text: string, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Prompts for a line of text and calls back with the answer and player color on OK.
   *
   * @example
   * ```ts
   * Player.White.showInputDialog('Name your ship', (name, color) => {
   *   self.setName(`${color} - ${name}`);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showinputdialog | player.showInputDialog}
   */
  showInputDialog(
    this: void,
    description: string,
    callback: (this: void, text: string, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Starts with editable text. OK sends the edited line and player color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showInputDialog('Rename token', self.getName(), (name) => self.setName(name));
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showinputdialog | player.showInputDialog}
   */
  showInputDialog(
    this: void,
    description: string,
    default_text: string,
    callback: (this: void, text: string, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Opens a blank multiline editor. OK sends the text and player color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showMemoDialog((text) => self.setDescription(text));
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showmemodialog | player.showMemoDialog}
   */
  showMemoDialog(
    this: void,
    callback: (this: void, text: string, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Prompts for a longer answer. OK sends the text and player color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showMemoDialog('Describe your character', (bio, color) => {
   *   self.setDescription(`${color}\n${bio}`);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showmemodialog | player.showMemoDialog}
   */
  showMemoDialog(
    this: void,
    description: string,
    callback: (this: void, text: string, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Opens existing multiline text for editing. Only OK sends the edits and player color.
   *
   * @example
   * ```ts
   * Player.White.showMemoDialog('Edit rules', self.getDescription(), (rules) => {
   *   self.setDescription(rules);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showmemodialog | player.showMemoDialog}
   */
  showMemoDialog(
    this: void,
    description: string,
    default_text: string,
    callback: (this: void, text: string, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Offers a list of choices. OK sends the selected text, its one-based index and the
   * player's color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showOptionsDialog('Pick a route', ['River', 'Road'], (route, index, color) => {
   *   printToAll(`${color} took route ${index} via ${route}.`);
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showoptionsdialog | player.showOptionsDialog}
   */
  showOptionsDialog(
    this: void,
    description: string,
    options: string[],
    callback: (
      this: void,
      selected_text: string,
      selected_index: number,
      player_color: PlayerColor
    ) => void
  ): boolean;

  /**
   * Preselects an option by its text or one-based index. OK sends the chosen text, index
   * and player color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showOptionsDialog('Choose a team', ['Clubs', 'Hearts'], 'Hearts', (team) => {
   *   if (team === 'Clubs' || team === 'Hearts') Player.White.team = team;
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showoptionsdialog | player.showOptionsDialog}
   */
  showOptionsDialog(
    this: void,
    description: string,
    options: string[],
    default_value: string | number,
    callback: (
      this: void,
      selected_text: string,
      selected_index: number,
      player_color: PlayerColor
    ) => void
  ): boolean;

  /**
   * Opens the color picker. OK sends the chosen color and player color to the callback.
   *
   * @example
   * ```ts
   * Player.White.showColorDialog((color) => self.setColorTint(color));
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showcolordialog | player.showColorDialog}
   */
  showColorDialog(
    this: void,
    callback: (this: void, color: Color, player_color: PlayerColor) => void
  ): boolean;

  /**
   * Opens the picker at `current_color`. Use `on_preview` to show changes as the player
   * chooses. OK calls the main callback once. If the picker closes without OK, TTS calls
   * `on_preview` with the original color to undo the preview.
   *
   * @example
   * ```ts
   * Player.White.showColorDialog(self.getColorTint(), (color) => self.setColorTint(color), {
   *   default_color: 'White',
   *   on_preview: (color) => self.setColorTint(color),
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/instance/#showcolordialog | player.showColorDialog}
   */
  showColorDialog(
    this: void,
    current_color: ColorInput | ColorLiteral,
    callback: (this: void, color: Color, player_color: PlayerColor) => void,
    options?: {
      /** Reset selects this color. Defaults to `current_color`. */
      default_color?: ColorInput | ColorLiteral;
      /** Receives temporary colors and the original color if the player cancels. */
      on_preview?: (this: void, color: Color, player_color: PlayerColor) => void;
    }
  ): boolean;
}

/**
 * Look up players by color or list everyone at the table.
 * @see {@link https://api.tabletopsimulator.com/player/manager/ | Player manager}
 */
interface PlayerConstructor {
  /**
   * Lists the colors this table supports in default order. Check `seated` separately to
   * find an open seat.
   *
   * @example
   * ```ts
   * for (const color of Player.getAvailableColors()) {
   *   if (color !== 'Grey' && color !== 'Black' && !Player[color].seated) log(color);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/manager/#getavailablecolors | Player.getAvailableColors}
   */
  getAvailableColors(this: void): PlayerColor[];

  /**
   * Lists all 16 seat colors in default order, plus Grey for spectators and Black for the
   * Game Master. Several spectators can share Grey, so look them up with `getSpectators()`.
   *
   * @example
   * ```ts
   * for (const color of Player.getColors()) {
   *   if (color !== 'Grey' && Player[color].seated) log(Player[color].steam_name, color);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/manager/#getcolors | Player.getColors}
   */
  getColors(this: void): PlayerColor[];

  /**
   * Returns the players at the table as instances you can query or message.
   *
   * @example
   * ```ts
   * for (const player of Player.getPlayers()) {
   *   if (player.medium === Player.Medium.VR) log(player.color, 'VR seat');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/manager/#getplayers | Player.getPlayers}
   */
  getPlayers(this: void): Player[];

  /**
   * Returns one player instance per spectator. All spectators share the color Grey.
   *
   * @example
   * ```ts
   * for (const spectator of Player.getSpectators()) {
   *   spectator.print('A seat opens after this round.');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/player/manager/#getspectators | Player.getSpectators}
   */
  getSpectators(this: void): Player[];

  /** Action codes for `onPlayerAction`, such as `Player.Action.PickUp`. */
  readonly Action: { readonly [K in keyof typeof PlayerAction]: (typeof PlayerAction)[K] };

  /** Device codes for checking `player.medium`. */
  readonly Medium: {
    readonly Desktop: 0;
    readonly VR: 1;
  };
}

/**
 * Device code reported by a seated player.
 * @see {@link https://api.tabletopsimulator.com/player/manager/ | Player manager}
 */
declare type PlayerMedium = PlayerConstructor['Medium'][keyof PlayerConstructor['Medium']];

/**
 * Look up a seat by color, such as `Player.White`, or use `Player.Black` for the Game Master.
 * `Player.Grey` throws. Use `Player.getSpectators()` for spectators.
 * @see {@link https://api.tabletopsimulator.com/player/manager/ | Player manager}
 */
declare var Player: PlayerConstructor & Record<PlayerSeatColor | 'Black', Player>;

/**
 * Action codes passed to `onPlayerAction` and exposed as `Player.Action`.
 * @see {@link https://api.tabletopsimulator.com/events/#onplayeraction | onPlayerAction}
 */
declare const enum PlayerAction {
  Copy = 0,
  Cut = 1,
  Delete = 2,
  FlipIncrementalLeft = 3,
  FlipIncrementalRight = 4,
  FlipOver = 5,
  Group = 6,
  Paste = 7,
  PickUp = 8,
  Randomize = 9,
  RotateIncrementalLeft = 10,
  RotateIncrementalRight = 11,
  RotateOver = 12,
  Select = 13,
  Under = 14,
  RevealHand = 15,
  ConcealHand = 16,
}

/**
 * Target and camera offset for a moving shot.
 * @see {@link https://api.tabletopsimulator.com/player/instance/#attachcameratoobject | player.attachCameraToObject}
 */
type AttachCameraToObjectParameters = {
  /** Object for the camera to follow. */
  object: GObject;

  /** Camera offset from the object. Defaults to zero on all three axes. */
  offset?: VectorInput;
};

/**
 * Hand zone properties to set.
 * @see {@link https://api.tabletopsimulator.com/player/instance/#sethandtransform | player.setHandTransform}
 */
type TransformInput = {
  /** World position of the hand zone. */
  position?: VectorInput;

  /** Hand zone rotation in degrees. */
  rotation?: VectorInput;

  /** Scale along each axis of the hand zone. */
  scale?: VectorInput;
};

/**
 * A hand zone's transform and local directions in world space.
 * @see {@link https://api.tabletopsimulator.com/player/instance/#gethandtransform | player.getHandTransform}
 */
type Transform = {
  /** Center of the hand zone in world coordinates. */
  position: Vector;

  /** Hand zone rotation in degrees. */
  rotation: Vector;

  /** Scale along each axis of the hand zone. */
  scale: Vector;

  /** Direction the hand zone faces. */
  forward: Vector;

  /** Direction to the right of the hand zone. */
  right: Vector;

  /** Direction above the hand zone. */
  up: Vector;
};

/**
 * Camera target and viewing angle for third-person mode.
 * @see {@link https://api.tabletopsimulator.com/player/instance/#lookat | player.lookAt}
 */
type LookAtParameters = {
  /** World position to center in the view. */
  position: VectorInput;

  /** Pitch in degrees from 0 to 90. Defaults to 0. */
  pitch?: number;

  /** Yaw in degrees from 0 to 360. Defaults to 0. */
  yaw?: number;

  /** Distance from the camera to the target. Defaults to 40. */
  distance?: number;
};

/**
 * Team names that TTS accepts for `player.team`.
 * @see {@link https://api.tabletopsimulator.com/player/instance/#team | player.team}
 */
declare type Team = 'None' | 'Clubs' | 'Diamonds' | 'Hearts' | 'Spades' | 'Jokers';

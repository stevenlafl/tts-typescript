/// <reference path="./vector.d.ts" />
/// <reference path="./color.d.ts" />
/// <reference path="./object.d.ts" />
/// <reference path="./player.d.ts" />

/** @noSelfInFile */
/* Global */

/**
 * A right-click action or a submenu. Supply either a callback or at least one child.
 * TTS takes a snapshot of the entry. To change a check mark, clear the menu and add the entries again.
 * @see {@link https://api.tabletopsimulator.com/base/#addcontextmenuitem | addContextMenuItem}
 */
type ContextMenuEntry<Callback, Options = {}> = Options & {
  /** Menu text, 1 to 1024 characters. */
  label: string;
  /** Bundled Material Design Icons name, such as `dice-6`. Unknown names show no icon. */
  icon?: string;
  /** Keep the menu open after a click. Children inherit this unless they override it. */
  keep_open?: boolean;
} & (
    | {
        /** Runs on the host when a player selects the action. */
        callback: Callback;
        /** Display a check mark for the current state. Clicking does not toggle the value. */
        checked?: boolean;
        children?: never;
      }
    | {
        callback?: never;
        checked?: undefined;
        /** Submenu entries in display order. Each registration allows up to 256 entries and eight levels. */
        children: [ContextMenuEntry<Callback, Options>, ...ContextMenuEntry<Callback, Options>[]];
      }
  );

/**
 * Receives the player's color and the world position where they opened the menu.
 * @see {@link https://api.tabletopsimulator.com/base/#addcontextmenuitem | addContextMenuItem}
 */
type GlobalContextMenuCallback = (this: void, player_color: PlayerColor, position: Vector) => void;

/**
 * Adds an action or submenu to the table's right-click menu.
 * Register entries in `onLoad` to restore them after a load or rewind.
 *
 * @example
 * ```ts
 * addContextMenuItem({
 *   label: 'Place die',
 *   require_table: true,
 *   children: [
 *     { label: 'D6', callback: (_, position) => spawnObject({ type: 'Die_6', position }) },
 *     { label: 'D20', callback: (_, position) => spawnObject({ type: 'Die_20', position }) },
 *   ],
 * });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#addcontextmenuitem | addContextMenuItem}
 */
declare function addContextMenuItem(
  entry: ContextMenuEntry<
    GlobalContextMenuCallback,
    {
      /** Show this entry and its children only over the table. */
      require_table?: boolean;
    }
  >
): boolean;

/**
 * Adds a right-click action over the table or empty space.
 * Set `keep_open` for repeated clicks and `require_table` to hide the action over empty space.
 *
 * @example
 * ```ts
 * addContextMenuItem('Count markers', color => {
 *   const count = getObjectsWithTag('Marker').length;
 *   printToColor(`${count} markers in play`, color);
 * }, false, false, 'cards-outline');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#addcontextmenuitem | addContextMenuItem}
 */
declare function addContextMenuItem(
  label: string,
  toRunFunc: GlobalContextMenuCallback,
  keep_open?: boolean,
  require_table?: boolean,
  icon?: string
): boolean;

/**
 * Removes all scripted entries from the global right-click menu.
 * Each object has its own menu and its own `clearContextMenu()`.
 *
 * @example
 * ```ts
 * clearContextMenu();
 * addContextMenuItem('Ready', color => broadcastToAll(`${color} is ready`));
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#clearcontextmenu | clearContextMenu}
 */
declare function clearContextMenu(): boolean;

/**
 * Assign this handler to `onPlayerHandChoice` in your script.
 * Use `label` to identify the prompt. A canceled choice has `was_confirmed` set to false.
 *
 * @example
 * ```ts
 * const events = globalThis as typeof globalThis & { onPlayerHandChoice: PlayerHandChoiceCallback };
 * events.onPlayerHandChoice = (color, label, cards, confirmed) => {
 *   if (label === 'trade' && confirmed) log(cards, `Offer from ${color}`);
 * };
 * ```
 * @see {@link https://api.tabletopsimulator.com/events/#onplayerhandchoice | onPlayerHandChoice}
 */
type PlayerHandChoiceCallback = (
  this: void,
  player_color: PlayerColor,
  label: string,
  objects: GObject[],
  was_confirmed: boolean
) => void;

/**
 * Asks players to pick cards from their hands. A second prompt waits for the first to finish.
 * Returns the affected colors. Omit `player_colors` to ask everyone seated.
 * Match `label` in `onPlayerHandChoice` to handle the selected cards.
 *
 * @example
 * ```ts
 * const drafting = chooseInHand('draft', 1, 1, 'Keep one card');
 * log(drafting, 'Players drafting');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#chooseinhand | chooseInHand}
 */
declare function chooseInHand(
  label: string,
  min_selection_count: number,
  max_selection_count: number,
  prompt: string,
  player_colors?: PlayerColor[]
): PlayerColor[];

/**
 * Queues a hand selection with a Cancel button. Returns the affected colors.
 * Check `was_confirmed` in `onPlayerHandChoice` before using the cards.
 * See {@link PlayerHandChoiceCallback} for a handler example.
 *
 * @example
 * ```ts
 * chooseInHandOrCancel('trade', 1, 2, 'Offer one or two cards', ['White']);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#chooseinhandorcancel | chooseInHandOrCancel}
 */
declare function chooseInHandOrCancel(
  label: string,
  min_selection_count: number,
  max_selection_count: number,
  prompt: string,
  player_colors?: PlayerColor[]
): PlayerColor[];

/**
 * Dismisses the active hand prompt for each listed color. Returns the colors affected.
 *
 * @example
 * ```ts
 * const trading = getSeatedPlayers().filter(color => currentChooseInHand(color) === 'trade');
 * if (trading.length > 0) clearChooseInHand(trading);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#clearchooseinhand | clearChooseInHand}
 */
declare function clearChooseInHand(player_colors: PlayerColor[]): PlayerColor[];

/**
 * Returns the label of the active hand prompt for this player.
 *
 * @example
 * ```ts
 * if (currentChooseInHand('Blue') === 'draft') {
 *   printToColor('Choose a card before passing your hand.', 'Blue');
 * }
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#currentchooseinhand | currentChooseInHand}
 */
declare function currentChooseInHand(player_color: PlayerColor): string;

/**
 * Copies live objects to the in-game clipboard for {@link paste}. The originals stay in play.
 *
 * @example
 * ```ts
 * const pieces = getObjectsWithTag('Starter');
 * if (pieces.length > 0 && copy(pieces)) paste({ position: Vector(8, 3, 0) });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#copy | copy}
 */
declare function copy(object_list: GObject[]): boolean;

/**
 * Removes a live object from the scene. Discard its reference after the call.
 *
 * @example
 * ```ts
 * for (const marker of getObjectsWithTag('Temporary')) destroyObject(marker);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#destroyobject | destroyObject}
 */
declare function destroyObject(obj: GObject): boolean;

/**
 * Flips the entire table. To turn over one piece, use its `flip()` method.
 *
 * @example
 * ```ts
 * flipTable();
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#fliptable | flipTable}
 */
declare function flipTable(): boolean;

/**
 * Lists objects in the scene, excluding hand zones.
 *
 * @deprecated Use {@link getObjects} to include hand zones.
 *
 * @example
 * ```ts
 * log(getAllObjects().length, 'Objects excluding hand zones');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getallobjects | getAllObjects}
 */
declare function getAllObjects(): GObject[];

/**
 * Finds a live object by its six-character GUID. Returns `undefined` if no object matches.
 * A card inside a deck has no live reference until someone takes it out.
 *
 * @example
 * ```ts
 * const deck = getObjectFromGUID('a3d8f1');
 * if (deck) deck.shuffle();
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getobjectfromguid | getObjectFromGUID}
 */
declare function getObjectFromGUID(guid: string): GObject | undefined;

/**
 * Lists live objects in the scene, including hand zones.
 * For the contents of a bag or deck, call `getObjects()` on the container.
 *
 * @example
 * ```ts
 * const board = getObjects().find(obj => obj.getName() === 'Market');
 * if (board) board.setLock(true);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getobjects | getObjects}
 */
declare function getObjects(): GObject[];

/**
 * Finds every live object with the specified tag. Players can assign tags in the right-click menu.
 *
 * @example
 * ```ts
 * for (const tile of getObjectsWithTag('Terrain')) tile.setLock(true);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getobjectswithtag | getObjectsWithTag}
 */
declare function getObjectsWithTag(tag: string): GObject[];

/**
 * Finds objects that match at least one tag in the list.
 *
 * @example
 * ```ts
 * const units = getObjectsWithAnyTags(['Infantry', 'Cavalry']);
 * log(units.length, 'Units in play');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getobjectswithanytags | getObjectsWithAnyTags}
 */
declare function getObjectsWithAnyTags(tags: string[]): GObject[];

/**
 * Finds objects with every listed tag, even if they also have other tags.
 *
 * @example
 * ```ts
 * const scouts = getObjectsWithAllTags(['Blue', 'Scout']);
 * for (const scout of scouts) scout.highlightOn('Blue', 3);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getobjectswithalltags | getObjectsWithAllTags}
 */
declare function getObjectsWithAllTags(tags: string[]): GObject[];

/**
 * Lists occupied seat colors, including Black for the Game Master. Grey spectators have no seat.
 * Use each color as a key in `Player`.
 *
 * @example
 * ```ts
 * for (const color of getSeatedPlayers()) log(Player[color].steam_name, color);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#getseatedplayers | getSeatedPlayers}
 */
declare function getSeatedPlayers(): (PlayerSeatColor | 'Black')[];

/**
 * Groups compatible pieces as if a player pressed G. Returns the decks and stacks formed.
 * Cards and checkers in the same list form separate groups.
 *
 * @example
 * ```ts
 * const cards = getObjectsWithTag('Discard');
 * if (cards.length > 1) log(group(cards), 'Discard piles');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#group | group}
 */
declare function group(objects: GObject[]): GObject[];

/**
 * Pastes the clipboard contents into the scene and returns the new objects.
 * If the batch contains code that writes scripts, TTS may require host approval before placing it.
 *
 * @example
 * ```ts
 * const pieces = paste({ position: Vector(-6, 3, 2), snap_to_grid: true });
 * for (const piece of pieces) piece.addTag('Reserve');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#paste | paste}
 */
declare function paste(parameters: PasteParameters): GObject[];

/**
 * Sets the "Looking for Players" flag for a game listed in the server browser.
 * TTS ends the request when enough players have taken seats.
 *
 * @example
 * ```ts
 * setLookingForPlayers(true);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#setlookingforplayers | setLookingForPlayers}
 */
declare function setLookingForPlayers(lfp: boolean): boolean;

/**
 * Creates a piece by its spawn name. For custom pieces, call `setCustomObject` immediately.
 * Use `callback_function` for work that needs the finished object.
 *
 * @example
 * ```ts
 * spawnObject({
 *   type: 'Die_6',
 *   position: Vector(0, 3, 0),
 *   callback_function: die => die.setName('Initiative'),
 * });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#spawnobject | spawnObject}
 */
declare function spawnObject(parameters: SpawnObjectParameters): GObject;

/**
 * Creates an object from saved data. Edit the table returned by `getData()`
 * to change properties on a copy before spawning it.
 *
 * @example
 * ```ts
 * const original = getObjectFromGUID('a3d8f1');
 * if (original) {
 *   const data = original.getData();
 *   data.Nickname = 'Reserve';
 *   spawnObjectData({ data, position: Vector(6, 3, 0) });
 * }
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#spawnobjectdata | spawnObjectData}
 */
declare function spawnObjectData(parameters: SpawnObjectDataParameters): GObject;

/**
 * Creates an object from JSON. Pass the string returned by `getJSON()` directly.
 * Position, rotation and scale options override the saved transform.
 *
 * @example
 * ```ts
 * const tile = getObjectFromGUID('e9f301');
 * if (tile) spawnObjectJSON({ json: tile.getJSON(), position: Vector(-5, 3, 2) });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#spawnobjectjson | spawnObjectJSON}
 */
declare function spawnObjectJSON(parameters: SpawnObjectJSONParameters): GObject;

/**
 * Runs a named function in the owner's script. Yield `0` to resume next frame.
 * The function must return `1` when it finishes.
 *
 * @example
 * ```ts
 * // In the Global script
 * declare const coroutine: { yield(this: void, value: number): void };
 * const script = globalThis as typeof globalThis & { reportNextFrame(this: void): number };
 * script.reportNextFrame = () => {
 *   coroutine.yield(0);
 *   log(getObjects().length, 'Objects after one frame');
 *   return 1;
 * };
 * startLuaCoroutine(Global, 'reportNextFrame');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#startluacoroutine | startLuaCoroutine}
 */
declare function startLuaCoroutine(
  function_owner: GObject | Global,
  function_name: string
): boolean;

/**
 * Converts a player color name to a tint you can apply to a piece or message.
 *
 * @example
 * ```ts
 * const tint = stringColorToRGB('Purple');
 * printToAll('Purple takes the lead.', tint);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#stringcolortorgb | stringColorToRGB}
 */
declare function stringColorToRGB(player_color: ColorLiteral): Color;

/**
 * Requests a rewind save before a change. The callback reports success even if nothing changed.
 * Its second flag tells you whether TTS wrote a new save.
 * Set `block_further_stores` to pause automatic saves for 60 seconds or until {@link allowRewindStore}.
 *
 * @example
 * ```ts
 * storeRewindState((success, stored) => {
 *   if (!success) print('Rewind save failed.');
 *   else if (stored) print('Saved the start of this round.');
 * }, false);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#storerewindstate | storeRewindState}
 */
declare function storeRewindState(
  and_then: (this: void, success: boolean, new_state_was_stored: boolean) => void,
  block_further_stores: boolean
): boolean;

/**
 * Resumes automatic rewind saves after a change that spans several frames.
 * Release the block even if the operation fails.
 *
 * @example
 * ```ts
 * storeRewindState(success => {
 *   if (success) {
 *     for (const piece of getObjectsWithTag('Board')) piece.setLock(true);
 *   }
 *   allowRewindStore();
 * }, true);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#allowrewindstore | allowRewindStore}
 */
declare function allowRewindStore(): boolean;

/* Hotkeys */

/**
 * Adds an action to Options > Game Keys. Reuse its label in `onLoad` to preserve key bindings.
 * The callback receives the player's color and pointer position. Over empty space,
 * `hoveredObject` is `undefined`.
 * Set `trigger_on_key_up` to receive releases as well as presses.
 *
 * @example
 * ```ts
 * addHotkey('Inspect piece', (color, piece) => {
 *   if (piece) printToColor(piece.getName(), color);
 * });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#addhotkey | addHotkey}
 */
declare function addHotkey(
  label: string,
  toRunFunc: (
    this: void,
    playerColor: PlayerColor,
    hoveredObject: GObject | undefined,
    pointerPosition: Vector,
    isKeyUp: boolean
  ) => void,
  trigger_on_key_up?: boolean
): boolean;

/**
 * Removes every action registered with {@link addHotkey}.
 *
 * @example
 * ```ts
 * clearHotkeys();
 * addHotkey('Ready', color => broadcastToAll(`${color} is ready`));
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#clearhotkeys | clearHotkeys}
 */
declare function clearHotkeys(): boolean;

/**
 * Opens Options > Game Keys so players can bind the registered actions.
 *
 * @example
 * ```ts
 * addHotkey('Ping', (_, piece) => piece?.highlightOn('Yellow', 2));
 * showHotkeyConfig();
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#showhotkeyconfig | showHotkeyConfig}
 */
declare function showHotkeyConfig(): boolean;

/* Messages */

/**
 * Shows a message on every player's screen and in chat. The default tint is white.
 *
 * @example
 * ```ts
 * broadcastToAll('Final round', { r: 1, g: 0.8, b: 0 });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#broadcasttoall | broadcastToAll}
 */
declare function broadcastToAll(message: string, message_tint?: ColorInput | ColorLiteral): boolean;

/**
 * Shows a message on one player's screen and in their chat.
 *
 * @example
 * ```ts
 * broadcastToColor('Your turn to bid.', 'Blue', stringColorToRGB('Blue'));
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#broadcasttocolor | broadcastToColor}
 */
declare function broadcastToColor(
  message: string,
  player_color: ColorLiteral,
  message_tint?: ColorInput | ColorLiteral
): boolean;

/**
 * Writes a value to the host's System Console. Open it with the tilde key.
 * Separate tags with spaces. The first enabled tag sets the style.
 *
 * @example
 * ```ts
 * log(getSeatedPlayers(), 'Seats at start of round', 'turns');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#log | log}
 */
declare function log(value: any, label?: string, tags?: string): boolean;

/**
 * Formats a value as {@link log} would, without writing to the console.
 * Set `concise` to reduce line breaks and `displayTag` to include tags in the text.
 *
 * @example
 * ```ts
 * const summary = logString(getSeatedPlayers(), 'Seats', 'setup', true, true);
 * print(summary);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#logstring | logString}
 */
declare function logString(
  value: any,
  label?: string,
  tags?: string,
  concise?: boolean,
  displayTag?: boolean
): string;

/**
 * Sets the text color and optional prefix and suffix for a console tag.
 *
 * @example
 * ```ts
 * logStyle('draft', 'Green', '[Draft] ');
 * log(getSeatedPlayers(), 'Waiting for', 'draft');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#logstyle | logStyle}
 */
declare function logStyle(
  tag: string,
  tint: ColorInput | ColorLiteral,
  prefix?: string,
  postfix?: string
): boolean;

/**
 * Writes a line to the host's chat. Use {@link log} to inspect tables in the console.
 *
 * @example
 * ```ts
 * print(`Found ${getObjectsWithTag('Board').length} boards.`);
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#print | print}
 */
declare function print(message: string): undefined;

/**
 * Writes to everyone's chat. Use {@link broadcastToAll} for an on-screen announcement too.
 *
 * @example
 * ```ts
 * printToAll('The draw pile is empty.', 'Yellow');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#printtoall | printToAll}
 */
declare function printToAll(message: string, message_tint?: ColorInput | ColorLiteral): boolean;

/**
 * Writes a chat message visible to the player at the specified color.
 *
 * @example
 * ```ts
 * printToColor('You can trade once this round.', 'White');
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#printtocolor | printToColor}
 */
declare function printToColor(
  message: string,
  player_color: ColorLiteral,
  message_tint?: ColorInput | ColorLiteral
): boolean;

/**
 * Sends a Lua table to a connected editor. The editor receives it as `customMessage` in message 4.
 *
 * @example
 * ```ts
 * sendExternalMessage({ event: 'roundStart', seats: getSeatedPlayers() });
 * ```
 * @see {@link https://api.tabletopsimulator.com/base/#sendexternalmessage | sendExternalMessage}
 */
declare function sendExternalMessage(data: Record<string, unknown> | readonly unknown[]): boolean;

/**
 * Where {@link paste} places the clipboard contents.
 * @see {@link https://api.tabletopsimulator.com/base/#paste | paste}
 */
type PasteParameters = {
  /** World position of the first copy. Defaults to `Vector(0, 3, 0)`. */
  position?: VectorInput;
  /** Snap the copies to the grid. Off by default. */
  snap_to_grid?: boolean;
};

/**
 * Options for {@link spawnObject}. Only the spawn name is required.
 * @see {@link https://api.tabletopsimulator.com/base/#spawnobject-spawn-parameters | spawnObject parameters}
 */
type SpawnObjectParameters = {
  /** Built-in or custom spawn name, such as `Die_6` or `CardCustom`. */
  type: BuiltInObjectType | CustomObjectType;
  /** World position. Defaults to `Vector(0, 0, 0)`. */
  position?: VectorInput;
  /** Rotation in degrees. Defaults to `Vector(0, 0, 0)`. */
  rotation?: VectorInput;
  /** Scale along each axis. Defaults to `Vector(1, 1, 1)`. */
  scale?: VectorInput;
  /** Play the spawn sound. On by default. */
  sound?: boolean;
  /** Snap to a nearby grid line or snap point. Off by default. */
  snap_to_grid?: boolean;
  /** Runs once the object has finished spawning. Receives the new object as its only argument. */
  callback_function?: (this: void, obj: GObject) => void;
  /** Extra data for the named `callback` only. */
  params?: Record<string, any>;
  /** Alternative to `callback_function`. TTS passes the new object and `params` to this named function. */
  callback?: string;
  /** Script that defines the named `callback`. */
  callback_owner?: GObject | Global;
};

/**
 * Options for {@link spawnObjectData}. Omitted transform fields keep their saved values.
 * @see {@link https://api.tabletopsimulator.com/base/#spawnobjectdata-spawn-parameters | spawnObjectData parameters}
 */
type SpawnObjectDataParameters = {
  /** Saved properties of one object, as returned by `getData()`. */
  data: GObjectData;
  /** Override the saved world position. */
  position?: VectorInput;
  /** Override the saved rotation in degrees. */
  rotation?: VectorInput;
  /** Override the saved scale along each axis. */
  scale?: VectorInput;
  /** Runs once the object has finished spawning. Receives the new object as its only argument. */
  callback_function?: (this: void, obj: GObject) => void;
  /** Extra data for the named `callback` only. */
  params?: Record<string, any>;
  /** Alternative to `callback_function`. TTS passes the new object and `params` to this named function. */
  callback?: string;
  /** Script that defines the named `callback`. */
  callback_owner?: GObject | Global;
};

/**
 * Options for {@link spawnObjectJSON}. Omitted transform fields keep their saved values.
 * @see {@link https://api.tabletopsimulator.com/base/#spawnobjectjson-spawn-parameters | spawnObjectJSON parameters}
 */
type SpawnObjectJSONParameters = {
  /** JSON for one object, as returned by `getJSON()`. */
  json: string;
  /** Override the saved world position. */
  position?: VectorInput;
  /** Override the saved rotation in degrees. */
  rotation?: VectorInput;
  /** Override the saved scale along each axis. */
  scale?: VectorInput;
  /** Runs once the object has finished spawning. Receives the new object as its only argument. */
  callback_function?: (this: void, obj: GObject) => void;
  /** Extra data for the named `callback` only. */
  params?: Record<string, any>;
  /** Alternative to `callback_function`. TTS passes the new object and `params` to this named function. */
  callback?: string;
  /** Script that defines the named `callback`. */
  callback_owner?: GObject | Global;
};

/**
 * Saved properties for one object. `getData()` returns this table and {@link spawnObjectData} reads it.
 * Additional fields depend on the kind of object.
 * @see {@link https://api.tabletopsimulator.com/object/#getdata | getData}
 */
type GObjectData = {
  /** Saved identifier. A duplicate may receive a new GUID after it enters the scene. */
  GUID?: string;
  /** Identifies this node in an attachment hierarchy. */
  HierarchyId?: string;
  Enabled?: boolean;
  HiddenSilhouette?: boolean;
  /** Internal resource name. Use `Nickname` for the text players see. */
  Name: BuiltInObjectType | CustomObjectType | string;
  /** Saved position, rotation in degrees and scale along the three axes. */
  Transform: {
    posX: number;
    posY: number;
    posZ: number;
    rotX: number;
    rotY: number;
    rotZ: number;
    scaleX: number;
    scaleY: number;
    scaleZ: number;
  };
  /** Display name shown to players. */
  Nickname?: string;
  /** Text below the name in the tooltip. */
  Description?: string;
  /** Notes for the Game Master. */
  GMNotes?: string;
  AltLookAngle?: VectorLetters;
  /** Saved tint. */
  ColorDiffuse?: ColorLetters;
  LayoutGroupSortIndex?: number;
  Value?: number;
  Locked?: boolean;
  Grid?: boolean;
  Snap?: boolean;
  IgnoreFoW?: boolean;
  HideWhenFaceDown?: boolean;
  Hands?: boolean;
  MeasureMovement?: boolean;
  DragSelectable?: boolean;
  Autoraise?: boolean;
  Sticky?: boolean;
  Tooltip?: boolean;
  GridProjection?: boolean;
  /** Card identifier in a custom deck. */
  CardID?: number;
  /** Card identifiers in deck order. */
  DeckIDs?: number[];
  SidewaysCard?: boolean;
  RPGmode?: boolean;
  RPGdead?: boolean;
  MaterialIndex?: number;
  MeshIndex?: number;
  Number?: number;
  FogColor?: ColorLiteral | string;
  FogHidePointers?: boolean;
  FogReverseHiding?: boolean;
  FogSeethrough?: boolean;
  FogOfWar?: {
    HideGmPointer?: boolean;
    HideObjects?: boolean;
    ReHideObjects?: boolean;
    Height?: number;
    RevealedLocations?: any;
    [key: string]: any;
  };
  Bag?: {
    Order?: number;
    [key: string]: any;
  };
  Calculator?: {
    value?: string;
    memory?: number;
    [key: string]: any;
  };
  CustomDeck?: {
    [key: string]: {
      FaceURL?: string;
      BackURL?: string;
      NumWidth?: number;
      NumHeight?: number;
      BackIsHidden?: boolean;
      UniqueBack?: boolean;
      Type?: number;
      [key: string]: any;
    };
  };
  CustomImage?: {
    ImageURL?: string;
    ImageSecondaryURL?: string;
    ImageScalar?: number;
    WidthScale?: number;
    CustomToken?: {
      Thickness: number;
      MergeDistancePixels: number;
      StandUp: boolean;
      Stackable: boolean;
      [key: string]: any;
    };
    [key: string]: any;
  };
  /** Values associated with particular rotations, such as the faces of a die. */
  RotationValues?: {
    Value?: string;
    Rotation?: VectorLetters;
    [key: string]: any;
  }[];
  /** Lua source stored on the object. */
  LuaScript?: string;
  /** String the script saved in `onSave` and receives in `onLoad`. */
  LuaScriptState?: string;
  /** Legacy XML interface for the object. */
  XmlUI?: string;
  /** Saved contents of a bag or deck. Each entry describes an object you can spawn separately. */
  ContainedObjects?: GObjectData[];
  [key: string]: any;
};

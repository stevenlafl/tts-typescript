/// <reference path="./vector.d.ts" />
/// <reference path="./color.d.ts" />
/// <reference path="./object.d.ts" />
/// <reference path="./player.d.ts" />

/** @noSelfInFile */
/* Global */

/** A menu entry is an action or a submenu with at least one child. */
type ContextMenuEntry<Callback, Options = {}> = Options & {
  label: string;
  icon?: string;
  keep_open?: boolean;
} & (
  | { callback: Callback; checked?: boolean; children?: never }
  | {
      callback?: never;
      checked?: undefined;
      children: [ContextMenuEntry<Callback, Options>, ...ContextMenuEntry<Callback, Options>[]];
    }
);

type GlobalContextMenuCallback = (this: void, player_color: PlayerColor, position: Vector) => void;

declare function addContextMenuItem(
  entry: ContextMenuEntry<GlobalContextMenuCallback, { require_table?: boolean }>
): boolean;
/**
 * Adds a global context menu action. Set require_table to hide it over empty space.
 * The icon is a bundled Material Design Icons name.
 */
declare function addContextMenuItem(
  label: string,
  toRunFunc: GlobalContextMenuCallback,
  keep_open?: boolean,
  require_table?: boolean,
  icon?: string
): boolean;

/**
 * Clears all menu items added by function {@link addContextMenuItem}.
 *
 * @returns {boolean}
 * @see {@link addContextMenuItem}
 */
declare function clearContextMenu(): boolean;

/** TTS calls onPlayerHandChoice when a player confirms or cancels a selection. */
type PlayerHandChoiceCallback = (
  this: void,
  player_color: PlayerColor,
  label: string,
  objects: GObject[],
  was_confirmed: boolean
) => void;

/** Queue a selection and return the affected colors. Defaults to all seated players. */
declare function chooseInHand(
  label: string,
  min_selection_count: number,
  max_selection_count: number,
  prompt: string,
  player_colors?: PlayerColor[]
): PlayerColor[];

/** Like chooseInHand, with a Cancel button. */
declare function chooseInHandOrCancel(
  label: string,
  min_selection_count: number,
  max_selection_count: number,
  prompt: string,
  player_colors?: PlayerColor[]
): PlayerColor[];

declare function clearChooseInHand(player_colors: PlayerColor[]): PlayerColor[];
declare function currentChooseInHand(player_color: PlayerColor): string;

/**
 * Copy a list of Objects to the clipboard. Works with {@link paste}.
 *
 * @param {GObject} object_list List of Objects to copy.
 * @returns {boolean}
 */
declare function copy(object_list: GObject[]): boolean;

/**
 * Destroy an Object.
 *
 * @param {GObject} obj The Object you wish to delete from the instance.
 * @returns {boolean}
 */
declare function destroyObject(obj: GObject): boolean;

/**
 * Flip the table.
 *
 * @returns {boolean}
 */
declare function flipTable(): boolean;

/**
 * Get all Objects in the instance.
 *
 * @returns {GObject[]} List of all Objects in the instance.
 */
declare function getAllObjects(): GObject[];

/**
 * Returns Object by its GUID. Will return undefined if this GUID doesn't currently exist.
 *
 * @param {string} guid GUID of the Object to get a reference of.
 * @returns {GObject}
 */
declare function getObjectFromGUID(guid: string): GObject | undefined;

/**
 * Returns a list of all Objects.
 *
 * @returns {GObject[]}
 */
declare function getObjects(): GObject[];

/**
 * Returns a list of all Objects with the given tag.
 *
 * @param {string} tag
 * @returns {GObject[]} List of all matching Objects.
 */
declare function getObjectsWithTag(tag: string): GObject[];

/**
 * Returns a list of all Objects with any of the given tags.
 *
 * @param {string[]} tags
 * @returns {GObject[]} List of all matching Objects.
 */
declare function getObjectsWithAnyTags(tags: string[]): GObject[];

/**
 * Returns a list of all Objects with all of the given tags.
 *
 * @param tags
 * @returns {GObject[]} List of all matching Objects.
 */
declare function getObjectsWithAllTags(tags: string[]): GObject[];

/**
 * Returns a list of all seated players.
 *
 * @returns Colors that can be used to index Player directly.
 */
declare function getSeatedPlayers(): (PlayerSeatColor | 'Black')[];

/**
 * Groups objects together, like how the `G` key does for players. It returns a table of object references to any decks/stacks formed.
 *
 * Not all objects CAN be grouped. If the `G` key won't work on them, neither will this function.
 *
 * @param {GObject[]} objects List of Objects to group.
 * @returns {GObject[]} A table containing the grouped objects. Different types of object are grouped independently i.e. cards will form into a deck, each type of checker will form their own stack.
 */
declare function group(objects: GObject[]): GObject[];

/**
 *  Pastes Objects in-game that were copied to the in-game clipboard. Works with copy(...).
 *
 * @param {PasteParameters} parameters
 * @returns {GObject[]} List of pasted objects.
 */
declare function paste(parameters: PasteParameters): GObject[];

/**
 * Sets whether the instance is looking for players or not. This is the same as the "Looking for Players" toggle in the Instance Settings.
 *
 * @param {boolean} lfp
 * @returns {boolean}
 */
declare function setLookingForPlayers(lfp: boolean): boolean;

/**
 * Spawns an object.
 *
 * Refer to the spawnable Built-in Object and Custom Object pages for details about the types of objects that can be spawned.
 *
 * If you are spawning a Custom Object, you should immediately call setCustomObject(...) on the object returned from spawnObject(...).
 *
 * @param {SpawnObjectParameters} parameters Parameters for spawning an object. See {@link SpawnObjectParameters}.
 * @returns {GObject} The spawned object.
 */
declare function spawnObject(parameters: SpawnObjectParameters): GObject;

/**
 * Spawns an object.
 *
 * Refer to the spawnable Built-in Object and Custom Object pages for details about the types of objects that can be spawned.
 *
 * If you are spawning a Custom Object, you should immediately call setCustomObject(...) on the object returned from spawnObject(...).
 *
 * @param {SpawnObjectDataParameters} parameters Parameters for spawning an object. See {@link SpawnObjectDataParameters}.
 * @returns {GObject} The spawned object.
 */
declare function spawnObjectData(parameters: SpawnObjectDataParameters): GObject;

/**
 * Spawns an object from an object data table representation.
 *
 * This API gives you complete control over all persistent properties that an object has.
 *
 * @param {SpawnObjectJSONParameters} parameters Parameters for spawning an object. See {@link SpawnObjectJSONParameters}.
 * @returns {GObject} The spawned object.
 */
declare function spawnObjectJSON(parameters: SpawnObjectJSONParameters): GObject;

/**
 * Start a coroutine. A coroutine is similar to a function, but has the unique ability to have its run paused until the next frame of the game using coroutine.yield(0).
 *
 * @param {GObject} function_owner The Object that the function being called is on. Global is a valid target.
 * @param {string} function_name Name of the function being called as a coroutine.
 * @returns {boolean}
 */
declare function startLuaCoroutine(function_owner: GObject  | Global, function_name: string): boolean;

/**
 * Converts a Player Color string into a Color Table for tinting.
 *
 * @param {ColorLiteral} player_color A String of a Player Color.
 */
declare function stringColorToRGB(player_color: ColorLiteral): Color;

/** A successful store can skip writing a new state when the game hasn't changed. */
declare function storeRewindState(
  and_then: (this: void, success: boolean, new_state_was_stored: boolean) => void,
  block_further_stores: boolean
): boolean;

/** Resume automatic rewind saves after blocking them with storeRewindState. */
declare function allowRewindStore(): boolean;

/* Hotkey */

/**
 * The function that will be executed whenever the hotkey is pressed, and also when released if triggerOnKeyUp is true.
 *
 * @callback addHotkeyCallback
 * @param {ColorLiteral} playerColor -  Player {@link Color} of the player that pressed the hotkey.
 * @param {GObject} hoveredObject - Object under the pointer, or nil over empty space.
 * @param {Vector} pointerPosition - Word Position of the Player's pointer at the moment the key was pressed/released.
 * @param {boolean} isKeyUp - Whether this callback is being triggered in response to a hotkey being released.
 */

/**
 * Adds a bindable hotkey to the game.
 *
 * Players can bind key to hotkeys from the `Options -> Game Keys` UI after this function is called.
 *
 * @param {string} label A label displayed to users.
 * @param {addHotkeyCallback} toRunFunc The function that will be executed whenever the hotkey is pressed, and also when released if triggerOnKeyUp is true.
 * @param {boolean} trigger_on_key_up Whether the callback is also executed when the hotkey is released. The callback is always triggered when the hotkey is pressed.
 * @returns {boolean}
 */
declare function addHotkey(
  label: string,
  toRunFunc: (
    playerColor: ColorLiteral,
    hoveredObject: GObject | undefined,
    pointerPosition: Vector,
    isKeyUp: boolean
  ) => void,
  trigger_on_key_up?: boolean
): boolean;

/**
 * Removes hotkeys from the game.
 *
 * @returns {boolean}
 */
declare function clearHotkeys(): boolean;

/**
 * Shows the hotkey configuration UI.
 *
 * @returns {boolean}
 */
declare function showHotkeyConfig(): boolean;

/* Message */

/**
 * Print an on-screen message to all Players.
 *
 * @param {string} message Message to display on-screen.
 * @param {Color} message_tint  A Table containing the RGB color tint for the text.
 * @returns {boolean}
 */
declare function broadcastToAll(message: string, message_tint?: ColorInput | ColorLiteral): boolean;

/**
 * Print an on-screen message to a specified Player and their in-game chat.
 *
 * @param {string} message Message to display on-screen.
 * @param {ColorLiteral} player_color Player Color to receive the message.
 * @param {Color} message_tint RGB color tint for the text.
 * @returns {boolean}
 */
declare function broadcastToColor(
  message: string,
  player_color: ColorLiteral,
  message_tint?: ColorInput | ColorLiteral
): boolean;

/**
 * Logs a message to the host's System Console (accessible from ~ pane of in-game chat window).
 *
 * @param {any} value The value you want to log.
 * @param {string} label Text to be logged before value.
 * @param {string} tags The log tag/style or a space separated list of log tags/styles. (See: logStyle(...))
 * @returns {boolean}
 */
declare function log(value: any, label?: string, tags?: string): boolean;

/**
 * Returns a String formatted similarly to the output of log(...).
 *
 * @param {any} value The value you want to log.
 * @param {string} label Text to be logged before value.
 * @param {string} tags The log tag/style or a space separated list of log tags/styles.
 * @param {boolean} concise Whether the resultant String should be generated in a more compact form (less newline characters).
 * @param {boolean} displayTag Whether the specified tag(s) should be included as prefix of the resultant String.
 * @returns {string}
 */
declare function logString(
  value: any,
  label?: string,
  tags?: string,
  concise?: boolean,
  displayTag?: boolean
): string;

/**
 * Configures style options for a log(...) tag.
 *
 * @param {string} tag A String of the log's tag.
 * @param {Color} tint RGB value to tint the log entry's text.
 * @param {string} prefix Text to place before this type of log entry.
 * @param {string} postfix Text to place after this type of log entry.
 * @returns {boolean}
 */
declare function logStyle(
  tag: string,
  tint: ColorInput | ColorLiteral,
  prefix?: string,
  postfix?: string
): boolean;

/**
 * Print a string into chat that only the host is able to see. Used for debugging scripts.
 *
 * @param message Text to print into the chat log.
 */
declare function print(message: string): undefined;

/**
 * Print a message into the in-game chat of all connected players.
 *
 * @param {string} message Message to place into players' in-game chats.
 * @param {Color} message_tint RGB values for the text's color tint.
 */
declare function printToAll(message: string, message_tint?: ColorInput | ColorLiteral): boolean;
declare function printToColor(
  message: string,
  player_color: ColorLiteral,
  message_tint?: ColorInput | ColorLiteral
): boolean;
declare function sendExternalMessage(data: any): boolean;

/**
 * PasteParameters
 *
 * @typedef {GObject} PasteParameters
 * @property {VectorInput} [position] - Position to paste objects to. Defaults to the position of the player's cursor.
 * @property {boolean} [snap_to_grid] - Snap pasted objects to the grid. Defaults to true.
 * @see {@link paste}
 */
type PasteParameters = {
  position?: VectorInput;
  snap_to_grid?: boolean;
};

/**
 * SpawnObjectParameters
 *
 * @typedef {GObject} SpawnObjectParameters
 * @property {string} type Built-in or Custom Game Object name.
 * @property {VectorInput} [position=[0,0,0]] Position where the object will be spawned.
 * @property {VectorInput} [rotation=[0,0,0]] Rotation of the spawned object.
 * @property {VectorInput} [scale=[1,1,1]] Scale of the spawned object.
 * @property {boolean} [sound=true] Whether a sound will be played as the object spawns.
 * @property {boolean} [snap_to_grid=false] Whether upon spawning, the object will snap to nearby grid lines (or snap points).
 * @property {function} [callback_function=undefined] Called when the object has finished spawning. The spawned object will be passed as the first and only parameter.
 * @see {@link spawnObject}
 */
type SpawnObjectParameters = {
  type: BuiltInObjectType | CustomObjectType;
  position?: VectorInput;
  rotation?: VectorInput;
  scale?: VectorInput;
  sound?: boolean;
  snap_to_grid?: boolean;
  callback_function?: (this: void, obj: GObject) => void;
  /**
   * param table passed to callback, NOT callback_function
   */
  params?: Record<string, any>;

  /**
   * function name for (this: void, obj: GObject, data?: Record<string, any>) => void
   */
  callback?: string;

  /**
   * only applies to callback, NOT callback_function
   */
  callback_owner?: GObject | Global;
};

/**
 * SpawnObjectDataParameters
 *
 * @typedef {GObject} SpawnObjectDataParameters
 * @property {GObjectData} data Properties describing the object that will be spawned.
 * @property {VectorInput} [position=[0,0,0]] Position where the object will be spawned. When specified, overrides the `Transform` position in `data`.
 * @property {VectorInput} [rotation=[0,0,0]] Rotation of the spawned object. When specified, overrides the `Transform` rotation in `data`.
 * @property {VectorInput} [scale=[1,1,1]] Scale of the spawned object. When specified, overrides the `Transform` scale in `data`.
 * @property {function} [callback_function=undefined] Called when the object has finished spawning. The spawned object will be passed as the first and only parameter.
 * @see {@link spawnObjectData}
 */
type SpawnObjectDataParameters = {
  data: GObjectData;
  position?: VectorInput;
  rotation?: VectorInput;
  scale?: VectorInput;
  callback_function?: (this: void, obj: GObject) => void;
  /**
   * param table passed to callback, NOT callback_function
   */
  params?: Record<string, any>;

  /**
   * function name for (this: void, obj: GObject, data?: Record<string, any>) => void
   */
  callback?: string;

  /**
   * only applies to callback, NOT callback_function
   */
  callback_owner?: GObject | Global;
};

/**
 * SpawnObjectJSONParameters
 *
 * @typedef {GObject} SpawnObjectJSONParameters
 * @property {string} json - The JSON data representation of GObjectData for the object to spawn.
 * @property {VectorInput} [position=[0,0,0]] Position where the object will be spawned. When specified, overrides the `Transform` position in `json`.
 * @property {VectorInput} [rotation=[0,0,0]] Rotation of the spawned object. When specified, overrides the `Transform` rotation in `json`.
 * @property {VectorInput} [scale=[1,1,1]] Scale of the spawned object. When specified, overrides the `Transform` scale in `json`.
 * @property {function} [callback_function=undefined] Called when the object has finished spawning. The spawned object will be passed as the first and only parameter.
 * @see {@link spawnObjectJSON}
 */
type SpawnObjectJSONParameters = {
  json: string;
  position?: VectorInput;
  rotation?: VectorInput;
  scale?: VectorInput;
  callback_function?: (this: void, obj: GObject) => void;
  /**
   * param table passed to callback, NOT callback_function
   */
  params?: Record<string, any>;

  /**
   * function name for (this: void, obj: GObject, data?: Record<string, any>) => void
   */
  callback?: string;

  /**
   * only applies to callback, NOT callback_function
   */
  callback_owner?: GObject | Global;
};

/*
* Loosely typed GObjectData because these are the only values i could verify, there could be more
*/
type GObjectData = {
  GUID?: string,
  HierarchyId?: string,
  Enabled?: boolean,
  HiddenSilhouette?: boolean,
  Name: BuiltInObjectType | CustomObjectType | string,
  Transform: {
    posX: number,
    posY: number,
    posZ: number,
    rotX: number,
    rotY: number,
    rotZ: number,
    scaleX: number,
    scaleY: number,
    scaleZ: number
  },
  Nickname?: string,
  Description?: string,
  GMNotes?: string,
  AltLookAngle?: VectorLetters,
  ColorDiffuse?: ColorLetters,
  LayoutGroupSortIndex?: number,
  Value?: number,
  Locked?: boolean,
  Grid?: boolean,
  Snap?: boolean,
  IgnoreFoW?: boolean,
  HideWhenFaceDown?: boolean,
  Hands?: boolean,
  MeasureMovement?: boolean,
  DragSelectable?: boolean,
  Autoraise?: boolean,
  Sticky?: boolean,
  Tooltip?: boolean,
  GridProjection?: boolean,
  CardID?: number,
  DeckIDs?: number[],
  SidewaysCard?: boolean,
  RPGmode?: boolean,
  RPGdead?: boolean,
  MaterialIndex?: number,
  MeshIndex?: number,
  Number?: number,
  FogColor?: ColorLiteral | string,
  FogHidePointers?: boolean,
  FogReverseHiding?: boolean,
  FogSeethrough?: boolean,
  FogOfWar?: {
    HideGmPointer?: boolean,
    HideObjects?: boolean,
    ReHideObjects?: boolean,
    Height?: number,
    RevealedLocations?: any, // Unsure what type this is
    [key: string]: any
  },
  Bag?: {
    Order?: number,
    [key: string]: any
  },
  Calculator?: {
    value?: string,
    memory?: number,
    [key: string]: any
  }
  CustomDeck?: {
    [key: string]: {
      FaceURL?: string,
      BackURL?: string,
      NumWidth?: number,
      NumHeight?: number,
      BackIsHidden?: boolean,
      UniqueBack?: boolean,
      Type?: number,
      [key: string]: any
    }
  },
  CustomImage?: {
    ImageURL?: string,
    ImageSecondaryURL?: string,
    ImageScalar?: number,
    WidthScale?: number,
    CustomToken?: {
      Thickness: number,
      MergeDistancePixels: number,
      StandUp: boolean,
      Stackable: boolean,
      [key: string]: any
    },
    [key: string]: any
  }
  RotationValues?: { // Dice
    Value?: string,
    Rotation?: VectorLetters,
    [key: string]: any
  }[]
  LuaScript?: string,
  LuaScriptState?: string,
  XmlUI?: string,
  ContainedObjects?: GObjectData[]
  [key: string]: any
}

/**
 * The rectangular block, cube and triangular prism available to `spawnObject`.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#blocks | Blocks}
 */
declare type BlockObjectType = 'BlockRectangle' | 'BlockSquare' | 'BlockTriangle';

/**
 * Built-in boards spawn locked and come with snap points for pieces.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#boards | Boards}
 */
declare type BoardObjectType =
  | 'backgammon_board'
  | 'CardBot_Board'
  | 'Checker_Board'
  | 'Chess_Board'
  | 'Chinese_Checkers_Board'
  | 'Go_Board'
  | 'Pachisi_board'
  | 'reversi_board';

/**
 * The single-card resource. Use `CardCustom` for your own artwork.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#cards | Cards}
 */
declare type CardObjectType = 'Card';

/**
 * Standard and CardBots decks shuffle as they spawn.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#cards | Cards}
 */
declare type DeckObjectType = 'Deck' | 'Deck_CardBot_Head' | 'Deck_CardBot_Main';

/**
 * A checker keeps its original stacking group when you tint it.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#checkers | Checkers}
 */
declare type CheckerObjectType =
  | 'Checker_black'
  | 'Checker_red'
  | 'Checker_white'
  | 'Chinese_Checkers_Piece';

/**
 * Chess pieces with a chrome finish. For other finishes, use a name such as `Pawn Dark Wood`.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#chess-pieces | Chess pieces}
 */
declare type ChessObjectType =
  | 'Chess_Bishop'
  | 'Chess_King'
  | 'Chess_Knight'
  | 'Chess_Pawn'
  | 'Chess_Queen'
  | 'Chess_Rook';

/**
 * Casino chips by denomination. For example, `Chip_100` spawns a red chip.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#chips | Chips}
 */
declare type ChipObjectType = 'Chip_10' | 'Chip_50' | 'Chip_100' | 'Chip_500' | 'Chip_1000';

/**
 * Built-in dice. Both `Die_6` and `Die_6_Rounded` report `Dice` as their type.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#dice | Dice}
 */
declare type DiceObjectType =
  | 'Die_4'
  | 'Die_6'
  | 'Die_6_Rounded'
  | 'Die_8'
  | 'Die_10'
  | 'Die_12'
  | 'Die_20'
  | 'Die_Piecepack';

/**
 * Domino and Mahjong resources. Mahjong pieces report `Generic` as their type.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#dominos | Dominos}
 */
declare type DominoObjectType = 'Domino' | 'Mahjong_Coin' | 'Mahjong_Stick' | 'Mahjong_Tile';

/**
 * Figurines, player pawns and the marble named `Metal Ball`.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#figurines | Figurines}
 */
declare type FigurineObjectType =
  | 'Figurine_Card_Bot'
  | 'Figurine_Kimi_Kat'
  | 'Figurine_Knil'
  | 'Figurine_Mara'
  | 'Figurine_Sir_Loin'
  | 'Figurine_Zeke'
  | 'Figurine_Zomblor'
  | 'Metal Ball'
  | 'PlayerPawn';

/**
 * Go stones and the bowls that supply them.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#go-pieces | Go pieces}
 */
declare type GoPieceObjectType =
  | 'go_game_piece_black'
  | 'go_game_piece_white'
  | 'go_game_bowl_black'
  | 'go_game_bowl_white';

/**
 * Spawn `3DText` to create a label you can edit through `TextTool`.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#graphics | Graphics}
 */
declare type GraphicsObjectType = '3DText';

/**
 * Piecepack coins by suit. Use `Die_Piecepack` for the die.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#piecepack | Piecepack}
 */
declare type PiecepackObjectType =
  | 'PiecePack_Arms'
  | 'PiecePack_Crowns'
  | 'PiecePack_Moons'
  | 'PiecePack_Suns';

/**
 * Animated miniatures with the `RPGFigurine` behavior.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#rpg-figurines | Rpg figurines}
 */
declare type RPGFigurineObjectType =
  | 'rpg_BARGHEST'
  | 'rpg_BASILISK'
  | 'rpg_BEAR'
  | 'rpg_BLACK_DRAGON'
  | 'rpg_CENTAUR'
  | 'rpg_CERBERUS'
  | 'rpg_CHIMERA'
  | 'rpg_CRASC'
  | 'rpg_CYCLOP'
  | 'rpg_DARKNESS_WARLORD'
  | 'rpg_DRAGONIDE'
  | 'rpg_EVIL_WATCHER'
  | 'rpg_GHOUL'
  | 'rpg_GIANT_VIPER'
  | 'rpg_GOBLIN'
  | 'rpg_GOLEM'
  | 'rpg_GRIFFON'
  | 'rpg_HYDRA'
  | 'rpg_KNIGHT'
  | 'rpg_KOBOLD'
  | 'rpg_LIZARD_WARRIOR'
  | 'rpg_MAGE'
  | 'rpg_MANTICORA'
  | 'rpg_MUMMY'
  | 'rpg_OGRE'
  | 'rpg_ORC'
  | 'rpg_RANGER'
  | 'rpg_RAT'
  | 'rpg_SKELETON_KNIGHT'
  | 'rpg_TEMPLATE'
  | 'rpg_THIEF'
  | 'rpg_TREE_ENT'
  | 'rpg_TROLL'
  | 'rpg_VAMPIRE'
  | 'rpg_WARRIOR'
  | 'rpg_WOLF'
  | 'rpg_WEREWOLF'
  | 'rpg_WYVERN';

/**
 * Scenery and furniture for building a map.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#tileset-pieces | Tileset pieces}
 */
declare type TilesetObjectType =
  | 'Tileset_Barrel'
  | 'Tileset_Chair'
  | 'Tileset_Chest'
  | 'Tileset_Corner'
  | 'Tileset_Floor'
  | 'Tileset_Rock'
  | 'Tileset_Table'
  | 'Tileset_Tree'
  | 'Tileset_Wall';

/**
 * Zone names for `spawnObject`. For example, `HandTrigger` creates a zone of type `Hand`.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#zones | Zones}
 */
declare type ZoneObjectType =
  | 'FogOfWar'
  | 'FogOfWarTrigger'
  | 'HandTrigger'
  | 'LayoutZone'
  | 'RandomizeTrigger'
  | 'ScriptingTrigger';

/**
 * Miscellaneous resources including bags, counters and the digital clock.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#other | Other}
 */
declare type OtherObjectType =
  | 'backgammon_piece_brown'
  | 'backgammon_piece_white'
  | 'Bag'
  | 'Bowl'
  | 'Calculator'
  | 'Counter'
  | 'Digital_Clock'
  | 'Infinite_Bag'
  | 'MP3_Player'
  | 'Notecard'
  | 'Quarter'
  | 'reversi_chip'
  | 'Tablet';

/**
 * Alternate names for `spawnObject`. For example, `D6 Red` selects a red six-sided die.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#spawnable-names | Spawnable names}
 */
declare type SpawnableTypeObjectType =
  | `${'Arms' | 'Crowns' | 'Moons' | 'Suns'} ${'Coin' | 'Square'} ${
      | 'Blank'
      | 'Ace'
      | 2
      | 3
      | 4
      | 5}`
  | 'Mp3_Player'
  | 'Arms Dice'
  | 'Backgammon Board'
  | 'Barrel'
  | 'Bear'
  | 'Bishop Cast Iron'
  | 'Bishop Chrome'
  | 'Bishop Dark Wood'
  | 'Bishop Light Wood'
  | 'Black Ball'
  | 'Black Checker'
  | 'Black Pawn'
  | 'Blue 10'
  | 'Blue Ball'
  | 'Blue Pawn'
  | 'Blue Rectangle'
  | 'Brown Backgammon'
  | 'CardBot'
  | 'CardBots Head Deck'
  | 'CardBots Main Deck'
  | 'Chair'
  | 'Checkers Board'
  | 'Chess Board'
  | 'Chest'
  | 'Chimera'
  | 'Chinese Checkers Board'
  | 'Corner'
  | 'Crowns Dice'
  | 'Custom Board'
  | 'Custom Deck'
  | 'Custom Figurine'
  | 'Custom Model'
  | 'Cyclops'
  | 'D10'
  | 'D10 Chrome'
  | 'D12'
  | 'D12 Chrome'
  | 'D20'
  | 'D20 Chrome'
  | 'D4'
  | 'D4 Chrome'
  | 'D6'
  | 'D6 Black'
  | 'D6 Blue'
  | 'D6 Chrome'
  | 'D6 Green'
  | 'D6 Red'
  | 'D8'
  | 'D8 Chrome'
  | 'Digital Clock'
  | 'Dragonide'
  | 'Evil Watcher'
  | 'Floor'
  | 'Ghoul'
  | 'Giant Rat'
  | 'Giant Viper'
  | 'Go Board'
  | 'GO Bowl Black'
  | 'GO Bowl White'
  | 'GO Piece Black'
  | 'GO Piece White'
  | 'Goblin'
  | 'Gold 1000'
  | 'Golem'
  | 'Green 50'
  | 'Green Ball'
  | 'Green Pawn'
  | 'Green Triangle'
  | 'Griffon'
  | 'Hydra'
  | 'Joker'
  | 'Kimi Kat'
  | 'King Cast Iron'
  | 'King Chrome'
  | 'King Dark Wood'
  | 'King Light Wood'
  | 'Knight Cast Iron'
  | 'Knight Chrome'
  | 'Knight Dark Wood'
  | 'Knight Light Wood'
  | 'Knight of Knil'
  | 'Kobold'
  | 'Lizard Warrior'
  | 'Loot Bag'
  | 'Manticora'
  | 'Mara'
  | 'Moons Dice'
  | 'Mummy'
  | 'Ogre'
  | 'Orange Pawn'
  | 'Orc'
  | 'Pachisi Board'
  | 'Pawn Cast Iron'
  | 'Pawn Chrome'
  | 'Pawn Dark Wood'
  | 'Pawn Light Wood'
  | 'Pink Ball'
  | 'Pink Pawn'
  | 'Purple Pawn'
  | 'Quarter'
  | 'Queen Cast Iron'
  | 'Queen Chrome'
  | 'Queen Dark Wood'
  | 'Queen Light Wood'
  | 'Random Card'
  | 'Random Domino'
  | 'Random Mahjong'
  | 'Red 100'
  | 'Red Ball'
  | 'Red Checker'
  | 'Red Pawn'
  | 'Red Square'
  | 'Reversi Board'
  | 'Reversi Chip'
  | 'Rock'
  | 'Rook Cast Iron'
  | 'Rook Chrome'
  | 'Rook Dark Wood'
  | 'Rook Light Wood'
  | 'Silver 500'
  | 'Sir Loin'
  | 'Skeleton Knight'
  | 'Standard Deck'
  | 'Suns Dice'
  | 'Table'
  | 'Tree'
  | 'Tree Ent'
  | 'Troll'
  | 'Vampire'
  | 'Wall'
  | 'Werewolf'
  | 'White Backgammon'
  | 'White Ball'
  | 'White Checker'
  | 'White Pawn'
  | 'Wolf'
  | 'Wyvern'
  | 'Yellow Ball'
  | 'Yellow Pawn'
  | 'Zeke Kodoku'
  | 'Zomblor';

/**
 * Custom resources for `spawnObject`. Supply the artwork with `setCustomObject` after spawning.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/ | Custom game objects}
 */
declare type CustomObjectType =
  | 'Custom_Assetbundle'
  | 'Custom_Board'
  | 'CardCustom'
  | 'DeckCustom'
  | 'Custom_Dice'
  | 'Figurine_Custom'
  | 'Custom_Model'
  | 'Custom_PDF'
  | 'Custom_Tile'
  | 'Custom_Token';

/**
 * Resource names and presets for `spawnObject`. A piece can report a different `type`.
 *
 * @see {@link https://api.tabletopsimulator.com/built-in-object/#object-types | Object types}
 */
declare type BuiltInObjectType =
  | BlockObjectType
  | BoardObjectType
  | CardObjectType
  | DeckObjectType
  | CheckerObjectType
  | ChessObjectType
  | ChipObjectType
  | DiceObjectType
  | DominoObjectType
  | FigurineObjectType
  | GoPieceObjectType
  | GraphicsObjectType
  | PiecepackObjectType
  | RPGFigurineObjectType
  | TilesetObjectType
  | ZoneObjectType
  | OtherObjectType
  | SpawnableTypeObjectType;

/**
 * A live TTS object. In an object script, `self` is the object that owns the script.
 * Use `getObjectFromGUID` to find another piece. Check for an optional behavior
 * such as `Counter` before using its controls.
 *
 * @example
 * ```ts
 * const score = getObjectFromGUID('a1b2c3');
 * score?.Counter?.increment();
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/ | Object}
 */
interface GObject extends GlobalConstructor {
  /* Common Variables */

  /** Euler angles for the Alt preview. Set all three to zero to use the default view. */
  alt_view_angle: Vector;

  /** How quickly the object loses spin. */
  angular_drag: number;

  /** Lifts the held object over obstacles as the player drags it. */
  auto_raise: boolean;

  /** Bounce on impact, from 0 to 1. */
  bounciness: number;

  /** How quickly the object loses linear speed. */
  drag: number;

  /** Allows box selection. Holding Shift overrides `false`. */
  drag_selectable: boolean;

  /**
   * Resistance to sliding. Reads the first surface and sets all surfaces.
   * Values above 1 are valid.
   * @see {@link https://api.tabletopsimulator.com/object/#dynamic_friction | Object.dynamic_friction}
   */
  dynamic_friction: number;

  /** Allows the Gizmo tool to select this object. */
  gizmo_selectable: boolean;

  /** Shows grid lines on this object when the grid is visible. `use_grid` controls snapping. */
  grid_projection: boolean;

  /**
   * Six-character identifier for `getObjectFromGUID`. Wait until `spawning` is false to save it.
   * @see {@link https://api.tabletopsimulator.com/object/#guid | Object.guid}
   */
  guid: string;

  /** Seat color of the player holding this object, or `undefined` if nobody holds it. */
  held_by_color: PlayerColor | undefined;

  /** Flip step from 0 to 23. Flipping or rotating with Alt changes this step. */
  held_flip_index: number;

  /** Offset from the player's pointer while they hold this object. */
  held_position_offset: Vector;

  /**
   * Reduces the force moving a held object. TTS turns this on during contact
   * and clears it once the object moves freely.
   * @see {@link https://api.tabletopsimulator.com/object/#held_reduce_force | Object.held_reduce_force}
   */
  held_reduce_force: boolean;

  /** Rotation relative to the player's pointer while they hold this object. */
  held_rotation_offset: Vector;

  /** Spin step from 0 to 23. Rotating a held object changes this step. */
  held_spin_index: number;

  /**
   * Hides a face-down object as if it were in a hand zone. Defaults to `true` for cards and decks.
   * @see {@link https://api.tabletopsimulator.com/object/#hide_when_face_down | Object.hide_when_face_down}
   */
  hide_when_face_down: boolean;

  /** Keeps this object visible through fog of war. */
  ignore_fog_of_war: boolean;

  /** Allows players to interact with this object. Setting `false` still allows collisions. */
  interactable: boolean;

  /**
   * True when the object's local positive Y axis points roughly downward.
   * @see {@link https://api.tabletopsimulator.com/object/#is_face_down | Object.is_face_down}
   */
  readonly is_face_down: boolean;

  /**
   * True while TTS loads custom assets such as images or models.
   * @see {@link https://api.tabletopsimulator.com/object/#loading_custom | Object.loading_custom}
   */
  readonly loading_custom: boolean;

  /** Freezes the object in place so physics cannot move it. */
  locked: boolean;

  /** Mass of the rigid body. Heavier objects accelerate less under the same force. */
  mass: number;

  /**
   * Sets the limit for numbers typed while hovering. TTS triggers `onNumberTyped` as soon
   * as another digit would exceed that limit.
   * @see {@link https://api.tabletopsimulator.com/object/#max_typed_number | Object.max_typed_number}
   */
  max_typed_number: number;

  /** Shows the Measure tool while a player moves this object. */
  measure_movement: boolean;

  /**
   * Free-form text saved with this object. An unset memo can be `undefined`.
   * @see {@link https://api.tabletopsimulator.com/object/#memo | Object.memo}
   */
  memo: string | undefined;

  /**
   * Resource name used in save data. Use `getName()` for the name players see.
   * @see {@link https://api.tabletopsimulator.com/object/#name | Object.name}
   */
  readonly name: string;

  /**
   * World position at the moment the player picked up the object.
   * @see {@link https://api.tabletopsimulator.com/object/#pick_up_position | Object.pick_up_position}
   */
  readonly pick_up_position: Vector;

  /**
   * Rotation at the moment the player picked up the object.
   * @see {@link https://api.tabletopsimulator.com/object/#pick_up_rotation | Object.pick_up_rotation}
   */
  readonly pick_up_rotation: Vector;

  /**
   * The last item as it spawns in place of a container, otherwise `undefined`.
   * For example, after `takeObject()` draws from a two-card deck, `remainder` is the other card.
   * @see {@link https://api.tabletopsimulator.com/object/#remainder | Object.remainder}
   */
  readonly remainder: GObject | undefined;

  /** True when the physics engine considers the object at rest. */
  resting: boolean;

  /**
   * Lua source attached to this object. Installing a script that edits other scripts
   * normally requires host approval.
   * @see {@link https://api.tabletopsimulator.com/object/#script_code | Object.script_code}
   */
  script_code: string;

  /** Data the object's `onSave` callback returned for the next load. */
  script_state: string;

  /**
   * True while the object spawns. Once false, `guid` holds the final identifier.
   * @see {@link https://api.tabletopsimulator.com/object/#spawning | Object.spawning}
   */
  readonly spawning: boolean;

  /**
   * Friction before a piece starts sliding. Reads the first surface and sets all surfaces.
   * Values above 1 are valid.
   * @see {@link https://api.tabletopsimulator.com/object/#static_friction | Object.static_friction}
   */
  static_friction: number;

  /** Carries the pieces on top when a player lifts this object. */
  sticky: boolean;

  /**
   * @deprecated Use `type` for the object kind and `getTags()` for its tags.
   * @see {@link https://api.tabletopsimulator.com/object/#tag | Object.tag}
   */
  readonly tag: string;

  /** Shows the name and description when a player hovers over this object. */
  tooltip: boolean;

  /**
   * Object kind at runtime. A zone spawned as `HandTrigger`, for example, has type `Hand`.
   * @see {@link https://api.tabletopsimulator.com/object/#type | Object.type}
   */
  readonly type: string;

  /** Applies gravity to this object. */
  use_gravity: boolean;

  /** Snaps this object to the grid. `grid_projection` controls the visible lines. */
  use_grid: boolean;

  /** Allows this object to enter a hand zone. */
  use_hands: boolean;

  /**
   * Switches the axis the object flips around.
   * @see {@link https://api.tabletopsimulator.com/object/#use_rotation_value_flip | Object.use_rotation_value_flip}
   */
  use_rotation_value_flip: boolean;

  /** Lets nearby snap points catch this object. */
  use_snap_points: boolean;

  /**
   * Value per piece. Hovering shows a nonzero value multiplied by the stack size.
   * For a selection, TTS adds up the values of pieces that share tags.
   * @see {@link https://api.tabletopsimulator.com/object/#value | Object.value}
   */
  value: number;

  /**
   * @deprecated Use shared tags to group pieces whose values should add up on hover.
   * @see {@link https://api.tabletopsimulator.com/object/#value_flags | Object.value_flags}
   */
  value_flags: number;

  /* Object behaviors */

  /** Looping and trigger effects on a custom AssetBundle. */
  AssetBundle?: AssetBundle;

  /** Page controls for a custom PDF. */
  Book?: Book;

  /** Web browser controls on a tablet. */
  Browser?: Browser;

  /** Search controls for a container such as a bag, deck or stack. */
  Container?: Container;

  /** Timer and clock controls on a digital clock. */
  Clock?: Clock;

  /** Value controls on a counter. */
  Counter?: Counter;

  /** Named effects on custom objects and AssetBundles. */
  Effects?: Effects;

  /** Layout settings and controls for a layout zone. */
  LayoutZone?: LayoutZone;

  /** Animation controls for an RPG Kit figurine. */
  RPGFigurine?: RPGFigurine;

  /** Text and formatting controls for a 3D Text object. */
  TextTool?: TextTool;

  /* Transform Functions */

  /**
   * Pushes the object along `vector`. The vector's length sets the strength.
   *
   * @param force_type Use 1 for force, 2 for acceleration, 3 for impulse or 4 for a velocity
   * change. The default is 3. Modes 2 and 4 ignore mass.
   *
   * @example
   * ```ts
   * self.addForce(Vector(0, 3, 0), 4);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addforce | Object.addForce}
   */
  addForce(this: void, vector: VectorInput, force_type?: ForceType): boolean;

  /**
   * Spins the object about the axis given by `vector`. Its length controls the strength.
   *
   * @param force_type Use 1 for force, 2 for acceleration, 3 for impulse or 4 for a velocity
   * change. The default is 3. Modes 2 and 4 ignore mass.
   *
   * @example
   * ```ts
   * self.addTorque(Vector(0, 2, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addtorque | Object.addTorque}
   */
  addTorque(this: void, vector: VectorInput, force_type?: ForceType): boolean;

  /**
   * Reads the current spin about each axis. Use the vector's magnitude to test total spin.
   *
   * @example
   * ```ts
   * if (self.getAngularVelocity().magnitude() < 0.01) self.setAngularVelocity(Vector(0, 0, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getangularvelocity | Object.getAngularVelocity}
   */
  getAngularVelocity(this: void): Vector;

  /**
   * Measures the box enclosing the object along the world axes at its current rotation.
   * The center can differ from `getPosition()` when the model's origin is off-center.
   *
   * @example
   * ```ts
   * const { center, size } = self.getBounds();
   * const [, y] = center.get();
   * const [, height] = size.get();
   * log(y + height / 2, 'Top of piece');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getbounds | Object.getBounds}
   */
  getBounds(this: void): Bounds;

  /**
   * Measures the combined colliders in world units as if the object had zero rotation.
   * Use this for the footprint of a piece that players can turn.
   *
   * @example
   * ```ts
   * const [width, , depth] = self.getBoundsNormalized().size.get();
   * log(width * depth, 'Footprint area');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getboundsnormalized | Object.getBoundsNormalized}
   */
  getBoundsNormalized(this: void): Bounds;

  /**
   * Reads the object's current world position, even during a smooth move.
   *
   * @example
   * ```ts
   * const start = self.getPosition();
   * self.setPositionSmooth(start.add(Vector(0, 2, 0)));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getposition | Object.getPosition}
   */
  getPosition(this: void): Vector;

  /**
   * Reads the world destination of an active smooth move, or `undefined` when idle.
   *
   * @example
   * ```ts
   * const destination = self.getPositionSmooth() ?? self.getPosition();
   * log(destination, 'Where the piece will land');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getpositionsmooth | Object.getPositionSmooth}
   */
  getPositionSmooth(this: void): Vector | undefined;

  /**
   * Reads the current Euler angles in degrees.
   *
   * @example
   * ```ts
   * const [, yaw] = self.getRotation().get();
   * self.setRotation(Vector(0, yaw, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getrotation | Object.getRotation}
   */
  getRotation(this: void): Vector;

  /**
   * Reads the target angles of a smooth rotation, or `undefined` when idle.
   *
   * @example
   * ```ts
   * const target = self.getRotationSmooth() ?? self.getRotation();
   * log(target.y, 'Target heading');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getrotationsmooth | Object.getRotationSmooth}
   */
  getRotationSmooth(this: void): Vector | undefined;

  /**
   * Reads each axis as a multiple of the model's original size. Use `getBounds()` for world units.
   *
   * @example
   * ```ts
   * const [x, y, z] = self.getScale().get();
   * if (x !== y || y !== z) print('This model has uneven scaling.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getscale | Object.getScale}
   */
  getScale(this: void): Vector;

  /**
   * Returns the object's forward direction in world coordinates.
   *
   * @example
   * ```ts
   * const step = self.getTransformForward().scale(3);
   * self.setPositionSmooth(self.getPosition().add(step));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#gettransformforward | Object.getTransformForward}
   */
  getTransformForward(this: void): Vector;

  /**
   * Returns the direction of the object's right side in world coordinates.
   *
   * @example
   * ```ts
   * const right = self.getTransformRight();
   * self.addForce(right.scale(2), 4);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#gettransformright | Object.getTransformRight}
   */
  getTransformRight(this: void): Vector;

  /**
   * Returns the object's local up direction in world coordinates. It points down on a flipped card.
   *
   * @example
   * ```ts
   * const up = self.getTransformUp();
   * if (up.dot(Vector(0, 1, 0)) > 0.99) print('Face up');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#gettransformup | Object.getTransformUp}
   */
  getTransformUp(this: void): Vector;

  /**
   * Reads the object's current linear velocity.
   *
   * @example
   * ```ts
   * log(self.getVelocity().magnitude(), 'Speed');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getvelocity | Object.getVelocity}
   */
  getVelocity(this: void): Vector;

  /**
   * Measures the visible model in world units at zero rotation. Its colliders can be smaller
   * or larger than the rendered shape.
   *
   * @example
   * ```ts
   * const visual = self.getVisualBoundsNormalized().size;
   * const physical = self.getBoundsNormalized().size;
   * log(visual.sub(physical), 'Model size minus collider size');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getvisualboundsnormalized | Object.getVisualBoundsNormalized}
   */
  getVisualBoundsNormalized(this: void): Bounds;

  /**
   * Checks for a smooth move or rotation in progress. For physics motion, check `resting`.
   *
   * @example
   * ```ts
   * if (!self.isSmoothMoving()) self.rotate(Vector(0, 90, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#issmoothmoving | Object.isSmoothMoving}
   */
  isSmoothMoving(this: void): boolean;

  /**
   * Converts a world position to coordinates relative to this object, accounting for its scale.
   *
   * @example
   * ```ts
   * if (Player.White.seated) {
   *   const point = self.positionToLocal(Player.White.getPointerPosition());
   *   log(point, 'Pointer relative to the board');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#positiontolocal | Object.positionToLocal}
   */
  positionToLocal(this: void, vector: VectorInput): Vector;

  /**
   * Converts a point on the object to a world position using its position, rotation and scale.
   *
   * @example
   * ```ts
   * const pawn = getObjectFromGUID('a1b2c3');
   * pawn?.setPositionSmooth(self.positionToWorld(Vector(2, 1, 3)));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#positiontoworld | Object.positionToWorld}
   */
  positionToWorld(this: void, vector: VectorInput): Vector;

  /**
   * Turns the object smoothly by the given angles in degrees. Use `setRotationSmooth` to aim
   * for an absolute orientation.
   *
   * @example
   * ```ts
   * self.rotate(Vector(0, 90, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#rotate | Object.rotate}
   */
  rotate(this: void, vector: VectorInput): boolean;

  /**
   * Multiplies each axis of the current scale separately. A factor of 1 leaves an axis unchanged.
   *
   * @example
   * ```ts
   * self.scale(Vector(1, 2, 1));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#scale | Object.scale}
   */
  scale(this: void, scale: VectorInput): boolean;

  /**
   * Multiplies the current scale uniformly. Use `setScale` for an absolute scale.
   *
   * @example
   * ```ts
   * self.scale(0.5);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#scale | Object.scale}
   */
  scale(this: void, scale: number): boolean;

  /**
   * Replaces the current spin. A zero vector stops rotation without changing linear velocity.
   *
   * @example
   * ```ts
   * self.setAngularVelocity(Vector(0, 0, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setangularvelocity | Object.setAngularVelocity}
   */
  setAngularVelocity(this: void, vector: VectorInput): boolean;

  /**
   * Moves the object immediately to an absolute world position.
   *
   * @example
   * ```ts
   * self.setPosition(self.pick_up_position);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setposition | Object.setPosition}
   */
  setPosition(this: void, vector: VectorInput): boolean;

  /**
   * Moves the object toward a world position over time. Check `isSmoothMoving()` for completion.
   *
   * @param collide Allow collisions during the move. Defaults to `false`.
   * @param fast Use the faster movement speed. Defaults to `false`.
   *
   * @example
   * ```ts
   * self.setPositionSmooth(Vector(4, 2, -3), false, true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setpositionsmooth | Object.setPositionSmooth}
   */
  setPositionSmooth(this: void, vector: VectorInput, collide?: boolean, fast?: boolean): boolean;

  /**
   * Sets the object's orientation immediately using absolute Euler angles in degrees.
   *
   * @example
   * ```ts
   * self.setRotation(Vector(0, 180, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setrotation | Object.setRotation}
   */
  setRotation(this: void, vector: VectorInput): boolean;

  /**
   * Turns the object toward absolute Euler angles in degrees.
   *
   * @param collide Allow collisions during the turn. Defaults to `false`.
   * @param fast Use the faster rotation speed. Defaults to `false`.
   *
   * @example
   * ```ts
   * self.setRotationSmooth(self.pick_up_rotation, false, true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setrotationsmooth | Object.setRotationSmooth}
   */
  setRotationSmooth(this: void, vector: VectorInput, collide?: boolean, fast?: boolean): boolean;

  /**
   * Sets the scale on each axis relative to the original model. Use all ones to restore its size.
   *
   * @example
   * ```ts
   * self.setScale(Vector(1, 1, 1));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setscale | Object.setScale}
   */
  setScale(this: void, vector: VectorInput): boolean;

  /**
   * Replaces the linear velocity. A zero vector stops travel without changing spin.
   *
   * @example
   * ```ts
   * self.setVelocity(Vector(0, 0, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setvelocity | Object.setVelocity}
   */
  setVelocity(this: void, vector: VectorInput): boolean;

  /**
   * Moves the object smoothly by an offset from its current position.
   *
   * @example
   * ```ts
   * self.translate(Vector(0, 0, 2));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#translate | Object.translate}
   */
  translate(this: void, vector: VectorInput): boolean;

  /* Tag Functions */

  /**
   * Adds a tag and keeps the existing ones. TTS ignores case when matching tags.
   *
   * @example
   * ```ts
   * self.addTag('Quest item');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addtag | Object.addTag}
   */
  addTag(this: void, tag: string): boolean;

  /**
   * Lists the object's tags. Call `setTags` to replace the list.
   *
   * @example
   * ```ts
   * for (const tag of self.getTags()) print(tag);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#gettags | Object.getTags}
   */
  getTags(this: void): string[];

  /**
   * Checks whether the object has at least one tag.
   *
   * @example
   * ```ts
   * if (!self.hasAnyTag()) self.addTag('Unsorted');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#hasanytag | Object.hasAnyTag}
   */
  hasAnyTag(this: void): boolean;

  /**
   * Checks whether the two objects share at least one tag. For a zone that accepts every
   * piece when untagged, check `hasAnyTag()` first.
   *
   * @example
   * ```ts
   * const piece = getObjectFromGUID('a1b2c3');
   * if (piece && (!self.hasAnyTag() || self.hasMatchingTag(piece))) {
   *   piece.highlightOn('Green', 2);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#hasmatchingtag | Object.hasMatchingTag}
   */
  hasMatchingTag(this: void, other: GObject): boolean;

  /**
   * Checks for a tag by name, ignoring case.
   *
   * @example
   * ```ts
   * if (self.hasTag('Exhausted')) self.rotate(Vector(0, -90, 0));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#hastag | Object.hasTag}
   */
  hasTag(this: void, tag: string): boolean;

  /**
   * Removes one tag by name and keeps all other tags.
   *
   * @example
   * ```ts
   * self.removeTag('Exhausted');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#removetag | Object.removeTag}
   */
  removeTag(this: void, tag: string): boolean;

  /**
   * Replaces all tags. Pass an empty array to clear them.
   *
   * @example
   * ```ts
   * self.setTags(['Treasure', 'Gold']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#settags | Object.setTags}
   */
  setTags(this: void, tags: string[]): boolean;

  /* UI Functions */

  /**
   * Clears all Classic UI buttons and their indices immediately. Inputs stay in place.
   *
   * @example
   * ```ts
   * self.clearButtons();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#clearbuttons | Object.clearButtons}
   */
  clearButtons(this: void): boolean;

  /**
   * Removes all Classic UI text fields from this object. Buttons stay in place.
   *
   * @example
   * ```ts
   * self.clearInputs();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#clearinputs | Object.clearInputs}
   */
  clearInputs(this: void): boolean;

  /**
   * Attaches a Classic UI button at a local position. TTS looks up `click_function` by name
   * on `function_owner`, which defaults to Global. The callback receives the object, the
   * player's color and a flag for clicks with a button other than the left mouse button.
   *
   * @example
   * ```ts
   * function markReady(this: void, piece: GObject) {
   *   piece.addTag('Ready');
   * }
   * (globalThis as Record<string, unknown>).markReady = markReady;
   * self.createButton({
   *   click_function: 'markReady',
   *   function_owner: self,
   *   label: 'Ready',
   *   position: Vector(0, 1, 0),
   *   width: 600,
   *   height: 200,
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#createbutton | Object.createButton}
   */
  createButton(this: void, parameters: CreateButtonParameters): boolean;

  /**
   * Attaches a Classic UI text field at a local position. TTS looks up `input_function` on
   * `function_owner`, which defaults to Global. The callback runs on each edit and gets
   * `false` as its last argument when the player leaves the field.
   *
   * @example
   * ```ts
   * function rename(this: void, piece: GObject, _: PlayerColor, text: string, editing: boolean) {
   *   if (!editing) piece.setName(text);
   * }
   * (globalThis as Record<string, unknown>).rename = rename;
   * self.createInput({
   *   input_function: 'rename',
   *   function_owner: self,
   *   label: 'Piece name',
   *   position: Vector(0, 1, 0),
   *   width: 1200,
   *   height: 200,
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#createinput | Object.createInput}
   */
  createInput(this: void, parameters: CreateInputParameters): boolean;

  /**
   * Changes only the supplied fields on a button. Use its zero-based `index` from `getButtons()`.
   *
   * @example
   * ```ts
   * const buttons = self.getButtons() ?? [];
   * const button = buttons.find((item) => item.label === 'Start');
   * if (button) self.editButton({ index: button.index, label: 'Resume' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#editbutton | Object.editButton}
   */
  editButton(this: void, parameters: EditButtonParameters): boolean;

  /**
   * Changes a text field by its zero-based index. `value` is the current text and `label`
   * is the placeholder that appears when the field is empty.
   *
   * @example
   * ```ts
   * const input = self.getInputs()?.[0];
   * if (input) self.editInput({ index: input.index, value: '', label: 'Enter score' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#editinput | Object.editInput}
   */
  editInput(this: void, parameters: EditInputParameters): boolean;

  /**
   * Lists the Classic UI buttons or returns `undefined` if there are none. A button removed
   * with `removeButton` still appears in the list until the next frame.
   *
   * @example
   * ```ts
   * for (const button of self.getButtons() ?? []) {
   *   log(button.index, button.click_function);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getbuttons | Object.getButtons}
   */
  getButtons(this: void): RequiredButtonParameters[] | undefined;

  /**
   * Lists Classic UI text fields or returns `undefined` if there are none. Each entry has
   * an `input_function` name and a zero-based `index` for edits and removal.
   *
   * @example
   * ```ts
   * for (const field of self.getInputs() ?? []) {
   *   if (field.input_function === 'rename') print(field.value);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getinputs | Object.getInputs}
   */
  getInputs(this: void): RequiredInputParameters[] | undefined;

  /**
   * Stops a button from accepting clicks immediately. Within this frame, keep using the
   * original zero-based indices. TTS renumbers the remaining buttons next frame.
   *
   * @example
   * ```ts
   * for (const button of self.getButtons() ?? []) {
   *   if (button.label === 'Cancel') self.removeButton(button.index);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#removebutton | Object.removeButton}
   */
  removeButton(this: void, index: number): boolean;

  /**
   * Removes one text field by zero-based index. Higher indices drop by one immediately,
   * so remove several fields in descending order.
   *
   * @example
   * ```ts
   * const inputs = self.getInputs() ?? [];
   * for (const input of inputs.reverse()) {
   *   if (input.value === '') self.removeInput(input.index);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#removeinput | Object.removeInput}
   */
  removeInput(this: void, index: number): boolean;

  /* Get Functions */

  /**
   * Lists attached pieces with a zero-based `index` for detaching or deleting each one.
   *
   * @example
   * ```ts
   * for (const part of self.getAttachments()) log(part.name, part.guid);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getattachments | getAttachments}
   */
  getAttachments(this: void): ObjectData[];

  /**
   * Reads gameplay settings. Cards, decks and some specialized objects return `undefined`.
   *
   * @example
   * ```ts
   * if (self.getBehavior()?.container === 'Bag') log(self.getQuantity(), 'Items');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#get-functions | getBehavior}
   */
  getBehavior(this: void): ObjectBehavior | undefined;

  /**
   * Reads the tint applied to the object's artwork.
   *
   * @example
   * ```ts
   * const tint = self.getColorTint();
   * log(tint.toHex(), 'Token tint');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getcolortint | getColorTint}
   */
  getColorTint(this: void): Color;

  /**
   * Reads custom asset settings. A regular piece such as a block returns an empty table.
   *
   * @example
   * ```ts
   * const asset = self.getCustomObject();
   * if ('face' in asset) log(asset.face, 'Card artwork');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getcustomobject | getCustomObject}
   */
  getCustomObject(this: void): CustomObject | Record<never, never>;

  /**
   * Returns the object's save data as a table for `spawnObjectData`.
   *
   * @example
   * ```ts
   * const data = self.getData();
   * data.Nickname = 'Spare';
   * spawnObjectData({ data, position: Vector(4, 3, 0) });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getdata | getData}
   */
  getData(this: void): GObjectData;

  /**
   * Reads the description that appears when a player hovers over the object.
   *
   * @example
   * ```ts
   * const rules = self.getDescription();
   * if (rules !== '') broadcastToColor(rules, 'White');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getdescription | getDescription}
   */
  getDescription(this: void): string;

  /**
   * Reads the fog of war settings, including the reveal radius and player color.
   *
   * @example
   * ```ts
   * const vision = self.getFogOfWarReveal();
   * if (vision.reveal) log(vision.range, 'Sight radius in inches');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getfogofwarreveal | getFogOfWarReveal}
   */
  getFogOfWarReveal(this: void): FogOfWarReveal;

  /**
   * Reads the Game Master notes. Only Black can see these notes in the game UI.
   *
   * @example
   * ```ts
   * const notes = self.getGMNotes();
   * if (notes !== '') broadcastToColor(notes, 'Black');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getgmnotes | getGMNotes}
   */
  getGMNotes(this: void): string;

  /**
   * Returns the object's GUID for use with `getObjectFromGUID`. Wait until spawning finishes
   * before saving it.
   *
   * @example
   * ```ts
   * if (!self.spawning) log(self.getGUID(), 'Draw pile GUID');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getguid | getGUID}
   */
  getGUID(this: void): string;

  /**
   * Lists the physics joints on this object. Each joint identifies the piece at the other end by
   * GUID.
   *
   * @example
   * ```ts
   * for (const joint of self.getJoints()) {
   *   getObjectFromGUID(joint.joint_object_guid)?.highlightOn('Yellow', 2);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getjoints | getJoints}
   */
  getJoints(this: void): Joint[];

  /**
   * Serializes the object for `spawnObjectJSON`. Pass `false` for compact JSON. The default adds
   * indentation.
   *
   * @example
   * ```ts
   * const snapshot = self.getJSON(false);
   * spawnObjectJSON({ json: snapshot, position: Vector(3, 2, 1) });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getjson | getJSON}
   */
  getJSON(this: void, indented?: boolean): string;

  /**
   * Checks whether the object is locked in place.
   *
   * @example
   * ```ts
   * if (!self.getLock()) self.flip();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getlock | getLock}
   */
  getLock(this: void): boolean;

  /**
   * Reads the tooltip name. An unnamed object returns an empty string.
   *
   * @example
   * ```ts
   * const name = self.getName();
   * log(name === '' ? self.name : name, 'Piece');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getname | getName}
   */
  getName(this: void): string;

  /**
   * Lists stored records in a bag or deck and live objects in a zone. Pass `true` on a zone to
   * include objects whose tags do not match.
   *
   * @example
   * ```ts
   * // On a bag, take the first item named Compass.
   * for (const item of self.getObjects()) {
   *   if ('index' in item && item.name === 'Compass') {
   *     self.takeObject({ index: item.index });
   *     break;
   *   }
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getobjects | getObjects}
   */
  getObjects(this: void, ignore_tags?: boolean): ObjectData[] | GObject[];

  /**
   * Counts the items in a bag, deck or stack. Other objects return `-1`.
   *
   * @example
   * ```ts
   * const remaining = self.getQuantity();
   * if (remaining >= 0) log(remaining, 'Pieces left');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getquantity | getQuantity}
   */
  getQuantity(this: void): number;

  /**
   * Reads the value assigned to the face pointing closest to straight up. Check that the object
   * has rotation values first.
   *
   * @example
   * ```ts
   * if (self.resting && self.getRotationValues().length > 0) {
   *   log(self.getRotationValue(), 'Roll');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getrotationvalue | getRotationValue}
   */
  getRotationValue(this: void): number | string;

  /**
   * Lists the values assigned to each orientation, such as the faces of a die.
   *
   * @example
   * ```ts
   * for (const face of self.getRotationValues()) {
   *   if (face.value === 6) log(face.rotation, 'Six facing up');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getrotationvalues | getRotationValues}
   */
  getRotationValues(this: void): RotationValuePair<Vector>[];

  /**
   * Lists the colors of the players who currently have this piece selected.
   *
   * @example
   * ```ts
   * const players = self.getSelectingPlayers();
   * if (players.length > 0) self.highlightOn('Yellow', 2, players);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getselectingplayers | getSelectingPlayers}
   */
  getSelectingPlayers(this: void): PlayerColor[];

  /**
   * Returns the one-based state ID or `-1` if this object has no alternate states.
   *
   * @example
   * ```ts
   * if (self.getStateId() === 1) self.setState(2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getstateid | getStateId}
   */
  getStateId(this: void): number;

  /**
   * Lists alternate states only. Returns `undefined` if the piece has none.
   *
   * @example
   * ```ts
   * const open = self.getStates()?.find((state) => state.name === 'Open');
   * if (open) self.setState(open.id);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getstates | getStates}
   */
  getStates(this: void): State[] | undefined;

  /**
   * Reads the value for this kind of object, such as a counter's score or a text label's
   * contents. A rotation value takes precedence when present.
   *
   * @example
   * ```ts
   * const score = self.getValue();
   * if (typeof score === 'number') log(score, 'Score');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getvalue | getValue}
   */
  getValue(this: void): string | number | undefined;

  /**
   * Lists zones the piece occupies. Zones with incompatible tags do not count.
   *
   * @example
   * ```ts
   * const inMarket = self.getZones().some((zone) => zone.getName() === 'Market');
   * if (inMarket) self.highlightOn('Green', 2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getzones | getZones}
   */
  getZones(this: void): GObject[];

  /**
   * Checks whether the object is gone or marked for destruction. Use this in a delayed callback
   * before acting on a saved reference.
   *
   * @example
   * ```ts
   * const token = getObjectFromGUID('a1b2c3');
   * Wait.time(() => {
   *   if (token && !token.isDestroyed()) token.flip();
   * }, 2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#isdestroyed | isDestroyed}
   */
  isDestroyed(this: void): boolean;

  /* Set Functions */

  /**
   * Changes only the supplied settings, keeping the object's appearance and GUID. Returns `false`
   * for unsupported objects or invalid changes, such as making a bag stackable.
   *
   * @example
   * ```ts
   * const changed = self.setBehavior({ interaction: 'Figurine', impact_material: 'Metal' });
   * if (!changed) log(self.getGUID(), 'Could not change behavior');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#set-functions | setBehavior}
   */
  setBehavior(this: void, parameters: SetBehaviorParameters): boolean;

  /**
   * Tints the object with a named color or a set of color channels.
   *
   * @example
   * ```ts
   * self.setColorTint({ r: 0.9, g: 0.55, b: 0.1 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setcolortint | setColorTint}
   */
  setColorTint(this: void, color: ColorInput | ColorLiteral): boolean;

  /**
   * Sets the asset properties for a custom object. Call `reload` on an existing piece to display
   * the change.
   *
   * @example
   * ```ts
   * const token = self.getCustomObject();
   * if ('merge_distance' in token) {
   *   token.thickness = 0.4;
   *   if (self.setCustomObject(token)) self.reload();
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setcustomobject | setCustomObject}
   */
  setCustomObject(this: void, parameters: CustomObject): boolean;

  /**
   * Sets the text that appears below the name when a player pauses over the piece.
   *
   * @example
   * ```ts
   * self.setDescription('Discard to move one extra space.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setdescription | setDescription}
   */
  setDescription(this: void, description: string): boolean;

  /**
   * Controls which players see through fog of war around this piece. The radius is in inches.
   * Either `'All'` or `'Black'` reveals the area to everyone.
   *
   * @example
   * ```ts
   * self.setFogOfWarReveal({ reveal: true, color: 'Blue', range: 6 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setfogofwarreveal | setFogOfWarReveal}
   */
  setFogOfWarReveal(this: void, fog_settings: FogOfWarReveal): boolean;

  /**
   * Writes the private notes shown to the Game Master in the Black seat.
   *
   * @example
   * ```ts
   * self.setGMNotes('The lock opens with the brass key.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setgmnotes | setGMNotes}
   */
  setGMNotes(this: void, notes: string): boolean;

  /**
   * Locks the piece in place or unlocks it. A locked piece stays put when players try to pick it
   * up.
   *
   * @example
   * ```ts
   * self.setLock(!self.getLock());
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setlock | setLock}
   */
  setLock(this: void, lock: boolean): boolean;

  /**
   * Sets the display name in the tooltip. Pass an empty string to clear it.
   *
   * @example
   * ```ts
   * self.setName('First player');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setname | setName}
   */
  setName(this: void, name: string): boolean;

  /**
   * Lifts the piece, turns it to show the chosen face and releases it. Use a value already
   * assigned to a rotation.
   *
   * @example
   * ```ts
   * if (self.getRotationValues().some((face) => face.value === 6)) {
   *   self.setRotationValue(6);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setrotationvalue | setRotationValue}
   */
  setRotationValue(this: void, rotation_value: number | string): boolean;

  /**
   * Assigns a value to each face by its rotation in degrees. Start a string with `#` to keep that
   * value out of the tooltip.
   *
   * @example
   * ```ts
   * self.setRotationValues([
   *   { value: 'Ready', rotation: { x: 0, y: 0, z: 0 } },
   *   { value: 'Spent', rotation: { x: 180, y: 0, z: 0 } },
   * ]);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setrotationvalues | setRotationValues}
   */
  setRotationValues(this: void, rotation_values: RotationValuePair[]): boolean;

  /**
   * Switches to a state by its one-based ID. Use the returned object for subsequent calls. An
   * unavailable state can return `undefined`.
   *
   * @example
   * ```ts
   * const closed = self.getStates()?.find((state) => state.name === 'Closed');
   * if (closed) self.setState(closed.id)?.setLock(true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setstate | setState}
   */
  setState(this: void, state_id: number): this | undefined;

  /**
   * Sets the value for this type of piece, such as a score on a counter or a string on 3D text.
   * On a piece with rotation values, this turns the matching face up.
   *
   * @example
   * ```ts
   * if (self.type === 'Counter') self.setValue(0);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setvalue | setValue}
   */
  setValue(this: void, value: string | number): boolean;

  /* Action Functions */

  /**
   * Turns a separate piece into an attachment. TTS destroys the original object, so discard that
   * reference after success.
   *
   * @example
   * ```ts
   * const flag = getObjectFromGUID('a1b2c3');
   * if (flag) self.addAttachment(flag);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addattachment | addAttachment}
   */
  addAttachment(this: void, Object: GObject): boolean;

  /**
   * Adds a right-click action or submenu. Each entry takes either a callback or a nonempty list
   * of children. To change the checks or labels, clear the menu and register it again.
   *
   * @example
   * ```ts
   * self.addContextMenuItem({
   *   label: 'Mark',
   *   children: [
   *     { label: 'Ready', callback: () => self.setColorTint('Green') },
   *     { label: 'Spent', callback: () => self.setColorTint('Red') },
   *   ],
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addcontextmenuitem | addContextMenuItem}
   */
  addContextMenuItem(this: void, entry: ContextMenuEntry<ObjectContextMenuCallback<this>>): boolean;

  /**
   * Adds a right-click action. The callback receives the player's color, the object's position
   * and the object itself. Pass `true` to leave the menu open after a click.
   *
   * @example
   * ```ts
   * self.addContextMenuItem('Roll', (color) => self.randomize(color), false, 'dice-6');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addcontextmenuitem | addContextMenuItem}
   */
  addContextMenuItem(
    this: void,
    label: string,
    callback: ObjectContextMenuCallback<this>,
    keep_open?: boolean,
    icon?: string
  ): boolean;

  /**
   * Adds this piece to a player's current selection, keeping the other selected pieces.
   *
   * @example
   * ```ts
   * if (Player.White.seated) self.addToPlayerSelection('White');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#addtoplayerselection | addToPlayerSelection}
   */
  addToPlayerSelection(this: void, player_color: ColorLiteral): boolean;

  /**
   * Removes this object's scripted menu entries. Built-in actions remain available.
   *
   * @example
   * ```ts
   * self.clearContextMenu();
   * self.addContextMenuItem('Reveal', () => self.flip());
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#clearcontextmenu | clearContextMenu}
   */
  clearContextMenu(this: void): boolean;

  /**
   * Copies the object and returns the new piece. A copy defaults to world position `[0, 3, 0]`
   * with grid snapping off.
   *
   * @example
   * ```ts
   * const copy = self.clone({ position: Vector(5, 3, 1), snap_to_grid: true });
   * copy.setName('Reserve');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#clone | clone}
   */
  clone(this: void, parameters: CloneParameters): this;

  /**
   * Cuts a loaded deck in half and reports whether the cut succeeded. Both piles need at least
   * two cards.
   *
   * @example
   * ```ts
   * if (self.getQuantity() >= 4 && !self.cut()) log('Could not cut the deck');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#cut | cut}
   */
  cut(this: void, count?: undefined): boolean;

  /**
   * Cuts the top `count` cards into a separate pile. The lower pile comes first in the returned
   * pair. If either pile would have fewer than two cards, the result is `undefined`. Wait one
   * frame before using the piles.
   *
   * @example
   * ```ts
   * const deck = getObjectFromGUID('a1b2c3');
   * if (deck && deck.getQuantity() >= 7) {
   *   const piles = deck.cut(5);
   *   if (piles) Wait.frames(() => piles[1].setName('Reserve'), 1);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#cut | cut}
   */
  cut(this: void, count: number): [lower: GObject, upper: GObject] | undefined;

  /**
   * Accepts an optional cut size. An omitted size gives a success flag. A number gives the lower
   * and upper piles or `undefined` on failure.
   *
   * @example
   * ```ts
   * const size = self.getQuantity();
   * if (size >= 4) {
   *   const count = size >= 12 ? 10 : undefined;
   *   const result = self.cut(count);
   *   if (typeof result === 'boolean') log(result, 'Cut in half');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#cut | cut}
   */
  cut(
    this: void,
    count: number | undefined
  ): boolean | [lower: GObject, upper: GObject] | undefined;

  /**
   * Deals to a player's hand or to each seated player if the color is omitted. The first hand
   * zone is the default. Pass `true` last to deal from the bottom. Enable `use_hands` to deal an
   * individual piece.
   *
   * @example
   * ```ts
   * if (self.getQuantity() >= 3) self.deal(3, 'White', 1, true);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#deal | deal}
   */
  deal(
    this: void,
    number: number,
    player_color?: ColorLiteral,
    index?: number,
    deal_from_bottom?: boolean
  ): boolean;

  /**
   * Deals one card at an offset relative to the player's hand zone and returns it. Pass `true` to
   * turn the card over as it leaves the deck.
   *
   * @example
   * ```ts
   * if (self.getQuantity() >= 2) {
   *   self.dealToColorWithOffset({ x: 0, y: 0, z: 4 }, true, 'White');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#dealtocolorwithoffset | dealToColorWithOffset}
   */
  dealToColorWithOffset(
    this: void,
    offset: VectorInput,
    flip: boolean,
    player_color: ColorLiteral
  ): GObject;

  /**
   * Deletes one attachment by its zero-based `index` from `getAttachments`.
   *
   * @example
   * ```ts
   * const seal = self.getAttachments().find((part) => part.name === 'Seal');
   * if (seal) self.destroyAttachment(seal.index);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#destroyattachment | destroyAttachment}
   */
  destroyAttachment(this: void, index: number): boolean;

  /**
   * Deletes every attached piece. Use `removeAttachments` to keep the pieces on the table.
   *
   * @example
   * ```ts
   * if (self.hasTag('Temporary markers')) self.destroyAttachments();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#destroyattachments | destroyAttachments}
   */
  destroyAttachments(this: void): boolean;

  /**
   * Destroys the object, including the host of the current script when called on `self`.
   *
   * @example
   * ```ts
   * const marker = getObjectFromGUID('a1b2c3');
   * if (marker?.hasTag('Temporary')) marker.destruct();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#destruct | destruct}
   */
  destruct(this: void): boolean;

  /**
   * Makes the player holding this piece release it.
   *
   * @example
   * ```ts
   * if (self.held_by_color === 'White') self.drop();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#drop | drop}
   */
  drop(this: void): boolean;

  /**
   * Turns the object over. Use `is_face_down` to avoid flipping a card that already shows the
   * desired side.
   *
   * @example
   * ```ts
   * if (self.is_face_down) self.flip();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#flip | flip}
   */
  flip(this: void): boolean;

  /**
   * Clears the highlight for the listed players. Omitting the list or passing a single color
   * string clears it for everyone.
   *
   * @example
   * ```ts
   * self.highlightOff(['White', 'Blue']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#highlightoff | highlightOff}
   */
  highlightOff(this: void, players?: PlayerColor[] | ColorLiteral): boolean;

  /**
   * Shows a persistent outline only to the listed players. Use `highlightOff` to remove it.
   *
   * @example
   * ```ts
   * self.highlightOn('Yellow', ['White']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#highlighton | highlightOn}
   */
  highlightOn(this: void, color: ColorLiteral | ColorInput, players: PlayerColor[]): boolean;

  /**
   * Outlines the piece for a duration in seconds. Omit the duration to keep the outline until
   * `highlightOff`. By default, everyone sees it.
   *
   * @example
   * ```ts
   * self.highlightOn('Green', 3, ['White', 'Blue']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#highlighton | highlightOn}
   */
  highlightOn(
    this: void,
    color: ColorLiteral | ColorInput,
    duration?: number,
    players?: PlayerColor[]
  ): boolean;

  /**
   * Requests removal of all physics joints on the object. This form gives no success flag.
   *
   * @example
   * ```ts
   * if (self.getJoints().length > 0) self.jointTo();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#jointto | jointTo}
   */
  jointTo(this: void): void;

  /**
   * Connects this piece to another with a physics joint. Omitted settings use the Joint tool
   * defaults.
   *
   * @example
   * ```ts
   * const base = getObjectFromGUID('a1b2c3');
   * if (base) self.jointTo(base, { type: 'Fixed', collision: false });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#jointto | jointTo}
   */
  jointTo(this: void, object: GObject, parameters?: JointToParameters): boolean;

  /**
   * Inserts a piece into a container or combines compatible pieces into a new stack or deck. Keep
   * the returned container. For a bag or deck, use a zero-based index or `-1` for the default. By
   * default, a card goes to the nearer end of the deck based on its height.
   *
   * @example
   * ```ts
   * const card = getObjectFromGUID('a1b2c3');
   * if (card) {
   *   const deck = self.putObject(card, 0);
   *   log(deck.getGUID(), 'Draw pile');
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#putobject | putObject}
   */
  putObject(this: void, put_object: GObject, index?: number): GObject;

  /**
   * Moves a card from a player's hand to their temporary stash. The player's `drawHandStash`
   * method returns stashed cards to that hand.
   *
   * @example
   * ```ts
   * const hand = Player.White.getHandObjects();
   * const pick = hand.find((card) => card.type === 'Card' && card.hasTag('Draft pick'));
   * pick?.moveToHandStash();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#movetohandstash | moveToHandStash}
   */
  moveToHandStash(this: void): boolean;

  /**
   * Performs the default randomize action, such as rolling a die or shuffling a bag. Supply a
   * player color to fire `onObjectRandomized` for that player.
   *
   * @example
   * ```ts
   * self.addContextMenuItem('Shuffle', (color, _position, deck) => deck.randomize(color));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#randomize | randomize}
   */
  randomize(this: void, color?: ColorLiteral): boolean;

  /**
   * Sends collision events to Global. Pass `true` to receive `onObjectCollisionStay` during
   * contact as well as the enter and exit events.
   *
   * @example
   * ```ts
   * const bumper = getObjectFromGUID('a1b2c3');
   * bumper?.registerCollisions();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#registercollisions | registerCollisions}
   */
  registerCollisions(this: void, stay?: boolean): boolean;

  /**
   * Forwards solid contacts, including those on attachments, to Global's `onObjectContactEnter`
   * and `onObjectContactExit`. Register in `onLoad` because saves omit registrations.
   *
   * @example
   * ```ts
   * const sensor = getObjectFromGUID('a1b2c3');
   * sensor?.registerContacts();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#action-function | registerContacts}
   */
  registerContacts(this: void): boolean;

  /**
   * Forwards entries and exits in this custom object's trigger volumes to Global's
   * `onObjectTriggerEnter` and `onObjectTriggerExit`. Call this in `onLoad` to restore the
   * registration.
   *
   * @example
   * ```ts
   * const gate = getObjectFromGUID('a1b2c3');
   * gate?.registerTriggers();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#action-function | registerTriggers}
   */
  registerTriggers(this: void): boolean;

  /**
   * Respawns the piece to apply changes such as new custom assets. Keep the returned object.
   * Calling `reload` on the old reference returns nil. TTS cancels pending `Wait` callbacks in
   * the old object's script.
   *
   * @example
   * ```ts
   * const board = getObjectFromGUID('a1b2c3');
   * if (board && !board.isDestroyed()) {
   *   const replacement = board.reload();
   *   replacement.setLock(true);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#reload | reload}
   */
  reload(this: void): this;

  /**
   * Detaches one piece by its zero-based `index` from `getAttachments` and returns a live object.
   *
   * @example
   * ```ts
   * const flag = self.getAttachments().find((part) => part.name === 'Flag');
   * if (flag) self.removeAttachment(flag.index).highlightOn('Blue', 2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#removeattachment | removeAttachment}
   */
  removeAttachment(this: void, index: number): GObject;

  /**
   * Detaches every piece and returns the resulting objects on the table.
   *
   * @example
   * ```ts
   * for (const part of self.removeAttachments()) part.setLock(false);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#removeattachments | removeAttachments}
   */
  removeAttachments(this: void): GObject[];

  /**
   * Removes the piece from one player's selection without deselecting their other pieces.
   *
   * @example
   * ```ts
   * for (const color of self.getSelectingPlayers()) {
   *   self.removeFromPlayerSelection(color);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#removefromplayerselection | removeFromPlayerSelection}
   */
  removeFromPlayerSelection(this: void, player_color: ColorLiteral): boolean;

  /**
   * Returns cards to a deck. On a loot bag or infinite bag, this empties the bag.
   *
   * @example
   * ```ts
   * if (self.type === 'Deck') self.reset();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#reset | reset}
   */
  reset(this: void): boolean;

  /**
   * Rolls a die or flips a coin. Wait for the piece to settle before reading the result.
   *
   * @example
   * ```ts
   * if (self.getBehavior()?.interaction === 'Dice' && self.resting) self.roll();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#roll | roll}
   */
  roll(this: void): boolean;

  /**
   * Shuffles the contents of a deck or bag.
   *
   * @example
   * ```ts
   * if (self.getQuantity() > 1) self.shuffle();
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#shuffle | shuffle}
   */
  shuffle(this: void): boolean;

  /**
   * Switches to a random state and returns the replacement object, or `undefined` if the piece
   * has no alternate states.
   *
   * @example
   * ```ts
   * const room = self.shuffleStates();
   * if (room) log(room.getName(), 'Room drawn');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#shufflestates | shuffleStates}
   */
  shuffleStates(this: void): GObject | undefined;

  /**
   * Divides a loaded deck as evenly as possible into two piles by default. Allow at least two
   * cards per pile. Larger piles come first. Wait one frame before using them.
   *
   * @example
   * ```ts
   * const deck = getObjectFromGUID('a1b2c3');
   * if (deck && deck.getQuantity() >= 6) {
   *   const piles = deck.split(3);
   *   if (piles) {
   *     Wait.frames(() => {
   *       for (const pile of piles) pile.shuffle();
   *     }, 1);
   *   }
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#split | split}
   */
  split(this: void, piles?: number): GObject[] | undefined;

  /**
   * Lays out cards in deck order, 0.6 inches apart by default. A negative distance spreads left.
   * Wait one frame before using the cards.
   *
   * @example
   * ```ts
   * const deck = getObjectFromGUID('a1b2c3');
   * if (deck && deck.getQuantity() >= 2) {
   *   const cards = deck.spread(-0.75);
   *   if (cards) Wait.frames(() => cards[0]?.highlightOn('Green', 2), 1);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#spread | spread}
   */
  spread(this: void, distance?: number): GObject[] | undefined;

  /**
   * Takes a piece from a bag, deck or stack. Choose by GUID or zero-based index. TTS calls
   * `callback_function` when the piece spawns. Wait one more frame before applying forces. Check
   * `remainder` if a deck shrinks to one card.
   *
   * @example
   * ```ts
   * self.takeObject({
   *   position: { x: 2, y: 3, z: 0 },
   *   callback_function: (piece) => piece.highlightOn('Blue', 2),
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#takeobject | takeObject}
   */
  takeObject(this: void, parameters?: TakeObjectParameters): GObject | undefined;

  /**
   * Stops forwarding this object's collision events to Global. Returns `true` if the object was
   * registered.
   *
   * @example
   * ```ts
   * if (self.unregisterCollisions()) log('Stopped tracking collisions');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#unregistercollisions | unregisterCollisions}
   */
  unregisterCollisions(this: void): boolean;

  /**
   * Stops sending contact events to Global. Returns `true` if registered. Local callbacks
   * continue. Unregistering sends no exit event.
   *
   * @example
   * ```ts
   * const sensor = getObjectFromGUID('a1b2c3');
   * if (sensor?.unregisterContacts()) log('Contact sensor off');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#action-function | unregisterContacts}
   */
  unregisterContacts(this: void): boolean;

  /**
   * Stops sending trigger events to Global. Returns `true` if registered. Local callbacks
   * continue. Unregistering sends no exit event.
   *
   * @example
   * ```ts
   * const gate = getObjectFromGUID('a1b2c3');
   * if (gate?.unregisterTriggers()) log('Gate sensor off');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#action-function | unregisterTriggers}
   */
  unregisterTriggers(this: void): boolean;

  /* Component Functions */

  /**
   * Finds a Unity child by name. A missing child returns `undefined`.
   *
   * @example
   * ```ts
   * const lid = self.getChild('Lid');
   * if (lid) log(lid.getComponents().map((component) => component.name));
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getchild | getChild}
   */
  getChild(this: void, name: string): GameObject | undefined;

  /**
   * Lists this object's immediate children in the Unity hierarchy.
   *
   * @example
   * ```ts
   * for (const child of self.getChildren()) log(child.name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getchildren | getChildren}
   */
  getChildren(this: void): GameObject[];

  /**
   * Looks up a Unity component on this object by name. A missing component returns `undefined`.
   *
   * @example
   * ```ts
   * const renderer = self.getComponent('MeshRenderer');
   * if (renderer) log(renderer.getVars(), 'Renderer properties');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getcomponent | getComponent}
   */
  getComponent(this: void, name: string): Component | undefined;

  /**
   * Searches this object and its descendants in depth-first order for the first matching
   * component.
   *
   * @example
   * ```ts
   * const speaker = self.getComponentInChildren('AudioSource');
   * if (speaker) log(speaker.game_object.name, 'Sound source');
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getcomponentinchildren | getComponentInChildren}
   */
  getComponentInChildren(this: void, name: string): Component | undefined;

  /**
   * Lists Unity components on the object itself. Pass a component name to filter the list.
   *
   * @example
   * ```ts
   * for (const component of self.getComponents() ?? []) log(component.name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getcomponents | getComponents}
   */
  getComponents(this: void, name?: string): Component[] | undefined;

  /**
   * Lists matching Unity components on this object and its descendants in depth-first order. Omit
   * the name to include every component.
   *
   * @example
   * ```ts
   * const renderers = self.getComponentsInChildren('MeshRenderer') ?? [];
   * for (const renderer of renderers) log(renderer.game_object.name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#getcomponentsinchildren | getComponentsInChildren}
   */
  getComponentsInChildren(this: void, name?: string): Component[] | undefined;

  /**
   * Lists the materials on this object's own renderers.
   *
   * @example
   * ```ts
   * for (const material of self.getMaterials()) log(material.shader);
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/material/ | getMaterials}
   */
  getMaterials(this: void): Material[];

  /**
   * Lists the materials on this object and its descendants in depth-first order.
   *
   * @example
   * ```ts
   * for (const material of self.getMaterialsInChildren()) {
   *   log(material.shader, material.game_object.name);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/components/material/ | getMaterialsInChildren}
   */
  getMaterialsInChildren(this: void): Material[];

  /* Hide Functions */

  /**
   * Shows a card back or question mark to the listed players. They can still move the piece. Pass
   * an empty list to clear this effect.
   *
   * @example
   * ```ts
   * self.setHiddenFrom(['Red', 'Blue']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#sethiddenfrom | setHiddenFrom}
   */
  setHiddenFrom(this: void, players?: ColorLiteral[]): boolean;

  /**
   * Makes the piece invisible to the listed players, who can still interact with it. An empty
   * list clears this effect.
   *
   * @example
   * ```ts
   * self.setInvisibleTo(['White']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#setinvisibleto | setInvisibleTo}
   */
  setInvisibleTo(this: void, players?: ColorLiteral[]): boolean;

  /**
   * Conceals a piece as a hand zone would. Pass `false` to disable just this named effect. An
   * omitted or empty player list means everyone.
   *
   * @example
   * ```ts
   * self.attachHider('sealed bid', true, ['Red', 'Blue']);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#attachhider | attachHider}
   */
  attachHider(this: void, id: string, hidden: boolean, players?: ColorLiteral[]): boolean;

  /**
   * Toggles invisibility under a named ID. Disabling one ID leaves other effects intact. An
   * omitted or empty player list means everyone.
   *
   * @example
   * ```ts
   * self.attachInvisibleHider('ambush', true);
   * Wait.time(() => self.attachInvisibleHider('ambush', false), 3);
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#attachinvisiblehider | attachInvisibleHider}
   */
  attachInvisibleHider(this: void, id: string, hidden: boolean, players?: ColorLiteral[]): boolean;

  /**
   * Controls the legacy XML UI on this object. Use `VisualUI` for documents built in UI Builder.
   * @see {@link https://api.tabletopsimulator.com/ui/ | UI}
   */
  UI: UIConstructor;
}

/**
 * The piece that owns this object script. In Global, find a piece with `getObjectFromGUID`.
 *
 * @example
 * ```ts
 * log(self.getGUID(), self.getName());
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/ | Object}
 */
declare var self: GObject;

/**
 * Runs when a player picks an action from this object's context menu.
 * The callback receives the player's color, the object's position and the object itself.
 *
 * @example
 * ```ts
 * const identify: ObjectContextMenuCallback<GObject> = (color, position, piece) => {
 *   log(position, piece.getGUID());
 *   broadcastToColor(piece.getGUID(), color);
 * };
 * self.addContextMenuItem('Show GUID', identify);
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/#addcontextmenuitem | addContextMenuItem}
 */
type ObjectContextMenuCallback<T extends GObject> = (
  this: void,
  player_color: PlayerColor,
  object_position: Vector,
  object: T
) => void;

/**
 * Gameplay settings returned by `getBehavior` on supported pieces, such as dice and bags.
 *
 * @see {@link https://api.tabletopsimulator.com/object/ | Object}
 */
type ObjectBehavior = {
  /** How players handle the piece, such as rolling a die or flipping a coin. */
  interaction: 'Generic' | 'Figurine' | 'Dice' | 'Coin' | 'Board';
  /** Whether the piece holds a finite supply, creates copies or holds nothing. */
  container: 'None' | 'Bag' | 'InfiniteBag';
  /** Matching pieces can form a stack. Containers cannot stack. */
  stackable: boolean;
  /** Material used for impact sounds. */
  impact_material:
    | 'Default'
    | 'None'
    | 'Plastic'
    | 'Wood'
    | 'Metal'
    | 'Cardboard'
    | 'Glass'
    | 'Felt';
};

/** The documented spelling of a behavior name, plus its lowercase and uppercase forms. */
type BehaviorSpelling<Name extends string> = Name | Lowercase<Name> | Uppercase<Name>;

/**
 * Omitted settings stay unchanged. Empty a bag and end searches before changing its mode.
 *
 * @example
 * ```ts
 * if (self.getBehavior()?.container === 'None') {
 *   self.setBehavior({ stackable: true, impact_material: 'Wood' });
 * }
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/ | Object}
 */
type SetBehaviorParameters = {
  [Key in keyof ObjectBehavior]?: ObjectBehavior[Key] extends string
    ? BehaviorSpelling<ObjectBehavior[Key]>
    : ObjectBehavior[Key];
};

/**
 * The box enclosing the object, measured in world units after scaling.
 *
 * @example
 * ```ts
 * const { size } = self.getBounds();
 * const spacing = size.x + 0.5;
 * self.clone({ position: self.getPosition().add(Vector(spacing, 0, 0)) });
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/#getbounds | getBounds}
 */
type Bounds = {
  /** World position of the box's center. */
  center: Vector;
  /** Full width, height and depth along the three axes. */
  size: Vector;
  /** Displacement from the model's center to the box's center. */
  offset: Vector;
};

/**
 * Classic button settings. Positions and angles are local to the object that displays the button.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#createbutton | createButton}
 */
type CommonButtonParameters<Tint = ColorInput | ColorLiteral, Transform = VectorInput> = {
  /**
   * Handler name. TTS passes the piece, player color and `alt_click`.
   * The last argument is true when the player uses a button other than the left mouse button.
   */
  click_function?: string;
  /** Script that defines `click_function`. Use `self` for this script. Defaults to `Global`. */
  function_owner?: GObject | Global;
  /** Caption on the button. Omit it for an unlabeled target. */
  label?: string;
  /** Offset from the object's center. */
  position?: Transform;
  /** Euler angles in degrees relative to the object. */
  rotation?: Transform;
  /** Scale relative to the object. Each axis defaults to 1. */
  scale?: Transform;
  /** Width of the click target. Set to 0 to show only the label. */
  width?: number;
  /** Height of the click target. Like width, this defaults to 100. */
  height?: number;
  /** Caption size. Defaults to 100 and caps at 1000. */
  font_size?: number;
  /** Background at rest. Partial transparency also fades the caption. */
  color?: Tint;
  /** Caption color, black by default. */
  font_color?: Tint;
  /** Background while the pointer is over the button. */
  hover_color?: Tint;
  /** Background while the player presses the button. */
  press_color?: Tint;
  /** Text the player sees on hover. */
  tooltip?: string;
};

/**
 * Classic input settings. Use `value` for editable text and `label` for the placeholder.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#createinput | createInput}
 */
type CommonInputParameters<Tint = ColorInput | ColorLiteral, Transform = VectorInput> = {
  /** Name of the function that receives the object, player color, current text and editing flag. */
  input_function?: string;
  /** Script that defines `input_function`. Defaults to `Global`. */
  function_owner?: GObject | Global;
  /** Placeholder shown while `value` is empty. */
  label?: string;
  /** Offset from the object's center. */
  position?: Transform;
  /** Euler angles in degrees relative to the object. */
  rotation?: Transform;
  /** Scale relative to the object. Each axis defaults to 1. */
  scale?: Transform;
  /** Field width. TTS rounds positive widths below 60 up to 60. */
  width?: number;
  /** Allow `font_size * lines + 23` for the number of lines you want to show. */
  height?: number;
  /** Size of both text and placeholder. Defaults to 100 and caps at 1000. */
  font_size?: number;
  /** Background of the input field, white by default. */
  color?: Tint;
  /** Color of the entered text, black by default. */
  font_color?: Tint;
  /** Text the player sees on hover. */
  tooltip?: string;
  /** Text alignment. Defaults to `Alignment.Automatic`. */
  alignment?: Alignment;
  /** Editable text, even when validation restricts the field to numbers. */
  value?: string;
  /** Restricts what the player can type. Defaults to `Validation.None`. */
  validation?: Validation;
  /** Action on Tab. Use `TabAction.SelectNextInput` to move between fields. */
  tab?: TabAction;
};

/**
 * A new button needs a named click handler. TTS assigns the index.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#createbutton | createButton}
 */
type CreateButtonParameters = {
  click_function: string;
} & CommonButtonParameters;

/**
 * TTS calls the handler on each edit and once with `selected` set to false when editing ends.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#createinput | createInput}
 */
type CreateInputParameters = {
  input_function: string;
} & CommonInputParameters;

/** Text alignment for a classic input. */
declare const enum Alignment {
  Automatic = 1,
  Left = 2,
  Center = 3,
  Right = 4,
  Justified = 5,
}

/** Character restrictions for a classic input. The callback still receives a string. */
declare const enum Validation {
  None = 1,
  Integer = 2,
  Float = 3,
  Alphanumeric = 4,
  Username = 5,
  Name = 6,
}

/** What pressing Tab does while the player edits a classic input. */
declare const enum TabAction {
  None = 1,
  SelectNextInput = 2,
  Indent = 3,
}

/**
 * Change one button. Omitted settings keep their current values.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#editbutton | editButton}
 */
type EditButtonParameters = {
  /** Zero-based index from this object's `getButtons` result. */
  index: number;
  /** Use each player's theme when the button has no explicit colors. */
  use_player_theme?: boolean;
} & CommonButtonParameters;

/**
 * Change one input. Omitted settings keep their current values.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#editinput | editInput}
 */
type EditInputParameters = {
  /** Zero-based index from this object's `getInputs` result. */
  index: number;
} & CommonInputParameters;

/** Fields shared by the controls returned by `getButtons` and `getInputs`. */
type ControlState = {
  /** Zero-based index for editing or removing the control. Buttons and inputs count separately. */
  index: number;
  /** Numeric pivot setting reported by TTS. */
  pivot: number;
  /** Whether the control uses the local player's theme when colors are unset. */
  use_player_theme: boolean;
  /** Text alignment of the control. */
  alignment: Alignment;
  /** TTS can omit this field when the control has no tooltip. */
  tooltip?: string;
};

/**
 * A button as TTS reports it, with resolved colors and local transforms.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#getbuttons | getButtons}
 */
type RequiredButtonParameters = Required<
  Omit<CommonButtonParameters<Color, Vector>, 'label' | 'tooltip'>
> &
  ControlState & {
    /** Absent when a button has no text. */
    label?: string;
  };

/**
 * An input as TTS reports it. The placeholder and tooltip can be absent.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#getinputs | getInputs}
 */
type RequiredInputParameters = Required<
  Omit<CommonInputParameters<Color, Vector>, 'label' | 'tooltip'>
> &
  ControlState & {
    /** Placeholder shown when the input is empty. */
    label?: string;
    /** Background on hover. */
    hover_color: Color;
    /** Background while pressed. */
    press_color: Color;
  };

/**
 * Asset paths and interaction settings for `Custom_Assetbundle`.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-assetbundle | Custom AssetBundle}
 */
type CustomAssetBundle = {
  /** Path or URL of the primary bundle. */
  assetbundle: string;
  /** Path or URL of a second bundle, if the asset uses one. */
  assetbundle_secondary?: string;
  /** Interaction preset. Defaults to `CustomObjectTypeOption.Generic`. */
  type?: CustomObjectTypeOption;
  /** Material preset. Defaults to `MaterialType.Plastic`. */
  material?: MaterialType;
};

/**
 * Artwork for `Custom_Board`.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-board | Custom Board}
 */
type CustomBoard = {
  /** Path or URL of the image that covers the board. */
  image: string;
};

/**
 * Artwork and shape for a single `CardCustom`. Use `CustomDeck` for a sheet of cards.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-card | Custom Card}
 */
type CustomCard = {
  /** Outline of the card. Defaults to `ShapeType.RectangleRounded`. */
  type?: ShapeType;
  /** Path or URL of the front image. */
  face: string;
  /** Path or URL of the reverse image. */
  back: string;
  /** Use landscape orientation. Cards default to portrait. */
  sideways?: boolean;
};

/**
 * A `DeckCustom` reads a grid of card faces. Set `width` and `height` to the grid dimensions,
 * then use `number` to leave unused cells out of the deck.
 *
 * @example
 * ```ts
 * function spawnDeck(face: string, back: string) {
 *   const deck = spawnObject({ type: 'DeckCustom' });
 *   const sheet: CustomDeck = { face, back, width: 5, height: 5, number: 24 };
 *   deck.setCustomObject(sheet);
 *   return deck;
 * }
 * ```
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-deck | Custom Deck}
 */
type CustomDeck = {
  /** Path or URL of the sheet containing the card faces. */
  face: string;
  /** Path or URL of a shared card back or a matching sheet of backs. */
  back: string;
  /** Read one back per card from the sheet in `back`. Defaults to a single shared image. */
  unique_back?: boolean;
  /** Columns of cards, 10 by default. */
  width?: number;
  /** Rows of cards, 7 by default. */
  height?: number;
  /** Cards to load from the sheet, 52 by default. */
  number?: number;
  /** Use landscape orientation for the cards. Defaults to portrait. */
  sideways?: boolean;
  /** Show the card back when hidden. By default TTS shows the final cell of `face`. */
  back_is_hidden?: boolean;
};

/**
 * Texture and die shape for `Custom_Dice`.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-dice | Custom Dice}
 */
type CustomDice = {
  /** Path or URL of a texture laid out for this die shape. */
  image: string;
  /** Choose a preset such as `DiceSideType.SixSided`, the default. Its numeric code is 1. */
  type?: DiceSideType;
};

/**
 * Images for a `Figurine_Custom` standee.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-figurine | Custom Figurine}
 */
type CustomFigurine = {
  /** Path or URL of the front image. */
  image: string;
  /** Back image. Omit to use the front image on both sides. */
  image_secondary?: string;
  /** Scales the picture and its collider while the base stays the same size. Defaults to 1. */
  image_scalar?: number;
};

/**
 * Geometry, textures and material for `Custom_Model`. The visible mesh and collider can differ.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-model | Custom Model}
 */
type CustomModel = {
  /** Path or URL of the visible OBJ mesh. */
  mesh: string;
  /** Path or URL of the diffuse texture. */
  diffuse: string;
  /** Optional normal map for surface details. */
  normal?: string;
  /** Path or URL of the collision mesh. TTS uses a box by default. */
  collider?: string;
  /** Use a convex collider. Defaults to false. */
  convex?: boolean;
  /** Interaction preset. Defaults to `CustomObjectTypeOption.Generic`. */
  type?: CustomObjectTypeOption;
  /** Material preset. Defaults to `MaterialType.Plastic`. */
  material?: MaterialType;
  /** Brightness of highlights. Defaults to 0.1. */
  specular_intensity?: number;
  /** Highlight tint. Defaults to white. */
  specular_color?: Color;
  /** Sharpness of highlights. Defaults to 3. */
  specular_sharpness?: number;
  /** Fresnel strength at grazing angles. TTS spells this `freshnel_strength` and defaults to 0.1. */
  freshnel_strength?: number;
  /** Set to false to disable the model's shadow. */
  cast_shadows?: boolean;
};

/**
 * A `Custom_Tile` uses a preset outline. For an outline traced from an image, use `CustomToken`.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-tile | Custom Tile}
 */
type CustomTile = {
  /** Path or URL of the top image. */
  image: string;
  /** Tile outline. Defaults to `ShapeSimpleType.SquareRectangle`. */
  type?: ShapeSimpleType;
  /** Bottom image. Defaults to the top image. */
  image_bottom?: string;
  /** Tile thickness. Defaults to 0.5. */
  thickness?: number;
  /** Allow matching tiles to stack. Defaults to false. */
  stackable?: boolean;
};

/**
 * TTS traces the front image of a `Custom_Token` to determine its outline and collider.
 *
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/#custom-token | Custom Token}
 */
type CustomToken = {
  /** Path or URL of the front image. */
  image: string;
  /** Back image. Match the shape of the front image, which TTS uses for both sides by default. */
  image_secondary?: string;
  /** Alternate name for `image_secondary`. */
  image_bottom?: string;
  /** Token thickness. Defaults to 0.2. */
  thickness?: number;
  /** Distance in pixels for merging nearby outline points. Defaults to 15. */
  merge_distance?: number;
  /** Allow matching tokens to stack. Defaults to false. */
  stackable?: boolean;
};

/** Interaction presets for custom models and AssetBundles. */
declare const enum CustomObjectTypeOption {
  Generic = 0,
  Figurine = 1,
  Dice = 2,
  Coin = 3,
  Board = 4,
  Chip = 5,
  Bag = 6,
  InfiniteBag = 7,
}

/** Material presets for custom models and AssetBundles. */
declare const enum MaterialType {
  Plastic = 0,
  Wood = 1,
  Metal = 2,
  Cardboard = 3,
}

/** Card outlines. Tiles use `ShapeSimpleType` with different numeric codes. */
declare const enum ShapeType {
  RectangleRounded = 0,
  Rectangle = 1,
  HexRounded = 2,
  Hex = 3,
  Circle = 4,
}

/** Custom die presets. The numeric code is a template index, so a d20 uses 5. */
declare const enum DiceSideType {
  FourSided = 0,
  SixSided = 1,
  EightSided = 2,
  TenSided = 3,
  TwelveSided = 4,
  TwentySided = 5,
  '4Sided' = 0,
  '6Sided' = 1,
  '8Sided' = 2,
  '10Sided' = 3,
  '12Sided' = 4,
  '20Sided' = 5,
}

/** Tile outlines. Cards use `ShapeType` with different numeric codes. */
declare const enum ShapeSimpleType {
  SquareRectangle = 0,
  Hex = 1,
  Circle = 2,
  SquareRectangleRounded = 3,
}

/**
 * Settings passed to `setCustomObject`. Choose the shape for the resource you spawned.
 * After changing an existing object, use the reference returned by `reload()`.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#setcustomobject | setCustomObject}
 * @see {@link https://api.tabletopsimulator.com/custom-game-objects/ | Custom game objects}
 */
type CustomObject =
  | CustomAssetBundle
  | CustomBoard
  | CustomCard
  | CustomDeck
  | CustomDice
  | CustomFigurine
  | CustomModel
  | CustomTile
  | CustomToken;

/**
 * What this piece reveals through fog of war. Omit a setting to leave it unchanged.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#setfogofwarreveal | setFogOfWarReveal}
 */
type FogOfWarReveal = {
  /** Width of the field of view. */
  fov?: number;
  /** Directional offset of the field of view. */
  fov_offset?: number;
  /** Enable the reveal area around this piece. */
  reveal?: boolean;
  /** Player who sees the revealed area. Both `'All'` and `'Black'` give every player visibility. */
  color?: string;
  /** Reveal radius in inches. */
  range?: number;
};

/**
 * One connection reported by `getJoints`. Use `joint_object_guid` to look up the other piece.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#getjoints | getJoints}
 */
type Joint = {
  /** Joint kind, such as `'Hinge'` or `'Spring'`. */
  type: string;
  /** GUID of the object at the other end. */
  joint_object_guid: string;
  /** Whether the connected objects can collide with each other. */
  collision: boolean;
  /** Force required to break the joint. */
  break_force: number;
  /** Torque required to break the joint. TTS spells the field `break_torgue`. */
  break_torgue: number;
  /** Axis the hinge rotates around. */
  axis: Vector;
  /** Attachment point on this object. */
  anchor: Vector;
  /** Attachment point on the other object. */
  connected_anchor: Vector;
  /** Maximum force the hinge motor can apply. */
  motor_force: number;
  /** Target angular velocity of the hinge motor. */
  motor_velocity: number;
  /** Allow the hinge to spin faster than the motor's target velocity. */
  motor_free_spin: boolean;
  /** Spring stiffness. */
  spring: number;
  /** Damping that slows the spring's oscillations. */
  damper: number;
  /** Largest separation before the spring pulls the objects together. */
  max_distance: number;
  /** Smallest separation before the spring pushes the objects apart. */
  min_distance: number;
};

/**
 * Metadata for a piece inside a bag or deck, or an attachment. Use `takeObject` to get a live
 * reference to a contained piece. For a full save record, use `getData` on a live object.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#getobjects-containers | getObjects}
 * @see {@link https://api.tabletopsimulator.com/object/#getattachments | getAttachments}
 */
type ObjectData = {
  /** Description shown in the piece's tooltip. */
  description: string;
  /** Game Master notes saved with the piece. */
  gm_notes: string;
  /** Identifier you can pass to `takeObject` as `guid`. */
  guid: string;
  /** Zero-based index in the container or list of attachments. */
  index: number;
  /** Source when included. Container listings can omit both script fields. */
  lua_script?: string;
  /** Saved state string for the piece's script, if present. */
  lua_script_state?: string;
  /** Script-readable memo, separate from the description and GM notes. */
  memo: string;
  /** Player-assigned name, or the resource name if the piece has no name. */
  name: string;
  /** @deprecated Use `name`. */
  nickname: string;
  /** Tags assigned to this piece. */
  tags: string[];
};

/**
 * A face value and the orientation that puts that face on top. TTS chooses the closest match.
 *
 * @example
 * ```ts
 * const sides: RotationValuePair[] = [
 *   { value: 'Heads', rotation: { x: 0, y: 0, z: 0 } },
 *   { value: 'Tails', rotation: { x: 180, y: 0, z: 0 } },
 * ];
 * self.setRotationValues(sides);
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/#setrotationvalues | setRotationValues}
 */
type RotationValuePair<T = VectorInput> = {
  /** Prefix a string with `#` to hide the value in the tooltip. */
  value: string | number;
  /** Euler angles in degrees for this face. */
  rotation: T;
};

/**
 * One alternate state. `getStates` skips the active state, so use `id` to switch states.
 *
 * @example
 * ```ts
 * for (const state of self.getStates() ?? []) {
 *   if (state.tags.includes('Damaged')) log(state.id, state.name);
 * }
 * ```
 * @see {@link https://api.tabletopsimulator.com/object/#getstates | getStates}
 */
type State = {
  /** Name of the piece in this state. */
  name: string;
  /** Tooltip description for this state. */
  description: string;
  /** Game Master notes stored with this state. */
  gm_notes: string;
  /** GUID of the alternate piece. */
  guid: string;
  /** One-based state number accepted by `setState`. */
  id: number;
  /** Lua source associated with this state. */
  lua_script: string;
  /** Saved state string for the alternate piece's script. */
  lua_script_state: string;
  /** Memo stored on the alternate piece. */
  memo: string;
  /** @deprecated Use `name`. */
  nickname: string;
  /** Tags on the alternate piece. */
  tags: string[];
};

/**
 * Placement of a copy. `clone` returns the new object directly.
 * The current reference documents only `position` and `snap_to_grid`.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#clone | clone}
 */
type CloneParameters = {
  /** World position of the copy. Defaults to `{ x: 0, y: 3, z: 0 }`. */
  position?: VectorInput;
  /** Snap the copy to the grid. Defaults to false. */
  snap_to_grid?: boolean;
  /** Legacy callback option. Use the return value of `clone` to access the copy. */
  callback_function?: (this: void, obj: GObject) => void;
  /** Extra arguments for the legacy named callback. */
  params?: Record<string, any>;
  /** Legacy callback name. */
  callback?: string;
  /** Script that defines the named callback. */
  callback_owner?: GObject | Global;
};

/**
 * Placement and timing options for a piece taken out of a container.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#takeobject | takeObject}
 */
type CommonTakeObjectParameters = {
  /** World destination. Defaults to two units along +X from the container. */
  position?: VectorInput;
  /** World Euler angles in degrees. Defaults to the container's rotation. */
  rotation?: VectorInput;
  /** Turn a card over on draw. Only decks use this flag, and `rotation` overrides it. */
  flip?: boolean;
  /** Draw from the top by default. Set to false to draw from the bottom. */
  top?: boolean;
  /** Move smoothly by default. Set to false for immediate placement. */
  smooth?: boolean;
  /**
   * Runs once the piece spawns. To apply a force, disable smooth movement and wait another frame.
   *
   * @example
   * ```ts
   * self.takeObject({
   *   smooth: false,
   *   callback_function: (piece) => {
   *     Wait.frames(() => {
   *       if (!piece.isDestroyed()) piece.addForce({ x: 0, y: 5, z: 0 });
   *     }, 1);
   *   },
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/object/#takeobject | takeObject}
   */
  callback_function?: (this: void, obj: GObject) => void;
  /** Extra arguments for the legacy named callback. `callback_function` receives only the piece. */
  params?: Record<string, any>;
  /** Legacy callback name. Prefer `callback_function` for new scripts. */
  callback?: string;
  /** Script that defines the named callback. */
  callback_owner?: GObject | Global;
};

/** Draw by position in a bag or deck. */
type IndexTakeObjectParameters = {
  /** Zero-based `index` from the entry returned by `getObjects`. */
  index?: number;
  guid?: never;
} & CommonTakeObjectParameters;

/** Draw a specific piece even if the order has changed. */
type GUIDTakeObjectParameters = {
  /** The contained piece's `guid` from `getObjects`. */
  guid?: string;
  index?: never;
} & CommonTakeObjectParameters;

/**
 * Choose a piece by `index` or `guid`. Omit both to draw from the top or bottom.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#takeobject | takeObject}
 */
type TakeObjectParameters = IndexTakeObjectParameters | GUIDTakeObjectParameters;

/**
 * A decal uses local coordinates on an object and world coordinates on `Global`.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#adddecal | addDecal}
 */
type AddDecalParameters = {
  /** Name to look for when reading decals back with `getDecals`. */
  name: string;
  /** Path or URL of the image. */
  url: string;
  /** Position relative to the object or room origin. */
  position?: VectorInput;
  /** Euler angles in degrees relative to the object or room. */
  rotation?: VectorInput;
  /** Size multiplier per axis. Use 1 for the original size. */
  scale?: VectorInput;
};

/**
 * A place for pieces to snap. `setSnapPoints` accepts coordinate tables.
 * `getSnapPoints` returns vectors and fills in missing settings.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#setsnappoints-snap-points | Snap points}
 */
type SnapPoint<T = Vector> = {
  /** Offset from the object's center, or a world position on `Global`. Defaults to the origin. */
  position?: T;
  /** Target angles relative to the object. Defaults to zero on all axes. */
  rotation?: T;
  /** Also turn the piece to match `rotation`. Defaults to false. */
  rotation_snap?: boolean;
  /** Restrict snapping to pieces with compatible tags. Defaults to an empty list. */
  tags?: string[];
};

/**
 * One continuous stroke for `setVectorLines`. Supply finite coordinates and at least one point.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#setvectorlines | setVectorLines}
 */
type VectorLineParameter<Tint = ColorInput> = {
  /** Vertices in drawing order. Start a new line for a separate stroke. */
  points: VectorInput[];
  /** Stroke color. Defaults to white. */
  color?: Tint;
  /** Nonnegative width in Unity units. Defaults to 0.1. */
  thickness?: number;
  /** Rotation of the stroke in degrees. Defaults to zero on all axes. */
  rotation?: VectorInput;
};

/** One stroke returned by `getVectorLines`, including the default values TTS supplied. */
type VectorLine = Required<VectorLineParameter<Color>>;

/**
 * Settings shared by the Joint tool's fixed, spring and hinge connections.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#jointto | jointTo}
 */
type JointCommon = {
  /** A fixed joint holds the pieces in place relative to each other. */
  type: 'Fixed' | 'Spring' | 'Hinge';
  /** Allow the two connected objects to collide with each other. */
  collision?: boolean;
  /** Force required to break the joint. */
  break_force?: number;
  /** Torque required to break the joint. Both `jointTo` and `getJoints` spell it `break_torgue`. */
  break_torgue?: number;
};

/** A spring pulls or pushes the two pieces back within the selected distance range. */
type JointSpring = {
  type: 'Spring';
  /** @deprecated Use the TTS spelling `break_torgue`. */
  break_torque?: number;
  /** Stiffness of the spring. */
  spring?: number;
  /** Resistance to oscillation. */
  damper?: number;
  /** Pull the pieces together beyond this distance. */
  max_distance?: number;
  /** Push the pieces apart below this distance. */
  min_distance?: number;
  axis?: never;
  anchor?: never;
  motor_force?: never;
  motor_velocity?: never;
  motor_free_spin?: never;
} & JointCommon;

/** A hinge allows rotation around one axis, with an optional motor. */
type JointHinge = {
  type: 'Hinge';
  /** Local axis the hinge rotates around. */
  axis?: VectorInput;
  /** Local position of the hinge pivot. */
  anchor?: VectorInput;
  /** @deprecated Use the TTS spelling `break_torgue`. */
  break_torque?: number;
  /** Maximum force the motor can apply. */
  motor_force?: number;
  /** Target angular velocity of the hinge. */
  motor_velocity?: number;
  /** Allow the hinge to spin faster than the target velocity. */
  motor_free_spin?: boolean;
  spring?: never;
  damper?: never;
  max_distance?: never;
  min_distance?: never;
} & JointCommon;

/**
 * Choose a joint by `type`. Missing settings use the Joint tool defaults.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#jointto | jointTo}
 */
type JointToParameters = JointCommon | JointSpring | JointHinge;

/**
 * Force mode for `addForce` and `addTorque`. Modes 1 and 3 account for mass.
 *
 * - `1` applies continuous force.
 * - `2` applies continuous acceleration.
 * - `3` applies an impulse. This is the default.
 * - `4` changes velocity immediately.
 *
 * @see {@link https://api.tabletopsimulator.com/object/#addforce | addForce}
 * @see {@link https://api.tabletopsimulator.com/object/#addtorque | addTorque}
 */
declare type ForceType = 1 | 2 | 3 | 4;

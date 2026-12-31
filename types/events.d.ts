/**
 * Details shared by collision handlers. Coordinates are numeric tuples with x at index 0
 * in TypeScript. Use `Vector(x, y, z)` to turn a tuple into a vector with methods.
 *
 * @see {@link https://api.tabletopsimulator.com/events/#oncollisionenter | Collision data}
 */
interface TTSCollisionInfo {
  /** The other object in the collision. */
  collision_object: GObject;
  /** One coordinate tuple per contact. */
  contact_points: VectorTuple[];
  /** The relative velocity along the x, y and z axes. */
  relative_velocity: VectorTuple;
}

/**
 * Scripting button indices, bound to the number pad by default.
 * @see {@link https://api.tabletopsimulator.com/events/#onscriptingbuttondown | onScriptingButtonDown}
 */
type TTSScriptingButton = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

/**
 * All Tabletop Simulator event names. Assign handlers on `globalThis` so TTS can find them
 * on the Lua global table. A top-level function in a TypeScript module stays local.
 *
 * Use {@link TTSGlobalEvents} or {@link TTSObjectEvents} to limit suggestions to one script type.
 * Both include {@link TTSUniversalEvents}. You can define just the handlers you need.
 *
 * @example
 * ```ts
 * const events = globalThis as TTSEvents;
 * events.onLoad = (state) => log(state, 'Saved state');
 * events.onSave = () => JSON.encode({ round: 1 });
 * ```
 * @see {@link https://api.tabletopsimulator.com/events/#event-handlers | Event handlers}
 */
interface TTSEvents extends TTSGlobalEvents, TTSObjectEvents {}

/**
 * Handlers available in Global and object scripts. A handler that blocks an action
 * also stops later handlers for that occurrence.
 * @see {@link https://api.tabletopsimulator.com/events/#universal-event-handlers | Universal handlers}
 */
interface TTSUniversalEvents {
  /**
   * Reports a change to this player's blindfold. The flag gives the new state.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onBlindfold = (player, covered) => {
   *   if (!covered) player.print('You can look at the table again.');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onblindfold | onBlindfold}
   */
  onBlindfold?: (this: void, player: Player, blindfolded: boolean) => void;

  /**
   * Runs before a chat message appears. Return `false` to keep a command out of chat.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onChat = (message, sender) => {
   *   if (message !== '!turn') return;
   *   sender.print(Turns.enable && Turns.turn_color ? `${Turns.turn_color} is up.` : 'No active turn.');
   *   return false;
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onchat | onChat}
   */
  onChat?: (this: void, message: string, sender: Player) => boolean | void;

  /**
   * Receives the custom message table from the External Editor API.
   * Check fields before using them, since the sender chooses the format.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onExternalMessage = (data) => {
   *   if (typeof data.round === 'number') log(data.round, 'Editor round');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onexternalmessage | onExternalMessage}
   */
  onExternalMessage?: (this: void, data: Record<string, unknown>) => void;

  /**
   * Runs once per physics tick. Use `Time.fixed_delta_time` to measure simulation time.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * let elapsed = 0;
   * events.onFixedUpdate = () => {
   *   if (Turns.enable) elapsed += Time.fixed_delta_time;
   * };
   * events.onSave = () => JSON.encode({ elapsed });
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onfixedupdate | onFixedUpdate}
   */
  onFixedUpdate?: (this: void) => void;

  /**
   * Restores this script after loading or rewinding. The state is the string returned by
   * `onSave`, or an empty string on the first load. An object also loads when it leaves a container.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onLoad = (state) => {
   *   if (state === '') return;
   *   const saved = JSON.decode(state);
   *   if (typeof saved?.round === 'number') log(saved.round, 'Restored round');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onload | onLoad}
   */
  onLoad?: (this: void, script_state: string) => void;

  /**
   * Reports the start of a collision with an object registered through `registerCollisions`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerCollisions();
   * events.onObjectCollisionEnter = (target, hit) => {
   *   log(hit.collision_object.getGUID(), target.getName());
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectcollisionenter | onObjectCollisionEnter}
   */
  onObjectCollisionEnter?: (
    this: void,
    registered_object: GObject,
    collision_info: TTSCollisionInfo
  ) => void;

  /**
   * Reports the end of a collision with a registered object. Read the separating velocity
   * from `relative_velocity`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerCollisions();
   * events.onObjectCollisionExit = (target, hit) => {
   *   const [, vertical] = hit.relative_velocity;
   *   log(vertical, target.getName());
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectcollisionexit | onObjectCollisionExit}
   */
  onObjectCollisionExit?: (
    this: void,
    registered_object: GObject,
    collision_info: TTSCollisionInfo
  ) => void;

  /**
   * Runs every frame of a collision when the object opted in with `registerCollisions(true)`.
   * Keep the handler short.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerCollisions(true);
   * let lastContact = 0;
   * events.onObjectCollisionStay = () => {
   *   lastContact = Time.frame_count;
   * };
   * events.onObjectCollisionExit = () => log(lastContact, 'Last frame in contact');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectcollisionstay | onObjectCollisionStay}
   */
  onObjectCollisionStay?: (
    this: void,
    registered_object: GObject,
    collision_info: TTSCollisionInfo
  ) => void;

  /**
   * Runs just before the object's own `onDestroy`. Read the GUID now while the reference is valid.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectDestroy = (piece) => {
   *   const id = piece.getGUID();
   *   Wait.frames(() => log(id, 'Removed'));
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectdestroy | onObjectDestroy}
   */
  onObjectDestroy?: (this: void, object: GObject) => void;

  /**
   * Reports who released a piece. The piece may still be moving.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectDrop = (color, piece) => {
   *   if (piece.hasTag('Marker')) log(piece.getPosition(), color);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectdrop | onObjectDrop}
   */
  onObjectDrop?: (this: void, player_color: PlayerColor, object: GObject) => void;

  /**
   * Reports an object entering a container, including a card joining a deck.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectEnterContainer = (container, piece) => {
   *   if (container.hasTag('Discard')) log(piece.getGUID(), 'Discarded');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectentercontainer | onObjectEnterContainer}
   */
  onObjectEnterContainer?: (this: void, container: GObject, object: GObject) => void;

  /**
   * Reports entry into a scripting zone in older scripts.
   *
   * @deprecated Use `onObjectEnterZone` instead.
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectEnterScriptingZone = (zone, piece) => log(piece.getGUID(), zone.getName());
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectenterscriptingzone | onObjectEnterScriptingZone}
   */
  onObjectEnterScriptingZone?: (this: void, zone: GObject, object: GObject) => void;

  /**
   * Reports entry into a zone. Incompatible tags can keep an object out of a zone.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectEnterZone = (zone, piece) => {
   *   if (zone.hasTag('Finish')) printToAll(`${piece.getName()} reached the finish.`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectenterzone | onObjectEnterZone}
   */
  onObjectEnterZone?: (this: void, zone: GObject, object: GObject) => void;

  /**
   * Receives the impulse applied when a player flicks a piece.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectFlick = (piece, color, impulse) => {
   *   if (piece.hasTag('Puck')) log(impulse.magnitude(), color);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectflick | onObjectFlick}
   */
  onObjectFlick?: (this: void, object: GObject, player_color: PlayerColor, impulse: Vector) => void;

  /**
   * Tracks changes under a player's pointer. Moving off an object passes `undefined`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectHover = (color, piece) => {
   *   if (color === 'White') log(piece?.getName() ?? 'No object', 'Pointer');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjecthover | onObjectHover}
   */
  onObjectHover?: (this: void, player_color: PlayerColor, object: GObject | undefined) => void;

  /**
   * Identifies the container first and the object taken from it second.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectLeaveContainer = (bag, piece) => {
   *   if (bag.hasTag('Supply')) piece.addTag('In play');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectleavecontainer | onObjectLeaveContainer}
   */
  onObjectLeaveContainer?: (this: void, container: GObject, object: GObject) => void;

  /**
   * Reports departure from a scripting zone in older scripts.
   *
   * @deprecated Use `onObjectLeaveZone` instead.
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectLeaveScriptingZone = (zone, piece) => log(piece.getGUID(), zone.getName());
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectleavescriptingzone | onObjectLeaveScriptingZone}
   */
  onObjectLeaveScriptingZone?: (this: void, zone: GObject, object: GObject) => void;

  /**
   * Reports which object left a zone.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectLeaveZone = (zone, piece) => {
   *   if (zone.hasTag('Shop')) piece.removeTag('For sale');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectleavezone | onObjectLeaveZone}
   */
  onObjectLeaveZone?: (this: void, zone: GObject, object: GObject) => void;

  /**
   * Reports the selected loop on an AssetBundle or Assembly. Indices start at 0 and `-1` means off.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectLoopingEffect = (piece, index) => {
   *   if (index === -1) log(piece.getName(), 'Loop stopped');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectloopingeffect | onObjectLoopingEffect}
   */
  onObjectLoopingEffect?: (this: void, object: GObject, index: number) => void;

  /**
   * Reports a page turn in a Custom PDF. Read the new page through its `Book` behavior.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectPageChange = (pdf) => {
   *   if (pdf.Book) log(pdf.Book.getPage(true), pdf.getName());
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectpagechange | onObjectPageChange}
   */
  onObjectPageChange?: (this: void, object: GObject) => void;

  /**
   * Reports which player peeked at an object.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectPeek = (card, color) => {
   *   if (card.hasTag('Secret')) log(color, 'Peeked at a secret card');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectpeek | onObjectPeek}
   */
  onObjectPeek?: (this: void, object: GObject, player_color: PlayerColor) => void;

  /**
   * Receives the player's color followed by the object they picked up.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectPickUp = (color, piece) => {
   *   if (piece.hasTag('Flag')) printToAll(`${color} picked up the flag.`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectpickup | onObjectPickUp}
   */
  onObjectPickUp?: (this: void, player_color: PlayerColor, object: GObject) => void;

  /**
   * Reports a shuffle or roll. Wait for a die to settle before reading its result.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectRandomize = (piece, color) => {
   *   if (piece.type === 'Deck') printToAll(`${color} shuffled the deck.`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectrandomize | onObjectRandomize}
   */
  onObjectRandomize?: (this: void, object: GObject, player_color: PlayerColor) => void;

  /**
   * Reports a player's rotation command. The target spin and flip precede the color,
   * then the old angles follow in degrees. Physics alone won't trigger this event.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectRotate = (piece, spin, flip, color, oldSpin, oldFlip) => {
   *   if (spin === oldSpin && flip !== oldFlip) log(piece.getGUID(), `${color} flipped`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectrotate | onObjectRotate}
   */
  onObjectRotate?: (
    this: void,
    object: GObject,
    spin: number,
    flip: number,
    player_color: PlayerColor,
    old_spin: number,
    old_flip: number
  ) => void;

  /**
   * Reports when a player closes a container search.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectSearchEnd = (bag, color) => {
   *   if (bag.hasTag('Supply')) log(color, 'Finished searching supplies');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectsearchend | onObjectSearchEnd}
   */
  onObjectSearchEnd?: (this: void, object: GObject, player_color: PlayerColor) => void;

  /**
   * Reports when a player starts searching a container.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectSearchStart = (bag, color) => {
   *   if (bag.hasTag('Supply')) log(color, 'Searching supplies');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectsearchstart | onObjectSearchStart}
   */
  onObjectSearchStart?: (this: void, object: GObject, player_color: PlayerColor) => void;

  /**
   * Runs when a new object appears on the table.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectSpawn = (piece) => {
   *   if (piece.type === 'Dice') log(piece.getGUID(), 'New die');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectspawn | onObjectSpawn}
   */
  onObjectSpawn?: (this: void, object: GObject) => void;

  /**
   * Receives the replacement object and the GUID of the state it replaced.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectStateChange = (piece, oldGuid) => {
   *   log(piece.getGUID(), `Replaces ${oldGuid}`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectstatechange | onObjectStateChange}
   */
  onObjectStateChange?: (this: void, object: GObject, old_state_guid: string) => void;

  /**
   * Reports a one-shot effect on an AssetBundle or Assembly. The index identifies the trigger.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onObjectTriggerEffect = (piece, index) => {
   *   const effect = piece.Effects?.getTriggerEffects()?.find((entry) => entry.index === index);
   *   if (effect) log(effect.name, piece.getName());
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjecttriggereffect | onObjectTriggerEffect}
   */
  onObjectTriggerEffect?: (this: void, object: GObject, index: number) => void;

  /**
   * Runs before a player acts on the targets. Compare the action with `Player.Action`
   * and return `false` to block the default behavior.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerAction = (player, action, targets) => {
   *   if (action === Player.Action.Delete && !player.admin) {
   *     return !targets.some((piece) => piece.hasTag('Board'));
   *   }
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayeraction | onPlayerAction}
   */
  onPlayerAction?: (
    this: void,
    player: Player,
    action: PlayerAction,
    targets: GObject[]
  ) => boolean | void;

  /**
   * Reports the new color when a player chooses a seat. Disconnecting also reports Grey,
   * which can represent multiple spectators.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerChangeColor = (color) => {
   *   if (color !== 'Grey') Player[color].print(`You are playing as ${color}.`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerchangecolor | onPlayerChangeColor}
   */
  onPlayerChangeColor?: (this: void, player_color: PlayerColor) => void;

  /**
   * Reports the new team. Leaving a team sends an empty string, while `player.team` uses `'None'`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerChangeTeam = (color, team) => {
   *   printToAll(team === '' ? `${color} left their team.` : `${color} joined ${team}.`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerchangeteam | onPlayerChangeTeam}
   */
  onPlayerChangeTeam?: (
    this: void,
    player_color: PlayerColor,
    team: Exclude<Team, 'None'> | ''
  ) => void;

  /**
   * Reports when a player starts or stops typing in chat.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerChatTyping = (player, typing) => {
   *   if (typing && player.host) log('The host is typing.');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerchattyping | onPlayerChatTyping}
   */
  onPlayerChatTyping?: (this: void, player: Player, typing: boolean) => void;

  /**
   * Receives the player who just joined the game. They may still be a spectator.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerConnect = (player) => player.print('Choose a seat to join the next round.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerconnect | onPlayerConnect}
   */
  onPlayerConnect?: (this: void, player: Player) => void;

  /**
   * Receives the departing player. Use the player instance to distinguish spectators.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerDisconnect = (player) => {
   *   if (player.steam_name) printToAll(`${player.steam_name} left the game.`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerdisconnect | onPlayerDisconnect}
   */
  onPlayerDisconnect?: (this: void, player: Player) => void;

  /**
   * Matches a hand selection to its prompt by label. `was_confirmed` is false if the player
   * canceled a `chooseInHandOrCancel` prompt.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerHandChoice = (color, label, cards, confirmed) => {
   *   if (label === 'draft' && confirmed) log(cards.length, color);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerhandchoice | onPlayerHandChoice}
   */
  onPlayerHandChoice?: PlayerHandChoiceCallback;

  /**
   * Reports the ping's world position. The last argument is `undefined` over empty space.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerPing = (player, position, piece) => {
   *   if (piece) player.print(piece.getName());
   *   else log(position, player.color);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerping | onPlayerPing}
   */
  onPlayerPing?: (
    this: void,
    player: Player,
    position: Vector,
    object: GObject | undefined
  ) => void;

  /**
   * Runs when a turn starts with Turns enabled. The first turn has no previous player.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onPlayerTurn = (player, previous) => {
   *   if (previous) previous.print('Your turn has ended.');
   *   player.broadcast('Your turn!');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onplayerturn | onPlayerTurn}
   */
  onPlayerTurn?: (this: void, player: Player, previous_player: Player | undefined) => void;

  /**
   * Returns the string passed to `onLoad` after a save or rewind. TTS also saves an object's
   * script state as it enters a container. Store GUIDs for object references.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onSave = () => JSON.encode({ seats: getSeatedPlayers() });
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onsave | onSave}
   */
  onSave?: (this: void) => string;

  /**
   * Reports a scripting button press. TTS numbers the buttons from 1 through 10.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onScriptingButtonDown = (index, color) => {
   *   if (index === 1 && color !== 'Grey') Player[color].print('Choose a piece.');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onscriptingbuttondown | onScriptingButtonDown}
   */
  onScriptingButtonDown?: (
    this: void,
    index: TTSScriptingButton,
    player_color: PlayerColor
  ) => void;

  /**
   * Reports a scripting button release with the same index used for the press.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * events.onScriptingButtonUp = (index, color) => {
   *   if (index === 1 && color !== 'Grey') {
   *     log(Player[color].getHoverObject()?.getGUID() ?? 'No object', color);
   *   }
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onscriptingbuttonup | onScriptingButtonUp}
   */
  onScriptingButtonUp?: (this: void, index: TTSScriptingButton, player_color: PlayerColor) => void;

  /**
   * Runs every rendered frame. Use `Time.delta_time` for elapsed seconds between frames.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSEvents;
   * let remaining = 30;
   * events.onUpdate = () => {
   *   if (remaining <= 0) return;
   *   remaining -= Time.delta_time;
   *   if (remaining <= 0) printToAll('Time is up.');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onupdate | onUpdate}
   */
  onUpdate?: (this: void) => void;
}

/**
 * Handlers the Global script can receive. Register contacts and triggers again in `onLoad`
 * after a save loads or Global restarts.
 * @see {@link https://api.tabletopsimulator.com/events/#global-event-handlers | Global handlers}
 */
interface TTSGlobalEvents extends TTSUniversalEvents {
  /**
   * Runs on the host when a registered object first touches another solid object.
   * Register the root in `onLoad` to include contacts on its attachments.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerContacts();
   * events.onObjectContactEnter = (target, piece) => log(piece.getName(), target.getName());
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#global-event-handler-summary | onObjectContactEnter}
   */
  onObjectContactEnter?: (this: void, registered_object: GObject, other: GObject) => void;

  /**
   * Runs on the host after the last solid contact with a registered root ends.
   * Read the other object's GUID here in case its removal ended the contact.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerContacts();
   * events.onObjectContactExit = (target, piece) => log(piece.getGUID(), target.getName());
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#global-event-handler-summary | onObjectContactExit}
   */
  onObjectContactExit?: (this: void, registered_object: GObject, other: GObject) => void;

  /**
   * Runs on the host when an object enters a registered Assembly trigger. The node ID
   * identifies the collider. The path lists one-based child indices from the root.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerTriggers();
   * events.onObjectTriggerEnter = (root, piece, node, path) => {
   *   if (path.length === 0) log(piece.getGUID(), `${root.getName()} trigger ${node}`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#global-event-handler-summary | onObjectTriggerEnter}
   */
  onObjectTriggerEnter?: (
    this: void,
    registered_object: GObject,
    other: GObject,
    node_id: string,
    attachment_path: number[]
  ) => void;

  /**
   * Runs on the host when the last collider leaves a registered trigger. Removing the
   * trigger or object also ends the overlap. Read the other object's GUID here.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onLoad = () => getObjectFromGUID('a1b2c3')?.registerTriggers();
   * events.onObjectTriggerExit = (root, piece, node) => {
   *   log(piece.getGUID(), `Left ${root.getName()} trigger ${node}`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#global-event-handler-summary | onObjectTriggerExit}
   */
  onObjectTriggerExit?: (
    this: void,
    registered_object: GObject,
    other: GObject,
    node_id: string,
    attachment_path: number[]
  ) => void;

  /**
   * Checks whether an object can enter a container in older Global scripts.
   *
   * @deprecated Use `tryObjectEnterContainer` instead.
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.filterObjectEnterContainer = (bag, piece) => !bag.hasTag('Coins') || piece.hasTag('Coin');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#filterobjectentercontainer | filterObjectEnterContainer}
   */
  filterObjectEnterContainer?: (this: void, container: GObject, object: GObject) => boolean | void;

  /**
   * Returns the objects in the desired order for a layout zone. Return nothing to keep
   * its default order. Honor `reversed` when providing your own order.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onZoneGroupSort = (zone, group, reversed) => {
   *   if (!zone.hasTag('Score')) return;
   *   return group.sort((a, b) => {
   *     const difference = (a.value ?? 0) - (b.value ?? 0);
   *     return reversed ? -difference : difference;
   *   });
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onzonegroupsort | onZoneGroupSort}
   */
  onZoneGroupSort?: (
    this: void,
    zone: GObject,
    group: GObject[],
    reversed: boolean
  ) => GObject[] | void;

  /**
   * Runs before an object enters a container. Return `false` to keep it out.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.tryObjectEnterContainer = (bag, piece) => {
   *   if (bag.hasTag('Coins')) return piece.hasTag('Coin');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryobjectentercontainer | tryObjectEnterContainer}
   */
  tryObjectEnterContainer?: (this: void, container: GObject, object: GObject) => boolean | void;

  /**
   * Return `false` to prevent a shuffle, roll or other randomization.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.tryObjectRandomize = (piece, color) => {
   *   if (piece.type === 'Deck' && Turns.enable) return color === Turns.turn_color;
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryobjectrandomize | tryObjectRandomize}
   */
  tryObjectRandomize?: (this: void, object: GObject, player_color: PlayerColor) => boolean | void;

  /**
   * Runs before a player's rotation command. Compare the requested spin and flip with
   * the old angles in degrees. Return `false` to block the change.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.tryObjectRotate = (piece, spin, flip, color, oldSpin, oldFlip) => {
   *   if (piece.hasTag('Face up') && flip !== oldFlip) return false;
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryobjectrotate | tryObjectRotate}
   */
  tryObjectRotate?: (
    this: void,
    object: GObject,
    spin: number,
    flip: number,
    player_color: PlayerColor,
    old_spin: number,
    old_flip: number
  ) => boolean | void;

  /**
   * Receives the current object and the proposed state index. Return `false` to keep its state.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.tryObjectStateChange = (piece, next, color) => {
   *   if (piece.hasTag('Door') && next === 2) return color === 'Black';
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryobjectstatechange | tryObjectStateChange}
   */
  tryObjectStateChange?: (
    this: void,
    object: GObject,
    new_state_index: number,
    player_color: PlayerColor
  ) => boolean | void;

  /**
   * Runs when a player types a number over a piece. Return `true` to skip the usual
   * action, such as drawing that many cards.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSGlobalEvents;
   * events.onObjectNumberTyped = (piece, color, count, alt) => {
   *   if (piece.type === 'Deck' && !alt && count > 3) return true;
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onobjectnumbertyped | onObjectNumberTyped}
   */
  onObjectNumberTyped?: (
    this: void,
    object: GObject,
    player_color: PlayerColor,
    value: number,
    alt: boolean
  ) => boolean | void;
}

/**
 * Handlers an object script can receive. Use `self` for the object that owns the script.
 * @see {@link https://api.tabletopsimulator.com/events/#object-event-handlers | Object handlers}
 */
interface TTSObjectEvents extends TTSUniversalEvents {
  /**
   * Checks incoming objects in older container scripts.
   *
   * @deprecated Use `tryObjectEnter` instead.
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.filterObjectEnter = (piece) => piece.type === 'Card';
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryobjectenter | filterObjectEnter}
   */
  filterObjectEnter?: (this: void, object: GObject) => boolean | void;

  /**
   * Runs on the host when `self` first touches another solid object. The root receives
   * its attachments' contacts without calling `registerContacts`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onContactEnter = (piece) => {
   *   if (piece.hasTag('Ball')) self.addTag('Hit');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#object-event-handlers-summary | onContactEnter}
   */
  onContactEnter?: (this: void, other: GObject) => void;

  /**
   * Runs on the host when the last pair of solid colliders separates. If the other
   * object is disappearing, read its GUID within the handler.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onContactExit = (piece) => log(piece.getGUID(), 'Contact ended');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#object-event-handlers-summary | onContactExit}
   */
  onContactExit?: (this: void, other: GObject) => void;

  /**
   * Receives detailed contact data when another object hits `self`. Each contact point
   * is an array of three coordinates.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onCollisionEnter = (hit) => {
   *   const point = hit.contact_points[0];
   *   if (point !== undefined) log(point, hit.collision_object.getName());
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#oncollisionenter | onCollisionEnter}
   */
  onCollisionEnter?: (this: void, collision_info: TTSCollisionInfo) => void;

  /**
   * Reports the end of a collision with `self`, including the relative velocity.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onCollisionExit = (hit) => {
   *   const [x, y, z] = hit.relative_velocity;
   *   log(Vector(x, y, z).magnitude(), 'Separation speed');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#oncollisionexit | onCollisionExit}
   */
  onCollisionExit?: (this: void, collision_info: TTSCollisionInfo) => void;

  /**
   * Runs every frame while objects collide with `self`. Avoid expensive work here.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * let lastContact = 0;
   * events.onCollisionStay = (hit) => {
   *   if (hit.contact_points.length > 0) lastContact = Time.frame_count;
   * };
   * events.onCollisionExit = () => log(lastContact, 'Last frame in contact');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#oncollisionstay | onCollisionStay}
   */
  onCollisionStay?: (this: void, collision_info: TTSCollisionInfo) => void;

  /**
   * Runs after `onObjectDestroy` and before `self` becomes invalid.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onDestroy = () => log(self.getGUID(), 'Removed token');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#ondestroy | onDestroy}
   */
  onDestroy?: (this: void) => void;

  /**
   * Reports which player released `self`. The piece can still be moving.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onDrop = (color) => {
   *   self.highlightOff();
   *   log(color, 'Last holder');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#ondrop | onDrop}
   */
  onDrop?: (this: void, player_color: PlayerColor) => void;

  /**
   * Receives the player's color and the impulse applied to `self`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onFlick = (color, impulse) => log(impulse.magnitude(), `${color} flick strength`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onflick | onFlick}
   */
  onFlick?: (this: void, player_color: PlayerColor, impulse: Vector) => void;

  /**
   * Sets the order of a group in this layout zone. Return the group in your desired
   * order, or return nothing to let the zone sort it.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onGroupSort = (group, reversed) => {
   *   const ordered = group.sort((a, b) => (a.value ?? 0) - (b.value ?? 0));
   *   return reversed ? ordered.reverse() : ordered;
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#ongroupsort | onGroupSort}
   */
  onGroupSort?: (this: void, group: GObject[], reversed: boolean) => GObject[] | void;

  /**
   * Reports when a player's pointer moves onto `self`. To detect departure, use `onObjectHover`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onHover = (color) => {
   *   if (color === Turns.turn_color && Turns.enable) self.highlightOn('Yellow', 1);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onhover | onHover}
   */
  onHover?: (this: void, player_color: PlayerColor) => void;

  /**
   * Receives the number typed over `self` and whether Alt was down. Return `true` to
   * skip the default action.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onNumberTyped = (color, value, alt) => {
   *   if (!alt) return;
   *   self.setValue(value);
   *   return true;
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onnumbertyped | onNumberTyped}
   */
  onNumberTyped?: (
    this: void,
    player_color: PlayerColor,
    value: number,
    alt: boolean
  ) => boolean | void;

  /**
   * Runs after this Custom PDF turns a page. Read the page number from `self.Book`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onPageChange = () => {
   *   if (self.Book) log(self.Book.getPage(true), 'Printed page');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onpagechange | onPageChange}
   */
  onPageChange?: (this: void) => void;

  /**
   * Reports the color of the player who peeked at `self`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onPeek = (color) => {
   *   if (color !== 'Grey') Player[color].print('Keep this card secret.');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onpeek | onPeek}
   */
  onPeek?: (this: void, player_color: PlayerColor) => void;

  /**
   * Reports the color of the player who picked up `self`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onPickUp = (color) => self.highlightOn(color, 2);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onpickup | onPickUp}
   */
  onPickUp?: (this: void, player_color: PlayerColor) => void;

  /**
   * Reports when a player randomizes `self`. A rolling die can still be moving.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onRandomize = (color) => {
   *   if (self.type === 'Deck') log(color, 'Last shuffle');
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onrandomize | onRandomize}
   */
  onRandomize?: (this: void, player_color: PlayerColor) => void;

  /**
   * Receives a player's target angles and the old angles in degrees. A collision
   * that spins the piece won't fire this handler.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onRotate = (spin, flip, color, oldSpin) => {
   *   if (spin !== oldSpin) log(spin, `${color} turned this piece`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onrotate | onRotate}
   */
  onRotate?: (
    this: void,
    spin: number,
    flip: number,
    player_color: PlayerColor,
    old_spin: number,
    old_flip: number
  ) => void;

  /**
   * Runs when the player closes this container's search window.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onSearchEnd = (color) => log(self.getQuantity(), `Left after ${color} searched`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onsearchend | onSearchEnd}
   */
  onSearchEnd?: (this: void, player_color: PlayerColor) => void;

  /**
   * Runs when the player opens this container's search window.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onSearchStart = (color) => log(self.getQuantity(), `Before ${color} searched`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onsearchstart | onSearchStart}
   */
  onSearchStart?: (this: void, player_color: PlayerColor) => void;

  /**
   * Runs on the new state of `self`. The argument is the old state's GUID.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onStateChange = (oldGuid) => log(self.getGUID(), `New state of ${oldGuid}`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#onstatechange | onStateChange}
   */
  onStateChange?: (this: void, old_state_guid: string) => void;

  /**
   * Return `false` to reject a piece before it enters this container.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.tryObjectEnter = (piece) => piece.hasTag('Treasure');
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryobjectenter | tryObjectEnter}
   */
  tryObjectEnter?: (this: void, object: GObject) => boolean | void;

  /**
   * Return `false` to block a player's attempt to shuffle or roll `self`.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.tryRandomize = (color) => !Turns.enable || color === Turns.turn_color;
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryrandomize | tryRandomize}
   */
  tryRandomize?: (this: void, player_color: PlayerColor) => boolean | void;

  /**
   * Runs once per object entering an Assembly trigger on this root or an attachment.
   * The path holds one-based child indices. An empty path points to the root itself.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onTriggerEnter = (piece, node, path) => {
   *   if (path.length === 0) log(piece.getGUID(), `Entered root trigger ${node}`);
   * };
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#object-event-handlers-summary | onTriggerEnter}
   */
  onTriggerEnter?: (this: void, other: GObject, node_id: string, attachment_path: number[]) => void;

  /**
   * Receives the requested spin and flip in degrees before the player rotates `self`.
   * Return `false` to block that rotation.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.tryRotate = (spin, flip, color, oldSpin, oldFlip) => flip === oldFlip;
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#tryrotate | tryRotate}
   */
  tryRotate?: (
    this: void,
    spin: number,
    flip: number,
    player_color: PlayerColor,
    old_spin: number,
    old_flip: number
  ) => boolean | void;

  /**
   * Reports the last collider leaving this trigger. Removal can also cause an exit,
   * so capture the other object's GUID before returning.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.onTriggerExit = (piece, node) => log(piece.getGUID(), `Left trigger ${node}`);
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#object-event-handlers-summary | onTriggerExit}
   */
  onTriggerExit?: (this: void, other: GObject, node_id: string, attachment_path: number[]) => void;

  /**
   * Return `false` to keep `self` in its current state. The first argument is the requested index.
   *
   * @example
   * ```ts
   * const events = globalThis as TTSObjectEvents;
   * events.tryStateChange = (next, color) => next !== 2 || color === 'Black';
   * ```
   * @see {@link https://api.tabletopsimulator.com/events/#trystatechange | tryStateChange}
   */
  tryStateChange?: (
    this: void,
    new_state_index: number,
    player_color: PlayerColor
  ) => boolean | void;
}

function registerGlobalHandlers(this: void) {
  const events = globalThis as TTSGlobalEvents;
  let round = 1;
  events.onLoad = (state) => {
    if (state !== '') round = JSON.decode(state).round;
  };
  events.onSave = () => JSON.encode({ round });
  events.onPlayerTurn = (player, previous) => {
    if (previous) previous.print('Your turn has ended.');
    player.broadcast('Your turn!');
  };
  events.onPlayerAction = (player, action, targets) => {
    if (action === Player.Action.Delete && !player.admin) {
      return !targets.some((piece) => piece.hasTag('Board'));
    }
  };
  events.onPlayerHandChoice = (color, label, cards, confirmed) => {
    if (confirmed && label === 'draft') log(cards[0]?.getGUID(), color);
  };
  events.onPlayerChangeTeam = (color, team) => {
    const current: Team = team === '' ? 'None' : team;
    log(current, color);
  };
  events.onObjectTriggerEnter = (root, other, node, path) => {
    const indices: number[] = path;
    log([root.getGUID(), other.getGUID(), indices], node);
  };
  events.onObjectNumberTyped = (piece, color, value, alt) =>
    piece.type === 'Deck' && !alt && value > 2;
  events.onZoneGroupSort = (zone, group, reversed) => {
    if (!zone.hasTag('Score')) return;
    return reversed ? group.reverse() : group;
  };
}

function registerObjectHandlers(this: void) {
  const events = globalThis as TTSObjectEvents;
  events.onLoad = () => log(self.getGUID());
  events.onCollisionEnter = (hit) => {
    const [x, y, z] = hit.relative_velocity;
    const points: VectorTuple[] = hit.contact_points;
    log([x, y, z, points], hit.collision_object.getGUID());
  };
  events.onTriggerEnter = (other, node, path) => log([other.getGUID(), path], node);
  events.tryRotate = (spin, flip, color, oldSpin, oldFlip) =>
    color === 'Black' || (spin === oldSpin && flip === oldFlip);
  events.onGroupSort = () => {};
  events.tryObjectEnter = (piece) => piece.hasTag('Token');
  events.onNumberTyped = (color, value, alt) => {
    if (alt) log(value, color);
  };
}

function registerSharedHandlers(this: void) {
  const events = globalThis as typeof globalThis & TTSEvents;
  events.onObjectHover = (color, piece) => log(piece?.getName(), color);
  events.onPlayerPing = (player, position, piece) => {
    log(piece?.getGUID() ?? position.magnitude(), player.color);
  };
  events.onChat = (message, sender) => {
    if (message === '!hand') {
      sender.print(`${sender.getHandCount()} hand zones`);
      return false;
    }
  };
  events.onObjectStateChange = (piece, oldGuid) => log(piece.getGUID(), oldGuid);
  events.onObjectContactEnter = (root, other) => log(other.getGUID(), root.getGUID());
  events.onContactEnter = (other) => log(other.getGUID());
}

function invalidHandlers(
  this: void,
  events: TTSEvents,
  game: TTSGlobalEvents,
  piece: TTSObjectEvents
) {
  // @ts-expect-error TTS calls handlers without a Lua receiver.
  const receiver: ThisParameterType<NonNullable<TTSEvents['onChat']>> = self;
  // @ts-expect-error Global cannot receive an object's own drop handler.
  game.onDrop = () => {};
  // @ts-expect-error Only Global receives forwarded trigger events.
  piece.onObjectTriggerEnter = () => {};
  // @ts-expect-error TTS saves a string.
  events.onSave = () => ({ round: 1 });
  // @ts-expect-error onLoad receives a string, including on the first load.
  events.onLoad = (state: number) => {};
  // @ts-expect-error A veto is a boolean, never a message.
  events.tryRandomize = () => 'no';
  // @ts-expect-error Layout handlers return objects in order, never their names.
  events.onGroupSort = () => ['first', 'second'];
  // @ts-expect-error onObjectDrop sends the color first.
  events.onObjectDrop = (piece: GObject, color: PlayerColor) => {};
  // @ts-expect-error A collision's relative velocity is a tuple.
  events.onCollisionStay = (hit) => hit.relative_velocity.magnitude();
  // @ts-expect-error Scripting buttons start at 1.
  const button: TTSScriptingButton = 0;
  // @ts-expect-error The event sends an empty string when leaving a team.
  const noTeam: Parameters<NonNullable<TTSEvents['onPlayerChangeTeam']>>[1] = 'None';
}

type LuaReceivers = NoObjectArgument<
  ThisParameterType<typeof type | Parameters<typeof addHotkey>[1]>
>;

function callbackContracts(this: void, obj: GObject) {
  const handlers: Pick<RPGFigurine, 'onHit' | 'onAttack'> = {};
  handlers.onHit = (attacker) => log(attacker.getName());
  handlers.onAttack = (targets) => log(targets.length);
  addHotkey('Inspect', (seat, hovered) => {
    const color: PlayerColor = seat;
    sendExternalMessage({ color, kind: type(hovered) });
  });
  // @ts-expect-error External messages require a table.
  sendExternalMessage('ready');
  sendExternalMessage(['ready']);
  // @ts-expect-error A Lua function is not a message table.
  sendExternalMessage(() => 1);
  // @ts-expect-error Object references are userdata.
  sendExternalMessage(obj);
  obj.getComponent('MeshRenderer')?.set('receiveShadows', false);
  // @ts-expect-error Reading a component requires a property name.
  obj.getComponent('MeshRenderer')?.get();
  // @ts-expect-error Setting a material property requires a value.
  obj.getMaterials()[0].set('_Color');
}

function coordinateContracts(this: void, obj: GObject) {
  const numbered: ColorInput = { 1: 1, 2: 0.5, 3: 0 };
  // @ts-expect-error TTS ignores numeric keys on constructor tables.
  Color(numbered);
  Color({ g: 0.5 });
  Color.new(Color.Red);
  const position = { x: 1, y: 0, z: 2 };
  const rotation = { x: 0, y: 90, z: 0 };
  Global.setSnapPoints([{ position, rotation }]);
  obj.setSnapPoints([{ position, rotation }]);
  const point = obj.getSnapPoints()[0];
  const distance: number = point.position.x - point.position[3];
  Global.getSnapPoints()[0].rotation.copy();
  obj.createButton({ click_function: 'pick', position, rotation });
  obj.createInput({ input_function: 'edit', position, rotation });
  obj.getButtons()?.[0].position.copy();
  obj.getInputs()?.[0].rotation.copy();
  obj.setVectorLines([{ points: [position], color: { r: 1, g: 0, b: 0 } }]);
  const tint = obj.getVectorLines()?.[0].color;
  if (tint) {
    const red: number = tint.r * tint[4];
    tint.toHex();
  }
}

function gameContracts(this: void, obj: GObject) {
  spawnObject({ type: 'Arms Coin 2' });
  spawnObject({ type: 'Moons Square Ace' });
  spawnObject({ type: 'MP3_Player' });
  // @ts-expect-error A piecepack has no number six.
  spawnObject({ type: 'Suns Coin 6' });
  const table: TableNames = Tables.getTable();
  Tables.setTable('Poker');
  const rounded: 3 = ShapeSimpleType.SquareRectangleRounded;
  const tile: CustomTile = { image: 'tile.png', type: rounded };
  const paused = MusicPlayer.player_status === 'Pause';
  Player.White.print('Ready', 'Green');
  Player.White.broadcast('Go', 'Mint');
  // @ts-expect-error Nobody has no built-in tint.
  Player.White.print('Wait', 'Nobody');
  // @ts-expect-error Use setName to change the displayed name.
  obj.name = 'Pawn';
  // @ts-expect-error TTS tracks whether the object is still spawning.
  obj.spawning = false;
  const request = WebRequest.custom('https://example.com/score', 'PATCH', true, '{}', {});
  // @ts-expect-error The response belongs to the request.
  request.response_code = 200;
  // @ts-expect-error Only TTS marks a request complete.
  request.is_done = true;
}

function dataContracts(this: void, owner: GObject, save: string) {
  const state = JSON.decode<{ round: number }>(save);
  if (state) Global.setVar('round', state.round);
  // @ts-expect-error The saved state has no turns field.
  log(state?.turns);
  const scores = owner.getTable<{ White: number }>('scores');
  // @ts-expect-error This table only has a White score.
  log(scores?.Blue);
  // @ts-expect-error A number isn't a Lua table.
  owner.getTable<number>('round');
  const round = Global.getVar<number>('round');
  // @ts-expect-error The round number isn't a string.
  const text: string | undefined = round;
  const ok = owner.call<boolean>('tryMove');
  // @ts-expect-error This function returns a boolean.
  const count: number | undefined = ok;
}

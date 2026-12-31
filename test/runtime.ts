function runtimeTypes(this: void, obj: GObject, player: Player, request: WebRequest) {
  const vec = Vector(1, 2, 3);
  const [x, y, z] = vec.heading();
  const axis: number = Vector.heading(vec, 'z');
  const inverse: Vector = Vector.reciprocal(vec.setAt(1, 4));
  const color: Color = Color.fromHex('FF9900');
  color.set(1, 0, 0);
  // @ts-expect-error The setter returns no value.
  color.set(1, 0, 0).toHex();
  obj.createButton({ click_function: 'pick', function_owner: Global });
  // @ts-expect-error The owner must be Global or a TTS object.
  obj.createButton({ click_function: 'pick', function_owner: 4 });
  player.showInputDialog(() => {});
  player.showMemoDialog(() => {});
  player.showColorDialog(() => {});
  const action: PlayerAction = Player.Action.RevealHand;
  // @ts-expect-error Player.Action maps names to codes in one direction.
  Player.Action[15] = 'RevealHand';
  player.showOptionsDialog('Pick a color', ['Red', 'Blue'], (text, index, seat) => {});
  const frame: number = Time.frame_count;
  // @ts-expect-error TTS owns the clock.
  Time.fixed_time = 1;
  request.dispose();
  const kinds: (BuiltInObjectType | CustomObjectType)[] = ['HandTrigger', 'rpg_WARRIOR', 'Custom_PDF'];
  // @ts-expect-error The hand zone label is not a spawn name.
  const label: BuiltInObjectType = 'Hand';
  // @ts-expect-error This spelling fails at spawn time.
  const typo: BuiltInObjectType = 'rpg_WARRIRO';
  // @ts-expect-error Use the behavior on a spawned object.
  Counter.getValue();
  obj.LayoutZone?.layout();
  // @ts-expect-error LayoutZone is an object behavior.
  LayoutZone.layout();
  const values = obj.getRotationValues();
  if (values.length) values[0].rotation.copy();
  const joined: boolean = obj.jointTo(self, { type: 'Fixed', break_torgue: 5 });
  // @ts-expect-error Disconnecting has no boolean result.
  const disconnected: boolean = obj.jointTo();
  const joint = obj.getJoints()[0];
  if (joint) joint.connected_anchor.copy();
}

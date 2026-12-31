function handSelectionTest(this: void) {
  const players: PlayerColor[] = chooseInHand('draft', 1, 3, 'Pick up to three cards');
  chooseInHandOrCancel('trade', 1, 1, 'Pick a card', ['Navy']);
  const chosen: PlayerHandChoiceCallback = (color, label, cards, confirmed) => {
    if (confirmed && label === 'draft') cards[0].deal(1, color);
  };
  const label: string | undefined = currentChooseInHand('Navy');
  const cleared: PlayerColor[] = clearChooseInHand(players);
  // @ts-expect-error The final argument lists players. TTS sends the result to onPlayerHandChoice.
  chooseInHand('draft', 1, 3, 'Pick up to three cards', chosen);
  storeRewindState((success, stored) => {
    const saved: boolean = success && stored;
    allowRewindStore();
  }, true);
}

function contextMenuTest(this: void, obj: GObject) {
  addContextMenuItem('Roll', () => {}, false, false, 'dice-6');
  addContextMenuItem({
    label: 'Move',
    require_table: true,
    children: [{ label: 'Place', callback: (color, position) => obj.setPosition(position) }],
  });
  obj.addContextMenuItem('Roll', () => {}, false, 'dice-6');
  obj.addContextMenuItem({
    label: 'Card',
    children: [{ label: 'Deal', callback: (color, position, card) => card.deal(1, color) }],
  });
  const children: [ContextMenuEntry<GlobalContextMenuCallback>] = [
    { label: 'A', callback: () => {} },
  ];
  addContextMenuItem({ label: 'Menu', children });
  // @ts-expect-error An entry cannot be both an action and a submenu.
  addContextMenuItem({ label: 'Invalid', callback: () => {}, children });
  // @ts-expect-error A submenu needs at least one entry.
  obj.addContextMenuItem({ label: 'Invalid', children: [] });
  // @ts-expect-error Only actions have check marks.
  addContextMenuItem({ label: 'Invalid', checked: true, children });
  // @ts-expect-error Only global actions can require a surface.
  obj.addContextMenuItem({ label: 'Invalid', callback: () => {}, require_table: true });
}

function objectDataTest(this: void, obj: GObject, deck: GObject) {
  const attachments: ObjectData[] = obj.getAttachments();
  const players: PlayerColor[] = obj.getSelectingPlayers();
  spawnObjectData({ data: obj.getData() });
  const input = obj.getInputs()?.[0];
  if (input) obj.editInput({ index: input.index, value: input.value });
  const button = obj.getButtons()?.[0];
  obj.editButton({ index: 0, use_player_theme: true });
  obj.createInput({ input_function: 'onChange', color: 'Navy', font_color: { r: 1, g: 1, b: 1 } });
  if (button) obj.removeButton(button.index);
  obj.highlightOn({ r: 1, g: 0, b: 0 }, 3, players);
  obj.highlightOn('Red', players);
  obj.highlightOff(players);
  obj.getObjects(true);
  obj.jointTo();
  deck.putObject(obj, 0);
  deck.deal(1, 'Navy', 1, true);
  // @ts-expect-error The bottom-card flag is boolean.
  deck.deal(1, 'Navy', 1, 1);
  // @ts-expect-error An input has an input_function. Only a button has a click_function.
  if (input) input.click_function;
}

function customShapeTest(this: void) {
  const sideways: CustomCard = { face: 'front', back: 'back', sideways: true };
  const figure: CustomFigurine = { image: 'front', image_scalar: 1.5 };
  // @ts-expect-error The saved flag is a boolean.
  const invalidCard: CustomCard = { face: 'front', back: 'back', sideways: 'true' };
}

// TSTL needs these methods to compile to obj.fn(), without an implicit object argument.
type NoObjectArgument<T extends void> = T;
type ObjectGetterReceivers = NoObjectArgument<
  ThisParameterType<GObject['getAttachments' | 'getData' | 'getSelectingPlayers']>
>;

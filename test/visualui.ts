function visualUIDocumentTest(this: void) {
  if (Global.VisualUI.loading) return;
  VisualUI.setDocument(
    {
      format: 'tts-ui',
      version: 1,
      id: 'score',
      root: 'points',
      nodes: { points: { component: 'tts.text', props: { text: '0' } } },
    },
    { space: 'screen-fit', anchor: 'top-right' }
  );
  const [json, placement] = VisualUI.getDocument({ runtime: true });
  const width: number | undefined = placement.width;
  self.VisualUI.setDocument(json, { space: 'object', position: [0, 1, 0], units_per_pixel: 0.005 });
  self.VisualUI.edit([
    { op: 'placement', name: 'width', value: 500 },
    { op: 'style', id: 'points', name: 'transition', value: 0.2 },
    { op: 'restore', target: 'property', id: 'points', name: 'text' },
  ]);
}

function visualUIEventTest(this: void, player: Player, event: VisualUIEvent) {
  const seat = { player_color: player.color };
  if (event.event === 'activate-secondary') {
    const rightButton: 1 = event.value;
    VisualUI.scrollTo('details', 0, 0, seat);
  }
  VisualUI.setItems('stock', [{ key: 'sword', name: 'Sword' }], seat);
  const rows: VisualUIRow[] = VisualUI.getItems('stock', seat);
  const shown: boolean = VisualUI.show('stock', { player_color: 'Grey' });

  // @ts-expect-error Rows need a string key.
  VisualUI.setItems('stock', [{ key: 1 }]);
  // @ts-expect-error Seat names must match TTS colors.
  VisualUI.hide('stock', { player_color: 'Blu' });
  // @ts-expect-error Nobody cannot view a document.
  VisualUI.scrollTo('stock', 0, 0, { player_color: 'Nobody' });
  // @ts-expect-error Object placement uses Lua option names.
  VisualUI.setDocument('{}', { unitsPerPixel: 1 });
  // @ts-expect-error The XML API is separate.
  VisualUI.setXml('<Panel />');
  // @ts-expect-error Restore takes no value.
  VisualUI.edit([{ op: 'restore', target: 'appearance', value: {} }]);
  // @ts-expect-error Restoring a property requires a control and property name.
  VisualUI.edit([{ op: 'restore', target: 'property' }]);
  // @ts-expect-error The width must be a number.
  VisualUI.edit([{ op: 'placement', name: 'width', value: 'top-left' }]);
}

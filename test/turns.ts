function turnOrderTest(this: void) {
  const order: PlayerColor[] = Turns.getTurnOrder();
  const ended: boolean = Turns.endTurn();
}

function collectTest(this: void) {
  const responses = Wait.collect<'White' | 'Navy', [number, boolean]>(
    ['White', 'Navy'],
    (results) => {
      const score: number | undefined = results.White;
    },
    (score, ready) => {
      const submitted: number = score;
      const confirmed: boolean = ready;
    },
    (reason, id, score) => {
      const duplicate = reason === Wait.COLLECT_DUPLICATE;
    }
  );
  responses.add('White', 3, true);
  responses.reset();
  // @ts-expect-error Only the expected IDs may respond.
  responses.add('Red', 3, true);
  // @ts-expect-error The response must include the ready flag.
  responses.add('Navy', 3);
}

function collectByObjectTest(this: void, card: GObject) {
  const choices = Wait.collect<GObject, [boolean]>([card], (results) => {
    const chosen: boolean | undefined = results.get(card);
  });
  choices.add(card, true);
}

function cutTest(this: void, deck: GObject, count?: number) {
  const result: boolean | [GObject, GObject] | undefined = deck.cut(count);
  const success: boolean = deck.cut();
  const piles = deck.cut(3);
  if (piles) {
    const [lower, upper]: [GObject, GObject] = piles;
    // @ts-expect-error A successful cut always returns two piles.
    piles[2];
  }
  // @ts-expect-error A cut without a count returns a boolean.
  const decks: GObject[] = deck.cut();
}

function tokenTest(this: void, front: string, back: string) {
  const token: CustomToken = { image: front, image_secondary: back };
  const alias: CustomToken = { image: front, image_bottom: back };
  // @ts-expect-error A back image alone cannot define a token.
  const missingFront: CustomToken = { image_secondary: back };
}

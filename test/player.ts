function seatTest(this: void) {
  const seats: PlayerSeatColor[] = ['Navy', 'Pine', 'Mint', 'Tan', 'Sky', 'Plum'];
  for (const seat of seats) {
    const player: Player = Player[seat];
  }
  const gm: Player = Player.Black;
  for (const color of getSeatedPlayers()) {
    const seated: Player = Player[color];
  }
  for (const color of Player.getColors()) {
    const viewers: Player[] = color === 'Grey' ? Player.getSpectators() : [Player[color]];
  }
  const plum: Color = Color.fromString('plum');
}

function invalidSeatTest(this: void) {
  // @ts-expect-error Seat names are still checked.
  Player.Plumm;
  // @ts-expect-error Grey can have several spectators.
  Player.Grey;
  // @ts-expect-error Nobody has no player instance.
  Player.Nobody;
  // @ts-expect-error Spectators do not occupy a player seat.
  const spectator: PlayerSeatColor = 'Grey';
  // @ts-expect-error The Game Master has a separate role.
  const gm: PlayerSeatColor = 'Black';
}

function playerMediumTest(this: void, player: Player) {
  const medium: PlayerMedium | undefined = player.medium;
  if (medium === undefined) return 'empty';
  if (medium === Player.Medium.Desktop) return 'desktop';
  if (medium === Player.Medium.VR) return 'vr';
}

function readOnlyMediumTest(this: void, player: Player) {
  // @ts-expect-error Only the game sets a player's medium.
  player.medium = Player.Medium.VR;
  // @ts-expect-error The medium constants are read-only.
  Player.Medium.Desktop = 0;
  // @ts-expect-error Only known media are valid.
  const invalid: PlayerMedium = 2;
}

function handStashTest(this: void, player: Player) {
  const stashed: boolean = player.getHandObjects()[0].moveToHandStash();
  const hasStash: boolean = player.hasHandStash();
  const moved: boolean = player.setHandStashLocation({ x: 0, y: 0, z: 1 }, 2);
  const drawn: boolean = player.drawHandStash();
  // @ts-expect-error The rotation index is required.
  player.setHandStashLocation({ x: 0, y: 0, z: 1 });
}

# TypeScript declarations for Tabletop Simulator

Write a Tabletop Simulator script in TypeScript and compile it to Lua with
[TypeScriptToLua](https://typescripttolua.github.io). Hover over a method in your
editor for an example and a link to the TTS reference.

### Usage

1. Install the types and compiler in your project.

```sh
npm install --save-dev tts-types typescript typescript-to-lua
mkdir src
```

2. Create `tsconfig.json`.

```json
{
  "compilerOptions": {
    "rootDir": ".",
    "outDir": "build",
    "target": "ESNext",
    "lib": ["ESNext"],
    "strict": true,
    "types": ["tts-types"]
  },
  "tstl": {
    "luaTarget": "5.2",
    "noImplicitSelf": true,
    "luaBundle": "bundle.lua",
    "luaBundleEntry": "src/index.ts"
  }
}
```

3. Create `src/index.ts`. Replace the GUID with one from your table.

```ts
const events = globalThis as TTSGlobalEvents;

events.onLoad = () => {
  const cube = getObjectFromGUID('c1a0d1');
  if (cube) cube.setLock(true);
};

events.onPlayerTurn = (player) => {
  player.print("It's your turn.");
};
```

TTS looks up [event handlers](https://api.tabletopsimulator.com/events/) on the Lua
global table. Assigning to `events.onLoad` above puts the handler on `_G`. A top-level
function in a TypeScript module stays local. Use `TTSObjectEvents` for an object
script or `TTSEvents` for completion across both kinds of script.

4. Run `npx tstl`. Copy the contents of `build/bundle.lua` into the Global script in TTS.

### Working with the types

- `PlayerSeatColor` covers the 16 regular seats. `PlayerColor` also includes the Game Master
  and spectators. Use `Player.Black` for the Game Master and `Player.getSpectators()` for spectators.
- `self` is the current object in an object script. Lookups such as `getObjectFromGUID`
  can return `undefined`. Check the result before calling a method.
- Use `Color(1, 0.5, 0)` or `Color({ r: 1, g: 0.5, b: 0 })`. TTS silently ignores numeric
  keys passed to the color constructor. For a tuple, use `Color.new(...channels)`.
- Some newer features, including VisualUI, are documented in the game before they
  appear on the [API website](https://api.tabletopsimulator.com/). In TTS, open
  **Help > Scripting API** for the reference that matches your installation.

### Development

Run `npm ci`, then `npm test`. The tests compile each TypeScript example in the
declarations as a separate script. Run `npm run compile` to inspect the generated
Lua for the tests in `build/test`.

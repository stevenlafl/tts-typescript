# Check the types against Tabletop Simulator

Run `npm ci` in the repository with Node 18 or newer. Start TTS 2.0, enable AI Assistant Access and leave the game at the main menu. Then run

```sh
node scripts/check-api.cjs
```

The checker starts a new single-player game, runs the tests and returns to the main menu. It stops if a game is already open. It uses the CLI in `~/.tts/`. Set `TTS_CLI` to the executable path if you installed it elsewhere. Close any external editor listening on port 39998 so the checker can receive the test message. The copy and paste tests replace the in-game clipboard.

The command prints JSON to stdout. Differences go to stderr and give the command a nonzero exit code. To compare several revisions of the types with one run, save the report first. Only the first command needs TTS.

```sh
node scripts/check-api.cjs --extract > tts-api.json
node scripts/check-api.cjs --check tts-api.json
```

## Reading the report

- `catalog` records which names TTS could spawn and the behaviors each piece exposed. Names come from the installed docs, the CLI catalog, the declarations and resource names returned by TTS. Aliases count separately.
- `members` records the Lua types found on each object or global. `calls` records the arguments and results of individual calls. For example, `v:heading()` returned three numbers and `v:heading('z')` returned one.
- `coverage` lists methods with no call, methods where every call threw, and methods that returned `false` at least once. A boolean result can match the declaration even if the action failed. Check `session` for the effects that the script verified by reading the state back.
- `documentation` contains the installed reference's signatures and revision IDs. The checker compares event names with the declarations. It doesn't fire every event. `otherGlobals` includes Lua library functions and names outside the method list.

The script batches the spawn checks and waits for objects that load over several frames. It creates a solid image and a silent audio clip locally. Web requests use an invalid URL to exercise the error response without contacting a server.

A single-player run can't tell you what another player sees. It also can't confirm that a particular effect played on an empty AssetBundle. The checker samples the first element of an array and a limited number of table fields. Passing a check tells you about the inputs it tried. Methods absent from both the docs and the declarations may still be missing.

## Offline tests

Run `npm test` to check the code without TTS. Use `--types` to print the expected API or `--lua` to print the smaller probe for globals and players. The checker warns when it reads an old report and skips checks that need newer data.

# The Last Signal · Build 16.2 verification

Build 16.2 replaces the walking, running, jumping and standing animation in the C++ core (`core/MeeraPose.h`, `core/SignalMotion.h`, `core/StreetLife.h`, `core/Neighbourhood.inl` and `core/Bridge.cpp`), with small renderer changes in `src/Meera.js` and `src/Patrol.js`. Movement speeds, collisions, gameplay rules and the save format are unchanged. `game.wasm` was rebuilt with Zig 0.17.1; `software.wasm` was not rebuilt.

## Checks for the walking update

- New `tests/Gait.cpp`, run by `npm test`. It walks and runs a body at nine paces from 104 to 578 cm/s, covering every build and persona, and tracks the heel, ball and toe while they touch the ground:

  | | Old gait | New gait |
  |---|---|---|
  | Soles slide while on the ground | 15–49% of walking speed | 0.2–2.3% (the test allows 4%) |
  | Lowest point of the soles | 0.6–0.8 cm below the ground | at most 0.2 cm below |
  | Meera's steps per minute, walking / running | 204 / 235 | 174 / 203 |

- The same test checks that a stop settles into the standing pose within a second, that step length never shrinks as speed grows, and that 3,240 combinations of phase, speed, persona, jumping and landing give finite poses.
- `npm test` printed 34 passing checks, up from 33.
- In Chromium (WebGL 2, Ultra preset) at http://localhost:3000/: walked, ran and stopped along Market Lane past residents, with no errors from the game. The only console errors came from the test's simulated key presses, which lacked the element that a real key press always has.
- Compared the old and new poses side by side in a separate viewer: walking, running, stopping, standing, jumping, and the elder's walk. See the images in `docs/`.

## Limits of this pass

Frame rate was not measured. The new pose code does more arithmetic per visible person, which should be small next to drawing them. Only Chromium was tested. Turning on the spot still pivots the feet, and climbing ledges and riding keep their earlier poses. People more than about 21 m away still use the simple leg swing.

---

# The Last Signal · Build 16.1 verification

Build 16.1 changes only the browser renderer (`src/Flesh.js`, `src/Meera.js`, small hooks in `src/Display.js`, `src/Patrol.js` and `src/CoastalLight.js`, and the rebuilt `site/game.js`). The C++ core, `game.wasm`, save format and gameplay are unchanged.

## Checks for the character update

- Rebuilt `site/game.js` with the pinned esbuild 0.24.2 and three 0.171.0. Before any change, a rebuild of the Build 16 sources was byte-identical to the shipped bundle.
- `npm test` printed 33 passing checks.
- In Chromium (WebGL 2, High preset, dynamic resolution off) at http://localhost:3000/: no console errors through start-up, Meera's close-up (`V`) from the front, three-quarter and profile, a conversation with Manoj (sunlit and backlit), monsoon weather and the normal gameplay camera.
- Verified the gaze direction numerically: the eye yaw matched the camera's bearing in the head frame, and each eye converges on a close target.
- Compatibility mode (`?compat=1`) still starts and draws characters with the CPU renderer. The extra hair layers are not created there.

## Limits of this pass

Frame rate was not measured: the test browser ran in a hidden pane, which throttles timing. The new effects only add work on character pixels plus one extra draw for each nearby head of hair, but performance on a real M2 or mid-range laptop is unverified. Only Chromium was tested. The eye, ear and lip regions are placed from measurements of the seven body models, so a new body model may need its offsets checked.

---

# The Last Signal · Build 16 verification

The six stages ran in order on Linux with Zig 0.13.0, Node, esbuild, C++17 and headless Chromium. Each included `sh build-core.sh`, `npm run build`, `npm test` and a browser check at http://localhost:3215/. The launcher defaults to port 3000. The final suite printed 33 passing checks across C++, Node and WebAssembly. Each successful browser run below reported zero console errors, uncaught page errors or HTTP errors. Tests used temporary profiles.

## Checkpoints

| Stage | Native, Node and WASM checks | Chromium with WebGL disabled |
|---|---|---|
| People | 68 daily routines, dialogue, mood, intent, reactions and retained memory on hospital return | Talked to Manoj, picked a follow-up, asked a typed question, changed the weather and opened the map |
| Vehicles | Ten profiles, narrow scooter and wide truck collisions, driving, launch, ownership and saves | Approached garage, opened it, wrote and restored a slot |
| Weapons | Range and target priority, body zones, aim release, magazines, reload and cover | Selected pistol with Tab, held and released right mouse, used C and R, holstered |
| Wanted | Witnesses, pursuit and escape, roadblocks, fine, hospital and travel restrictions | Reached three stars and verified travel stayed disabled even after pressing Enter |
| Economy | Eleven job scripts with simulated arrivals, all three race cars winning and losing against two simulated opponents, single payout per win | Selected local story and delivery, loaded an old recording, boarded a GT, entered Salt sprint by phone and drove to a win |
| World | Northern highway, pumps, mill, clock, race clearance, gantry collision and save round trip | Used contacts, map, phone save and Cape Road pin, advanced a delivery, raced from ₹4,200 to ₹5,650 |

## Additional release checks

* **Saves and vehicles.** The release route loaded seven generated 80-byte recordings, visited the northern district, boarded and left the launch, bought a hatchback, restored ₹2,900, recalled the car, entered a GT, selected the radio and tested aim and pursuit. A separate browser test imported a 216-byte passenger save, confirmed “Ajith aboard” and disabled travel, then checked that the passenger indicator cleared on exiting.
* **WebGL 2.** High reached the first playable street frame at 960 × 540 in Chromium with SwiftShader. The longer gameplay tests used CPU compatibility mode.
* **Standalone HTML.** Chromium loaded the single file from a loopback server and went offline before Play. Compatibility mode started, the map opened, the quality and weather changed, and saving to slot 1 succeeded. Over a short 20-frame sample, the concurrent Linux CPU test averaged 90.75 ms per frame, roughly 11 fps.
* **Assets.** No new external assets or purchases. See site/credits.txt and site/THREE-LICENSE.txt. The static output is site/ and the root vercel.json disables install and build steps.

## Limits

There was no physical M2 Mac or mid-range laptop for testing. High at 60 fps and 4K performance are unverified. The CPU sample is specific to this test host. macOS Finder launch, direct file URLs, Vercel deployment, installed speech voices, both complete endings, all dialogue branches and long traffic sessions were not tested in this pass. Job tests use scripted inputs and fixtures. A full manual playthrough of each job remains unverified. The sprint is a single straight course. Passengers appear seated without an entry animation. The boat stays in a bounded bay. See docs/BUILD-15-TESTS.md for the previous release.

## Reproduce

With Zig 0.13.0, Node 18+ and a C++17 compiler on PATH, run the following from the project root.

```sh
npm install
sh build-core.sh
npm run build
npm test
PORT=3215 node serve.cjs
```

For the UI tests, install the Python Playwright package and set CHROME to the local Chromium executable. The default is /usr/bin/chromium. In a second terminal, from the project root, use a clean temporary directory for evidence and fixtures.

```sh
export SHOTS="$(mktemp -d)"
c++ -std=c++17 -Icore tests/RecordingPoints.cpp -o "$SHOTS/points"
"$SHOTS/points" "$SHOTS"
for stage in people vehicles weapons wanted racing finish fare
do
  python3 tests/browser.py "$stage" || exit 1
done
python3 tests/browser.py release
```

Set URL to override the local server address. The automated tests use fresh browser profiles. The native tests do not need a browser. For hardware testing, use G to select High, enable frame statistics and record the viewport, actual render size, dynamic resolution setting and sustained rates at the workshop, harbour and northern highway.

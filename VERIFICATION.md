# The Last Signal · Build 17 verification

Build 17 makes riding worth doing for its own sake: a faster motorbike with tricks and ramps, runs that pay cash, dares, a reputation, and 24 stray signals to find. The rules are in `core/Thrills.inl` and the bike in `core/SignalMotion.h`. The page side is in `src/Thrills.js`, `Signals.js`, `RideSound.js`, `Music.js`, `Dust.js` and `Gamepad.js`. `game.wasm` was rebuilt with Zig 0.17.1; `software.wasm` was not rebuilt.

## What plays differently

- The motorbike reaches 86 km/h, up from 46, and 121 at the top reputation. It speeds up and brakes harder, and turns wider at speed.
- **Shift** on the motorbike lifts the front wheel. **Space** while turning slides instead of only braking.
- Walls and vehicles met at a shallow angle scrape the bike along. A square hit still stops it.
- People leap clear of the motorbike. Hitting someone who has nowhere to go makes them stumble and costs speed and the run. Only hitting police brings trouble.
- Ten ramps stand in open ground. A save made with Meera or the bike where a ramp now stands loads with them at its foot.
- **N** works on the motorbike as well as in cars.
- Saves are the same size. Reputation, dares, best tricks and signals use slots that older saves leave at zero, so those saves start at the first rank with nothing found.

## Checks

- New `tests/Thrills.cpp`, run by `npm test`, drives the real movement code:
  - every ramp is ridden and landed without a crash, for jumps of 10 to 25 m
  - every one of the 24 signals is reached: 12 on foot, 8 by climbing, 4 by jumping
  - runs build, bank and are lost at the right moments; a close call pays and a clip does not
  - all six ranks are reachable, each one is faster, and no two dares on screen are the same
  - 56 rides straight at someone, up to 119 km/h, on the flat and in a landing zone: nobody is hit
  - the phone brings the bike to a clear spot at every stop on the map
  - saves with the bike, Meera or both in the way of each ramp still load
- `npm test` covers 37 passing checks, up from 36.
- In Chromium (WebGL 2), with the keyboard at full speed: got on, a close call, a 35 m wheelie, a paid dare, a banked run and a slide. In a stepped-clock build of the same code: jumps, the phone pages, the map, a full conversation, the radio, all 24 signals and the closing broadcast. A wheelie, a jump, the banners and a stray radio in compatibility mode. No console errors.
- Controller support was driven with a simulated standard controller: walking, riding, every trick, talking, aiming, phone and map.
- Loading was tested over a connection that cut 26 downloads off halfway. The game started. With one file that never arrives, it stops after 6 seconds with a clear message and a retry button. The single-file version from `standalone.py` starts with no downloads.
- Start-up was timed on a first visit, with every shader compiled from scratch, on the same M2:

  | From **Play game** to playing | Before | After |
  |---|---|---|
  | No network limit | 12.8 to 16.3 s | 6.3 to 6.9 s |
  | 1 MB/s connection | 44 s | 15.5 s |
  | Longest freeze | 11 to 13 s | 1.3 to 1.4 s |
  | Second visit, no network limit | 2.1 s | 1.3 s |

  Shaders now compile side by side behind the title screen instead of one at a time in the first frame. Low starts with half-size surfaces and sky, and hair, brows and lashes are WebP with exact transparency. On a slow connection play starts on each surface's average colour, and the pictures sharpen as they arrive. Compatibility mode, loading a saved game, all four picture levels and the single-file version were each started again after this change.
- Memory was compared with Build 16.3 over six laps of the town. Both level off the same way.
- Frame rate in a 1024 × 768 window at double density, on an 8 GB Apple M2:

  | Picture level | Build 16.3 standing / riding | Build 17 standing / riding |
  |---|---|---|
  | Medium | not measured | 60 / 60 |
  | High | 34 / 37 | 36 / 39 |

## Limits of this pass

No real controller was used. Sounds were checked by measuring them, not by ear. Only Chromium was tested. On an 8 GB computer, switching to Ultra on a high-density screen several times ran the browser out of graphics memory. The game now explains what happened, lets the player save, and starts one picture level lower next time.

---

# The Last Signal · Build 16.3 verification

Build 16.3 replaces the climbing and riding animation and adds getting on and off the motorbike. The poses are in `core/Riding.h`, `core/Climbing.h` and `core/Rig.h`; the timing is in `core/SignalMotion.h`. The motorbike model gained steering bars and a side stand, its exhaust moved to the right, and the scooter model was reshaped so a rider fits it. `game.wasm` was rebuilt with Zig 0.17.1; `software.wasm` was not rebuilt. The save format is unchanged.

## What plays differently

- Getting on the motorbike takes 1 to 2.2 seconds, depending on how far she has to walk round. The bike waits until she is settled. Getting off takes 0.75 seconds.
- She gets off on the left, beside the seat, when there is room.
- A climb takes about 1 second for the usual crate, up from 0.82. From more than half a metre away she steps up to the wall first.
- The motorbike leans up to 26 degrees, up from 14. Speed, steering and collisions are unchanged.

## Checks for climbing and riding

- New `tests/Riding.cpp` and `tests/Climbing.cpp`, run by `npm test`, drive the real movement code:

  | | Build 16.2 | Build 16.3 |
  |---|---|---|
  | Palms from the grips in a full turn | up to 34 cm | at most 0.02 cm |
  | Boots from the pegs | up to 14 cm | at most 0.02 cm |
  | Palms slip while holding a ledge | 59 cm | 0.00 cm |

- Riding covers 168 ways of getting on and off, from every side, distance and direction, and a route with full turns, braking, stopping and reversing. No hand, foot or hip ever jumps.
- Climbing covers 108 climbs onto ledges from 66 to 158 cm. Boots go at most 2.8 cm into the wall.
- Walking was compared joint by joint with Build 16.2 over 4,320 poses. It is the same apart from a slight forearm twist that evens out the sleeve.
- `npm test` covers 36 passing checks, up from 34.
- In Chromium (WebGL 2) at Market Lane and the Lighthouse: got on the motorbike, rode, turned both ways and stopped; climbed the sea wall; watched a scooter in traffic, hailed it and rode it. Got on the motorbike in compatibility mode. No console errors.

## Limits of this pass

Frame rate was not measured, and only Chromium was tested. The browser checks ran slowly in a background window, so timing was judged from the tests and the side-by-side clips rather than live play. Getting into cars and the auto-rickshaw is still instant, and so is getting on a scooter. Feet do not adapt to slopes or kerbs.

---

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

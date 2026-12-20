# Build 15 verification

The build machine ran Linux, Zig 0.13.0, Node 24, esbuild, a native C++17 compiler and headless Chromium. The game was served at http://localhost:3215/ during development. The player launcher defaults to port 3000.

## Six development checkpoints

Each checkpoint included sh build-core.sh, npm run build, npm test and a localhost browser run. Browser checks used a fresh profile and captured console errors, page exceptions and HTTP errors. The successful runs below reported zero such errors. Early failed runs informed the fixes listed below.

| Stage | Native and Node coverage | Chromium compatibility run |
|---|---|---|
| People | 68 named residents, routes, all nine arrival greetings, mood, intent matching, a simulated day, calls, recording and resistance | Greeted Manoj, chose dialogue, asked a typed question, left and opened the map |
| Vehicles | Ten profiles, garage access, hail, driving, launch, collisions, tape extension and integrity | Opened the garage, wrote a slot and restored it |
| Equipment | Unlock checks, magazines, finite reserves, reloading, cover, lathi and WASM selection | Opened the wheel, selected the pistol, used C and R and holstered |
| Wanted | Witness visibility, five stars, pursuit car movement, roadblock, fine, treatment and retained story stage | Triggered at least three stars with the carbine |
| Economy | Eleven payment paths, one-time completion, food, armour, clothing, ghost times and vehicle requirements | Opened local stories, accepted Ice run and advanced to delivery |
| World | Clear Cape Road centreline, pump and mill counts, scene size, northern save round trip, clock rollover | Opened phone, contacts, pins, map, saves and jobs, then advanced the delivery again |

## Release checks

- Native and WASM tests include the old After-the-reel.tls, the original 80-byte recording and the 216-byte NS01 wrapper. The JS contract tests executed the menu and interaction paths for all eleven jobs with simulated positions, fishing time, race arrival and radio dial input. Native tests checked forced entry with and without a witness, jumping and one-time ammunition drops.
- A further Chromium pass imported seven generated 80-byte files. It visited the service station and coir mills, boarded and left the launch, bought a hatchback, restored ₹2,900 from a save, requested the owned vehicle, entered and exited the GT, selected a station, used the weapon wheel and triggered a pursuit. The browser route tested entry and exit while stationary. Driving physics were exercised in the native and WASM suites.
- WebGL 2 startup and first rendered street frame passed with SwiftShader at Low and at High. High was captured at 960 × 540. The resulting image is a functional rendering check, not a performance benchmark.
- The single HTML build loaded over loopback. The test disconnected the browser from the network before pressing Play, then opened the map, changed picture settings, changed weather and saved to slot 1. The environment blocked direct file URLs. macOS Finder launch and file-origin saving remain untested.
- Earlier checks exposed a stale title-screen reference, a shared police dispatch delay, missing audio frequencies for new vehicles and an instanced WebGL mesh with unsupported facial morph data. Fixes were followed by successful reruns. UI test selectors were updated for the always-visible ammo panel.
- No external assets were purchased. New visual and musical elements are generated locally. See site/credits.txt.

## Limitations

There was no physical Mac M2, mid-range laptop or discrete GPU in this environment. High at 60 fps and 4K performance remain unverified. The concurrent Linux CPU-only offline smoke test averaged 93.25 ms per animation frame over a short sample, about 11 fps. Hardware acceleration is preferable. Speech depends on an installed local English voice. Sound quality, every dialogue branch, a full replay of both endings, prolonged mixed-traffic behaviour and full manual completion of every job were not verified. The time trial uses two ghost cars, dispatch uses local steering and the harbour has a bounded navigation area. Vercel was not deployed.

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
python3 tests/browser.py world
python3 tests/browser.py release
```

Set URL to override the local server address. The automated tests use fresh browser profiles. The native tests do not need a browser. For hardware testing, use G to select High, enable frame statistics and record the viewport, actual render size, dynamic resolution setting and sustained rates at the workshop, harbour and northern highway.

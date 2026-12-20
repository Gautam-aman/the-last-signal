# Supercars · Build 14.1 compatibility update

The game logic and save format are unchanged from Build 14. The new CPU renderer in core/Software.cpp and src/Software.js handles the same 3D scene when WebGL 2 cannot start. The title menu can also force it.

## Checks for the compatibility update

- Ran the game in Linux Chromium with WebGL and GPU acceleration disabled. Loaded Market Lane, approached the blue car, drove it, changed between the three cars while stopped, verified switching was blocked in motion, braked, exited, and opened and closed the map. No failed requests or page or console errors during this route.
- Loaded the standalone HTML over loopback and turned off networking before pressing Play. Verified both CPU mode and WebGL 2 using SwiftShader. With the CPU renderer, checked the first objective, map, picture menu, rain and saving to slot 1. A short 20-frame sample in the CPU mode took approximately 71 ms per frame. This was an environment-specific check.
- Ran npm test against the shipped WebAssembly game module.

## Limits

Direct file navigation is restricted in the test browser. Opening a downloaded HTML file in Finder and macOS performance were not tested. A standalone file may use separate save storage depending on its path and browser. Use K and Download current game for a portable backup. The CPU path has simpler lighting, water, weather, character shading, post effects and a lower resolution cap. The full campaign and all camera modes were not replayed in CPU mode.

---

## Previous Build 14 checks

# Supercars · Build 14

This release updates The Last Signal for WebGL 2. It includes the original story, mission dialogue and 80-byte save format. The three fictional cars use the existing traffic system and new driving profiles in Traffic.h. Their geometry is built by src/GrandTour.js. The prebuilt bundle and WebAssembly module are included.

## Checks

- Rebuilt C++17 with Zig 0.13.0 for WebAssembly, then compiled the browser bundle with Three.js 0.171.
- Ran `npm test` with Node. This exercises the compiled module with an older Lighthouse Point backup, slot round trip, nine greetings, dialogue pause, gunfire, reloading, police response, detention, escape on the motorcycle, punching, walking from spawn to the car, driving, braking, saving in the car, exiting and restoring on foot.
- Ran `g++ -std=c++17 -O2 -Icore tests/Traffic.cpp -o traffic-test && ./traffic-test`. Sampled 16 lane circuits against the street collision plan. Checked moving and parked starting positions, missed and landed strikes, staggering, a second hit, hailing a moving estate, switching to player control, stopping before exiting, reversing, turning, re-entry, map pause, travel and a building collision.
- Ran `g++ -std=c++17 -O2 -Icore tests/Patrol.cpp -o patrol-test && ./patrol-test` for earlier pedestrian routes, line of sight and police response at the nine map stops.
- Ran the compiled WebAssembly test in tests/supercars.cjs as part of npm test. Started from the workshop for each model, approached the GT, switched at rest, drove, checked that a moving car cannot switch, stopped, reversed, exited and restored an in-car save on foot.
- Ran tests/GrandTour.cpp with g++ using the flags above. Checked both parked and moving instances of each model, steering, changing cars and the speed limits. Measurements use full throttle or full braking on an empty straight, with 0.01 s simulation steps. These are game figures.

| Model | 0–100 km/h | Braking distance from 100 km/h | Peak speed |
| --- | ---: | ---: | ---: |
| Varuna GT | 2.78 s | 19.3 m | 216 km/h |
| Agni R | 2.66 s | 18.2 m | 198 km/h |
| Tara S | 3.20 s | 20.6 m | 180 km/h |

- Checked the Mac launcher with bash -n. Started serve.cjs on Linux and fetched all 118 site files over loopback. Checked the returned bytes and the WebAssembly MIME type.
- Ran Chromium on Linux at Medium with SwiftShader and a controlled frame clock. Advanced the compiled simulation between frames. Entered the Varuna GT, cycled through all three cars and back, took photo-mode screenshots, drove at 87 km/h, checked the moving lockout, braked and exited. No console, page or HTTP errors were observed on this route. The initial test omitted a simulated key release between two C taps. The rerun included a frame with C released.

## Limits

- This is a browser game. The driving model uses steering geometry, acceleration, speed-dependent handling and simplified collisions. Cars follow authored loops, yield and brake. They can queue at junctions. Hailing and boarding transfer control directly without a door animation. Traffic can rejoin a route beyond camera range if it stays blocked. Only the new full-sized cars are playable.
- Road vehicles and passerby reactions are temporary. Loading an in-car save places Meera on foot close to the saved location. Reset, detention, map travel and load restore the fleet. Story characters remain protected.
- Hardware frame rate, macOS launch, physical audio output and every mission or ending were not retested in this pass. The software renderer cannot measure performance on an M2. Start on Low on an 8 GB Mac.

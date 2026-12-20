<div align="center">

# 📻 The Last Signal

**Every night, Neeram forgets an hour. Only Meera remembers.**

A third-person mystery set in a monsoon-soaked town on the Indian coast, playable right in your browser.

![Version](https://img.shields.io/badge/build-14.1%20Supercars-c9a227)
![WebGL 2](https://img.shields.io/badge/WebGL-2.0-990000?logo=webgl&logoColor=white)
![WebAssembly](https://img.shields.io/badge/WebAssembly-C%2B%2B17-654FF0?logo=webassembly&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r171-000000?logo=threedotjs&logoColor=white)
![No install](https://img.shields.io/badge/install-none%20needed-2ea44f)

![Meera on Market Lane at dusk, with supercars and traffic](docs/screenshot.jpg)

</div>

## About the game

You play as **Meera**, who runs Meera Radio Works in the coastal town of **Neeram**. Every night the whole town loses an hour, and she's the only one who notices. Follow the signal through the market lanes, the waterfront and the lighthouse, question the locals and piece together what happens during the lost hour.

## What's new in Build 14.1 · Supercars

- 🏎️ **Three drivable supercars**, all original designs with arcade handling and synthesized engine sounds:

  | Model | Style | Top speed | 0–100 km/h |
  |---|---|---:|---:|
  | Varuna GT | Two-tone grand tourer | 216 km/h | 2.78 s |
  | Agni R | Winged track coupe | 198 km/h | 2.66 s |
  | Tara S | Open roadster | 180 km/h | 3.20 s |

- 🚦 **Living traffic**: 24 cars follow routes and 9 are parked. Hail a car to stop it and take the wheel.
- 🗣️ **14 roaming locals** with named roles, voiced lines (using your browser's speech voices) and captions
- 🚓 **Street encounters** with an alert level, police pursuit, detention and escape
- 🖥️ **Compatibility mode** renders the game on the CPU when WebGL 2 isn't available
- 🖼️ **Ultra / 4K preset** with 4K PBR textures, dynamic resolution and an HDR sky

The core features are still here: an open coastal town, the motorbike, the story missions, live monsoon weather, photo mode and save slots in your browser.

## Quick start

No `npm install` is needed to play. You need **Node.js 18+** or **Python 3.8+**.

```bash
git clone https://github.com/Gautam-aman/the-last-signal.git
cd the-last-signal
npm start
```

Then open **http://localhost:3000** and click **Play game**.

<details>
<summary>Other ways to run it</summary>

```bash
# Python
python3 -m http.server 3000 --bind 127.0.0.1 --directory site

# macOS: double-click Play-Mac.command, or
bash Play-Mac.command

# Another port
PORT=3100 npm start
```

If WebGL 2 isn't available, tick **Compatibility mode · No WebGL** on the title screen, or open http://localhost:3000/?compat=1.
</details>

## Controls

| On foot | Key | Driving | Key |
|---|---|---|---|
| Move | `W` `A` `S` `D` | Accelerate / reverse | `W` / `S` |
| Run | `Shift` | Steer | `A` / `D` |
| Look around | Drag the mouse / arrow keys | Brake | Hold `Space` |
| Inspect / advance | `F` | Horn | `Shift` |
| Talk | `T`, then `1` / `2` | Switch car (when stopped) | `C` |
| Ride bike / drive car / exit | `E` | Exit (when stopped) | `E` |
| Punch | `U` | | |
| Draw / holster | `X` | | |

| Menus | Key |
|---|---|
| Map / missions / journal | `M` / `B` / `J` |
| Save and load | `K` |
| Picture quality (Low → Ultra 4K) | `G` |
| Weather / photo mode | `P` / `O` |

See the **[full player guide](docs/GUIDE.md)** for driving tips, encounters, graphics presets, performance checks, moving saves between sites and deployment.

## Project structure

```
.
├── site/              # The built, ready-to-play game (serve this folder)
│   ├── index.html     # Title screen and game shell
│   ├── game.js        # Bundled renderer (built from src/)
│   └── assets/        # game.wasm, software.wasm, characters, textures, HDR sky
├── src/               # Three.js renderer, HUD, cars, traffic and CPU renderer (JavaScript)
├── core/              # Game logic, story, traffic and audio (C++17 → WebAssembly)
├── tests/             # Node and C++ test suites
├── serve.cjs          # Zero-dependency local server (127.0.0.1 only)
├── Play-Mac.command   # Double-click launcher for macOS
├── build-core.sh      # Rebuilds the WebAssembly modules with Zig
├── standalone.py      # Packs the game into a single offline HTML file
├── docs/GUIDE.md      # Full player and developer guide
└── VERIFICATION.md    # What was tested in this build
```

## Building from source

```bash
npm install        # once, needs network access (esbuild + three)
npm run build      # rebuilds site/game.js from src/
sh build-core.sh   # rebuilds the .wasm modules from core/ (needs Zig 0.13.0)
npm test           # runs the game-logic tests against the compiled module
```

## Deploying

The game is a static site. Upload the contents of `site/`, or connect this repo to a static host, leave the build command empty and set the publish directory to `site`. Serve `.wasm` as `application/wasm`. See [docs/GUIDE.md](docs/GUIDE.md#deploy-yourself) for details.

## Credits and licenses

All third-party content is free to use. Asset spending was $0.

- Character meshes, rigs, clothes and hair: [MakeHuman](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) (CC0 1.0)
- Textures and the sunset sky: [Poly Haven](https://polyhaven.com/license) (CC0 1.0)
- Renderer: [Three.js](https://threejs.org/) r171 (MIT). See [`site/THREE-LICENSE.txt`](site/THREE-LICENSE.txt)

The story, dialogue, town, vehicles, UI and sound design are original to this project. See [`site/credits.txt`](site/credits.txt) for full attribution.

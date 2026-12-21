<div align="center">

# 📻 The Last Signal

**Every night, Neeram forgets an hour. Only Meera remembers.**

An open-world mystery sandbox on the Indian coast, playable right in your browser.

![Version](https://img.shields.io/badge/build-16.1%20Sandbox-c9a227)
![WebGL 2](https://img.shields.io/badge/WebGL-2.0-990000?logo=webgl&logoColor=white)
![WebAssembly](https://img.shields.io/badge/WebAssembly-C%2B%2B17-654FF0?logo=webassembly&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r171-000000?logo=threedotjs&logoColor=white)
![No install](https://img.shields.io/badge/install-none%20needed-2ea44f)

![Meera on Market Lane at dusk, with the Build 16 HUD](docs/screenshot.jpg)

</div>

## About the game

You play as **Meera**, who runs Meera Radio Works in the coastal town of **Neeram**. Every night the whole town loses an hour, and she's the only one who notices. Follow the story and piece together what happens during the lost hour, or put it aside and live in the town: work jobs, buy cars, talk to the locals and stay one step ahead of the police.

## What's new in Build 16.1 · Real people

![Before and after: Meera and Manoj in close-up](docs/characters-before-after.jpg)

Every person in Neeram now looks and behaves more like a real person. It's all generated at start-up from the existing character meshes, so there's nothing extra to download.

- 🧑🏽 **Skin** with fine pores, light that scatters through it (ears and nostrils glow when backlit), warm shadow edges, an oily T-zone, glossier lips and flushed cheeks
- 👁️ **Eyes** with natural brown irises, a wet cornea that catches the sky, lid shadows, and real eye contact: residents look at Meera, and Meera looks into the lens in close-up (`V`)
- 💇🏽 **Hair** with smooth highlights that follow the strands, soft edges and fine stray hairs that glow in the sunset
- 🧔🏽 **Facial hair** that varies per man: stubble, moustaches, beards and greying
- 👕 **Clothes** with soft fabric folds and a gentler, more cloth-like falloff of light
- 🌧️ **Monsoon wetness**: skin, hair and clothes soak in the rain and dry afterwards
- 🫁 **Life**: irregular blinks, eye darts, glances, head turns, breathing, and brow lifts and nods while people speak

## What's new in Build 16 · Sandbox

- 🧑‍🤝‍🧑 **68 residents** with names, daily routes, moods and at least three topics each. They remember your conversations, and you can type questions as well as pick replies.
- 🚗 **10 vehicle types** plus the motorbike, including hatchbacks, sedans, auto-rickshaws, scooters, a truck, three supercars and a harbour launch. Hail traffic, force drivers out, or buy cars at Inlet Motors and keep them in your own **garage**. Cars dent, smoke and catch fire, and the car radio has original music loops.
- 🔫 **A six-slot weapon wheel** with fists, a lathi, pistol, SMG, shotgun and carbine. Ammo is limited and there's an over-the-shoulder aim with target lock, plus cover and armour. Buy gear at Harbour Arms or find hidden pickups.
- 🚨 **A five-star wanted system** with foot patrols, police cars, roadblocks and a search circle. Being caught means a fine; losing all health sends Meera to hospital.
- 💼 **5 repeatable jobs** (ice run, late fare, the Salt sprint race, fishing and valve service) and **6 local story errands**
- 🛣️ **The north highway**, with Cape Road Fuels and the mill, a **day/night clock** and a phone with waypoints and a work board
- 💾 **Bigger saves** that keep your cash, inventory, vehicles and errands. Older saves still load.

These sit alongside the original story missions, monsoon weather, photo mode, the Ultra / 4K preset and the no-WebGL compatibility mode.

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

| Action | Key |
|---|---|
| Walk / steer, accelerate, reverse | `W` `A` `S` `D` |
| Turn the camera | Drag, or `←` `→` |
| Sprint / horn | `Shift` |
| Jump, climb, brake | `Space` |
| Board, hail, exit a vehicle | `E` |
| Force a driver out | `Shift` + `E` at the door |
| Use a shop, job or story prompt | `F` |
| Talk / ask again / leave | `T` / `F` / `Q` |
| Weapon wheel | Hold `Tab`, pick 1–6, release |
| Draw or holster / quick switch | `X` / `Z` |
| Aim / fire | Hold right mouse / left click |
| Punch / reload | `U` / `R` |
| Cover / crouch | `Q` / `C` |
| Car radio | `N` while driving |
| Phone / map / missions / saves | `↑` / `M` / `B` / `K` |
| Picture quality / weather / photo mode | `G` / `P` / `O` |

New to Neeram? The **[player guide](docs/GUIDE.md)** has a five-minute tour, job walkthroughs, shop locations and how the police work. **[docs/SETUP.md](docs/SETUP.md)** covers graphics presets, performance checks, moving saves between sites and deploying.

## Project structure

```
.
├── site/              # The built, ready-to-play game (serve this folder)
│   ├── index.html     # Title screen and game shell
│   ├── game.js        # Bundled renderer (built from src/)
│   └── assets/        # game.wasm, software.wasm, characters, textures, HDR sky
├── src/               # Three.js renderer, HUD, phone, crowds, jobs, vehicles (JavaScript)
│   └── Flesh.js       # Skin, eyes, hair, cloth and facial motion for every character
├── core/              # Game logic, story, traffic, weapons, police, jobs (C++17 → WebAssembly)
├── tests/             # Node, Python and C++ test suites
├── tools/             # Route-generation tool
├── serve.cjs          # Zero-dependency local server (127.0.0.1 only)
├── Play-Mac.command   # Double-click launcher for macOS
├── build-core.sh      # Rebuilds the WebAssembly modules with Zig
├── standalone.py      # Packs the game into a single offline HTML file
├── vercel.json        # Serves site/ on Vercel with no build step
├── docs/              # Player guide, setup guide and Build 15 test notes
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

The game is a static site. On Vercel, the included `vercel.json` publishes `site/` with no build step. On any other host, upload the contents of `site/`, or set the publish directory to `site` with an empty build command, and serve `.wasm` as `application/wasm`.

## Credits and licenses

All third-party content is free to use. Asset spending was $0.

- Character meshes, rigs, clothes and hair: [MakeHuman](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) (CC0 1.0)
- Textures and the sunset sky: [Poly Haven](https://polyhaven.com/license) (CC0 1.0)
- Renderer: [Three.js](https://threejs.org/) r171 (MIT). See [`site/THREE-LICENSE.txt`](site/THREE-LICENSE.txt)

The story, dialogue, town, vehicles, music, UI and sound design are original to this project. See [`site/credits.txt`](site/credits.txt) for full attribution.

<div align="center">

# 📻 The Last Signal

**Every night, Neeram forgets an hour. Only Meera remembers.**

A third-person mystery set in a monsoon-soaked town on the Indian coast, playable right in your browser.

![WebGL 2](https://img.shields.io/badge/WebGL-2.0-990000?logo=webgl&logoColor=white)
![WebAssembly](https://img.shields.io/badge/WebAssembly-C%2B%2B-654FF0?logo=webassembly&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.171-000000?logo=threedotjs&logoColor=white)
![No build step](https://img.shields.io/badge/build-none%20needed-2ea44f)

![Meera on Market Lane at dusk](docs/screenshot.jpg)

</div>

## About the game

You play as **Meera**, a radio repairer in the coastal town of **Neeram**. Every night the whole town loses an hour, and she's the only one who notices. Follow the signal through the market lanes, the waterfront and the ferry, talk to witnesses, ride your motorbike across town and piece together what happens during the lost hour.

### Features

- 🌆 **An open coastal town** with a market lane, a lighthouse, a waterfront and a ferry
- 🏍️ **A rideable motorbike** for getting around Neeram
- 🗣️ **Conversations with choices** involving witnesses such as Asha, Ravi, Inspector Dev and Dr. Nila
- 🗺️ **Missions, a map and a notebook** to keep track of clues
- 🌧️ **Live weather**, including monsoon rain, wet surfaces and dusk lighting
- 📷 **Photo mode** and adjustable picture quality
- 💾 **Save and load** using your browser's local storage
- 🔊 **Procedural audio**: radio cues, rain, surf and engine sounds are all synthesized in real time

## Running it locally

The game is a static site, so there's nothing to install or build. You just need a local web server, because browsers block WebAssembly and asset loading from `file://` URLs.

```bash
git clone https://github.com/Gautam-aman/the-last-signal.git
cd the-last-signal
python3 -m http.server 3000
```

Then open **http://localhost:3000** and click **Play game**.

<details>
<summary>Other ways to serve it</summary>

```bash
# Node.js
npx serve -l 3000 .

# PHP
php -S localhost:3000
```

Any static file server works.
</details>

### Requirements

- A current desktop browser with **WebGL 2** and **WebAssembly**, such as Chrome, Edge, Firefox or Safari 15+
- Hardware graphics acceleration turned on
- Keyboard and mouse, or a trackpad

## Controls

| Action | Key | Action | Key |
|---|---|---|---|
| Move | `W` `A` `S` `D` | Look around | Drag the mouse |
| Run | `Shift` | Climb / brake | `Space` |
| Ride / dismount | `E` | Inspect / advance | `F` |
| Talk | `T` | Choose a reply | `1` / `2` |
| Map | `M` | Missions | `B` |
| Save / load | `K` | Picture quality | `G` |
| Weather | `P` | Photo mode | `O` |
| Reset position | `R` | | |

## Project structure

```
.
├── index.html        # Title screen and game shell
├── title.js / .css   # Title screen, loader and launch logic
├── game.js / .css    # Bundled game client (Three.js renderer, UI, audio)
├── mark.svg          # Favicon
├── assets/
│   ├── game.wasm     # Game core compiled from C++ to WebAssembly
│   ├── *-Meera.bin   # Character meshes, rig weights and UVs
│   └── *.jpg / *.png # Textures for characters, the sky and surfaces
├── credits.txt       # Full asset and license credits
└── THREE-LICENSE.txt # Three.js MIT license
```

## Tech

- **Game core** written in C++ and compiled to WebAssembly with Zig
- **Rendering** with [Three.js](https://threejs.org/) on WebGL 2, using custom shaders for the sky, sea, wet surfaces and lamps
- **Audio** synthesized with the Web Audio API, with no recorded samples
- **Characters** adapted from the CC0 [MakeHuman](http://www.makehumancommunity.org/) system assets

## Credits and licenses

All third-party content is free to use. Asset spending was $0.

- Character base meshes, rigs, clothes and hair: [MakeHuman](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) (CC0 1.0)
- Textures and the sunset sky: [Poly Haven](https://polyhaven.com/license) (CC0 1.0)
- Renderer: [Three.js](https://threejs.org/) 0.171.0 (MIT). See [`THREE-LICENSE.txt`](THREE-LICENSE.txt)

The story, dialogue, town, motorbike, UI and sound design are original to this project. See [`credits.txt`](credits.txt) for full attribution.

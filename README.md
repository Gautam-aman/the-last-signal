<div align="center">

# 📻 The Last Signal

**Every night, Neeram forgets an hour. Only Meera remembers.**

An open-world mystery sandbox on the Indian coast, playable right in your browser.

![Version](https://img.shields.io/badge/build-17%20Joyride-c9a227)
![WebGL 2](https://img.shields.io/badge/WebGL-2.0-990000?logo=webgl&logoColor=white)
![WebAssembly](https://img.shields.io/badge/WebAssembly-C%2B%2B17-654FF0?logo=webassembly&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r171-000000?logo=threedotjs&logoColor=white)
![No install](https://img.shields.io/badge/install-none%20needed-2ea44f)

![Meera in mid-air off a ramp by the lighthouse, hands off the bars](docs/screenshot.jpg)

</div>

## About the game

You play as **Meera**, who runs Meera Radio Works in the coastal town of **Neeram**. Every night the whole town loses an hour, and she's the only one who notices. Follow the story and piece together what happens during the lost hour, or put it aside and live in the town: work jobs, buy cars, talk to the locals, throw your motorbike off a ramp and stay one step ahead of the police.

## What's new in Build 17 · Joyride

![A wheelie along the seafront, a jump over the coast road with hands off the bars, and a slide with tyre smoke](docs/tricks.gif)

Riding is now something to do for its own sake: ride with style, earn cash, explore, and get a faster bike.

- 🏍️ **A quicker motorbike**: 86 km/h from the start, up from 46, and about 120 once the town knows your name. It pulls **wheelies**, **slides** with smoke and skid marks, and flies off **10 timber ramps** flagged with red and white banners. Jumps run from 10 to 25 metres
- 🔥 **Trick runs**: close calls, wheelies, slides, jumps, hands-free air and flat-out riding chain into one score. Ride clean for three seconds to bank it as cash. Crash and it's gone
- 🎯 **Three dares at a time**, such as “Jump 12 m” or “Chat with 2 locals”. Each pays cash and builds a **reputation** with six ranks, and every rank makes the bike faster
- 📻 **24 stray signals**: small radios hidden around town, up on ledges and hanging in the air past ramps. Follow the static by ear. Each one plays a line of a lost broadcast, and finding them all puts a station back on the air
- 🔊 **New sound**: an engine with gears, wind, tyre squeal, landings, footsteps and small musical rewards, all made in code
- 🎮 **Controller support**, with rumble and on-screen button names
- 🙋🏽 **A livelier street**: people hear you coming and leap clear. Brushing a wall scrapes you along it instead of stopping you dead
- 📱 **On the phone**: your rank and best tricks, the broadcast so far, and **Bring my motorbike here**
- 🚀 **Faster start**: a first visit on a 1 MB/s connection takes about 16 seconds, down from 44, and the page no longer freezes for 13 of them. The bar now shows real progress
- 📶 **Steadier start**: if your connection drops while the game loads, it picks up where it left off instead of giving up

## What's new in Build 16.3 · Climbing and riding

![Before and after: getting on the motorbike, riding, turning and stopping](docs/riding-before-after.gif)

Hands and feet now hold on to what they touch, and every move flows into the next.

- 🏍️ **Hands on the grips, boots on the pegs**: fingers close round the handlebars and stay there, even in a full turn. Before, her palms drifted up to 34 cm off the bars
- ↪️ **Leaning together**: Meera leans with the bike, looks into the corner and lets her inside knee open. The handlebars and front wheel steer, and the bike leans further than before
- 🦶 **Foot down**: she rests on her left foot when the bike stops and lifts it as she pulls away
- 🧍🏽‍♀️ **Getting on and off**: she walks round to the bike, takes the bars and swings a leg over as it comes up off its new side stand. Getting off plays the other way
- 💨 **Small things**: her braid streams back with speed, and she looks over her shoulder to reverse
- 🛵 **Scooter riders** sit properly, with feet on the floorboard and hands on the bars, and scooters lean into corners
- 👢 **Boots** no longer poke through trouser legs when the toes point

![Before and after: climbing onto a crate](docs/climbing-before-after.gif)

- 🧗🏽‍♀️ **A real climb**: hands take the edge and stay planted while a boot pushes off the wall, the arms press her up, one leg swings over beside her hand, and she stands. From further away she steps up to the wall first

## What's new in Build 16.2 · Natural walking

![Before and after: Meera walking, seen from the side](docs/walk-before-after.gif)

Everyone in Neeram now walks, runs, stops and stands like a person. The gait is new and lives in the C++ core, so Meera and every townsperson share it.

- 👣 **Planted feet**: feet stay put on the road instead of sliding. While touching the ground, soles used to slide at 15–49% of walking speed; now it's under 2.5% at every pace
- 🦶 **Heel to toe**: each step lands on the heel, rolls flat and pushes off the toe, with a straight supporting leg and a knee that folds as it swings through
- 🏃🏽‍♀️ **A real run**: a forward lean, bent elbows, heels kicking up behind and a moment in the air between steps
- ⏱️ **Natural rhythm**: step length and pace follow speed, so a stroll, a hurry in the rain and a sprint all look different. At walking speed Meera now takes about 174 steps a minute instead of 204
- 🧍🏽‍♀️ **Body movement**: hips sway and turn, shoulders turn the other way, the head stays level, and the body leans into turns and into speeding up
- 🛑 **Stopping and standing**: feet settle one after the other, then weight shifts slowly from leg to leg
- 🦘 **Jumps** tuck the legs and reach for the ground, and the knees soak up the landing
- 👴🏽 **Different walks**: women, men, older people and police officers each carry themselves their own way, and residents turn smoothly to face you

![Before and after: poses across one walking stride and one running stride](docs/gait-before-after.jpg)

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
| Motorbike: wheelie / hands off in mid-air | `Shift` |
| Motorbike: slide | `Space` while turning |
| Board, hail, exit a vehicle | `E` |
| Force a driver out | `Shift` + `E` at the door |
| Use a shop, job or story prompt | `F` |
| Talk / ask again / leave | `T` / `F` / `Q` |
| Weapon wheel | Hold `Tab`, pick 1–6, release |
| Draw or holster / quick switch | `X` / `Z` |
| Aim / fire | Hold right mouse / left click |
| Punch / reload | `U` / `R` |
| Cover / crouch | `Q` / `C` |
| Radio | `N` while riding or driving |
| Phone / map / missions / saves | `↑` / `M` / `B` / `K` |
| Picture quality / weather / photo mode | `G` / `P` / `O` |

A standard controller works too: left stick to steer, right trigger to go, left trigger to slow and reverse, `A` to jump or slide, `RB` for a wheelie. The hints at the bottom of the screen switch to its buttons.

New to Neeram? The **[player guide](docs/GUIDE.md)** has a five-minute tour, job walkthroughs, shop locations and how the police work. **[docs/SETUP.md](docs/SETUP.md)** covers graphics presets, performance checks, moving saves between sites and deploying.

## Project structure

```
.
├── site/              # The built, ready-to-play game (serve this folder)
│   ├── index.html     # Title screen and game shell
│   ├── game.js        # Bundled renderer (built from src/)
│   └── assets/        # game.wasm, software.wasm, characters, textures, HDR sky
├── src/               # Three.js renderer, HUD, phone, crowds, jobs, vehicles (JavaScript)
│   ├── Flesh.js       # Skin, eyes, hair, cloth and facial motion for every character
│   ├── Thrills.js     # Trick runs, dares, rank and captions on screen
│   ├── Signals.js     # Stray radios, the lost broadcast and finding them by ear
│   ├── RideSound.js   # Engine, wind, tyres, footsteps and reward chimes
│   └── Gamepad.js     # Controller support
├── core/              # Game logic, story, traffic, weapons, police, jobs (C++17 → WebAssembly)
│   ├── Thrills.inl    # Tricks, dares, reputation and stray signals
│   ├── MeeraPose.h    # Walking, running, jumping and standing poses for every character
│   ├── Riding.h       # Riding, and getting on and off the motorbike
│   ├── Climbing.h     # Climbing onto ledges
│   └── Rig.h          # The shared body plan that lets one move flow into another
├── tests/             # Node, Python and C++ test suites
├── tools/             # Route generator, and small-textures.py for the lighter start-up pictures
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
sh build-core.sh   # rebuilds the .wasm modules from core/ (needs Zig; 17 was built with 0.17.1)
npm test           # runs the game-logic tests against the compiled module
```

If you replace a character PNG, a surface picture or the sky in `site/assets/`, run `python3 tools/small-textures.py` afterwards (it needs Pillow and NumPy). It remakes the lighter copies the game starts with.

## Deploying

The game is a static site. On Vercel, the included `vercel.json` publishes `site/` with no build step. On any other host, upload the contents of `site/`, or set the publish directory to `site` with an empty build command, and serve `.wasm` as `application/wasm`.

## Credits and licenses

All third-party content is free to use. Asset spending was $0.

- Character meshes, rigs, clothes and hair: [MakeHuman](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) (CC0 1.0)
- Textures and the sunset sky: [Poly Haven](https://polyhaven.com/license) (CC0 1.0)
- Renderer: [Three.js](https://threejs.org/) r171 (MIT). See [`site/THREE-LICENSE.txt`](site/THREE-LICENSE.txt)

The story, dialogue, town, vehicles, music, UI and sound design are original to this project. See [`site/credits.txt`](site/credits.txt) for full attribution.

# The Last Signal · Supercars · Build 14.1

The game is prebuilt. You can play with either Node.js 18+ or Python 3.8+. No npm install, account, hosted service, Unreal installation or paid assets are needed to play.

## If WebGL is unavailable

Use **Compatibility mode · No WebGL** on the title screen, then click **Play game**. The game can also switch automatically if WebGL 2 is unavailable. For the local server, http://localhost:3000/?compat=1 preselects this option. Keep the same browser profile, host and port to access your previous slots. Leave the old game folder intact and stop its server before starting this one.

Compatibility mode uses the CPU to render the same 3D scene. It starts at Low. Press G to adjust resolution. Lighting, water, shadows and reflections are simpler, and the photo lens blur and exposure effects are unavailable. Performance depends on the CPU. Use regular mode if your browser supports WebGL 2.

## Which download?

The complete localhost ZIP has everything. The smaller Google Drive version, LastSignal-Supercars-Compatibility.zip, uses the same Ultra-Textures.zip as the Coast edition. Only for the smaller version, extract both ZIPs and copy the 12 JPGs inside Ultra-Textures into LastSignal/site/assets before playing on Ultra or deploying. Use this new LastSignal folder in place of the older game. Your browser slots stay on their existing localhost address.

## Drive around Neeram

Start on Market Lane. Walk about 11 metres ahead and a little left toward the blue and graphite Varuna GT beside the waterfront. Get close to a door and press **E** when you see Drive Varuna GT. The motorcycle has priority when you are beside it.

- **C** cycles through the three models while stopped in a supercar. Hold **Space** until the change prompt appears, release it, then tap **C**. In the map, **C** still clears your pin.
- Look for gold car icons on the mini-map. Each model has a parked example and one in traffic. These are original designs with arcade handling and synthesized engine sounds.

| Model | Starting area | Top speed | 0–100 km/h |
| --- | --- | ---: | ---: |
| Varuna GT · two-tone grand tourer | Workshop | 216 km/h | 2.78 s |
| Agni R · winged track coupe | Fish landing | 198 km/h | 2.66 s |
| Tara S · open roadster | Lighthouse | 180 km/h | 3.20 s |

The figures come from a clear in-game straight with the simulation running in 0.01-second steps. Leave more room on busy streets.

- **E** near an approaching car asks it to stop. Walk to the stopped car and press **E** again to drive. There are nine parked cars and 24 cars that follow routes. Use the small car icons on the mini-map. The background three-wheelers are scenery.
- **W** accelerates. **S** slows the car, then reverses. **A / D** steer. Hold **Space** to brake to a stop. **Shift** sounds the horn. Drag the camera or use the arrow keys to look around. The camera follows the vehicle again as you drive.
- Stop and press **E** to exit. If both doors are blocked, pull forward into clear space. The car stays where you left it during the current street session. The bike is independent.
- A save made in a car restores Meera on foot at the stopping point. Car positions reset on load, fast travel, detention or reset. The 80-byte save format is unchanged.

## Unarmed combat

On foot outside, holster your weapon with **X** if needed. Face a nearby roaming resident or officer within arm's reach and tap **U**. Each tap starts one punch when the previous punch has finished. A landed hit raises the alert, makes nearby residents flee and briefly staggers the target. A quick second hit can knock down a staggered resident. A missed punch does not raise the alert. The five story characters are protected. **J** still opens the journal.

## Meeting people

Stay near the workshop at the start to meet Manoj, the night bus conductor. There are 14 roaming locals with named roles and two lines of inquiry each. Look for pale dots on the mini-map. They call out to Meera as she approaches on foot. Use T or click the greeting to start a conversation. Pick 1 or 2, press F to ask another question and Q to leave. Residents speak using an English voice installed locally if your browser makes one available. Captions are always provided with the HUD on. The speaker button also mutes spoken lines. This uses written dialogue choices and needs no microphone.

## Street encounters

- On foot outdoors, press X to draw or holster. Z swaps between the 9-round sidearm and the 24-round carbine. Z can also draw directly. Point at a resident or patrol officer and click to shoot. Hold to fire continuously. Press L to reload early. Empty magazines automatically refill with unlimited reserves.
- Hold the right mouse button and drag to turn the camera. With a trackpad you can also use arrow keys to aim and Enter to fire down the center. Mounting the bike or opening the map puts the weapon away.
- Discharging a weapon raises the alert. Hitting people increases the level faster. Neighbours run, and up to five police on foot follow Meera. Red dots on the mini-map indicate police. They can return fire, including while she rides the motorcycle.
- Break sight behind buildings or outrun the patrol. After the last report goes quiet, staying unseen removes one star roughly every 5.5 seconds. If health reaches zero, Meera is detained and returns to the workshop with story progress intact. Health recovers when the alert clears.
- Residents recover. Main mission characters are protected. Conversation history with passersby, weapons, injuries and alerts are temporary. Loading a save, resetting or using map travel clears street encounters. Story choices, missions and the save format are unchanged.

## Run on a Mac

1. Unzip the download and open the LastSignal folder.
2. Double-click Play-Mac.command. The launcher uses Node.js if available and falls back to Python 3. It opens http://localhost:3000/ in your default browser.
3. Keep the Terminal window open. Click Play game to start at Meera Radio Works, or Load game for local slots and backup files. Press Control+C in Terminal to stop the server when finished.

If Finder cannot run the launcher, open Terminal, type `cd ` including the space, drag the extracted LastSignal folder into Terminal, then press Return. Run `bash Play-Mac.command`. If neither runtime is installed, install the LTS release from https://nodejs.org and reopen Terminal.

## Run from a terminal on any desktop

Open a terminal in the folder containing package.json and choose one command.

- With Node.js, run `npm start` or `node serve.cjs`.
- With Python, run `python3 -m http.server 3000 --bind 127.0.0.1 --directory site`. On Windows you can use `py -3` in place of python3.

Visit http://localhost:3000/ in a current desktop browser with WebAssembly enabled. Opening index.html directly uses a file URL, which blocks the game asset requests. If port 3000 is busy on Mac, run `PORT=3100 npm start` and use http://localhost:3100/. Ports and hostnames have separate save storage.

## First steps

Use the mouse or trackpad to drag the camera. Walk with WASD, run with Shift, and press F at the striped awning. Use E for the bike, Space to brake or climb, T to talk, M for the map, B for missions, K to save and load, P for weather and O for photo mode. Use G to adjust graphics. The web edition starts on Low unless the browser has a saved preference. A keyboard and mouse or trackpad are required for gameplay.

This version starts with the title menu and the existing Dead Frequency mission. It does not include the proposed new opening cinematic. This is the WebGL and WebAssembly edition based on Build 11. It uses the game's C++ logic and a Three.js renderer.

## Image quality

The browser edition uses Three.js r171 with WebGL 2. Press G outside a conversation or the map, choose a number and press G to close. Your old preset numbers are preserved. The first time you select a higher tier the browser will fetch extra local texture maps. Allow time for them to arrive. Higher settings require substantial graphics memory.

| Key | Preset | Maximum 3D pixels | Shadow side | Hero detail |
|---|---|---:|---:|---:|
| 1 | Low | 650,000 | 768 | 1K |
| 2 | Medium | 1,350,000 | 1536 | 1K |
| 3 | High | 3,700,000 | 2560 | 2K |
| 4 | Ultra / 4K | 8,294,400 | 4096 | 4K |

Ultra uses the browser viewport times devicePixelRatio, capped at 3840 × 2160 while keeping the aspect ratio. Select Dynamic resolution off in G for fixed-resolution screenshots. A smaller physical viewport will produce a smaller image. The scene pixel count is reported separately from the HTML and vector interface. Use the in-game full-screen control to get the largest viewport.

Dynamic resolution is enabled by default. It measures groups of frames and adjusts the linear scale from 62% to 100% of that preset's starting resolution. This helps with pixel cost. It cannot fix CPU or memory bottlenecks. On an M2 with 8 GB start on Low. If the browser loses its WebGL context, close other heavy tabs and reload. To reset only the graphics preference for a local copy, in the browser console on that origin run `localStorage.removeItem('signal.graphics')` then reload. Never clear site data unless you have backed up your save slots.

Press P to cycle story light, monsoon and moonlight. O enters the camera while outside, Space downloads the scene as a PNG and O returns to play. V shows Meera while standing still.

## Performance check on your hardware

Set browser zoom to 100%, choose High in G, disable dynamic resolution and enable Show frame rate. Note the 3D pixel size. Let the shaders and maps load. Spend a minute each on Market Lane, looking over the promenade and riding during the monsoon. Record frame rate along with browser, GPU, display size and power mode. Repeat with adaptive resolution if needed. The included materials do not establish any laptop frame rate.

## Save progress before changing sites

Save manually with K, a slot number and S. The three slots are stored in that browser profile for that exact origin. To move a save between localhost, a hosted address or a previous build, load the old save on the original site. Press K and choose Download current game. At the destination, choose Load game, Open backup, select the .tls file and press L. Save to a slot on the new site.

## Deploy yourself

Upload the contents of site/ with index.html at the top level, or use the separate static ZIP with a host that unpacks ZIPs. The host must serve files over HTTP or HTTPS. Keep all paths, filename case, credits.txt and THREE-LICENSE.txt intact. Assets use relative URLs, so a subfolder ending in / also works.

For a host that imports a repository, choose a static site, leave the build command empty and set the publish directory to site. Only static file serving is required in production. Serve .js as text/javascript, .wasm as application/wasm and .bin and .hdr as application/octet-stream. Do not rewrite missing assets to index.html. If setting a strict content security policy, allow same-origin scripts and WebAssembly compilation, plus data images and blob downloads.

## Editing and rebuilding

Edit site/index.html, site/title.css and site/title.js for the menu. The HUD uses site/game.css. For the renderer, edit src/, run npm install once with network access, then npm run build. That replaces only site/game.js. The C++ code is in core/. To rebuild the logic, put Zig 0.13.0 on your PATH and run sh build-core.sh. It replaces site/assets/game.wasm and site/assets/software.wasm. Given a full asset set, python3 standalone.py writes the single-file copy to the parent folder. All other assets are already included.

The included server binds to 127.0.0.1 and serves only site/. No files are deployed by these commands.

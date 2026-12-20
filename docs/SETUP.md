# The Last Signal · Neeram sandbox · Build 16


The game is prebuilt. You can play with either Node.js 18+ or Python 3.8+. No npm install, account, hosted service, Unreal installation or paid assets are needed to play.

## If WebGL is unavailable

Use **Compatibility mode · No WebGL** on the title screen, then click **Play game**. The game can also switch automatically if WebGL 2 is unavailable. For the local server, http://localhost:3000/?compat=1 preselects this option. Keep the same browser profile, host and port to access your previous slots. Leave the old game folder intact and stop its server before starting this one.

Compatibility mode uses the CPU to render the same 3D scene. It starts at Low. Press G to adjust resolution. Lighting, water, shadows and reflections are simpler, and the photo lens blur and exposure effects are unavailable. Performance depends on the CPU. Use regular mode if your browser supports WebGL 2.

## Contents

* The full Mac ZIP includes the source, tests, all assets and precompiled site. The static ZIP contains the contents of site/ alone. Only the smaller LastSignal-Sandbox-16.zip on Drive requires copying the 12 JPGs from Ultra-Textures.zip directly into site/assets/ before use.
* [Player guide](docs/GUIDE.md) includes the controls, a first trip by boat, job routes, shops, wanted levels and save migration. [Verification](VERIFICATION.md) records the test coverage and limits.
* This update adds 68 ambient residents, a personal garage, ten vehicle types plus the existing motorbike, a six-slot weapon wheel, foot and car patrols, five jobs, six local stories, the north highway and a day/night clock. Original story progress remains in the 80-byte recording. New .tls backups are 216 bytes and include inventory, cash and activities.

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

Press T near Manoj. Walk toward the workshop bench and press F to follow the story. Press ↑ for contacts, paid work, side stories, waypoints and saving. Hold Tab for equipment. Use E to drive or hail a vehicle. K opens the save menu. Use the title screen Controls dialog for the full list.

## Try the new features

* Walk north from the workshop to the blue Varuna GT. Press E to enter. Choose **↑ → Work board → Salt sprint → Take job**. Hold W during the countdown and stay in your lane. Win the 174 m race against two other drivers to earn ₹1,450.
* Take **Late fare** on the work board. Collect Ajith at the railway halt in a car or auto and take him to the ferry. Watch for the passenger’s name above the road.
* Try question 5 when available. Residents remember conversations through hospital and police returns. Aiming tracks the nearest eligible target. Vehicle footprints now depend on the model. Fast travel is locked during pursuit, a race or a passenger trip.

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

Press P to cycle local light, monsoon and moonlight. O enters the camera while outside, Space downloads the scene as a PNG and O returns to play. V shows Meera while standing still.

## Performance check on your hardware

Set browser zoom to 100%, choose High in G, disable dynamic resolution and enable Show frame rate. Note the 3D pixel size. Let the shaders and maps load. Spend a minute each on Market Lane, looking over the promenade and riding during the monsoon. Record frame rate along with browser, GPU, display size and power mode. Repeat with adaptive resolution if needed. The included materials do not establish any laptop frame rate.

## Save progress before changing sites

Save manually with K, a slot number and S. The three slots are stored in that browser profile for that exact origin. To move a save between localhost, a hosted address or a previous build, load the old save on the original site. Press K and choose Download current game. At the destination, choose Load game, Open backup, select the .tls file and press L. Save to a slot on the new site.

## Deploy yourself

Upload the contents of site/ with index.html at the top level, or use the separate static ZIP with a host that unpacks ZIPs. The host must serve files over HTTP or HTTPS. Keep all paths, filename case, credits.txt and THREE-LICENSE.txt intact. Assets use relative URLs, so a subfolder ending in / also works.

For a host that imports a repository, choose a static site, leave the build command empty and set the publish directory to site. Only static file serving is required in production. Serve .js as text/javascript, .wasm as application/wasm and .bin and .hdr as application/octet-stream. Do not rewrite missing assets to index.html. If setting a strict content security policy, allow same-origin scripts and WebAssembly compilation, plus data images and blob downloads.

## Editing and rebuilding

Edit site/index.html, site/title.css and site/title.js for the menu. The HUD uses site/game.css and site/town.css. For the renderer, edit src/, run npm install once with network access, then npm run build. That replaces only site/game.js. The C++ code is in core/. To rebuild the logic, put Zig 0.13.0 on your PATH and run sh build-core.sh. It replaces site/assets/game.wasm and site/assets/software.wasm. Given a full asset set, python3 standalone.py writes the single-file copy to the parent folder. All other assets are already included.

The included server binds to 127.0.0.1 and serves only site/. No files are deployed by these commands.

The root vercel.json sets site/ as static output with installation and build commands disabled. Rebuild locally before publishing changes. Run npm test with Node and a C++17 compiler. Browser tests have additional requirements described in VERIFICATION.md.

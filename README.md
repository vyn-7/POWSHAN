<div align="center">

# POWSHAN

**A pixel farming game for the browser.**

[![Play the game](https://img.shields.io/badge/Play-powshan.vercel.app-7c4a26?style=for-the-badge&logo=vercel&logoColor=white)](https://powshan.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tests](https://img.shields.io/badge/tests-21%20passing-brightgreen?style=for-the-badge)](tests/)

**Play at [powshan.vercel.app](https://powshan.vercel.app/)**. No install and no account. Works on desktop and mobile browsers.

</div>

---

Powshan is a small farming game. You move into a cottage in a valley with two cats, Powi and Sean. The field next to the cottage is overgrown and the old well has been dry for years. Five more cats live around the valley.

The game is about clearing and farming the field, meeting the cats, exploring the valley, and restoring the well. There is no fail state and no time limit. Progress saves automatically in your browser.

## Features

- **Farming.** Till soil, plant turnips, carrots, potatoes, and moonflowers, water them, and harvest. Sell produce at the seed stand and buy more seeds. Rain waters the field for you.
- **Seven cats.** Each cat has its own behavior: distance it keeps, whether it accepts a pat, and how often it answers a call. You learn this by watching them.
- **A valley to explore.** The cottage, field, pond, creek, footbridge, orchard, and the foundation of an earlier farmhouse are all walkable. Benches restore energy.
- **Letters and a journal.** Vane leaves letters in the mailbox as you make progress. Letters stay in the journal, along with task progress, cat records, and an about page.
- **A clear ending.** Grow three moonflowers and bring them to the old well to restore its water. You can keep playing afterwards.
- **Code-drawn art.** Terrain, buildings, characters, and icons are drawn with the Canvas 2D API at runtime. There are no image assets and no runtime dependencies.

## Controls

| Action | Keyboard / mouse | Touch |
| --- | --- | --- |
| Walk | `WASD` or arrow keys | Floating stick |
| Run | `Shift` | None |
| Use tool | `Space`, `F`, or left click | Use button |
| Talk, read, shop, rest, sleep | `E` or right click | Talk button |
| Call cats | `C` | Call button |
| Select tool | `1` to `7` | Tap the slot |
| Journal | `J` or `Tab` | None |
| Pause | `Esc` | None |
| Mute | `M` | None |

On portrait phones, the game asks you to rotate to landscape.

## Running locally

```bash
git clone https://github.com/vyn-7/powshan.git
cd powshan
npm install
npm run dev
```

The development server runs at `http://127.0.0.1:5173`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm test` | Run the Vitest test suite |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |

Requirements: Node.js 18 or newer and npm. No other tools are required.

## Project structure

The simulation is separate from rendering and the user interface. `Game` owns the state and the update loop. Rendering functions and UI code receive state but do not own the rules.

```
src/
  core/      canvas helpers, input, fixed-step loop, seeded random number generator, audio
  data/      crops, cat profiles, letters, story pages
  render/    palette, sprites, and terrain drawing
  systems/   time, farming, quests, save and load
  ui/        HUD, journal, shop, and dialogs
  world/     world layout, collision, and interaction points
  game/      the Game class: update, draw order, and player actions
tests/       tests for the simulation
```

### Technical notes

- **Fixed resolution.** The game renders at 480 by 270 pixels and scales up with nearest-neighbor filtering, so pixel art stays sharp.
- **Seeded terrain.** Terrain and trees use a seeded random number generator, so the valley is the same on every load.
- **Testable simulation.** Farming, weather, and cat behavior are plain functions with unit tests. They do not depend on the browser.
- **No runtime dependencies.** `package.json` lists only development dependencies for TypeScript, Vite, and Vitest. The production build is one HTML file, one JavaScript file, and one CSS file.
- **Save migration.** Older saves are upgraded on load with new fields filled in, including letters read and the potato crop.

## Deployment

The project is configured for Vercel in `vercel.json`. It builds with `npm run build` and serves the `dist/` directory. Any static host can serve the build output.

## Contributing

Issues and pull requests are welcome.

- Keep the no-runtime-dependency rule. Development tools are fine; shipped dependencies are not.
- Put new simulation logic in `systems/` as pure functions, and add a test in `tests/`.
- Draw sprites and terrain in code under `render/`. Do not add binary image assets.
- Run `npm test` and `npm run build` before opening a pull request.

## License

Released under the [MIT License](LICENSE).

<div align="center">
Built by <a href="https://github.com/vyn-7">@vyn-7</a>.
</div>

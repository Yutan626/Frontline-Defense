# 守卫前线 · Frontline Defense

Version: **v1.1.4 — Combat Direction & Tank Balance Fixes**

Flat static web project. Keep every file in the same directory:

- `index.html` — page structure and controls
- `style.css` — interface and layout
- `game.js` — game engine, combat, waves, endings
- `extras.js` — achievements, statistics, test helpers
- `menu.js` — menus, field guide, enemy roster
- `battle.mp3` — battle music
- `ending.mp3` — ending music

## Run
Open `index.html` in a modern browser, or publish all files in the repository root with GitHub Pages.

## v1.1.3 changes
- Enemy heavy-unit silhouette: broader belly, unchanged head proportions.
- Enemy roster stays visible during active waves; toggle it in Settings.
- Defeat ending now has a short, solemn Shanghai-falls cinematic.
- Restored the quiet original title screen; removed the animated shooting background.
- Rebuilt How to Play as a visual field guide with grouped controls and keycaps.
- Increased the six main-menu option buttons' text size.
- Temporary test tool: enable **Press N to skip wave** in Settings.

The N skip tool is temporary and should be removed before a public release if no longer needed.


Version 1.1.3 introduced the Hengyang memorial text and 2026 cemetery epilogue. Version 1.1.4 corrects ground/tower aiming behavior and balances tank spawning.


## v1.1.4 changes
- Ground player facing and handheld weapon fire now follow the cursor in either direction.
- Tower-mounted machine gun and sniper stay forward-facing; their elevation is clamped to the forward half-plane.
- Removed the duplicate prone sniper weapon animation and aligned muzzle flashes with the mounted weapon barrels.
- Removed stray player-shot markers and the white cursor crosshair.
- Tank appearance chance is 5% on waves 100–149, 20% on 150–179, 33% on 180–194, 50% on 195–199, and guaranteed from wave 200 onward.

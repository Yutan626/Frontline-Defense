# 守卫前线 · Frontline Defense

守卫前线 · Frontline Defense

Version: v2.1.0 — Authentication Scaffolding & Mine Fixes

v2.1.0 Changes

• Authentication & Cloud Save Structure: Added placeholder scaffolding (auth.js, auth-config.js, auth.css) linked in index.html for upcoming account sign-up, login, and cloud progress sync (fieldStats, fieldAch, fieldBoard).
• Sapper Trap Fix: Landmine kills against enemy transport trucks now properly count toward the Sapper Trap achievement, while non-mine explosions no longer trigger false counts.
• File Structure: Added auth.js, auth-config.js, and auth.css to the root directory.

Version: **v2.0.0 — Combat Direction & Tank Balance Fixes**

守卫前线 Hold the Line — v2.0.0 Changelog


New Units, Weapons & Equipment

• Allied & Enemy Horn Soldiers (号角手): Blow distinct Chinese & Japanese bugle calls (10s buff granting +10% DMG & +10% DEF to nearby allies, blowing more frequently in late waves) and execute low-HP enemies in melee with brass horn pokes.
• Player Sidearm: War Horn (号角 Horn): Equip at the base armory for 20 bugle charges (+10% DMG & +10% DEF aura) before shattering, plus execute-scaling melee pokes.
• Allied Sharpshooter (神射手): Scoped marksman armed with a 4-round high-damage rifle (110 body / 210 headshot) who takes cover at the hill-crest sandbag (1675) and prioritizes high-value enemy targets.
• Enemy Shield Soldier (盾牌兵): Armored frontline breacher (300 HP, 10% stationary resistance + shield block) who pushes straight forward without hiding behind sandbags.
• Enemy Transport Truck (运兵车, Wave 100+): Heavy troop carrier with front-cab armor, 1.8x explosive vulnerability, 4 individually breakable wheels (-25% speed per broken wheel; immobilized at 0/4), and 5 infantry passengers (with geometric casualty odds if destroyed before unloading).
• Player & Horn Guy Landmines (地雷 Mine): Equip Landmines (4 capacity) at the base and plant them in front of the watchtower (2s ground placement timer).

Combat, AI & Wave Progression Balance

• Paced Enemy Progression: Machine Gunners (Wave 15), Grenadiers (25), Horn Soldiers (40), Medics (50), Rocketeers (60), Chargers (70), Shield Soldiers (80), Suicide Cars (90), and Tanks + Transport Trucks (100+), with automatic main reinforcement arrival at Wave 222.
• Weapon & Unit Tuning: Rifle cooldown set to 0.7s (AI riflemen 1.5s); Revolver (65 dmg, 1.0s cd), 9mm Burst (16 dmg), and P50 (9 dmg) buffed; Front Mounted MG aims freely with cursor (25 dmg); Shield Guy HP increased to 300 (+10% stationary resistance); Mines deal +50% damage to vehicles; Tank speed increased to 22 with separated cupola gunner vs. hull hitboxes; Medic healing tuned (8 HP/s aura, 12 HP/s player aura); Engineer speed tuned (135) and charges when enemy capture reaches 75%.
• Smarter AI & Dynamic Waves: Variable rest intervals between waves centered on each difficulty's average (10–20s Normal, 7–13s Hard, 5–10s Extreme); allies step out of Molotov flame pools; Horn Guys only blow when enemies are within range; 50% Frag / 16.7% Flash, Smoke, Flame ally loadouts.

UI, Visuals & Performance

• Tactical Battle HUD: Compact, unified top and bottom HUD cards, custom steady-aiming reticle, compact k / m / b number formatting, and a 4-second top-right Achievement Unlocked toast.
• 72 Achievements (6 Full Pages): Added 12 nuanced skill-based medals across a clean 3 × 4 grid.
• Title Screen, Settings & Epilogue Polish: Metallic gold title screen, "Multiplayer Recommended · Coming Soon" note on Hard & Extreme, 10-second hold Reset Account bar in Settings, brighter night visibility, crisp bullet trails, flashbang stun indicators (✦), and cleaner 2026 Memorial Grave epilogue rendering.
• 60 FPS Performance: Eliminated emoji strokeText stalls, throttled localStorage saves, added WebAudio voice limits, and culled off-screen terrain rendering.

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

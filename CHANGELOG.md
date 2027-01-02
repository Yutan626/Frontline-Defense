# Older Updates · Changelog (`v2.0.0` – `v2.6.0`)

← Back to [README.md](README.md)

---

## Version: `v2.6.0` (`12/31/2026`) — Local Profile System, Account Login, Wave 0 Prep & Warfront UI Overhaul
* **Unified Local Player Profile & Anti-Cheat Vault (`save/profile.js`, `extras.js`, `game.js`, `assets/armory.js`):**
  * Replaced fragmented storage keys with a unified, cloud-ready `fieldProfile` save structure that automatically migrates legacy `v2.5.2` saves (`fieldStats`, `fieldAch`, `fieldBoard`, `fieldLast`) without losing existing progress.
  * Persists player name, coins, weapon/throwable unlocks, fortification unlocks, permanent upgrade levels, all 102 achievements, service record statistics, latest run summary, and Top 10 leaderboard entries across browser sessions.
  * Added schema sanitization, tamper-evident integrity checksums, and a closure-protected vault on `ST` to block direct DevTools console edits and corrupted `localStorage` values.
* **Local Account Sign-Up, Login & Top-Right Profile Card (`auth/auth.js`, `auth/auth.css`, `index.html`):**
  * Added a persistent Top-Right Player Profile Card displaying your account status, best wave, coin balance, and achievement progress, linking directly to the account manager and leaderboard.
  * Built a bilingual Log In / Sign Up modal supporting any username and passwords of 8+ characters (hashed via SHA-256), automatic session persistence across reloads, and clean Guest Mode switching on log out.
  * Connected the 10-second hold Reset Account button in Settings to clear `fieldProfile`, `fieldUsers`, and `fieldSession` cleanly, and prepared `exportProfilePayload()` / `applyCloudProfile()` helpers in `auth/auth.js` for future Firebase cloud sync.
* **Wave 0 Preparation Phase & Score Tracking (`game.js`, `render.js`, `menu.js`):**
  * New Normal campaigns now start at Wave 0 (`PREP` countdown), giving players time to visit the HQ Armory, inspect gear, and position defenses before Wave 1 enemy forces arrive.
  * Initialized run score tracking cleanly from Wave 0 and hid the Enemy Roster overlay until Wave 1 begins.
* **Tactical Command UI, Instant Localization & Living Warfront Background (`game.js`, `render/menu-scene.js`, `menu.js`, `extras.js`, `auth/auth.css`):**
  * Added a Tactical Boot Loading Screen that smoothly fades into the main menu and restored the animated warfront background when exiting a match mid-game.
  * Upgraded the main menu command panels with metallic bullet punctures, dried blood splatters, a golden Ace (`王牌 / ACE`) insignia inside the player name input, unified quick-access dock buttons, fire hover effect on Start Game, and 1 / 2 / 3 skull threat indicators (`💀` / `💀💀` / `💀💀💀`) across Normal, Hard, and Extreme difficulties.
  * Enhanced both the title screen and in-game sky with sweeping searchlights, a tattered see-through bullet-riddled crimson banner, a prone watchtower sniper, a distant bugler (blowing visually every 20s), and live aerial dogfights with a 50% chance of shooting down the target plane into a 10-second burning hillside crash crater.
  * Fixed live English / Simplified Chinese switching across Settings, Pause buttons, Reset Account, HUD callouts, and player names.

## Version: `v2.5.2` (`12/30/2026`) — Mobile Orientation Fix, War Horn Overhaul, HQ Barracks & Battlefield Atmosphere
* **Mobile Orientation & Camera Smoothing (`extras.js`, `render.js`, `game.js`, `style.css`):**
  * Replaced the blind 5-second mobile rotation blocker with a portrait-only, tap-to-dismiss prompt that vanishes automatically when rotated sideways.
  * Removed the aggressive mobile camera flip and added frame-rate-independent exponential camera smoothing with a movement deadzone for steady zoom and tower transitions.
  * Eased mobile touch-stick aiming reticle movement to eliminate sudden snapping and added delayed orientation resize handling.
* **War Horn Overhaul & Real Bugle Audio (`game.js`, `render.js`, `extras.js`):**
  * Added real bugle audio (`music/horn.mp3`), skipping the initial 1.5s silence so the call plays immediately and stopping cleanly on death, pause, or quit.
  * Reduced War Horn capacity to 10 charges, extended the active buff & blowing duration to match the full bugle call (~13.5s), allowed half-speed movement while blowing without crouching into cover, and added expanding golden soundwave ripples across a 235px squad radius.
* **Explosive Bag, Instant Kill & Wave Pacing Balance (`game.js`, `render.js`):**
  * Converted the Explosive Bag (`炸药包`) into a thrown satchel projectile with a 2.0-second fuse and blinking fuse indicator when thrown within 240px of an enemy.
  * Tightened the Instant Kill combo window from 2.1s to 1.0s (frame-rate independent), removed remaining-ammo text popups for mines/horns, and triggered immediate next-wave spawns when clearing a wave within 5 seconds.
  * Added a slight zoom-out when using Steady Aim (`Z`) with the Light Sniper on foot.
* **HQ Command Bunker, Field Tents & Live Shanghai War Dispatches (`render.js`, `game.js`):**
  * Upgraded the Main Base into a reinforced concrete-and-timber HQ Armory bunker with a 2-bunk co-op barracks interior, a mounted 1937 Invasion of Shanghai tactical wall map, and upgraded camo-draped field tents with guy-ropes and a medical tent insignia.
  * Moved the front sandbag forward past the rear cannon, hid the artificial wave countdown timer, and moved Instant Kill popups above the sleep card.
  * Synced the in-game calendar midnight directly to the moon cycle and added day-by-day historical Battle of Shanghai news dispatches while resting in the HQ bunk.
* **Background Atmosphere, Localization & Credits (`render.js`, `extras.js`, `menu.js`, `upgrades.js`):**
  * Added a distant mountain railway with dark tunnel portals and a passing steam train, plus varied-speed patrol planes and occasional aerial dogfights.
  * Fixed curly-apostrophe spacing in Noto Sans SC, made the 10-second Reset Account button strictly single-language in English and Chinese, and updated Playtesters in Credits (`Andy Y`, `?`, `Dxnut_`, `[OG] Dread755` & `dum=me`).

## Version: `v2.5.1` (`12/30/2026`) — Mobile Bug
* **Mobile Orientation Reminder:** Added a brief 5-second orientation reminder on mobile devices. It automatically disappears without forcing the game to pause in portrait mode.

## Version: `v2.5.0` (`12/30/2026`) — Mobile & Cross-Device Support, Currency Upgrades, 102 Achievements, Overrun Last Stand & UI Overhaul
* **Main Menu, HUD & Stats Overhaul (`menu.js`, `style.css`, `render.js`):**
  * Redesigned the main menu with prominent top-left Hero & Deploy cards and a compact bottom-left icon dock (with hover tooltips on desktop and permanent mini-labels on mobile touch screens).
  * Added a 3-section Service Record stats dashboard (Campaign, Combat, Supply), a Latest Run tracker card on the Leaderboard, and a sliding toggle switch for the Enemy Roster in Settings.
  * Added a 4-second top-right Achievement Unlocked toast and gold prestige styling (`★ MAX`) for fully upgraded items in the Armory.
* **102 Achievements & Secret Blurred Medals (`extras.js`, `menu.js`, `style.css`):**
  * Expanded the medal roster to 102 achievements (9 pages) with 100% single-language localization (English-only in EN mode, Simplified Chinese-only in ZH mode).
  * Added 26 new unique and niche challenges (including sniper tower kills, weather/night combat, bunker sleep tiers, armory upgrade tiers, full-HP mortar vehicle one-shots, 30-minute 100% accuracy, and ultra-rare 1% / 1-in-10,000 chain Explosive Bag drops).
  * Locked secret and ultra-rare achievements now blur their titles and display cryptic hints until unlocked.
* **Full Mobile & Cross-Device Compatibility (`style.css`, `extras.js`, `menu.js`):**
  * Added a forced-landscape orientation blocker on mobile touch screens and locked pinch-zooming, double-tap zoom, and accidental gesture scrolling while keeping desktop touchscreen laptops unaffected.
  * Built dual-stick mobile touch controls (left movement/jump/range joystick, right aim & auto-fire joystick) with context-sensitive action buttons (Use, Shop, Throw, Reload, Steady Aim, Rally, Weapon Swap) and a mobile-adapted Field Guide.
  * Upgraded canvas rendering to scale dynamically across phones, tablets, laptops, and fullscreen displays without stretching or black bars, unlocked mobile WebAudio/HTML5 music on first touch, and added automatic pause/mute on tab switch.
* **Currency-Based Upgrade System (`upgrades.js`):**
  * Added an Upgrades tab to the Base Armory Shop (press `E` near Base to open/close; press `S` to sleep in the bunker bed) with 5 progressive upgrade levels saved permanently in `fieldStats`.
  * Team Upgrades (1%–5% passive scaling across 5 levels): Team Damage, Team Health, Team Reload, Team Fire Rate, Blast Resistance, and Income Boost.
  * Fortification Upgrades: Field Cannons (chance to fire a bonus follow-up shell), Mortar (tighter salvo grouping and larger blast radius), Mounted MGs (faster fire rate and slower barrel overheat), and Tower Sniper (steadier aim and quicker focus recovery).
* **New Wave 100 Throwable & Engineer Cluster Charge (`armory.js`, `game.js`):**
  * Added the Explosive Bag (`炸药包` / `t5`) unlocking at Wave 100 for 10k 🪙 (1 capacity, slows movement slightly while carried, arms in 1.0s when close to enemies, blasts a 165px radius, and launches 5–10 random impact-detonating payloads—frag grenades, flashbangs, smoke, Molotovs, live landmines, and a 1% chance for a bonus chain Explosive Bag).
  * Overhauled Allied Engineer charges: gains +50% movement speed and 50% damage resistance while charging, detonates on contact with infantry or enemy vehicles, and scatters cluster throwables forward.
  * Automatically equips your highest unlocked Main weapon, Sidearm, and Throwable at the start of every battle.
* **Late-Game Escalation, Overrun Last Stand & Commander Relief (`waves.js`, `game.js`, `render.js`):**
  * Paced enemy wave counts smoothly from 1 to 40 units across Waves 1–199, surging up to 55+ units across Waves 200–222 with escalating Heavy Tanks (1–10), Transport Trucks (up to 3), Quad-Mortar Missile Trucks (up to 20), and Suicide Motorcycles (up to 5).
  * Added escalating Line Control warnings at 50%, 40%, 30%, 20%, and 10%. At ≤ 20% control, a pulsing red frontline barrier forces the player forward to hold the hill.
  * Falling in battle or losing the flag at Wave 200+ triggers the Commander's relief army (led by Horn Soldiers, Sharpshooters, Rocketeers, and Machine Gunners) to sweep the hill, detonate enemy armor, and re-raise the red flag.
  * Added `R`-key manual reloading for Field Cannons and Mortars.
* **Arsenal, Fortification & Economy Rebalance (`game.js`, `extras.js`, `render.js`):**
  * Scaled all Main Weapons (Type 24 Rifle 60/100 → Grenade Rifle 60×2 → ZB-26 LMG 22.5/45 → AT Launcher 300 → Submachine Gun 25/50 → Light Sniper 250/500) and Sidearms (1912 16/32 → Deagle 49/98 → Burst Pistol 20×3 → Revolver 104/208 → Horn → Mauser C96 32/64) strictly by wave and price.
  * Rebalanced emplacements and armor: Tower 2F Sniper deals 2× Light Sniper damage (500/1000, 1.4s cooldown, 50% pierce); Tower 1F MG hits harder (36/72) but heats faster, while the Hill Flag MG deals 24/48 and heats slower; Mortar deals 110/145 per shell with a 16s reload; Heavy Tanks move at speed 35 and take 0.55× bullet damage / 2.1× explosive damage; Medics scale healing with wave progression.
  * Added kill-streak coin scaling (+1% coin bonus per consecutive kill in a streak, stacking with Income Boost), added full weapon silhouettes when crouching behind sandbags, and refactored all 2D canvas drawing into `render.js`.

## Version: `v2.4.0` (`12/29/2026`) — Currency Shop, Emplacement Unlocks, Mauser C96 & Vehicle Crew Combat
* **Currency & Armory Shop System (`armory.js`):**
  * Added a persistent Coins (🪙) economy stored in `fieldStats` (compatible with upcoming cloud sync).
  * Players earn coins from combat (+5 per infantry kill, +30 per suicide car/transport truck, +35 per mortar truck, +60 per tank, and +100 per unlocked achievement).
  * Weapons, throwables, and fort emplacements require reaching their wave milestone (Wave 20 / 25 / 35 / 50 / 75 / 100) and spending coins to unlock permanently.
* **Fortification & Emplacement Unlocks:**
  * Front Field Cannon and Hill Mounted MG remain free from Wave 1.
  * Tower Mounted MG (1F) (Wave 20 · 1.4k 🪙), Back Field Cannon (Wave 25 · 1.8k 🪙), Tower Sniper Position (2F) (Wave 50 · 3.8k 🪙), and Mortar Emplacement (Wave 75 · 6.2k 🪙) now display lock plaques and unlock on interaction (`E` or `W` in tower).
* **New Wave 100 Sidearm — Mauser C96 (`驳壳枪` / `s11`):**
  * Added the high-capacity rapid-fire pistol, unlocking at Wave 100 for 7.5k 🪙.
* **New Enemy Vehicle — Quad-Mortar Truck (`openTruck`, Wave 100+):**
  * Carries 5 individually targetable crew members (1 driver and 4 mortar operators) with 4 bed-mounted mortar tubes firing 4 rounds per active operator (up to 16 shells per salvo) every 5–10 seconds, clamping impact zones short of the friendly mortar emplacement.
  * Coasts to a halt below the hill flag upon arrival (or when the driver is killed) and deploys surviving crew on foot while the truck remains as battlefield cover until destroyed.
* **Vehicle Crew, Armor & Spawn Progression Balance:**
  * Updated vehicle wave milestones: Suicide Car (Wave 90+), Quad-Mortar Truck (Wave 100+), Armored Transport Truck (Wave 120+), and Heavy Tank (Wave 140+).
  * Armored Transport Truck cab protects its driver from small-arms fire—shoot out its 4 wheels to slow and immobilize it; Suicide Cars coast smoothly to a stop when their driver is eliminated.
  * Heavy Tank cannot fire behind itself, fires faster main cannon shells, features an open turret hatch for its cupola machine gunner, and suffers a 50% tread slowdown for 6 seconds when hitting a landmine.
  * Watchtower elevation now shifts the player's hitbox up to the upper floors so ground-level fire hits the tower structure below.
  * Paced allied reinforcement spawns by wave (Rifleman Wave 1+, Medic Wave 10+, Machine Gunner Wave 20+, Ammo Soldier 2× rarer at Wave 25+, Shield Soldier Wave 35+, Horn Soldier Wave 50+, Rocketeer Wave 65+, Sharpshooter Wave 75+).
  * Medics heal at full speed when the player stands still (slower while moving); enemies wait 0–5s after spotting targets before throwing grenades; mounted MGs cool faster on snow days, and burning effects last longer on hot days.
* **Modular Codebase & Visual Polish:**
  * Split `game.js` into modular scripts (`armory.js`, `waves.js`, `story.js`) while preserving `index.html` and `auth*` compatibility.
  * Upgraded weapon silhouettes (stocks, drum mags, scopes, barrels), added 1936-style ruined buildings to the horizon, fixed mounted MG double muzzle flashes, and sped up auto-wrapped story slides.

## Version: `v2.3.0` (`12/29/2026`) — First-Launch Language Selector, WWII Arsenal & Redesigned Armory
* **First-Launch Language Selector & Single-Language UI:** Added a full-screen English / Simplified Chinese selector on first visit and a live language toggle in Settings (`fieldLang`), eliminating bilingual overlap across HUD cards, artillery sights, Engineer unit labels, menus, and intro/ending slideshows.
* **WWII Weapon Names & Reordered Armory:** Updated weapon and throwable names to fit the 1937 setting (Type 24 Rifle, ZB-26 LMG, Grenade Rifle, AT Launcher, Submachine Gun, Light Sniper, Burst Pistol, Stick Grenade) and organized all three armory rows (Main, Sidearm, Throwable) in progression order.
* **Redesigned Armory Cards & Wave Unlocks:** Replaced the old armory grid with compact, readable weapon cards showing equipped state (`EQUIPPED / 已装备`) and wave unlock milestones (Wave 1 / 20 / 35 / 50 / 75 / 100), persisted across sessions via `fieldStats`.
* **New Main Weapon — Light Sniper (`m10`):** Added the Sharpshooter's portable scoped rifle, unlocking at Wave 100.
* **Credits:** Updated version to `v2.3.0`, preserved existing credits (`Yutan626`, `Claude (AI)` & `Gemini (AI)`), and added `dum=me` and `Dread` under Playtesters.

## Version: `v2.2.0` (`12/28/2026`) — Auth & Cloud Save Scaffolding
* Added authentication and cloud-save scaffolding (`auth/auth.js`, `auth/auth-config.js`, `auth/auth.css`) and minor stability fixes.

## Version: `v2.1.0` (`12/28/2026`) — Account Structure & Sapper Trap Fix
* **Authentication & Cloud Save Structure:** Added placeholder scaffolding for account sign-up, login, and cloud progress sync (`fieldStats`, `fieldAch`, `fieldBoard`).
* **Sapper Trap Fix:** Landmine kills against enemy transport trucks now properly count toward the Sapper Trap achievement, while non-mine explosions no longer trigger false counts.

## Version: `v2.0.0` (`12/27/2026`) — Combat Direction & Tank Balance Fixes
* **New Units, Weapons & Equipment:**
  * Allied & Enemy Horn Soldiers (`号角手`): Blow distinct Chinese & Japanese bugle calls (10s buff granting +10% DMG & +10% DEF to nearby allies, blowing more frequently in late waves) and execute low-HP enemies in melee with brass horn pokes.
  * Player Sidearm: War Horn (`号角 Horn`): Equip at the base armory for 20 bugle charges (+10% DMG & +10% DEF aura) before shattering, plus execute-scaling melee pokes.
  * Allied Sharpshooter (`神射手`): Scoped marksman armed with a 4-round high-damage rifle (110 body / 210 headshot) who takes cover at the hill-crest sandbag (1675) and prioritizes high-value enemy targets.
  * Enemy Shield Soldier (`盾牌兵`): Armored frontline breacher (300 HP, 10% stationary resistance + shield block) who pushes straight forward without hiding behind sandbags.
  * Enemy Transport Truck (`运兵车`): Heavy troop carrier with front-cab armor, 1.8x explosive vulnerability, 4 individually breakable wheels (-25% speed per broken wheel; immobilized at 0/4), and 5 infantry passengers (with geometric casualty odds if destroyed before unloading).
  * Player & Horn Guy Landmines (`地雷 Mine`): Equip Landmines (4 capacity) at the base and plant them in front of the watchtower (2s ground placement timer).
* **Combat, AI & Wave Progression Balance:**
  * Paced enemy progression: Machine Gunners (Wave 15), Grenadiers (Wave 25), Horn Soldiers (Wave 40), Medics (Wave 50), Rocketeers (Wave 60), Chargers (70), Shield Soldiers (80), Suicide Cars (90), Open Mortar Trucks (100), Transport Trucks (120), and Tanks (140+), with automatic main reinforcement arrival at Wave 222.
  * Smarter AI & Dynamic Waves: Variable rest intervals between waves centered on each difficulty's average; allies step out of Molotov flame pools; Horn Guys only blow when enemies are within range; 50% Frag / 16.7% Flash, Smoke, Flame ally loadouts.
* **UI, Visuals & Performance:**
  * Tactical Battle HUD: Compact, unified top and bottom HUD cards, custom steady-aiming reticle, compact `k` / `m` / `b` number formatting, and a 4-second top-right Achievement Unlocked toast.
  * 72 Achievements (6 Full Pages): Added 12 nuanced skill-based medals across a clean 3 × 4 grid.
  * Title Screen, Settings & Epilogue Polish: Metallic gold title screen, `"Multiplayer Recommended · Coming Soon"` note on Hard & Extreme, 10-second hold Reset Account bar in Settings, brighter night visibility, crisp bullet trails, flashbang stun indicators (`✦`), and cleaner 2026 Memorial Grave epilogue rendering.
  * 60 FPS Performance: Eliminated emoji `strokeText` stalls, throttled `localStorage` saves, added WebAudio voice limits, and culled off-screen terrain rendering.

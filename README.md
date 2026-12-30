守卫前线 · Frontline Defense

Version: v2.4.0 — Currency Shop, Emplacement Unlocks, Mauser C96 & Vehicle Crew Combat

v2.4.0 Changes

• Currency & Armory Shop System (armory.js):
	• Added a persistent Coins (🪙) economy stored in fieldStats (compatible with upcoming cloud sync).
	• Players earn coins from combat (+5 per infantry kill, +30 per suicide car/transport truck, +35 per mortar truck, +60 per tank, and +100 per unlocked achievement).
	• Weapons, throwables, and fort emplacements require reaching their wave milestone (Wave 20 / 25 / 35 / 50 / 75 / 100) and spending coins to unlock permanently.
• Fortification & Emplacement Unlocks:
	• Front Field Cannon and Hill Mounted MG remain free from Wave 1.
	• Tower Mounted MG (1F) (Wave 20 · 1.4k 🪙), Back Field Cannon (Wave 25 · 1.8k 🪙), Tower Sniper Position (2F) (Wave 50 · 3.8k 🪙), and Mortar Emplacement (Wave 75 · 6.2k 🪙) now display lock plaques and unlock on interaction (E or W in tower).
• New Wave 100 Sidearm — Mauser C96 (驳壳枪 / s11):
	• Added the high-capacity rapid-fire pistol (44 body / 84 headshot, 0.22s cooldown, 15-round clip, 1.8s reload), unlocking at Wave 100 for 7.5k 🪙.
• New Enemy Vehicle — Quad-Mortar Truck (openTruck, Wave 100+):
	• Carries 5 individually targetable crew members (1 driver and 4 mortar operators) with 4 bed-mounted mortar tubes firing 4 rounds per active operator (up to 16 shells per salvo) every 5–10 seconds, clamping impact zones short of the friendly mortar emplacement.
	• Coasts to a halt below the hill flag upon arrival (or when the driver is killed) and deploys surviving crew on foot while the truck remains as battlefield cover until destroyed.
• Vehicle Crew, Armor & Spawn Progression Balance:
	• Updated vehicle wave milestones: Suicide Car (Wave 90+), Quad-Mortar Truck (Wave 100+), Armored Transport Truck (Wave 120+), and Heavy Tank (Wave 140+).
	• Armored Transport Truck cab protects its driver from small-arms fire—shoot out its 4 wheels to slow and immobilize it; Suicide Cars coast smoothly to a stop when their driver is eliminated.
	• Heavy Tank cannot fire behind itself, fires faster main cannon shells, features an open turret hatch for its cupola machine gunner, and suffers a 50% tread slowdown for 6 seconds when hitting a landmine.
	• Watchtower elevation now shifts the player's hitbox up to the upper floors so ground-level fire hits the tower structure below.
	• Paced allied reinforcement spawns by wave (Rifleman Wave 1+, Medic Wave 10+, Machine Gunner Wave 20+, Ammo Soldier 2× rarer at Wave 25+, Shield Soldier Wave 35+, Horn Soldier Wave 50+, Rocketeer Wave 65+, Sharpshooter Wave 75+).
	• Medics heal at full speed when the player stands still (1/4 speed while moving); enemies wait 0–5s after spotting targets before throwing grenades; mounted MGs cool faster on snow days, and burning effects last longer on hot days.
• Modular Codebase & Visual Polish:
	• Split game.js into modular root-level scripts (armory.js, waves.js, story.js) while preserving index.html and auth* compatibility.
	• Upgraded weapon silhouettes (stocks, drum mags, scopes, barrels), added 1936-style ruined buildings to the horizon, fixed mounted MG double muzzle flashes, and sped up auto-wrapped story slides.


v2.3.0 Changes

• First-Launch Language Selector & Single-Language UI: Added a full-screen English / Simplified Chinese selector on first visit and a live language toggle in Settings (fieldLang), eliminating bilingual overlap across HUD cards, artillery sights, Engineer unit labels, menus, and intro/ending slideshows.
• WWII Weapon Names & Reordered Armory: Updated weapon and throwable names to fit the 1937 setting (Type 24 Rifle, ZB-26 LMG, Grenade Rifle, AT Launcher, Submachine Gun, Light Sniper, Burst Pistol, Stick Grenade) and organized all three armory rows (Main, Sidearm, Throwable) in progression order.
• Redesigned Armory Cards & Wave Unlocks: Replaced the old armory grid with compact, readable weapon cards showing equipped state (EQUIPPED / 已装备) and wave unlock milestones (Wave 1 / 20 / 35 / 50 / 75 / 100), persisted across sessions via fieldStats.
• New Main Weapon — Light Sniper (m10): Added the Sharpshooter's portable scoped rifle (250 body / 480 headshot, 1.15s cooldown, 5-round magazine, 30% bullet penetration), unlocking at Wave 100.
• Weapon, Throwable & Wave Tempo Rebalance:
	• Main Weapons: Scaled base DPS progressively (Type 24 Rifle < Grenade Rifle < ZB-26 LMG < Tier 4 Trio), with AT Launcher, Submachine Gun, and Light Sniper balanced around ~215 Base DPS with distinct range/fire-rate trade-offs.
	• Sidearms: Balanced fast vs. slow pairs (1912 fast light, Deagle slow heavy, Burst Pistol fast strong, Revolver slow strong) while keeping Horn unchanged.
	• Throwables & Wave Rest: Balanced Stick Grenade, Smoke, Flash, Flame bottle, and Landmine as tactical sidegrades, and tuned average wave rest intervals to 10s (Normal), 5s (Hard), and 2.5s (Extreme).
• Credits: Updated version to v2.3.0, preserved existing credits (Yutan626, Claude (AI) & Gemini (AI)), and added dum=me and Dread under Playtesters.

v2.2.0 Changes

• Added authentication and cloud-save scaffolding (auth.js, auth-config.js, auth.css) and minor stability fixes.

v2.1.0 Changes

• Authentication & Cloud Save Structure: Added placeholder scaffolding (auth.js, auth-config.js, auth.css) linked in index.html for upcoming account sign-up, login, and cloud progress sync (fieldStats, fieldAch, fieldBoard).
• Sapper Trap Fix: Landmine kills against enemy transport trucks now properly count toward the Sapper Trap achievement, while non-mine explosions no longer trigger false counts.
• File Structure: Added auth.js, auth-config.js, and auth.css to the root directory.

v2.0.0 — Combat Direction & Tank Balance Fixes


New Units, Weapons & Equipment

• Allied & Enemy Horn Soldiers (号角手): Blow distinct Chinese & Japanese bugle calls (10s buff granting +10% DMG & +10% DEF to nearby allies, blowing more frequently in late waves) and execute low-HP enemies in melee with brass horn pokes.
• Player Sidearm: War Horn (号角 Horn): Equip at the base armory for 20 bugle charges (+10% DMG & +10% DEF aura) before shattering, plus execute-scaling melee pokes.
• Allied Sharpshooter (神射手): Scoped marksman armed with a 4-round high-damage rifle (110 body / 210 headshot) who takes cover at the hill-crest sandbag (1675) and prioritizes high-value enemy targets.
• Enemy Shield Soldier (盾牌兵): Armored frontline breacher (300 HP, 10% stationary resistance + shield block) who pushes straight forward without hiding behind sandbags.
• Enemy Transport Truck (运兵车): Heavy troop carrier with front-cab armor, 1.8x explosive vulnerability, 4 individually breakable wheels (-25% speed per broken wheel; immobilized at 0/4), and 5 infantry passengers (with geometric casualty odds if destroyed before unloading).
• Player & Horn Guy Landmines (地雷 Mine): Equip Landmines (4 capacity) at the base and plant them in front of the watchtower (2s ground placement timer).

Combat, AI & Wave Progression Balance

• Paced Enemy Progression: Machine Gunners (Wave 15), Grenadiers (25), Horn Soldiers (40), Medics (50), Rocketeers (60), Chargers (70), Shield Soldiers (80), Suicide Cars (90), Open Mortar Trucks (100), Transport Trucks (120), and Tanks (140+), with automatic main reinforcement arrival at Wave 222.
• Weapon & Unit Tuning: Rifle cooldown set to 0.75s; Front Mounted MG aims freely with cursor (25 dmg); Shield Guy HP increased to 300 (+10% stationary resistance); Mines deal +50% damage to vehicles; Tank speed set to 22 with separated cupola gunner vs. hull hitboxes; Medic healing tuned (8 HP/s aura, 12 HP/s player aura, 1/4 while player moves); Engineer speed tuned (135) and charges when enemy capture reaches 75%.
• Smarter AI & Dynamic Waves: Variable rest intervals between waves centered on each difficulty's average; allies step out of Molotov flame pools; Horn Guys only blow when enemies are within range; 50% Frag / 16.7% Flash, Smoke, Flame ally loadouts.

UI, Visuals & Performance

• Tactical Battle HUD: Compact, unified top and bottom HUD cards, custom steady-aiming reticle, compact k / m / b number formatting, and a 4-second top-right Achievement Unlocked toast.
• 72 Achievements (6 Full Pages): Added 12 nuanced skill-based medals across a clean 3 × 4 grid.
• Title Screen, Settings & Epilogue Polish: Metallic gold title screen, "Multiplayer Recommended · Coming Soon" note on Hard & Extreme, 10-second hold Reset Account bar in Settings, brighter night visibility, crisp bullet trails, flashbang stun indicators (✦), and cleaner 2026 Memorial Grave epilogue rendering.
• 60 FPS Performance: Eliminated emoji strokeText stalls, throttled localStorage saves, added WebAudio voice limits, and culled off-screen terrain rendering.

Project Structure

Flat static web project. Keep every file in the same directory:
• index.html — page structure and controls
• style.css — interface and layout
• game.js — core game engine, combat, AI, and HUD
• armory.js — currency shop, wave unlock milestones, and armory cards
• waves.js — enemy/allied wave spawning and reinforcement march
• story.js — intro slideshow, historical epilogue, and endings
• extras.js — achievements, statistics, pause menu, touch controls
• menu.js — menus, language switcher, field guide, enemy roster
• auth.js, auth-config.js, auth.css — authentication and cloud-save scaffolding
• battle.mp3 — battle music
• ending.mp3 — ending music

Run

Open index.html in a modern browser, or publish all files in the repository root with GitHub Pages.
守卫前线 · Frontline Defense

Version: v2.3.0 — Weapon Progression, Light Sniper & Single-Language UI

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
• Enemy Transport Truck (运兵车, Wave 100+): Heavy troop carrier with front-cab armor, 1.8x explosive vulnerability, 4 individually breakable wheels (-25% speed per broken wheel; immobilized at 0/4), and 5 infantry passengers (with geometric casualty odds if destroyed before unloading).
• Player & Horn Guy Landmines (地雷 Mine): Equip Landmines (4 capacity) at the base and plant them in front of the watchtower (2s ground placement timer).

Combat, AI & Wave Progression Balance

• Paced Enemy Progression: Machine Gunners (Wave 15), Grenadiers (25), Horn Soldiers (40), Medics (50), Rocketeers (60), Chargers (70), Shield Soldiers (80), Suicide Cars (90), and Tanks + Transport Trucks (100+), with automatic main reinforcement arrival at Wave 222.
• Weapon & Unit Tuning: Rifle cooldown set to 0.7s (AI riflemen 1.5s); Revolver (65 dmg, 1.0s cd), 9mm Burst (16 dmg), and P50 (9 dmg) buffed; Front Mounted MG aims freely with cursor (25 dmg); Shield Guy HP increased to 300 (+10% stationary resistance); Mines deal +50% damage to vehicles; Tank speed increased to 22 with separated cupola gunner vs. hull hitboxes; Medic healing tuned (8 HP/s aura, 12 HP/s player aura); Engineer speed tuned (135) and charges when enemy capture reaches 75%.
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
• game.js — game engine, combat, waves, endings
• extras.js — achievements, statistics, pause menu, touch controls
• menu.js — menus, language switcher, armory cards, field guide, enemy roster
• auth.js, auth-config.js, auth.css — authentication and cloud-save scaffolding
• battle.mp3 — battle music
• ending.mp3 — ending music

Run

Open index.html in a modern browser, or publish all files in the repository root with GitHub Pages.
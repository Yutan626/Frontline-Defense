# 守卫前线 · Frontline Defense

**Version: `v2.6.0`** — Local Profile System, Account Login, Wave 0 Prep & Warfront UI Overhaul  
*(Looking for `v2.0.0` – `v2.5.2` patch notes? See [CHANGELOG.md](CHANGELOG.md).)*

---

## `v2.6.0` Changes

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

---

## Project Structure

Flat static web project:
* `index.html` — page structure, controls, and script load order
* `style.css` — interface, responsive layout, and mobile touch controls
* `game.js` — core game engine, combat, AI, and input handling
* `render.js` — in-battle frame and HUD
* `render/units.js` — soldiers, vehicles, weapons, and props
* `render/sky.js` — distant battlefield, planes, and craters
* `render/menu-scene.js` — animated main menu background
* `save/profile.js` — save data, migration, recovery, and anti-cheat vault
* `assets/armory.js` — currency shop, wave unlock milestones, and armory cards
* `assets/upgrades.js` — permanent coin upgrades and shop tabs
* `assets/waves.js` — enemy/allied wave spawning and reinforcement march
* `assets/story.js` — intro slideshow, historical epilogue, and endings
* `extras.js` — achievements, stat tracking, pause menu, and account reset
* `menu.js` — menus, language switcher, field guide, enemy roster
* `auth/auth.js`, `auth/auth-config.js`, `auth/auth.css` — local profile card, login/signup modal, battle-scarred UI theme, and cloud-save scaffolding
* `music/battle.mp3` — battle music
* `music/ending.mp3` — ending music
* `music/horn.mp3` — war horn bugle audio
* `CHANGELOG.md` — full archive of older updates (`v2.0.0` – `v2.5.2`)

---

## Run
Open `index.html` in a modern browser, or publish all files to GitHub Pages / Firebase Hosting.

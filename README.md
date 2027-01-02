# 守卫前线 · Frontline Defense

**Version: `v2.7.0`** (`01/01/2027`) — Mobile Controls, Armory Shop Fixes, Focus Fire, Aggressive Wave Pacing & Tiered Achievement Rewards  
*(Looking for `v2.0.0` – `v2.6.0` patch notes? See [CHANGELOG.md](CHANGELOG.md).)*

---

## `v2.7.0` Changes (`01/01/2027`)

* **Mobile Touch Controls & Landscape Ergonomics (`extras.js`, `style.css`):**
  * Added a 15% joystick inner deadzone, smoother velocity curves, and viewport-scaled aiming reach for tighter touch control.
  * Repositioned Pause (`Ⅱ`), Rally (`⚑`), and Weapon Swap (`⇄`) buttons to the top HUD edges so they no longer overlap bottom thumb zones or trigger accidental presses.
  * Added dedicated mobile buttons for **Focus Fire (`🎯`)** and **HQ Bunker Rest (`🛏`)**, giving touch players 100% feature parity with PC keyboard controls.
  * Hooked into `window.visualViewport` alongside `orientationchange` so mobile browser bars never clip controls in landscape mode.
* **Armory & Upgrades Shop Layout Fix (`assets/upgrades.js`, `style.css`):**
  * Fixed weapons and upgrade cards rendering off-screen on mobile and smaller displays (`dum=me` feedback).
  * Converted the Armory into a smooth, vertically scrollable modal sheet with sticky coin/tab headers and responsive 2- and 3-column card grids so every weapon, throwable, and upgrade purchase button stays visible and accessible.
* **New Player Ability — Focus Fire (`game.js`, `render.js`, `extras.js`, `menu.js`):**
  * Press **`V`** on PC (or tap **`🎯`** on mobile) to mark the enemy target nearest your crosshair for **8 seconds** (22-second cooldown).
  * All allied troops prioritize the marked target and gain **+20% fire rate** and **+25% accuracy** against it, automatically transferring remaining duration if the target falls early.
* **Escalated Wave Pacing & Fast-Clear Surge (`game.js`):**
  * **10-Second Fast-Clear Surge (All Difficulties):** Defeating a wave within **10 seconds** of its start automatically triggers the next wave immediately.
  * **Normal:** Next wave arrives every **2.5 – 5.0 seconds**.
  * **Hard:** Next wave arrives every **0 – 2.5 seconds** (including instant back-to-back waves).
  * **Extreme:** Next wave triggers immediately whenever **0 – 5 enemies** remain alive on the field.
* **Tiered Achievement Coin Rewards (`extras.js`, `menu.js`, `style.css`):**
  * Replaced the flat 100-coin payout with difficulty-scaled rewards across 10 tiers (`100 🪙` to `1,000 🪙` max), displaying each medal's coin reward on its Achievement card and unlock toast.
* **Full Bilingual Localization Audit (`game.js`, `assets/armory.js`, `assets/waves.js`, `auth/auth.js`, `menu.js`):**
  * Ensured every HUD banner, callout, modal, and difficulty label switches cleanly between English and Simplified Chinese with zero untranslated strings.

---

## Project Structure

Flat static web project:
* `index.html` — page structure, controls, and script load order
* `style.css` — interface, responsive layout, and mobile touch controls
* `game.js` — core game engine, combat, AI, Focus Fire, and wave timers
* `render.js` — in-battle frame and HUD
* `render/units.js` — soldiers, vehicles, weapons, and props
* `render/sky.js` — distant battlefield, planes, and craters
* `render/menu-scene.js` — animated main menu background
* `save/profile.js` — save data, migration, recovery, and anti-cheat vault
* `assets/armory.js` — currency shop, wave unlock milestones, and armory cards
* `assets/upgrades.js` — permanent coin upgrades and shop tabs
* `assets/waves.js` — enemy/allied wave spawning and reinforcement march
* `assets/story.js` — intro slideshow, historical epilogue, and endings
* `extras.js` — achievements, tiered coin rewards, stat tracking, mobile touch controls, pause menu, and account reset
* `menu.js` — menus, language switcher, field guide, enemy roster
* `auth/auth.js`, `auth/auth-config.js`, `auth/auth.css` — local profile card, login/signup modal, battle-scarred UI theme, and cloud-save scaffolding
* `music/battle.mp3` — battle music
* `music/ending.mp3` — ending music
* `music/horn.mp3` — war horn bugle audio
* `CHANGELOG.md` — full archive of older updates (`v2.0.0` – `v2.6.0`)

---

## Run
Open `index.html` in a modern browser, or publish all files to GitHub Pages / Firebase Hosting.

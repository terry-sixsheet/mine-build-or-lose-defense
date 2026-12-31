# Mine Build or Lose Defense

A tiny Minecraft-style tower defense. 15 maps, 5 difficulties, a 10-wave campaign, an endless mode with
24 towers, and online co-op for Endless (up to 10 players). No install, no build step.

## Run it

Double-click `index.html`, or serve the folder:

```powershell
python -m http.server 8765
```

then open http://localhost:8765/

## Start screen

**🎬 Meet the mobs & towers** opens an animated intro: one short card per mob (13) and per tower (24), each showing
what it does in a little scene, with its stats underneath. It plays by itself the first time someone opens the game;
after that it's a button under the title. Use Prev / Next (or ← →), Pause (or Space, or tap the picture), and Skip (or Esc).

1. **Map** – pick one of 15 layouts (thumbnails show the road). Village Loop is the hand-drawn original.
   The last four (📱 Tall Serpent, Three Pillars, Spiral Drop, Stairwell) are **portrait maps** on a 13×22 grid:
   tall and narrow so they fill a phone held upright, with tiles about twice as big as the wide maps.
2. **Difficulty** – the chart shows exactly what each level changes:

| | Enemy HP | Enemy speed | Rewards | Start 💎 | ♥ |
|---|---|---|---|---|---|
| Easy | ×0.8 | ×0.9 | ×1.3 | 250 | 15 |
| Normal | ×1.0 | ×1.0 | ×1.0 | 150 | 10 |
| Medium | ×1.3 | ×1.05 | ×0.9 | 150 | 8 |
| Hard | ×1.7 | ×1.15 | ×0.8 | 120 | 6 |
| Nightmare | ×2.5 | ×1.3 | ×0.7 | 100 | 3 |

3. **Mode** – *Campaign* is the 10-wave game with the 4 core towers. *Endless* plays the same 10 waves, then keeps
   generating bigger waves forever (+12% enemy HP per wave, more of everything, extra Wardens) and unlocks the
   20 bonus towers. Your best wave per map and difficulty is remembered.

4. **Co-op (Endless only)** – one player presses **Host co-op** and gets a random 6-digit **join code**.
   Up to 9 friends (10 players in total) type that code and press **Join**. The host picks the map and difficulty and presses PLAY.
   - Everyone has **their own emeralds** (each starts with the difficulty's starting money) and their own towers.
     A coloured P1–P4 badge marks who owns each tower; only the owner can upgrade or sell it.
   - A kill pays the player whose tower landed the killing blow. Emerald Mines pay their owner. Every player gets the wave bonus.
   - **Hearts are shared.** Anyone can start the next wave or change the speed.
   - If a player leaves mid-game, their towers and emeralds go to the host. If the host leaves, the game ends.
   - It needs internet: players connect peer-to-peer (WebRTC) through the free public PeerJS server, loaded from
     unpkg.com. Some strict company or school networks block peer-to-peer connections.
   - The host's computer runs the game. It keeps running if the host switches tabs.

## How to play

- Pick a tower in the right panel (or press its key), click a grass tile to build. Right-click / `Esc` cancels.
- **On a phone or tablet held upright** the map stays pinned on top while the panel scrolls underneath; held sideways,
  the map sits on the left with the panel beside it. Start Wave and Speed always stay in view. Tap a tile once to preview the tower and its
  range, tap the same tile again to build. The start menu becomes a scrolling single column.
- Click a built tower to **Upgrade** (max level 5) or **Sell** (70% refund).
- `Space` or **Start Wave** sends the next wave. `F` cycles game speed ×1 / ×2 / ×3. `M` or the **Sound** button mutes.
- Sound effects are generated in the browser (Web Audio), so there are no audio files. They start after your first click, which browsers require. Volume and every sound live in the `SFX` block of `index.html`.
- Enemies walk the dirt path from the purple portal to the village house. Each leak costs hearts.
- Clear wave 10 to win.

## Towers

| Tower | Cost | Upgrades | What it does |
|---|---|---|---|
| Fishing Rod | 60 | 50 / 80 / 120 / 170 | A standalone rod. Summons **TNT** onto the nearest path point; the TNT runs **backward** along the track. Lv1–2: passes through 2 enemies (damaging them), explodes on the 3rd. Lv3: **explodes on its first hit**, keeps travelling, passes through 10 more enemies (14 at Lv4, 18 at Lv5), then explodes for good. |
| Sword | 50 | 40 / 70 / 110 / 160 | A standalone sword planted in the grass. Short range; every swing hits **all** enemies in range. |
| Crossbow | 80 | 60 / 100 / 150 / 220 | A standalone crossbow. Long range, single arrow at the enemy furthest along the path. Shows an aim line to its target. |
| Player General | 120 | 110 / 160 / 230 / 320 | The only character tower. Soldiers orbit the General (1 → 5 → 9 → 13 → 17) and charge enemies that come near. Dead soldiers respawn. |

Towers show their level with coloured pips (grey → purple → gold → diamond → ruby); Lv3 and up sparkle. Hover any tower to see its range.

## Bonus towers (Endless mode)

| Tower | Key | Cost | What it does |
|---|---|---|---|
| Snow Golem | 5 | 70 | Snowballs **slow** enemies to half speed. |
| Lava Bucket | 6 | 90 | Short-range **burn aura**: constant damage to everything in range, no cooldown. |
| Bee Hive | 7 | 85 | Bees chase enemies and **poison** them (damage over time). |
| Lightning Rod | 8 | 130 | **Chain lightning** that jumps to 3 / 5 / 8 / 10 / 12 nearby enemies. |
| TNT Cannon | 9 | 150 | Slow bomb with **splash** damage on impact. |
| Beacon | 0 | 160 | No attack. **Buffs** damage of every tower in range by +25 / 45 / 70 / 100 / 135%. |
| Emerald Mine | Q | 120 | No attack. **Income**: +3 / 6 / 10 / 15 / 21 emeralds every 5 s. |
| Jukebox | W | 140 | **Stuns** every enemy in range for 1 / 1.5 / 2 / 2.5 / 2.8 s. |
| Wither Skull | E | 140 | A skull that **pierces** every enemy along a straight line. |
| Enderman | R | 170 | **Teleports** the leading enemy 4 / 6 / 8 / 10 / 12 tiles back down the track. |
| Sniper | T | 350 | Shoots the mob with the **most HP left anywhere on the map**: 1000 / 1750 / 3000 / 5000 / 8000 damage, 5.5 s reload, range 100,000,000 tiles. |
| 4th in Command | Y | 400 | Surrounded by **1 / 5 / 9 / 13 / 17 Player Generals**, each with 9 soldiers (9 / 45 / 81 / 117 / 153 soldiers). |
| 3rd in Command | U | 2,500 | Surrounded by **1 / 5 / 9 / 13 / 17 Lv3 4th in Command** towers (81 / 405 / 729 / 1,053 / 1,377 soldiers). |
| 2nd in Command | I | 12,000 | Surrounded by **1 / 5 / 9 / 13 / 17 Lv3 3rd in Command** towers (729 / 3,645 / 6,561 / 9,477 / 12,393 soldiers). |
| 1st in Command | O | 70,000 | Surrounded by **1 / 5 / 9 / 13 / 17 Lv3 2nd in Command** towers (6,561 / 32,805 / 59,049 / 85,293 / 111,537 soldiers). Upgrades: 80,000 / 90,000 / 100,000 / 110,000. |
| God | P | 59,999 | No attack. **Cuts the reload** of every tower in range by 199.99999 seconds (never below 0.2 s), so everything in range fires every 0.2 s. Upgrades only widen its range (3 to 5 tiles): 20,000 / 25,000 / 30,000 / 35,000. |
| 100-Player Emerald Mine | A | 1,000,000,000 | No attack. 100 players dig **2,000 / 5,000 / 9,000 / 14,000 / 20,000 emeralds** every 5 s. Upgrades: 20,000,000 / 30,000,000 / 40,000,000 / 50,000,000. |
| God Sniper | S | 200,000 | Shoots the toughest mob anywhere for 100,000 / 250,000 / 500,000 / 1,000,000 / **infinite** damage, 200 s reload. Holds its shot for mobs with 1,000+ HP. A boss with phases loses one phase per shot. Upgrades: 100,000 / 150,000 / 200,000 / 250,000. |
| Herobrine | D | 10,000,000 | **God tier: unlock for ♦ 10.** Lightning Storm every 10 s: hits the 5 / 6 / 7 / 8 / 10 toughest mobs anywhere for 2M / 3M / 4M / 6M / 10M each. Upgrades: 5M / 10M / 15M / 20M. |
| Wither Storm | G | 25,000,000 | **God tier: unlock for ♦ 25.** World Devourer every 15 s: hits every mob on the map for 5M / 7.5M / 10M / 15M / 25M each. Upgrades: 15M / 20M / 30M / 40M. |

God does not speed up the god tier towers. Each rank's Lv1 is as strong as the rank below at Lv3. A tower only simulates up to 81 soldiers (`SIM_SOLDIERS`); when
it commands more, each soldier you see stands for several (the tower's info panel says how many), with damage and HP
multiplied to match, so a 111,537-soldier army doesn't freeze the game.

Set `EXTRA_TOWERS_IN_CAMPAIGN = true` in the config to use them in Campaign too.

## Enemies

| Enemy | HP | Speed | Reward | Hearts lost if it leaks |
|---|---|---|---|---|
| Zombie | 1 | slow | 4 | 1 |
| Spider | 20 | fast | 8 | 1 |
| Warden | 1000 | very slow | 150 | 5 |
| Skeleton | 15 | medium | 7 | 1 |
| Creeper | 30 | medium | 10 | 1 |
| Witch | 40 | slow | 15 | 1 |
| Ravager | 350 | slow | 60 | 3 |
| **Baby Zombie** (boss) | **10,000** | fast (spider speed) | 500 | 10 |
| **Chicken Jockey** (boss) | **10,000** | fast | 400 | 20 |
| **Iron Golem 1.0** (boss) | **500,000** | very slow | 5,000 | 10 |
| **Iron Golem 2.0** (boss) | **600,000** | slow, but faster than 1.0 | 7,000 | 15 |
| **Black Stone Golem** (boss) | **600,000 + 700,000 + 2,000,000** (3 phases) | 1 square every 10 s | 5,000,000 | 100 |
| Obsidian Blook | 10,000 | slow | 100 | 6 |
| → Metal Blook | 1,000 | medium | 40 | 5 |
| → Door Blook | 500 | medium | 20 | 4 |
| → Rainbow Blook | 250 | medium | 15 | 3 |
| → Cow Blook | 200 | medium | 10 | 2 |
| → Red Blook | 30 | fast | 5 | 1 |

**Rubies (♦)** are permanent. They are saved in the browser, shown on the home page and never spent inside a game. Only the Black Stone Golem
drops them: 1 for whoever lands the killing blow (in co-op each player keeps their own). They unlock the two god tier towers for good.

**VIP pass**: clear wave 50 in Endless once (any map or difficulty) and every later game starts with double hearts. Rubies can't buy it.
In co-op one VIP doubles the shared hearts for the whole team. Without a player account, clearing the browser's data erases rubies, unlocks and the pass.

The golems and Blooks are **Endless only** and always have exactly the HP above (`flatHp`), on every difficulty and wave:

- **Blook**: from wave 12, every 3 waves, one more every 12 waves. Break a layer and the next one drops out on the spot.
- **Iron Golem 1.0**: waves 30, 40, 50 … **Iron Golem 2.0**: waves 35, 45, 55 …
- **Black Stone Golem**: waves 30, 35, 40 … Each phase starts at full health. Its speed never changes with difficulty or wave.

The other extra mobs each have a trick:

- **Skeleton** shoots your General's soldiers from 3 tiles away (4 damage every 1.5 s).
- **Creeper** explodes when killed: soldiers within 1.5 tiles take 30 damage.
- **Witch** heals every mob within 1.5 tiles by 6 HP every 2 s. Kill her first.
- **Ravager** is unstoppable: slow, stun and the Enderman's teleport do nothing to it.

- **Baby Zombie** is the boss: tiny, as fast as a spider, 10,000 HP, a boss bar across the top, and 10 hearts if it leaks.
  It appears in **Endless** in groups every 15 waves: one on wave 15, two on wave 30, three on wave 45 … and ignores the Endless HP multiplier.
  The four campaign towers cannot stop it (it crosses the map taking under 16% damage), so beating it means
  juggling it with Jukebox stuns, Enderman teleports and Snow Golem slows while everything else pours damage in.

- **Chicken Jockey** is a Baby Zombie riding a chicken. It appears in **Endless** in groups every 20 waves: one on wave 20,
  two on wave 40, three on wave 60 … When you kill the 10,000 HP chicken, a fresh **10,000 HP Baby Zombie jumps off**
  at that spot and keeps running. If the jockey leaks it costs 20 hearts (chicken and baby).

**From wave 20 on, every wave has a boss** (`BOSS_EVERY_WAVE_FROM`). Waves without one of the scheduled bosses above get a single
Baby Zombie (odd waves) or Chicken Jockey (even waves).

Wardens appear on waves 5, 8 and 10 (two of them). Skeletons start on wave 3, Creepers on 4, the Witch on 6, the Ravager on 7.

## Tuning

Everything is in the `CONFIG` block at the top of the `<script>` in `index.html`:
`TOWER_DEFS` (prices, upgrade costs, damage, cooldowns, TNT passes per level, soldiers per level, all bonus-tower
numbers), `ENEMY_DEFS` (HP, speed, rewards), `WAVES`, `DIFFICULTIES` (the chart), `MAPS` (each map is a list of
tile coordinates; add `cols`/`rows` for a custom grid size and `portrait:true` for a phone map), `genWave` /
`ENDLESS_HP` (endless scaling), `LEVEL_ACCENT`, `ORBIT_SPEED`, `MAX_PLAYERS` and `PLAYER_COLORS` (co-op), `SIM_SOLDIERS`, `MIN_COOLDOWN` (God tower floor).
`MAX_LEVEL` is 5; every per-level list in `TOWER_DEFS` needs that many entries. The General's soldier counts are `soldiers:[1,5,9,13,17]` in `TOWER_DEFS.general`.

## Your own art

Drop PNG files into `assets/` using the names in `assets/README.md`. The game loads them automatically and
falls back to the built-in pixel art for any file that is missing. See `GPT_ASSET_PROMPTS.md` for ready-made
prompts to generate the art with GPT.

## Player accounts

**👤 Save my progress** on the home page makes a player: a nickname plus a secret code such as `TIGER-482130-MOON`. No email or password.
Rubies, unlocked towers, the VIP pass and best waves are saved online and shared by every device that logs in. Playing without one still works.

- The server is one Vercel function, `api/account.mjs`. Saves live in an Upstash Redis database. Codes are stored only as a salted hash, so a lost code can't be recovered.
- Limits: 60 new rubies per hour per player, 15 wrong codes per 15 minutes. The game runs in the browser, so this stops easy cheating, not all cheating.
- If you change a tower's `unlock` price in `index.html`, change `PRICES` in `api/account.mjs` too.

**Switch it on (once):** in the Vercel dashboard open the project, then **Storage** → create an **Upstash Redis** database → connect it to the project
→ redeploy. That sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Until then the button stays hidden and everything is saved in the browser only.

**Test it locally:** `node scripts/dev-server.mjs` and open http://localhost:8766. It uses a pretend database that is wiped when it stops.

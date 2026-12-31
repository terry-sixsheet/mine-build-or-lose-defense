# assets/ — drop your sprites here

The game looks for these exact file names. Any file that is missing falls back to the built-in pixel art,
so you can add them one at a time.

## Required names

| File | What | Shown at |
|---|---|---|
| `zombie.png` | Zombie enemy | 40 px |
| `spider.png` | Spider enemy | 44 px |
| `warden.png` | Warden boss enemy | 64 px |
| `skeleton.png` | Skeleton enemy (with bow) | 42 px |
| `creeper.png` | Creeper enemy | 40 px |
| `witch.png` | Witch enemy | 44 px |
| `ravager.png` | Ravager mini-boss enemy | 60 px |
| `baby.png` | Baby Zombie boss (tiny!) | 30 px |
| `jockey.png` | Chicken Jockey boss (Baby Zombie riding a chicken) | 46 px |
| `iron1.png`, `iron2.png` | Iron Golem 1.0 and 2.0 bosses | 88 / 84 px |
| `blackgolem.png` | Black Stone Golem boss | 116 px |
| `blook1.png` … `blook6.png` | Blook layers: obsidian, metal, door, rainbow, cow, red | 46 → 30 px |
| `tower_rod.png` | Fishing Rod (level 1) — standalone rod, no base | 48 px |
| `tower_sword.png` | Sword (level 1) — standalone sword, no base | 48 px |
| `tower_crossbow.png` | Crossbow (level 1) — standalone crossbow, no base | 48 px |
| `tower_general.png` | Player General (level 1) — crowned player character | 48 px |
| `soldier.png` | Soldier summoned by the General | 30 px |
| `tnt.png` | TNT block summoned by the Fishing Rod | 24 px |

## Bonus towers (Endless mode)

| File | What |
|---|---|
| `tower_snow.png` | Snow Golem (pumpkin head, snow body) |
| `tower_lava.png` | Lava Bucket (iron bucket, lava spilling) |
| `tower_bees.png` | Bee Hive (striped hive, bees around it) |
| `tower_lightning.png` | Lightning Rod (copper rod, cyan spark) |
| `tower_cannon.png` | TNT Cannon (dispenser block on wheels) |
| `tower_beacon.png` | Beacon (glass block, blue beam) |
| `tower_mine.png` | Emerald Mine (emerald ore block) |
| `tower_jukebox.png` | Jukebox (wooden box, music disc) |
| `tower_wither.png` | Wither Skull (black skull) |
| `tower_enderman.png` | Enderman (tall black figure, purple eyes) |
| `tower_sniper.png` | Sniper rifle on a tripod |
| `tower_herobrine.png` | Herobrine |
| `tower_witherstorm.png` | Wither Storm |
| `tower_godsniper.png` | God Sniper (white and gold rifle) |
| `tower_mine100.png` | 100-Player Emerald Mine |
| `tower_cmd4.png` | 4th in Command (General in a red coat) |
| `tower_cmd3.png` | 3rd in Command (General in a green coat) |
| `tower_cmd2.png` | 2nd in Command (General in a teal coat) |
| `tower_cmd1.png` | 1st in Command (General in a black coat) |
| `tower_god.png` | God (white robe, golden halo) |

All shown at 48 px; same `_2` to `_5` per-level naming applies.

## Optional per-level tower art

`tower_rod_2.png`, `tower_rod_3.png`, `tower_sword_2.png`, `tower_sword_3.png`,
`tower_crossbow_2.png`, `tower_crossbow_3.png`, `tower_general_2.png`, `tower_general_3.png`.
If a level file is missing the level-1 PNG is used for every level (coloured pips under the tower still show the level).
If no PNG exists at all, the built-in art is tinted grey / purple / gold / diamond / ruby per level.

## Format rules

- **Square PNG**, any size (64×64 or 128×128 recommended). It is scaled to the sizes above with pixelated rendering.
- **Transparent background.** If your generator cannot do transparency, use a solid **magenta `#FF00FF`**
  background — the game keys it out automatically. (Note: auto-keying only works when served over http,
  not when opened as `file://`. Use `python -m http.server` in that case, or make the PNG transparent.)
- One sprite per file, centered, filling most of the canvas, no text, no drop shadow, no ground/background.
- **Enemies and the soldier must face RIGHT.** The game mirrors them when they walk left.
- Towers are drawn front-facing (viewed from slightly above), standing on nothing — the grass tile is drawn by the game.
  **No pedestals, turrets, stone bases or buildings**: the rod, sword and crossbow are the objects themselves, lying/planted on the ground.

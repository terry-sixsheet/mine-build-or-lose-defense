# GPT prompts for Blocky Defense art

Copy the **STYLE BLOCK** once at the top of your GPT chat, then paste one asset prompt at a time.
Save each result as the file name shown, into the `assets/` folder. Missing files just use the built-in art.

---

## STYLE BLOCK (paste first, once)

```
You are generating sprites for a 2D Minecraft-style tower defense game. Follow these rules for EVERY image:

STYLE
- Minecraft look: blocky, cube-based shapes, flat faces, hard edges, chunky pixel-art texture, no smooth curves.
- Bright, saturated, simple colors. 2–3 shades per material (base, highlight, shadow). No gradients, no glow, no lens flare.
- Viewed from the front, slightly above (about 20° down), like a Minecraft character render.

FORMAT
- One single object per image, perfectly centered, filling about 85% of the canvas.
- Square image, 1024×1024.
- FULLY TRANSPARENT BACKGROUND (PNG with alpha). If you absolutely cannot do transparency, use a solid flat magenta (#FF00FF) background and nothing else.
- No ground, no shadow on the floor, no scenery, no text, no watermark, no frame, no border.
- Keep the silhouette readable when shrunk to 48×48 pixels: big simple shapes, strong outline contrast.

CONSISTENCY
- All images must look like they belong to the same game. Same lighting (light from top-left), same pixel density, same outline weight.
```

---

## ENEMIES (must face RIGHT — the game mirrors them)

### `zombie.png`
```
Sprite: Minecraft-style Zombie. Green skin, dark-green eye sockets, torn teal shirt, dark purple pants. Arms stretched straight forward like a classic zombie. Standing pose, facing RIGHT (side-front 3/4 view). Walking slowly. Apply the STYLE BLOCK.
```

### `spider.png`
```
Sprite: Minecraft-style Spider. Black-grey blocky body, 8 thin black legs spread wide, 8 glowing red eyes in two rows on the front. Low, wide, crouched silhouette. Facing RIGHT. Apply the STYLE BLOCK.
```

### `warden.png` (boss, drawn bigger than the others)
```
Sprite: Minecraft-style Warden boss. Huge, tall, hulking dark-teal body with no eyes, glowing cyan sculk veins on the chest, two short curved horns on top, very long arms hanging down, massive feet. Intimidating slow-walking pose, facing RIGHT. Must read as much bigger and heavier than a zombie. Apply the STYLE BLOCK.
```

### `skeleton.png`
```
Sprite: Minecraft-style Skeleton. Bone-white blocky body, dark eye sockets, holding a wooden bow in front. Thin, upright, slightly creepy. Facing RIGHT. Apply the STYLE BLOCK.
```

### `creeper.png`
```
Sprite: Minecraft-style Creeper. Bright green blocky body with a mottled texture, the classic black sad face (two square eyes, downturned mouth), four stubby legs, no arms. Facing RIGHT. Apply the STYLE BLOCK.
```

### `witch.png`
```
Sprite: Minecraft-style Witch. Tall black pointed hat, pale face with a green warty nose, dark purple robe, holding a small glowing pink potion bottle. Facing RIGHT. Apply the STYLE BLOCK.
```

### `ravager.png` (mini-boss, drawn bigger)
```
Sprite: Minecraft-style Ravager. Huge, wide, dark grey-brown beast with a massive head, two thick curved horns, red eyes, white tusks, four heavy legs and iron plating on its back. Charging pose, facing RIGHT. Must read as much bigger and heavier than a zombie. Apply the STYLE BLOCK.
```

### `baby.png` (the boss, shown very small in game)
```
Sprite: Minecraft-style BABY ZOMBIE. Same green skin and teal shirt as the Zombie but with an oversized head on a tiny body, arms out, mid-sprint pose, with a faint menacing red glow around it. Chunky and readable even at 30 pixels. Facing RIGHT. Apply the STYLE BLOCK.
```

### `soldier.png` (summoned by the Player General, faces RIGHT)
```
Sprite: Minecraft-style human soldier (Steve-like). Light skin, short brown hair, wearing light-grey iron armor chestplate and helmet, blue pants, holding a small iron sword in the right hand. Small, simple, readable. Facing RIGHT in a ready-to-fight pose. Apply the STYLE BLOCK.
```

---

## TOWERS (standalone objects on the ground — NO pedestals, turrets, stone bases or buildings)

The "towers" are not buildings. The Fishing Rod, Sword and Crossbow are the objects themselves, lying or planted
directly on a small patch of grass. The General is the only character.

Each tower has 3 levels. Level 1 is required. Levels 2 and 3 are optional but make upgrades feel great:
same object, more decorated / better material. Level colour language used in the game: **Lv1 plain/iron,
Lv2 purple enchanted, Lv3 gold with sparkles.**

### Fishing Rod — `tower_rod.png`, `tower_rod_2.png`, `tower_rod_3.png`
```
Sprite: Minecraft-style FISHING ROD, standalone. A long wooden fishing rod planted in a small patch of grass, angled up to the upper-right, with a thin fishing line hanging from the tip and a small grey hook at the end. NO dock, NO platform, NO building, NO character. Front view, slightly from above. Apply the STYLE BLOCK.

Level 1: plain oak rod, small iron reel.
Level 2 (tower_rod_2.png): same rod with a glowing purple gem set in the handle and a faint purple enchantment shimmer.
Level 3 (tower_rod_3.png): golden rod with a big purple gem, gold reel, yellow sparkles around it.
```

### Sword — `tower_sword.png`, `tower_sword_2.png`, `tower_sword_3.png`
```
Sprite: Minecraft-style SWORD, standalone. A big diamond sword (light-blue blade) planted upright in a small patch of grass, blade pointing up, gold cross-guard, brown handle. NO pedestal, NO stone base, NO character. Front view, slightly from above. Apply the STYLE BLOCK.

Level 1: diamond sword, plain.
Level 2 (tower_sword_2.png): same sword with a purple gem in the cross-guard and a purple enchantment glow along the blade.
Level 3 (tower_sword_3.png): gold-trimmed sword, large purple gem, bright blue-white glowing blade, yellow sparkles.
```

### Crossbow — `tower_crossbow.png`, `tower_crossbow_2.png`, `tower_crossbow_3.png`
```
Sprite: Minecraft-style CROSSBOW, standalone. A wooden crossbow resting on a small patch of grass, pointing UP (away from the viewer), bowstring drawn, one arrow loaded. NO stand, NO tripod, NO tower, NO character. Front view, slightly from above. Apply the STYLE BLOCK.

Level 1: plain oak crossbow with an iron arrow tip.
Level 2 (tower_crossbow_2.png): purple enchantment glow on the limbs, purple-tipped arrow.
Level 3 (tower_crossbow_3.png): gold-reinforced crossbow, glowing purple-and-gold arrow, yellow sparkles.
```

### Player General — `tower_general.png`, `tower_general_2.png`, `tower_general_3.png`
```
Sprite: Minecraft-style PLAYER GENERAL. A Steve-like Minecraft player character wearing a small GOLD CROWN and a royal BLUE tunic with a gold crown emblem on the chest, dark pants, standing proudly facing the viewer. He is the only character among the towers. NO soldiers in this image (they are separate). Front view, slightly from above. Apply the STYLE BLOCK.

Level 1: blue tunic, simple gold crown.
Level 2 (tower_general_2.png): blue tunic with purple cape, crown with a purple gem, iron sword in hand.
Level 3 (tower_general_3.png): gold-trimmed armor over the blue tunic, larger crown with gems, enchanted sword, yellow sparkles.
```

---

## BONUS TOWERS (Endless mode) — same rules: standalone object, no base

Each gets the same Lv2 purple / Lv3 gold treatment if you want per-level files.

### `tower_snow.png`
```
Sprite: Minecraft-style SNOW GOLEM. Two stacked white snow cubes with a carved orange pumpkin head on top, two stick arms. Standalone on a small grass patch. Apply the STYLE BLOCK.
```
### `tower_lava.png`
```
Sprite: Minecraft-style IRON BUCKET tipped slightly, bright orange-yellow LAVA spilling out and pooling at its base with a few glowing specks. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_bees.png`
```
Sprite: Minecraft-style BEE NEST: a yellow-and-brown striped block with a dark hole in the front, with 2 small blocky bees hovering beside it. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_lightning.png`
```
Sprite: Minecraft-style LIGHTNING ROD: a tall thin copper rod on a small stone base, with a bright cyan electric spark crackling at the tip. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_cannon.png`
```
Sprite: Minecraft-style TNT CANNON: a grey stone DISPENSER block with a dark square muzzle facing the viewer, sitting on two small red TNT blocks as wheels. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_beacon.png`
```
Sprite: Minecraft-style BEACON: a glass block with a glowing cyan core on a dark stone pyramid base, a thin bright cyan beam shooting straight up. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_mine.png`
```
Sprite: Minecraft-style EMERALD ORE block: grey cobblestone cube with bright green emerald chunks embedded, a small iron pickaxe leaning against it. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_jukebox.png`
```
Sprite: Minecraft-style JUKEBOX: a dark oak wooden box with a slot on top and a black music disc with a red centre sticking out, small pink music notes floating above. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_wither.png`
```
Sprite: Minecraft-style WITHER SKELETON SKULL: a black cube-shaped skull with white eye sockets and jagged teeth, mounted on a short dark stick. Standalone on grass. Apply the STYLE BLOCK.
```
### `tower_enderman.png`
```
Sprite: Minecraft-style ENDERMAN: a very tall thin black blocky figure with long arms and legs and glowing purple eyes, small purple particles floating around it. Standalone on grass, facing the viewer. Apply the STYLE BLOCK.
```

---

## PROJECTILE

### `tnt.png`
```
Sprite: Minecraft-style TNT block. A red cube with a white horizontal band in the middle that reads "TNT" in black blocky letters, a short grey fuse on top with a tiny spark. Chunky and readable at 24 pixels. Front view, slightly from above. Apply the STYLE BLOCK.
```

---

## OPTIONAL — one combined sheet instead of single files

If you prefer to generate everything at once and cut it up yourself:

```
Create a sprite sheet, 4 columns × 3 rows, each cell 256×256 on a flat magenta (#FF00FF) background, thin magenta gaps between cells, no labels. Cells left-to-right, top-to-bottom:
1 Zombie, 2 Spider, 3 Warden boss, 4 Soldier, 5 Skeleton, 6 Creeper, 7 Witch, 8 Ravager (all facing RIGHT),
9 standalone Fishing Rod, 10 standalone Sword, 11 standalone Crossbow (no bases or buildings), 12 crowned Player General.
Then a second sheet: 1 TNT block, 2–11 the ten bonus towers in the order listed above, 12 empty.
Apply the STYLE BLOCK to every cell.
```
Then crop each cell to its own PNG with the names above.

---

## Checklist before dropping into `assets/`

- [ ] File name matches exactly (lowercase, underscores).
- [ ] Square PNG, transparent (or solid #FF00FF) background.
- [ ] Enemies and soldier face RIGHT.
- [ ] Rod, Sword and Crossbow are standalone objects: no pedestal, stand, turret or building.
- [ ] Nothing but the sprite: no ground, no text, no shadow.
- [ ] Still readable when you zoom out to thumbnail size.

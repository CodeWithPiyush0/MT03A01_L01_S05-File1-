# Art for the game «मिठाई फ़ैक्टरी» — ROUND 4 (2026-12-10) — the moulded insert in the sweet box — prompt for Codex

**DONE (2026-12-10):** `art_source/sweet_insert/box5_insert.png` (2080 × 900, registered to the guide), exported
`assets/game/box5_insert.webp` and wired in; it replaces the code-drawn hollows.

Asked for by the SME: the box should look like a real sweet box, every sweet fitting its place exactly. The game now has a
moulded insert with a hollow cut for each sweet (3 square bays for the boxes of 100, 9 long channels for the packs of 10,
10 round cups in 2 rows of 5 for the single sweets). Today the hollows are drawn in code (soft shaded shapes); this picture
replaces them. Put the PNG in `art_source/sweet_insert/`; I convert it to WebP and wire it in.

**Placement guide (use it):** `art_source/sweet_insert/insert_guide.png` — `box4_back` at 2080 × 900 with every hollow
outlined exactly where the game puts the sweets (blue: the 3 bays, green: the 9 channels, orange: the 10 cups; thin pink:
each compartment's floor). The insert must match these outlines; the sweets are placed on them by code.

## `box5_insert.png`, 2080 × 900 (the same canvas as `box4_back.webp`, so it lies on it exactly)

> The moulded cream paper-pulp / card insert that lies **on the floor** of the open sweet box `assets/game/box4_back.webp`
> (edit on top of that picture so it lines up, then remove the box itself: **only the insert stays**, transparent
> everywhere else). Exactly the style of the box and the game (Treat Town style: soft, glossy 3D cartoon, rounded shapes,
> clean outlines). Soft light from the top left.
> - **Colour:** warm cream `#F6E3C8` / `#EFD3AE`, a little lighter than the box's floor, a very fine matte paper texture.
> - **It fills the three floors** (the thin pink outlines in the guide) and stops at the gold walls and dividers — it does
>   not cover them. Same perspective as the box: the side walls lean in toward the back.
> - **Hundreds (left, blue):** 3 shallow square bays side by side, each the blue outline: their fronts on the front edge
>   of the floor (y = 600), their backs at y ≈ 380; flat insert behind them up to the back wall.
> - **Tens (middle, green):** 9 long, narrow, round-ended channels, each the green outline (about 48 px wide, from y = 252
>   to y = 600), thin raised ridges between them, leaning with the box's perspective as drawn.
> - **Ones (right, orange):** 10 round cups in 2 columns × 5 rows, each cup the orange oval (68 × 36 px), like an egg
>   tray / ten-frame; the flat insert between the cups, with thin raised ridges.
> - Each hollow: a soft shadow on its top-left inner side, a lit lower-right inner side, a thin lit rim — clearly sunk into
>   the insert, but **empty** (no sweets in it). No text. Nothing cropped.

(Why so exact: the code seats each sweet on its outline. A hollow in another place would show a sweet half out of its cup.)

---

# Art for the game «मिठाई फ़ैक्टरी» — ROUND 3 (2026-12-09) — prompt for Codex

**DONE (2026-12-09):** Generated `art_source/codex3/sf_pole.png` (200 × 1220, transparent), exported
`assets/game/sf_pole.webp`, and applied it in place of the coded pole. Source and exact prompt:
`art_source/codex3/sf_pole-generation.json`. Normal/wide-screen review: `art_source/codex3/pole-review/index.html`.

Asked for by the user: the candy pole Swiftie peeks from (in the intro, at the screen's left edge) is drawn in code
today and "feels like it's pasted there, not part of the main art". Put the file in `art_source/codex3/` as PNG; I
convert it to WebP and wire it in. The game keeps the coded pole until it arrives.

It must be its own picture (not painted into the wall), because Swiftie stands **behind** it.

## `sf_pole.png`, 200 × 1220 (2× the size on screen)

> A tall candy-cane pole standing upright on the floor, seen straight from the front, in **exactly the style of the
> game's wall** (`assets/game/bg_front.webp`, Treat Town style: soft, glossy 3D cartoon, rounded shapes, clean
> outlines; reference also `F:\CG Game\Trouble-In-Treat_Town\LBD 1\assets\images\complete_machine_front.webp`).
> Soft light from the top left: a soft shine down the left side of the pole, a gentle shade down its right side.
> - **The shaft:** a straight vertical round pole, **116 px wide**, the **same width all the way down**, its centre on
>   x = 100, from about y = 120 to y = 1150. Candy pink `#F27BA8` / `#E0506A` and white `#FFF7FA` stripes spiralling
>   round it (like a candy cane, stripes about 45 px wide, slanting down to the left). Fully opaque, no gaps or holes.
> - **The top:** a round glossy pink candy ball, about 150 px across, sitting on the shaft's top, its top at y ≈ 10.
> - **The foot:** a short gold `#FFD04A` / `#F2A81B` round base, about 180 px wide and 60 px tall, its bottom at
>   y ≈ 1190, with a soft, see-through brown oval shadow on the floor under it (about 220 × 40, fading at the edges),
>   so the pole looks like it stands on the floor.
> - No text. Transparent background everywhere else. Nothing cropped at the edges.

(Why so exact: the game puts the shaft's centre at the stage's left edge and cuts Swiftie off just behind it while he
peeks. If the shaft is narrower, wavy or has gaps, his cut edge would show.)

---

# Art for the game «मिठाई फ़ैक्टरी» — ROUND 2 (build 10, 2026-12-08) — prompts for Codex

Asked for by the user (build 10): new Swiftie poses (point 2), a new open box that things go *into* (point 3), a better
pack of 10 (point 3). Put every file in `art_source/codex2/` as PNG; I convert them to WebP and wire them in. The game
keeps working on today's art until they arrive. (Round 1, below, is done and in the game.)

**For every item:** transparent PNG, the exact size given, nothing cropped at the edges, soft light from the top left.

## A. Swiftie — 12 poses (`sw_*.png`, each 800 × 1000)

**The character must be exactly Swiftie**, the same as the reference pictures in `art_source/swiftie_ref/` (use
`new_landing_swiftee_anim_f00.png` as the main reference, `peeking_talk_up_f30.png` for the face up close,
`sw_lg_celebrating_anim_f00.png` for a happy pose): a round white baby bird with soft blue-grey outlines, a tuft of
feathers on top, big blue eyes with white shines, pink cheeks, an orange beak, a **yellow zip hoodie with a smiley badge**,
a **brown satchel** on a strap across the body, blue shorts, white glove-like hands, orange feet. Keep **his own style**:
flat 2D cartoon with clean blue-grey outlines (not glossy 3D). Same size and proportions in every picture.

**Same frame for all 12:** canvas 800 × 1000; when standing he is about 760 px tall, his feet on the line y = 975, his
body centred on x = 400; he faces the viewer, turned a little to **his left / our right** (towards the machine).

| File | Pose |
|---|---|
| `sw_stand.png` | Standing, arms relaxed at his sides, friendly smile, **beak closed**. |
| `sw_stand_talk1.png` | **Exactly** `sw_stand.png` - every pixel the same - except the beak **half open** (talking). |
| `sw_stand_talk2.png` | **Exactly** `sw_stand.png` except the beak **wide open** (talking). |
| `sw_wave.png` | Standing, his right hand (our left) raised high and waving, happy, **beak closed**. |
| `sw_wave_talk1.png` | **Exactly** `sw_wave.png` except the beak half open. |
| `sw_wave_talk2.png` | **Exactly** `sw_wave.png` except the beak wide open. |
| `sw_peek.png` | Peeking in from the **left edge** of the picture: his head, one shoulder and one hand show, leaning in about 20°, curious happy eyes, beak closed; the rest of him is cut off by the picture's left edge (the game puts this edge at the screen's left edge). |
| `sw_walk1.png` … `sw_walk4.png` | A 4-picture **walk cycle** to our right (a cheerful bouncy step, satchel swinging a little): 1 left foot forward, 2 passing (body a bit higher), 3 right foot forward, 4 passing. Same height and baseline in all four, so they loop. |
| `sw_cheer.png` | Celebrating: jumping, both arms up, beak wide open in a big smile, eyes happy (curved), feet off the ground (the feet about 60 px above the baseline). |

(The talk pictures are for lip-sync: the game swaps closed / half / open while he speaks. If they are not pixel-identical
apart from the beak, his body will flicker. So make the closed one first, then **edit only the beak**.)

## B. The open sweet box, in layers (replaces `box_open` / `box_closed` / `box_ribbon`)

The user: "it looks like it's just pasted from top". So the new box is seen **from the front and a little above (about
25°)**, like a real open box on a table: we see its low front wall, the inside floor going back, and the back wall. The
sweets stand **inside** it, with the front wall hiding their bottoms, so they look put *in* the box. **No words on the
box** (no plate with text).

All four pieces are **the same canvas, 2080 × 900, lined up exactly** (the game stacks them on top of each other):
- `box2_back.png` - everything **except the front wall**: the back wall and the side walls (inside faces), the
  floor (cream paper liner), and **two gold dividers** making three compartments from left to right about
  **30 % / 48 % / 22 %** of the width (सैकड़ा / दहाई / इकाई). The floor must be empty.
- `box2_front.png` - **only the front wall**, about 260 px tall, its top edge (a gold trim) at about y = 600 and its
  bottom at about y = 860, pink with white polka dots like today's box, with the front ends of the two dividers. In
  the middle of the front wall a plain white rounded **blank** label (about 440 × 170) - the game writes the order's
  number on it when the box is closed. Everything else transparent.
- `box2_lid.png` - the lid, closed, in its place on top of the box (it covers the whole opening from the back wall's
  top to the front wall's top edge, and overhangs a little), pink with white polka dots and a gold edge. Everything
  else transparent. (The game drops it on from above.)
- `box2_ribbon.png` - a golden satin ribbon round the closed box (one band across the lid and down the front wall,
  avoiding the white label - put the vertical band to the left of the label - and one band round the sides) with a big
  bow on the lid. Only the ribbon and bow; everything else transparent.

Pink `#F27BA8` / `#E0506A`, gold `#FFD04A` / `#F2A81B`, cream liner `#FFF3DC`, soft glossy cartoon like today's box.

## C. The sweets, one family (replaces `sweet_10` and `sweet_100`; `sweet_1` stays)

The user: "the tens block does not look good". So the pack of 10 and the box of 100 are made **of the same sweet** as
the single one (`art_source/codex/sweet_1.png`, an orange-and-white swirl candy): 10 singles = 1 pack, 10 packs = 1 box.
- `sweet2_10.png`, **140 × 560**: a chunky upright roll of **exactly 10** of those orange swirl candies, stacked one
  above the other (each seen from the front, all ten clearly countable), in clear shiny cellophane, twisted shut at both
  ends with golden twists, and a thin green band with a small white "10" round its middle. Glossy, cute.
- `sweet2_100.png`, **300 × 300**: a small sturdy royal-blue crate (`#1E56B8`) seen from the front, its front a clear
  window showing **10 of those rolls** standing side by side, a gold top edge and a small white label "100" on top.

## D. (Optional) the machine's gates

The game now **draws** a gate on each side of the machine (a mint hood with a gold rim, dark inside, plastic strips that
swing as the box goes through). If the user wants them as art too:
- `sf_gate.png`, **200 × 360**: a hood that sticks out of the side of the machine (`art_source/codex/sf_machine.png`):
  an arch in the same mint green with a gold rim, its opening (about 144 × 290) **fully transparent**, sitting on a
  short gold sill. The game mirrors it for the other side and adds the strips.

---

# ROUND 1 — Art for the game «मिठाई फ़ैक्टरी» (MT03A01_L01_S05, slide GAME) — prompts for Codex

**DONE (build 9):** Codex made all of these; they are in the game (`assets/game/*.webp`, the PNGs in `art_source/codex/`).

The game runs on art drawn in code (SVG/CSS). Each item below replaces one coded part. The game keeps working
without any of them; when a file arrives it is dropped in `assets/game/` and wired in.

**For every item:**
- **Style:** Treat Town's style (`F:\CG Game\Trouble-In-Treat_Town\LBD 1\assets\images\complete_machine_front.webp` is the
  reference): soft, glossy 3D cartoon for young children; rounded shapes; clean outlines; no text unless asked.
- **Colours:** mint green `#56C589`, sunny yellow `#FFD04A`/`#F2A81B`, candy pink `#F27BA8`/`#E0506A`, navy `#163A6B`.
- **Background:** transparent PNG, exact size given (2× the size on screen), nothing cropped at the edges.
- **Lighting:** soft, from the top left.

## 1. The sweet machine — `sf_machine.png`, 1320 × 1160
> A friendly candy-wrapping machine seen straight from the front, Treat Town style. Wide rounded mint-green body
> (about 1240 × 830, rounded corners) standing on a long yellow base. On top, a yellow dome "hat" with a big
> pink-and-white peppermint swirl candy in its middle, and a short pink chimney on the right of the roof. In the upper
> middle of the body, a dark rounded screen (480 × 205, near-black `#0B1016`, empty, no face — the game draws the face).
> Two small round lights on each side of the screen (pink and yellow on the left, blue and yellow on the right). In the
> lower middle, a big round porthole window with a thick gold ring and 8 bolts, centred at (660, 824), glass hole
> radius 152 px — **the glass area must be fully transparent** (the box inside is shown through it). No doors, no
> tunnels, no openings at the sides. Transparent background.

*Also helpful:* the same machine with the porthole's inside as a separate dark purple glowing layer
(`sf_machine_inside.png`, same size, only the circle area painted).

## 2. The conveyor belt — 3 small pieces (the game repeats and moves them)
- `belt_slat.png`, 216 × 80:
  > One seamless, horizontally tileable strip of a navy conveyor-belt top surface seen slightly from above: dark navy
  > rubber slats with thin darker gaps, slanted a little. Must tile left-right with no seam.
- `belt_roller.png`, 64 × 64:
  > One round conveyor roller seen from the side: a gold disc with a dark navy rim and a dark straight slot across the
  > middle (like a screw head). Centred, transparent background. (The game spins it.)
- `belt_leg.png`, 60 × 110:
  > One short navy conveyor-belt leg: a rounded post with a wide oval foot. Transparent background.

## 3. The three sweets (the place-value pieces)
- `sweet_100.png`, 168 × 168:
  > A small blue gift box of 100 sweets seen from the front: a royal-blue box (`#1E56B8`) with a clear window showing
  > rows of tiny round orange sweets packed tightly inside, and a white label strip on top reading "100". Cute,
  > glossy, simple. Transparent background.
- `sweet_10.png`, 88 × 480:
  > A tall, thin, clear cellophane tube-pack of exactly 10 round green sweets stacked one above the other, twisted
  > shut at both ends (light green twists), with a small dark-green band around its middle reading "10". Upright.
  > Transparent background.
- `sweet_1.png`, 96 × 96:
  > One round orange-and-white swirl candy, seen from the front, glossy. Transparent background.

## 4. The big mithai box (the table the child fills)
- `box_open.png`, 2080 × 820:
  > A luxurious Indian mithai (sweets) gift box, open, seen straight from the front: a pink box with white polka dots
  > and a thin gold trim line inside the rim, small gold rivets at the four corners, and a gold name plate at the
  > bottom centre (leave it blank). Inside are **three empty compartments** with cream paper liners and stitched
  > edges, side by side, each with a gold edge: left 620 wide, middle 964 wide, right 366 wide (all 728 tall, 28 px
  > apart, starting 36 px from the box's left edge and 40 px from its top). The compartments must be empty.
  > Transparent background outside the box.
- `box_closed.png`, 2080 × 820:
  > The same box closed: a pink lid with white polka dots, a gold trim border and a dashed white stitch line inside it;
  > a slightly raised lid edge along the top. Leave a plain white rounded label (760 × 384) blank in the centre for
  > the number.
- `box_ribbon.png`, 2080 × 1100:
  > Only a shiny gold satin ribbon for that box: one vertical band (190 wide) and one horizontal band (170 tall)
  > crossing at the centre, with a big gold bow on the top edge (600 × 300), the box's 2080 × 820 area at the bottom of
  > the image. Everything else transparent (it is laid over the closed box).

## 5. Small UI pieces
- `gift_icon.png`, 96 × 96:
  > A tiny pink gift box with a gold ribbon and bow, front view, for a progress bar. Transparent background.
- `order_ticket.png`, 680 × 330 (optional):
  > A cream paper order ticket with a pink header band and a little torn/zigzag bottom edge, empty (no text).
  > Transparent background.

## Not needed (already done)
- The wall, the speech bubble, the candy-swirl wipe: from Treat Town.
- Swiftie's animations, the hand: the lesson's own.
- Sounds: made in code; the rest are Treat Town's.

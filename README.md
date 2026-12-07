# MT03A01_L01_S05 — संख्या बनाओ, संख्या तोड़ो (Composes & decomposes 3-digit numbers)

**Grade:** G3 · **LO:** MT03A01_L01 · **Attribute:** A01 · **Type:** CORE
**Slides:** 15 — Tutorial 4 / Guided 9 / Practice 2 (the game and the celebration)
**Source:** `MT03A01_L01_S05_Feedback PPT_V2.pptx` (SME feedback, 16 slides). Every deck page is mapped in `CHANGES.md`.

## Built on File8's shell
The flow, layout, buttons, blocks, SFX, music, type and colours come from the QA-passed Grade 2 file,
`../../MTG2A01_L03_S03 (File8 Maths)`. That includes:
- the cover, the tutorial card, the header band with Swiftie's moods, and the yellow → button
- the three phase screens, confetti and the nudge hand
- the place-value blocks (`pv_cube`, `pv_rod`, and the hundreds `pv_flat_r` - build 5: corners rounded by `tools/round_flat.py`), the 3 × 4 keypad, the 12 s idle reminders
- “शाबाश” only on a first-try answer, and the celebration

The SME's first draft (its own engine and a robot game) is kept in `_archive_v1/`.

What this skill adds (`app.js` `[pv hto]`, `style.css` from `/* split / pick */`):
- **`HTO.mat()`**: the सैकड़ा | दहाई | इकाई table (blue / green / orange heads). It can add, remove, fill and light a
  column, beat it, wiggle it, and put a number in at once. A cube is as wide as a rod, and ten stacked cubes make one rod.
- **The digit boxes, the number card and the expansion.** The expansion (`300 + 50 + 2`) is one span per part, so each
  part can light on its word.
- **`HTO_MEET`** (T1): one cube; ten copies of it fly up and fuse into a rod; ten copies of the rod fly in and fuse into a
  hundred (bursts, rising notes). Only the block and label being said are lit.
- **`HTO_MAT`**, in four modes:
  - `compose` (T2)
  - `decompose` (T3: the sentence, then the table, then the + buttons; the hand builds the hundreds, the child builds the tens and ones)
  - `read` (G1: the keypad fixed on the right, the table and its boxes on the left)
  - `build` (G2: the Grade 2 "+" box, a tapped block goes back, the gold check pill; the table grows when done)
- **`HTO_CONTRAST`** (T4): 402, 420 and 042, each number above its table; an empty column gets a dashed outline and a
  dashed box centred in it (no 0 - build 4). Tables slide and fade over 1.1 s and the blocks fill 300 ms apart (build 5). Then all three tables together. Next comes on after 5 s.
- **`HTO_PICK`**, in three modes:
  - `blocks` (G3, G4): count the blocks, pick the number
  - `expand` (G5–G7): `400 + 60 + 2 = ?`, pick the number
  - `sentence` (G8, G9): pick the number sentence
  - The wrong-answer ladder: w1 wiggle + amber, w2 each place lit on its word, w3 only the right card live.
- **`HTO_ORDERS`**: the game (below).
- **The cover `hto_gift`** (build 4, the Magic gift box): on the blue sunburst, a gift drawn in CSS on a 1229 × 646 card (52 px
  from every stage edge, as the tutorial card). It shakes, and on «सैकड़ा» its lid pops off in sparkles. 2 hundreds, 4 tens and 3 ones
  fly out of it in arcs as the greeting names them, 243 forms and breaks into `200 + 40 + 3`, then the blocks hop and Swiftie
  cheers; all in step with the greeting. Existing art only. Swiftie and the speaker sit on the card's bottom-left border at
  File8's offsets (build 5; the card no longer clips them).
- **Layout:** every page is one moving group, centred on both axes, that glides to make room (`HTO.group`, `HTO.grow`);
  nothing is tappable while a line plays (`body.vo-busy`); every spoken number lights File8's yellow (`.pvh-lit`).
- **Keypad flags** (File8 keypad, additive): `ltr`, `keepRight` (a wrong try keeps the right digits), `padUnder`,
  `noShake`; `P.openFirst()` for G1's first-use teaching (`data.teach`: a hand shows blocks → keypad → box, presses nothing).
- **Highlights:** a lit column lights only its blocks (build 5: a gentle pulse, not a glow, `.pvh-lc`) and its head's word, with no box or tint.
- **Idle reminders:** 12 s of full quiet on every page. Any tap or key restarts the count (`pvIdleT`).

## The lesson
| slide | deck | type | what happens |
|---|---|---|---|
| cover | s2 | — | title “संख्या बनाओ, संख्या तोड़ो”; in the sweet shop, blocks make 243 and break it into 200 + 40 + 3 |
| T1 | s3 | HTO_MEET | 1 इकाई → 10 इकाइयाँ = 1 दहाई → 10 दहाइयाँ = 1 सैकड़ा = 100 → the recap |
| T2 | s4 | HTO_MAT compose | 3 सैकड़े, 5 दहाइयाँ, 2 इकाइयाँ → 352 → 352 = 300 + 50 + 2 |
| T3 | s5 | HTO_MAT decompose | 231 → 200 + 30 + 1 → the hand builds the hundreds; the child adds 3 rods, then 1 cube |
| T4 | s6 | HTO_CONTRAST | 402, 420, 42 — the zero lit, one table at a time; then all three |
| G1 | s7 | HTO_MAT read | 153: count, type each place on the keypad (fixed on the right) |
| G2 | s8 | HTO_MAT build | build 356 with the + box (tap a block to take it back), then check |
| G3 | s9 | HTO_PICK blocks | 305 (350 / 305 / 35) |
| G4 | s10 | HTO_PICK blocks | 523 (523 / 10 / 325) |
| G5 | s11 | HTO_PICK expand | 400 + 60 + 2 (264 / 462 / 400602) |
| G6 | s12 | HTO_PICK expand | 300 + 0 + 8 (308 / 380 / 30008) |
| G7 | s13 | HTO_PICK expand | 200 + 40 + 0 (240 / 204 / 20040) |
| G8 | s14 | HTO_PICK sentence | 607 (60 + 7 / 6 + 0 + 7 / 600 + 0 + 7) |
| G9 | s15 | HTO_PICK sentence | 853 (8 + 5 + 3 / 300 + 50 + 8 / 800 + 50 + 3) |
| GAME | verbal | HTO_ORDERS | Candy orders in Treat Town's sweet shop (below) |
| CEL | s16 | CELEBRATION | “शाबाश! आपने कर दिखाया।” |

## The game (our design, after Treat Town)
The SME asked for it verbally: a game at the end that uses `F:\CG Game\Trouble-In-Treat_Town\LBD 1`'s layout, art,
music and SFX. Nothing else was specified, so the design is ours and **needs the SME's review**.

**Story.** Swiftie's sweet machine has many orders today. Each order ticket shows a number; fill the tray with that many
hundreds, tens and ones and pack it - the machine turns the blocks into candies (build 4: Swiftie took the chef's place).

**Rounds.** 4 orders - two as numbers, two as number sentences:

| round | ticket |
|---|---|
| 1 | 342 |
| 2 | 400 + 0 + 5 |
| 3 | 260 |
| 4 | 100 + 50 + 8 |

**Scenes:**
- **Intro:** the front view: Swiftie (waving) on the left, clear of the machine, which is smaller on the right. Three speech bubbles.
- **Rounds:** the top view: the order ticket on the left, the tray on the belt, the "+" box and the ✓ (pack) button under
  it, Treat Town's question banner (Swiftie's head in his moods and a speaker button). While the child builds, the factory
  behind is dimmed and blurred (`.tt-veil`). A block tapped in the tray goes back.
- **Right answer:** the veil lifts; the blocks fly one by one into the machine, which chugs. Out come the candies, one per block
  in its colour (hundreds blue, tens green, ones orange), onto a candy tray in a row per place. The ticket is stamped ✓,
  and the tray and ticket slide away for the next order.
- **End:** back to the front view; the machine smiles, Swiftie celebrates (his animated cheer), confetti.

**Help.** First wrong: the machine shakes, a "look again" line, the wrong columns wiggle. Second: the order's places said
one by one, the ticket's part and its column lit together. Third: only the place to put right is live, with the hand.

The game has no header band or Swiftie (`no_head`), and its background is Treat Town's (`bg: "treat"`).

**Assets.** `tools/make_game_assets.py` cuts the art from Treat Town (`assets/game/`, build 4: plus `candy_h/t/o` and
`candy_tray`), copies its 13 SFX (`assets/sfx/tt_*.ogg`) and its music (`assets/sfx/bgm_game.ogg`). Swiftie's art is the
lesson's own (`assets/gif/`, `assets/sw_head_*`). The chef's files in `assets/game/chef*.webp` are no longer shown.

## Voice-over
All 100 lines are in `tools/vo_script.json`:
- **7 are real recordings:** the cover, the three phase screens, the T1 recap, the T2 expansion and the end.
- **93 are Edge TTS stand-ins** (hi-IN-SwaraNeural, `tools/edge_vo.py`), because the Gemini key had no credit. Each
  stand-in's source mp3 is in `vo_source/edge_tts/`.

`lesson_vo_manifest.xlsx` (`python tools/gen_vo_manifest.py`) lists every line in order, with its status. It is the
list for the VO team. To put in recordings, run `python tools/build_vo.py --from <folder>`.

## Rebuilding
```
python tools/lessons.py          # card.json + tools/vo_script.json; embeds the card in index.html, copies MT03A01_L01_S05.html
python tools/build_vo.py         # renders any VO line not yet on disk (GEMINI_KEY in the environment; ffmpeg)
python tools/edge_vo.py          # or: Edge TTS stand-ins for the missing lines
python tools/lessons.py          # again after new VO: the cue times are measured from the clips
python tools/gen_vo_manifest.py  # the recording list
node tools/gen_asset_sizes.js    # the preload manifest - after ANY asset change
```
On Windows, set `PYTHONUTF8=1` first.

The key in `.env` is named `GKEY`: `set -a; . ./.env; set +a; export GEMINI_KEY=$GKEY`. Keys are never written into the
files.

Dev: `index.html?slide=N` opens slide N directly; `?dev=1` adds the slide navigator.

Run browser QA with `--mute-audio`, so the VO, music and SFX can't disturb meetings.

## Deploying (Vercel)
This is a plain static site. `vercel.json` sets no build step and uses `.` as the output directory. `.vercelignore` keeps
the dev files out (`tools/`, `vo_source/`, `_archive_v1/`, `*.md`, `*.pptx`, `*.xlsx`).

Upload:
- `index.html`
- `MT03A01_L01_S05.html`
- `app.js`
- `style.css`
- `swiftpal-bridge.js`
- `vercel.json`
- `assets/` (12 MB)

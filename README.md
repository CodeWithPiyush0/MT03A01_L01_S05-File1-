# MT03A01_L01_S05 — संख्या बनाओ, संख्या तोड़ो (Composes & decomposes 3-digit numbers)

**Grade:** G3 · **LO:** MT03A01_L01 · **Attribute:** A01 · **Type:** CORE
**Slides:** 15 — Tutorial 4 / Guided 9 / Practice 2 (the game and the celebration)
**Source:** `MT03A01_L01_S05_Feedback PPT_V2.pptx` (SME feedback, 16 slides). Every deck page is mapped in `CHANGES.md`.

## Built on File8's shell
The flow, layout, buttons, blocks, SFX, music, type and colours come from the QA-passed Grade 2 file,
`../../MTG2A01_L03_S03 (File8 Maths)`. That includes:
- the cover, the tutorial card, the header band with Swiftie's moods, and the yellow → button
- the three phase screens, confetti and the nudge hand
- the place-value blocks (`pv_cube`, `pv_rod`, `pv_flat`), the 3 × 4 keypad, the 12 s idle reminders
- “शाबाश” only on a first-try answer, and the celebration

The SME's first draft (its own engine and a robot game) is kept in `_archive_v1/`.

What this skill adds (`app.js` `[pv hto]`, `style.css` from `/* split / pick */`):
- **`HTO.mat()`**: the सैकड़ा | दहाई | इकाई table (blue / green / orange heads). It can add, remove, fill and light a
  column, beat it, wiggle it, and put a number in at once. A cube is as wide as a rod, and ten stacked cubes make one rod.
- **The digit boxes, the number card and the expansion.** The expansion (`300 + 50 + 2`) is one span per part, so each
  part can light on its word.
- **`HTO_MEET`** (T1): one cube, then ten cubes stack into a rod, then ten rods join into a hundred. Each step has its label.
- **`HTO_MAT`**, in four modes:
  - `compose` (T2)
  - `decompose` (T3: the hand builds the hundreds, the child builds the tens and ones)
  - `read` (G1: keypad under the boxes)
  - `build` (G2: one kind live at a time, then a check button)
- **`HTO_CONTRAST`** (T4): 402, 420 and 042, one table at a time, the zero lit. Then all three tables together. Next
  comes on after 5 s.
- **`HTO_PICK`**, in three modes:
  - `blocks` (G3, G4): count the blocks, pick the number
  - `expand` (G5–G7): `400 + 60 + 2 = _ _ _`, pick the number
  - `sentence` (G8, G9): pick the number sentence
  - The wrong-answer ladder: w1 wiggle + amber, w2 each place lit on its word, w3 only the right card live.
- **`HTO_TRAYS`**: the game (below).
- **The cover build `hto_build`**: 2 hundreds, 3 rods and 1 cube drop into their groups, then 231 and `200 + 30 + 1`,
  in step with the greeting.
- **Keypad flags** (File8 keypad, additive): `ltr`, `keepRight` (a wrong try keeps the right digits), `padUnder`,
  `noShake`.

## The lesson
| slide | deck | type | what happens |
|---|---|---|---|
| cover | s2 | — | title “संख्या बनाओ, संख्या तोड़ो”; blocks compose 231 with the greeting |
| T1 | s3 | HTO_MEET | 1 इकाई → 10 इकाइयाँ = 1 दहाई → 10 दहाइयाँ = 1 सैकड़ा = 100 → the recap |
| T2 | s4 | HTO_MAT compose | 3 सैकड़े, 5 दहाइयाँ, 2 इकाइयाँ → 352 → 352 = 300 + 50 + 2 |
| T3 | s5 | HTO_MAT decompose | 231 → 200 + 30 + 1 → the hand builds the hundreds; the child adds 3 rods, then 1 cube |
| T4 | s6 | HTO_CONTRAST | 402, 420, 42 — the zero lit, one table at a time; then all three |
| G1 | s7 | HTO_MAT read | 153: count, type each place on the keypad under its box |
| G2 | s8 | HTO_MAT build | build 356 with the +/− buttons, then check |
| G3 | s9 | HTO_PICK blocks | 305 (350 / 305 / 35) |
| G4 | s10 | HTO_PICK blocks | 523 (523 / 10 / 325) |
| G5 | s11 | HTO_PICK expand | 400 + 60 + 2 (264 / 462 / 400602) |
| G6 | s12 | HTO_PICK expand | 300 + 0 + 8 (308 / 380 / 30008) |
| G7 | s13 | HTO_PICK expand | 200 + 40 + 0 (240 / 204 / 20040) |
| G8 | s14 | HTO_PICK sentence | 607 (60 + 7 / 6 + 0 + 7 / 600 + 0 + 7) |
| G9 | s15 | HTO_PICK sentence | 853 (8 + 5 + 3 / 300 + 50 + 8 / 800 + 50 + 3) |
| GAME | verbal | HTO_TRAYS | Treat Town's sweet machine (below) |
| CEL | s16 | CELEBRATION | “शाबाश! आपने कर दिखाया।” |

## The game (our design, after Treat Town)
The SME asked for it verbally: a game at the end that uses `F:\CG Game\Trouble-In-Treat_Town\LBD 1`'s layout, art,
music and SFX. Nothing else was specified, so the design is ours and **needs the SME's review**.

**Story.** The chef's sweet machine has stopped. Every tray on the belt should hold the same number, but one tray is
different. Tap it, and the machine runs again.

**Rounds.** There are 4. Each shows four trays; three show the same number as blocks, a number card or an expansion:

| round | number | odd tray |
|---|---|---|
| 1 | 342 | 324 |
| 2 | 405 | 45 |
| 3 | 260 | 206 |
| 4 | 518 | 581 |

**Scenes:**
- **Intro:** the front view, with the machine sputtering and the chef's speech bubble.
- **Rounds:** the top view, with the belt, the four trays, the bin and Treat Town's question banner (the chef's head and
  a speaker button).
- **Right answer:** the bin rises, the odd tray flies into it, and the belt moves on.
- **End:** back to the front view; the machine smiles, the chef celebrates, confetti.

**Help.** First wrong: a wiggle and a line. Second: badges. Third: every tray locks except the odd one, which glows,
and the hand points to it.

The game has no header band or Swiftie (`no_head`), and its background is Treat Town's (`bg: "treat"`).

**Assets.** `tools/make_game_assets.py` cuts the art from Treat Town (`assets/game/`), copies its 13 SFX (`assets/sfx/tt_*.ogg`)
and its music (`assets/sfx/bgm_game.ogg`).

## Voice-over
All 96 lines are in `tools/vo_script.json`:
- **7 are real recordings:** the cover, the three phase screens, the T1 recap, the T2 expansion and the end.
- **89 are Edge TTS stand-ins** (hi-IN-SwaraNeural, `tools/edge_vo.py`), because the Gemini key had no credit. Each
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

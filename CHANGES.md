# MT03A01_L01_S05 — QA: the speaker back with Swiftie after a wrong attempt; the hand on the "next" button (2026-12-17)

User (QA): "1) did you removed the hand nudge on next button in the file part (not the game part)? as in the live version the hand
nudge still appears on the next button. 2) After wrong attmept swifty get sad in instruction panel, and speaker button get disabled
which is correct but there is sligh delay in enabling speaker button which is an issue".

1. The hand on the "next" button - nothing to change, checked instead. In the lesson part the engine never points the hand at
   आगे (nudgeNavBtn has been a no-op since the QA checklist's [04]: "never at आगे, शुरू करें, or any other button"), and G2's
   check button (जाँचें) lost its hand in the 6th round of 2026-12-16 (commit 5c6094e, cache 20261216f): the check pulses where
   the hand went. A live version that still shows the hand on it is older than that commit (or holds the old app.js - the cache
   name changed with it, so a fresh load brings the new one).
2. The speaker after a wrong attempt. Measured: Swiftie back to normal the instant the wrong line ends; the speaker live
   0.84 s later (the engine's fixed 0.7 s hold after every clip - user 2026-11-20, "so it never flashes blue between two
   lines" - plus the chip's own 0.13 s fade). Now (app.js setPlaying): the line over and the page WAITING FOR THE CHILD (its
   build / cards / keypad step live and not busy - pvReplay's waits, read once the line's end work has run: state.pvWaiting),
   the hold is dropped and the speaker is back at once, with Swiftie; the chip repainted then (state.pvSync), not at the next
   120 ms tick. Between two lines of a page (its step busy) the 0.7 s hold stays, so nothing flashes blue between them. The
   → button, held while a voice plays, comes back at the same moment as the speaker, as before.
3. Cache ?v=20261217a (app.js; style.css unchanged) in both html files.

Checked (muted Chrome, G2 = slide 5): 2 hundreds + check (wrong): line end → Swiftie back +0 ms, speaker live +160 ms (was
+844); the 2nd check (the सैकड़ा line, the hand on the +): +138 ms (was +825) - the remainder is the chip's fade. G1 (a wrong
digit) and G3 (a card): no short live spell before a line (no flash between lines); slides 0-14 mount, 0 page errors, 0 4xx.
The hand sweep (G2 with 356 built through three reminders, after the 1st wrong check, and with every column right and the check
pulsing; T1-T4 with आगे on, 30 s each): no hand in any of them; in the guided step the hand on the दहाई + (the solved state - every column right, the check pulsing, no hand - as checked in the 6th round of 2026-12-16; that path is unchanged).
Shots: scratchpad r8/g2spk_after.png, g2hand_a.png, g2hand_b.png.

Note (not done, for the user): File2 has the same 0.7 s hold (its setPlaying), so its speaker lags Swiftie the same way after
a wrong attempt.

# MT03A01_L01_S05 — G2 only: no hand on the check (its pulse instead); a wrong attempt lights the digits alone (2026-12-16, 6th)

User: "there is two issue in this file, in g2, the position of hand nudge on check button is not right so remove hand nudge, only
pulse animation is enough, and in case of wrong attempt, the blocks should not pulsate, only number will highlight - this change
is needed in only g2 of this file only".

1. No hand on the check button. Where it went before - the idle reminder once the number is built, and the end of the guided
   step when every column is right - the check pulses instead (chkHint, till the next change or line; in the guided step its
   pulse was already there). The hand still goes to the −/+ buttons as before.
2. A wrong attempt: the first wrong check's line («ध्यान से देखिए…») lights the number's digits as it names the places - the
   wrong columns' blocks no longer wiggle. The guided step (2nd wrong on): the column being put right has its head word lit,
   its blocks no longer glow / pulse; the hand on its button and its pulse as before.
3. Nothing else: G1, T3, the game and the correct line's lights (columns lit as said) are as they were.
4. Cache ?v=20261216f (app.js; style.css unchanged) in both html files.

Checked (muted Chrome, G2 = slide 5): 356 built, the child waits - two reminders in, no hand, the check pulsing. 2 hundreds +
check: during the line no animation on any block (0 per block), no glow, the digits lighting; the 2nd check: the सैकड़ा head
word lit, no block glow, the hand on the सैकड़ा +; the columns put right one by one by the pulsing buttons - all right: no hand,
the check pulsing, live. 0 page errors. Shots: scratchpad r8/g2_a_idle.png, g2_a_wr1.png, g2_a_guided.png, g2_b_solved.png.

# MT03A01_L01_S05 — T3: one [block +] box per column, smaller, like G2 (2026-12-16, 5th)

User: "now do the same for buttons in t3" (after G2's per-column −/+ boxes, smaller cards, greyed cards).

1. T3's + box is three boxes now, one [block +] per column under its column's middle (app.js: HTO.sources opt.split,
   HTO.placeBoxes - the same placing as G2's, now one helper for both: inside the stage, neighbours 14 px apart), 76 tall with a
   56 px + (were one bar 104 tall with a 68 px +; style.css .pvh-one for the + only boxes too). The दहाई and इकाई columns are kept
   just wide enough for their boxes (minColW), so the table is 867 × 310 (was 756 × 310 - a little wider, the same height).
2. A half that is off greys as a whole - block and + - as it always did on T3 (.pv-src.off); the hand still builds the hundreds
   on its + and the child the tens and the ones, only that column's box live.
3. G2 unchanged in looks; its placing moved into the shared helper.
4. Cache ?v=20261216e (style.css, app.js) in both html files.

Checked (muted Chrome): T3 (slide 2): the boxes come in under their columns (सैकड़ा middle 484 / box 482, दहाई 826 / 823, इकाई
1011 / 1008), all off; the hand taps the सैकड़ा + (two hundreds); then «अब आप» - the दहाई box alone live and pulsing with the
hand on it, the other two grey through. G2 as the last round (table 867 × 454, boxes 331-560 / 670-866 / 890-1088 at 587-663).
0 page errors, 0 4xx. Shots: scratchpad r8/t3_a_1boxes.png, t3_a_3tens.png.

# MT03A01_L01_S05 — G2: the number up top, a taller table, smaller −/+ cards, idle cards greyed (2026-12-16, 4th)

User: "move the number little upwards as there is some space at top, and this way the table can get little bigger, I don't
want to change the placement of buttons, also we can decrease the size of plus and minus buttons and its cards, and when other
buttons are disabled then gray out (disabled) the blocks of that button's card as well as currently buttons are disabled and
blocks made on the card is with color so that kid does not get confused".

1. The page starts 24 px from the top (G2's own area AG): the number 25-103, by Swiftie's head; the table from 117 (was 157).
   The boxes and the check stay where they were (under their columns; the check under them in the middle).
2. The −/+ cards 76 tall with 56 px buttons (were 94 / 68; style.css .pvh-one), the block pictures in them smaller with the
   card; the gaps a little tighter (number → table 14, table → boxes 16, boxes → check 10).
3. The table 867 × 454 (was 867 × 392): rods 175 px (were 150). Its left edge is kept at 166 or more, clear of Swiftie's circle.
4. A card with neither button live greys as a whole (app.js G2 sync → .idle; style.css: its block picture at .4 opacity,
   grey, like the buttons): while a line plays, in the guided step for the other two columns, and for a locked column. A card
   with one button live (− off at 0 blocks, + live) keeps its colour.
5. Cache ?v=20261216d (style.css, app.js) in both html files.

Checked (muted Chrome, G2 = slide 5): band open (the page under it at scale .81) then closed; the number 25-103, the table
117-571, boxes 587-663, check 673-735, nothing clipped; 3 / 5 / 6 taps + check → correct, the boxes and check fade, the table
grows (×1.08), the digit boxes 3 / 5 / 6 light; the next page's band back. Wrong flow: the wiggle line; the 2nd check → only
the सैकड़ा + live (its block in colour), the दहाई and इकाई cards grey through, the hand on the +; hundreds right → that card
locked (grey), the दहाई + next. 0 page errors, 0 4xx. Shots: scratchpad r8/g2_k_2closed.png, g2_k_3built.png, g2_k_w2.png.

# MT03A01_L01_S05 — G2: File2's two-row table - the tens in two rows, the ones five to a row, compact (2026-12-16, 3rd)

User: "see my file2, how it arranges the blocks of ones and tens in the pages where we arrange hundred blocks in two rows,
implement something like that".

1. File2's fold (its round 6, point 3) in HTO.geom / mat: with the hundreds two to a row (hRow 2) the tens stand in two rows
   as well (tRows 2: half in each, a short second row centred under the first - 3 + 2 for 5), the ones five to a row (5 + 1 for
   6), the blocks close together, and the table no wider than they need - centred: 867 × 392 (the full-width stretch and the
   spreading of the last round are gone, the code too).
2. The दहाई and इकाई columns are kept just wide enough for their −/+ boxes (minColW: the box's width + 24): दहाई 250, इकाई 259,
   सैकड़ा 358 - so each box sits inside its column (box middles 412 / 716 / 971 under column middles 415 / 719 / 974).
3. The blocks as last round (rods 150 px: two rows of them in the room between the number and the boxes).
4. Cache ?v=20261216c (style.css unchanged, app.js) in both html files.

Still open, for you: with the table 867 wide there is room now at the END of the boxes' row (the इकाई box ends at 1088, the
stage's edge is 1293) for the check button beside the boxes instead of under them - that would give the table the check's row
(74 px) and the blocks a quarter more (rods 187 px, as before the two-row change). Not done: you asked for the check below.

Checked (muted Chrome, G2 = slide 5): band open then closed, nothing clipped; 3 / 5 / 6 taps + check → correct, the boxes and the
check fade, the table grows (×1.12, 180-1153 × 180-620), the digit boxes 3 / 5 / 6 light; the next page's band back. Wrong flow:
the wiggle line, then the सैकड़ा + alone pulsing with the hand, right → locked, the दहाई + next. T3's + box as before (108 px
gaps). 0 page errors, 0 4xx. Shots: scratchpad r8/g2_i_2closed.png, g2_i_3built.png, g2_i_4b_said.png, g2_j_w3.png.

# MT03A01_L01_S05 — G2: the hundreds two to a row, the table the full width, the blocks spread (2026-12-16, 2nd)

User: "the buttons below the ones column look bigger as the ones column is small, do one thing, arrange the hundred blocks two
blocks per row and arrange the tens and ones blocks in such a way that max space can utilize and buttons below also look better".

1. The hundreds two to a row (HTO.fit hRow 2): 2 + 2 for the 4 the column may hold (3 asked + 1). The height sets the scale
   now, not the width: the table is 1253 × 392 (was 1253 × 268) and its blocks are 150 px tall (rods; were 190) - two rows
   of them have to fit in the room between the number and the boxes.
2. The table the stage's full width (HTO.mat minW): what is left over after the columns' own needs is split evenly over the
   three, so सैकड़ा is 525 wide, दहाई 388, इकाई 340 (were 800 / 257 / 195) - the इकाई box (235) sits inside its column now,
   the दहाई box too, and the three boxes stand at their columns' middles (305 / 762 / 1126, boxes 302 / 759 / 1123).
3. The blocks spread out in their wider columns (HTO.mat spread): the rods up to 6× their usual gap apart, the cubes 4.5×,
   the two flats of a row 1.8× - capped by the column's width - rather than huddled in the middle. Nothing else changes: the
   blocks' slots, counts, lights, the guided step are as they were; T2 / T3 / G1 / T4 do not pass minW or spread.
4. The gaps a little tighter (number → table 16, table → boxes 18, boxes → check 12).
5. Cache ?v=20261216b (style.css unchanged this round, app.js) in both html files.

Not done, for you to decide: the blocks could be a quarter bigger again (rods 187 px, as before the two-row change) if the check
button shared the boxes' row (between the सैकड़ा and दहाई boxes - there is a 230 px gap there) instead of its own row under
them: the table would be 1253 × 467. Built in the scratchpad only (r8/alt, shot r8/g2_alt_3built.png), one line to switch.

Checked (muted Chrome, G2 = slide 5): the band open, the page under it at scale .86; closed: the number 63-141, the table
157-549, the boxes 567-661, the check 673-735, nothing clipped; 3 / 5 / 6 taps + check → correct, the boxes and the check fade,
the table grows (204-596), the digit boxes 3 / 5 / 6 light; the next page's band back. Wrong flow: 2 hundreds + check → the
wiggle line; the 2nd check → the सैकड़ा + alone pulsing with the hand on it; right → locked, the दहाई + next. T3's + box
(108 px gaps) and the game's demo hand as before. 0 page errors, 0 4xx. Shots: scratchpad r8/g2_g_2closed.png,
g2_g_3built.png, g2_h_w3.png.

# MT03A01_L01_S05 — G2: a −/+ box under each column, the check under them, the band closes (2026-12-16)

User (SME feedback on G2): "separate the plus minus button for each column, like plus and minus button for hundred column will
be just below the hundred column, same for tens and ones, and check button will be below; we need more space so after
completion of instruction close the instruction panel, just like we did in file2, so that we'll have space, and yet again we
need to utilize max space as possible".

1. One [− block +] box per column (app.js HTO.sources opt.split, style.css .pvh-one), each centred under its column's middle,
   kept inside the stage; दहाई and इकाई are narrow, so those two boxes stay 14 px apart (the दहाई box gives way, 20 px left of
   its column's middle). The buttons 68 px (were 60 - T3's size; the room is there, a bigger target). Everything else as it was:
   − takes one away, a block tapped in the table goes back, the guided step pulses the one right button with the hand on it,
   the locked column's box greys.
2. The check button under the boxes, in the middle of the table (was beside the one bar).
3. The instruction band closes into Swiftie's circle once «356 बनाइए» is said - File2's way (round 2, point 8: body.band-mini,
   HTO.closeBand): the page is laid out for the whole height (HTO.AREA.full, from the stage's top: the number, then the
   table, the boxes, the check), shown a little smaller under the open band while the line plays (HTO.bandIntro: scale .94
   about the bottom middle, its top under the band), and grows into its place as the band goes. The circle and its speaker
   stay; while the band is closed the page is not clipped at the band's line (style.css body.band-mini .slide-stage). Every
   page opens with the band open (mountSlideNow takes the class off). Only G2 closes it.
4. Max space: the table stays 1252 × 268 (the stage's full width) - its blocks are already as big as the width allows
   (4 hundreds in one row; two rows would need 395 px for 190 px rods and would come out smaller), so the height won is
   spent on the bigger buttons and the check's own row, and the whole stands centred (number 122, table 218-486, boxes
   506-600, check 614-676).
5. Cache ?v=20261216a (style.css, app.js) in both html files.

Checked (muted Chrome, G2 = slide 5): the band open with the page under it, scale .94; the band gone after the line, scale 1,
the number whole (599-734 × 122-200) clear of Swiftie's circle (its bottom 150); the boxes under their columns (सैकड़ा middle 443
/ box 440, दहाई 971 / 951, इकाई 1197 / 1195), 14 px between दहाई and इकाई; 3 / 5 / 6 taps + check → correct: the boxes and the
check fade, the table grows (267-535), the digit boxes 3 / 5 / 6 light with the line; the next page opens with the band back.
A wrong check (2 hundreds): «ध्यान से देखिए…» with the wiggle; the 2nd: the सैकड़ा + alone live and pulsing, the hand on it; the
hundreds right → locked (grey box), the दहाई + pulses with the hand. T3's + box and the game's bar as before (108 / 88 px gaps).
0 page errors, 0 4xx. Shots: scratchpad r8/g2_c_1open.png, g2_c_2closed.png, g2_c_3built.png, g2_d_4b_said.png, g2_e_w3.png.

# MT03A01_L01_S05 — the cover's title: one thin white stroke, a blue fill (2026-12-15)

User: "it has two stroke, and its too thick which does not looks good, also change the font color the yeelow color doesn't
looks good, use the color that compliment the bg and scene".

1. One stroke: a 6 px white one (the 11 px white and, under it, the 18 px navy 3D edge are gone - the title is two layers now,
   the stroke and the fill, not three; app.js, style.css .cvt). A soft shadow under it as before, a little lighter.
2. The fill: the blue of the card's frame and of the hundred block (#5FB0FF -> #2F82DE -> #1E56B8, sky to deep, top to
   bottom) - the complement of the peach wall, and at home with the mint seat back. Chosen on a side by side of 6 fills with
   one white stroke on the wall (blue, navy, teal, purple, white-on-navy, berry) and two stroke widths (6 / 4 px): blue at 6.
   Teal (the seat back, deeper) was the runner-up - a one-line swap.
3. Font (Baloo 2 800, 72 px), arc and animation as before.
4. Cache ?v=20261215r (style.css, app.js) in both html files.

Checked (muted Chrome): the cover - frames of the timeline, the end (title whole and still, Play button in), reduced motion
(the end at once). No errors, no missing files.

# MT03A01_L01_S05 — the cover's title: Baloo 2 as a gold sticker (Yatra One gone) (2026-12-15)

User: "I don't like the font, maybe because of its color or font, IDK but I'm not liking it / fix it / also ananaya's repo is
not public so you can see her file as well for inspiration". (The repo, MT03A03_L03_S03, is open now and was read.)

Her cover title: Baloo 2 (the lessons' own font), a gold fill (pale yellow to orange), a white edge and a dark 3D edge, the
words tilted on a gentle arc (hi03ArcTitle: the outer words a little lower and turned outward), flying in word by word - on
a dark navy room. On our cream wall the orange of the version before read weak and the purple edge heavy; Yatra One's brush
letters were the other half of it.

1. The title is back in Baloo 2 800 (72 px; was Yatra One 76 px) - her sticker: gold fill (#FFE27A -> #FFB020 -> #FF8A00),
   a white edge, under it a navy (#1B3C8C) edge dropped 6 px, a soft navy shadow. Chosen on a side by side of 8 colour
   schemes on our wall (gold / white / navy; blue; purple; white on purple; gold on navy; green; coral; blue-purple): hers
   reads clearly here too and is what the user pointed at. Blue (the hundred's) was the runner-up - a two-line swap.
2. The words on her arc: «संख्या» and «तोड़ो» 14 px lower and turned 4.5° outward, the middle words 1.6 px / 1.5°
   (style.css .cvt-wd, app.js - the same numbers as her hi03ArcTitle). The pieces' animation (drop in, break, shine, wave)
   is as before; 10 px lower than the plain title now (was 14).
3. Yatra One is gone: its two woff2 files deleted, its @font-face, the loader's entries and the Devanagari sample for
   document.fonts.load reverted; ASSET_SIZES regenerated (302 files - as before the font).
4. Cache ?v=20261215q (style.css, app.js) in both html files.

Checked (muted Chrome): the cover - frames of the timeline, the end (title whole and still, Play button in), reduced motion
(the end at once); the boot loader and the start of the cover about 2.0-2.1 s (3 runs). No errors, no missing files.

# MT03A01_L01_S05 — the cover's title: a new font and an animation; T3's + box wider apart (2026-12-15)

User: "do the same for T3 too, / also I want some cool animation and some cool font (but must be readable for kid) in the cover
page / if you look this file "https://github.com/ananya-goswami/MT03A03_L03_S03" / it has cool animation in the title of the file".

The repo named (MT03A03_L03_S03) is not open to us (GitHub: not found - private, or another name). The reference used instead:
the same author's public lesson MT02A03_L09_S01, whose cover title (Baloo 2 as an orange sticker with a white edge and a blue
3D edge) moves with the lesson's idea (लंबाई मापना - the letters spread out like a ruler's marks).

1. T3's + box ([block +] | [block +] | [block +]): 27 px more each side of the thin line between the halves, as G2 - a half's +
   and the next half's block 108 px apart (were 54). Box x 322-1011 (was 376-957), still centred under the table; the hand's
   demo still lands on the सैकड़ा + (style.css, .pvh-srcbar .pv-src-div).
2. The cover title «संख्या बनाओ, संख्या तोड़ो» in a new font, Yatra One (The Yatra Project Authors, SIL OFL 1.1; Google
   Fonts' Devanagari and Latin parts - the comma is Latin): a brush-painted Devanagari whose letters keep their usual shapes,
   clear at this size. Chosen from a side by side of 8 Devanagari display fonts (Baloo 2, Modak, Yatra One, Anek Devanagari,
   Biryani, Palanquin Dark, Yantramanav, Mukta); Modak was the most playful but its ख्या closes up. 76 px (was Baloo 2, 66 px,
   plain purple), 14 px lower than before so the marks over the top line clear the card's top.
   New files: assets/fonts/yatraone-deva.woff2 (72 KB), assets/fonts/yatraone-latin.woff2 (16 KB). They are landing files
   (the boot loader waits for them, as for Baloo 2 800 - no font swap on the cover); ASSET_SIZES regenerated (304 files).
3. The title as a sticker: an orange fill (yellow to orange, top to bottom), a white edge and under it a deep purple edge
   dropped 7 px, a soft shadow - three copies of the words, one over the other (style.css .cvt-x / .cvt-w / .cvt-f).
4. Its animation - on the cover's own timeline, with the blocks (app.js, the 2.5D cover). The words are cut into their aksharas
   (सं ख्या | ब ना ओ, | सं ख्या | तो ड़ो - the cut never splits a conjunct or a vowel sign):
   - 0.15-1.5 s: «संख्या बनाओ, संख्या» drop in piece by piece, a little turned, each landing with a small squash (बनाओ - put
     together);
   - 1.5-3.7 s: «तोड़ो» pops in whole, shakes, breaks - «तो» tips, «ड़ो» flies out to the right - and snaps back (तोड़ो -
     broken apart);
   - 3.8-5.1 s: a shine runs across the title;
   - 8.05 s, when the hundred is made: the pieces hop in a wave.
   It plays once and ends whole and still, as the blocks do; the timeline's length (10.26 s) and the Play button's moment are
   unchanged. A reduced-motion screen gets the end at once.
5. Cache ?v=20261215p (style.css, app.js) in both html files.

Checked (muted Chrome): T3 - the box measured as above, the hand on the सैकड़ा +. The cover - frames of the timeline (pieces,
break, shine, wave), the end (title whole, Play button in), reduced motion (title whole at once); the boot loader and the start
of the cover take as long as before (about 2.0-2.5 s, 3 runs each, before and after). No errors, no missing files.

# MT03A01_L01_S05 — G2: the − / + box's halves wider apart (2026-12-15)

User: "in g2, it still feels less space between them / did u even change it or u just fix in only game part?" (on the change
before: "increase the space between HTO buttons, specially where we have both plus and minus button as when i gave it to kid he
got confused"). The change before was the game's bar only; G2's box is a different control.

1. G2's box ([− flat +] | [− rod +] | [− cube +]): 27 px more each side of the thin line between the halves, so a half's + and
   the next half's − are 88 px apart (were 34) - the same as in the game's bar. Inside each half nothing moved (− / block / +
   12 px apart, buttons 60 px). The box and the check button stay centred together: box x 166-969 (was 220-915), check
   997-1167 (was 943-1113). style.css, .pvh-pm .pv-src-div.
2. Not changed: T3's + box (+ only, no −) - say if it should be spread the same way.
3. Cache ?v=20261215n (style.css, app.js) in both html files.

Checked (muted Chrome): G2 (356) - the box measured as above, the thin lines at x 459-461 and 717-719. No errors, no missing
files.

# MT03A01_L01_S05 — the game's bar: the three cards wider apart (2026-12-15)

User: "increase the space between HTO buttons, specially where we have both plus and minus button as when i gave it to kid he
got confused".

1. The gap between the सैकड़ा, दहाई and इकाई cards is 64 px (was 18): a card's + and the next card's − are 88 px apart (were
   42). The cards themselves (size, −, picture, name, +) are unchanged (style.css, .sf-bar gap).
2. The pack button is one gap further right as well (the bar's gap is one value): the इकाई + to the pack button 92 px (was 46).
   The bar stays centred on the stage: x 123-1209 (was 192-1140).
3. Cache ?v=20261215m (style.css, app.js) in both html files.

Checked (muted Chrome): level 2 (405) - the bar measured as above; level 1 (342) - the demo hand's fingertip on the सैकड़ा +.
No errors, no missing files.

# MT03A01_L01_S05 — the game's box: the ones' ribbon «इ.» (was «ई.») (2026-12-15)

User: "use this "इ." instead of "ई."".

1. The ribbon label over the ones' compartment reads «इ.» (app.js, HTO_SWEETS, TAG.o); «सै.» and «द.» as they were. Its place
   is unchanged (over the middle of the ones' compartment, box x 920).
2. Cache ?v=20261215l (style.css, app.js) in both html files.

Checked (muted Chrome): level 4 (558) - «सै.», «द.», «इ.» on the ribbons, «इ.» x 1127-1213 on the stage. No errors, no missing files.

# MT03A01_L01_S05 — the game's box: the ribbon labels short, «सै.» «द.» «ई.» (2026-12-15)

User: "for the label "Ikai, dahai, sakra" make it in short form "ई. द. सै . " as ones label is getting out of the compartment".

1. The three ribbon labels on the box read «सै.», «द.», «ई.» (were «सैकड़ा», «दहाई», «इकाई»): app.js, HTO_SWEETS, TAG. The
   names under the pictures in the bar and the buttons' spoken names stay full.
2. «ई.» over the middle of the ones' own compartment (box x 920, was 890): since the box was laid out again its divider is
   50 px further right, so at 890 even the short label hung over the divider into the tens (style.css, .sf-c-o .sf-tag
   left 30 -> 60 px). «सै.» and «द.» stay where they were - over the middle of theirs.
3. Cache ?v=20261215k (style.css, app.js) in both html files.

Checked (muted Chrome): level 4 (558) filled - «सै.» x 345-437, «द.» x 856-942, «ई.» x 1127-1213 on the stage, each over its
own compartment. No errors, no missing files.

# MT03A01_L01_S05 — the game's bar: the sweets' pictures as big as in the user's picture (2026-12-15)

User (a picture of the bar): "the size of these sweets should also be same as the reference images I shared earlier".

1. The pictures between each − and + measured on their picture of the box (stage px) and made that size (style.css, after
   .sf-src-ic .sf-u): the pack of 10 78 x 15 -> 89 x 16 (their picture 89 x 18; the pack's own proportions kept), the loose
   one 60 x 50 -> 38 x 32 (their picture 38 x 34). The box of 100 was already its size (65 x 53; their picture 66 x 56).
   A mithai is now about as big in all three. A sweet still flies from its picture into the box.
2. Cache ?v=20261215j (style.css, app.js) in both html files.

Checked (muted Chrome): level 2 (405) - the three pictures 65 x 53, 89 x 16, 38 x 32; a + on the ones and on the tens - each
flies in and sits in its place. No errors, no missing files.

# MT03A01_L01_S05 — the game's box laid out as in the user's picture; only + / − add or take out (2026-12-15)

User (with a picture of the box): "I want the box something like this, there would be two compartment for hundred and max 6
tray can be addd, there would be 9 compartment for tens and use more space, and 9 compartment for ones and in one row just
like uploaded reference / also make sure the sizes of sweets should be same as the uploaded reference ... / if needed to
generate new images add it to the codex file / also there is a bug, Only plus and minus button should trigger of addition or
removal, currently even I tap on sweet image made near button it also adds the sweet which is wrong".

1. The box (new art, made from Codex's own box and insert by tools/box_layout.py - no new pictures needed, CODEX_ASSETS.md
   unchanged):
   - assets/game/box7_back.webp: box4_back with its gold dividers where the picture has them - the सैकड़ा | दहाई one 32 px to
     the left, the दहाई | इकाई one 50 px to the right (box px), so the tens have more room and the ones are a narrow column.
   - assets/game/box7_insert.webp: the hundreds 2 bays as deep as the box (the shelf behind them gone), the tens 9 wider
     channels the full depth, the ones 9 cups in one column down the middle.
2. Hundreds: one box of 100 in each bay first, then a 2nd and a 3rd on top (each 14 px higher, the ones under it showing) -
   at most 6; the + goes grey at 6. Tens: at most 9 (one per channel). Ones: at most 9, the bottom cup first, up the column.
3. Sizes as in the picture: a box of 100 212 x 170 box px (was 164 x 133), a pack of 10 30 x 172 (was 20 x 134), a loose one
   25 x 21 (was 26 x 22). On the screen one mithai is now about 20 px in a box of 100, 21 px in a pack of 10 and 31 px
   loose (in the picture about 21 / 25 / 32; it was 16 / 14 / 33) - the box of 100 as wide as a pack of 10 is long.
4. The bug: the sweet's picture and name between the − and the + are only a label now (not a button), so tapping them does
   nothing; and a sweet in the box is no longer taken out by tapping it - only the + adds and only the − takes out.
5. The ribbon labels stay where they were (as in the picture). Not used any more: box4_back.webp, box5_insert.webp (kept).
6. Cache ?v=20261215i (style.css, app.js) in both html files.

Checked (muted Chrome): level 4 (558) - tapping the three sweet pictures: 0 / 0 / 0; 5 + 5 + 8 by the + buttons, in place
(bays 3 + 2, 5 channels, 8 cups from the bottom); tapping sweets in the box: still 5 / 5 / 8; more + taps stop at 6 / 9 / 9,
each + grey; − back to 558, packed: the lid, the belt, the machine as before. No errors, no missing files.

# MT03A01_L01_S05 — the game's पैक करें (check) button: green (2026-12-15)

User: "make the check button green color, but use the shade of green color that look good on this bg and enviroment".

1. The game's pack button (the tick, .sf-pack) is a mint-to-emerald pill, #6FE39C at the top to #1FAE5E at the bottom, with a
   white tick (was the yellow #FCB717 pill with a navy tick). It is the mint of the sweets machine, a shade deeper so it still
   stands out on the table screen's dark veil, and it is not confused with the yellow + / - buttons. The pill's size, white
   border, top bevel and drop shadow are unchanged; the bottom bevel is green instead of brown and the tick has a soft dark-green
   shadow (style.css, after .sf-pack.pvh-check).
2. Switched off (nothing in the box yet) it is grey and faded as before; once the order is filled it pulses as before.
3. Only the game's button changed: the check buttons on the lesson pages keep their yellow pill.
4. Cache ?v=20261215h (style.css, app.js) in both html files.

How the shade was picked: four greens were tried on the table screen (mint-emerald, the keypad's bright green, a teal close to the
machine, a darker forest green); the mint-emerald one read best against the veil, the cream cards and the pink box.

Checked (muted Chrome): level 2 (405) - the button grey and faded with the box empty, green and pulsing with the order filled.
No errors, no missing files.

# MT03A01_L01_S05 — the game's 4th order: 558 (was 158) (2026-12-15)

User: "in game part, incase of 158 make it 558, so that kid make bigger number, rest thing is ok".

1. The 4th order is 558 (tools/lessons.py, ROUNDS). The ticket shows 558; the child puts in 5 boxes of 100 (3 side by side, 2
   stacked on them), 5 packs of 10 and 8 single sweets.
2. Its place-by-place hint (a 2nd wrong pack) names the new number: vo_gm_hint4 «पाँच सौ अट्ठावन में, पाँच सैकड़े, पाँच दहाइयाँ
   और आठ इकाइयाँ हैं।» (was «एक सौ अट्ठावन में, एक सैकड़ा, …»). There is no recording of the new line, so it is an Edge TTS
   stand-in (hi-IN-SwaraNeural, tools/edge_vo.py) -> vo_source/edge_tts/vo_gm_hint4.mp3. The earlier recording ->
   vo_source/recorded_replaced/vo_gm_hint4.mp3. lesson_vo_manifest.xlsx now reads "101 clips, 1 to record" (this one).
   Its cues (the ticket's digit lit and its place wiggling as each is named): hundreds 2.11 s (said 2.12), tens 3.27 s (3.40),
   ones 4.60 s (4.78).
3. Cache ?v=20261215g (style.css, app.js) in both html files.

Checked (muted Chrome): level 4 - the ticket 558, 5 + 5 + 8 sweets in the box, packed, through the machine and out. No errors,
no missing files.

# MT03A01_L01_S05 — the game: «इकाई» ribbon a little to the left (2026-12-15)

User: "make the ikai label little left so that, it does not look center".

1. The ribbon over the ones place moved 8 box px to the left (box x 898 -> 890; about 10 px on the table screen: x 1072-1212 ->
   1062-1202). Its right end is now clear of the box's rounded corner (style.css, .sf-c-o .sf-tag).
2. Cache ?v=20261215f (style.css, app.js) in both html files.

Checked (muted Chrome): the table screen, level 2 - before / after side by side; no other ribbon or element moved. No errors.

# MT03A01_L01_S05 — the game box: its front back, lower (2026-12-15)

User: "it does not look good, do one thing, add the front part of box just reduce the height of it, somehting like uploaded
reference" (their picture: the open box with the gold rim, one row of dots under it and the rounded foot).

1. New art made from the box's own pictures (tools/short_front.py; no new image generation needed):
   - assets/game/box6_front.webp: box3_front with the 2nd and 3rd rows of dots taken out, so it is 66 box px lower. The gold
     rim, one row of dots and the rounded foot stay. The piece under the cut is 2.8% wider so the leaning sides run on without
     a step, and the join is blended over 16 rows of plain pink.
   - assets/game/box6_ribbon.webp: box2_ribbon with the same rows out of its band down the front, so the wrapped box's
     ribbon ends at the new foot.
   - box3_front / box2_ribbon stay in assets/game as the sources (no longer shown).
2. The open box has its front again, the lower one, all the time (the two style.css rules that hid it are gone). So no front
   comes up when the order is right: packIt is back to the lid alone, as before today's change.
3. Everything that stood on the old foot (box y 429-430) now stands on the new one (364): the box on the belt (FOOT 20 -> 86),
   the end screen's stacked boxes (a top box's foot on the lid under it: 429 -> 363), and the ribbon's wrap starts at the foot.
4. The table: the box is now box y 34-364 tall (with the front), so it is 1.26x (was 1.27x) to fit the same room: x 23-1309
   (24 px clear of each edge), ribbons from y 183 (12 px under the ticket), foot at y 599 (11 px over the bar). No overlaps.
5. ASSET_SIZES: 300 files. Cache ?v=20261215e (style.css, app.js) in both html files.

Checked (muted Chrome), level 2 (405): the open box on the belt, the table (measured), filled, the lid on, the closed box on
the belt, behind the machine's window being wrapped, out the other side; the end screen's two stacks of two. No errors, no
missing files.

# MT03A01_L01_S05 — the game: a bigger box on the table; its front clicks on before the lid (2026-12-15)

User: "so now we have space and we can utilize it, make the box bigger to utilize max space also without disturbing other
element or overlapping other elements, also after successfully adding the required sweets the box front part should get pack
same way the top lid get attached so that its visible all parts are getting combined".

1. The open box on the table is 1.27x (was 1.08x; app.js HTO_SWEETS, TABLE). The stage's width is the limit: the box now spans
   x 18-1314 of 1333, 19 px clear of each edge. It is centred in the room between the order ticket (its foot at y 171) and the
   button bar (its top at y 610): the place ribbons are at y 195-259 (24 px under the ticket) and the front rim is at y 571
   (39 px over the bar). The ribbon «दहाई» starts at x 836, where the ticket ends, and sits below it. The sweets grow with the
   box. The belt, the ticket, the bar and the buttons are unchanged.
2. A right order (packIt): the bar goes; the front wall comes up from below and clicks on with a bump and the lid's click
   sound; 0.2 s later the lid drops on as before. The child sees the front and then the top join the box. This replaces the
   front fading in with the lid (style.css: the front is hidden on an open box and shown on a closed one; app.js: its
   animation). The closed boxes on the belt and at the end are as before.
   TO REVERT the open front: delete the two .sf-fw rules after .sf-fw in style.css and the front's lines at the top of packIt.
3. Cache ?v=20261215d (style.css, app.js) in both html files.

Checked (muted Chrome): the table screen measured (box, ribbons, ticket, bar, stage): no overlaps. Level 2 (405) filled and
packed, at normal speed and at 1/5 speed: the bar leaves, the front rises from under the screen's edge onto the box, then the
lid, then the closed box rides to the belt and through the wrapper. The end screen's four boxes are whole. No errors, no
missing files.

# MT03A01_L01_S05 — the options pulse from the 1st idle reminder; the game box without its front (2026-12-15)

User: "In all the pages where we have to select from options, after 12 sec of inactivity we play inactive VO that is correct
but the options should have pulse effect just like file8 options pages, also in the game part remove front part of box
temporarily so that sweets remain visible, if it does not look good we'll revert it".

1. G3-G9 (every page with options - K.mcq): the cards still in play pulse from the 1st idle reminder (12 s quiet), with its
   line, as in File8 (MTG2A01_L03_S03 - the same pulse, .mq-opt.idle-pulse). They used to start only from the 2nd reminder
   (the 2026-12-08 checklist rule, "the 1st reminder is the line only"). The pulse still stops at a tap, as before.
2. The game: while the box is open its front wall (box3_front) is not drawn, so the sweets stand in full view - the "10" at
   the foot of each pack of 10 and the "100" plate of each box of 100 are no longer cut by its rim. When the lid drops on, the
   front fades in with it (0.45 s), because the lid picture (box2_lid) is only the top and a closed box needs its front.
   The closed boxes on the belt and at the end are as before. TO REVERT: delete the two rules after .sf-fw in style.css.
3. Cache ?v=20261215c (style.css, app.js) in both html files.

Checked (muted Chrome): G5 - 1st reminder 12 s after the line: «सही संख्या चुनिए।» with the three cards pulsing (they did
not before), again at the 2nd. The game, level 2 (405): the box coming on the belt, filled (4 hundreds, 5 ones), packed - the
lid and front come together, the closed box rides through the wrapper whole. No errors, no missing files.

# MT03A01_L01_S05 — SME feedback: G1's new VOs, idle lines on G1 and G5-G7, G8/G9 heading, the game's ones (2026-12-15)

SME: "G1: Please update the VOs and sync them accordingly. I've shared a separate inactivity VO (vo_g1_inactivity). Please
update that and avoid replaying the entire question. The keypad is not pulsating during inactivity. Currently, it starts
pulsating only after 21 seconds (when the third inactivity VO plays). It should pulsate from the first inactivity trigger
itself. G5 / G6 / G7: During inactivity, if no option has been selected, the VO should play only its last instruction: «सही
संख्या चुनिए।» G8 / G9: Please remove the comma from the heading text. Game: Also, the इकाई is not properly centered within its
compartment. Please align it to the center." User: "also I've added three new VOs so u have to use those as well".

1. G1's three new takes (dropped in assets/voiceover/ as mp3), finished like the other recordings (tools/build_vo.py --from)
   into assets/voiceover/*.ogg. Their text in tools/lessons.py is what they say (transcribed with faster-whisper):
   - vo_g1_correct: «शाबाश! ब्लॉक्स की कुल संख्या एक सौ तिरपन है।» (was «… संख्या, एक सौ तिरपन।»)
   - vo_g1_teach: «पहले सैकड़े के ब्लॉक्स गिनिए और सही अंक इस डिब्बे में टाइप करिए।» (was «… गिनिए। फिर कीपैड पर वह अंक
     दबाइए — वह इस डिब्बे में लिख जाएगा।»)
   - vo_g1_inactivity (new): «सही अंक टाइप करिए।»
   vo_g1_correct_late (after a wrong try, no «शाबाश») got no new take: it keeps its recording and its own words.
   Sources: the takes -> vo_source/recorded/ ("vo_g1_correct (1).mp3" as vo_g1_correct.mp3); the earlier recordings of
   vo_g1_correct / vo_g1_teach -> vo_source/recorded_replaced/. No mp3 is left in assets/voiceover.
2. G1 synced to the new takes (tools/lessons.py, CUES G1):
   - teach: the line no longer says «कीपैड». The hundreds pulse on «सैकड़े» (0.61 s), the hand goes to the keypad's hundreds
     digit on «सही अंक» (2.63 s), the box lights on «इस डिब्बे» (3.36 s). Timed from the take's 3 stretches of speech
     (segments() can now look for shorter pauses: 0.12 s here).
   - correct: the number card on «एक सौ» (3.19 s; the word at 3.25 s), as before.
3. G1 idle: the reminder is vo_g1_inactivity «सही अंक टाइप करिए।», not the whole question (app.js, HTO_MAT read). After a
   wrong digit it is still that box's help line, and after the 3rd wrong «सही संख्या यह है।», as before.
4. G1 idle: the keypad pulses with the 1st reminder (12 s quiet) and every one after it (K.numpad, cfg.idlePad); it used to
   wait for the 2nd reminder.
5. G5 / G6 / G7 idle, before any card is tapped: only «सही संख्या चुनिए।» (new clip vo_pick_inactivity), not the whole
   question (app.js, HTO_PICK expand). After a wrong card the reminder is that try's help line, as before. There is no
   separate recording of this line, so it is cut from the recorded vo_g6_prompt's last sentence (the same voice; the clearest
   of the three prompts) -> vo_source/recorded/vo_pick_inactivity.mp3.
6. G8 / G9 heading: «607 के लिए सही संख्या वाक्य चुनिए।», «853 के लिए सही संख्या वाक्य चुनिए।» - no comma. The VO line is
   unchanged.
7. The game: each इकाई sweet sits in the middle of its cup (app.js, HTO_SWEETS SEAT.o). It sat 5 px high, with the empty
   lower edge of the cup showing below it.
8. lesson_vo_manifest.xlsx: 101 clips, 0 to record. ASSET_SIZES: 298 files. Cache ?v=20261215a (style.css, app.js) in both
   html files.

Checked (muted Chrome):
- G1: teach lights at 0.62 / 2.68 / 3.37 s into the line. The 1st idle reminder comes 12 s after it: vo_g1_inactivity with
  the keypad pulsing. The speaker then replays the last line. A wrong hundreds digit plays vo_g1_w1_h; its idle reminder is
  vo_g1_w1_h again, with the keypad pulsing. After the right digit the reminder is vo_g1_inactivity with the pulse again.
- G5, G6, G7: the 1st and 2nd reminders are vo_pick_inactivity (1.8 s), with the cards pulsing from the 2nd as before. After
  a wrong card the reminder is vo_look_htu with its lights.
- G8, G9: the heading has no comma.
- The game: the 9 ones measured against their cups are within about 1 px.
- No errors, no missing files.

# MT03A01_L01_S05 — QA sheet: Swiftee's mood on G2's wrong check; no speaker after the answer (2026-12-14)

User: "Fix only these 2: 1) Swiftee returns to normal before the wrong-answer line ends (Sheet1 BUG_06) 2) The speaker can be
tapped just after the answer is complete (Sheet1 BUG_07)" - from the QA bug sheet of the earlier files, checked against this one.

1. Sheet1 BUG_06 (G2 only - G1, G3-G9 were right): after a wrong «जाँचें» Swiftee went back to normal 0.35 s in, before the
   wrong-answer line had begun. Now Swiftee stays sad through the line - the 1st wrong check «ध्यान से देखिए, तीन सैकड़े हैं…»,
   from the 2nd the line naming the column to put right («इसमें सैकड़ा कम है।») - and is normal once it ends, as on the other
   pages (app.js, HTO_MAT build).
2. Sheet1 BUG_07 (G1 and G2 - G3-G9 lock at once): the speaker took a tap for ~0.7 s after the answer was complete and replayed
   the page's line over the celebration until «शाबाश» cut it.
   - G1: from the tap that fills the last box the keypad is busy until its check has run (K.numpad, split): the speaker greys
     at once; a wrong last digit's line frees it again, as before.
   - G2: the right check locks the page (state.locked, as the cards and the keypad do): the speaker greys at once.
   - pvSpeakerOff(): the speaker off in the same tap (not up to 0.12 s later, at the next state check).
3. Cache ?v=20261214e (style.css, app.js) in both html files.

Checked (muted Chrome): G1 - the last digit right: the speaker grey at once, five taps 0.06-0.76 s after it ignored, «शाबाश»
uninterrupted; the last digit wrong: grey at once, taps ignored, its help line plays, then the speaker is live again and replays
it; a digit before the last leaves the speaker as it was. G2 - the right check: grey at once, taps 0.18-1.1 s after it ignored;
wrong check 1: Swiftee sad 65.50-71.96 s (the line 65.85-71.96); wrong check 2: sad 73.60-76.25 s (the line to 76.25). G1 and G2
played through again (idle reminders, three wrong tries, the answer shown, the speaker, the right answer): as before. No errors,
no missing files.

# MT03A01_L01_S05 — the recorded T3 closing line (2026-12-14)

User: "first I've added the one missing VO, so now use it then we'll decide what to do to these bugs".

1. vo_t3_done («शाबाश! दो सौ इकतीस यानी दो सौ, और तीस, और एक। इसे संख्याओं का विघटन यानी संख्याओं को तोड़ना कहते हैं।»,
   the line changed in the lead's review) is now the recording: the take dropped in assets/voiceover/ as mp3, finished like the
   other recordings (tools/build_vo.py --from: pauses, x1.028, lead/tail, -18.5 LUFS, Ogg/Opus 32k) into
   assets/voiceover/vo_t3_done.ogg. It was the lesson's last Edge stand-in: lesson_vo_manifest.xlsx now reads "99 clips, 0 to
   record". Transcribed (faster-whisper): «शाबाश, 231 यानी 230 और 1. इसे संख्याओं का विघटन, यानी संख्याओं को तोड़ना कहते हैं»
   (the script's line; the transcriber writes «दो सौ, और तीस» as a number).
   Sources: the take -> vo_source/recorded/vo_t3_done.mp3; the earlier recording (the line before the lead's review) ->
   vo_source/recorded_replaced/vo_t3_done.mp3; the Edge stand-in -> vo_source/edge_tts_replaced/vo_t3_done-2026-12-14.mp3 (that
   folder already held an older vo_t3_done.mp3). No mp3 is left in assets/voiceover.
2. T3's closing lights follow the take (tools/lessons.py, CUES T3 done): the speaker pauses after every part, so the words'
   places in the text lit «30» 0.8 s and «1» 1.2 s early (on «तीस»). Now from the take's 7 stretches of speech: all three on
   «दो सौ इकतीस» (1.64 s), 200 on «दो सौ» (3.49 s), 30 on «तीस» (4.93 s, said at 5.01), 1 on «एक» (6.15 s, said at 6.22), off
   before «इसे» (6.94 s). A take paced otherwise keeps the old way.
3. card.json, index.html / MT03A01_L01_S05.html (cardData), app.js ASSET_SIZES rebuilt (gen_asset_sizes: 296 files);
   cache ?v=20261214d (style.css, app.js) in both html files.

Checked (muted Chrome): T3 played through - all three parts lit at 1.70 s of the clip, 200 at 3.52, 30 at 4.95, 1 at 6.17, all
off at 7.07; the → at 52 s; the speaker's replay of the line lights them the same (1.66 / 3.53 / 4.95 / 6.21). No errors, no
missing files.

# MT03A01_L01_S05 — 5 re-recorded VOs; T3 as before; G1's 3rd wrong try (2026-12-14)

User: "1) I've updated 5 new VOs that will be used in the file, so now implement all these VOs 2) in t3, remove "231=", make it
like it was earlier 3) In g1, for 3rd wrong attempt, the VO of 2nd wrong attempt repeat, but it should play "yaha 5 bundle hi to
sahi sankhya ye hai" and for inactivity it should play "sahi sankhya ye hai"".

1. The five takes (dropped in assets/voiceover/ as mp3) are in, finished like the other recordings (tools/build_vo.py --from:
   pauses, x1.028, lead/tail, -18.5 LUFS, Ogg/Opus). The lesson's text for them is what they say (cues, manifest):
   - vo_g5_prompt «चार सौ जोड़ साठ जोड़ दो — इनसे कौन-सी संख्या बनेगी? सही संख्या चुनिए।» ⚑ it came as "vo_g6_prompt.mp3", but its
     words are G5's (400 + 60 + 2), so it is G5's line
   - vo_g6_prompt «तीन सौ जोड़ शून्य जोड़ आठ — …» (came as "vo_g6_prompt (1).mp3")
   - vo_g7_prompt «दो सौ जोड़ चालीस जोड़ शून्य — …»
     (G5-G7 were «चार सैकड़े, 6 दहाइयाँ और दो इकाइयाँ — …»; the heading «400 + 60 + 2 से …» is unchanged)
   - vo_g8_wr2 «संख्या 607 में — छः सैकड़े, शून्य दहाइयाँ और सात इकाइयाँ होती हैं।» ⚑ the transcription heard «670» (as it did on
     vo_g8_prompt) - most likely a mishearing; check by ear
   - vo_g9_wr2 «संख्या 853 में — आठ सैकड़े, पाँच दहाइयाँ और तीन इकाइयाँ होती हैं।»
   Cues: G5-G7's 400 / 60 / 2 (funnels and parts) light as each is said - timed from the takes' own pauses (she pauses after every
   part and every «जोड़»), within ~0.05 s; G8/G9's places light after «…में» (the सैकड़ा on the word, the others up to ~0.4 s early).
   The takes moved out of assets/ to vo_source/recorded/; the takes they replace to vo_source/recorded_replaced/.
2. T3: «231 =» removed - the top row is «200 + 30 + 1» again, as before the lead review. The closing line stays the new one
   («…इसे संख्याओं का विघटन यानी संख्याओं को तोड़ना कहते हैं।») - ⚑ still the Edge stand-in (not among the five takes).
3. G1: from the 3rd wrong try on a box - its «यहाँ … है।» line, then «सही संख्या यह है।» (the recorded vo_right_is), only the
   right key lit: e.g. «यहाँ पाँच बंडल हैं। सही संख्या यह है।» (was: the 2nd try's line again). The idle reminder after it (and
   the speaker): «सही संख्या यह है।» alone.

How: build_vo.py --from; tools/lessons.py (the five lines; G5-G7's prompt cues from the takes' pauses; G1 gets right_is);
app.js (HTO_MAT decompose: the «231 =» code gone; read: ladder from w >= 3 says right_is, P.reask = "right_is"); style.css (the
unused .pvh-off gone); node tools/gen_asset_sizes.js; python tools/gen_vo_manifest.py (99 clips, 1 to record - vo_t3_done).
Cache app.js / style.css ?v=20261214c. Muted checks: T3 to its end (no «231 =»); G1 - hundreds right, then three wrong tens:
w1_t, w2_t, then w2_t + vo_right_is with key 5 lit, the idle reminders vo_right_is; G5-G9 play their new clips with their
lights; no errors, no missing files.

# MT03A01_L01_S05 — the lead's review (2026-12-14)

The lead's 12 points, as the user passed them on; the user's choices where a point had options.

1. Cover - the Play button's sound. The lesson already used Grade 2's Play sound (assets/sfx/sfx_play.ogg - the same file in every
   Grade 2 lesson), but the first page's whoosh and voice started in the same instant and covered it. User: "make tap sound
   clear" - the Play sound now plays first, on its own; the first page (its whoosh and voice) follows 0.3 s later.
2. T1 - «एक इकाई» brings «1 इकाई» down under the cube; «यानी एक» pops «= 1» next to it. The same for «एक दहाई» / «= 10» and
   «एक सैकड़ा» / «= 100» (new cues `word` on each line; `label` pops the «= …»).
3. T2 - the → button comes only after 352's pop and glow have ended (was: at the same moment).
4. T3 - «231 =» now stands in front of «200 + 30 + 1» at the top and pops in with «दो सौ इकतीस यानी…». The line's term made
   simpler, as the user decided: «शाबाश! दो सौ इकतीस यानी दो सौ, और तीस, और एक। इसे संख्याओं का विघटन यानी संख्याओं को
   तोड़ना कहते हैं।» (was «…इसे संख्या का विघटन कहते हैं।»). ⚑ vo_t3_done is an Edge stand-in (hi-IN-SwaraNeural) until it is
   re-recorded - the manifest lists it as "STAND-IN - record"; the SME's take of the old line is kept in vo_source/recorded/.
5. T4 - on the last screen (all three tables) 402, 420 and 42 are right-aligned (their ones under each other). It is no longer
   silent: the existing recorded recap plays by itself - «चार सौ दो में कोई दहाई नहीं, चार सौ बीस में कोई इकाई नहीं, और
   बयालीस में कोई सैकड़ा नहीं है।» - each table's place lighting as it is named; then the → button.
6. Keypad (G1 - the only keypad page): no hand on the blocks or on the boxes while the keypad is introduced. The hand goes to
   the keypad, on the key of the first answer (1, the hundreds), on «कीपैड», and stays until the child taps. When the child
   waits, the keypad pulses (on the 2nd reminder - the 1st is the line only, as everywhere).
7. G5-G9 - no gold ring round the machine's screen / windows when they light; the lit digits glow instead.
8. Game intro - the bubble shows «मिठाई की फ़ैक्टरी में कुछ ऑर्डर आए हैं।» first; on «चलिए» it goes and comes back with
   «चलिए, ऑर्डर के हिसाब से मिठाइयाँ पैक करते हैं।».
9. Game - the white plate and the number on the box are gone (user: "remove plate and number"): box3_front's plate painted
   out, its polka dots carried on (the two dots beside it re-spaced so the rows stay even); no number on the box at any
   point, the four end boxes included.
10. Game - सैकड़ा / दहाई / इकाई bigger: the ribbon tags on the box 24 -> 30 px, the names under the sweets 22 -> 26 px.
11. Game - the whole box 8% bigger on the table (user: "whole box a bit bigger"), its middle where it was, clear of the ticket
    and the bar. The pack of 10 now shows its green tray in its channel, as the box of 100 shows its blue one (user: "the tens
    box should also be partially visible"): sweet_ten_vertical's inner walls re-coloured from gold-brown to the pack's own
    green (the sweets, rim and «10» front unchanged).
12. Game - a wrong pack: the order's number pops and its digits light while «ऑर्डर में संख्या फिर से देखिए» plays; from the 2nd
    wrong pack, when a line names a place («इसमें सैकड़ा कम है»), that place's digit lights with it.
13. Game end - no speech bubble (Swiftie still says the line). The top boxes now stand on the lids of the boxes under them: a
    top box was placed on the back edge of the lower lid (box y 82), so the lower box's bow showed in front of it and it looked
    as if it floated; its foot is now on the lid's front part (box y 282 - the lid's top ends at 296).

How:
- app.js: cover Play (sgBtn: the first page 300 ms after the sound); HTO_MEET (showWord / showLabel, `word` cues); HTO_MAT
  compose (the → after the card's flash), decompose (numIn: «231 =» slides the row right and pops in), read (no K.hand in the
  teach line; HTO.nudgeOn on the answer's key; numpad cfg noBoxHand / idlePad); HTO_CONTRAST (pair() right-aligns, the recap
  plays on the last screen); HTO_SWEETS (TABLE scale 1.08; no .sf-num; tkPop / tkOff; bubbleNext; endScene ESTEP 147, no
  bubble); K.numpad (idlePad, noBoxHand); HTO.nudgeOn.
- style.css: .pvh-leq / .pvh-eqoff / .pvh-off; .pv-pad.pulse; .pvm-screen / .pvm-win lit -> digit glow (pvmDgGlow);
  .sf-tag 30 px; .sf-src-lbl 26 px; .sf-num removed.
- tools/lessons.py: T1 `word` cues; vo_t3_done's text; the game intro's two parts (data.lines.intro) and its cue `two`;
  no end bubble line.
- Art (originals kept): assets/game/box3_front.webp (art_source/box_perspective/box3_front-with-plate.webp; plate_off.py);
  assets/game/sweet_ten_vertical.webp (art_source/baked_mithai/sweet_ten_vertical-pre-lead-review.webp; ten_green.py,
  ten_vertical_green.png).
- VO: python tools/edge_vo.py vo_t3_done; tools/lessons.py; node tools/gen_asset_sizes.js; python tools/gen_vo_manifest.py
  (99 clips, 1 to record). Cache style.css and app.js ?v=20261214b (both html).
- Muted checks (Chrome): all 15 slides load, no errors, no missing files; each point above seen on screen / timed against
  its voice.

# MT03A01_L01_S05 — the recorded voice-overs replace the stand-ins (2026-12-14)

User: "I've added the Updated VOs in the folder, please replace it with the existing (old) VOs" (assets/voiceover/voiceovers/, 99 mp3).

- All 99 clips are the new recordings: each take finished by tools/build_vo.py --from (lead/tail, -18.5 LUFS, Ogg/Opus)
  into assets/voiceover/<id>.ogg. The VO manifest now reads 99 clips, 0 to record (was 93 stand-ins).
- Every take was transcribed and checked against its line. 12 were recorded in revised words, so the lesson's text for them
  (tools/lessons.py - used for the cue timing, the manifest, and the game's speech bubble) is now what is said:
  - vo_t1_hundred «…तो बन गया एक सैकड़ा — यानी एक सौ।»; vo_t1_recap «…एक सैकड़ा — एक सौ।»
  - vo_t3_sent «दो सौ जोड़ तीस जोड़ एक।» (no «इसका संख्या वाक्य है:»)
  - vo_g2_correct (and its late form) «…और छः इकाइयाँ — यानी तीन सौ छप्पन।»
  - vo_g5/g6/g7_prompt «… — इनसे कौन-सी संख्या बनेगी? सही संख्या चुनिए।»
  - vo_gs_hi «मिठाई की फ़ैक्टरी में कुछ ऑर्डर आए हैं। चलिए, ऑर्डर के हिसाब से मिठाइयाँ पैक करते हैं।» (the bubble shows it; fits)
  - vo_gs_demo «…एक डिब्बा, यानी सैकड़ा।…»; vo_gs_next «अगला ऑर्डर यह है।»; vo_gs_w1 «ऑर्डर में संख्या फिर से देखिए।»;
    vo_gm_w3 «यहाँ टैप कीजिए।»
- ⚑ vo_g8_prompt: the line is «संख्या 607 के लिए…»; the transcription heard «670» once and «607» once - check by ear.
- Cue times re-measured from the new audio (147 of 165 moved; all inside their clips, h/t/o in order). Measured against the
  words' timings, most land within ~0.3 s; a few come early because the speaker pauses at commas: T2 «…और दो…» (~1 s),
  T3's closing cue before «इसे» (~1 s), T4 «…और दो इकाइयाँ», G2 «छः इकाइयाँ», G5 «दो इकाइयाँ» (~0.3-0.4 s). (Cutting lines at
  commas too was tried and dropped: it fixed some of these and put others ~1 s late.)
- The source takes moved out of assets/ (everything there is preloaded) to vo_source/recorded/; the 93 replaced Edge stand-ins
  moved to vo_source/edge_tts_replaced/ (the manifest counts a clip with a file in vo_source/edge_tts/ as a stand-in).

How: tools/build_vo.py --from; tools/lessons.py (the 12 lines; card.json, both html rebuilt); node tools/gen_asset_sizes.js
(296 files); python tools/gen_vo_manifest.py. Muted check: all 15 slides load, no errors, no missing files. Cache
app.js ?v=20261214a (was 20261211i). The voice-over files keep their names: a returning visitor's browser/host cache
(1 day on Vercel) can serve an old clip until it expires.

# MT03A01_L01_S05 — Swiftie stays inside her blue circle (2026-12-13)

User: "In celebration the swifty is getting out the circle please fix it asap" (File8 and File2, same sprite sheets).

- The avatar mask let everything above the circle's middle show, so in the cheer mood her raised hands and the stars went
  past the white border (top and both sides), and in the hint mood the light bulb did. The mask is now the circle alone:
  every mood (cheer, hint, try again, idle) is clipped to the blue disc; the white border still sits on top.
- Checked every 5th frame of cheer / hint / try again in the circle: nothing outside it; tools/qa_avatar_circle.cjs PASS (File8).

How: style.css .mascot-circle .mascot-img --avatar-mask (the top-half rectangle removed). Cache style.css ?v=20261213a (was 20261211i).

# MT03A01_L01_S05 — end screen: Swiftie's laugh is a real cartoon giggle, her frames in step with it (2026-12-11)

User: "I need a laughing sfx/sound that will suit on swifty" -> (none of the TTS giggles) -> "use E but trim starting part,
and reuse it with sync of visuals".

- Tapping Swiftie after the end line now plays a recorded cartoon giggle (Freesound 243378 "Cartoon giggle laugh high pitch",
  CC0 - free to use, no credit needed), its lead-in cut: assets/sfx/sfx_swifty_giggle.ogg, 2.42 s, 33 KB (was the
  synthesized sfx_swifty_duck_laugh.wav, 207 KB).
- Her 16 laugh frames now follow the giggle instead of a flat 150 ms each: the open-beak frames (2, 5, 8, 10) land on the
  loud "ha"s, the smaller ones between, the smile as it fades, then she settles and is back at rest at about 2.8 s. The
  frames run on the sound's own clock (a late start never puts them out of step; the wall clock when muted or silent).
- Unused now (left in place): assets/sfx/sfx_swifty_duck_laugh.wav and assets/sfx/sfx_swifty_laugh.ogg.

How: app.js endFun (LAUGH_AT / LAUGH_END, soundFile), the end-screen preload; tools/qa_laugh_sound.cjs expects the new
file (PASS); art_source/swifty_refresh/giggle-source.json + the CC0 source mp3. Cache ?v=20261211i.

# MT03A01_L01_S05 — game: no «नमस्ते» in its opening line (2026-12-10)

User: "remove namaste from the game part as in the beginning of file it already said namaste".

- The game's opening line is now «मिठाई फ़ैक्टरी में ऑर्डर आए हैं। चलिए, ऑर्डर पैक करते हैं!» (was «नमस्ते! मिठाई …»). The cover's
  «नमस्ते दोस्त! …» is the only greeting now. vo_gs_hi is a new Edge TTS stand-in (it was one before too; to be recorded).

How: tools/lessons.py (vo_gs_hi); card.json, vo_script.json, both html rebuilt (CRLF), lesson_vo_manifest.xlsx. Cache ?v=20261210k.

# MT03A01_L01_S05 — T4 last screen: 42's table without the सैकड़ा column (2026-12-10)

SME: "T4 ki last screen me jaha 3 tables aati hain… 42 wali me saikra wala column hatado".

- On T4's last screen (402, 420, 42 one above the other) the 42 table has only दहाई | इकाई; they stay in line under the
  other two tables' दहाई | इकाई (its number still to the right, level with the others). The speaker's recap still lights
  each number and its empty place; for 42 its number lights (there is no सैकड़ा column to light now).

How: app.js HTO_CONTRAST (the last screen: M.dropHundreds(0, true) for 42), HTO.mat dropHundreds (stay / at once).
Cache ?v=20261210j.

# MT03A01_L01_S05 — game: the hundreds' bays and the tens' channels deeper, so each sweet fits inside (2026-12-10)

User: "make the hundred and tens compartment little bigger as the box added is bigger than compartment. if needed to generate
image add in the codex file".

- The shelf at the back of the सैकड़ा and दहाई places is thinner and the 3 bays and 9 channels in front of it deeper (from
  y 55 of the place, were 80 / 86; down to 190 as before), so a box of 100 and a pack of 10 (both 57 -> 190) now sit inside
  their hollows instead of standing up out of them. Sweet sizes unchanged. The two still start level with each other.
- No new Codex picture needed: tools/insert_tens_shelf.py re-shapes Codex's insert (the hundreds' shelf rows squeezed and
  its bays stretched at row 316, the tens built the same way; every tray's sides now fitted as straight lines, so no row
  steps a pixel) -> art_source/sweet_insert/box5_insert_tens_shelf.png -> assets/game/box5_insert.webp (47 KB).

How: app.js HTO_SWEETS HOLE.h / HOLE.t; tools/insert_tens_shelf.py. Cache ?v=20261210i.

# MT03A01_L01_S05 — T3 231 breaks into 200 + 30 + 1, T4 gold frame whole, game: packs of 10 as tall as boxes of 100 (2026-12-10)

User: "in t3, we don't need to write 231 / 200 + 30 + 1 instead we can show it with animation, first we show 231 and then it
will be broken down to 200 + 30 + 1 with some cool animation and sfx / in t4 we added gold frame but its border from left is
missing in case of ikai / in game part the tens slot is not in the level of hundred, and tens sweet looks smaller, the
reference SME sent I already gave you in last prompt match it".

- T3: 231 comes alone. Before «इसका संख्या वाक्य है …» it swells and trembles (a rising buzz), cracks with a flash, a burst
  of stars and a whoosh; its card is gone and its three digits spring apart to where 200, 30 and 1 stand. As the line says
  each part the digit grows into it - its card pops round it, its zeros tumble in one by one with a pop each - and a + pops
  in before 30 and before 1. One row again, so the table is back to its size. On «शाबाश! दो सौ इकतीस …» the three parts light.
- T4: the gold frame is now its own box fitted inside what shows of the column (the column's own edges ran under the
  divider and the table's border, so one side was cut off - the left one on the user's screen); all four sides show.
- Game: a pack of 10 now stands as tall as a box of 100 (its top level with theirs), up out of its channel the way a box
  of 100 stands up out of its bay - 20 x 134 px (was 16 x 108, 26 x 176 before the shelf); about 13.5 px a mithai, next
  to 14.5 in a box of 100. The channels stay level with the bays under the shelf, as in the SME's picture.

How: app.js HTO_MAT decompose (breakUp / grow), HTO.mat frame, HTO_CONTRAST zero cue, HTO_SWEETS SEAT.t; style.css
.pvh-zframe, .pvh-loose (.pvh-col.pvh-zlit gone). Cache ?v=20261210h.

# MT03A01_L01_S05 — SME round 2: T2 300 / 50 / 2, T3 number over its sentence, T4 zero's column, 42 without सैकड़ा, game box tens shelf (2026-12-10)

SME: "T2: jab niche numbers (digit) aatey hain «यहाँ 3 सैकड़ें हैं, यानी 300, यहाँ 5 दहाइयाँ हैं, यानी 50, यहाँ 2 इकाइयाँ हैं,
यानी 2।», replace the VO «अंक तीन, पाँच और 2 से बनी संख्या तीन सौ बावन» with: «तीन सौ, पचास और दो से बनी संख्या, 352। इसे
संख्या की रचना कहते हैं।» Also, replace: 3 → 300, 5 → 50, 2 → 2. Do not show 300 = 300 + 50 + 2 at the end. / T3: When 231
appears, the number sentence should be shown as: 231 / 200 + 30 + 1 and NOT like this: 231 = 200 + 30 + 1 / T4: When the VO
plays «यहाँ शून्य बताता है कि इसमें कुछ नहीं है।», the corresponding place value box should be highlighted. Also, when 0 is
removed from 042 and it becomes 42, the table should display only Tens and Ones, and the Hundreds box should be removed."

- T2: the lines under the table are now «यहाँ तीन सैकड़े हैं, यानी तीन सौ।», «यहाँ पाँच दहाइयाँ हैं, यानी पचास।», «यहाँ दो
  इकाइयाँ हैं, यानी दो।» and the boxes under the columns show 300, 50, 2 (were 3, 5, 2; the boxes are wider to hold them),
  each coming on «तीन सौ» / «पचास» / «दो». Then «तीन सौ, पचास और दो से बनी संख्या, तीन सौ बावन। इसे संख्या की रचना कहते
  हैं।» - each box lights as it is said and on «तीन सौ बावन» they join into the 352 card. The slide ends there: no
  "352 = 300 + 50 + 2" and no line about it (vo_t2_expand is no longer used).
  vo_t2_h / _t / _o / _num are Edge TTS stand-ins (to be recorded; lesson_vo_manifest.xlsx marks them).
- T3: 231 stays in the middle and "200 + 30 + 1" comes in on its own row UNDER it (no "231 ="). The table and the + box
  come in under both, as before (the table a little smaller to make room).
- T4: on «शून्य» in each «… शून्य बताता है कि …» line the zero's column lights - a gold frame and tint in the column, its
  head lit - until the line ends. For 42: after the 0 drops out of 042, the सैकड़ा head and column fade and the table closes
  up to दहाई | इकाई, centred under 42. (The last screen - all three tables together - is unchanged.)
- Game box (the SME's picture of the box; user: "Shorter tens grooves"): the दहाई place is now like the सैकड़ा place - a flat
  shelf at the back and the 9 channels short in front of it, level with the bays (were the whole depth). The insert picture's
  tens part re-made from Codex's own picture by tools/insert_tens_shelf.py (the hundreds' shelf copied across, the channels
  shortened) -> art_source/sweet_insert/box5_insert_tens_shelf.png -> assets/game/box5_insert.webp. A pack of 10 is now
  16 x 108 px in its channel (was 26 x 176; its picture's proportions kept), so its mithai are about 11 px.

How: tools/lessons.py (T2 h/t/o/num lines and cues; expand removed); app.js HTO_SWEETS HOLE.t / SEAT.t, HTO.digitRow (width), HTO_MAT compose and
decompose, HTO.mat dropHundreds, HTO_CONTRAST zero cue; style.css .pvh-col.pvh-zlit. card.json, vo_script.json, both html
rebuilt (CRLF). Cache ?v=20261210g.

# MT03A01_L01_S05 — cover: the moving stars stay off the card (2026-12-10)

User: "in cover page the stars and other element is moving and we click on it that burst, I want it should remain in the bg
and not come in main rectangular area".

- The drifting stars / sparkles / dots now stay outside the cover card: the hole that hides them behind the card, and the
  point each one starts from, were still sized for the old 1114 x 456 card - the card is now 1229 x 646, so they drifted
  over its top and bottom. Hole = the card + 4 px each side (1237 x 654, rounded 44 = the card's 40 px corners + 4).
- A tap anywhere on the card (or on Swiftie / the speaker on its border) never pops a star; the tap goes to the card as
  before. Stars in the background around the card still pop when tapped.

How: style.css body.is-start .sg-sky (hole size); app.js FLNMotion.sky avoidBox [1229,646], FLNMotion.skyBurst skips
taps on .sg-card. Cache ?v=20261210g.

# MT03A01_L01_S05 — T1 labels, T2's sentence line, the game's ones smaller (2026-12-10)

User: "make the ones block little smaller as it still look bigger" and, from the SME: "Update VO on T2: 352 = 300 यानि
3 सैकड़ें और 50 यानि 5 दहाइयाँ और 2 यानि 2 इकाइयाँ। Animation: Sync VO with numbers (300 + 50 + 2); with blocks (3 सैकड़ें
और 5 दहाइयाँ और 2 इकाइयाँ।) / In T1, Replace text with: 1 सैकड़ा = 100   1 दहाई = 10   1 इकाई = 1".

- T1: the three labels now read «1 सैकड़ा = 100», «1 दहाई = 10», «1 इकाई = 1» (were «10 दहाइयाँ = 1 सैकड़ा = 100»,
  «10 इकाइयाँ = 1 दहाई», «1 इकाई»).
- T2: the last line is now «तीन सौ बावन बराबर तीन सौ, यानी तीन सैकड़े, और पचास, यानी पाँच दहाइयाँ, और दो, यानी दो
  इकाइयाँ।» ("=" said बराबर; यानि -> यानी, सैकड़ें -> सैकड़े as in the rest of the lesson). In sync with it: on «तीन सौ» the
  300 of "352 = 300 + 50 + 2" comes and lights; on «तीन सैकड़े» the hundreds column lights and its blocks beat; the same for
  50 / «पाँच दहाइयाँ» and 2 / «दो इकाइयाँ». The speaker button replays it with the same lights.
  vo_t2_expand was a recording; it is now an Edge TTS stand-in (vo_source/edge_tts/vo_t2_expand.mp3) - to be recorded
  (lesson_vo_manifest.xlsx marks it STAND-IN).
- The game: a loose one in the box 31 -> 26 px wide (its mithai about 24 px, next to 20.5 in a pack of 10 and 14.5 in a box
  of 100); it sits inside its cup.

How: app.js - HTO_MEET labels; HTO_MAT compose "expand" cues h/hb/t/tb/o/ob; HTO_SWEETS SEAT.o. tools/lessons.py - the line
and its cues (card.json, vo_script.json, both html rebuilt). Cache ?v=20261210f.
Validation (muted headless Chrome): T1 to its end (the new labels); T2's line frame by frame (each number, then its blocks,
in step with the words); the game box at 999; no errors.

# MT03A01_L01_S05 — the game: no progress bar; «इकाई» centred on its compartment (2026-12-10)

User: "remove the progress bar, and the "inkai" text is not positioned better, it should be in the center top of compartment (box)".

- The «ऑर्डर 1-2-3-4» progress pill (top left of the game) is removed, from the intro to the end.
- The «इकाई» tag now sits at the top middle of the ones compartment as drawn on the box (it was centred on the
  compartment's code box, which runs further right than the drawn rim).

How: app.js - HTO_SWEETS: PROG / progress() and its calls removed. style.css - .sf-prog / .sf-pg-* removed;
.sf-c-o .sf-tag left 70px -> 38px. Cache ?v=20261210e.
Validation (muted headless Chrome): all 4 orders played and packed to the end; no pill at any point; the tag centred; no errors.

# MT03A01_L01_S05 — the game: Codex's insert in the box, new fill order, no swirl (2026-12-10)

User: "I've generated the assets now use it / and in hundred blocks first we fill the slot then it will stack one upon
another, in ones filling will start from bottom / also remove the swirl transition".

- The box's insert is now Codex's picture (assets/game/box5_insert.webp, from art_source/sweet_insert/box5_insert.png): the
  3 bays, 9 channels and 10 cups are painted; the code-drawn hollows and wall shades are gone. The sweets sit on the same
  places as before (the picture was made on that guide).
- सैकड़ा: one box of 100 in each of the 3 bays first, then a 2nd on each, then a 3rd (was: a bay filled before the next).
- इकाई: the front (bottom) row of cups first, left to right, then the row behind it (was: the back row first).
- The candy-swirl scene change after Swiftie's hello is removed: the scene changes straight to the table.
  (assets/game/swirl.webp is no longer used or preloaded; the file is left in place.)

How: app.js - HTO_SWEETS: makeBox puts box5_insert over box4_back; insert() removed; SEAT.h / SEAT.o order; wipe() and the
swirl removed; preload lists. style.css - .sf-insert in; .sf-ins/.sf-cav/.sf-wall and .sf-wipe/.sf-swirl out.
Cache ?v=20261210d. Validation (muted headless Chrome): intro -> table with no swirl; boxes 000 / 401 / 523 / 999 checked;
all 4 orders played and packed, the lid over the insert; no errors.

# MT03A01_L01_S05 — the game's sweet box: the sweets' sizes brought closer (2026-12-10)

SME (via the user): "the sweets size looks comparatively inconsistent, ones look bigger, tens little smaller than ones and
hundred looks smallest, yes it will happen but we need to adjust it up to some extent".

One mithai, as it looks in the box: was about 13 px in a box of 100, 21 px in a pack of 10, 43 px loose (1 : 1.6 : 3.2).
Now about 14.5 / 20.5 / 29 px (1 : 1.4 : 2):
- a loose one (इकाई) is smaller (46 -> 31 px wide), in a smaller cup; the 2 x 5 cups still fill the place;
- a box of 100 is as wide as its bay allows (154 -> 164 px), the bays a little bigger to match;
- a pack of 10 at its picture's own proportions (27 -> 26 px wide; it already fills its place).
Fully equal is not possible in this box: 3 boxes of 100 must fit side by side. The buttons under the box are not changed.

How: app.js - HTO_SWEETS HOLE / SEAT sizes. The Codex insert request (ROUND 4) and its guide updated to the new hollows.
Cache ?v=20261210c. Validation (muted headless Chrome): boxes 000 / 357 / 999 checked, no errors.

# MT03A01_L01_S05 — the game's sweet box: a moulded insert, every sweet in its own hollow (2026-12-10)

User (SME: "it should look realistic, the way it looks in a real box of sweets - the arrangement, not the assets - each
should fit there perfectly"): "ok go ahead with A+B as you suggested, and if new assets needed then add it in codex file".

The box (slide GAME) now has a moulded insert, measured on the box picture so it fills each compartment's floor edge to edge:
- सैकड़ा: 3 square bays across the whole floor. A bay is filled (up to 3 boxes of 100, stacked) before the next one is used.
- दहाई: 9 long channels across the whole floor, filled left to right. Each pack leans with the box's perspective.
- इकाई: 10 round cups in 2 x 5, like a ten-frame, filled back row first, left to right.
- The empty hollows stay in sight; the walls throw a soft shade on the floor (light from the top left).
- A sweet that flies in settles into its hollow: a short drop, a little squash, then still.
Unchanged: the counts, the maximum of 9 per place, the buttons, the hints, the lid and ribbon, the ending.

How: app.js - HTO_SWEETS: FL (each floor measured on box4_back), HOLE (the hollows), SEAT (each sweet's place in its hollow),
insert() in makeBox, the settle in addUnit. style.css - .sf-ins / .sf-wall / .sf-wall-b / .sf-cav-h|t|o. Cache ?v=20261210b.
New art asked for: CODEX_ASSETS.md ROUND 4 - box5_insert.png (the insert as a picture, with the placement guide
art_source/sweet_insert/insert_guide.png); until it arrives the hollows are drawn in code.
Validation (muted headless Chrome): boxes 000 / 342 / 357 / 405 / 999 checked; all 4 orders played and packed, the lid,
ribbon and ending as before; no errors.

# MT03A01_L01_S05 — T4: no box in an empty column (2026-12-10)

User: "remove the box from the column where we have no blocks".

T4's one-at-a-time screens (402, 420, 42) no longer draw the dashed box (or its pop sound) in the column that has no blocks - the
column stays empty, as on the last (stacked) screen. The number's 0 still lights as the line says «कोई … नहीं».

How: app.js - HTO_CONTRAST put(): no M.zero(). Cache ?v=20261210a.
Validation (muted headless Chrome, T4 start to end): no .pvh-vbox at any moment; the 402 / 420 / 42 screens and the stacked
screen shown with plain empty columns; no errors.

# MT03A01_L01_S05 — live: machine pictures that failed to load now recover (2026-12-09)

User (screenshot of G9 live, the blue and amber funnels broken): "why machine's assets are not loading in live version, fix it asap".

Found: the code and the files are right - all five machine files are in the pushed commit (GitHub serves them, sizes match), and
over a local HTTP server (the live path: prefetch + blob: copies) all six machine pictures load. What breaks a picture there is a
stale cached "not found" of its path: vercel.json lets browsers keep /assets/ responses a day (+ a week stale), so a browser that
asked for a file before it shipped can keep the miss.

Fix: any <img> under assets/ whose file fails asks again, twice, at a fresh address no cache holds (?r=…), after the blob: copy's
own fallback. Proven with a local server that refuses the first request of the blue and amber funnels (as a cached miss would):
both load on the retry; normal serving unchanged. Cache ?v=20261209ze.

# MT03A01_L01_S05 — number machine: the + signs go, the parts stay gone, the machine grows (2026-12-09)

User: "why the plus icon still remain after going inside the funnel, and after going inside the funnel no need to show the
equation above as we're already showing the number inside the machine, and machine will get little bigger".

G5-G7, right answer:
1. Each + pops away (a quick swell and shrink, a soft pop sound) as the card before it breaks: the first + with 400, the
   second with 60.
2. The parts no longer come back after going into the funnels - the number is shown on the machine's screen only.
3. As the machine runs at the end it grows to 1.25x (a soft overshoot) and moves to the middle of the page; the burst is
   sized to it.

How: app.js - G5-G7 breakIn() (the + after the card), the end of feed() (no pop-back; MC.grow + G.centre on the machine);
HTO.machine() grow(). Cache ?v=20261209zd.

Validation (muted headless Chrome): G5 and G7 after a wrong answer - the + signs gone with their cards, nothing above the machine
at the end, the machine bigger and centred showing 4 6 2 / 2 4 0; no errors.

# MT03A01_L01_S05 — number machine: cartoon fit on a wrong answer, the card breaks, things really go IN (2026-12-09)

User: "in case of wrong attempt the machine will shake with some animation, (like tom and jerry cartoon) and when the number goes
inside the funnel the card also should be broken down, also the number does not feels like its going inside the funnel so fix it".

1. Wrong answer (G5-G9, every wrong try): the machine throws a cartoon fit - it squashes, jumps, tilts and wobbles side to side,
   dying down; its gears spin backwards fast, its lights flash amber, the ? ? ? rattle in their windows and grey smoke puffs out
   of the top; sound: the game's sad-machine, a wobbling "boing" and a rattle of loose parts. (Amber, never red - the QA rule.)
   The hint lines run as before.
2. G5-G7, right answer: the card shakes, cracks and SHATTERS into five pieces (a snap + a glassy shatter); its digits jump out;
   the digits and then the pieces (smaller, tumbling) drop one after another into the place's funnel, a ping for a digit and a
   crunch for a piece; the funnel swallows. The cards pop back in once the machine has made the number.
3. Going in: the funnel's opening is now a real hole over the dark oval of the art - a digit / piece comes over the opening and
   sinks down INTO it, cut off by the front rim (darkening as it goes). G8-G9 the same in reverse: each part comes UP out of the
   opening, small, then flies to its place.

How: app.js - HTO.machine(): hole / above / sink / rise, tantrum(), shatter / crunch / tantrum sounds, smoke puffs; G5-G7
breakIn() with the card's pieces; both ladders start with MC.tantrum(). style.css - .pvm-hole, .pvm-shard, .pvm.tantrum (+ its
gears / lights / digits), .pvm-smoke. Cache ?v=20261209zc.

Validation (muted headless Chrome): G5 and G8, a wrong answer then the right one - the fit seen frame by frame (tilts, jump,
smoke, settles); the card's pieces and digits seen half-way into the opening behind the rim; 4 6 2 and 600 + 0 + 7 made; no errors.

# MT03A01_L01_S05 — number machine: still funnels, the number breaks in, machine sounds (2026-12-09)

User: "you added animation on the funnel which makes it look fake … remove the hover animation, when the number goes inside the
funnel, not the complete card, only the number be broke and goes inside the funnel and add some cool sfx there as well also add
sfx for machine".

1. The funnels never move now: the bobbing, the hop when lit and the squash when swallowing are removed. A lit funnel only glows
   (the hint lights no longer swell it); a swallow is a glow flash at its rim.
2. G5-G7, right answer: the card stays; its NUMBER cracks out of it - the digits jump free (a snap and a pop), then drop one after
   another into the place's funnel, spinning, each with a ping (a note up the scale), and the funnel swallows (a low gulp). The
   card's digits fade back in when the machine has made the number.
3. The machine's own sound: while it works (G5-G7 from the first part to the end of the run; G8-G9 while it splits the number)
   a low motor hum with a wobble and gears clanking, revving up for the run, fading out at the end (it stops by itself if the
   page goes). The earlier sounds stay (windows ticking and dinging, the happy-machine run).

How: app.js - HTO.machine(): glow(), motor() / rev(), crack / plink / swallow / clank sounds; G5-G7 breakIn(). style.css - the
funnel rules (no animation; pvmGulp is a glow). Cache ?v=20261209zb.

Validation (muted headless Chrome): G5 after a wrong answer - the funnels glow in turn without moving (animation: none), the
digits of 400 / 60 / 2 break out and drop in, the windows read 4 6 2, the card digits come back; G8 splits into 600 + 0 + 7;
no page errors.

# MT03A01_L01_S05 — number machine: no words, its own sounds and moves (2026-12-09)

User: "I've added the new assets for the machine in the page g5 to g9, now add some cool sfx that works well for that, and
remove "ikai, dahai and saikra" text and add some cool animation that will look better".

1. The words सैकड़ा / दहाई / इकाई on the funnels are removed. Where a hint used to light a word, the place's FUNNEL now glows
   gold and hops (G5-G7: with its part, as the line says it; G8-G9: with its window).
2. Animation (the new art kept as it is): while the child thinks the gears turn, the three lights chase, the funnels bob gently
   (each at its own beat) and the ? ? ? twinkle. A part fed in (G5-G7): the funnel squashes as it swallows, a glowing orb in the
   place's colour runs down into that place's window, the window spins like a slot machine and lands its digit with a flash
   and a sparkle. The run: the gears race, the lights flash, the screen sweeps, the body jumps and steam puffs from its top.
   G8-G9: each orb rises from its window up its funnel and the part pops out of it. Reduced motion: all of it off.
3. Sounds: the machine appearing - the game's panel-open; a card flying in - the game's tray whoosh; the swallow - the game's
   bubble pop with a low gulp; the orb - a falling (G8-G9 rising) whistle; the window - quick slot ticks, slowing, then a ding
   (a higher note for each place); the run - the game's happy-machine sound with a gear rattle. Softer while a line plays.
   The maths, the VO, the options and the hint ladders are unchanged.

How: app.js - HTO.machine() (no labels; lab(k) is the funnel; orb / sparkle / puff; sfx(kind) with the tt_* files and WebAudio);
G5-G9 feed / split use them. style.css - the .pvm block rewritten (old SVG-machine rules gone). Cache ?v=20261209za.

Validation (muted headless Chrome): G5 - a wrong answer (the funnels glow in turn with the hint), then the right one: 4, 6, 2
roll up, run, 34 machine sound events; G8 - 607 splits into 600 + 0 + 7 out of the funnels; no labels on the page; no errors.

# MT03A01_L01_S05 — aligned ones columns (2026-12-09)

- Both ones columns now start at the same bottom level and fill upward in paired rows. Equal sweet sizes,
  perspective alignment and the nine-sweet capacity are preserved.

# MT03A01_L01_S05 — arrangement matched to supplied box reference (2026-12-09)

- Generated a shallower box interior with broad floors, nearly upright dividers and a wider ones compartment,
  matching the supplied reference. Runtime layer: `assets/game/box4_back.webp`; original PNG and prompt:
  `art_source/reference_fit/generation-manifest.json`.
- Three larger hundred-trays fit side by side and stack into three countable piles. Nine enlarged ten-packs fill
  the middle compartment's width and depth. Existing complete raster pack images and baked labels are retained.
- Singles now match the reference's two staggered columns: nine equal 42 × 34 px mithai, with gentle perspective
  alignment. They no longer shrink with count or require scrolling. Adjusted headings to the new rear rim.
- Hide the open back layer once the lid is shut, retaining the existing closed lid, front face, ribbon and order label.
- Validation: partial/full placement, equal single sizes, no pairwise single overlap, visible hundred labels,
  stable slots, capacity and removal passed with no page errors. Preview: `art_source/reference_fit/review/index.html`.

# MT03A01_L01_S05 — illustrated G5–G9 machines and fitted mithai (2026-12-09)

- Preserved the updated page data, voice cues and answer flow. The shared G5–G9 number machine now uses
  generated mint cabinet, three colour-coded funnel and gold gear sprites in `assets/number_machine/`.
  Original PNGs and exact built-in ImageGen prompts are in `art_source/number_machine_refresh/`.
- Retained the live digit windows and existing feed/split paths. Added funnel intake, rolling digits, two processing
  gears, a brief screen sweep and cabinet settle. Short synthesized intake, roll, processing and result sounds
  replace repeated ticks and duplicate feed chimes. Reduced-motion mode suppresses the moving effects.
- Hundred-trays now sit with more clearance and floor-aligned perspective, including inward offsets for higher
  corner stacks. Tens are slightly larger and follow the floor direction. Singles follow the ones liner without
  rotating their artwork. Complete generated pack images, countable stacks and all-nine-visible singles remain.
- Full Hindi headings fit at a slightly smaller size; the इकाई heading is moved right to align with its compartment.

Validation: G5–G9 initial/correct states, G5 wrong-answer retry, zero digits, sound events and reduced motion
passed with no page errors. Game partial/full capacity, stacked label visibility, removal, packing, machine
return and wide-screen backgrounds also passed. Preview: `art_source/number_machine_refresh/review/index.html`.

# MT03A01_L01_S05 — G5-G9 number machine (2026-12-09)

User: "apart from the question and options the complete pages feels empty … g5 to g9 have too much empty spaces" - chose the
NUMBER MACHINE; the arrow cards (built and shown just before) were not liked and are removed (G5-G9 are back to their earlier
cards, the machine added).

1. G5-G7 - under «400 + 60 + 2» stands a number machine: three funnels सैकड़ा | दहाई | इकाई (the places' colours), a screen with
   a window for each place showing ? ? ?, gold gears turning and lights blinking while the child thinks. As the line says each
   part, the part and its funnel's label light together (WR1 / WR2 too). Right answer: the options go, a copy of each part flies
   into its own funnel (the question stays as it is), the funnel gulps, and that place's window rolls up to its digit - 4, 6, 2
   (G6: 0 in the tens window) - then the machine whirs (gears fast, lights racing, a shake), stars over the screen; «शाबाश» with
   the three windows lit.
2. G8-G9 - the machine on the left with the number in its windows (607), the sentences one under the other on its right. The
   hint lines light the window and the funnel label of the place said. Right answer: the chosen sentence stays (level with the
   machine's middle), the machine whirs and each place comes out of its own funnel as its part, lining up above the machine
   with its + signs: «600 + 0 + 7», matching the sentence.
   The VO, the options, their order and the hint ladders are unchanged. G5-G7's row keeps 12 px clear of the page's clip (as G3/G4).

How: app.js - HTO.machine() (HTML + SVG gears; mouth / roll / show / run / gulp); HTO_PICK expand / sentence use it; the arrow
cards' helper and styles removed. style.css - .pvm*. Cache ?v=20261209w.

Validation (muted headless Chrome, G5-G9): each page to its options and the right answer (G5 and G9 after a wrong one first);
the screens read 4 6 2 / 3 0 8 / 2 4 0, the parts read 600 + 0 + 7 / 800 + 50 + 3; no page errors; G9 goes on to the game.

# MT03A01_L01_S05 — follow-up on the SME round (2026-12-09)

1. T4 - the three one-at-a-time screens (402, 420, 42) are back as they were (number above its table, the empty column's
   box as before); only the last screen keeps the change: the three tables one above the other, each number on its right.
2. G1 - on the right answer the three digit boxes under the table slide together and BECOME the number card (it now stands on
   their row); nothing is left under the table.
3. G5-G7 - the blocks (trays) are removed: «400 + 60 + 2» and the options only; the right answer still flies the leading digits
   together into the number. Ideas for something more fun on G5-G9 were given in chat, not built.

Validation (muted headless Chrome): T4 402 screen as before; G1 1-5-3 typed → «153» formed, the digit row gone (opacity 0);
G5 no blocks, merge to 462; no page errors. Cache ?v=20261209u.

# MT03A01_L01_S05 — SME feedback, 14 points (2026-12-09)

The SME's list, point by point (how each is read, where it is not literal, in brackets):

1. Cover - the blocks stand hundred, ten, one from the left; the animation still starts with the one cube (now from the
   boy's hand, on the right), then the ten, then the hundred.
2. T1 - the same: hundred | ten | one from the left at the end; built one -> ten -> hundred.
3. T2 - the three digit boxes under the table come together into ONE number (352), not separate boxes plus a card.
4. T4 - no empty (dashed) box in a column; the number on the RIGHT of its table (as G1's keypad side); the last screen's three
   tables one above the other, each number on its right.
5. G1 (keypad) - each box is checked as soon as its digit is typed: a wrong hundreds digit gets its feedback at once and the
   tens wait until the hundreds are right; three levels per column (look, how many, only the right key lit).
6. G2 - no hand while the reminder line plays; every + stays live while blocks are added (no hand-over from hundreds to tens);
   a − for each kind; at most one block more than needed of each kind (4 hundreds for 356); the idle reminder repeats the line
   and lights the number's digits above the table in sync (3 सैकड़े, 5 दहाइयाँ, 6 इकाइयाँ) - no block wiggle / pulse; the
   wrong-check help as File8's game (1st: the wrong columns wiggle with the look line; then column by column «इसमें सैकड़ा
   कम है।» with only that column's − or + live, the hand on it; then the check button).
7. G3 - right answer: «तीन सौ पाँच यानी तीन सैकड़े, शून्य दहाइयाँ और पाँच इकाइयाँ।» (with «शाबाश!» before it on a first try,
   as every page); the chosen card stays and becomes the 305 of «305 = 300 + 0 + 5», each part built as it is said (G4 the
   same, its line unchanged). G4 - the table no longer cut off at the top.
8. Every page - the block pulse is smooth (no jitter) and the ones' pulse can be seen.
9. G5-G7 - no «= ?»; each part's blocks stand under it (the screen no longer empty); on the right answer the parts come
   together into the number.
10. The box drawn round a digit being said is replaced by a pulse and a glow of the digit itself.
11. A block added with + pops into its column as in File8 (it no longer flies out of the + button).
12. The next page's table no longer shows for a moment as a page opens; the instruction text 36 px and the Play button as in
    Prashant's file (HI03H11_L01_S01).
13. Game - the wrong-pack help as File8's game (as point 6); at the end the four packed boxes (the same box) on the belt, not
    gift boxes.
14. End screen - the lesson's music, not the game's.

How it was done (app.js / style.css / tools/lessons.py; cache ?v=20261209t in both HTML files):
- New VO (Edge stand-ins): vo_g2_prompt2 «ब्लॉक्स से तीन सौ छप्पन बनाइए — तीन सैकड़े, पाँच दहाइयाँ और छः इकाइयाँ।» (so the idle line
  names the places the digits light for), vo_hto_{h,t,o}_{less,more} «इसमें सैकड़ा / दहाई / इकाई कम / ज़्यादा है।» (G2 and the
  game's column help), vo_g3_correct / _late (point 7's line).
- G2: maximum per kind = target + 1 (4 / 6 / 7); the check button is live once any block is in; after every column is put right
  the idle line goes back to the prompt.
- G3 / G4: the chosen card slides into the equation's first place (it stays green) and «= 300 + 0 + 5» builds after it; these
  pages keep 16 px clear of the page's clip (it starts at y 150; the area began at 146).
- Pulse (point 8): runs on transform with its own layer, one shared phase per column, no extra beat on a pulsing block; ones 1.24.
- Digits (point 10): no yellow box - a warm glow round the figure and a gentle breathing scale while lit.
- G5-G7: trays in the column colours under 400 / 60 / 2 (a 0 part's tray stays empty); right answer: the leading digits fly
  into the number, the rest of the row fades, the trays close up into one little table under it, then «शाबाश! …».
- Game end: the game's own box art (box3_back / front, box2_lid, ribbon, number) at the parcel's scale, two stacks of two.

Validation (muted headless Chrome, 1349 x 850):
- G2: all + live at the start, − off at 0; the 5th hundred refused (stops at 4), ones stop at 7; during wr1 and the column lines
  every button off and no hand; 2nd wrong check: only दहाई + live and pulsing with the hand, then only इकाई −, then the check
  button; right: the table grows, digits fill. No page errors.
- G1: a wrong hundreds digit is caught at once and the tens box waits; after the right hundreds, a wrong tens digit is caught.
- G3: the 305 card stays, moves left, «= 300 + 0 + 5» builds after it. G4: the table's head fully visible.
- G5 / G6 / G7: trays apart (24 px), digits fly together (308: 3 0 8), trays close up.
- Game (order 405): wrong 1 «w1»; wrong 2: h_less, only सैकड़ा + live → o_less, only इकाई + → pack pulses with the hand.
  End scene: four packed boxes on the belt.
- Page change: no table of the next page visible before its own pop-in (G1→G2, G2→G3, G3→G4, T2→T3, T4→G1, G4→G5).
- Cover end: hundred | ten | one from the left. T2: one number 352. T4: stacked tables, numbers on the right, no dashed box.

# MT03A01_L01_S05 — complete mithai raster assets, no scrolling (2026-12-09)

- Generated complete filled hundred and ten images, including the sweets and labels. Removed all procedural
  sweet grids, overlaid pack labels and rotated empty tray shells. Hundred stacks retain the three-column layout
  and expose the labels already baked into each image.
- The add control uses `sweet_ten_horizontal.webp`; placed/flying tens use the separately generated
  `sweet_ten_vertical.webp`. Add/remove animations turn between the two orientations with independent width
  and height scaling, avoiding an oversized vertical sprite when leaving a horizontal control.
- Removed the ones scroll viewport, inner content, snap rules and scrolling handlers. All singles stay visible
  in the lane; their size is equal within the column and adjusts uniformly with count to fit all nine. Bare peda
  artwork matches the reference, with larger singles for partly filled lanes.
- New runtime images: `assets/game/sweet_hundred_baked.webp`, `sweet_ten_horizontal.webp`, `sweet_ten_vertical.webp`.
  Built-in ImageGen originals, exact prompts and cropped hundred-tray PNG: `art_source/baked_mithai/`.
- Validation: no procedural pack layers/children, horizontal control versus upright placed assets, bounded ten
  flight size, visible hundred labels, nine equal-size singles, zero scroll range, full capacity and removal passed
  with no page errors. Review: `art_source/baked_mithai/review/index.html`.

The generated hundred raster also passed a colour-region count: 100 sweet regions grouped into ten rows of ten
(`art_source/baked_mithai/raster-count-check.json`). Packing, machine return and wide-screen backgrounds passed.

# MT03A01_L01_S05 — upright tens and large equal-size ones (2026-12-09)

- Ten-packs now run front to back as long upright strips and fill side by side across the middle compartment,
  matching the user's sketch. Each strip shows exactly ten mithai sprites and an upright “10” tab.
- Singles are all 60 × 53 px, with no perspective-based shrinking. As explicitly selected by the user, the ones
  lane scrolls to reach all nine rather than shrinking nine large sweets into the existing floor depth.
- The ones lane supports mouse wheel, touch panning and keyboard focus, snaps between complete sweets, and
  reveals each newly added sweet. Existing hundreds artwork and three-column stacks are unchanged.
- Validation: upright pack geometry, exact counts, nine visible hundred-tabs, equal single sizes, capacity,
  removal and native wheel scrolling passed with zero page errors. Review: `art_source/tens_ones_refinement/review/index.html`.

# MT03A01_L01_S05 — three hundred-trays with countable stacks, vertical tens (2026-12-09)

- Replaced the closed hundred-pack with an open blue/gold tray containing an exact 10 × 10 grid of the existing
  mithai sprite. The first three trays sit side by side; each next group of three stacks above the existing three.
  Raised stack layers expose each tray's front “100” tab so all nine trays can be counted.
- Tens now use narrow green/gold trays containing ten actual mithai sprites in one horizontal row. Up to nine
  trays form a single vertical line, largest at the front and progressively smaller behind. Singles retain their line.
- Generated empty tray artwork is preserved in `art_source/tray_stacks/`; exact sweet counts and labels are drawn
  in the DOM. Runtime assets: `assets/game/hundred_tray_empty.webp`, `ten_tray_empty.webp`.
- Validation: three-column stacks, stack depth ordering, all nine exposed hundred-tabs, exact sprite counts,
  vertical tens/ones, stable slots, capacity and removal passed with no page errors.
  Review: `art_source/tray_stacks/review/index.html`.

# MT03A01_L01_S05 — compartment hierarchy and front-to-back perspective (2026-12-09)

- Generated new box back/front layers: the left hundreds compartment is largest, centre tens medium and right ones
  narrow. The cream floor extends farther back; removed the old front-face divider bands that used the old spacing.
  Outer box registration, closed lid, ribbon and packing animation are retained.
- Hundreds now use larger packs (80 × 88 at the front), tens smaller trays (70 × 27), and singles the smallest
  sweets (26 × 23). Items start at the front/bottom and fill toward the back, getting smaller with depth.
- Singles have exactly nine non-overlapping slots on one vertical centre line, with each successive sweet smaller
  than the preceding one. Hundreds fill five front slots then the back row; tens use three slots per row.
- New runtime artwork: `assets/game/box3_back.webp`, `box3_front.webp`. Source PNGs, prompts and registration:
  `art_source/box_perspective/generation-manifest.json`; preview: `art_source/box_perspective/review/index.html`.

Validation: compartment and item size ordering, nine-single cap, vertical alignment, non-overlap, decreasing
depth sizes, fixed existing slots, add/remove and full capacity passed with zero page errors.

# MT03A01_L01_S05 — distinct mithai packs and stable rows (2026-12-09)

- Generated a tall, deep blue hundred-mithai box to distinguish its silhouette from the shallow green ten-peda
  tray. Singles now sit in fluted paper cups matching those inside the ten-tray. Same artwork is used in controls,
  flight animations and the box. Old assets are preserved; new PNGs and prompts are in `art_source/mithai_v2/`.
- Replaced count-dependent placement with fixed centre-out rows filling from back to front. Existing sweets no
  longer shrink or rearrange when more are added. Rows follow the liner's perspective and nearer items render in front.
- Runtime additions: `assets/game/mithai_hundred_deep.webp`, `mithai_one_cup.webp`. Factory preload list and HTML
  cache versions updated. Review: `art_source/mithai_v2/review/index.html`.

Validation: inspected one-each, partial and nine-per-compartment views; existing item positions/sizes remain
unchanged when adding more. Distinct source proportions, capacity and removal checks passed with zero page errors.

# MT03A01_L01_S05 — factory side bands after packing (2026-12-09)

- The mirrored bands now always use the factory wall when the factory slide is active. They no longer capture
  the temporary transparent stage background used by the table veil, or skip initialization while it is darkened.
- Background synchronization now observes root class changes, including the table-to-machine veil transition.
- Verified at 1920 × 910 through the table, packing return and working machine, then resized to 1600 × 900.
  All eight mirrored background panels retained the factory wall; no page errors. Screenshot:
  `art_source/mithai_refresh/bleed-review/machine-wide.png`; checks: `tools/qa_factory_bleed.cjs`.

# MT03A01_L01_S05 — mithai placement inside compartments (2026-12-09)

- Registered all mithai footprints to the cream liner between local y=60 and y=190, so the front rim no longer
  cuts off their bottoms and labels. Partly filled rows are centred instead of placing the first single on the left.
- Back rows scale down and shift toward each compartment's vanishing point; packs have more clearance from
  the side walls. Reduced contact shadows and replaced the stretching landing bounce with a small vertical settle.
- Checked partial/full capacity and removal; review: `art_source/mithai_refresh/placement-review/index.html`.

# MT03A01_L01_S05 — matching hundred-flat and Indian mithai (2026-12-09)

- Replaced the lesson/cover hundred-flat with `assets/pv_flat_matched.webp`: blue, rounded bevels and broader
  inset face highlights to match the unit cube and ten rod. Exactly ten rows of ten cubes; existing 552 × 499
  registration and lesson geometry retained. The original image is preserved.
- Replaced the factory's swirl-candy units and plastic rolls with kesar peda: one pistachio-topped milk sweet,
  an open green/gold tray of exactly ten (two rows of five), and a closed blue mithai box labelled 100.
- The same mithai artwork is used in source controls, flying add/remove pieces and filled compartments.
  Adjusted sprite proportions for the low trays and boxes; removed the old ten-roll rotation and extra label overlay.
- New runtime assets: `assets/game/mithai_one.webp`, `mithai_ten.webp`, `mithai_hundred.webp`. Original generated
  PNGs and exact built-in ImageGen prompts are preserved in `art_source/mithai_refresh/`.

Validation: add/remove, full compartment capacity, packing, voice mouth frames and pause closure passed with zero
page errors. Cover geometry, shared block sources, exact ten-unit/ten-rod formations, reduced motion and Play
transition also passed. Filled-box screenshots and asset review: `art_source/mithai_refresh/review/index.html`.

# MT03A01_L01_S05 — Round 3 generated candy pole (2026-12-09)

- Generated the transparent glossy candy pole specified in CODEX_ASSETS.md, matching the factory's warm light,
  candy-pink spiral, round candy top, gold foot and soft floor shadow. Registered the sprite to a 200 × 1220 canvas.
- Replaced the coded pole gradients and pseudo-elements with `assets/game/sf_pole.webp`; the 58 px shaft retains
  its centre at stage x = 8 and covers Swiftie's existing peek clip. The pole stays above Swiftie and hides with him
  when the intro finishes. Added it to the factory slide's preload list and regenerated asset sizes.
- Originals, PNG deliverable and exact prompt: `art_source/codex3/sf_pole*`. Browser captures and checks:
  `art_source/codex3/pole-review/index.html`.

Validation: 1333 × 750 and 1920 × 750 peeking scenes inspected; clipping, preload, post-intro removal and zero
page errors verified. JavaScript syntax and diff whitespace checks passed.

# MT03A01_L01_S05 — game: the factory runs past 16:9 on wide screens; Swiftie peeks from a candy pole (2026-12-09)

User: «my laptop screen size is bigger and the machine feel cut outside of the 16:9 ratio … in the left too it feels the
same when swifty is peeking so there we can add a piller (pole) … swifty is peeking from the pole not in the air».

- On a screen wider (or taller) than 16:9 the game's factory is no longer cut at the stage's edge: the machine, belt,
  boxes and confetti carry on into the side bands (`overflow: visible` on the game stage). The bands outside still darken
  when the table opens, the same as inside, and the swirl between scenes now covers the whole screen.
- A pink-and-white candy pole (pink knob on top, gold foot) stands at the left edge, there from the intro's first frame
  (it doesn't pop in with Swiftie). Swiftie peeks out from
  BEHIND it and walks out from behind it (he is clipped at the pole's edge while he slides in). The pole goes away with
  the swirl. The old pole art wasn't found anywhere in the repo or its history, so this pole is drawn in CSS (`.sf-pole`).
- The order ticket now fades as it flies up after a round and hides once it's gone, so it doesn't sit in the band above
  the stage on tall screens.
- Checked (muted Chrome): whole game played through at 1700x760 (wide) and 1100x1000 (tall), all 4 rounds plus the end
  scene, with no page errors and nothing left parked in the bands. Cache version 20261209j.

# MT03A01_L01_S05 — no border round the stage in the game's table screen (2026-12-09, follow-up)

User: «(in table screen of game part) when I toggle 16:9 ratio, a border type of thing remain fix it asap».

- The 16:9 frame (dev menu) no longer draws its gold dashed outline round the stage; it only darkens outside.
- While the factory is dark (the table open), a thin light line no longer shows at the stage's edge: the page behind the
  stage is dark too, the stage's own wall picture is not painted, the wall in the game stops 1 px short of the edges, and
  the bands keep the wall they show (`html.sf-veiled`). Before, at a fractional scale, the light wall leaked into the
  stage's last, part-covered pixel column.
- Checked (muted Chrome, 1500x900, frame on and off): no light or gold column on any edge. The game's wrong / hint /
  sounds are unchanged; no page errors. Cache version 20261209f.

# MT03A01_L01_S05 — dev-menu VO clash, end arrow, hundreds' top corners, replay with animation, T3 / T4 / G1, game (2026-12-09)

User's list of 2026-12-09, point by point:

1. **Dev menu: the previous page's VO clashed / the last page's VO played.** A page being left is now stopped the moment
   another is asked for: its voice cut, its hand gone, and its context dead (a mount token checked by `K.ctx`'s
   `alive()`, by `pvIdleT` reminders, by the celebration's delayed line and by the auto-advance after the confetti). Before,
   it kept running while the next page's files loaded, and could start its next line. The dev menu's ◀ ▶ now count from
   the page asked for. Checked with a 2.5 s simulated load on every jump: the old build started old-page lines 9 times;
   this build, none.
2. **End screen →: never greyed.** Enabled and in its normal look from the start, and after a tap (it still hands off only
   once). It still gets its glow when the line ends.
3. **Hundreds: the top corners rounded too.** `tools/round_flat.py` takes a 4th argument, the top corners' radius. They are
   cut to the same 70 px quarter circle as the bottom ones, with the same blue rim. New `assets/pv_flat_r.webp`
   (`round_flat.py assets/pv_flat_b.webp assets/pv_flat_r.webp 70 70`). Asset sizes regenerated.
4. **The speaker replays the last line WITH its animation** on every page (`HTO.fx` + `pvReplay`):
   - T1: the recap's lights.
   - T2: the expansion's lights.
   - T3: the hand on the + button during the child's step; the closing lights.
   - G1: the prompt's pulses, the keypad teaching's hand, a wrong line's amber box + wiggle.
   - G2: WR1's lit and wiggling columns.
   - G3–G9: the prompt's / WR2's / try-again's lights.

   While the → button is held during a replay, the page's own animations run again (`.nav-live` off; back on with the
   button). Idle reminders are unchanged: the checklist order of 2026-12-08 still applies.
5. **T3 «यह एक सैकड़ा, दहाई और इकाई की तालिका है»:** each head's word pulses as it is named, using File8's beatHead
   (warm glow + pop). Cues `T3.table.h/t/o` (0.19 / 0.37 / 0.53).
6. **T4: the speaker has its own line** on the last screen (all three tables): new `vo_t4_recap`, Edge TTS stand-in:
   «चार सौ दो में कोई दहाई नहीं, चार सौ बीस में कोई इकाई नहीं, और बयालीस में कोई सैकड़ा नहीं है।». Each number lights,
   and its empty place bumps and its head glows, as it is said. The lesson's flow itself is unchanged.
7. **G1:**
   - «पहले सैकड़ा, फिर दहाई, फिर इकाई»: each column's blocks and its head pulse as named (cues `G1.prompt.h/t/o`).
   - A wrong digit: the column's blocks wiggle with its amber box.
   - Right: the three digits fly out of their boxes and join into the number card 153, as on T2.
8. **Every table:** a lit column's head WORD pops up and glows warm (File8's `pvHwOn`), and a beat of a column flashes its
   head word too (File8's `beatHead`). The head strip keeps its colour.
9. **Game:**
   - The bands outside 16:9 show the factory's own wall (`data-bg="factory"`, `bg_front`), not the old Treat Town
     picture. They darken with the factory's veil when the table opens (`--sf-veil`).
   - A wrong pack sounds the lesson's `sfx_wrong` (as File8), not `tt_wrong_tap`.
   - The hint no longer draws the yellow square round a compartment; the compartment wiggles as it is named.
   - The speech bubble's text is 3.5 % lower, so its lines sit in the middle of the bubble.
10. **Q: does the game follow the same inactivity rule?** Yes, the same counter. Reminder 1 is the line only; reminder 2
    onwards is the line + the hand, about every 12 s, and a tap restarts the count.

Cache version 20261209a (index.html and MT03A01_L01_S05.html). Checked in muted Chrome: T1–T4, G1, CEL, the game's
wrong / hint / veil / bubble, the dev-menu jumps; no page errors.

# MT03A01_L01_S05 — inactivity reminders in the checklist's order (2026-12-08)

User: «also for inactivity nudge follow the checklist instruction».

- Reminder 1 (12 s with no action): the step's line again, ONLY. Reminder 2 (12 s later): the line WITH its visual nudge
  (the hand on what to press; the answer cards' pulse; the keypad box's bump). From reminder 3: both together every 12 s
  until the child interacts. Any touch / key, or a new screen, starts the count again from reminder 1.
- One shared counter (app.js `pvIdleCount` / `pvIdleVisual`, in `pvIdleT`) used by the five loops this lesson runs:
  answer cards (K.mcq), keypad, the + build steps (HTO_MAT, two loops) and the game.
- Checked (muted Chrome, no taps): G1 keypad, G2 build, G3 cards, the game - reminder 1 line only, 2 and on line + visual,
  about 12 s apart; after a tap the count restarts. No page errors. Cache version 20261208r.

# MT03A01_L01_S05 — Next disabled during a speaker replay (2026-12-08)

User: «if the next button appears on the screen and if we click on speaker button the VO repeats, at that time the next
button should get disabled».

- While any voice plays over a live → button (the speaker's replay, a reminder), the button stays on screen but is
  disabled: greyed, not pulsing, takes no tap (`.vo-hold`, app.js `navHold`). It comes back - enabled and pulsing - 0.7 s
  after the voice ends, together with the speaker. A Next turned on while a voice still plays is held the same way.
- Checked on T1 and T4 (muted Chrome): live before; disabled during the replay and a tap does nothing; enabled again
  after; then Next moves on (T4 → the «चलिए, साथ में करें» gate → G1). No page errors. Cache version 20261208q.
- Nothing else changed for the review checklist (user: «don't fix anything for checklist»).

# MT03A01_L01_S05 — 16:9 frame as a dev toggle (2026-12-08)

- The TEMP dark overlay outside the 16:9 stage (2026-12-07) is now OFF by default. Children and the normal link never see
  it; the bands outside the stage show the slide's mirrored backdrop again.
- Dev menu (?dev=1 / ?nav=1): a new «16:9» button after the mute button turns the dark frame on/off (gold when on), to
  show the SME the usable 16:9 area. Remembered across reloads (localStorage "devFrame169"). The dev menu stays above
  the frame. CSS: `html.dev-frame169 .stage-wrap::after`. Cache version 20261208p.

# MT03A01_L01_S05 — build 16 (cover: 1 → 10 → 100 like T1, blocks on the table, 2026-12-08)

User: «the formation of blocks should be first ones blocks appear then with ones blocks tens blocks will be made then tens
blocks 100 blocks will be made, something similar to page1 (not exactly same); the current blocks feel like they're on the
edge of the table, they should feel like they are on the table».

- As on T1, each piece stays and its copies make the next: one cube comes out of the girl's hand and lands on the table;
  ten copies of it hop one by one into a stack beside it, which becomes a rod; ten copies of the rod hop into a row, close
  up and become the hundred. The cube, the rod and the hundred then stand side by side and hop in turn (1, 10, 100) before
  the loop starts again. No numbers or text (as build 14/15).
- The blocks stand on the tabletop (base line y 488 in the scene; the table runs 449–591) instead of on its back edge,
  each with a soft contact shadow, and land with a small squash. Block size HTO.sizes(1.9); the three keep clear of the
  Play button.
- The protected cover layout (card, Swiftie, speaker, Play, outside background) is unchanged. `tools/qa_cover.cjs`
  expectations updated for the new order (11/1/11 visible at the build holds; plays once; finished and still when Play shows).
- Follow-up (user: «do not repeat the animation, once all blocks formation complete make it static as then play
  button appears and we tap on it to move forward»): the cover plays ONCE and stays on 1, 10, 100 (no fade, no loop).
  The Play button now also waits for the formation to finish ("sg-cover-built"; the 18 s watchdog still releases it),
  so it pops in on the finished, still picture. A greeting replay does not rebuild a finished cover.
- Cache version 20261208o.

Validation (Selenium port of qa_cover.cjs, Playwright not installed here): fixed layout matches the saved baseline;
counts at every hold; blocks on y 488 and clear of Play; reduced-motion still frame; Play starts the lesson; 0 page errors.

# MT03A01_L01_S05 — build 15 (2.5D block-building cover, 2026-12-08)

- Replaced the flat cover with generated 2.5D room and separate child layers. Static child artwork has empty hands.
- Reused the lesson's original orange unit, green rod and blue hundred-flat images, with their original proportions.
- A larger first cube flies from the girl's presenting hand, multiplies into exactly ten stacked units and merges
  into a rod. Exactly ten rods then gather, join and merge into a hundred-flat. Short merge bursts, curved travel,
  settled landings and children's gentle reactions lead into a quiet recap before the loop repeats.
- No numerical overlays or equations. Reduced-motion mode shows a stationary recap; inactive covers pause.
- Swifty, speaker, Play, rectangle geometry and the outside background retain their earlier positions and styling.
- Generated originals and exact ImageGen prompts: `art_source/codex6/`; runtime layers: `assets/cover25/`.

Validation: protected layout matched the saved baseline; raster sources match the lesson; formation counts,
live timeline progression and Play-to-lesson transition passed with no page errors. Review: `art_source/codex6/review/index.html`.

# MT03A01_L01_S05 — build 14 (2D cover and larger blocks only, 2026-12-08)

- Converted the cover illustration to flat 2D cartoon art. Both children have empty hands.
- Removed the number, expanded values and plus signs from the cover DOM and styles. The title remains.
- Replaced the small shaded block images with larger cover-only 2D graphics: hundred grids and ten rods are 176 px
  tall; individual units are 26 px. Each hundred contains exactly 100 cells and each ten contains exactly 10 cells.
- Blue strips assemble into hundred grids, green cubes form ten rods, and orange units drop into place. The first
  formation follows the greeting, then repeats gently. Reduced-motion mode shows the completed blocks.
- Runtime background: `assets/cover_number_workshop_2d.webp`. ImageGen source/prompt and review images are in
  `art_source/codex5/`. The fixed controls, rectangle and outside layout are preserved.

Validation: protected layout matched the earlier baseline; no numeral/equation overlay nodes or text remain in the
cover scene; block cell counts, formation animation and Play-to-lesson transition passed with zero page errors.
Review: `art_source/codex5/review/index.html`.

# MT03A01_L01_S05 — build 13 (gates removed, illustrated cover, 2026-12-08)

- Removed both gate overlays, dark gate interiors, machine-body masks and gate movement hooks. The machine keeps
  its original body and centre wrapping window; the parcel sequence is unchanged.
- Replaced the sparse cover cards with a generated sunny number-building illustration. Real lesson blocks gather
  into 243, then spread into 200 + 40 + 3. The first sequence follows the existing greeting cues, followed by a quiet
  repeating demonstration. Reduced-motion mode shows the final place-value arrangement without animation.
- The entire new scene is clipped inside the existing rectangle. Swifty, speaker, play button, card geometry and
  outside background retain their previous layout values. The title stays still.
- New art: `assets/cover_number_workshop.webp`; source and ImageGen prompt: `art_source/codex4/`.
  `tools/qa_cover.cjs` compares the protected geometry with the saved baseline and checks play-through from the cover.

Validation: fixed cover geometry and outside background matched the saved baseline; both animation states rendered;
Play entered the lesson. The game passed add/remove, full-box layout, VO mouth timing, pause closure and parcel packing,
with zero gate/curtain elements and zero page errors. Review: `art_source/codex4/review/index.html`.

# MT03A01_L01_S05 — build 12 (conveyor tunnels, VO timing and box placement, 2026-12-08)

- Replaced the separate gold-sill arches and curtains with pink-rimmed conveyor tunnels cut into the machine body.
  Belt and parcel layers pass through the openings; the centre wrapping window stays transparent.
- Swiftie addresses the camera during narration using a new front-facing closed/half/open beak set. The three WebPs
  are lossless and share the same body pixels. Source PNGs and ImageGen prompts are in `art_source/codex3/`.
- Replaced the random 115 ms mouth loop with 25 ms cues measured from the actual game voice recordings. The active
  clip's `currentTime` selects each frame. Silence, pause, buffering and completion close the mouth.
- Hundreds use larger crates for small sets and perspective rows for larger sets. Tens lie flat in rows on the box
  floor, with upright number labels and contact shadows. The front wall hides the feet of the standing crates.
  Ones keep their existing placement. Add, remove, count and pack behaviour are preserved.

After replacing a game VO, run `node tools/build_factory_lipsync.cjs` to regenerate
`assets/game/factory-speech-cues.js`. The builder uses Playwright/Chromium's Ogg decoder. `PLAYWRIGHT_MODULE` can
point to an installed Playwright package; `CHROME_PATH` can select Chrome. No online service is used for audio cues.
Run `node tools/qa_factory_visual.cjs` for muted browser checks and screenshots under `art_source/codex3/review/`.

Validation: muted headless Chrome passed add/remove, nine items per place with no compartment overflow, narration
mouth changes and pause closure, and parcel packing through both tunnels, with zero page errors. Direct `file://`
opening also passed; the SVG body mask is embedded in CSS to avoid local-file CORS restrictions. The game viewport
uses `overflow:clip` while active so button focus cannot scroll the fixed stage. Review: `art_source/codex3/review/index.html`.

# MT03A01_L01_S05 — build 11 (Codex's round-2 art in the game, 2026-12-08)

User: "codex has generated assets now use it and complete my game asap". All of round 2 is in (`assets/game/*.webp`;
the PNGs, Codex's previews and its notes in `art_source/codex2/`):
- **Swiftie** (12 poses): in the intro he peeks in from the left edge, walks in (4-step walk), waves and talks; his beak
  moves with the voice (closed / half / open, swapped while the voice plays). At the end he walks in, jumps for joy,
  talks, and jumps again. Still never on the table screen. His bubble sits to his right, its tail at his head, clear of
  the progress pill.
- **The box**, in layers, seen from the front: the sweets stand *in* it, in rows from the front wall back (a back row a
  little smaller and higher), the front wall hiding their feet; they glide aside when one is added or taken out. Closing:
  the lid drops on and lands with a bump, the order's number on the front label; inside the machine the ribbon and bow.
  No word on the box.
- **The sweets**, one family: a roll of 10 of the single swirl candy (दहाई) and a crate of 10 rolls (सैकड़ा).
- **The gates**: Codex's arches, with the swinging strips and the dark tunnel.
- The factory behind the table a little darker (0.92).
- The five round-1 files no longer used (box_open / box_closed / box_ribbon / sweet_100 / sweet_10 .webp) removed from
  `assets/game/` (their PNGs stay in `art_source/codex/`); ASSET_SIZES regenerated.

Test: headless Chrome, muted, the whole game: the intro, the demo, a wrong answer put right with −, all 4 orders packed
through both gates, the end - 0 console errors.

# MT03A01_L01_S05 — build 10 (the game, 7 points, 2026-12-08)

| # | Point (user's words, short) | Done | Proof |
|---|---|---|---|
| G1 | "The machine should have gate from both side … visually its not visible" | ✅ | A gate on each side of the machine, drawn in code: a mint hood with a gold rim and sill, dark inside, plastic strips. The box goes in through the left gate and out of the right one, seen through the opening; the strips swing as it pushes through. (Codex art optional - CODEX_ASSETS.md, round 2, D) |
| G2 | "the speech bubble should be near swifty" + new Swiftie poses by Codex | ✅ / ⏳ | The bubble moved next to Swiftie, its tail at his head (intro and end). The prompts for 12 poses are in CODEX_ASSETS.md, round 2, A (stand, talk ×2, wave, wave-talk ×2, peek, walk ×4, cheer); reference stills in `art_source/swiftie_ref/`. Wired in when they arrive |
| G3 | The open box "looks pasted from top"; no «मिठाई» on the box; the tens block | ✅ / ⏳ | «मिठाई» removed (the plate is blank). A new box in layers seen from the front (back, front wall, lid, ribbon) and a matching sweet family (a roll of 10 swirl candies, a crate of 10 rolls) - prompts in CODEX_ASSETS.md, round 2, B and C; wired in when they arrive |
| G4 | "Remove swifty from the screen when we need to add blocks" | ✅ | Swiftie no longer peeks up on the table screen; the first order's demo is the hand alone, with his voice |
| G5 | "the hand nudge should be on the buttons, currently its slightly left" | ✅ | The game places the hand itself: its fingertip on the button's middle (the engine's "under the button" spot was pushed up by the stage's foot). Measured: fingertip (391, 668), button centre (391, 666) |
| G6 | "In all the levels the question should simple number 342 not 300+40+2" | ✅ | All four orders show digits (405 and 158 were number sentences) |
| G7 | "we don't need tick icon on the box" | ✅ | The green tick on the order ticket removed (the stamp sound stays) |

Tests: headless Chrome, muted: the intro, the demo, a wrong answer put right, the first packing through both gates, the
second order's ticket, the idle hand - 0 console errors.

# MT03A01_L01_S05 — build 9 (Codex's art for the game, 2026-12-08)

| # | Point (user's words) | Done | Proof |
|---|---|---|---|
| L1 | "codex has generated assets now use it" | ✅ | All 13 pieces are in the game: the machine and its inside, the belt's slat strip, roller and leg, the box of 100, the pack of 10, the single sweet, the box open / closed / ribbon, the gift icon (progress and the end), the order ticket. Converted to WebP for the lesson (about 0.55 MB in all, from about 10 MB of PNG); the PNGs, Codex's prompt record and its preview moved to `art_source/codex/`. The coded machine (`sfMachine`) and the CSS sweets / box are removed. The compartments are placed on the box art; the place tags sit on its rim (hidden once it is closed); «मिठाई» on its plate; the ribbon wraps the box from the bottom up in the window, then a little boing |
| L2 | "remove extra games folder from this file as we've already copy it in the other folder" | ✅ | `_game_demos/` deleted from the lesson folder. Checked first: all 51 of its files are in `F:\CG Game\FLN\Game_Demos_Place_Value_HTO\` (its `_src/` voice sources were the only thing missing there and were copied over first) |

Tests: headless Chrome, muted, 1333 × 750: the intro, Swiftie's demo, a wrong answer put right with −, the first packing, the next box - 0 console errors.

# MT03A01_L01_S05 — build 8 (the game, the user's 12 points on build 7, 2026-12-08)

The table below has build 8's rows; build 7's follows it, and every row there still holds unless a point here changed it.

| # | Point (user's words, shortened) | Done | Proof |
|---|---|---|---|
| K1 | Simplify the machine: remove the two windows at its ends, keep only the round one | ✅ | The tunnels, flaps and rims are gone (`sfMachine`). The box now goes in behind the machine's body and is seen only through the round window, where it is wrapped |
| K2 | Remove the speaker button; darker behind the table | ✅ | No speaker in the game. The veil goes to 86 % (was 74 %) |
| K3 | Both a plus and a minus button | ✅ | Each sweet's card has a − (left) and a + (right); tapping the sweet itself also adds. − takes the last one out (it flies back). Off when it can do nothing (− at 0, + at 9). On the third wrong try the hand shows the + or the − as needed |
| K4 | On the first level Swiftie fills the hundreds row himself, showing how | ✅ | On order 1 (342) Swiftie peeks up at the bottom left and a hand taps the सैकड़ा + three times on «एक, दो, तीन» (new line `vo_gs_demo`), then «अब आपकी बारी!…» (`vo_gs_demo2`) and the child does the tens and ones |
| K5 | Fix the speech bubble's position or remove it; its text centred | ✅ | Smaller (500 × 306), beside Swiftie, clear of the machine; its text centred in the bubble's body (the art's body, not its tail) |
| K6 | Trim the intro; the sweets on the belt only if needed | ✅ | The intro is one line now (`vo_gs_hi`, 7 s): Swiftie peeks, steps in, says hello, then the swirl. About 13 s to the first table (was about 28 s). No sweets on the belt; the sweets are shown in Swiftie's demo instead. `vo_gs_intro1/2/3` are no longer used |
| K7 | A new box design; the current one is too basic | ✅ | A mithai gift box: pink with white dots, a gold line inside its rim, gold rivets at its corners, cream liners with a stitched edge and a gold border, ribbon-shaped place tags, a gold «मिठाई» plaque; the lid matches |
| K8 | No tick icon on the box | ✅ | Removed |
| K9 | A new progress bar | ✅ | A white pill top left: «ऑर्डर» and four stops on a track; the order being made glows gold, a packed one turns into a little pink gift, and the track fills |
| K10 | More cool sounds | ✅ | Made in code (WebAudio, `SND` in the module, quieter under the voice): a soft click for every roller the box passes, Swiftie's boing, the lights going down and up, the ticket stamp, the lid, the machine's motor, the ribbon zip, the bow pop, a bell when it is wrapped, a fanfare when an order is done. Plus Treat Town's files as before |
| K11 | A submenu in the dev menu to test every level | ✅ | Dev menu (`?dev=1`): «मिठाई फ़ैक्टरी · लेवल» — intro, level 1–4, end. Also in the URL: `index.html?slide=13&sf=3` (or `sf=end`). A level started this way shows the earlier orders as packed |
| K12 | Which art Codex should make, with prompts | ✅ | `CODEX_ASSETS.md`: the machine, three belt pieces, the three sweets, the box open / closed / ribbon, a gift icon, the ticket - each with its size and a prompt |

Tests: headless Chrome, muted, 1333 × 750: the whole game (intro, Swiftie's demo, a wrong answer put right with −, 4 orders, end), 0 console errors; jumps to level 3 and to the end; screenshots of the intro, the demo and every second of the first packing.

# MT03A01_L01_S05 — build 7 (the game, the user's review of build 6, 2026-12-08)

The user's 4 points on मिठाई फ़ैक्टरी, with a Treat Town screenshot. Build 6's table follows below; every row still holds unless a point here changed it.

| # | Point (user's words, shortened) | Done | Proof |
|---|---|---|---|
| H1 | When the table appears the focus is on the table and the things to add: no Swiftie on that screen, the background goes dark | ✅ | While the child builds, a dark veil (`.sf-veil`, 74 %) covers the wall, belt and machine; only the box (the table), the order ticket, the + buttons, the pack button, the speaker and the progress icons are above it. Swiftie is not on this screen |
| H2 | The intro like Treat Town: Swiftie peeks from the left, then comes in and introduces the game; the machine view the same; a similar or better transition to the table | ✅ | Treat Town's front view: the belt runs into the machine on the right and is already moving. Swiftie leans in from the left edge (line 1), then steps in with a hop while the machine and belt slide aside (Treat Town's beat). The three sweets drop onto the belt on their words (line 2); the order 342 swings down (line 3). Then Treat Town's candy-swirl wipe (its own `candy_swirl` art, now `assets/game/swirl.webp`) takes it to the first table |
| H3 | Use the moving conveyor belt; if it doesn't work, make a new machine and belt | ✅ | A new belt in Treat Town's colours (navy slats, yellow trim, rollers, legs), drawn in CSS. Its slats slide and its rollers turn exactly as far as the box on it moves, so the box never slides on a still belt. Treat Town's animated belt plays at one fixed speed, so it could not stay in step with the box |
| H4 | The box passing through the machine doesn't look good, nor the machine; new assets if needed, all working; the belt, the pass and the packing a little slower so it is clear how things work | ✅ | A new machine, drawn in SVG in Treat Town's colours (`sfMachine` in `app.js`): a tunnel in (left) and a tunnel out (right), each with flaps that swing as the box pushes through; a round window in the middle; a face screen, blinking lights and a steaming chimney while it works. The box goes behind the machine's front, so it really goes in. Through the window the child sees the ribbon go round the box and the bow pop on, with sparkles; then it comes out of the other side packed. Slower: close 1.5 s, back to the belt 1.4 s, into the machine 3.6 s, wrapping 2.6 s, out 3 s, off 2.4 s |

**One box, two sizes.** The table and the parcel on the belt are the same element: when the order is right it closes and shrinks back onto the belt as the factory lights up; for the next order an empty box rides in on the belt and grows into the table as the factory goes dark.

**Art.** All of it is code (CSS / SVG), so it can be swapped for Codex art later without changing the game: the machine (`sfMachine`), the belt (`.sf-bl`), the sweets (`.sf-u-*`), the box (`.sf-box`). `machine_full.webp` and `belt_front.webp` (build 6, `tools/make_factory_art.py`) are no longer used.

Tests: headless Chrome, muted, 1333 × 750: the whole game (intro, 4 orders with one wrong answer, end), 0 console errors; the help ladder (w1, w2 lit digit and place, w3 hand on the सैकड़ा button, idle hand) checked again. Screenshots of every second of the first packing.

# MT03A01_L01_S05 — build 6 (the game: मिठाई फ़ैक्टरी, 2026-12-08)

The user compared five demo games and chose **मिठाई फ़ैक्टरी** (sweet factory), with 3 changes. Build 5's table follows below; every row still holds.

| # | Point (user's words, shortened) | Done | Proof |
|---|---|---|---|
| G0 | Put मिठाई फ़ैक्टरी in the main file; don't delete the other games; copy all of them to `F:\CG Game\FLN` with new file names | ✅ | New module `HTO_SWEETS` in `app.js`; the GAME slide uses it. The old `HTO_ORDERS` code is still in `app.js`, unused. The five demos are in `F:\CG Game\FLN\Game_Demos_Place_Value_HTO\` as `PV_Game_A_Candy_Factory.html`, `…_B_Rocket_Launch`, `…_C_Number_Express`, `…_D_Ocean_Treasure`, `…_E_Number_Studio` (+ `compare.html`, `index.html`, their own `assets/`); each opened in Chrome, 0 errors, no broken images. (Build 9: `_game_demos/` removed from this folder; the copy is the one to use.) |
| G1 | The background is too busy; keep it minimal like Treat Town; remove the candy, windows, candy bottles and anything distracting | ✅ | The background is Treat Town's plain wall (`bg_front`) only, a little out of focus. On it: the belt, the machine, the box, the order ticket, Swiftie and the speaker. No props |
| G2 | Simple flow: intro to the concept (make a number, e.g. 342); after it is made the belt moves, the box goes into the machine and comes out the other side packed, with a success SFX, confetti and «शाबाश आपने एक ऑर्डर पूरा कर लिया», and moves on | ✅ | Intro: Swiftie says what the factory does, then 100 / 10 / 1 sweets are shown one by one as the line names them, then the order 342 appears big and goes to its place. Right answer: ticket stamped, the box's front and lid close, the camera pulls back, the belt runs, the box goes into the machine (it shakes and steams), comes out the other side wrapped with a bow, success chime + confetti + «शाबाश! आपने एक ऑर्डर पूरा कर लिया!», then rides off. 4 orders, then the end screen (the four packed boxes, Swiftie cheering) |
| G3 | The table takes more space; sweet boxes instead of blocks | ✅ | The box (the table) is 980 × 390 with three compartments, सैकड़ा / दहाई / इकाई. Hundreds are a box of 100 sweets, tens a pack of 10, ones a single sweet. No blocks anywhere in the game |
| G4 | "make this game the best" | ✅ | GSAP (local, `assets/lib/gsap.min.js`) for the arcs, camera and squash; slight parallax; sweets fly from the + buttons in an arc; a sweet tapped in the box goes back; the machine's face changes (idle / working / happy); progress icons fill per order |

**Help (as before):** wrong 1 — the box wiggles and «ऑर्डर फिर से देखिए…»; wrong 2 — the order's places said one by one, with the ticket digit and its compartment lit; wrong 3 — only the right source is live, with the hand. Idle 12 s brings the hand back.

**Voice:** new Edge stand-ins `vo_gs_intro1/2/3`, `vo_gs_ask`, `vo_gs_next`, `vo_gs_w1`, `vo_gs_ok`, `vo_gs_ok_late`, `vo_gs_end`. Reused: `vo_gm_w3`, `vo_gm_hint1–4`. The old game's `vo_gm_intro*`, `vo_gm_ask`, `vo_gm_ok*` clips are now unused (kept).

**Art:** CSS stand-ins for the sweets (box of 100, pack of 10, single sweet are built in CSS around the existing `candy_h/t/o`) and the order box. `tools/make_factory_art.py` makes `assets/game/machine_full.webp` (the machine, mirrored to a full front) and `assets/game/belt_front.webp`. Final art to come from Codex.

Tests: headless Chrome, muted, 1333 × 750: the whole game (intro, 4 orders with one wrong answer, end) runs in about 125 s, 0 console errors; the help ladder (w1, w2, w3, idle hand) checked separately.

# MT03A01_L01_S05 — build 5 (the user's review of build 4, 2026-12-07)

The user's 5 points, in their order. Build 4's table follows below; every row still holds unless a point here changed it.

| # | Point (user's words, shortened) | Done | Proof |
|---|---|---|---|
| D1 | T3: the + buttons appear only when blocks are to be made: first the numbers, then the table, then the buttons | ✅ | T3 (`HTO_MAT` decompose): the sentence first, then the table glides in on its cue, then after a 300 ms pause the + bar appears and the group re-centres. Contact sheet: no bar at 15 s and 17 s, bar at 19 s and 21 s |
| D2 | Highlighted blocks pulse (a hover effect) instead of glowing | ✅ | `.pvh-lc` / `.pvh-glow` blocks now run `pvhPulse` (scale 1 → 1.08 → 1, 1.1 s, ease-in-out, looping; off under reduced motion). The glow filter and the head's text glow are removed |
| D3 | T4: the table leaving is too fast, and the blocks appear in it too fast; make both slower and smooth | ✅ | Table slide-out and slide-in are 1100 ms with ease-in-out and a soft fade (opacity holds, then eases); the final three tables also 1100 ms. Blocks fill one by one 300 ms apart. Every block's glide is slower (420 ms drop, 520 ms from a button, 340 ms for the others to re-centre) and drops from 10 px, not 26, so it settles inside its column |
| D4 | Round the hundreds' corners like the ones and tens | ✅ | New art `assets/pv_flat_r.webp`, made by `tools/round_flat.py assets/pv_flat_b.webp assets/pv_flat_r.webp 70`: the flat's outline (convex hull) is rounded with a 70 px radius and given a blue rim, and the thin top face is kept. `pv_flat_c.webp` (build 4) is no longer used |
| D5 | Swiftie and the speaker on the card's border as in File8, on the cover and inside | ✅ | **Inside (T/G pages):** measured against File8 at 1333 × 750 and 1920 × 900 — already the same position relative to the card, so nothing changed. **Cover:** the card clipped Swiftie (`overflow:hidden`) and its 8 px border moved him; now `overflow:visible`, Swiftie at `left:-32px; bottom:-20px` and the speaker at `left:82px; bottom:-30px` in the card, which is File8's offsets. Screenshot compared side by side with File8's cover |
| D5b | (follow-up, with a File8 screenshot) inside the pages Swiftie and the speaker were getting cut | ✅ | The cause was build 4's `overflow:clip` on the whole tutorial card, which cut off everything over its border, Swiftie and the speaker included. The clip is now on the animation layer only (`.tut-card.tc-pv .pv-stage{clip-path:inset(62px round 24px)}`, the card's inner rounded edge), and the card is `overflow:visible`. Screenshots of T1, T3 and T4: Swiftie and the speaker overlap the border as in File8. Computed in the browser: the clip is `inset(62px round 24px)` and the card's overflow is `visible` |

Tests: headless Chrome, muted, 1333 × 750; T1, T3, T4 and the cover rendered and screenshotted, 0 console errors.

# MT03A01_L01_S05 — build 4 (the user's review of build 3, 2026-12-07)

The user's 10 points, in their order. Build 3's table follows below; every row still holds unless a point here changed it.
Choices made with the user: the cover is the **Magic gift box**; the game is reworked **by Claude with existing art only**.

| # | Point (user's words, shortened) | Done | Proof |
|---|---|---|---|
| C1 | "I'm not liking the current cover page" | ✅ | `landing_hero.kind = "hto_gift"`: the blue sunburst and a polka-dot gift drawn in CSS. It bobs, then shakes as the greeting nears the numbers. On «सैकड़ा» its lid pops off in sparkles and floats over the open box, and 2 hundreds fly out of it in arcs; then 4 tens on «दहाई» and 3 ones on «इकाई». 243 forms on «बनाना» and splits into 200 + 40 + 3 on «तोड़ना»; on «सीखेंगे» the blocks hop, Swiftie cheers and the gift sparkles again. Transform and opacity only, no bounce. The factory scene (`.htf-*`) is gone. Screenshotted at each beat |
| C2 | The → button gets out of the main rectangle | ✅ | `.stage.tut .nav-btn` at `bottom:76px`, inactive and live alike (it used to be 89 px inactive and 33 px live, straddling the card's edge): y 612–674, inside the card's inner edge (688) and below the content area (590) |
| C3 | Smooth block, table and element appearance; softer hundreds edge; the table "resetting"; smooth zoom; nothing outside the main rectangle during animations | ✅ | `glide` now holds its end (`fill`) and writes the new place in the same frame, so there is no blink back to the start; a glide cut short continues from where the element is. The pop is `.55s cubic-bezier(.22,1,.36,1)` from .8 with no overshoot (blocks, rods, cards). `beat` / `popTable` / `HTO.grow` use one soft swell with no wobble or overshoot. `showTable` pops a table only if it was hidden: G2/T3 called it twice, which was the "resetting". New hundreds art `pv_flat_c.webp`: rounded corners, the near-black rim lightened to the flat's own dark blue, downscaled cleanly to 2× its size (81 KB, was 186 KB). The tutorial card clips its content to its rounded inner edge (`overflow:clip`), and T1's flying cubes and rods arc no higher than the card's top (`glide`'s arc can now take a limit) |
| C4 | T4: remove the 0 from the empty column; the box inside it centred | ✅ | `M.zero` draws only a dashed box, inset 10 px from what shows of the column (the table's border and dividers allowed for); on «शून्य» it swells once and tints |
| C5 | First keypad: teach with a hand; G1 ones keypad not opening while the idle VO loops; on «ध्यान से देखिए…» highlight the blocks | ✅ | G1 `data.teach`: after the prompt, the keypad opens for the first box and a new line plays, «पहले सैकड़े के ब्लॉक गिनिए। फिर कीपैड पर वह अंक दबाइए — वह इस डिब्बे में लिख जाएगा।» (`vo_g1_teach`, Edge stand-in). In sync with it, the hand goes to the hundreds blocks (lit), sweeps the keypad's top row, then goes to the box; it presses nothing. The keypad bug could not be reproduced in scripted runs (a third wrong try on ones, 15 s idle at ones, every digit wrong), but the code had a hole: the keypad opened itself once, a second after the box's turn, and never retried if anything was busy then. It now retries until it opens, and an idle reminder opens a shut keypad. The wrong-try lines now light and beat the column's blocks at every level (they were only lit from the 2nd) |
| C6 | Idle VO only after 12 s of full inactivity, every screen; not while adding blocks | ✅ | `pvIdleT` (every idle timer in the lesson, plus `startNudge`) counts from the later of the last voice and the last tap or key anywhere on the page (`_tapAt`, captured `pointerdown` / `keydown`); `IDLE_MS` = 12000 everywhere |
| C7 | Check button: no circle, no text, only the tick; the next button's design | ✅ | `HTO.checkBtn`: the → button's pill exactly (170 × 62, `#FCB717`, 3 px white border, its bevels) with a navy tick; the game's pack button is the same pill at its 0.694 world scale (245 × 89) |
| C8 | The column highlight doesn't look good: only the blocks, no border | ✅ | `M.lightCol` lights the column's blocks (a soft warm glow that breathes, `.pvh-lc`), including blocks added while it is lit, and the head's word glows. No column tint, no head box colour change, no amber column on a wrong try (`wiggleCol` only shakes the blocks) |
| C9 | G5–G7: "?" instead of "____" | ✅ | the blank is "?", in a box that keeps a 3-digit width, so the answer drops in without the line moving |
| C10 | Game: Swiftie instead of the chef, not over the machine; dim or blur while building; something other than the tray going into the machine | ✅ | Front view: the machine and belt drawn at .74 from the floor's right corner, and Swiftie (`new_landing_swiftee_anim`) on the left clear of them; at the end his animated cheer. Banner: Swiftie's heads (`sw_head_talking / tryagain / celebrate / hint`). While the child builds, a veil (dark, 7 px blur) covers the factory under the ticket, tray and buttons. Right pack: the veil lifts, the blocks fly one by one into the machine, which chugs. Out come Treat Town's candies, one per block in its colour (blue hundreds, green tens, orange ones), in arcs onto a candy tray, a row per place. The ticket is stamped, and tray and ticket slide away. Swiftie's two lines reworded: `vo_gm_intro1s` «नमस्ते! आज मिठाई की मशीन पर बहुत सारे ऑर्डर आए हैं।», `vo_gm_end_s` «… आपकी मदद से मशीन ने खूब मिठाइयाँ बनाईं!» (Edge stand-ins). Played end to end by the auto-player: 4 orders, 1 and 2 wrong packs, the hint, the end |

**Made while doing these (check these):**
- New files:
  - `assets/pv_flat_c.webp`;
  - `assets/game/candy_h.webp`, `candy_t.webp`, `candy_o.webp`, `candy_tray.webp` (from Treat Town; `tools/make_game_assets.py` updated, and it can now cut just named stills);
  - `assets/voiceover/vo_g1_teach.ogg`, `vo_gm_intro1s.ogg`, `vo_gm_end_s.ogg`.
- No longer used, still on disk:
  - `assets/pv_flat_b.webp`;
  - `assets/game/chef*.webp`;
  - `assets/voiceover/vo_gm_intro1.ogg`, `vo_gm_end.ogg`;
  - the cover's `assets/game/bg_front.webp` use (the game still uses it).
- VO: 100 lines, 93 Edge stand-ins; `lesson_vo_manifest.xlsx` regenerated.
- The TEMP dark overlay outside 16:9 (end of `style.css`) is still in, as asked, until hand-over.
- Tested muted, headless:
  - T1, T3, T4, G1 (teaching, right, wrong ×3 on ones, idle at ones, all wrong), G2, G5, the cover at every beat, and the whole game;
  - 0 console errors.

# MT03A01_L01_S05 — build 3 (the user's review of build 2, 2026-12-08)

The user's 10 points, in their order. Build 2's deck checklist follows below; every row of it still holds unless a point
here changed it. Backups of build 2's `app.js` / `style.css` / `tools/lessons.py` were kept outside the bundle.

| # | Point (user's words, shortened) | Done | Proof |
|---|---|---|---|
| B1 | New cover idea that makes a child want to play; its main area the size of File9's (`HI02H04_L03_S02`) | ✅ | `landing_hero.kind = "hto_factory"`: Treat Town's sweet shop on the cover card - hundreds, tens and ones drop onto the floor by the machine as the greeting names them, 243 forms over them, breaks into 200 + 40 + 3, the machine smiles and the blocks hop; a bobbing candy title. Card first made File9's size (1040 × 574), then (user 2026-12-07) brought to the tutorial card's rule: 52 px from every stage edge - measured 52, 52, 1229 × 646, 8 px white border, 40 px corners; the shop scene scales with it (`.htf-sc`, 1.129, from its top-right corner) |
| B2 | T1–T4 main area the size of File7's (`MTG2A01_L04_S02`) → then (user 2026-12-07) use the spare top / left / right room, keep the bottom | ✅ | final card: 52 px from every stage edge - 52, 52, 1229 × 646 on the 1333 × 750 stage (border 10, corners 34) - `.tut-card.tc-pv{margin:-44px -48px -40px}`; measured. The layouts' area inside it: x 82–1251, y 80–590 (the bottom 108 px kept for the → button and Swiftie; Swiftie's corner to x 214, y 505). The scenes re-measure their own offset (`HTO.scene`) |
| B3 | Every page: blocks as big as possible, bigger tap areas (tablet, children) | ✅ | each table is sized to the blocks it holds and scaled to fill its page (`HTO.geom` / `HTO.fit`, hundreds in 1 or 2 rows, whichever is bigger); after the + box goes the whole group grows into the room (`HTO.grow`: T3, G1, G2); a tappable block carries 10 px of extra tap area (`.pvh-tap`); the + halves are 68 px buttons (96 px in the game) |
| B4 | T1: one cube; its copies move and make the ten; the ten's copies make the hundred; cool animation + SFX; in sync with the VO; only the one being said is lit | ✅ | `HTO_MEET`: the cube pops in the middle (burst); it moves aside and 10 copies fly up into a stack, a rising note each, and fuse into the rod (burst + whoosh/magic); 10 rod copies fly in side by side, close up and fuse into the hundred; `focus(i)` lights only the label and block being said, also in the recap. Never runs under Swiftie |
| B5 | Every page: everything centred on X and Y; when a new element comes, the rest moves to make room | ✅ | every page builds in one moving group (`HTO.group` → `G.centre`): the table alone in the middle, then it glides up as the digits / number / cards / + box come in, and back when they go (T2, T3, G1–G9, game tray). T4's tables sit centred above Swiftie's head |
| B6 | No button tappable while VO plays; number highlight the same as File8 (yellow) | ✅ | `body.vo-busy` blocks taps on the + halves, blocks, check / pack buttons, keypad and cards; the + halves also show "off" while a line plays (G2, T3, game); every spoken number lights File8's yellow (`.pvh-lit`: #F5B301 border, #FFF6D6 fill) |
| B7 | T4: number above the table; a new look for the empty column; bigger blocks | ✅ | `HTO_CONTRAST`: the number card above its table; an empty column gets a dashed outline in its colour and a big soft 0 that bounces in and hops when "शून्य" is said (no hatching); the table is the page's full width |
| B8a | G1: a better place for the keypad so the table is bigger | ✅ | the keypad stands at one fixed place on the right, the table + digit boxes centred in the room to its left, bigger; on the right answer the keypad goes and the table, digits and 153 centre and grow. UX: a keypad that always opens in the same place, never covering what is counted, is the standard pattern for children (they find it without searching) - the user's own suggestion, kept |
| B8b | G2: + / − the same as Files 6, 7, 8, 10 | ✅ | those files have no − button: they use the `.pv-src-bar` "+" box. G2 now uses it (one half per kind: a block picture + the blue +); a block is taken away by tapping it in the table |
| B8c | G2: a new check button | ✅ | `HTO.checkBtn`: a gold pill (as the → button) with a green tick circle and "जाँचें"; grey when it can't be pressed, pulsing when the build is right |
| B8d | G2: once built, use the freed bottom space to make the table bigger | ✅ | on the right answer the + box and the check go, the digit row comes in and the group grows / re-centres into the room (`HTO.grow`) |
| B9 | G5–G7: highlight the numbers as the VO says "4 सैकड़े…" (File8's yellow) | ✅ | `cues.prompt.h / t / o` measured on the prompt clip (lessons.py); 400 / 60 / 2 light yellow in turn as said |
| B10 | Not liking the game: fix it or suggest another | ✅ | the user chose "Candy orders": `HTO_ORDERS` - each order ticket shows a number (342, 260) or its number sentence (400 + 0 + 5, 100 + 50 + 8); the child fills the tray with the + box (a tapped block goes back) and presses "पैक करें"; the ticket is stamped and the tray rides into the machine. Help: 1 a look line + wrong columns wiggle, 2 the order's places said one by one (ticket part + column lit), 3 only the place to put right is live, with the hand. Treat Town art, music, SFX. The old "odd tray" game is gone |

Made while doing these (check them):
- **TEMP - remove before hand-over:** the last block of `style.css` darkens everything outside the 16:9 stage (with a
  dashed yellow edge), so the usable room can be seen on any screen (user 2026-12-07).
- **The cue finder** (`tools/lessons.py` `segments`) now picks the pauses nearest where the text's sentence marks fall,
  not just the longest pauses. Before, a breath inside a clause (G7 "दो सैकड़े, …") moved its highlights seconds early.
  It changed three lines only: G7 prompt, T1 "hundred" (सौ now lands on सौ) and the cover's block beats.
- **G8 / G9**: the right sentence now stays under the number (it used to vanish with the other cards).
- **G2 timing (replaces build 2's)**: nothing is tappable while a line plays (B6) - including the "now the tens" lines.
- **Game VO**: all 19 game lines are new Edge TTS stand-ins (ids reused, text new); `vo_gm_w2` is no longer used and was
  moved to `_archive_v1/obsolete_vo/`.

---

# MT03A01_L01_S05 — SME feedback (Feedback PPT_V2) → build 2

Source: `MT03A01_L01_S05_Feedback PPT_V2.pptx` (16 slides, LXD: Saifur). Deck slide numbers below are the deck's own order.
Base: the QA-passed Grade 2 engine of `../../MTG2A01_L03_S03 (File8 Maths)` (flow, header, buttons, keypad, SFX, music, blocks);
the draft's hundreds/tens/ones module (`[pv hto]`) carried onto it. The first draft is kept in `_archive_v1/`.
Game: not in the deck — the SME asked for it verbally, after Treat Town (`F:\CG Game\Trouble-In-Treat_Town\LBD 1`): its layout,
art, music and SFX (user 2026-12-07: "add game part on our own at last"). It replaces the draft's robot game.

Decisions taken with the user (2026-12-07):
- Follow the deck page by page; the game is ours, added at the end (before the end screen).
- T3: its heading "संख्या को तोड़िए" is removed too (the deck's T3 mockups show none).
- VO: Gemini TTS is out of credit (402), so new lines are Edge TTS stand-ins (hi-IN-SwaraNeural), as on File6; record them
  from `lesson_vo_manifest` later. Unchanged lines keep their recordings (vo_landing, vo_cel, the phase screens).

Deck slips fixed, not copied (each one listed so it can be checked):
- spelling: ब्लॉकस → ब्लॉक्स, सेकड़ें / सैकड़ें → सैकड़े, मे → में, इन्हे → इन्हें, यानि → यानी, दहाईयाँ → दहाइयाँ;
  agreement: "एक सैकड़ा हैं" → "है", "यह हैं" → "यह है", "बनाते है" → "हैं".
- slide 10 CR visual says "305 = 300 + 0 + 5" (copied from slide 9) → "523 = 500 + 20 + 3".
- slide 13 CR VO says "शाबाश! तीन सौ आठ।" (copied from slide 12) → "शाबाश! दो सौ चालीस।".
- slides 14/15 are titled "Pick the number (240)" in the deck header (copied) — they are 607 and 853.

Status: ✅ DONE · ⚑ FLAGGED-BACK · ⏳ PENDING · N/C (nothing asked)

| # | Deck slide · screen | Change (deck's words) | Status | Proof |
|---|---|---|---|---|
| 1 | s1 · deck cover | — | N/C | |
| 2 | s2 · title | Title: “संख्या बनाओ, संख्या तोड़ो” | ✅ DONE | card `title.hi`; the cover wall title (screenshot land_*) |
| 3 | s2 · title | Animation: show some animation of number and composition of numbers using blocks | ✅ DONE | cover build `hto_build` (app.js `[pv hto]` landing IIFE): 2 hundreds, 3 rods, 1 cube drop into their groups, 231 and 200 + 30 + 1 build in sync with the greeting beats (`s-h … s-cheer`); tested `land.json` |
| 4 | s2 · title | VO: नमस्ते दोस्त! मैं हूँ स्विफ्टी! आज हम सैकड़ा, दहाई और इकाई से संख्याएँ बनाना और तोड़ना सीखेंगे। | ✅ DONE | `vo_landing` (recorded, kept) |
| 5 | s3 · T1 | NOTE: Remove text 1, 10, और 100 (the heading) | ✅ DONE | T1 `prompt_hi` empty; no heading on the card |
| 6 | s3 · T1 | VO1 पहले ब्लॉक्स को पहचानते हैं। | ✅ DONE | `HTO_MEET` beat 1 (`vo_t1_intro`) |
| 7 | s3 · T1 | VO2 यह एक इकाई है यानी एक। — one orange cube pops in on the left; label “1 इकाई” under it; sync the number | ✅ DONE | `HTO_MEET`: cube pops, label `1 इकाई`; tested t1 |
| 8 | s3 · T1 | VO3 दस इकाइयाँ एक के ऊपर एक रखें, तो बन गई एक दहाई यानी दस। — ten cubes stack one by one (soft knock each), turn into one green rod with a glow; label “10 इकाइयाँ = 1 दहाई” | ✅ DONE | `HTO_MEET`: 10 cubes stack at `CUBE.pitch` with a knock each, swap to one rod + glow, label; rod and cube share one width (File8 rW) |
| 9 | s3 · T1 | VO4 अब दस दहाइयों को एक साथ रखें, तो बन गया एक सैकड़ा — सौ। — ten rods side by side slide together and JOIN into one blue hundred block, glow; label “10 दहाइयाँ = 1 सैकड़ा = 100” | ✅ DONE | `HTO_MEET`: 10 rods slide together, join into the flat + glow, label |
| 10 | s3 · T1 | VO5 एक इकाई — एक। एक दहाई — दस। एक सैकड़ा — सौ। — cube, rod, hundred pop one after another with their labels, in sync; Next enables and pulsates | ✅ DONE | `HTO_MEET` recap (`vo_t1_recap`, recorded): cube, rod, flat pop in sync; `setNavActive(true)` + pulse |
| 11 | s4 · T2 | NOTE: Remove text “ब्लॉक से संख्या बनाइये” | ✅ DONE | T2 `prompt_hi` empty |
| 12 | s4 · T2 | VO1 यहाँ हमारे पास कुछ ब्लॉक्स हैं। आइए, इन्हें गिनते हैं। — the सैकड़ा / दहाई / इकाई table appears (blue, green, orange heads) | ✅ DONE | `HTO_MAT compose`: the table with blue / green / orange heads (`mat()`) |
| 13 | s4 · T2 | VO2 हमारे पास 3 सैकड़े, 5 दहाइयाँ और 2 इकाइयाँ हैं। — each block appears as the VO says it | ✅ DONE | `HTO_MAT compose`: blocks added on the VO's words (`cu()` cues measured from the clip) |
| 14 | s4 · T2 | VO3 यहाँ तीन सैकड़े हैं। — सैकड़ा column lights; 3 hundreds pulsate; then 3 written in its box | ✅ DONE | `lightCol` + `beatCol` on सैकड़ा; digit 3 written in its box |
| 15 | s4 · T2 | VO4 यहाँ पाँच दहाइयाँ हैं। — दहाई column lights; 5 rods pulsate; 5 in its box | ✅ DONE | same for दहाई (5) |
| 16 | s4 · T2 | VO5 यहाँ दो इकाइयाँ हैं। — इकाई column lights; 2 cubes pulsate; 2 in its box | ✅ DONE | same for इकाई (2) |
| 17 | s4 · T2 | VO6 अंक तीन, पाँच और दो से बनी संख्या तीन सौ बावन। इसे संख्या की रचना कहते हैं। — 3, 5 and 2 combine into the card 352 under the digits | ✅ DONE | `num3` card 352 forms from the three digits under the boxes |
| 18 | s4 · T2 | VO7 तीन सौ बावन यानी तीन सौ, और पचास, और दो। — the card shifts left, “352 = 300 + 50 + 2” builds card by card in the column colours, each column lighting; Next enables | ✅ DONE | card shifts left, `expansion` 352 = 300 + 50 + 2 card by card, each column lit; Next enables; tested t2 |
| 19 | s5 · T3 | (user) remove the heading “संख्या को तोड़िए” | ✅ DONE | T3 `prompt_hi` empty (user decision) |
| 20 | s5 · T3 | VO1 अब इसका उल्टा करते हैं — एक संख्या को तोड़ते हैं। | ✅ DONE | `HTO_MAT decompose` beat 1 (`vo_t3_intro`) |
| 21 | s5 · T3 | VO2 यह संख्या है दो सौ इकतीस। — the card 231 (column colours) appears at the top | ✅ DONE | card 231 in column colours at the top |
| 22 | s5 · T3 | VO3 इसका संख्या वाक्य है: दो सौ जोड़ तीस जोड़ एक। — 200 + 30 + 1 one by one with the VO | ✅ DONE | 200 + 30 + 1 one part at a time (`.pvh-dg*` spans) |
| 23 | s5 · T3 | VO4 यह एक सैकड़ा, दहाई और इकाई की तालिका है। — an empty table and the buttons to add blocks | ✅ DONE | empty table + the three +/− controls (`pvh-ctls`) |
| 24 | s5 · T3 | VO5 अब इस तालिका के सैकड़े में, दो सैकड़े बनाते हैं। — सैकड़ा column glows; 2 hundreds added by the hand nudge tapping +; the other two buttons inactive | ✅ DONE | hundreds column glows; the hand taps + twice (`placeNudge`); the other controls inactive |
| 25 | s5 · T3 | VO6 अब आप दहाई और इकाई के ब्लॉक्स बनाइए। इस बटन पर टैप करके 3 दहाई के बंडल रखिए। — on “इस बटन पर टैप” the hand appears; only the tens button active until 3 rods | ✅ DONE | `childStep('t')`: hand on “इस बटन पर टैप”; only tens live until 3 rods; tested t3 |
| 26 | s5 · T3 | VO7 इस बटन पर टैप करके 1 इकाई का ब्लॉक रखिए। — the hand; only the ones button active until 1 cube | ✅ DONE | `childStep('o')`: only ones live until 1 cube |
| 27 | s5 · T3 | VO8 शाबाश! दो सौ इकतीस यानी दो सौ, और तीस, और एक। इसे संख्या का विघटन कहते हैं। — on “दो सौ इकतीस” 231 pulsates; on “दो सौ, और तीस, और एक” 200, 30, 1 and their blocks pulsate together; Next enables | ✅ DONE | 231 pulses, then 200/30/1 with their blocks (`pulse` on cues); Next enables; tested t3 |
| 28 | s6 · T4 | Remove text “शून्य का कमाल” | ✅ DONE | T4 `prompt_hi` empty |
| 29 | s6 · T4 | Show one by one the table and its number card | ✅ DONE | `HTO_CONTRAST`: one table + card at a time |
| 30 | s6 · T4 | VO1 कुछ और संख्याएँ देखते हैं। | ✅ DONE | `vo_t4_intro` |
| 31 | s6 · T4 | VO2 यहाँ चार सैकड़े, शून्य दहाइयाँ (यानी कुछ नहीं), और 2 इकाइयाँ हैं। चार सौ दो में, दहाई में शून्य बताता है कि कोई दहाई नहीं है। — each digit appears as said; the 0 lights on “…कोई दहाई”; the table and card move left, the next comes from the right | ✅ DONE | 402: digits on their words, 0 rings on “कोई दहाई”, table + card slide left, the next enters from the right |
| 32 | s6 · T4 | VO3 यहाँ चार सैकड़े, दो दहाइयाँ, और शून्य इकाइयाँ (यानी कुछ नहीं) हैं। चार सौ बीस में, इकाई में शून्य बताता है कि कोई इकाई नहीं है। — same, 420 | ✅ DONE | 420: same |
| 33 | s6 · T4 | VO4 यहाँ शून्य सैकड़े, चार दहाइयाँ, और दो इकाइयाँ हैं। बयालीस में, सैकड़े में शून्य बताता है कि कोई सैकड़ा नहीं है। — the 0 lights and is removed from the card; then all three tables come in from the right | ✅ DONE | 42: the hundreds 0 lights, drops from the card (`pvh-drop`); then all three tables come in (`M.put`, final view); tested t4 |
| 34 | s6 · T4 | Next button enables (after 5 seconds) | ✅ DONE | `C.wait(d.next_after_ms || 5000)` then `setNavActive(true)` (app.js HTO_CONTRAST) |
| 35 | s7 · G1 153 | Heading: “ब्लॉक्स गिनिए और सही संख्या लिखिए।” | ✅ DONE | G1 `prompt_hi` |
| 36 | s7 · G1 | VO ब्लॉक्स गिनिए और उसके नीचे खाली डिब्बे में उसका सही अंक लिखिए — पहले सैकड़ा, फिर दहाई, फिर इकाई। — the blocks for 153 drop in, in sync | ✅ DONE | `HTO_MAT read`: blocks for 153 drop in on the VO; `vo_g1_prompt` |
| 37 | s7 · G1 | The keypad opens below the blank box; the boxes fill left to right; keep the numbers only on the keypad; the hand taps each box in turn | ✅ DONE | keypad `split` + `ltr` + `padUnder`: opens under the open box, fills h → t → o; digits only on the keys; hand on each box; tested g1 |
| 38 | s7 · G1 | CR शाबाश! ब्लॉक्स की कुल संख्या, एक सौ तिरपन। (late: without शाबाश) — boxes green, correct SFX + confetti; the card 153 under the boxes | ✅ DONE | `correct` / `correct_late` (late = without शाबाश, `late()` in lessons.py); boxes green, SFX + confetti, card 153 under; tested g1 |
| 39 | s7 · G1 | WR1 ध्यान से देखिए, कितने सैकड़े हैं। / कितनी दहाइयाँ हैं। / कितनी इकाइयाँ हैं। — the wrong box(es) wiggle + their line | ✅ DONE | per-box `w1_h/t/o`; wrong boxes wiggle; right digits kept (`keepRight`); tested g1 |
| 40 | s7 · G1 | WR2 यहाँ एक सैकड़ा है। / यहाँ पाँच बंडल हैं। / यहाँ तीन इकाइयाँ हैं। — wiggle, then the line | ✅ DONE | per-box `w2_h/t/o` after the wiggle; tested g1 |
| 41 | s7 · G1 | WR3 (same lines) — all keys lock except the right ones, which glow one after another: 1, 5, 3 | ✅ DONE | w ≥ 3: `guideKeys` — only the right keys, glowing in turn 1, 5, 3; tested g1 (key 1 lit) |
| 42 | s7 · G1 | Idle 12 s: the last line again; the open box / keypad pulses | ✅ DONE | `pvIdleT` / `IDLE_MS` = 12000: last line again + pulse on the open box |
| 43 | s8 · G2 356 | Target 356 above an empty table; +/− buttons for hundred, rod, cube | ✅ DONE | G2: target 356 (`prompt_hi` + card) over an empty table; +/− for each kind |
| 44 | s8 · G2 | VO ब्लॉक्स से तीन सौ छप्पन बनाइए। पहले सैकड़ा रखिए। / फिर दहाइयाँ रखिए। / और फिर इकाइयाँ रखिए। | ✅ DONE | `vo_g2_prompt`, `vo_g2_go_t`, `vo_g2_go_o` |
| 45 | s8 · G2 | Only the hundreds + live and pulsing, सैकड़ा column lit; once tapped the tens activate, then the ones; then a check button | ✅ DONE | only the hundreds + live and pulsing, column lit; tens after the first tap, then ones; then the check button (`pvh-check`); tested g2 |
| 46 | s8 · G2 | CR शाबाश! तीन सैकड़े, पाँच दहाइयाँ और छः इकाइयाँ — तीन सौ छप्पन। (late: without शाबाश) — sync VO + SFX + confetti | ✅ DONE | `correct` / `correct_late`, SFX + confetti; tested g2 |
| 47 | s8 · G2 | WR1 ध्यान से देखिए, तीन सैकड़े हैं, पाँच दहाइयाँ, और छः इकाइयाँ हैं। — wiggle + sync VO | ✅ DONE | `vo_g2_wr1` + wiggle of the wrong columns; tested g2 |
| 48 | s8 · G2 | WR2 only the buttons of the place being entered active | ✅ DONE | wrong ≥ 2 → guided: only the first wrong place's buttons live, the WR1 line again; tested g2 |
| 49 | s8 · G2 | Idle 12 s: the last VO again + the hand on the + to press | ✅ DONE | idle 12 s: last line + `placeNudge` on the + to press |
| 50 | s9 · G3 305 | Heading: सही संख्या चुनिए। VO दिए हुए ब्लॉक्स को गिनिए। इनसे कौन-सी संख्या बनती है? सही संख्या चुनिए। — blank table, then hundreds, tens, ones, then the options, in sync | ✅ DONE | `HTO_PICK blocks`: heading, empty table → h, t, o → options, on the VO; tested g3 |
| 51 | s9 · G3 | Options 350 / 305 / 35 | ✅ DONE | options as the deck |
| 52 | s9 · G3 | CR शाबाश! तीन सौ पाँच यानी तीन सैकड़े, पाँच इकाइयाँ और दहाई एक भी नहीं। — green, confetti; “305 = 300 + 0 + 5” builds under | ✅ DONE | CR + expansion 305 = 300 + 0 + 5 under (reveal order h → o → t follows the line); tested g3 |
| 53 | s9 · G3 | WR1 ध्यान से देखिए। (wiggle, amber) · WR2 इसमें तीन सैकड़े, शून्य दहाइयाँ, और पाँच इकाइयाँ हैं। (each column glows in sync) · WR3 कुल 305 ब्लॉक्स हैं। (only the right answer active, glowing) · Idle 12 s | ✅ DONE | w1 `try_again` (wiggle, amber), w2 `wr2` columns glow on cues, w3 lock + only 305 glowing + `wr3`; idle 12 s; tested g3 |
| 54 | s10 · G4 523 | Heading सही संख्या चुनिए। VO 5 सैकड़े, 2 दहाइयाँ और 3 इकाइयाँ मिलकर कौन-सी संख्या बनती है? सही संख्या चुनिए। — blank table, blocks, options in sync | ✅ DONE | as #50 for 523; loads clean (sweep) |
| 55 | s10 · G4 | Options 523 / 10 / 325 | ✅ DONE | options as the deck |
| 56 | s10 · G4 | CR शाबाश! पाँच सौ तेईस यानी पाँच सैकड़े, दो दहाइयाँ और तीन इकाइयाँ। — green, confetti, “523 = 500 + 20 + 3” (deck slip: says 305) | ✅ DONE | CR with 523 = 500 + 20 + 3 (deck slip fixed) |
| 57 | s10 · G4 | WR1 ध्यान से देखिए। · WR2 इसमें पाँच सैकड़े, दो दहाइयाँ, और तीन इकाइयाँ हैं। · WR3 कुल 523 ब्लॉक्स हैं। · Idle | ✅ DONE | ladder as #53 |
| 58 | s11 · G5 462 | Title 400 + 60 + 2 से कौन-सी संख्या बनेगी? VO चार सैकड़े, 6 दहाइयाँ और दो इकाइयाँ — कौन-सी संख्या बनेगी? सही संख्या चुनिए। — the equation 400 + 60 + 2 = _ _ _; cards 264, 462, 400602 come in one by one with a pop | ✅ DONE | `HTO_PICK expand` (`pvh-wide`): 400 + 60 + 2 = _ _ _, cards pop in one by one; tested p6 |
| 59 | s11 · G5 | CR शाबाश! चार सौ बासठ। — 462 green, the others faded; SFX + confetti | ✅ DONE | CR: blanks fill 462, 462 green, the others faded; SFX + confetti; tested p6 |
| 60 | s11 · G5 | WR1 ध्यान से देखिए — सैकड़ा, दहाई, इकाई। — the wrong card wiggles (amber rim); 400, 60, 2 pop with सैकड़ा, दहाई, इकाई | ✅ DONE | w1: wiggle + amber; 400, 60, 2 pop with the place words |
| 61 | s11 · G5 | WR2 चार सैकड़े, छः दहाइयाँ, और 2 इकाइयाँ। — only the first digit of each number in the equation pops, in sync | ✅ DONE | w2: only the first digit of each part pops (cues `h/t/o` in `wr2`) |
| 62 | s11 · G5 | WR3 सही संख्या यह है। — the wrong cards fade and lock; only 462 glows · Idle 12 s: last line; the cards breathe | ✅ DONE | w3: wrong cards fade + lock; 462 glows (`RIGHT_IS`); idle: last line + cards breathe; tested p6 |
| 63 | s12 · G6 308 | Title 300 + 0 + 8 से कौन-सी संख्या बनेगी? VO तीन सैकड़े, शून्य दहाइयाँ और आठ इकाइयाँ — … · cards 308, 380, 30008 · CR शाबाश! तीन सौ आठ। · WR1–3 as s11 (WR2 तीन सैकड़े, शून्य दहाइयाँ और आठ इकाइयाँ।) | ✅ DONE | as #58–62 for 308; loads clean (sweep) |
| 64 | s13 · G7 240 | Title 200 + 40 + 0 से कौन-सी संख्या बनेगी? VO दो सैकड़े, चार दहाइयाँ और शून्य इकाइयाँ — … · cards 240, 204, 20040 · CR शाबाश! दो सौ चालीस। (deck slip: तीन सौ आठ) · WR1–3 | ✅ DONE | as #58–62 for 240; CR fixed to दो सौ चालीस (`vo_g7_correct`); loads clean, screen checked |
| 65 | s14 · G8 607 | Title 607 के लिए, सही संख्या वाक्य चुनिए। VO संख्या 607 के लिए, सही संख्या वाक्य चुनिए। — 607 pulsates + SFX; options 60 + 7 / 6 + 0 + 7 / 600 + 0 + 7 | ✅ DONE | `HTO_PICK sentence` (`pvh-vert`): 607 pulses + SFX; three options; tested p8 |
| 66 | s14 · G8 | CR शाबाश! (600 + 0 + 7 green) · WR1 ध्यान से देखिए — सैकड़ा, दहाई, इकाई। · WR2 संख्या 607 में, छः सैकड़े, शून्य दहाइयाँ और सात इकाइयाँ। · WR3 607 का संख्या वाक्य यह है। · Idle | ✅ DONE | `vo_shabash`; w1 `LOOK3`, w2 `vo_g8_wr2`, w3 `vo_g8_wr3`; idle; tested p8 |
| 67 | s15 · G9 853 | Title 853 के लिए, सही संख्या वाक्य चुनिए। VO संख्या 853 के लिए, सही संख्या वाक्य चुनिए। — options 8 + 5 + 3 / 300 + 50 + 8 / 800 + 50 + 3 | ✅ DONE | as #65 for 853; loads clean (sweep) |
| 68 | s15 · G9 | CR शाबाश! · WR1 ध्यान से देखिए — सैकड़ा, दहाई, इकाई। · WR2 संख्या 853 में, आठ सैकड़े, पाँच दहाइयाँ और तीन इकाइयाँ। · WR3 आठ सौ तिरपन का संख्या वाक्य यह है। · Idle | ✅ DONE | as #66 (`vo_g9_wr2`, `vo_g9_wr3` with आठ सौ तिरपन) |
| 69 | s16 · end | VO शाबाश! आपने कर दिखाया। — the standard Swiftee end animation with confetti; VO as the screen loads; no score or timer | ✅ DONE | File8 `CELEBRATION`: Swiftie end animation + confetti, `vo_cel` (recorded) on load; no score/timer; checked |
| 70 | (verbal) · GAME | A game at the end in Treat Town's layout, art, music and SFX (our design — see README) | ✅ DONE | `HTO_TRAYS` (see README “The game”): Treat Town front + top views, chef, belt, trays, bin, banner, its music + SFX (`tools/make_game_assets.py`); 4 rounds; tested gm / gm2 |
| 71 | (verbal) · GAME | The draft's robot game (P1–P6) removed — replaced by #70 | ✅ DONE | the draft's robot slides P1–P6 and their art gone from the card; their assets moved to `_archive_v1/unused_assets/` |
| 72 | (user) · all | The Grade 2 file's blocks, SFX, layout and music (File8 engine) | ✅ DONE | app.js = File8's engine + `[pv hto]`; File8 blocks (`pv_*`), SFX, music, header, keypad, phase screens |

Tests: headless Chrome, muted (`--mute-audio` + page mute), 1333 × 750, scripted taps through every slide's right and wrong paths
(the scripts are scratch, not shipped). Every slide mounts with 0 console errors.

## Changed beyond the deck (needed to make it work — check these)
- **Engine base.** The draft's own engine was swapped for File8's (user: “things we were doing for grade2 will remain same”);
  the draft's `[pv hto]` module was carried over and rewritten on File8's kit. The draft is in `_archive_v1/`.
- **Cube = rod width.** As File8: a cube is as wide as a rod, ten cubes stacked are one rod. The draft drew cubes wider.
- **Keypad options** (File8 keypad, additive flags; Grade 2 slides unchanged): `ltr` (boxes left → right), `keepRight`
  (a wrong try keeps the right digits), `padUnder` (pad under the open box), `noShake`.
- **G2 timing.** (superseded in build 3 - B6: nothing is tappable while a line plays.)
- **Tutorial layout.** (build 3) The card is File7's size; each scene measures and corrects its own offset (`HTO.scene`).
- **Game header.** The game hides the header band and Swiftie (`no_head`) and shows Treat Town's own question banner with
  its chef and a speaker button.

## Observations (not changed — for the SME / lead)
- **G8 / G9 CR** is only “शाबाश!” (deck). It has no late variant, so a late right answer also hears “शाबाश!”.
- **G2 WR2** has no line in the deck, so it plays the WR1 line again while only that place's buttons are live.
- **Register.** The title “संख्या बनाओ, संख्या तोड़ो” uses तुम forms; every VO uses आप. Kept as the deck wrote it.
- **The game is our design** (the SME gave it verbally): "Candy orders" (build 3, B10) - 4 orders: 342, 400 + 0 + 5,
  260, 100 + 50 + 8. The SME should review it.
- **VO.** 92 of 99 lines are Edge TTS stand-ins (hi-IN-SwaraNeural; Gemini had no credit). 7 are real recordings: cover,
  phase screens, T1 recap, T2 expansion, end. `lesson_vo_manifest.xlsx` lists what to record.
- **Small cubes in the game trays.** With cube = rod width, a tray's cubes are small; still countable.
- **Art left out.** Treat Town's chef “pointing” pose was not used. The draft's character art and hero image were moved
  to `_archive_v1/unused_assets/`.

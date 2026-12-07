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
- **G2 timing.** Building is allowed while a line plays; only the check waits. Without this, taps during a line were lost.
- **Tutorial layout.** Tutorial scenes sit 68 px lower inside the card (File8's `PV_LAY.tut`); every T-slide position was retuned for it.
- **Game header.** The game hides the header band and Swiftie (`no_head`) and shows Treat Town's own question banner with
  its chef and a speaker button.

## Observations (not changed — for the SME / lead)
- **G8 / G9 CR** is only “शाबाश!” (deck). It has no late variant, so a late right answer also hears “शाबाश!”.
- **G2 WR2** has no line in the deck, so it plays the WR1 line again while only that place's buttons are live.
- **Register.** The title “संख्या बनाओ, संख्या तोड़ो” uses तुम forms; every VO uses आप. Kept as the deck wrote it.
- **The game is our design** (the SME gave it verbally): find the tray that differs (blocks / number / expansion), 4 rounds:
  342/324, 405/45, 260/206, 518/581. The SME should review it.
- **VO.** 89 of 96 lines are Edge TTS stand-ins (hi-IN-SwaraNeural; Gemini had no credit). 7 are real recordings: cover,
  phase screens, T1 recap, T2 expansion, end. `lesson_vo_manifest.xlsx` lists what to record.
- **Small cubes in the game trays.** With cube = rod width, a tray's cubes are small; still countable.
- **Art left out.** Treat Town's chef “pointing” pose was not used. The draft's character art and hero image were moved
  to `_archive_v1/unused_assets/`.

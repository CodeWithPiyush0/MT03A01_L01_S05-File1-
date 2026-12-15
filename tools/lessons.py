"""MT03A01_L01_S05 - the lesson, page by page (SME deck MT03A01_L01_S05_Feedback PPT_V2.pptx, LXD Saifur).

The one place the content lives: every slide, its on-screen text and its VO lines. Writes
    card.json               - the card (also embedded in index.html, <script id="cardData">)
    tools/vo_script.json    - clip id -> Hindi line, for tools/edge_vo.py / tools/build_vo.py
and copies index.html to MT03A01_L01_S05.html (the same game under the skill code's name).

    python tools/lessons.py

Built on the Grade 2 engine of MTG2A01_L03_S03 (File8: flow, layout, buttons, keypad, SFX, music, blocks); the
hundreds column and these pages are app.js [pv hto]. Lines are the deck's, with its spelling / agreement slips fixed
(ब्लॉकस -> ब्लॉक्स, सेकड़ें / सैकड़ें -> सैकड़े, मे -> में, यानि -> यानी, "एक सैकड़ा हैं" -> है, "यह हैं" -> है, ...) and its
two copy slips (slide 10's "305 = 300 + 0 + 5", slide 13's "तीन सौ आठ") - see CHANGES.md. The game at the end is ours
(the SME asked for it verbally, after Trouble-In-Treat Town - user 2026-12-07).
"""
import itertools, json, os, re, shutil, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CODE = "MT03A01_L01_S05"

VO = {}          # clip id -> line


def vo(cid, line):
    if cid in VO and VO[cid] != line:
        raise SystemExit(f"clip {cid} given two different lines")
    VO[cid] = line
    return cid


def late(cid):
    """«शाबाश» only for a first-try right answer (Grade 2, user 2026-10-28): after a wrong one the same line without it"""
    t = VO[cid]
    assert t.startswith("शाबाश! "), cid
    return vo(cid + "_late", t[len("शाबाश! "):])


def split3(n):
    return {"h": n // 100, "t": n // 10 % 10, "o": n % 10}


# ---- shared lines -----------------------------------------------------------------------------------------
vo("vo_landing", "नमस्ते दोस्त! मैं हूँ स्विफ्टी! आज हम सैकड़ा, दहाई और इकाई से संख्याएँ बनाना और तोड़ना सीखेंगे।")   # deck slide 2 (recorded)
vo("vo_pt_tutorial", "ध्यान से देखिए और मेरे साथ जानिए। चलिए, शुरू करें!")                                  # (the phase screens - recorded)
vo("vo_pt_guided", "बहुत बढ़िया! अब हम साथ मिलकर शुरू करते हैं। चलिए, साथ में करें!")
vo("vo_pt_practice", "वाह! अब आपकी बारी।")
CEL_VO = vo("vo_cel", "शाबाश! आपने कर दिखाया।")                                                                # deck slide 16 (recorded)
LOOK3 = vo("vo_look_htu", "ध्यान से देखिए — सैकड़ा, दहाई, इकाई।")                                              # slides 11-15 WR1
RIGHT_IS = vo("vo_right_is", "सही संख्या यह है।")                                                              # slides 11-13 WR3
LOOK = vo("vo_look", "ध्यान से देखिए।")                                                                      # slides 9-10 WR1
# (SME 2026-12-09, points 6 and 13: "hint logic from File8") a wrong check, from the 2nd: column by column, its own line - File8's
# game's words with सैकड़ा added - and only its − or + live
COL_HINTS = {f"{k}_{d}": vo(f"vo_hto_{k}_{d}", f"इसमें {w} {'कम' if d == 'less' else 'ज़्यादा'} है।")
             for k, w in (("h", "सैकड़ा"), ("t", "दहाई"), ("o", "इकाई")) for d in ("less", "more")}

slides = []

# deck slide 3 - Tutorial 1: 1, 10 and 100 (NOTE: remove the heading "1, 10 और 100")
slides.append({
    "id": "T1", "phase": "tutorial", "eis": "iconic", "type": "HTO_MEET", "prompt_hi": "",
    "audio": {"intro": vo("vo_t1_intro", "पहले ब्लॉक्स को पहचानते हैं।"),
              "one": vo("vo_t1_one", "यह एक इकाई है, यानी एक।"),
              "ten": vo("vo_t1_ten", "दस इकाइयाँ एक के ऊपर एक रखें, तो बन गई एक दहाई, यानी दस।"),
              "hundred": vo("vo_t1_hundred", "अब दस दहाइयों को एक साथ रखें, तो बन गया एक सैकड़ा — यानी एक सौ।"),
              "recap": vo("vo_t1_recap", "एक इकाई — एक। एक दहाई — दस। एक सैकड़ा — एक सौ।")},
    "data": {}})

# deck slide 4 - Tutorial 2: compose 352 (NOTE: remove the heading "ब्लॉक से संख्या बनाइये")
slides.append({
    "id": "T2", "phase": "tutorial", "eis": "iconic", "type": "HTO_MAT", "prompt_hi": "",
    "audio": {"intro": vo("vo_t2_intro", "यहाँ हमारे पास कुछ ब्लॉक्स हैं। आइए, इन्हें गिनते हैं।"),
              "count": vo("vo_t2_count", "हमारे पास 3 सैकड़े, 5 दहाइयाँ और 2 इकाइयाँ हैं।"),
              # (SME 2026-12-10, round 2: "यहाँ 3 सैकड़ें हैं, यानी 300, यहाँ 5 दहाइयाँ हैं, यानी 50, यहाँ 2 इकाइयाँ हैं, यानी 2।" - the
              # digit boxes under the table now show 300 / 50 / 2; सैकड़ें -> सैकड़े as everywhere in this file)
              "h": vo("vo_t2_h", "यहाँ तीन सैकड़े हैं, यानी तीन सौ।"),
              "t": vo("vo_t2_t", "यहाँ पाँच दहाइयाँ हैं, यानी पचास।"),
              "o": vo("vo_t2_o", "यहाँ दो इकाइयाँ हैं, यानी दो।"),
              # (SME 2026-12-10, round 2: «तीन सौ, पचास और दो से बनी संख्या, 352। इसे संख्या की रचना कहते हैं।» and "Do not show
              # 352 = 300 + 50 + 2 at the end" - the "expand" line and its sentence are gone)
              "num": vo("vo_t2_num", "तीन सौ, पचास और दो से बनी संख्या, तीन सौ बावन। इसे संख्या की रचना कहते हैं।")},
    "data": {"n": 352, "mode": "compose"}})

# deck slide 5 - Tutorial 3: decompose 231 (its heading "संख्या को तोड़िए" removed too - user 2026-12-07: the deck's mockups show none)
slides.append({
    "id": "T3", "phase": "tutorial", "eis": "iconic", "type": "HTO_MAT", "prompt_hi": "",
    "audio": {"intro": vo("vo_t3_intro", "अब इसका उल्टा करते हैं — एक संख्या को तोड़ते हैं।"),
              "num": vo("vo_t3_num", "यह संख्या है दो सौ इकतीस।"),
              "sent": vo("vo_t3_sent", "दो सौ जोड़ तीस जोड़ एक।"),
              "table": vo("vo_t3_table", "यह एक सैकड़ा, दहाई और इकाई की तालिका है।"),
              "h": vo("vo_t3_h", "अब इस तालिका के सैकड़े में, दो सैकड़े बनाते हैं।"),
              "you": vo("vo_t3_you", "अब आप दहाई और इकाई के ब्लॉक्स बनाइए।"),
              "t": vo("vo_t3_t", "इस बटन पर टैप करके 3 दहाई के बंडल रखिए।"),
              "o": vo("vo_t3_o", "इस बटन पर टैप करके 1 इकाई का ब्लॉक रखिए।"),
              # (lead review 2026-12-14: «can't we use a simpler term?» - user: "we'll change the VO 'sankhyaon ka vighatan yaani
              # sankhyaon ko todna'") - an Edge stand-in until the VO is re-recorded
              "done": vo("vo_t3_done", "शाबाश! दो सौ इकतीस यानी दो सौ, और तीस, और एक। इसे संख्याओं का विघटन यानी संख्याओं को तोड़ना कहते हैं।")},
    "data": {"n": 231, "mode": "decompose"}})

# deck slide 6 - Tutorial 4: zero holds a place (402, 420, 42) - one table at a time, then all three (remove "शून्य का कमाल")
slides.append({
    "id": "T4", "phase": "tutorial", "eis": "iconic", "type": "HTO_CONTRAST", "prompt_hi": "",
    "audio": {"intro": vo("vo_t4_intro", "कुछ और संख्याएँ देखते हैं।"),
              "n0": vo("vo_t4_n0", "यहाँ चार सैकड़े, शून्य दहाइयाँ, यानी कुछ नहीं, और 2 इकाइयाँ हैं।"),
              "z0": vo("vo_t4_z0", "चार सौ दो में, दहाई में शून्य बताता है कि कोई दहाई नहीं है।"),
              "n1": vo("vo_t4_n1", "यहाँ चार सैकड़े, दो दहाइयाँ, और शून्य इकाइयाँ, यानी कुछ नहीं, हैं।"),
              "z1": vo("vo_t4_z1", "चार सौ बीस में, इकाई में शून्य बताता है कि कोई इकाई नहीं है।"),
              "n2": vo("vo_t4_n2", "यहाँ शून्य सैकड़े, चार दहाइयाँ, और दो इकाइयाँ हैं।"),
              "z2": vo("vo_t4_z2", "बयालीस में, सैकड़े में शून्य बताता है कि कोई सैकड़ा नहीं है।"),
              # (user 2026-12-09: the speaker on the last screen - all three side by side - says what is on it, not z2's line)
              "recap": vo("vo_t4_recap", "चार सौ दो में कोई दहाई नहीं, चार सौ बीस में कोई इकाई नहीं, और बयालीस में कोई सैकड़ा नहीं है।")},
    "data": {"nums": [402, 420, 42], "next_after_ms": 5000}})

# deck slide 7 - Guided 1: read 153 (heading changed; the keypad below the box, digits only, left to right)
g1 = {"prompt": vo("vo_g1_prompt", "ब्लॉक्स गिनिए और उसके नीचे खाली डिब्बे में उसका सही अंक लिखिए — पहले सैकड़ा, फिर दहाई, फिर इकाई।"),
      # (SME 2026-12-15: "Please update the VOs and sync them accordingly" - the user's new takes of vo_g1_correct and vo_g1_teach;
      # their text here is what the recordings say, the cues are measured on it)
      "correct": vo("vo_g1_correct", "शाबाश! ब्लॉक्स की कुल संख्या एक सौ तिरपन है।"),
      "w1_h": vo("vo_g1_w1_h", "ध्यान से देखिए, कितने सैकड़े हैं।"),
      "w1_t": vo("vo_g1_w1_t", "ध्यान से देखिए, कितनी दहाइयाँ हैं।"),
      "w1_o": vo("vo_g1_w1_o", "ध्यान से देखिए, कितनी इकाइयाँ हैं।"),
      "w2_h": vo("vo_g1_w2_h", "यहाँ एक सैकड़ा है।"),
      "w2_t": vo("vo_g1_w2_t", "यहाँ पाँच बंडल हैं।"),
      "w2_o": vo("vo_g1_w2_o", "यहाँ तीन इकाइयाँ हैं।"),
      # (user build 4: "first time we introduce the keypad, there I think we need to teach the kid what to do with hand nudge") -
      # the demo hand: the hundreds blocks -> the keypad -> the box; it presses nothing (the answer is the child's)
      "teach": vo("vo_g1_teach", "पहले सैकड़े के ब्लॉक्स गिनिए और सही अंक इस डिब्बे में टाइप करिए।"),
      # (SME 2026-12-15: "I've shared a separate inactivity VO (vo_g1_inactivity). Please update that and avoid replaying the entire
      # question") the idle reminder says this, not the whole prompt
      "inactivity": vo("vo_g1_inactivity", "सही अंक टाइप करिए।"),
      # (user 2026-12-14: "for 3rd wrong attempt ... it should play «यहाँ 5 बंडल हैं, तो सही संख्या यह है», and for inactivity «सही
      # संख्या यह है»") the 3rd try: its w2 line, then this one; the idle reminder after it: this one alone
      "right_is": RIGHT_IS}
# (the new vo_g1_correct ends «… है।»; no new take of its no-«शाबाश» twin came, so the recorded one stays with its own words)
g1["correct_late"] = vo("vo_g1_correct_late", "ब्लॉक्स की कुल संख्या, एक सौ तिरपन।")
slides.append({"id": "G1", "phase": "guided", "eis": "iconic", "type": "HTO_MAT", "prompt_hi": "ब्लॉक्स गिनिए और सही संख्या लिखिए।",
               "audio": g1, "data": {"n": 153, "mode": "read", "teach": True}})

# deck slide 8 - Guided 2: build 356 (+/- for each kind, one kind live at a time, then a check button)
# (SME 2026-12-09, point 6: every + live from the start - no «फिर दहाइयाँ रखिए» hand-over; the idle reminder repeats the line and
# lights the number's digits above the table as it names them - so the line names the three places)
g2 = {"prompt": vo("vo_g2_prompt2", "ब्लॉक्स से तीन सौ छप्पन बनाइए — तीन सैकड़े, पाँच दहाइयाँ और छः इकाइयाँ।"),
      "correct": vo("vo_g2_correct", "शाबाश! तीन सैकड़े, पाँच दहाइयाँ और छः इकाइयाँ — यानी तीन सौ छप्पन।"),
      "wr1": vo("vo_g2_wr1", "ध्यान से देखिए, तीन सैकड़े हैं, पाँच दहाइयाँ, और छः इकाइयाँ हैं।")}
g2["correct_late"] = late(g2["correct"])
g2.update(COL_HINTS)
slides.append({"id": "G2", "phase": "guided", "eis": "iconic", "type": "HTO_MAT", "prompt_hi": "356 बनाइए।",
               "audio": g2, "data": {"n": 356, "mode": "build"}})


def pick_blocks(sid, n, options, prompt, correct, wr2, wr3):
    au = {"prompt": vo(f"vo_{sid.lower()}_prompt", prompt), "correct": vo(f"vo_{sid.lower()}_correct", correct),
          "try_again": LOOK, "wr2": vo(f"vo_{sid.lower()}_wr2", wr2), "wr3": vo(f"vo_{sid.lower()}_wr3", wr3)}
    au["correct_late"] = late(au["correct"])
    assert options.count(n) == 1
    return {"id": sid, "phase": "guided", "eis": "iconic", "type": "HTO_PICK", "prompt_hi": "सही संख्या चुनिए।",
            "audio": au, "data": {"n": n, "mode": "blocks", "options": options, "answer": n}}


# deck slides 9, 10 - Guided 3: the blocks -> pick the number (blank table, then the hundreds, tens, ones, then the options)
slides.append(pick_blocks("G3", 305, [350, 305, 35],
                          "दिए हुए ब्लॉक्स को गिनिए। इनसे कौन-सी संख्या बनती है? सही संख्या चुनिए।",
                          "शाबाश! तीन सौ पाँच यानी तीन सैकड़े, शून्य दहाइयाँ और पाँच इकाइयाँ।",   # (SME 2026-12-09, point 7)
                          "इसमें तीन सैकड़े, शून्य दहाइयाँ, और पाँच इकाइयाँ हैं।", "कुल 305 ब्लॉक्स हैं।"))
slides.append(pick_blocks("G4", 523, [523, 10, 325],
                          "5 सैकड़े, 2 दहाइयाँ और 3 इकाइयाँ मिलकर कौन-सी संख्या बनती है? सही संख्या चुनिए।",
                          "शाबाश! पाँच सौ तेईस यानी पाँच सैकड़े, दो दहाइयाँ और तीन इकाइयाँ।",
                          "इसमें पाँच सैकड़े, दो दहाइयाँ, और तीन इकाइयाँ हैं।", "कुल 523 ब्लॉक्स हैं।"))


def pick_eq(sid, n, options, title, prompt, correct, wr2):
    au = {"prompt": vo(f"vo_{sid.lower()}_prompt", prompt), "correct": vo(f"vo_{sid.lower()}_correct", correct),
          "try_again": LOOK3, "wr2": vo(f"vo_{sid.lower()}_wr2", wr2), "wr3": RIGHT_IS,
          # (SME 2026-12-15, G5/G6/G7: "During inactivity, if no option has been selected, the VO should play only its last
          # instruction: «सही संख्या चुनिए।»") - cut from the recorded vo_g6_prompt's last sentence (the same voice)
          "inactivity": vo("vo_pick_inactivity", "सही संख्या चुनिए।")}
    au["correct_late"] = late(au["correct"])
    assert options.count(n) == 1
    return {"id": sid, "phase": "guided", "eis": "symbolic", "type": "HTO_PICK", "prompt_hi": title,
            "audio": au, "data": {"n": n, "mode": "expand", "options": options, "answer": n}}


# deck slides 11-13 - Guided 4: 400 + 60 + 2 = ? -> pick the number
# (user 2026-12-14: "I've updated 5 new VOs") vo_g5/g6/g7_prompt re-recorded reading the sum - «चार सौ जोड़ साठ जोड़ दो — …»
# (was «चार सैकड़े, 6 दहाइयाँ और दो इकाइयाँ — …»); vo_g8/g9_wr2 re-recorded ending «… होती हैं।» (the «—» after «में» is the
# speaker's pause there - the places' cues are timed after it)
slides.append(pick_eq("G5", 462, [264, 462, 400602], "400 + 60 + 2 से कौन-सी संख्या बनेगी?",
                      "चार सौ जोड़ साठ जोड़ दो — इनसे कौन-सी संख्या बनेगी? सही संख्या चुनिए।",
                      "शाबाश! चार सौ बासठ।", "चार सैकड़े, छः दहाइयाँ, और 2 इकाइयाँ।"))
slides.append(pick_eq("G6", 308, [308, 380, 30008], "300 + 0 + 8 से कौन-सी संख्या बनेगी?",
                      "तीन सौ जोड़ शून्य जोड़ आठ — इनसे कौन-सी संख्या बनेगी? सही संख्या चुनिए।",
                      "शाबाश! तीन सौ आठ।", "तीन सैकड़े, शून्य दहाइयाँ और आठ इकाइयाँ।"))
slides.append(pick_eq("G7", 240, [240, 204, 20040], "200 + 40 + 0 से कौन-सी संख्या बनेगी?",
                      "दो सौ जोड़ चालीस जोड़ शून्य — इनसे कौन-सी संख्या बनेगी? सही संख्या चुनिए।",
                      "शाबाश! दो सौ चालीस।", "दो सैकड़े, चार दहाइयाँ और शून्य इकाइयाँ।"))   # (deck: «शाबाश! तीन सौ आठ।» - slide 12's, copied)


def pick_sent(sid, n, options, word, wr2):
    s = split3(n)
    answer = f"{s['h'] * 100} + {s['t'] * 10} + {s['o']}"
    assert options.count(answer) == 1
    au = {"prompt": vo(f"vo_{sid.lower()}_prompt", f"संख्या {n} के लिए, सही संख्या वाक्य चुनिए।"),
          "correct": vo("vo_shabash", "शाबाश!"), "try_again": LOOK3,
          "wr2": vo(f"vo_{sid.lower()}_wr2", wr2), "wr3": vo(f"vo_{sid.lower()}_wr3", f"{word} का संख्या वाक्य यह है।")}
    # (SME 2026-12-15, G8/G9: "Please remove the comma from the heading text") - the heading only; the VO line is as recorded
    return {"id": sid, "phase": "guided", "eis": "symbolic", "type": "HTO_PICK", "prompt_hi": f"{n} के लिए सही संख्या वाक्य चुनिए।",
            "audio": au, "data": {"n": n, "mode": "sentence", "options": options, "answer": answer}}


# deck slides 14, 15 - the number sentence for a number (the options one under the other, as the deck's mockup)
slides.append(pick_sent("G8", 607, ["60 + 7", "6 + 0 + 7", "600 + 0 + 7"], "607",
                        "संख्या 607 में — छः सैकड़े, शून्य दहाइयाँ और सात इकाइयाँ होती हैं।"))
slides.append(pick_sent("G9", 853, ["8 + 5 + 3", "300 + 50 + 8", "800 + 50 + 3"], "आठ सौ तिरपन",
                        "संख्या 853 में — आठ सैकड़े, पाँच दहाइयाँ और तीन इकाइयाँ होती हैं।"))

# THE GAME (not in the deck: the SME asked for it verbally, after Trouble-In-Treat Town - its candy factory, conveyor, chef,
# music and SFX; user 2026-12-07 "add game part on our own at last"; user 2026-12-08 chose "candy orders"). Each order is a
# number - as digits or as its number sentence; the child builds it on the tray with the + box (a block tapped goes back)
# and packs it. Wrong: 1 a look line, 2 the order's places said one by one (the ticket and the column lit), 3 only the
# place to put right is live and the hand shows it. Right: the blocks go into the machine and candies come out (build 4).
HI_D = ["शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छः", "सात", "आठ", "नौ"]
ROUNDS = [{"n": 342, "show": "num", "word": "तीन सौ बयालीस"},
          {"n": 405, "show": "num", "word": "चार सौ पाँच"},
          {"n": 260, "show": "num", "word": "दो सौ साठ"},
          {"n": 558, "show": "num", "word": "पाँच सौ अट्ठावन"}]   # (user 2026-12-15: "in case of 158 make it 558, so that kid make bigger number")
# (build 10, user 2026-12-08: "In all the levels the question should simple number 342 not in 300+40+2" - every order as digits)
# (build 6, user 2026-12-08: "we're going ahead with मिठाई फ़ैक्टरी" - the demo, made simple: a clean factory, the order's
# number built in a big sweet box with sweets instead of blocks - a box of 100 = सैकड़ा, a pack of 10 = दहाई, one sweet =
# इकाई; then the belt takes the box through the machine, it comes out packed, «शाबाश! आपने एक ऑर्डर पूरा कर लिया!»)
# New lines are Edge stand-ins; the place-by-place hints (vo_gm_hint*) and the hand line (vo_gm_w3) are the old game's.
# (build 8, user 2026-12-08: "trim the introduction" and "in the first level Swiftie fills the hundreds row, showing how
# to add": one short hello, then on the first order Swiftie puts the 3 boxes of 100 in himself, counting, and hands over.
# vo_gs_intro1/2/3 are no longer used.)
# (user 2026-12-10: "remove namaste from the game part as in the beginning of file it already said namaste")
# (user 2026-12-14: «I've added the Updated VOs in the folder, please replace it with the existing (old) VOs») the recorded takes
# replace the stand-ins; 12 lines were recorded in revised words, so their text here is what the recordings say (the cues are
# measured on it): vo_t1_hundred, vo_t1_recap, vo_t3_sent, vo_g2_correct, vo_g5/g6/g7_prompt, vo_gs_hi, vo_gs_demo, vo_gs_next,
# vo_gs_w1, vo_gm_w3
game_au = {"intro": vo("vo_gs_hi", "मिठाई की फ़ैक्टरी में कुछ ऑर्डर आए हैं। चलिए, ऑर्डर के हिसाब से मिठाइयाँ पैक करते हैं।"),
           "demo": vo("vo_gs_demo", "ऑर्डर है, तीन सौ बयालीस। सौ मिठाइयों का एक डिब्बा, यानी सैकड़ा। तीन सौ के लिए, तीन डिब्बे — एक, दो, तीन!"),
           "demo2": vo("vo_gs_demo2", "अब आपकी बारी! दस मिठाइयों के पैकेट, और एक-एक मिठाई रखिए।"),
           "ask": vo("vo_gs_ask", "ऑर्डर देखिए, और बड़े डिब्बे में उतनी मिठाइयाँ रखिए।"),
           "next": vo("vo_gs_next", "अगला ऑर्डर यह है।"),
           "w1": vo("vo_gs_w1", "ऑर्डर में संख्या फिर से देखिए।"),
           "w3": vo("vo_gm_w3", "यहाँ टैप कीजिए।"),
           "ok": vo("vo_gs_ok", "शाबाश! आपने एक ऑर्डर पूरा कर लिया!"),
           "end": vo("vo_gs_end", "वाह! आपने सारे ऑर्डर पूरे कर लिए। आप तो मिठाई फ़ैक्टरी के स्टार हैं!")}
game_au["ok_late"] = late(game_au["ok"])
game_au.update(COL_HINTS)
GAME_HINT_WORDS = {}
for i, r in enumerate(ROUNDS, 1):
    d = split3(r["n"])
    hw = f"{HI_D[d['h']]} {'सैकड़ा' if d['h'] == 1 else 'सैकड़े'}"
    tw = f"{HI_D[d['t']]} {'दहाई' if d['t'] == 1 else 'दहाइयाँ'}"
    ow = f"{HI_D[d['o']]} {'इकाई' if d['o'] == 1 else 'इकाइयाँ'}"
    game_au[f"hint{i}"] = vo(f"vo_gm_hint{i}", f"{r['word']} में, {hw}, {tw} और {ow} हैं।")
    GAME_HINT_WORDS[f"hint{i}"] = (hw, tw, ow)
slides.append({"id": "GAME", "phase": "practice", "eis": "symbolic", "type": "HTO_SWEETS", "prompt_hi": "ऑर्डर जितनी मिठाइयाँ डिब्बे में रखिए।",
               "audio": game_au,
               # no_head: the game has its own Swiftie and speaker, no header band; bg "factory": the bleed bands carry on the factory's own
               # wall (bg_front - user 2026-12-09: not the old Treat Town picture), and darken with its veil;
               # lines: Swiftie's bubble - (lead review 2026-12-14) the intro in two parts, the 2nd on «चलिए»; no bubble at the end
               "data": {"rounds": [{"n": r["n"], "show": r["show"]} for r in ROUNDS], "no_head": True, "bg": "factory",
                        "lines": {"intro": [t.strip() + "।" for t in VO[game_au["intro"]].rstrip("।").split("।")]}}})

slides.append({"id": "CEL", "phase": "practice", "eis": "enactive", "type": "CELEBRATION", "prompt_hi": "", "audio": {"prompt": CEL_VO}, "data": {}})

phase_n = {}
for s_ in slides:
    phase_n[s_["phase"]] = phase_n.get(s_["phase"], 0) + 1


# ---- the cue times: where each word is said, as a share of its clip (in sync with the VO) --------------------------------
def clip_len(cid):
    f = os.path.join(ROOT, "assets", "voiceover", cid + ".ogg")
    if not os.path.exists(f):
        return None
    try:
        return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f],
                                    capture_output=True, text=True).stdout.strip())
    except Exception:
        return None


def weight(t):
    """a rough spoken length: a number is a word (two digits ~ 7 letters), a pause mark a beat"""
    t = re.sub(r"\d{2,}", "ooooooo", t); t = re.sub(r"\d", "ooo", t)
    return len(re.sub(r"[।,.!?—;:]", "oo", t))


_SEGS = {}


def segments(cid, k, d=0.2):
    """the clip's speech as k stretches split at its k-1 longest pauses (>= d s, 0.2 s by default), or None when it has fewer"""
    if (cid, k, d) not in _SEGS:
        f = os.path.join(ROOT, "assets", "voiceover", cid + ".ogg"); dur = clip_len(cid); out = None
        if dur and k > 1:
            err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", f"silencedetect=n=-35dB:d={d}", "-f", "null", "-"],
                                 capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
            st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", err)]; en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", err)]
            gaps = [(a, b) for a, b in zip(st, en) if a > 0.3 and b < dur - 0.2]
            if len(gaps) >= k - 1:
                # the k-1 pauses that sit nearest where the text's sentence marks fall (by spoken weight), the longer
                # pause winning a near tie - a speaker's breath inside a clause (G7: "दो सैकड़े, ...") is not the mark
                text = VO.get(cid, ""); marks = [m.end() for m in re.finditer(r"[।!?—;:]\s*", text) if m.end() < len(text.rstrip())]
                if len(marks) == k - 1 and weight(text):
                    exp = [0.28 + weight(text[:i]) / weight(text) * (dur - 0.64) for i in marks]
                    cost = lambda c: sum(abs((g[0] + g[1]) / 2 - e) for g, e in zip(c, exp)) - 2.0 * sum(g[1] - g[0] for g in c)
                    gaps = list(min(itertools.combinations(gaps, k - 1), key=cost))
                else:
                    gaps = sorted(sorted(gaps, key=lambda g: g[0] - g[1])[:k - 1])
                edges = [0.28] + [x for g in gaps for x in g] + [dur - 0.36]
                out = [(edges[2 * j], edges[2 * j + 1]) for j in range(k)]
        _SEGS[(cid, k, d)] = out
    return _SEGS[(cid, k, d)]


def frac(cid, phrase, after=None):
    """where `phrase` starts in clip `cid`, as a share of its length (Grade 2's tools/lessons.py: the line cut at its
    sentence marks, each part timed within its own stretch of speech, found at the recording's pauses)"""
    text = VO[cid]; i0 = text.index(after) + len(after) if after else 0
    i = text.index(phrase, i0); dur = clip_len(cid)
    if not dur:
        return round(.06 + .88 * weight(text[:i]) / weight(text), 3)
    parts = [m.end() for m in re.finditer(r"[।!?—;:]\s*", text) if m.end() < len(text.rstrip())]
    segs = segments(cid, len(parts) + 1) if parts else None
    if segs:
        bounds = [0] + parts + [len(text)]; j = max(n for n in range(len(segs)) if bounds[n] <= i)
        chunk = text[bounds[j]:bounds[j + 1]]; a, b = segs[j]
        return round((a + weight(text[bounds[j]:i]) / max(1, weight(chunk)) * (b - a)) / dur, 3)
    return round((0.28 + weight(text[:i]) / weight(text) * (dur - 0.28 - 0.36)) / dur, 3)


def F(role_cid, *phrases, **kw):
    return frac(role_cid, *phrases, **kw)


S = {s["id"]: s for s in slides}
A = lambda sid, role: S[sid]["audio"][role]
CUES = {
    # (lead review 2026-12-14: «1 इकाई बोल रहे हैं, तो 1 इकाई नीचे आ सकता है, फिर जब बोलें यानी 1, तो उसके सामने = 1 और पॉप हो जाए»)
    # word: the label «1 इकाई» comes in; label: its «= 1» pops
    "T1": {"one": {"cube": F(A("T1", "one"), "यह"), "word": F(A("T1", "one"), "एक इकाई"), "label": F(A("T1", "one"), "यानी")},
           "ten": {"rod": F(A("T1", "ten"), "तो बन"), "word": F(A("T1", "ten"), "एक दहाई"), "label": F(A("T1", "ten"), "यानी")},
           "hundred": {"join": F(A("T1", "hundred"), "तो बन"), "word": F(A("T1", "hundred"), "एक सैकड़ा"), "label": F(A("T1", "hundred"), "सौ")},
           "recap": {"o": F(A("T1", "recap"), "एक इकाई"), "t": F(A("T1", "recap"), "एक दहाई"), "h": F(A("T1", "recap"), "एक सैकड़ा")}},
    "T2": {"count": {"h": F(A("T2", "count"), "3"), "t": F(A("T2", "count"), "5"), "o": F(A("T2", "count"), "2")},
           "h": {"beat": F(A("T2", "h"), "तीन सैकड़े"), "digit": F(A("T2", "h"), "तीन सौ")},
           "t": {"beat": F(A("T2", "t"), "पाँच"), "digit": F(A("T2", "t"), "पचास")},
           "o": {"beat": F(A("T2", "o"), "दो इकाइयाँ"), "digit": F(A("T2", "o"), "दो", after="यानी")},
           "num": {"h": F(A("T2", "num"), "तीन सौ"), "t": F(A("T2", "num"), "पचास"), "o": F(A("T2", "num"), "दो"),
                   "card": F(A("T2", "num"), "तीन सौ बावन")}},
    "T3": {"num": {"card": F(A("T3", "num"), "दो सौ")},
           # (user 2026-12-09) the table's heads pulse as the line names them
           "table": {"h": F(A("T3", "table"), "सैकड़ा"), "t": F(A("T3", "table"), "दहाई"), "o": F(A("T3", "table"), "इकाई")},
           "sent": {"h": F(A("T3", "sent"), "दो सौ"), "t": F(A("T3", "sent"), "तीस"), "o": F(A("T3", "sent"), "एक")},
           "h": {"tap": F(A("T3", "h"), "दो सैकड़े")},
           "t": {"hand": F(A("T3", "t"), "इस बटन")}, "o": {"hand": F(A("T3", "o"), "इस बटन")},
           "done": {"num": F(A("T3", "done"), "दो सौ इकतीस"), "h": F(A("T3", "done"), "दो सौ", after="यानी"),
                    "t": F(A("T3", "done"), "तीस", after="यानी"), "o": F(A("T3", "done"), "एक", after="तीस"),
                    "end": F(A("T3", "done"), "इसे")}},
    "T4": {f"n{i}": {k: F(A("T4", f"n{i}"), w) for k, w in zip("hto", ws)} for i, ws in
           enumerate([["चार सैकड़े", "शून्य दहाइयाँ", "2 इकाइयाँ"], ["चार सैकड़े", "दो दहाइयाँ", "शून्य इकाइयाँ"],
                      ["शून्य सैकड़े", "चार दहाइयाँ", "दो इकाइयाँ"]])},
    "G1": {"correct": {"card": F(A("G1", "correct"), "एक सौ")}, "correct_late": {"card": F(A("G1", "correct_late"), "एक सौ")},
           # (user 2026-12-09) «पहले सैकड़ा, फिर दहाई, फिर इकाई» - each column's blocks (and its head) pulse as it is named
           "prompt": {"h": F(A("G1", "prompt"), "सैकड़ा", after="पहले"), "t": F(A("G1", "prompt"), "दहाई", after="फिर"),
                      "o": F(A("G1", "prompt"), "इकाई", after="फिर दहाई")},
           # (SME 2026-12-15: the new take «पहले सैकड़े के ब्लॉक्स गिनिए और सही अंक इस डिब्बे में टाइप करिए।» - no «कीपैड» in it) the
           # hand on the hundreds' key on «सही अंक», the box on «इस डिब्बे»
           "teach": {"count": F(A("G1", "teach"), "सैकड़े"), "pad": F(A("G1", "teach"), "सही अंक"), "box": F(A("G1", "teach"), "इस डिब्बे")}},
    "G2": {r: {"h": F(A("G2", r), "तीन सैकड़े"), "t": F(A("G2", r), "पाँच दहाइयाँ"), "o": F(A("G2", r), "छः इकाइयाँ")}
           for r in ("correct", "correct_late", "wr1", "prompt")},
}
for i in range(3):
    CUES["T4"][f"z{i}"] = {"zero": F(A("T4", f"z{i}"), "शून्य")}
CUES["T4"]["recap"] = {"n0": F(A("T4", "recap"), "चार सौ दो"), "n1": F(A("T4", "recap"), "चार सौ बीस"), "n2": F(A("T4", "recap"), "बयालीस")}
CUES["G2"]["correct"]["n"] = F(A("G2", "correct"), "तीन सौ"); CUES["G2"]["correct_late"]["n"] = F(A("G2", "correct_late"), "तीन सौ")
# (user 2026-12-14: "I've added the one missing VO, so now use it" - the recorded vo_t3_done) «शाबाश! दो सौ इकतीस यानी दो सौ, और
# तीस, और एक। इसे …»: the speaker pauses after every part - 7 stretches (शाबाश | दो सौ इकतीस यानी | दो सौ | और तीस | और एक |
# इसे … विघटन | यानी … कहते हैं): num starts the 2nd, h the 3rd, «तीस» / «एक» come after the «और» of the 4th / 5th (by spoken
# weight), end at the 6th. A take paced otherwise keeps the words' places in the line (above)
_c = A("T3", "done"); _sg, _dl = segments(_c, 7), clip_len(_c)
if _sg:
    _in = lambda s, txt, w: round((s[0] + weight(txt[:txt.index(w)]) / weight(txt) * (s[1] - s[0])) / _dl, 3)
    CUES["T3"]["done"].update({"num": round(_sg[1][0] / _dl, 3), "h": round(_sg[2][0] / _dl, 3), "t": _in(_sg[3], "और तीस,", "तीस"),
                               "o": _in(_sg[4], "और एक।", "एक"), "end": round(_sg[5][0] / _dl, 3)})
# (SME 2026-12-15: "Please update the VOs and sync them accordingly") the new vo_g1_teach has no sentence marks but two short pauses
# (0.31 s, 0.17 s) - 3 stretches: «पहले सैकड़े के ब्लॉक्स गिनिए» | «और सही अंक» | «इस डिब्बे में टाइप करिए»: pad after the «और» of
# the 2nd (by spoken weight), box at the 3rd's start. A take paced otherwise keeps the words' places in the line (above)
_c = A("G1", "teach"); _sg, _dl = segments(_c, 3, 0.12), clip_len(_c)
if _sg:
    _in = lambda s, txt, w: round((s[0] + weight(txt[:txt.index(w)]) / weight(txt) * (s[1] - s[0])) / _dl, 3)
    CUES["G1"]["teach"].update({"pad": _in(_sg[1], "और सही अंक", "सही"), "box": round(_sg[2][0] / _dl, 3)})
# the pick pages: the blocks / the equation / the number in sync with each line
for sid, words in {"G3": (["दिए", "ब्लॉक्स", "गिनिए"], ["तीन सैकड़े", "शून्य दहाइयाँ", "पाँच इकाइयाँ"], ["तीन सौ पाँच", "तीन सैकड़े", "शून्य दहाइयाँ", "पाँच इकाइयाँ"]),
                   "G4": (["5 सैकड़े", "2 दहाइयाँ", "3 इकाइयाँ"], ["पाँच सैकड़े", "दो दहाइयाँ", "तीन इकाइयाँ"], ["पाँच सौ तेईस", "पाँच सैकड़े", "दो दहाइयाँ", "तीन इकाइयाँ"])}.items():
    au = S[sid]["audio"]; pw, ww, cw = words
    CUES[sid] = {"prompt": {**{k: F(au["prompt"], w) for k, w in zip("hto", pw)}, "opts": F(au["prompt"], "सही संख्या")},
                 "wr2": {k: F(au["wr2"], w) for k, w in zip("hto", ww)}}
    for r in ("correct", "correct_late"):
        CUES[sid][r] = {"n": F(au[r], cw[0]), "h": F(au[r], cw[1]), "t": F(au[r], cw[2]), "o": F(au[r], cw[3])}
for sid in ("G5", "G6", "G7", "G8", "G9"):
    au = S[sid]["audio"]; w2 = VO[au["wr2"]]
    ws = re.findall(r"(\S+) सैकड़े|(\S+) दहाइयाँ|(\S+) इकाइयाँ", w2)
    CUES[sid] = {"try_again": {"h": F(LOOK3, "सैकड़ा"), "t": F(LOOK3, "दहाई"), "o": F(LOOK3, "इकाई")},
                 "wr2": {"h": F(au["wr2"], [w for w in ws[0] if w][0]), "t": F(au["wr2"], [w for w in ws[1] if w][0], after="सैकड़े"),
                         "o": F(au["wr2"], [w for w in ws[2] if w][0], after="दहाइयाँ")},
                 "prompt": {"opts": F(au["prompt"], "सही")}}
    if sid in ("G5", "G6", "G7"):
        # «चार सौ जोड़ साठ जोड़ दो — …»: h on «चार सौ», t on «साठ», o on «दो». The 2026-12-14 takes pause after every part and
        # every «जोड़» - 7 stretches of speech (the sum's 5, the question, the ask): the parts start the 1st, 3rd and 5th; a take
        # paced otherwise falls back to the words' places in the line
        ph, pt, po = [x.strip() for x in VO[au["prompt"]].split("—")[0].split("जोड़")]
        sg, dl = segments(au["prompt"], 7), clip_len(au["prompt"])
        CUES[sid]["prompt"].update({"h": round(sg[0][0] / dl, 3), "t": round(sg[2][0] / dl, 3), "o": round(sg[4][0] / dl, 3)} if sg else
                                   {"h": F(au["prompt"], ph), "t": F(au["prompt"], pt, after=ph + " जोड़"), "o": F(au["prompt"], po, after=pt + " जोड़")})
    if sid in ("G8", "G9"):
        CUES[sid]["prompt"]["num"] = F(au["prompt"], str(S[sid]["data"]["n"]))
CUES["GAME"] = {k: {p: F(A("GAME", k), w) for p, w in zip("hto", ws)} for k, ws in GAME_HINT_WORDS.items()}
for k, (hw, tw, ow) in GAME_HINT_WORDS.items():
    CUES["GAME"][k]["t"] = F(A("GAME", k), tw, after=hw); CUES["GAME"][k]["o"] = F(A("GAME", k), ow, after=tw)
CUES["GAME"]["demo"] = {"1": F(A("GAME", "demo"), "एक,", after="तीन डिब्बे"), "2": F(A("GAME", "demo"), "दो,", after="तीन डिब्बे"),
                        "3": F(A("GAME", "demo"), "तीन!", after="तीन डिब्बे")}
CUES["GAME"]["intro"] = {"two": F(A("GAME", "intro"), "चलिए")}
for sid, c in CUES.items():
    S[sid]["data"]["cues"] = c


# the landing follows the greeting word by word: the times (s) of its words in vo_landing (re-made on every build):
# "सैकड़ा" the hundreds drop in, "दहाई" the rods, "इकाई" the cubes, "बनाना" their digits join into the number,
# "तोड़ना" it breaks into its number sentence, "सीखेंगे" the cheer, end = the line's end
_ld = clip_len("vo_landing")
def _at(phrase, after=None):
    return round(frac("vo_landing", phrase, after) * _ld, 2) if _ld else None
BEATS = {"h": _at("सैकड़ा") or 2.4, "t": _at("दहाई") or 3.0, "o": _at("इकाई") or 3.5, "make": _at("बनाना") or 4.6,
         "break": _at("तोड़ना") or 5.4, "cheer": _at("सीखेंगे") or 6.0, "end": round(_ld - 0.36, 2) if _ld else 6.6}

AUDIO_IDS = sorted(set(VO) | {"sfx_celebrate"})
card = {
    "version": "0.2",
    "skill_code": CODE,
    "lo_code": "MT03A01_L01",
    "grade": "G3",
    "attribute": "A01",
    "skill_type": "CORE",
    "part_label": "",
    "theme": "toybox",
    "title": {"hi": "संख्या बनाओ, संख्या तोड़ो", "en": "Composes & decomposes 3-digit numbers"},
    # deck slide 2: "show some animation of number and composition of numbers using blocks" - 2 hundreds, 4 tens and 3 ones
    # drop in with the greeting's words, become 243, and 243 breaks into 200 + 40 + 3 on «तोड़ना»
    # (user build 4: a new cover - the Magic gift box: the blocks fly out of a gift that pops open on «सैकड़ा»)
    "landing_hero": {"kind": "hto_gift", "n": 243, "beats": BEATS},
    "skill_description_hi": "3-अंकीय संख्याओं की सैकड़ा, दहाई और इकाई में रचना और विघटन करता है (ठोस, सचित्र, संख्यात्मक)।",
    "phase_distribution": phase_n,
    "scaffold_rules": {"nudge_timeout_ms": {"tutorial": 12000, "guided": 12000, "practice": 12000, "independent": 12000},
                       "max_attempts": 3},
    "signals_expected": ["slide_entered", "slide_completed", "hto_demo_done", "hto_built", "mcq_correct",
                         "numpad_correct", "hto_order_round", "mastery_score", "lesson_completed"],
    "assets": {"audio_ext": "ogg", "img_ext": "webp",
               "audio": {k: f"assets/voiceover/{k}.ogg" for k in AUDIO_IDS},
               "audio_text": {k: VO[k] for k in sorted(VO)}},
    "slides": slides,
}

# the celebration Swiftie (Grade 2's end screen, lip-synced to OUR line - the track re-measured on every build)
import importlib.util as _ilu
_spec = _ilu.spec_from_file_location("make_lipsync", os.path.join(HERE, "make_lipsync.py")); _ml = _ilu.module_from_spec(_spec); _spec.loader.exec_module(_ml)
_cel = os.path.join(ROOT, "assets", "voiceover", CEL_VO + ".ogg")
_bits, _ms = _ml.lipsync(_cel) if os.path.exists(_cel) else ("0", 25)
card["end_anim"] = {"base": "assets/celebration/", "vo": CEL_VO,
    "meta": {"cols": 6, "frames": 36, "fw": 329, "fh": 440,
             "shabaash": {"src": "cel_shabaash.webp", "pre": [0, 1, 2, 3, 4, 5], "word": list(range(6, 30)), "post": list(range(30, 36))},
             "talk": {"src": "cel_talk.webp", "open": [0, 1, 2, 4, 5, 6, 8, 9, 10, 11, 15, 16, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32]},
             "idle": {"src": "cel_idle.webp", "loop": [0, 1, 2, 3, 4, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]}},
    "track": {"bits": _bits, "step_ms": 25, "ms": _ms}}

with open(os.path.join(ROOT, "card.json"), "w", encoding="utf-8") as f:
    json.dump(card, f, ensure_ascii=False, indent=1)
with open(os.path.join(HERE, "vo_script.json"), "w", encoding="utf-8") as f:
    json.dump({k: VO[k] for k in sorted(VO)}, f, ensure_ascii=False, indent=1)

# embed the card in index.html, and keep the page title in step
idx = os.path.join(ROOT, "index.html")
html = open(idx, encoding="utf-8").read()
blob = json.dumps(card, ensure_ascii=False, indent=1)
html, n = re.subn(r'(<script type="application/json" id="cardData">\n).*?(\n</script>)',
                  lambda m: m.group(1) + blob + m.group(2), html, count=1, flags=re.S)
assert n == 1, "cardData block not found in index.html"
html = re.sub(r"<title>.*?</title>", f"<title>SwiftPAL · {card['skill_code']} · {card['title']['hi']}</title>", html, count=1)
open(idx, "w", encoding="utf-8", newline="\n").write(html)
shutil.copyfile(idx, os.path.join(ROOT, CODE + ".html"))
missing = [k for k in VO if not os.path.exists(os.path.join(ROOT, "assets", "voiceover", k + ".ogg"))]
print(f"card: {len(slides)} slides {phase_n} · {len(VO)} VO lines · {len(missing)} not on disk yet")

"""NO LONGER USED since build 7: the game draws its own machine (SVG, sfMachine in app.js) and belt (CSS, .sf-bl).

The sweet factory's front-view art for the game (build 6), cut from Treat Town's machine_front.webp
(already in assets/game/ via tools/make_game_assets.py):

    assets/game/machine_full.webp  the machine, whole: Treat Town's art shows only its left half (the entry arch), so
                                   that half is mirrored onto the right - an exit arch, for the box to come out of.
                                   The seam runs through the face screen and the hat; the game draws its own screen
                                   (with moods) and its own sign over them.
    assets/game/belt_front.webp    the belt alone (its left end, rollers and legs), for the belt into the machine;
                                   mirrored by CSS for the belt out of it.

    python tools/make_factory_art.py
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(HERE, "..", "assets", "game")
src = Image.open(os.path.join(G, "machine_front.webp")).convert("RGBA")
W, H = src.size                      # 1776 x 786
MX = 1425                            # the machine's left edge (its pink arch); the belt runs to here

half = src.crop((MX, 0, W, H))
full = Image.new("RGBA", (half.width * 2, H), (0, 0, 0, 0))
full.paste(half, (0, 0))
full.paste(half.transpose(Image.FLIP_LEFT_RIGHT), (half.width, 0))
full.save(os.path.join(G, "machine_full.webp"), quality=90, method=6)

belt = src.crop((0, 460, MX + 20, H))   # a little past the arch: it tucks under the machine
bb = belt.getbbox(); belt = belt.crop(bb)
belt.save(os.path.join(G, "belt_front.webp"), quality=90, method=6)
print("machine_full", full.size, "belt_front", belt.size)

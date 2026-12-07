"""The practice game's art and sounds, from Trouble-In-Treat_Town (LBD 1) - made smaller for this lesson.

    python tools/make_game_assets.py "F:/CG Game/Trouble-In-Treat_Town/LBD 1"

Images -> assets/game/*.webp, sized for the game's 1920 x 1080 world (shown at 1333 x 750, so 1.44x sharp);
the chef's animated poses at the width the question banner shows them; the tray trimmed to its own edges.
Sounds -> assets/sfx/tt_*.ogg (Opus), the game's music -> assets/sfx/bgm_game.ogg (the engine's bgmFor plays it on
the practice pages). Then: node tools/gen_asset_sizes.js
"""
import os
import subprocess
import sys

from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else "F:/CG Game/Trouble-In-Treat_Town/LBD 1"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG, GIF, SFX = (os.path.join(SRC, "assets", p) for p in ("images", "videos & gif/gifs", "audios/sfx"))
OUT = os.path.join(ROOT, "assets", "game")
os.makedirs(OUT, exist_ok=True)

# name -> (source, width in the 1920 world, trim to the art's own edges)
STILLS = {
    "bg_top": ("bg_top.webp", 1920, False),
    "belt_top": ("conveyor_belt_top.webp", 2013, False),
    "machine_top": ("machine_top.webp", 700, False),
    "tray": ("tray_top.webp", 520, True),
    "bin": ("dustbin.webp", 520, False),
    "bg_front": ("BG.webp", 1920, False),
    "machine_front": ("complete_machine_front.webp", 1776, False),
    "chef": ("character.webp", 560, False),
    "bubble": ("speech_bubble.webp", 760, False),
}
# the chef's head in the banner's circle (Treat Town's moods) - its width there
POSES = {"idle": ("new_idle", 125), "talking": ("new_explaining", 212),
         "confused": ("new_confused", 194), "celebrate": ("new_celebrating", 216)}
SOUNDS = ["correct_tap", "wrong_tap", "tray_fly", "bin_rise", "bin_sink", "machine_happy", "machine_sad",
          "success_chime", "celebrate", "camera_move", "bubble_pop", "belt_strain", "panel_open"]


def fit(im, w):
    return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width != w else im


def still(name, src, w, trim):
    im = Image.open(os.path.join(IMG, src)).convert("RGBA")
    if trim:
        im = im.crop(im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox())
    im = fit(im, w)
    out = os.path.join(OUT, name + ".webp")
    im.save(out, "WEBP", quality=82, method=6)
    print(f"{name}: {im.size} {os.path.getsize(out) // 1024} KB")


def animated(name, src, w, quality=72, top=None, step=1):
    """top: keep only the top rows (the banner shows the chef's head and hands); step: every n-th frame (held n x)"""
    im = Image.open(src)
    frames, durs = [], []
    for i in range(0, im.n_frames, step):
        im.seek(i)
        f = fit(im.convert("RGBA"), w)
        frames.append(f.crop((0, 0, f.width, min(f.height, top))) if top else f)
        durs.append((im.info.get("duration") or 40) * step)
    out = os.path.join(OUT, name + ".webp")
    frames[0].save(out, "WEBP", save_all=True, append_images=frames[1:], duration=durs, loop=0, quality=quality, method=6)
    print(f"{name}: {frames[0].size} x{len(frames)} {os.path.getsize(out) // 1024} KB")


def ogg(src, out, kbps="48k"):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-c:a", "libopus", "-b:a", kbps, out], check=True)
    print(f"{os.path.basename(out)}: {os.path.getsize(out) // 1024} KB")


for n, (s, w, t) in STILLS.items():
    still(n, s, w, t)
for n, (s, w) in POSES.items():
    animated("chef_" + n, os.path.join(GIF, s + ".webp"), w, 58, top=150, step=2)
animated("belt_moving", os.path.join(GIF, "belt_top_moving.webp"), 816, 66)
sfx = os.path.join(ROOT, "assets", "sfx")
for s in SOUNDS:
    ogg(os.path.join(SFX, s + ".mp3"), os.path.join(sfx, "tt_" + s + ".ogg"))
ogg(os.path.join(SFX, "bg_music.mp3"), os.path.join(sfx, "bgm_game.ogg"), "44k")

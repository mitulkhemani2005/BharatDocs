"""Render the BharatDocs product film and website images from the real app screenshots.

Requires Pillow, NumPy and FFmpeg on PATH. Run from any directory.
"""

from functools import lru_cache
from pathlib import Path
import math
import os
import subprocess
import tempfile
import wave

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "frontend/public/marketing"
SOURCE = ROOT / "docs/images"
WIDTH, HEIGHT, FPS = 1280, 720, 30
DURATION = 28
WHITE = "#FFFFFF"
MUTED = "#A9B9CD"
ORANGE = "#FFAF55"
NAVY = "#102642"
OUTPUT.mkdir(parents=True, exist_ok=True)


@lru_cache(maxsize=None)
def font(size, bold=False):
    windows = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
    candidates = [
        windows / ("segoeuib.ttf" if bold else "segoeui.ttf"),
        Path("/usr/share/fonts/truetype/dejavu") / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"),
    ]
    return ImageFont.truetype(str(next(path for path in candidates if path.is_file())), size)


@lru_cache(maxsize=None)
def hindi_font(size):
    return ImageFont.truetype(str(ROOT / "fonts/NotoSansDevanagari-Regular.ttf"), size)


def ease(value):
    value = min(1, max(0, value))
    return value * value * (3 - 2 * value)


def title(draw, text, x, y, size=72, color=WHITE, bold=True, anchor="la"):
    draw.text((x, y), text, font=font(size, bold), fill=color, anchor=anchor, spacing=4)


def label(draw, text, x, y, color=ORANGE, anchor="la"):
    title(draw, text, x, y, 18, color, True, anchor)


@lru_cache(maxsize=4)
def background(light=False):
    y, x = np.mgrid[0:HEIGHT, 0:WIDTH]
    glow = np.exp(-(((x - 950) / 610) ** 2 + ((y - 300) / 550) ** 2))
    glow2 = np.exp(-(((x - 90) / 530) ** 2 + ((y - 700) / 510) ** 2))
    base = np.array([242, 239, 233] if light else [8, 18, 34])
    color = base + glow[..., None] * np.array([10, 12, 15] if light else [20, 37, 64])
    color += glow2[..., None] * np.array([12, 4, -5] if light else [21, 11, 2])
    return Image.fromarray(np.uint8(np.clip(color, 0, 255)), "RGB").convert("RGBA")


def rounded(image, radius):
    result = image.convert("RGBA")
    mask = Image.new("L", result.size)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, result.width - 1, result.height - 1), radius, fill=255)
    result.putalpha(mask)
    return result


def load(name):
    return Image.open(SOURCE / name).convert("RGB")


desktop = load("desktop-app.png")
editor = load("configuration-editor.png")
before = load("invoice-before.png")
after = load("invoice-after.png")
logo = Image.open(ROOT / "frontend/public/apple-icon.png").convert("RGBA")


def crop_ratio(image, box):
    return image.crop(tuple(round(value * dimension) for value, dimension in zip(box, (*image.size, *image.size))))


# The window is cropped to the working area so the actual controls are visible.
desktop_focus = crop_ratio(desktop, (.185, .027, .815, .93))
editor_focus = crop_ratio(editor, (0, 0, .855, .87))


@lru_cache(maxsize=20)
def panel(name, width, height, radius=17):
    source = {"desktop": desktop_focus, "editor": editor_focus, "before": before, "after": after}[name]
    card = Image.new("RGBA", (width + 64, height + 64))
    shadow = Image.new("RGBA", card.size)
    ImageDraw.Draw(shadow).rounded_rectangle((25, 28, width + 39, height + 39), radius + 8, fill=(0, 0, 0, 120))
    card.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(16)))
    inner = Image.new("RGBA", (width, height), "#FFFFFF")
    image = ImageOps.contain(source, (width - 12, height - 12), Image.Resampling.LANCZOS)
    inner.paste(image, ((width - image.width) // 2, (height - image.height) // 2))
    card.alpha_composite(rounded(inner, radius), (32, 20))
    ImageDraw.Draw(card).rounded_rectangle((32, 20, width + 31, height + 19), radius, outline=(255, 255, 255, 210), width=2)
    return card


def place(image, element, x, y):
    image.alpha_composite(element, (round(x), round(y)))


def field_card(text, hindi=False):
    card = Image.new("RGBA", (380, 112))
    draw = ImageDraw.Draw(card)
    draw.rounded_rectangle((0, 0, 379, 111), 18, fill="#FBFCFE", outline="#DBE6F6", width=2)
    label(draw, "CUSTOMER NAME", 22, 14, "#607692")
    if hindi:
        draw.text((22, 58), text, font=hindi_font(27), fill=NAVY, anchor="lm")
    else:
        title(draw, text, 22, 55, 24, NAVY, False)
    draw.rounded_rectangle((21, 87, 356, 92), 2, fill="#F2A24A" if hindi else "#DCE6F2")
    return card


english_card = field_card("A.K. Traders & Retailers")
hindi_card = field_card("ए.के. ट्रेडर्स एवं रिटेलर्स", True)


def poster():
    frame = background().copy()
    draw = ImageDraw.Draw(frame)
    draw.ellipse((658, -65, 1445, 730), outline="#2F4564", width=1)
    draw.ellipse((722, 0, 1370, 650), outline="#344C6D", width=1)
    title(draw, "English in.", 80, 150, 68)
    title(draw, "Hindi out.", 80, 233, 68, ORANGE)
    title(draw, "The BharatDocs film", 83, 341, 23, MUTED, False)
    place(frame, panel("editor", 715, 382), 540, 105)
    place(frame, panel("after", 390, 280), 795, 328)
    place(frame, hindi_card, 550, 477)
    return frame.convert("RGB")


def scene_intro(t):
    frame = background().copy()
    draw = ImageDraw.Draw(frame)
    for radius in (195, 260, 325):
        offset = int(13 * math.sin(t * .8))
        draw.ellipse((640-radius-offset, 350-radius-offset, 640+radius+offset, 350+radius+offset), outline="#263C58", width=1)
    place(frame, logo.resize((116, 116), Image.Resampling.LANCZOS), 582, 90)
    rise = 30 * (1 - ease(t / 1.2))
    title(draw, "Words change.", 640, 252 + rise, 82, WHITE, True, "ma")
    title(draw, "Clarity remains.", 640, 350 + rise, 82, ORANGE, True, "ma")
    title(draw, "BharatDocs", 640, 510, 25, MUTED, False, "ma")
    return frame


def scene_documents(t):
    frame = background(True).copy()
    draw = ImageDraw.Draw(frame)
    title(draw, "English in. Hindi out.", 640, 48, 60, NAVY, True, "ma")
    shift = 45 * (1 - ease(t / .95))
    place(frame, panel("before", 477, 337), 62 - shift, 160)
    place(frame, panel("after", 477, 337), 676 + shift, 160)
    label(draw, "ORIGINAL PDF", 331, 554, "#65758C", "ma")
    label(draw, "HINDI PDF", 946, 554, "#B8631F", "ma")
    draw.rounded_rectangle((609, 315, 671, 377), 31, fill=NAVY)
    draw.line((625, 346, 654, 346), fill=WHITE, width=3)
    draw.line((644, 337, 654, 346, 644, 355), fill=WHITE, width=3, joint="curve")
    title(draw, "Convert selected fields. Preserve the original layout.", 640, 612, 23, "#4F6079", False, "ma")
    return frame


def scene_select(t):
    frame = background().copy()
    draw = ImageDraw.Draw(frame)
    label(draw, "PRECISION", 74, 96)
    title(draw, "Select what", 74, 144, 57)
    title(draw, "matters.", 74, 217, 57)
    title(draw, "Names. Addresses.", 76, 328, 25, MUTED, False)
    title(draw, "The fields you choose.", 76, 369, 25, MUTED, False)
    shift = 80 * (1 - ease(t / 1.2))
    place(frame, panel("editor", 795, 455), 448 + shift, 103)
    place(frame, english_card, 532 + shift, 492)
    return frame


def scene_repeat(t):
    frame = background(True).copy()
    draw = ImageDraw.Draw(frame)
    label(draw, "REUSABLE CONFIGURATIONS", 80, 91, "#B8631F")
    title(draw, "Make it once.", 76, 143, 60, NAVY)
    title(draw, "Use it again.", 76, 220, 60, NAVY)
    title(draw, "Save your layout for", 80, 359, 26, "#526781", False)
    title(draw, "every matching document.", 80, 400, 26, "#526781", False)
    for index in range(3):
        offset = 65 * (1 - ease((t - index * .18) / .95))
        place(frame, panel("after", 425, 305), 602 + index * 46 + offset, 138 + index * 56)
    return frame


def scene_offline(t):
    frame = background().copy()
    draw = ImageDraw.Draw(frame)
    label(draw, "BUILT FOR WINDOWS", 640, 72, ORANGE, "ma")
    title(draw, "Powerfully local.", 640, 117, 71, WHITE, True, "ma")
    place(frame, panel("desktop", 520, 385), 348, 215 + 30 * (1 - ease(t / 1.2)))
    for text, x in [("Offline OCR", 78), ("Local translation", 925)]:
        title(draw, text, x, 345, 23, WHITE, True)
    title(draw, "Your documents stay on your PC.", 640, 650, 24, MUTED, False, "ma")
    return frame


def scene_end(t):
    frame = background().copy()
    draw = ImageDraw.Draw(frame)
    size = round(136 + 8 * ease(t / 2))
    place(frame, logo.resize((size, size), Image.Resampling.LANCZOS), 640 - size / 2, 118)
    title(draw, "BharatDocs", 640, 284, 84, WHITE, True, "ma")
    title(draw, "Your documents. Now in Hindi.", 640, 395, 31, MUTED, False, "ma")
    draw.rounded_rectangle((478, 491, 802, 557), 33, fill=WHITE)
    title(draw, "Download for Windows", 640, 512, 24, NAVY, True, "ma")
    return frame


SCENES = [(0, 4.2, scene_intro), (4.2, 9.0, scene_documents), (9.0, 13.8, scene_select),
          (13.8, 18.3, scene_repeat), (18.3, 23.0, scene_offline), (23.0, DURATION, scene_end)]


def render_frame(seconds):
    for start, end, scene in SCENES:
        if seconds < end:
            frame = scene(seconds - start).convert("RGB")
            opacity = min(ease((seconds - start) / .32), ease((end - seconds) / .32))
            return Image.blend(Image.new("RGB", frame.size, "#0A1423"), frame, opacity)
    return Image.new("RGB", (WIDTH, HEIGHT), "#0A1423")


def soundtrack(path):
    rate = 44100
    samples = np.arange(rate * DURATION) / rate
    audio = np.zeros(len(samples))
    chords = [(48, 55, 60, 64), (45, 52, 57, 64), (41, 48, 53, 60), (43, 50, 55, 62)]
    for i in range(7):
        start = i * 4
        elapsed = samples - start
        envelope = np.clip(elapsed / 1.0, 0, 1) * np.clip((4.6 - elapsed) / 1.3, 0, 1)
        for note in chords[i % 4]:
            frequency = 440 * 2 ** ((note - 69) / 12)
            audio += .026 * envelope * (np.sin(2 * np.pi * frequency * samples) + .14 * np.sin(4 * np.pi * frequency * samples))
        for beat, note in enumerate(chords[i % 4][1:] + (chords[i % 4][1] + 12,)):
            time = samples - (start + .35 + beat * .85)
            frequency = 440 * 2 ** ((note + 12 - 69) / 12)
            attack = np.clip(time / .02, 0, 1)
            decay = np.exp(-np.maximum(time, 0) * 3.6)
            audio += .035 * attack * decay * np.sin(2 * np.pi * frequency * time)
    fade = np.clip(samples / .8, 0, 1) * np.clip((DURATION - samples) / 1.5, 0, 1)
    pcm = np.int16(np.clip(audio * fade, -1, 1) * 32767)
    with wave.open(str(path), "wb") as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(rate)
        output.writeframes(pcm.tobytes())


def main():
    for name, image in [("configuration-editor", editor),
                        ("invoice-before", before), ("invoice-after", after)]:
        image.thumbnail((1600, 1050), Image.Resampling.LANCZOS)
        image.save(OUTPUT / f"{name}.webp", quality=90)
    poster().save(OUTPUT / "film-poster.webp", quality=92)
    with tempfile.TemporaryDirectory() as directory:
        audio = Path(directory) / "soundtrack.wav"
        soundtrack(audio)
        command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo",
                   "-pix_fmt", "rgb24", "-s", f"{WIDTH}x{HEIGHT}", "-r", str(FPS), "-i", "-",
                   "-i", str(audio), "-c:v", "libx264", "-preset", "fast", "-crf", "19",
                   "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
                   "-shortest", str(OUTPUT / "bharatdocs-film.mp4")]
        process = subprocess.Popen(command, stdin=subprocess.PIPE)
        try:
            for frame in range(DURATION * FPS):
                process.stdin.write(render_frame(frame / FPS).tobytes())
        finally:
            process.stdin.close()
        if process.wait():
            raise RuntimeError("FFmpeg film encoding failed")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i",
                    str(OUTPUT / "bharatdocs-film.mp4"), "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "29",
                    "-deadline", "good", "-cpu-used", "4", "-c:a", "libopus", "-b:a", "96k",
                    str(OUTPUT / "bharatdocs-film.webm")], check=True)
    print(f"Created website media in {OUTPUT}")


if __name__ == "__main__":
    main()

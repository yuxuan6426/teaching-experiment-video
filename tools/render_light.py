"""Render the original 16 s RGB illustration and cue tones. No recording or cloud API."""
from __future__ import annotations

import argparse
from array import array
from functools import lru_cache
import math
from pathlib import Path
import shutil
import subprocess
import sys
import wave

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

SIZE = 1280, 720
FPS = 24
RATE = 48000
LENGTH = 16
TINTS = ("#fa5e58", "#4add87", "#7197ff")
PHASES = ("R    G", "R + G", "R + G + B", "R + G")


def cue_track(destination):
    """Four soft tones mark the cuts. They carry no spoken words."""
    samples = array("h", [0]) * (RATE * LENGTH)
    for chapter, note in enumerate((329.63, 392.00, 493.88, 392.00)):
        pos = chapter * 4 * RATE + RATE // 5
        for j in range(RATE * 2):
            t = j / RATE
            theta = math.tau * note * t
            envelope = min(1.0, t / 0.018, (2 - t) * 5) * math.exp(-2.8*t)
            samples[pos + j] = int(5750 * envelope * (math.sin(theta) + 0.18 * math.sin(theta * 2)))
    if sys.byteorder != "little":
        samples.byteswap()
    with wave.open(str(destination), "wb") as output:
        output.setparams((1, 2, RATE, len(samples), "NONE", "not compressed"))
        output.writeframes(samples.tobytes())


def smooth(t):
    x = min(1, max(0, (t - 0.2) / 1.35))
    return x*x*(3-2*x)


@lru_cache(maxsize=1)
def beam():
    stamp = Image.new("L", (390, 390))
    ImageDraw.Draw(stamp).ellipse((18, 18, 372, 372), fill=255)
    return stamp.filter(ImageFilter.GaussianBlur(1.25))


@lru_cache(maxsize=1)
def surface():
    image = Image.new("RGB", SIZE, "#0b1221")
    pen = ImageDraw.Draw(image)
    for i in range(36, 956, 34):
        pen.line((i, 56, i, 663), "#142031")
    for j in range(56, 664, 34):
        pen.line((36, j, 954, j), "#142031")
    for x, u in ((36, 1), (954, -1)):
        for y, v in ((56, 1), (663, -1)):
            pen.line((x+u*26, y, x, y, x, y+v*26), "#7e95af", width=3)
    pen.line((996, 56, 996, 663), "#344152", width=2)
    return image


@lru_cache(maxsize=6)
def frame(phase, step):
    progress = step / 1000
    distance = 210 - 100*progress if phase < 2 else 110
    blue = (progress if phase == 2 else 1-progress) if phase >= 2 else 0
    opacity = (1, 1, blue)
    centers = [(495-distance, 354-56*blue), (495+distance, 354-56*blue), (495, 477)]
    channels = []
    for (cx, cy), intensity in zip(centers, opacity):
        channel = Image.new("L", SIZE)
        if intensity:
            channel.paste(beam().point(lambda n: n * intensity),
                          (round(cx)-195, round(cy)-195))
        channels.append(channel)
    # One independent mask per primary. Where two primaries overlap, both remain on.
    image = ImageChops.lighter(surface(), Image.merge("RGB", channels))
    pen = ImageDraw.Draw(image)
    font = ImageFont.load_default
    pen.text((1035, 84), f"0{phase+1} / 04", "#afc2d7", font=font(size=26))
    pen.text((1035, 148), PHASES[phase], "white", font=font(size=38))
    for i, level in enumerate(opacity):
        y = 265 + 89*i
        pen.text((1038, y), "RGB"[i], TINTS[i], font=font(size=35))
        pen.line((1090, y+20, 1220, y+20), "#26364d", width=13)
        if level:
            pen.line((1090, y+20, 1090+round(130*level), y+20), TINTS[i], width=13)
    pen.text((1036, 571), "RGB", "#e4edf7", font=font(size=24))
    pen.text((1036, 609), "SIMULATION", "#afc2d7", font=font(size=23))
    return image


def render(folder: Path):
    if not shutil.which("ffmpeg"):
        raise SystemExit("Provide FFmpeg with libx264, libvpx-vp9, AAC and libopus")
    folder.mkdir(parents=True, exist_ok=False)
    cue_track(folder / "cues.wav")
    frame(2, 1000).save(folder / "light.png")
    # Use the same 384 source frames for both encodings. Stop on existing files.
    args = ["ffmpeg", "-v", "error", "-n", "-f", "rawvideo", "-pix_fmt", "rgb24",
            "-video_size", "1280x720", "-framerate", str(FPS), "-i", "pipe:0",
            "-i", str(folder / "cues.wav")]
    common = ["-map", "0:v:0", "-map", "1:a:0", "-map_metadata", "-1",
              "-pix_fmt", "yuv420p", "-threads", "3", "-g", str(FPS*2)]
    args += common + ["-c:v", "libx264", "-crf", "17", "-preset", "fast", "-movflags", "+faststart",
                      "-c:a", "aac", "-b:a", "96k", str(folder / "light.mp4")]
    args += common + ["-c:v", "libvpx-vp9", "-crf", "21", "-b:v", "0", "-row-mt", "1",
                      "-cpu-used", "4", "-c:a", "libopus", "-b:a", "64k", str(folder / "light.webm")]
    with subprocess.Popen(args, stdin=subprocess.PIPE) as proc:
        for i in range(FPS*LENGTH):
            phase, tick = divmod(i, 4*FPS)
            step = round(smooth(tick/FPS)*1000) if phase else 0
            proc.stdin.write(frame(phase, step).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise SystemExit("Encoding failed. Check FFmpeg support and use a fresh output location.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="New output folder outside the skill")
    target = parser.parse_args().directory.resolve()
    if target.is_relative_to(Path(__file__).resolve().parents[1]) or target.exists():
        parser.error("Choose a new directory outside the repository")
    render(target)

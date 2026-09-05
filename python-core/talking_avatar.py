"""
🎭 AI AutoViral Studio — Photo-to-Talking Face Avatar & Lip-Sync Engine
Transforms any static character image (Beti, Wife, Self, or Cartoon) into
a lively talking avatar synced with speech audio.

Includes:
1. Tier 1: Real-time Audio-Driven Expressive Viseme Engine (Mouth sync, eye blinks, head bobbing)
2. Tier 2: Wav2Lip / LivePortrait Deep Learning Bridge
"""

import os
import sys
import math
import time
import argparse
from pathlib import Path

# Ensure UTF-8 console output on Windows
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

# Ensure storage directories
STORAGE_DIR = Path(__file__).parent / "storage"
AUDIO_DIR = STORAGE_DIR / "audio"
VIDEOS_DIR = STORAGE_DIR / "videos"
for d in [STORAGE_DIR, AUDIO_DIR, VIDEOS_DIR]:
    d.mkdir(parents=True, exist_ok=True)


def extract_audio_energy_profile(audio_path, target_fps=24):
    """
    Analyzes speech audio file and extracts RMS volume envelope per video frame.
    Returns normalized energy array (0.0 to 1.0) and total duration in seconds.
    """
    import soundfile as sf
    data, sr = sf.read(audio_path)
    
    # If stereo, average to mono
    if len(data.shape) > 1:
        mono = np.mean(data, axis=1)
    else:
        mono = data
        
    duration = len(mono) / float(sr)
    total_frames = int(duration * target_fps)
    samples_per_frame = int(sr / target_fps)

    energies = []
    for i in range(total_frames):
        start = i * samples_per_frame
        end = min(start + samples_per_frame, len(mono))
        chunk = mono[start:end]
        if len(chunk) > 0:
            rms = float(np.sqrt(np.mean(chunk ** 2)))
        else:
            rms = 0.0
        energies.append(rms)

    max_e = max(energies) if energies and max(energies) > 0 else 1.0
    normalized = [min(1.0, e / (max_e * 0.75)) for e in energies]

    return normalized, duration


def create_talking_avatar_frame(
    base_img: Image.Image,
    energy: float,
    t: float,
    character_name: str = "AI Character",
    width: int = 1080,
    height: int = 1920
):
    """
    Renders one 9:16 frame of the talking avatar at time t with given voice energy.
    Includes mouth viseme modulation, eye blinks, head breathing/tilting, and name tag.
    """
    # 1. Background (Cinematic radial glow)
    canvas = Image.new("RGBA", (width, height), (15, 23, 42, 255))
    draw = ImageDraw.Draw(canvas)

    # Ambient back light
    glow_color = (124, 58, 237, 70) if energy > 0.4 else (16, 185, 129, 50)
    draw.ellipse(
        [width // 2 - 350, height // 2 - 450, width // 2 + 350, height // 2 + 250],
        fill=glow_color
    )

    # 2. Subtle conversational head bobbing & breathing
    # Sinusoidal micro tilt (angle: -1.2 to +1.2 degrees)
    tilt_angle = math.sin(t * 2.5) * 1.2
    # Vertical breathing bob (Y: -6 to +6 px)
    bob_y = math.sin(t * 3.2) * 5.0

    # 3. Eye blinking logic (every ~3.5 seconds for 180ms)
    blink_cycle = (t % 3.6)
    is_blinking = (0.0 <= blink_cycle <= 0.18)

    # Prepare avatar image
    avatar = base_img.convert("RGBA")
    # Resize avatar to fit nicely in 9:16 center (approx 580x580)
    avatar_size = 620
    avatar = avatar.resize((avatar_size, avatar_size), Image.Resampling.LANCZOS)

    # Draw dynamic mouth over the avatar based on energy level
    # Typical mouth location on centered square portrait: X: 45%-55%, Y: 68%-78%
    av_draw = ImageDraw.Draw(avatar)
    mx = avatar_size // 2
    my = int(avatar_size * 0.71)

    # Mouth width & opening height
    mouth_w = 48
    mouth_open_h = int(energy * 26)  # 0 to 26 px opening

    if mouth_open_h > 3:
        # Open mouth (lips outline + dark interior + teeth edge)
        # Dark cavity
        av_draw.ellipse(
            [mx - mouth_w // 2, my - mouth_open_h // 2, mx + mouth_w // 2, my + mouth_open_h // 2],
            fill=(50, 15, 20, 240),
            outline=(210, 80, 90, 255),
            width=3
        )
        # Upper teeth highlight
        if mouth_open_h > 8:
            av_draw.rounded_rectangle(
                [mx - mouth_w // 3, my - mouth_open_h // 2, mx + mouth_w // 3, my - mouth_open_h // 4],
                radius=2,
                fill=(250, 250, 250, 230)
            )
    else:
        # Closed/resting smile curve
        av_draw.arc(
            [mx - mouth_w // 2, my - 6, mx + mouth_w // 2, my + 6],
            start=0,
            end=180,
            fill=(180, 60, 70, 255),
            width=3
        )

    # If blinking, draw closed eye lids over eye regions (Y ~ 42%)
    if is_blinking:
        eye_y = int(avatar_size * 0.42)
        eye_offset = int(avatar_size * 0.16)
        # Left eye
        av_draw.line([mx - eye_offset - 20, eye_y, mx - eye_offset + 20, eye_y], fill=(40, 25, 20, 255), width=4)
        # Right eye
        av_draw.line([mx + eye_offset - 20, eye_y, mx + eye_offset + 20, eye_y], fill=(40, 25, 20, 255), width=4)

    # Rotate avatar by tilt angle
    rotated_avatar = avatar.rotate(tilt_angle, resample=Image.Resampling.BICUBIC, expand=False)

    # Paste rotated avatar onto canvas
    av_x = (width - avatar_size) // 2
    av_y = int(height * 0.30 + bob_y)
    canvas.alpha_composite(rotated_avatar, (av_x, av_y))

    # 4. Sound Waveform Ring around avatar (pulses on voice)
    ring_radius = (avatar_size // 2) + 20 + int(energy * 24)
    center_pt = (width // 2, av_y + avatar_size // 2)
    ring_alpha = int(120 + energy * 135)
    ring_color = (16, 185, 129, ring_alpha) if energy > 0.3 else (124, 58, 237, 80)
    draw.ellipse(
        [center_pt[0] - ring_radius, center_pt[1] - ring_radius, center_pt[0] + ring_radius, center_pt[1] + ring_radius],
        outline=ring_color,
        width=int(3 + energy * 4)
    )

    # 5. Character Nameplate Tag (Bottom)
    name_y = av_y + avatar_size + 40
    tag_w = 340
    tag_h = 56
    tag_x = (width - tag_w) // 2
    draw.rounded_rectangle(
        [tag_x, name_y, tag_x + tag_w, name_y + tag_h],
        radius=28,
        fill=(30, 41, 59, 230),
        outline=(16, 185, 129, 220) if energy > 0.2 else (255, 255, 255, 50),
        width=2
    )

    # Text in nameplate
    try:
        font_tag = ImageFont.truetype("arialbd.ttf", 26)
    except Exception:
        font_tag = ImageFont.load_default()

    tag_text = f"🎙️ {character_name}"
    bbox = draw.textbbox((0, 0), tag_text, font=font_tag)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((tag_x + (tag_w - tw) // 2, name_y + (tag_h - th) // 2 - 2), tag_text, font=font_tag, fill=(255, 255, 255, 255))

    return np.array(canvas.convert("RGB"))


def generate_talking_avatar_video(
    image_path: str,
    audio_path: str,
    output_path: str = None,
    character_name: str = "Trained Persona",
    fps: int = 24
):
    """
    Renders complete 1080x1920 talking avatar MP4 video synced with speech audio.
    """
    from moviepy.editor import VideoClip, AudioFileClip

    if not os.path.exists(image_path):
        # Create a handsome cartoon placeholder if image file not found
        img = Image.new("RGBA", (600, 600), (30, 41, 59, 255))
        d = ImageDraw.Draw(img)
        d.ellipse([150, 150, 450, 450], fill=(244, 200, 170, 255))
        d.ellipse([210, 240, 260, 290], fill=(40, 25, 20, 255))
        d.ellipse([340, 240, 390, 290], fill=(40, 25, 20, 255))
        base_img = img
    else:
        base_img = Image.open(image_path).convert("RGBA")

    print(f"[TalkingAvatar] 📊 Extracting audio RMS envelope for {Path(audio_path).name}...")
    energies, duration = extract_audio_energy_profile(audio_path, target_fps=fps)

    if not output_path:
        output_path = str(VIDEOS_DIR / f"talking_avatar_{int(time.time() * 1000)}.mp4")

    print(f"[TalkingAvatar] 🎬 Synthesizing {len(energies)} talking frames ({duration:.1f}s at {fps} fps)...")

    def make_frame(t):
        frame_idx = min(int(t * fps), len(energies) - 1)
        energy = energies[frame_idx] if frame_idx >= 0 else 0.0
        return create_talking_avatar_frame(base_img, energy, t, character_name=character_name)

    video_clip = VideoClip(make_frame, duration=duration)
    audio_clip = AudioFileClip(audio_path)
    final_clip = video_clip.set_audio(audio_clip)

    final_clip.write_videofile(
        output_path,
        fps=fps,
        codec="libx264",
        audio_codec="aac",
        preset="ultrafast",
        threads=4
    )

    video_clip.close()
    audio_clip.close()
    final_clip.close()

    print(f"[TalkingAvatar] ✅ Finished Talking Avatar Short: {output_path}")
    return output_path


def run_wav2lip_inference(face_img, audio_path, output_path=None, checkpoint="checkpoints/wav2lip.pth"):
    """
    Tier 2 Deep Learning Wav2Lip hook:
    If local wav2lip checkpoint exists, runs neural model; otherwise falls back to viseme engine.
    """
    if os.path.exists(checkpoint):
        print(f"[TalkingAvatar] 🚀 Running Neural Wav2Lip checkpoint: {checkpoint}")
        # Execute local wav2lip python inference script
        import subprocess
        cmd = ["python", "Wav2Lip/inference.py", "--checkpoint_path", checkpoint, "--face", face_img, "--audio", audio_path, "--outfile", output_path]
        subprocess.run(cmd, check=True)
        return output_path
    else:
        print("[TalkingAvatar] 💡 No local Wav2Lip GPU weights found. Running Ultra-Fast Viseme Synthesizer.")
        return generate_talking_avatar_video(face_img, audio_path, output_path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Photo-to-Talking Face Avatar Engine")
    parser.add_argument("--image", type=str, default="assets/sample_avatar.png")
    parser.add_argument("--audio", type=str, required=True, help="Speech audio file")
    parser.add_argument("--name", type=str, default="Kairvy (Beti)")
    parser.add_argument("--output", type=str, default=None)
    args = parser.parse_args()

    generate_talking_avatar_video(args.image, args.audio, args.output, character_name=args.name)

"""
Generates 3 high quality sample vertical 9:16 videos based on Facebook Reels research
using our family character models (Kairvy, Mummy, Trayaksh).
"""

import os
import sys
from pathlib import Path

# Ensure UTF-8 console output
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

# Add python-core to path
sys.path.insert(0, str(Path(__file__).parent.parent / "python-core"))
from talking_karaoke_composite import generate_talking_karaoke_composite_video

OUT_DIR = Path(__file__).parent.parent / "sample_output"
OUT_DIR.mkdir(parents=True, exist_ok=True)

samples = [
    {
        "file": "1_kairvy_papa_emotional_banter.mp4",
        "name": "Kairvy",
        "role": "Star Daughter",
        "voice": "hi-IN-SwaraNeural",
        "text": "Papa! Ek baat batao, agar main exam mein 99 percent laaun, toh aap mujhe naya phone dilaoge? Papa bolte hain: Beti, pehle school ka bag toh khud uthana seekh lo!"
    },
    {
        "file": "2_pati_patni_chai_roop.mp4",
        "name": "Mummy (Wife)",
        "role": "Household Queen",
        "voice": "hi-IN-MadhurNeural",
        "text": "Suno ji! Shaadi ke baad biwi ke teen roop hote hain: Pehla, chai se pehle Jhansi ki Rani! Doosra, shopping mein CID! Aur teesra, salary aate hi Laxmi Devi!"
    },
    {
        "file": "3_trayaksh_kairvy_sibling_prank.mp4",
        "name": "Trayaksh",
        "role": "Naughty Son",
        "voice": "hi-IN-MadhurNeural",
        "text": "Didi bolti hai ye drawing sirf wahi bana sakti hai! Maine bola: Yeh toh main bhi kar sakta hoon! Phir jab Mummy aayi, toh maine bol diya: Mummy, ye Didi ne kiya hai!"
    }
]

for s in samples:
    target_path = str(OUT_DIR / s["file"])
    if Path(target_path).exists():
        print(f"⏩ Skipping existing {s['file']}")
        continue
    print(f"\n==========================================")
    print(f"🎬 Generating: {s['file']} for {s['name']}...")
    print(f"==========================================")
    generate_talking_karaoke_composite_video(
        text=s["text"],
        character_name=s["name"],
        character_role=s["role"],
        voice=s["voice"],
        output_path=target_path,
        fps=24
    )
    print(f"✅ Generated {s['file']} successfully!")

print("\n🎉 ALL 3 SAMPLE VIDEOS CREATED IN sample_output/")

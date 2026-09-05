"""
🎯 AI AutoViral Studio — Smart 9:16 Speaker Auto-Reframe Engine (OpusClip Clone)
Converts 16:9 widescreen videos into high-retention 9:16 vertical shorts by
tracking the active speaker's face with MediaPipe / OpenCV face detection
and applying cinematic smoothed camera panning.
"""

import os
import sys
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

import numpy as np

# Ensure storage
STORAGE_DIR = Path(__file__).parent / "storage"
REMIXED_DIR = STORAGE_DIR / "remixed"
VIDEOS_DIR = STORAGE_DIR / "videos"
for d in [STORAGE_DIR, REMIXED_DIR, VIDEOS_DIR]:
    d.mkdir(parents=True, exist_ok=True)


class FaceTracker:
    def __init__(self):
        self.detector_type = None
        self._init_detector()

    def _init_detector(self):
        # Try MediaPipe first
        try:
            import mediapipe as mp
            self.mp_face = mp.solutions.face_detection
            self.detector = self.mp_face.FaceDetection(model_selection=1, min_detection_confidence=0.5)
            self.detector_type = "mediapipe"
            print("[SmartReframe] ✅ Using Google MediaPipe Face Detection")
            return
        except Exception as e:
            print(f"[SmartReframe] MediaPipe init notice: {e}. Trying OpenCV fallback.")

        # OpenCV Face Detection
        try:
            import cv2
            local_model = Path(__file__).parent / "models" / "haarcascade_frontalface_default.xml"
            if local_model.exists():
                cascade_path = str(local_model)
            else:
                cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
            
            self.detector = cv2.CascadeClassifier(cascade_path)
            if not self.detector.empty():
                self.detector_type = "opencv_cascade"
                print(f"[SmartReframe] ✅ Using OpenCV Cascade Face Detection ({local_model.name})")
                return
        except Exception as e:
            print(f"[SmartReframe] OpenCV cascade notice: {e}")

        self.detector_type = "center_fallback"
        print("[SmartReframe] ℹ️ Using Dynamic Center Tracking Fallback")

    def detect_face_center(self, frame_bgr):
        """
        Detects primary face center X coordinate normalized (0.0 to 1.0).
        Returns None if no face found.
        """
        h, w = frame_bgr.shape[:2]

        if self.detector_type == "mediapipe":
            import cv2
            frame_rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB)
            results = self.detector.process(frame_rgb)
            if results.detections:
                # Pick detection with largest bounding box
                largest_area = 0
                best_center_x = 0.5
                for det in results.detections:
                    box = det.location_data.relative_bounding_box
                    area = box.width * box.height
                    if area > largest_area:
                        largest_area = area
                        best_center_x = box.xmin + (box.width / 2.0)
                return best_center_x

        elif self.detector_type == "opencv_cascade":
            import cv2
            gray = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2GRAY)
            faces = self.detector.detectMultiScale(gray, scaleFactor=1.2, minNeighbors=5, minSize=(60, 60))
            if len(faces) > 0:
                # Largest face by area
                best_face = max(faces, key=lambda f: f[2] * f[3])
                x, y, fw, fh = best_face
                center_x = (x + fw / 2.0) / float(w)
                return center_x

        return None


def calculate_smoothed_crop_trajectory(video_path, sample_fps=4):
    """
    Pass 1: Sample video at low fps to track face coordinates and generate
    a smoothed camera crop trajectory.
    """
    import cv2

    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise ValueError(f"Cannot open video: {video_path}")

    orig_w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    orig_h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    video_fps = cap.get(cv2.CAP_PROP_FPS) or 24.0

    tracker = FaceTracker()
    skip = max(1, int(video_fps / sample_fps))

    timestamps = []
    centers_x = []

    frame_idx = 0
    last_center_x = 0.5

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        if frame_idx % skip == 0:
            cx = tracker.detect_face_center(frame)
            if cx is not None:
                last_center_x = cx
            timestamps.append(frame_idx / video_fps)
            centers_x.append(last_center_x)

        frame_idx += 1

    cap.release()

    if not centers_x:
        centers_x = [0.5]
        timestamps = [0.0]

    # Apply Exponential Moving Average (EMA) smoothing & deadzone
    smoothed = []
    ema = centers_x[0]
    alpha = 0.12  # Smoothing factor
    deadzone = 0.05  # 5% deadzone

    for cx in centers_x:
        if abs(cx - ema) > deadzone:
            ema = alpha * cx + (1.0 - alpha) * ema
        smoothed.append(ema)

    return timestamps, smoothed, (orig_w, orig_h), video_fps, total_frames


def reframe_video_to_9_16(input_video: str, output_video: str = None, target_res=(1080, 1920)):
    """
    Pass 2: Reframe and crop 16:9 video into 9:16 vertical video smoothly tracking the speaker.
    """
    import cv2

    if not output_video:
        output_video = str(VIDEOS_DIR / f"reframed_short_{int(time.time() * 1000)}.mp4")

    print(f"[SmartReframe] 🔍 Analyzing speaker face movement in {Path(input_video).name}...")
    times, centers, (orig_w, orig_h), fps, total_frames = calculate_smoothed_crop_trajectory(input_video)

    # 9:16 crop width for given height:
    # crop_w = orig_h * (9 / 16)
    crop_w = int(orig_h * 9.0 / 16.0)
    crop_w = min(crop_w, orig_w)
    crop_h = orig_h

    cap = cv2.VideoCapture(input_video)
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out_temp = str(Path(output_video).with_suffix('.temp.mp4'))
    writer = cv2.VideoWriter(out_temp, fourcc, fps, target_res)

    print(f"[SmartReframe] 🎬 Re-cropping frames (crop size: {crop_w}x{crop_h} -> target {target_res[0]}x{target_res[1]})...")

    frame_idx = 0
    duration = total_frames / fps if fps else 1.0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        cur_time = frame_idx / fps

        # Interpolate center X
        norm_cx = np.interp(cur_time, times, centers)
        pixel_cx = int(norm_cx * orig_w)

        # Bounding limits
        x1 = pixel_cx - (crop_w // 2)
        x1 = max(0, min(x1, orig_w - crop_w))
        x2 = x1 + crop_w

        # Crop and resize to 1080x1920
        cropped = frame[0:crop_h, x1:x2]
        resized = cv2.resize(cropped, target_res, interpolation=cv2.INTER_LANCZOS4)

        writer.write(resized)
        frame_idx += 1

    cap.release()
    writer.release()

    # Mux original audio back using ffmpeg / moviepy
    print(f"[SmartReframe] 🎵 Muxing original audio back into MP4...")
    try:
        import subprocess
        cmd = [
            "ffmpeg", "-y",
            "-i", out_temp,
            "-i", input_video,
            "-map", "0:v:0",
            "-map", "1:a:0?",
            "-c:v", "libx264",
            "-preset", "ultrafast",
            "-crf", "22",
            "-c:a", "aac",
            "-shortest",
            output_video
        ]
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        if os.path.exists(out_temp):
            os.remove(out_temp)
    except Exception as e:
        print(f"[SmartReframe] FFmpeg audio remux notice: {e}. Renaming temp file.")
        if os.path.exists(out_temp):
            os.replace(out_temp, output_video)

    print(f"[SmartReframe] ✅ 9:16 Vertical Short Created: {output_video}")
    return output_video


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Smart 9:16 Speaker Auto-Reframe (OpusClip Clone)")
    parser.add_argument("--input", type=str, required=True, help="Input 16:9 video file")
    parser.add_argument("--output", type=str, default=None, help="Output 9:16 video path")
    args = parser.parse_args()

    reframe_video_to_9_16(args.input, args.output)

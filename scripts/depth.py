# /// script
# requires-python = "==3.12.*"
# dependencies = ["torch", "transformers", "pillow", "numpy"]
# ///
"""
Estimates how far away each part of a photo is and saves that as a greyscale
image: white is nearest, black is farthest. The hero photo uses it to shift
with the pointer as if it had depth (see app/components/DepthPhoto.vue).

Run by scripts/photo.sh:  uv run scripts/depth.py <photo> <depth.png>
The first run downloads the Depth Anything V2 Small model (about 100 MB).
"""
import sys

import numpy as np
from PIL import Image, ImageFilter
from transformers import pipeline

MODEL = "depth-anything/Depth-Anything-V2-Small-hf"

source, target = sys.argv[1], sys.argv[2]
photo = Image.open(source).convert("RGB")

estimate = pipeline("depth-estimation", model=MODEL)(photo)["predicted_depth"]
depth = np.asarray(estimate.squeeze(), dtype=np.float32)
depth = (depth - depth.min()) / (depth.max() - depth.min())

image = Image.fromarray((depth * 255).astype(np.uint8)).resize(photo.size, Image.Resampling.BICUBIC)

# Grow near things outward a little so that their outlines move with them, then
# soften the edges so that what is behind them stretches instead of tearing.
grow = max(3, photo.width // 200) | 1
image = image.filter(ImageFilter.MaxFilter(grow)).filter(ImageFilter.GaussianBlur(photo.width / 400))

image.save(target)

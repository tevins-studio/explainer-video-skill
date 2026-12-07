#!/usr/bin/env python3
"""Free, local image adapter (GEN_IMAGE contract, ADAPTERS.md) for this project.

    gen-image-local.py "<prompt>" <out.png> [--size 1344x768] [--seed N] [--steps 4]

Runs FLUX.1-schnell (Apache-2.0, commercial use allowed) on the CPU through stable-diffusion.cpp
(pip install stable-diffusion-cpp-python). No key, no paid service, no network once the model
files are in FLUX_DIR (default ~/.cache/flux):
  flux1-schnell-Q4_K_S.gguf   huggingface.co/city96/FLUX.1-schnell-gguf
  t5xxl-Q4_K_M.gguf           huggingface.co/city96/t5-v1_1-xxl-encoder-gguf
  clip_l.safetensors          huggingface.co/comfyanonymous/flux_text_encoders
  ae.safetensors              huggingface.co/Comfy-Org/Lumina_Image_2.0_Repackaged (split_files/vae)
--input (image edits) is not supported by this model: the adapter says so and exits.
--refine <img> --strength 0.4 repaints an existing image at --size and keeps its layout: use it to
take an approved small draft to full size without re-rolling the composition.
"""
import argparse
import os
import sys
import time
from pathlib import Path

p = argparse.ArgumentParser()
p.add_argument("prompt")
p.add_argument("out")
p.add_argument("--size", default="1344x768")
p.add_argument("--seed", type=int, default=42)
p.add_argument("--steps", type=int, default=4)
p.add_argument("--model", default=None)  # accepted for the contract; ignored
p.add_argument("--input", default=None)
p.add_argument("--refine", default=None, help="an image to repaint at --size, keeping its layout (hi-res pass)")
p.add_argument("--strength", type=float, default=0.42, help="how much --refine may change, 0..1")
a = p.parse_args()
if a.input:
    sys.exit("this local adapter cannot edit an input image (no --input support)")
w, h = (int(v) for v in a.size.lower().split("x"))
w, h = w - w % 64, h - h % 64  # the model works in 64 px blocks
M = Path(os.environ.get("FLUX_DIR", Path.home() / ".cache" / "flux"))

from stable_diffusion_cpp import StableDiffusion  # noqa: E402

t0 = time.time()
sd = StableDiffusion(
    diffusion_model_path=str(M / "flux1-schnell-Q4_K_S.gguf"),
    t5xxl_path=str(M / "t5xxl-Q4_K_M.gguf"),
    clip_l_path=str(M / "clip_l.safetensors"),
    vae_path=str(M / "ae.safetensors"),
    n_threads=os.cpu_count() or 4,
    verbose=False,
)
init = None
if a.refine:
    from PIL import Image
    init = Image.open(a.refine).convert("RGB").resize((w, h), Image.LANCZOS)
imgs = sd.generate_image(prompt=a.prompt, width=w, height=h, sample_steps=a.steps, cfg_scale=1.0, seed=a.seed,
                         sample_method="euler", vae_tiling=True, init_image=init, strength=a.strength)
tmp = Path(a.out).with_suffix(".part.png")
imgs[0].save(tmp)
tmp.replace(a.out)
print(f"{a.out} {w}x{h} seed {a.seed} in {time.time() - t0:.0f}s")

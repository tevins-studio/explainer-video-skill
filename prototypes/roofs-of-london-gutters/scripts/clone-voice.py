#!/usr/bin/env python3
"""Generate narration lines in the owner's own voice with Chatterbox (MIT licence, runs locally).

    /root/.venvs/chatterbox/bin/python scripts/clone-voice.py assets/voice/owner-sample.wav OUT_DIR [ids...]

The voice sample is the owner's own recording (consent: it is his voice, his request), used as is.
Lines come from LINES below; each is written to OUT_DIR/<id>.wav. EXAG and CFG set energy and pace.
"""
import os, sys, time
import torch, torchaudio
from chatterbox.tts import ChatterboxTTS

LINES = {
    "s01": "Your gutters could be damaging your home right now, and you'd never even know.",
    "s02": "Moss, leaves and debris build up over time...",
    "s03": "until heavy rain has nowhere to go but over the edge.",
    "s04": "Worn joints start leaking, sending water down your walls.",
    "s05": "Over time, that water can lead to damp patches, and even mould inside.",
    "s06": "It can rot your fascias, soffits and roof timbers...",
    "s07": "and stain and damage your brickwork.",
    "s08": "And here's what most people miss: if your eaves support tray is missing or damaged, water running down the roof underlay can escape behind the gutter.",
    "s09": "A small blockage can turn into a big repair bill.",
    "s10": "The good news? It's easy to prevent!",
    "s11": "Our team will clear your gutters safely, and keep your roofline in good shape.",
    "s12": "Don't wait for water to get in. Book your gutter clean with Roofs of London today. A local company you can trust.",
}
EXAG, CFG = 0.6, 0.4

ref, out = sys.argv[1], sys.argv[2]
ids = sys.argv[3:] or list(LINES)
torch.manual_seed(int(os.environ.get("SEED", "7")))
model = ChatterboxTTS.from_local(os.environ.get("CHATTERBOX_DIR", os.path.expanduser("~/.cache/chatterbox")), device="cpu")
for i in ids:
    t = time.time()
    wav = model.generate(LINES[i], audio_prompt_path=ref, exaggeration=EXAG, cfg_weight=CFG)
    torchaudio.save(f"{out}/{i}.wav", wav, model.sr)
    print(f"{i} {wav.shape[-1] / model.sr:.1f}s audio in {time.time() - t:.0f}s", flush=True)

#!/usr/bin/env python3
"""Free, offline music bed for the Roofs of London short: bright, upbeat, light (a promo feel).

    python3 scripts/make-music.py <seconds> assets/music/score.wav

C major, 112 bpm. Plucked chord stabs on the off-beat, a bass line, a soft kick and clap, shaker
sixteenths; a gentle lift into the last third (the solution) and a clean ending on the tonic.
Deterministic, so the project renders again identically.
"""
import sys, wave
import numpy as np

SR = 44100
LEN = float(sys.argv[1])
n = int(LEN * SR)
mix = np.zeros(n)
rng = np.random.default_rng(1966)
beat = 60 / 112
hz = lambda m: 440 * 2 ** ((m - 69) / 12)


def add(sig, at, g=1.0):
    i = int(at * SR)
    if i >= n: return
    j = min(n, i + len(sig)); mix[i:j] += g * sig[: j - i]


def pluck(f, dur, amp):
    t = np.arange(int(dur * SR)) / SR
    s = sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(4))
    return amp * s * np.exp(-t * 6) * np.minimum(1, t / 0.003)


def bass(f, dur, amp):
    t = np.arange(int(dur * SR)) / SR
    return amp * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 3) * np.minimum(1, t / 0.005)


def kick(amp):
    t = np.arange(int(0.35 * SR)) / SR
    f = 55 * (1 + 2.5 * np.exp(-t * 40))
    return amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)


def noise(dur, amp, decay):
    t = np.arange(int(dur * SR)) / SR
    return amp * rng.standard_normal(len(t)) * np.exp(-t * decay)


chords = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]  # C Am F G
t, k = 0.0, 0
while t < LEN - 1.6:
    ch = chords[k % 4]
    lift = t > LEN * 0.66
    for b in range(4):
        tb = t + b * beat
        if tb > LEN - 1.6: break
        add(kick(0.5), tb)
        if b % 2: add(noise(0.12, 0.22, 30), tb)  # clap
        for s16 in range(4): add(noise(0.04, 0.05 if s16 % 2 else 0.03, 80), tb + s16 * beat / 4)  # shaker
        add(bass(hz(ch[0] - 24), beat * 0.9, 0.35), tb)
        for m in ch:  # off-beat stab
            add(pluck(hz(m + (12 if lift else 0)), 0.35, 0.09), tb + beat / 2)
        if lift:
            add(pluck(hz(ch[(b + k) % 3] + 24), 0.3, 0.05), tb + beat * 0.75)
    t += 4 * beat
    k += 1
# the ending: a held C chord and a soft kick
for m in [48, 60, 64, 67, 72]: add(pluck(hz(m), 1.6, 0.12), LEN - 1.6)
add(kick(0.4), LEN - 1.6)
t_all = np.arange(n) / SR
mix *= np.minimum(1, t_all / 0.4) * np.clip((LEN - t_all) / 0.3, 0, 1)
mix /= np.abs(mix).max() + 1e-9
mix *= 0.8
with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print(sys.argv[2])

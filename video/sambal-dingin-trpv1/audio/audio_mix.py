#!/usr/bin/env python3
"""Audio video "Kenapa sambal dingin terasa membakar?". Jalur (stem stereo 48 kHz): suara = sumber-asli.wav (Google AI Studio dari pemesan, 24 kHz mono, 42,96 dtk, utuh; hanya resample 24 -> 48 kHz dan fade-out 80 ms; tempo dan nada tidak diubah);
musik = pad lembut + pluck jarang 80 BPM (rendah, ditekan saat bicara); efek = ambience warung tipis (0 - 4,8 dan 39 - 43,4 dtk), efek ion lembut saat ion melewati pori (disinkronkan dengan animasi), sapuan peralihan halus, satu denting sendok kecil.
Semua musik dan efek disintesis dari kode (numpy/scipy), CC0 1.0. Dinormalkan ke sekitar -14,4 LUFS; tanpa master outro pada versi ini.
Pemakaian: python3 audio/audio_mix.py -> stem-*.wav, premix.wav, mix.wav (46,0 dtk), events.json (butuh numpy, scipy, ffmpeg)."""
import json, os, re, subprocess, tempfile, wave
import numpy as np
from scipy import signal
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); C = json.load(open(os.path.join(HERE, '..', 'cues.json')))
DUR = C['edu_dur']; CUT = C['cut']; N = int(DUR * SR); T = lambda s: int(round(s * SR)); rng = np.random.default_rng(23)
# ---- suara asli (decode lewat ffmpeg: header WAV Google AI Studio tidak baku untuk modul wave/scipy)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'sumber-asli.wav'), '-f', 'f32le', '-ac', '1', '-ar', '24000', '-'], capture_output=True, check=True).stdout
v24 = np.frombuffer(raw, dtype=np.float32).astype(np.float64)[:int(CUT * 24000)]
v24[-1920:] *= np.linspace(1, 0, 1920)            # fade-out 80 ms
v = signal.resample_poly(v24, 2, 1)
VOICE = np.zeros(N); VOICE[:min(N, len(v))] += v[:N]
def env(n, a=0.005, r=0.05, c=2.0):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR)); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr) ** c; return e
lp = lambda x, f, o=2: signal.sosfilt(signal.butter(o, f, 'low', fs=SR, output='sos'), x)
bp = lambda x, a, b, o=2: signal.sosfilt(signal.butter(o, [a, b], 'band', fs=SR, output='sos'), x)
sine = lambda f, n: np.sin(2 * np.pi * f * np.arange(n) / SR)
mf = lambda m: 440.0 * 2 ** ((m - 69) / 12)
MUS = np.zeros((2, N)); FX = np.zeros((2, N)); EV = []
def put(buf, x, t0, g=1.0, pan=0.0):
    i = T(t0)
    if i >= N or i + len(x) <= 0: return
    a = max(0, -i); x = x[a:]; i = max(0, i); x = x[:N - i]
    buf[0, i:i + len(x)] += x * g * (1 - max(0, pan)); buf[1, i:i + len(x)] += x * g * (1 + min(0, pan))
# ---- musik: 100 BPM, pad + pluck + bas halus; masuk perlahan, keluar bersih
def pad(ms, d):
    n = T(d); t = np.arange(n) / SR; x = np.zeros(n)
    for m in ms:
        for det in (-0.05, 0.05): x += np.sin(2 * np.pi * mf(m + det) * t) + 0.15 * np.sin(2 * np.pi * 3 * mf(m + det) * t)
    return lp(x, 2200) * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 1.0) * 0.07
def pluck(m, d=0.5):
    n = T(d); t = np.arange(n) / SR; f = mf(m)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 30)) * np.exp(-t * 7) * env(n, 0.003, 0.05)
BEAT = 60 / 80; CH = [([48, 55, 63], 36, [67, 70, 75]), ([44, 51, 60], 32, [63, 68, 72]), ([46, 53, 62], 34, [65, 70, 74]), ([43, 50, 58], 31, [62, 67, 70])]
t = 0.0; bar = 0
while t < DUR - 0.5:
    ms, bs, arp = CH[bar % 4]; d = 4 * BEAT; put(MUS, pad(ms, d + 0.6), t)
    for k in range(8):
        tk = t + k * BEAT / 2
        if tk < DUR - 1.2 and (k % 2 == 0 or t > 12): put(MUS, pluck(arp[k % 3] + (12 if (k % 4 == 3 or (tk > 9999 and k % 2 == 1)) else 0)), tk, (0.10 if k % 2 == 0 else 0.07) * (1.35 if tk > 9999 else 1.0), -0.25 if k % 2 else 0.25)
    if bar % 2 == 0: put(MUS, sine(mf(bs), T(1.7)) * env(T(1.7), 0.05, 0.6), t, 0.10)
    t += d; bar += 1
# ---- efek
def whoosh(d, up=True, lo=250, hi=3500):
    n = T(d); x = rng.standard_normal(n); tt = np.linspace(0, 1, n); fc = lo * (hi / lo) ** (tt if up else 1 - tt); out = np.zeros(n)
    for i in range(0, n, 480):
        sg = x[i:i + 480]; f = float(fc[min(i, n - 1)])
        if len(sg) > 20: out[i:i + 480] = bp(sg, max(80, f * 0.6), min(SR / 2 - 100, f * 1.4), 1)
    return out * np.sin(np.pi * tt) ** 1.5
def tik(f=2200, d=0.03): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 120) * env(n, 0.001, 0.01)
def pop(f=520, d=0.12): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * f * (1 + 0.5 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 26) * env(n, 0.002, 0.03)
def thump(d=0.28): n = T(d); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 64 * (1 + 0.6 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) + lp(rng.standard_normal(n), 400) * np.exp(-tt * 40) * 0.5) * env(n, 0.002, 0.06)
def tone(f, d=0.5): n = T(d); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 6) * env(n, 0.004, 0.08)
def chime(ms, d=0.9):
    out = np.zeros(T(d + 0.8))
    for i, m in enumerate(ms): x = tone(mf(m), d); j = T(0.07 * i); out[j:j + len(x)] += x[:len(out) - j]
    return out
def fx(name, x, t0, g=1.0, pan=0.0): EV.append({'t': round(t0, 3), 'sfx': name}); put(FX, x, t0, g, pan)
def bump(g=1.0):                                     # benturan lembut kaki-meja kayu: tok rendah teredam
    n = T(0.2); tt = np.arange(n) / SR
    body = np.sin(2 * np.pi * 120 * (1 + 0.4 * np.exp(-tt * 38)) * tt) * np.exp(-tt * 24)
    tick = lp(bp(rng.standard_normal(n), 400, 2200, 2), 2200) * np.exp(-tt * 60) * 0.3
    return (body + tick) * env(n, 0.001, 0.05) * g
def glint(m=84): return chime([m, m + 7], 0.9)
def pulse(d=0.5, f=620):
    n = T(d); tt = np.linspace(0, 1, n); ph = 2 * np.pi * np.cumsum(f * (1 + 0.25 * np.sin(2 * np.pi * 2 * tt))) / SR
    return np.sin(ph) * np.sin(np.pi * tt) ** 2



# ---- jalur tambahan: ambience warung tipis (derau terfilter + denting sendok jarang), efek ion lembut, sapuan peralihan
def ion_blip(f=620, d=0.16): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * f * (1 + 0.25 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 22) * env(n, 0.002, 0.04)
def whoosh2(d, up=True):
    n = T(d); x = rng.standard_normal(n); tt = np.linspace(0, 1, n); out = np.zeros(n)
    for i in range(0, n, 480):
        sg = x[i:i + 480]; f = 300 * (6 ** (tt[min(i, n - 1)] if up else 1 - tt[min(i, n - 1)]))
        if len(sg) > 20: out[i:i + 480] = bp(sg, max(80, f * 0.6), min(SR / 2 - 100, f * 1.4), 1)
    return out * np.sin(np.pi * tt) ** 1.5
EV = []
def fx(name, x, t0, g=1.0, pan=0.0): EV.append({'t': round(t0, 3), 'sfx': name}); put(FX, x, t0, g, pan)
# ambience warung: derau cokelat terfilter 150-900 Hz, amplitudo bergelombang pelan; hanya di adegan warung (0-4.7, 39-43.4)
amb = bp(rng.standard_normal(N), 150, 900, 2) * (0.5 + 0.5 * np.convolve(rng.standard_normal(N), np.ones(T(0.5)) / T(0.5), 'same') * 5)
aw = np.zeros(N)
for a0, a1 in ((0, 4.8), (39.0, 43.4)): i0, i1 = T(a0), min(N, T(a1)); aw[i0:i1] = 1
aw = np.convolve(aw, np.ones(T(0.4)) / T(0.4), 'same'); amb = amb / (np.max(np.abs(amb)) + 1e-9) * aw
put(FX, amb * 0.10, 0.0, 1.0); EV.append({'t': 0.0, 'sfx': 'ambience warung tipis (0 - 4,8 dan 39 - 43,4 dtk)'})
def clink(t0): n = T(0.12); tt = np.arange(n) / SR; fx('denting-sendok', np.sin(2 * np.pi * 3100 * tt) * np.exp(-tt * 45) * 0.5, t0, 0.05)
clink(0.35); clink(40.9)
for t0, up in ((4.5, True), (6.1, False), (9.45, True), (11.95, True), (14.35, True), (26.35, False), (30.95, True), (33.85, True), (39.15, False)): fx('peralihan', whoosh2(0.45, up), t0 - 0.05, 0.05)
# ion masuk (adegan membran 14,4 - 26,4): pada saat ion melewati pori; kanal membuka 19,3
fx('kanal-membuka', ion_blip(300, 0.3), 19.45, 0.07)
for k in range(14): fx('ion-masuk', ion_blip(560 + 30 * (k % 4)), 19.3 + 1.4 + 0.55 * k + 0.9, 0.05, 0.0)
fx('sinyal-mulai', ion_blip(900, 0.25), 25.95, 0.06)
for tO, pan in ((36.3, -0.5), (36.5, 0.5)):
    fx('kanal-membuka', ion_blip(300, 0.3), tO + 0.15, 0.05, pan)
    for k in range(7): fx('ion-masuk', ion_blip(560 + 30 * (k % 4)), tO + 1.4 + 0.55 * k + 0.9, 0.035, pan)
# ---- campur: ducking musik/efek di bawah suara; musik turun lagi saat bunyi jantung diperagakan; normalisasi ke -14,4 LUFS (puncak <= -1,4 dBFS)
v_env = np.convolve(np.abs(VOICE), np.ones(T(0.3)) / T(0.3), 'same'); gate = np.clip(v_env / 0.03, 0, 1); gate = np.convolve(gate, np.ones(T(0.25)) / T(0.25), 'same')
tt = np.arange(N) / SR; fade = np.minimum(1, tt / 0.8) * np.clip((DUR - 0.5 - tt) / 1.2, 0, 1)
hd = np.zeros(N)
for c in range(2): MUS[c] = lp(MUS[c], 5200)
mg = 0.42 * (1 - 0.82 * gate) * (1 - 0.7 * hd) * fade; fg = 0.55 * (1 - 0.45 * gate)
V2 = np.vstack([VOICE, VOICE]); M2 = MUS * mg[None, :]; F2 = FX * fg[None, :]; endfade = np.clip((DUR - tt) / 0.04, 0, 1); F2 = F2 * endfade[None, :]; M2 = M2 * endfade[None, :]
mix = V2 + M2 + F2
def lufs(a):
    f = tempfile.mktemp(suffix='.wav'); w = wave.open(f, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1).T * 32767).astype('<i2').tobytes()); w.close()
    m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; os.remove(f)
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1])
L0 = lufs(np.clip(mix, -1, 1)); k = 10 ** ((-13.65 - L0) / 20); print('LUFS mentah', round(L0, 2), 'skalar', round(k, 3), 'puncak', round(float(np.max(np.abs(mix))) * k, 3))
def wr(name, a):
    pcm = (np.clip(a * k, -1, 1).T * 32767).astype('<i2'); wf = wave.open(os.path.join(HERE, name), 'wb'); wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes()); wf.close()
wr('stem-suara.wav', V2); wr('stem-musik.wav', M2); wr('stem-sfx.wav', F2); wr('premix.wav', mix)
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', os.path.join(HERE, 'premix.wav'), '-af', 'alimiter=limit=0.76:attack=3:release=60:level=disabled', os.path.join(HERE, 'mix.wav')], check=True)
json.dump({'durasi_edu': DUR, 'potong_narasi': CUT, 'skalar_normalisasi': round(k, 4), 'catatan': 'Ambience, efek ion, musik: sintesis dari kode, CC0. Narasi asli utuh.', 'peristiwa': sorted(EV, key=lambda e: e['t'])}, open(os.path.join(HERE, 'events.json'), 'w'), indent=1, ensure_ascii=False)
print('selesai', len(EV), 'peristiwa')

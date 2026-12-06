#!/usr/bin/env python3
"""Audio promo "Benar, tapi tadi nebak". Jalur (stem stereo 48 kHz): suara = sumber-asli.wav (Google AI Studio dari pemesan, 24 kHz mono, 34,21 dtk, utuh; hanya resample 24 -> 48 kHz dan fade-out 80 ms; tempo dan nada tidak diubah);
musik = pad lembut + pluck jarang 80 BPM (rendah, ditekan saat bicara dan nyaris hilang pada jeda "Tadi nebak"); efek = bunyi kertas, pena, spidol, post-it di meja (sintesis, disinkronkan dengan animasi).
Semua musik dan efek disintesis dari kode (numpy/scipy), CC0 1.0. Dinormalkan ke sekitar -14,4 LUFS; tanpa outro promo kedua.
Pemakaian: python3 audio/audio_mix.py -> stem-*.wav, premix.wav, mix.wav (40,0 dtk), events.json (butuh numpy, scipy, ffmpeg)."""
import json, os, re, subprocess, tempfile, wave
import numpy as np
from scipy import signal
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); C = json.load(open(os.path.join(HERE, '..', 'cues.json')))
DUR = C['dur']; CUT = C['cut']; N = int(DUR * SR); T = lambda s: int(round(s * SR)); rng = np.random.default_rng(23)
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
# ---- efek meja belajar (disinkronkan dengan scenes.js)
EV = []
def fx(name, x, t0, g=1.0, pan=0.0): EV.append({'t': round(t0, 3), 'sfx': name}); put(FX, x, t0, g, pan)
def scribble(d, lo=1800, hi=6500, rate=17.0):
    n = T(d); x = bp(rng.standard_normal(n), lo, hi, 2); tt = np.arange(n) / SR
    am = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * rate * tt + 0.7 * np.sin(2 * np.pi * 3.1 * tt)))
    return x * am * env(n, 0.04, 0.06)
def slide(d, lo=500, hi=3200):
    n = T(d); x = bp(rng.standard_normal(n), lo, hi, 2); tt = np.linspace(0, 1, n); return x * np.sin(np.pi * tt) ** 1.4
def pat(f=170, d=0.14):
    n = T(d); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * (1 + 0.5 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 34) + lp(rng.standard_normal(n), 1500) * np.exp(-tt * 70) * 0.35) * env(n, 0.001, 0.03)
def tik(f=2400, d=0.03): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 130) * env(n, 0.001, 0.01)
def pop(f=520, d=0.12): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * f * (1 + 0.5 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 26) * env(n, 0.002, 0.03)
def chime(ms, d=0.9):
    out = np.zeros(T(d + 0.8))
    for i, m in enumerate(ms):
        n = T(d); tt = np.arange(n) / SR; x = (np.sin(2 * np.pi * mf(m) * tt) + 0.2 * np.sin(2 * np.pi * 2 * mf(m) * tt)) * np.exp(-tt * 6) * env(n, 0.004, 0.08); j = T(0.07 * i); out[j:j + len(x)] += x[:len(out) - j]
    return out
# room tone sangat tipis (0 - 40 dtk), turun saat jeda "Tadi nebak"
rt = lp(rng.standard_normal(N), 380, 2); rt = rt / (np.max(np.abs(rt)) + 1e-9); put(FX, rt * 0.025, 0.0, 1.0); EV.append({'t': 0.0, 'sfx': 'room tone kos tipis'})
fx('pena-centang', tik(), 0.10, 0.12); fx('pena-centang', scribble(0.16), 0.02, 0.05)
fx('kertas-geser', slide(0.9), 2.2, 0.10, 0.4); fx('kertas-tap', pat(200), 3.2, 0.06, 0.3)
fx('pena-menggantung', tik(1800), 4.55, 0.02)
fx('kertas-geser', slide(0.7), 6.2, 0.08, 0.4)
fx('peralihan-kamera', slide(0.8, 300, 2200), 7.0, 0.07)
fx('tutup-spidol', pop(430, 0.1), 8.35, 0.08, -0.4)
fx('spidol-tulis', scribble(0.9), 9.0, 0.10, 0.3); fx('spidol-tulis', scribble(0.65), 10.05, 0.10, 0.3)
fx('spidol-ketuk', pat(240, 0.1), 11.44, 0.07, 0.3)
fx('spidol-lingkar', scribble(0.75, 1500, 5500, 9.0), 12.7, 0.11, 0.3)
fx('peralihan-kamera', slide(0.9, 300, 2200), 13.5, 0.07)
fx('pena-centang', scribble(0.35), 14.05, 0.06)
fx('kartu-tap', pat(190), 14.92, 0.08, -0.3); fx('kartu-tap', pat(210), 15.02, 0.08, 0.3)
fx('pena-geser', slide(0.45, 800, 3000), 15.7, 0.05); fx('pena-ketuk', tik(1500), 16.9, 0.03)
fx('kertas-geser', slide(0.65), 17.2, 0.08, 0.4)
fx('sorot-kuning', scribble(0.8, 900, 3800, 7.0), 18.65, 0.05, 0.2)
fx('kartu-muncul', pop(600, 0.1), 18.7, 0.05); fx('kartu-geser', slide(0.9, 600, 2600), 19.1, 0.06)
fx('kartu-tap', pat(200), 20.12, 0.07, -0.2)
fx('garis-bawah', scribble(1.0, 1800, 6000, 20.0), 20.2, 0.10, -0.2)
fx('kertas-geser', slide(0.5), 22.9, 0.06, 0.4)
fx('pena-tulis', scribble(1.6, 1800, 6500, 15.0), 23.9, 0.10, -0.2)
fx('pena-coret', scribble(0.3, 2000, 7000, 22.0), 25.8, 0.10, -0.2)
fx('kartu-goyang', pop(380, 0.12), 27.5, 0.04, -0.2)
fx('postit-tempel', pat(150, 0.18), 28.35, 0.12, -0.2); fx('postit-geser', slide(0.35, 900, 3500), 28.0, 0.05, 0.2)
fx('peralihan-iris', slide(0.95, 300, 3500), 31.5, 0.08)
fx('logo-denting', chime([79, 86, 91], 1.1), 33.35, 0.05)
# ---- campur: ducking musik/efek di bawah suara; musik turun lagi saat bunyi jantung diperagakan; normalisasi ke -14,4 LUFS (puncak <= -1,4 dBFS)
v_env = np.convolve(np.abs(VOICE), np.ones(T(0.3)) / T(0.3), 'same'); gate = np.clip(v_env / 0.03, 0, 1); gate = np.convolve(gate, np.ones(T(0.25)) / T(0.25), 'same')
tt = np.arange(N) / SR; fade = np.minimum(1, tt / 0.8) * np.clip((DUR - 0.5 - tt) / 1.2, 0, 1)
hd = np.zeros(N); hd[T(4.2):T(6.0)] = 1.0; hd = np.convolve(hd, np.ones(T(0.3)) / T(0.3), 'same')
for c in range(2): MUS[c] = lp(MUS[c], 5200)
mg = 0.42 * (1 - 0.82 * gate) * (1 - 0.92 * hd) * fade; fg = 0.55 * (1 - 0.45 * gate) * (1 - 0.8 * hd)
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
json.dump({'durasi_edu': DUR, 'potong_narasi': CUT, 'skalar_normalisasi': round(k, 4), 'catatan': 'Efek meja dan musik: sintesis dari kode, CC0. Narasi asli utuh.', 'peristiwa': sorted(EV, key=lambda e: e['t'])}, open(os.path.join(HERE, 'events.json'), 'w'), indent=1, ensure_ascii=False)
print('selesai', len(EV), 'peristiwa')

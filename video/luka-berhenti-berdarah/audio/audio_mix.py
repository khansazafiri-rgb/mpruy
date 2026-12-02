#!/usr/bin/env python3
"""Audio bagian EDUKASI video "Kenapa luka berhenti berdarah?". TIGA JALUR (stem stereo 48 kHz) lalu dicampur:
  1) suara  = sumber-asli.wav (Google AI Studio dari pemesan, 24 kHz mono, 88,29 dtk; seluruhnya naskah edukasi), mulai detik 0. Tempo dan nada TIDAK diubah;
     hanya resample 24 -> 48 kHz (tanpa TTS pengganti, tanpa percepatan). Sesudah narasi (~88,2 dtk) ada ekor senyap sampai EDU_DUR.
  2) musik  = pad hangat + pluck "medical tech" 92 BPM disintesis dari kode (numpy/scipy): rendah dan ingin tahu di awal, sedikit lebih terang saat jalur gatal dan penutup; ditekan saat bicara; keluar bersih.
  3) sfx    = tetes kecil pelan di awal, sapuan lensa, tik label jarang, tik lembut adhesi dan agregasi trombosit, desir halus jaring fibrin, denting "waktu berlalu", tik rangkuman.
              Tanpa bunyi tempur, sirene, atau darah dramatis. Semua hanya AKSEN dan ditekan lebih rendah di bawah suara (istilah IgE, sel mast, histamin, saraf tetap jelas).
Bagian edukasi dinormalkan ke sekitar -14,4 LUFS terintegrasi (sama dengan master outro) SEBELUM ditempel; file gabungan tidak dinormalkan ulang (lihat encode.sh).
Lisensi musik + efek: CC0 1.0 (dibuat dari kode, tanpa sampel/musik pihak ketiga), aman untuk promosi.
Pemakaian: python3 audio/audio_mix.py -> stem-*.wav, premix.wav, mix.wav (91,5 dtk), events.json (butuh numpy, scipy, ffmpeg)."""
import json, os, re, subprocess, tempfile, wave
import numpy as np
from scipy import signal
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); C = json.load(open(os.path.join(HERE, '..', 'cues.json')))
DUR = C['edu_dur']; CUT = C['cut']; N = int(DUR * SR); T = lambda s: int(round(s * SR)); rng = np.random.default_rng(31)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'sumber-asli.wav'), '-f', 'f32le', '-ac', '1', '-ar', '24000', '-'], capture_output=True, check=True).stdout
v24 = np.frombuffer(raw, dtype=np.float32).astype(np.float64)[:int(CUT * 24000)]
v24[-1920:] *= np.linspace(1, 0, 1920)            # fade-out 80 ms di ujung berkas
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
def put_pan(buf, x, t0, g, pans):                     # pan berubah sepanjang efek (pans: array -1..1 sepanjang x)
    i = T(t0)
    if i >= N: return
    x = x[:N - i]; pn = pans[:len(x)]
    buf[0, i:i + len(x)] += x * g * (1 - np.maximum(0, pn)); buf[1, i:i + len(x)] += x * g * (1 + np.minimum(0, pn))
# ---- musik
def pad(ms, d):
    n = T(d); t = np.arange(n) / SR; x = np.zeros(n)
    for m in ms:
        for det in (-0.05, 0.05): x += np.sin(2 * np.pi * mf(m + det) * t) + 0.15 * np.sin(2 * np.pi * 3 * mf(m + det) * t)
    return lp(x, 2200) * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 1.0) * 0.07
def pluck(m, d=0.5):
    n = T(d); t = np.arange(n) / SR; f = mf(m)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 30)) * np.exp(-t * 7) * env(n, 0.003, 0.05)
BEAT = 60 / 92; CH = [([48, 55, 63], 36, [67, 70, 75]), ([44, 51, 60], 32, [63, 68, 72]), ([46, 53, 62], 34, [65, 70, 74]), ([43, 50, 58], 31, [62, 67, 70])]
t = 0.0; bar = 0
while t < DUR - 0.5:
    ms, bs, arp = CH[bar % 4]; d = 4 * BEAT; put(MUS, pad(ms, d + 0.6), t)
    for k in range(8):
        tk = t + k * BEAT / 2; bright = 39 < tk < 55 or tk > 84
        if tk < DUR - 1.3 and (k % 2 == 0 or t > 7): put(MUS, pluck(arp[k % 3] + (12 if (k % 4 == 3 or (bright and k % 2 == 1)) else 0)), tk, (0.10 if k % 2 == 0 else 0.07) * (1.3 if bright else 1.0), -0.25 if k % 2 else 0.25)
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
def blip(f=760, d=0.12): n = T(d); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 22) * env(n, 0.003, 0.03)
def tone(f, d=0.5): n = T(d); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 6) * env(n, 0.004, 0.08)
def chime(ms, d=0.9):
    out = np.zeros(T(d + 0.8))
    for i, m in enumerate(ms): x = tone(mf(m), d); j = T(0.07 * i); out[j:j + len(x)] += x[:len(out) - j]
    return out
def buzz(d, f0=470, wob=9, depth=0.35):               # dengung sayap nyamuk: gergaji ber-vibrato + modulasi amplitudo, disaring agar tipis
    n = T(d); tt = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f0 * (1 + 0.04 * np.sin(2 * np.pi * wob * tt))) / SR
    x = signal.sawtooth(ph) * 0.6 + np.sin(2 * ph) * 0.2
    x = bp(x, 300, 3200, 2) * (1 + depth * np.sin(2 * np.pi * 31 * tt))
    return x * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7
def scratch(d=1.1):                                    # gesekan kuku di kulit: derau tersaring bermodulasi
    n = T(d); tt = np.arange(n) / SR; x = bp(rng.standard_normal(n), 1500, 6500, 2) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 6.5 * tt)))
    return x * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.2
def sparkle(d=0.5): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * 1760 * tt * (1 + 0.5 * np.exp(-tt * 20))) * np.exp(-tt * 18) * env(n, 0.002, 0.04)
def fx(name, x, t0, g=1.0, pan=0.0): EV.append({'t': round(t0, 3), 'sfx': name}); put(FX, x, t0, g, pan)
# efek lembut (aksen saja): tetes pelan di awal, lensa, tik label, cedera, penyempitan, adhesi, agregasi, molekul, fibrin, pemulihan, fibrinolisis, rangkuman
def drip(f=620, d=0.16): n = T(d); tt = np.arange(n) / SR; return np.sin(2 * np.pi * f * (1 + 0.6 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 22) * env(n, 0.002, 0.04)
def shimmer(d=4.0, f0=900, f1=2600):                    # desir halus saat jaring fibrin terbentuk
    n = T(d); tt = np.linspace(0, 1, n); x = bp(rng.standard_normal(n), f0, f1, 2) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 5 * tt * d / 4))); return x * np.sin(np.pi * tt) ** 1.4
fx('tetes-darah-kecil', drip(540, 0.2), 0.55, 0.05)
fx('lensa-ke-penampang', whoosh(0.8, True, 250, 2800), 5.3, 0.07); fx('lensa-denting', chime([76, 81], 0.8), 5.75, 0.05)
for t0, f in ((7.7, 1800), (14.5, 1900), (18.5, 1700), (22.3, 2000), (24.7, 1800), (32.9, 1900), (38.96, 2000), (49.6, 1800), (55.5, 1900), (59.4, 1800), (64.5, 1900), (67.4, 1800), (74.0, 1900), (81.5, 2000), (88.55, 1800)): fx('judul', tik(f), t0, 0.12)
fx('dinding-terluka', blip(300, 0.3), 14.9, 0.06); fx('penyempitan', blip(240, 0.6), 18.7, 0.06)
for i, t0 in enumerate((26.1, 26.7, 27.3, 27.9, 28.5)): fx('adhesi-trombosit', blip(700 + 40 * i, 0.12), t0, 0.04, -0.2 + 0.1 * i)
for i in range(14): fx('agregasi', tik(1500 + 90 * (i % 4), 0.04), 31.2 + i * 0.28, 0.035, -0.3 + 0.12 * (i % 6))
fx('jembatan-fibrinogen', blip(980, 0.14), 34.9, 0.05)
fx('lensa-molekul', whoosh(0.7, True, 250, 2400), 41.2, 0.06); fx('faktor-aktif', chime([72, 76], 0.7), 42.8, 0.05); fx('trombin', blip(520, 0.2), 43.55, 0.05)
for i in range(6): fx('fibrinogen-jadi-fibrin', tik(1200 + 120 * i, 0.05), 44.75 + i * 0.42, 0.05)
fx('lensa-keluar-molekul', whoosh(0.7, False, 250, 2400), 48.0, 0.06)
sh = shimmer(4.6); put(FX, sh, 48.6, 0.025); EV.append({'t': 48.6, 'sfx': 'jaring-fibrin-terbentuk'})
fx('waktu-berlalu', chime([72, 79, 84], 1.2), 54.2, 0.07); fx('dinding-pulih', blip(380, 0.5), 56.6, 0.05)
for i in range(5): fx('plasmin', tik(1000 + 150 * i, 0.06), 60.3 + i * 0.5, 0.04)
fx('lensa-ke-jari', whoosh(0.7, False, 300, 2600), 62.2, 0.06); fx('jari-pulih', chime([79, 84], 1.0), 63.3, 0.04); fx('lensa-kembali', whoosh(0.7, True, 300, 2600), 64.0, 0.05)
for tb in (74.0, 81.5): fx('pergantian-model', whoosh(0.5, True, 400, 2200), tb - 0.1, 0.04)
for i in range(8): fx('bekuan-tumbuh', blip(200 + 12 * i, 0.5), 83.4 + i * 0.5, 0.03)
fx('lensa-penutup', whoosh(0.7, False, 250, 2800), 87.9, 0.06)
for t0 in (88.65, 89.3, 89.95, 90.6): fx('rangkaian', blip(840, 0.12), t0, 0.06)
fx('penutup-denting', chime([79, 84], 1.0), 90.7, 0.045)
# ---- campur: ducking musik/efek di bawah suara; musik keluar bersih; normalisasi ke -14,4 LUFS
v_env = np.convolve(np.abs(VOICE), np.ones(T(0.3)) / T(0.3), 'same'); gate = np.clip(v_env / 0.03, 0, 1); gate = np.convolve(gate, np.ones(T(0.25)) / T(0.25), 'same')
tt = np.arange(N) / SR; fade = np.minimum(1, tt / 0.8) * np.minimum(1, np.clip((DUR - 0.15 - tt) / 1.6, 0, 1))
for c in range(2): MUS[c] = lp(MUS[c], 6500)
mg = 0.50 * (1 - 0.82 * gate) * fade; fg = 0.55 * (1 - 0.35 * gate)
tail = np.clip((tt - CUT) / 0.5, 0, 1); mg = mg * (1 + 0.35 * tail)       # ekor rangkuman tanpa suara: musik sedikit naik
V2 = np.vstack([VOICE, VOICE]); M2 = MUS * mg[None, :]; F2 = FX * fg[None, :]
endfade = np.clip((DUR - tt) / 0.05, 0, 1); F2 = F2 * endfade[None, :]
mix = V2 + M2 + F2
def lufs(a):
    f = tempfile.mktemp(suffix='.wav'); w = wave.open(f, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1).T * 32767).astype('<i2').tobytes()); w.close()
    m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; os.remove(f)
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1])
L0 = lufs(np.clip(mix, -1, 1)); k = 10 ** ((-14.3 - L0) / 20); print('LUFS mentah', round(L0, 2), 'skalar', round(k, 3), 'puncak', round(float(np.max(np.abs(mix))) * k, 3))
def wr(name, a):
    pcm = (np.clip(a * k, -1, 1).T * 32767).astype('<i2'); wf = wave.open(os.path.join(HERE, name), 'wb'); wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes()); wf.close()
wr('stem-suara.wav', V2); wr('stem-musik.wav', M2); wr('stem-sfx.wav', F2); wr('premix.wav', mix)
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', os.path.join(HERE, 'premix.wav'), '-af', 'alimiter=limit=0.85:attack=3:release=80:level=disabled', os.path.join(HERE, 'mix.wav')], check=True)
json.dump({'durasi_edu': DUR, 'potong_narasi': CUT, 'skalar_normalisasi': round(k, 4), 'sfx': sorted(EV, key=lambda e: e['t'])}, open(os.path.join(HERE, 'events.json'), 'w'), indent=1, ensure_ascii=False)
print('selesai', len(EV), 'efek')

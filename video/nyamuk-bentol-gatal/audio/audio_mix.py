#!/usr/bin/env python3
"""Audio bagian EDUKASI video "Nyamuk, bentol, dan gatal". TIGA JALUR (stem stereo 48 kHz) lalu dicampur:
  1) suara  = sumber-asli.wav (Google AI Studio dari pemesan, 24 kHz mono, 77,53 dtk; seluruhnya naskah edukasi), mulai detik 0. Tempo dan nada TIDAK diubah;
     hanya resample 24 -> 48 kHz (tanpa TTS pengganti, tanpa percepatan). Sesudah narasi (77,26 dtk) ada ekor senyap sampai EDU_DUR.
  2) musik  = pad hangat + pluck "medical tech" 92 BPM disintesis dari kode (numpy/scipy): rendah dan ingin tahu di awal, sedikit lebih terang saat jalur gatal dan penutup; ditekan saat bicara; keluar bersih.
  3) sfx    = dengung nyamuk SINGKAT di awal (0 - 1,6 dtk; + dua dengung sangat pelan saat mendarat/terbang pergi di penampang), sapuan lensa, tik label jarang, denting lembut granula,
              blip pulsa saraf, denting "waktu berlalu", gesekan garukan, tik rangkaian penutup. Semua hanya AKSEN dan ditekan lebih rendah di bawah suara (istilah IgE, sel mast, histamin, saraf tetap jelas).
Bagian edukasi dinormalkan ke sekitar -14,4 LUFS terintegrasi (sama dengan master outro) SEBELUM ditempel; file gabungan tidak dinormalkan ulang (lihat encode.sh).
Lisensi musik + efek: CC0 1.0 (dibuat dari kode, tanpa sampel/musik pihak ketiga), aman untuk promosi.
Pemakaian: python3 audio/audio_mix.py -> stem-*.wav, premix.wav, mix.wav (78,0 dtk), events.json (butuh numpy, scipy, ffmpeg)."""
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
        tk = t + k * BEAT / 2; bright = 42 < tk < 52 or tk > 70.5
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
# dengung nyamuk di awal (frame 0 - 1,6 dtk): bergerak ke kanan lalu menjauh
bz = buzz(1.7, 520, 8, 0.4); put_pan(FX, bz, 0.0, 0.16 * 1.0, np.linspace(-0.2, 0.85, len(bz))); EV.append({'t': 0.0, 'sfx': 'dengung-nyamuk-awal'})
fx('lensa-ke-penampang', whoosh(0.8, True, 250, 2800), 5.3, 0.07); fx('lensa-denting', chime([76, 81], 0.8), 5.75, 0.05)
for t0, f in ((6.85, 1800), (11.6, 1900), (13.5, 1800), (15.05, 2000), (16.85, 1900), (20.2, 1700), (23.95, 1800), (25.9, 1900), (29.4, 2000), (36.3, 1800), (37.95, 1900), (42.1, 1800), (46.0, 2000), (52.4, 1900), (62.5, 1800), (66.35, 1900)): fx('judul', tik(f), t0, 0.12)
fx('putar-balik', whoosh(0.6, False, 400, 3000), 10.95, 0.06)
bz2 = buzz(0.9, 440, 6, 0.3); put_pan(FX, bz2, 11.0, 0.035, np.linspace(0.7, 0.0, len(bz2))); EV.append({'t': 11.0, 'sfx': 'dengung-mendarat-sangat-pelan'})
bz3 = buzz(1.4, 500, 8, 0.3); put_pan(FX, bz3, 19.8, 0.035, np.linspace(0.0, 0.9, len(bz3))); EV.append({'t': 19.8, 'sfx': 'dengung-terbang-pergi-sangat-pelan'})
fx('saliva-masuk', blip(520, 0.2), 15.3, 0.05); fx('zat-asing', chime([70, 74], 0.8), 20.4, 0.04)
fx('lensa-sel-mast', whoosh(0.9, True, 250, 2400), 27.2, 0.07)
for i in range(9): fx('granula', sparkle(0.4), 32.8 + i * 0.28 + (i % 3) * 0.03, 0.035, -0.3 + 0.15 * (i % 5))
fx('lensa-keluar-sel', whoosh(0.9, False, 250, 2400), 35.1, 0.06)
fx('pembuluh-melebar', blip(300, 0.5), 36.6, 0.07); fx('cairan-keluar', blip(660, 0.14), 38.4, 0.05); fx('bentol-terbentuk', blip(420, 0.3), 40.0, 0.06)
fx('lensa-ke-lengan', whoosh(0.7, False, 300, 2600), 40.5, 0.06); fx('lensa-kembali', whoosh(0.7, True, 300, 2600), 41.9, 0.06)
for i in range(7): fx('pulsa-saraf', blip(980, 0.1), 44.55 + i * 0.34, 0.03, 0.2)
for i in range(5): fx('pulsa-sinyal-ke-otak', blip(1240, 0.1), 46.1 + i * 0.5, 0.03, -0.2)
fx('lensa-ke-raka', whoosh(0.7, False, 250, 2800), 48.3, 0.06)
fx('waktu-berlalu', chime([72, 79, 84], 1.2), 51.2, 0.07)
fx('garukan', scratch(1.1), 66.4, 0.05, 0.15)
fx('lensa-penutup', whoosh(0.7, False, 250, 2800), 70.3, 0.06)
for t0 in (73.1, 74.2, 75.4, 76.55): fx('rangkaian', blip(840, 0.12), t0, 0.06)
fx('penutup-denting', chime([79, 84], 1.0), 76.9, 0.045)
# ---- campur: ducking musik/efek di bawah suara; musik keluar bersih; normalisasi ke -14,4 LUFS
v_env = np.convolve(np.abs(VOICE), np.ones(T(0.3)) / T(0.3), 'same'); gate = np.clip(v_env / 0.03, 0, 1); gate = np.convolve(gate, np.ones(T(0.25)) / T(0.25), 'same')
tt = np.arange(N) / SR; fade = np.minimum(1, tt / 0.8) * np.minimum(1, np.clip((DUR - 0.15 - tt) / 1.6, 0, 1))
for c in range(2): MUS[c] = lp(MUS[c], 6500)
mg = 0.50 * (1 - 0.82 * gate) * fade; fg = 0.55 * (1 - 0.35 * gate)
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

"""Audio sementara sampel 10 dtk: musik, klik, denting bayangan, hentakan 'LARI', tawa, desir.
Semua disintesis (tanpa aset luar). Output 48 kHz stereo."""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, sys
SR = 48000; DUR = 10.0; N = int(SR * DUR)
rng = np.random.default_rng(7)
fr = lambda f: f / 30.0  # frame -> detik
mus = np.zeros(N); sfx = np.zeros(N)

def add(buf, sig, t, gain=1.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i < N: buf[i:j] += gain * sig[: j - i]

def pluck(freq, dur=1.6, bright=0.5):
    n = int(dur * SR); L = int(SR / freq)
    x = np.zeros(n); x[:L] = rng.uniform(-1, 1, L) * np.hanning(L)
    x[:L] = sg.lfilter([bright, 1 - bright], [1], x[:L])
    a = np.zeros(L + 2); a[0] = 1; a[L] = -0.498; a[L + 1] = -0.498
    y = sg.lfilter([1], a, x)
    return y * np.exp(-np.arange(n) / SR * 1.8)

def env(n, a=0.005, r=0.1):
    e = np.ones(n); ai = int(a * SR); ri = int(r * SR)
    e[:ai] = np.linspace(0, 1, ai); e[-ri:] *= np.linspace(1, 0, ri); return e

# --- musik: guzheng pentatonik + bas lembut ---
scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25]  # D mayor pentatonik
pattern = [0, 2, 4, 5, 4, 2, 3, 1]
def phrase(t0, t1, step=0.3, gain=0.22, octave=1.0):
    t, k = t0, 0
    while t < t1:
        add(mus, pluck(scale[pattern[k % 8]] * octave), t, gain * (1 if k % 4 == 0 else 0.7)); t += step; k += 1
    for tb in np.arange(t0, t1, step * 4):
        add(mus, pluck(73.42 * (1.5 if int((tb - t0) / (step * 4)) % 2 else 1), 2.0, 0.2), tb, gain * 1.2)
phrase(0.0, fr(136), 0.3)
phrase(fr(176), fr(222), 0.22, 0.16)
phrase(fr(224), 10.0, 0.34, 0.15, 0.5)
# musik berhenti tepat sebelum "LARI!" (frame 141)
cut = int(fr(138) * SR); mus[cut:cut + int(0.05 * SR)] *= np.linspace(1, 0, int(0.05 * SR)); mus[cut + int(0.05*SR): int(fr(176) * SR)] = 0

# --- klik bola terpasang (frame 40) ---
t = np.arange(int(0.08 * SR)) / SR
click = (np.sin(2*np.pi*2900*t) + 0.6*np.sin(2*np.pi*4700*t)) * np.exp(-t * 90) + rng.normal(0, 1, len(t)) * np.exp(-t * 400) * 0.4
add(sfx, click, fr(40), 0.5)

# --- denting (bola menyentuh katak) ---
def ding(dur=1.8):
    t = np.arange(int(dur * SR)) / SR
    parts = [(1046, 1.0, 3), (2093 * 1.003, 0.5, 5), (3140, 0.25, 8), (4400, 0.12, 12)]
    return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in parts) * env(len(t), 0.002, 0.2)
def reverb(x, wet=0.5, length=1.6):
    ir = rng.normal(0, 1, int(length * SR)) * np.exp(-np.arange(int(length * SR)) / SR * 4)
    return x + wet * sg.fftconvolve(x, ir)[: len(x)] * 0.02
# bayangan: whoosh lembut + denting bergaung (frame 132)
nlen = int(0.45 * SR); w = rng.normal(0, 1, nlen)
b, a = sg.butter(2, [600 / (SR/2), 3000 / (SR/2)], 'band'); w = sg.lfilter(b, a, w) * np.sin(np.linspace(0, np.pi, nlen))
add(sfx, w, fr(120), 0.18)
add(sfx, reverb(np.concatenate([ding(), np.zeros(SR)]), 0.9), fr(132), 0.22)

# --- hentakan "LARI!" (frame 141) ---
t = np.arange(int(0.9 * SR)) / SR
boom = np.sin(2*np.pi*(55 + 60*np.exp(-t*25))*t) * np.exp(-t * 5) + rng.normal(0,1,len(t))*np.exp(-t*60)*0.3
add(sfx, boom, fr(141), 0.75)

# --- tawa berlapis (Kaisar dulu, lalu penjaga) ---
def formant(x, f, bw):
    r = np.exp(-np.pi * bw / SR); th = 2 * np.pi * f / SR
    return sg.lfilter([1 - r], [1, -2 * r * np.cos(th), r * r], x)
def laugh(f0, n_syl, rate=5.2, vowel=(750, 1200, 2500)):
    out = []
    for k in range(n_syl):
        d = 0.12 + rng.uniform(-0.015, 0.02); n = int(d * SR)
        f = f0 * (1 - 0.04 * k) * (1 + 0.08 * np.linspace(1, -1, n)) * (1 + rng.normal(0, 0.01))
        ph = np.cumsum(f / SR); src = 2 * (ph % 1) - 1
        src = src * np.sin(np.linspace(0, np.pi, n)) ** 0.7
        h = rng.normal(0, 1, n) * np.exp(-np.linspace(0, 8, n)) * 0.6  # 'h'
        s = h + src
        v = formant(s, vowel[0], 90) + 0.6 * formant(s, vowel[1], 110) + 0.25 * formant(s, vowel[2], 160)
        out += [v, np.zeros(int((1 / rate - d) * SR))]
    y = np.concatenate(out); return y / (np.abs(y).max() + 1e-9) * np.linspace(1, 0.55, len(y))
add(sfx, laugh(125, 9, 5.0), fr(172), 0.55)
add(sfx, laugh(205, 7, 5.6, (700, 1250, 2700)), fr(178), 0.38)
add(sfx, laugh(240, 7, 6.0, (800, 1350, 2800)), fr(181), 0.34)
# tawa reda saat masuk S03
fade_i, fade_j = int(fr(212) * SR), int(fr(228) * SR); sfx[fade_i:fade_j] *= np.linspace(1, 0, fade_j - fade_i); sfx[fade_j:] = 0

# --- desir saat kamera turun ke katak (S03) ---
nlen = int(1.0 * SR); w = rng.normal(0, 1, nlen)
b, a = sg.butter(2, [300 / (SR/2), 1800 / (SR/2)], 'band'); w = sg.lfilter(b, a, w) * np.sin(np.linspace(0, np.pi, nlen)) ** 2
add(sfx, w, fr(266), 0.2)

mix = mus * 0.9 + sfx
mix[-int(0.3*SR):] *= np.linspace(1, 0, int(0.3*SR))
# stereo sedikit lebar
d = int(0.004 * SR)
L = mix + 0.15 * np.roll(mus, d); R = mix + 0.15 * np.roll(mus, -d)
st = np.stack([L, R], 1); st /= np.abs(st).max() / 0.89
wf.write(sys.argv[1], SR, (st * 32767).astype(np.int16))
print('ok', st.shape)

# Son Düdük'ün gol sesleri (Bahtiyar, 30 Aralık: "gollerin sesleri çok cılız"). Üç katman: güçlü vuruş, golün kendi sesi, file; üstüne iki ayrı kayıttan geniş stadyum patlaması.
# kaossec.py'den SONRA çalışır, xv (ham seçim /golham) ile xt10, xt11'in üstüne yazar: python golses.py <gol klasörü>. Tarifler gol.txt
import sys, os, glob, wave, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from listele import listele
B = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(os.path.dirname(os.path.dirname(B)), 'assets', 'ses'); H = os.path.join(B, 'golham'); G = sys.argv[1]
os.makedirs(H, exist_ok=True)
for i in range(18):
    if not os.path.exists(f'{H}/xv{i:02d}.m4a'): shutil.copy(f'{C}/xv{i:02d}.m4a', H)
bas = lambda y, e=.12: y[max(0, int(np.argmax(zarf(y) > e * zarf(y).max())) - 200):]
def seviye(y): e = np.sqrt(uniform_filter1d(y ** 2, int(.4 * SR))); return e
def sik(y, esik, oran, hiz=.012):  # sıkıştırma: gövde yükselir, tepe aynı kalır
    e = maximum_filter1d(np.abs(y), int(hiz * SR)); e = uniform_filter1d(e, int(hiz * SR)) + 1e-9; k = np.minimum(1, (esik / e) ** (1 - 1 / oran)); return y * k
def sinir(y, t=.86):  # iki kulakta ortak tepe sınırlayıcı
    m = np.abs(y).max(0) if y.ndim > 1 else np.abs(y); e = maximum_filter1d(m, 265); return np.clip(y * uniform_filter1d(np.minimum(1, t / (e + 1e-9)), 265), -.95, .95)
def ayarla(y, hedef):
    for _ in range(4): y = sinir(y * 10 ** ((hedef - lufs(y if y.ndim == 1 else y.mean(0))) / 20))
    return y
def yaz(ad, y, hiz):
    y = np.atleast_2d(y)
    for q in glob.glob(f'{C}/{ad}.*'): os.remove(q)
    p = f'{C}/{ad}.wav'
    with wave.open(p, 'wb') as w: w.setnchannels(len(y)); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', p, '-c:a', 'aac', '-b:a', hiz, p[:-3] + 'm4a'], check=True); os.remove(p)
    print(ad, round(y.shape[1] / SR, 2), 'sn', round(lufs(y.mean(0)), 1), 'LUFS')
def vurus(f):  # en güçlü tek vuruş
    y = oku(f); e = zarf(y); i = int(np.argmax(e)); y = y[max(0, i - int(.02 * SR)):][:int(.5 * SR)].copy(); y[:200] *= np.linspace(0, 1, 200); n = int(.35 * SR); y[-n:] *= np.linspace(1, 0, n) ** 2
    d = sosfilt(butter(2, [70, 260], 'bp', fs=SR, output='sos'), y); y = y / np.abs(y).max() + 1.2 * d / np.abs(d).max(); return y / np.abs(y).max()
tok = lambda f: (lambda y: np.sum(sosfilt(butter(2, 350, 'lp', fs=SR, output='sos'), y) ** 2) / np.sum(y ** 2))(vurus(f))
V = sorted(glob.glob(f'{G}/v[12]_*.wav'), key=tok, reverse=True)[:3]; F = sorted(glob.glob(f'{G}/f1_*.wav'), key=lambda f: -lufs(oku(f)))[:2]
YUMUSAK = {5, 7, 14, 16, 17}
for i in range(18):
    y = oku(f'{H}/xv{i:02d}.m4a'); y = y / np.abs(y).max(); e = zarf(y); a = int(np.argmax(e > .35 * e.max())); v = vurus(V[i % len(V)]) * (.45 if i in YUMUSAK else .95); z = np.zeros(max(len(y), a + int(1.25 * SR))); z[:len(y)] += y; z[a:a + len(v)] += v[:len(z) - a]
    f = bas(oku(F[i % len(F)]), .3); f = f[:int(.8 * SR)].copy() / np.abs(f).max(); f[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR)); q = a + int(.33 * SR); m = min(len(f), len(z) - q); z[q:q + m] += f[:m] * (.3 if i in YUMUSAK else .5)
    n = int(.25 * SR); z[-n:] *= np.linspace(1, 0, n); yaz(f'xv{i:02d}', ayarla(sik(z, .22, 3), -15 if i in YUMUSAK else -13.5), '96k')
def patla(f, sn):  # tezahüratın en yoğun yeri, vuruş gibi girer
    y = sosfilt(butter(2, 110, 'hp', fs=SR, output='sos'), oku(f)); e = seviye(y); n = int(sn * SR); s = np.cumsum(e); i = int(np.argmax(s[n:] - s[:-n])) if len(y) > n else 0; return y[i:i + n] / (e[i:i + n].mean() + 1e-9)
def guclu(f): e = seviye(patla(f, 4.6)); return e[SR // 3:-SR // 3].min() / e.max()  # kesintisiz kalabalık
R = sorted(glob.glob(f'{G}/r?_*.wav'), key=guclu, reverse=True); A = sorted(glob.glob(f'{G}/a1_*.wav'), key=guclu, reverse=True); print([(os.path.basename(f), round(float(guclu(f)), 2)) for f in R + A])
def tribun(ad, x, y, sn, hedef):
    L, S = patla(x, sn), patla(y, sn); n = min(len(L), len(S)); L, S = L[:n], S[:n]; t = np.arange(n) / SR
    zrf = np.minimum(1, t / .12) * np.where(t < 1.8, 1, np.maximum(0, 1 - .45 * (t - 1.8) / (sn - 1.8))) * np.clip((sn - t) / 1.5, 0, 1); z = np.stack([L + .35 * S, S + .35 * L]) * zrf
    z = z / np.abs(z).max(); k = sik(np.abs(z).max(0), .25, 3.5, .03) / (np.abs(z).max(0) + 1e-9); yaz(ad, ayarla(z * k, hedef), '128k')
for ad, a, b in (('xt10', 0, 1), ('xt10_2', 2, 3), ('xt10_3', 4, 5)): tribun(ad, R[a], R[b], 5, -13)
tribun('xt11', A[0], A[1], 3.2, -16)
listele()

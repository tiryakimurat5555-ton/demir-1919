# Kıyamet Meydanı'nın döngüleri, arena ortamları, yükselen hazırlık uyarıları, parry çınlaması ve yandan gelen sesleri. Tek vuruşları kaossec.py seçer; sonra:
# python kiyametses.py <qm+qt klasörü> <qa klasörü>
# Hazırlık uyarısı (qu): doruğu tam 2,00 saniyededir, src/ses/arena.js onu 2 / kalan hızında çalar. Dört biçim kulakla ayrılır: orta sabit perde, alçak yükselen perde ve gümbürtü, yüksek inen perde ve ıslık, hava çok hızlı titreyen perde ve cızırtı.
import sys, os, glob, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
B = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(os.path.dirname(os.path.dirname(B)), 'assets', 'ses'); N = 6 * SR
def yaz(ad, y, hiz, ek=()):
    y = np.asarray(y); kanal = 1 if y.ndim == 1 else y.shape[1]
    for f in glob.glob(os.path.join(C, ad + '.*')): os.remove(f)
    p = os.path.join(C, ad + '.wav')
    with wave.open(p, 'wb') as w: w.setnchannels(kanal); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -.95, .95) * 32767).astype('<i2').tobytes())
    if hiz: subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', p, '-c:a', 'aac', '-b:a', hiz, *ek, p[:-3] + 'm4a'], check=True); os.remove(p)
def tepe(y, t): e = maximum_filter1d(np.abs(y), 441); return y * uniform_filter1d(np.minimum(1, t / (e + 1e-9)), 441)
def durgun(y):
    n = SR // 5; F = np.array([np.abs(np.fft.rfft(y[i:i + n * 2] * np.hanning(n * 2)))[4:1200] for i in range(0, len(y) - 2 * n, n)]) + 1e-6; g = np.log(np.sqrt((F ** 2).sum(1))); F /= np.linalg.norm(F, axis=1, keepdims=True); o = F.mean(0); o /= np.linalg.norm(o)
    return float(g.std() * 1.2 + 1 - (F @ o).mean())
def yanlar(ad, y, hiz):
    g = int(.0004 * SR); uz = sosfilt(butter(1, 3500, 'lp', fs=SR, output='sos'), np.concatenate([np.zeros(g), y[:-g]])) * .3
    for ek, (L, R) in {'s': (y * 1.05, uz), 'g': (uz, y * 1.05)}.items(): yaz(ad + ek, np.stack([L, R], 1), hiz)
duzey = lambda y, d: y * 10 ** ((d - lufs(y)) / 20)
if sys.argv[1] != '-':
    for ad in ('qmkalp', 'qmruzgar'):
        V = []
        for f in glob.glob(f'{sys.argv[1]}/{ad}_[0-9]*.wav'):
            y = sosfilt(butter(2, 70, 'hp', fs=SR, output='sos'), oku(f))
            for b in np.arange(0.4, len(y) / SR - 6.05, .4): x = y[int(b * SR):][:N]; V.append((durgun(x), f, round(float(b), 1), x))
        d, f, b, x = min(V, key=lambda v: v[0]); x = duzey(tepe(duzey(x, -20), .55), -20); yaz(ad, x * np.sin(np.pi * np.arange(N) / N), '96k'); print(ad, os.path.basename(f), b, round(d, 3))
    n = 2 * SR; m = int(2.12 * SR); t = np.arange(m) / SR; u = np.minimum(1, t / 2)
    for ad in ('orta', 'alcak', 'yuksek', 'hava'):
        # Doku: denemelerin en dolu iki saniyesi, yükselen zarfla
        V = []
        for f in glob.glob(f'{sys.argv[1]}/qt{ad}_[0-9]*.wav'):
            y = sosfilt(butter(2, 90, 'hp', fs=SR, output='sos'), oku(f))
            for b in np.arange(0, len(y) / SR - 2.2, .1): x = y[int(b * SR):][:m]; e = np.sqrt(uniform_filter1d(x ** 2, SR // 5) + 1e-12); V.append((float(np.log(e).std()), f, float(b), x))
        d, f, b, x = min(V, key=lambda v: v[0]); x = x / np.sqrt(uniform_filter1d(x ** 2, SR // 4) + 1e-6); x = tepe(x, 2.5) * .12
        fr = {'orta': 520 + 0 * u, 'alcak': 300 * (700 / 300) ** u, 'yuksek': 950 * (350 / 950) ** u, 'hava': 1150 + 0 * u}[ad]
        q = 2 * np.pi * np.cumsum(fr) / SR; ton = np.sin(q) + .4 * np.sin(2 * q) + .2 * np.sin(3 * q)
        # Vuruşlar sıklaşır: saniyede 4'ten 14'e, havada 20'ye
        h = 4 + (16 if ad == 'hava' else 10) * u ** 1.6; faz = np.cumsum(h) / SR; faz = faz - faz[n - 1]; vur = np.exp(-(faz % 1) * 4)
        y = (x * 1.5 + ton * vur * .22) * (.08 + .92 * u ** 2.2); y[:400] *= np.linspace(0, 1, 400); y[n:] *= np.linspace(1, 0, m - n) ** 2; y = tepe(duzey(y, -19), .75); print('qu' + ad, os.path.basename(f), round(b, 1), round(float(np.abs(y).max()), 2))
        yaz('qu' + ad, y, '96k'); yanlar('qu' + ad, y, '96k')
    t = np.arange(int(.09 * SR)) / SR; y = (np.sin(2 * np.pi * 2400 * t) + .5 * np.sin(2 * np.pi * 3610 * t) + .25 * np.sin(2 * np.pi * 5200 * t)) * np.exp(-t * 38); y[:60] *= np.linspace(0, 1, 60); y[-300:] *= np.linspace(1, 0, 300); yaz('qgping', y / np.abs(y).max() * .7, None)
if sys.argv[2] != '-':
    for ad in ('sutun', 'ocak', 'sirt', 'duzluk', 'sikilik', 'platform'):
        d, f = min((durgun(oku(f)), f) for f in glob.glob(f'{sys.argv[2]}/qa{ad}_[0-9]*.wav')); y = sosfilt(butter(2, 130, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y = tepe(duzey(y, -32), .13); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2)
        yaz('qa' + ad, duzey(y, -32), '64k', ('-ar', '32000')); print('qa' + ad, os.path.basename(f), round(d, 3))
for a in 'qgzlav qgzasit qgzag qgzcizirti qgzmantar qgztitreme qgadim'.split():
    f = [x for x in glob.glob(os.path.join(C, a + '.*'))]; assert f, a; y = oku(f[0]); yanlar(a, y, '96k' if len(y) > .9 * SR else None)
from listele import listele; listele()

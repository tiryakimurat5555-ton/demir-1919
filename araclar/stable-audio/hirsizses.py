# Hırsız Polis'in döngüleri, ortamları ve yandan gelen uyarıları. Önce toplu.py üretir, tek vuruşları kaossec.py seçer; sonra: python hirsizses.py <döngü klasörü> <ortam klasörü>
# Döngü: denemelerin en durağan 6 saniyesi seçilir; başı ve sonu yarım sinüsle söner, src/ses/surus.js aynı dosyayı yarım boy arayla iki oynatıcıda çalıp kesintisiz duyurur.
import sys, os, glob, wave, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
B = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(os.path.dirname(os.path.dirname(B)), 'assets', 'ses'); N = 6 * SR
def yaz(ad, y, hiz, ek=(), kanal=1):
    for f in glob.glob(os.path.join(C, ad + '.*')): os.remove(f)
    p = os.path.join(C, ad + '.wav')
    with wave.open(p, 'wb') as w: w.setnchannels(kanal); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -.95, .95) * 32767).astype('<i2').tobytes())
    if hiz: subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', p, '-c:a', 'aac', '-b:a', hiz, *ek, p[:-3] + 'm4a'], check=True); os.remove(p)
def tepe(y, t): e = maximum_filter1d(np.abs(y), 441); return y * uniform_filter1d(np.minimum(1, t / (e + 1e-9)), 441)
def durgun(y):  # küçük: perdesi ve gücü az değişen
    n = SR // 5; F = np.array([np.abs(np.fft.rfft(y[i:i + n * 2] * np.hanning(n * 2)))[4:1200] for i in range(0, len(y) - 2 * n, n)]) + 1e-6; g = np.log(np.sqrt((F ** 2).sum(1))); F /= np.linalg.norm(F, axis=1, keepdims=True); o = F.mean(0); o /= np.linalg.norm(o)
    return float(g.std() * 1.2 + 1 - (F @ o).mean())
sec = {}
for l in open(os.path.join(B, 'hirsizdongu.txt'), encoding='utf-8'):
    if l[0] == '#' or not l.strip(): continue
    ad = l.split('|')[0]
    if ad[:3] == 'hpm' and sys.argv[1] != '-':
        V = []
        for f in glob.glob(f'{sys.argv[1]}/{ad}_[0-9]*.wav'):
            y = sosfilt(butter(2, 55, 'hp', fs=SR, output='sos'), oku(f))
            for b in np.arange(0.4, len(y) / SR - 6.05, .4): x = y[int(b * SR):][:N]; V.append((durgun(x), f, round(float(b), 1), x))
        d, f, b, x = min(V, key=lambda v: v[0]); x = tepe(x * 10 ** ((-20 - lufs(x)) / 20), .55)
        x = x * 10 ** ((-20 - lufs(x)) / 20)
        t = np.arange(N) / N
        if ad == 'hpmsiren': k = int(.12 * SR); z = np.ones(N); z[:k] = np.linspace(0, 1, k); z[-k:] = np.linspace(1, 0, k)
        else: z = np.sin(np.pi * t)
        yaz(ad, x * z, '96k'); print(ad, os.path.basename(f), b, round(d, 3), round(float(np.abs(x).max()), 2))
    if ad[:3] == 'hpa' and sys.argv[2] != '-':
        V = [(durgun(oku(f)), f) for f in glob.glob(f'{sys.argv[2]}/{ad}_[0-9]*.wav')]; d, f = min(V)
        y = sosfilt(butter(2, 130, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y *= 10 ** ((-32 - lufs(y)) / 20); y = tepe(y, .13); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2)
        yaz(ad, y * 10 ** ((-32 - lufs(y)) / 20), '64k', ('-ar', '32000')); print(ad, os.path.basename(f), round(d, 3))
# Yandan gelen uyarılar: aynı sesin sol (s) ve sağ (g) hâli, eşit güçlü kaydırma. Uzak kulağa biraz geç ve boğuk gider
YANLI = 'barikat kapan kamyon araba koni kapi vinc kaya hangar trafo cokme gayzer cali yag iyi gecis serit'.split()
for a in YANLI:
    f = glob.glob(os.path.join(C, f'hp{a}.*')); assert f, a; y = oku(f[0]); g = int(.0004 * SR); uz = sosfilt(butter(1, 3500, 'lp', fs=SR, output='sos'), np.concatenate([np.zeros(g), y[:-g]])) * .3
    for ek, (L, R) in {'s': (y * 1.05, uz), 'g': (uz, y * 1.05)}.items(): yaz(f'hp{a}{ek}', np.stack([L, R], 1), '96k' if len(y) > .9 * SR else None, kanal=2)
from listele import listele; listele()

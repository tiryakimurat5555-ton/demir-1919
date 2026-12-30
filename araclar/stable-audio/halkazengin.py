# Halka İmparatorluğu'nun olay seslerini uzatır ve dolgunlaştırır (Bahtiyar, 30 Aralık: "rapor okunurken gelen sesler çok cılız"): kaossec.py'nin seçtiği deneme daha uzun kesilir,
# tok alt ses, kale yankısı ve iki kulak genişliği eklenir, düzeyi 5 desibel yükselir. Halkaların dönüşü (rhcev0-2) ve çark (rhcark) cark() ile kurulur.
# python halkazengin.py <çark denemeleri klasörü> <deneme klasörü> [klasör…]  · kaossec.py halka seslerini yeniden yazarsa ardından bu çalışmalı
import sys, os, json
KL = sys.argv[1:]; sys.argv = [sys.argv[0], '-', '-']; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
from scipy.signal import fftconvolve
rng = np.random.default_rng(3); SEC = json.load(open(os.path.join(B, 'kaossecim.json')))
def kale(sn=2.0, rt=1.5):
    n = int(sn * SR); t = np.arange(n) / SR; K = []
    for k in (0, 1):
        g = sosfilt(butter(2, [140, 3800], 'bp', fs=SR, output='sos'), rng.standard_normal(n) * 10 ** (-3 * t / rt) * np.minimum(1, t / .02)); g /= np.sqrt((g ** 2).sum())
        for an, v in ((.019 + .006 * k, .3), (.047 - .008 * k, .26), (.083 + .01 * k, .2)): g[int(an * SR)] += v
        K.append(g)
    return K
YANKI = kale()
def dolgun(x, sn, hedef, islak=.3, tok=.9, ac=.35):
    n = int(sn * SR); y = np.zeros(n); m = min(n, len(x)); x = x[:m].copy(); x[:120] *= np.linspace(0, 1, 120); s = min(m, int(.35 * SR)); x[-s:] *= np.cos(np.linspace(0, np.pi / 2, s)) ** 2; y[:m] = x / np.abs(x).max()
    y = y + tok * sosfilt(butter(2, [45, 170], 'bp', fs=SR, output='sos'), y); e = np.sqrt(uniform_filter1d(y ** 2, int(.03 * SR)) + 1e-9); y = y * np.minimum(6, (e.max() / (e + .02 * e.max())) ** ac)  # sönük kısımlar öne çıkar
    Z = np.stack([y + islak * fftconvolve(y, k)[:n] for k in YANKI]); f = int(.5 * SR); Z[:, -f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2
    Z = sosfilt(butter(2, 40, 'hp', fs=SR, output='sos'), Z, axis=1); Z = np.tanh(1.6 * Z / np.abs(Z).max()); Z *= min(4, 10 ** ((hedef - lufs(Z.mean(0))) / 20)); e = maximum_filter1d(np.abs(Z).max(0), 221); return (Z * uniform_filter1d(np.minimum(1, .92 / (e + 1e-9)), 221)).T
def basi(y, L):  # sesin en dolu yerinin başı
    e = np.sqrt(uniform_filter1d(y ** 2, 441)); h = SR // 50; z = e[::h] / e.max(); n = int(L * 50); ilk = max(0, int(np.argmax(z > .06)) - 1); P = [((z[i:i + n] ** .7).sum() + 5 * z[i:i + n].max(), i) for i in range(ilk, max(ilk + 1, len(z) - n // 2)) if i == ilk or z[max(0, i - 3):i].mean() < .16]; return max(0, max(P)[1] * h - 200)
def dosya(ad, no): return next(f for k in KL[1:] for f in glob.glob(f'{k}/{ad}_{no}.wav'))
DAR = set('rhsec rholay0 rhkiran rhsov0 rhkule6 rhkart7 rhsabotaj rhfirtina rhkule5 rhcift rhritboz rhdev6 rholay4 rhbir1 rhkart13 rhin rhkart12 rhkart10'.split())  # yankısı çok olunca anlamı bozulan ince sesler
UI = {'rhgeri': .7, 'rhmana': 1.2, 'rhsira': 1.3}
L = [l.split('|') for l in open(os.path.join(B, 'halka.txt'), encoding='utf-8') if l.strip() and l[0] != '#']
def cark(ad, denemeler, kilit, sn, hiz, hedef=-15.5):  # dönen çark: iki doku üst üste, düzenli diş vuruşları, sonunda yerine oturan ağır darbe
    n = int(sn * SR); t = np.arange(n) / SR; y = np.zeros(n); kay = lambda x: np.interp(np.arange(0, len(x) - 1, hiz), np.arange(len(x)), x)
    V = [kay(oku(f)) for f in denemeler]
    for v, g in zip(V, (1, .8)): v = v[int(.15 * SR):]; v = np.concatenate([v, v[::-1]]) if len(v) < n else v; v = v / (np.sqrt(uniform_filter1d(v ** 2, SR // 2)) + 1e-4); y += g * v[:n]
    dis = .5 + .5 * np.exp(-((t * 5.2 * hiz) % 1) * 5); z = np.minimum(1, t / .35) * np.clip((sn - .55 - t) / .18, 0, 1); y = tepe(y, 3.) * dis * z
    k = kay(oku(kilit)); b = basi(k, .8); k = k[b:b + int(.9 * SR)]; i = int((sn - .62) * SR); m = min(len(k), n - i); y[i:i + m] += k[:m] / np.abs(k).max() * np.abs(y).max() * 1.25; return dolgun(y, sn, hedef, .25, .8)
if __name__ == '__main__':
    for ad, sn, _ in L:
        if ad.startswith('rhcev') or ad in ('rhcark', 'rhsec'): continue
        sn = float(sn); y = oku(dosya(ad, SEC[ad]['no'])); uz = UI.get(ad) or (1.7 if sn < .85 else 2.1 if sn < 1.15 else 2.6 if sn < 1.55 else 3.1 if sn < 2 else 3.7)
        x = y[basi(y, sn if ad in DAR else min(uz, 2.4)):]
        yaz(ad, dolgun(x, uz, -19 if ad in UI else -15.5, **(dict(islak=.12, tok=.4, ac=0) if ad in DAR or ad in UI else {})), '112k')
    C_ = lambda h, a: f'{KL[0]}/c{h}_{a}.wav'; secim = json.load(open(os.path.join(B, 'cark.json')))
    for ad, d in secim.items(): yaz(ad, cark(ad, [C_(*x) for x in d['doku']], C_(*d['kilit']), d['sn'], d['hiz'], d.get('duzey', -15.5)), '112k')
    listele()

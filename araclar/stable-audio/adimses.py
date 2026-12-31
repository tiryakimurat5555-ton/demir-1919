# Patron Avı'nın adım döngüleri: pvad + zemin (asfalt, beton, mermer, ahsap, hali, metal, cakil, enkaz, su). Hangi mekânda hangi zemin: src/oyunlar değil, src/ses/patronsoz.js ZEMIN.
# Bahtiyar (31 Aralık): "tak tak tak tak şeklinde, mekana göre adım sesleri"; Murat: "Adım sesi hep aynı tonda". Bu yüzden aralıklı atılmış TEK adımlar kesilir (iki adım üst üste binmez), birbirinden farklı tonda 12 adım seçilir,
# (o zeminin tipik adımından çok uzak olan, yani adıma benzemeyen vuruşlar elenir), sol ayak tok, sağ ayak parlak olanlardan sırayla gelir, aynı adım ancak hepsi çalınca yinelenir. WAV'dır: m4a döngü başında boşluk bırakır, tempo aksar. python adimses.py <kayıt klasörü (a<zemin>_*.wav)>
import sys, os
KL = sys.argv[1]; sys.argv = [sys.argv[0], '-', '-']; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
rng = np.random.default_rng(11)
def zarf_db(x): e = np.array([np.sqrt((x[i:i + 220] ** 2).mean()) for i in range(0, len(x) - 220, 110)]) + 1e-7; return 20 * np.log10(e / e.max())
def adimlar(f, uzun):  # tek tek adımlar: [ses, temizlik, izge]
    y = sosfilt(butter(2, 45, 'hp', fs=SR, output='sos'), oku(f)); h = 220; e = np.array([np.sqrt((y[i:i + 441] ** 2).mean()) for i in range(0, len(y) - 441, h)]) + 1e-7; O = []; m = np.percentile(e, 99); i = 3
    while i < len(e) - 50:
        if e[i] > .22 * m and e[i] > 2.5 * e[max(0, i - 6):i - 1].min() and e[i] >= e[i - 1]:
            t = i + int(np.argmax(e[i:i + 14])); once = e[max(0, i - 20):max(1, i - 2)].mean(); x = y[max(0, i * h - 260):i * h + int(uzun * SR)].copy(); d = zarf_db(x); p = int(np.argmax(d)); ikinci = d[p + 45:].max() if len(d) > p + 45 else -60  # 110 ms sonra yeniden yükselen: ikinci vuruş
            s = np.abs(np.fft.rfft(x, 8192)) ** 2; b = np.array([s[a:c].sum() for a, c in zip(BANT, BANT[1:])]); iz = np.log(b / b.sum() + 1e-6); O.append((x / np.abs(x).max(), 20 * np.log10(e[t] / once), ikinci, iz)); i = t + int(.16 * SR / h)
        else: i += 1
    return O
BANT = np.unique((np.geomspace(50, 15000, 19) * 8192 / SR).astype(int))
Z_ = {'asfalt': (.345, .30, 1, -20), 'beton': (.38, .34, 1.6, -20), 'mermer': (.40, .36, 1.8, -20), 'ahsap': (.40, .32, 1, -20), 'hali': (.41, .28, 0, -23), 'metal': (.40, .38, 1.3, -21), 'cakil': (.37, .32, 0, -21), 'enkaz': (.41, .36, .6, -21), 'su': (.40, .38, 1.8, -21)}
def oda(x, guc):  # kapalı yerin kısa yankısı
    n = int(.16 * SR); t = np.arange(n) / SR; k = rng.standard_normal(n) * np.exp(-t * 34) * .010 * guc; k[int(.013 * SR)] += .10 * guc; k[int(.027 * SR)] += .07 * guc; k = sosfilt(butter(1, 4500, 'lp', fs=SR, output='sos'), k); return np.convolve(x, k)
def kur(zemin, tohum=1, ic=.6, dosya=None):  # ic: tipik adıma en yakın pay; dosya: kullanılacak kayıtlar
    global rng
    rng = np.random.default_rng(tohum); ara, uzun, guc, hedef = Z_[zemin]; F = [f'{KL}/a{zemin}_{n}.wav' for n in dosya] if dosya else sorted(glob.glob(f'{KL}/a{zemin}_*.wav'))
    A = [o for f in F for o in adimlar(f, uzun) if o[2] < -14 or zemin in ('cakil', 'enkaz', 'su')]; orta = np.median([o[3] for o in A], axis=0); A = sorted(A, key=lambda o: np.linalg.norm(o[3] - orta))[:max(12, int(len(A) * ic))]; S = [int(rng.integers(len(A)))]
    while len(S) < min(12, len(A)): u = [min(np.linalg.norm(A[i][3] - A[j][3]) for j in S) if i not in S else -1 for i in range(len(A))]; S.append(int(np.argmax(u)))  # birbirine en az benzeyenler
    P = sorted((A[i] for i in S), key=lambda o: float((np.exp(o[3]) * np.arange(len(o[3]))).sum())); sol, sag = P[:len(P) // 2], P[len(P) // 2:]
    kac = 24; n = int(kac * ara * SR); y = np.zeros(n); sira = {0: [], 1: []}
    for i in range(kac):
        q = sira[i % 2]; G = (sol, sag)[i % 2]
        if not q: q.extend(int(j) for j in rng.permutation(len(G)))
        x = G[q.pop()][0]; h = (.96 if i % 2 == 0 else 1.03) * rng.uniform(.94, 1.06); x = np.interp(np.arange(0, len(x) - 1, h), np.arange(len(x)), x); x = x / (np.sqrt((x[:int(.12 * SR)] ** 2).mean()) + 1e-6) * rng.uniform(.8, 1.12)
        L = min(len(x), int(uzun * SR)); x = x[:L].copy(); x[:80] *= np.linspace(0, 1, 80); f = int(.4 * L); x[-f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2
        if guc: o = oda(x, guc)[:len(x) + int(.1 * SR)]; o[:len(x)] += x; x = o
        p = int((i * ara + .012 + rng.uniform(-.006, .006)) * SR); np.add.at(y, (p + np.arange(len(x))) % n, x)
    y *= 10 ** ((hedef - lufs(y)) / 20); e = maximum_filter1d(np.abs(y), 221); return y * uniform_filter1d(np.minimum(1, .8 / (e + 1e-9)), 221), float(np.mean([np.linalg.norm(a[3] - b[3]) for a in P for b in P if a is not b])) if len(P) > 1 else 0
if __name__ == '__main__':  # adim.json: ölçümle seçilen kuruluş
    import json
    for z, a in json.load(open(os.path.join(B, 'adim.json'))).items(): y, ton = kur(z, **a); yaz('pvad' + z, y, None); print(z, round(len(y) / SR, 1), 'sn, ton farkı', round(ton, 1))
    for f in glob.glob(os.path.join(C, 'pvkos*')): os.remove(f)
    listele()

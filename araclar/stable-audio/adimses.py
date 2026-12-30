# Patron Avı'nın adım döngüleri: pvkossokak (asfalt, koşu) ve pvkosic (bina içi, hızlı yürüyüş). Kayıttan tek tek adımlar kesilir, düzenli tempoda dizilir; döngünün başı ve sonu adım arasına denk gelir, boşluk duyulmaz.
# python adimses.py <kayıt klasörü>
import sys, os
KL = sys.argv[1]; sys.argv = [sys.argv[0], '-', '-']; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
rng = np.random.default_rng(5)
def adimlar(f, ara):  # kayıttaki belirgin adımlar: [ses, belirginlik]
    y = sosfilt(butter(2, 60, 'hp', fs=SR, output='sos'), oku(f)); h = 220; e = np.array([np.sqrt((y[i:i + 441] ** 2).mean()) for i in range(0, len(y) - 441, h)]); O = []; m = np.percentile(e, 98)
    for i in range(6, len(e) - 40):
        if e[i] == e[max(0, i - 30):i + 30].max() and e[i] > .35 * m:
            b = i - int(np.argmax(e[i - 6:i][::-1] < .25 * e[i])) if (e[i - 6:i] < .25 * e[i]).any() else i - 4; a = max(0, b * h - 200); n = int(ara * SR * 1.15); x = y[a:a + n]
            if len(x) == n: O.append((x / np.abs(x).max(), float(e[i] / (e[max(0, b - 8):max(1, b)].mean() + 1e-6))))
    return O
def dongu(ad, kalip, ara, kac, hedef):
    A = []
    for f in sorted(glob.glob(f'{KL}/{kalip}_*.wav')):
        O = adimlar(f, ara); print(' ', os.path.basename(f), len(O), 'adım', round(float(np.median([o[1] for o in O] or [0])), 1)); A += [(o[1], o[0]) for o in O]
    A.sort(key=lambda x: -x[0]); A = [x for _, x in A[:12]]; print(ad, len(A), 'adım seçildi'); n = int(kac * ara * SR); Z = np.zeros((n, 2)); son = -1
    for i in range(kac):
        j = son
        while j == son: j = int(rng.integers(len(A)))
        son = j; x = A[j].copy(); k = int(.35 * ara * SR); x[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)); x[:60] *= np.linspace(0, 1, 60); x *= rng.uniform(.82, 1) * (1 if i % 2 else .94); p = int((i * ara + rng.uniform(0, .012)) * SR)
        for c, g in ((0, 1 if i % 2 else .8), (1, .8 if i % 2 else 1)): q = (p + np.arange(len(x))) % n; np.add.at(Z[:, c], q, x * g)  # kuyruk döngünün başına sarar
    s = int(.012 * SR); Z = np.roll(Z, s, 0); Z = Z / np.abs(Z).max(); Z *= 10 ** ((hedef - lufs(Z.mean(1))) / 20); e = maximum_filter1d(np.abs(Z).max(1), 221); yaz(ad, Z * uniform_filter1d(np.minimum(1, .85 / (e + 1e-9)), 221)[:, None], '128k'); print(ad, round(n / SR, 2), 'sn')
dongu('pvkossokak', 'as[AB]', .335, 14, -20); dongu('pvkosic', 'ic[AB]', .43, 12, -20); listele()

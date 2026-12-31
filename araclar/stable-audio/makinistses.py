# Makinist'in döngüleri (mkd…), 6 ortamı (mko…) ve yandan gelen seslerin sol (s) ve sağ (g) hâlleri. Önce kaossec.py tek vuruşları seçer; sonra: python makinistses.py <döngü klasörü ya da -> <ortam klasörü ya da ->
import sys, os
sys.argv = [sys.argv[0], '-', '-'] + sys.argv[1:]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
AD = [l.split('|')[0] for l in open(os.path.join(B, 'makinistdongu.txt'), encoding='utf-8') if l.strip()]
for ad in AD:
    if ad[2] == 'd' and sys.argv[3] != '-':
        V = []
        for f in glob.glob(f'{sys.argv[3]}/{ad}_[0-9]*.wav'):
            y = sosfilt(butter(2, 45, 'hp', fs=SR, output='sos'), oku(f))
            for b in np.arange(0.4, len(y) / SR - 6.05, .4): x = y[int(b * SR):][:N]; V.append((durgun(x), f, round(float(b), 1), x))
        d, f, b, x = min(V, key=lambda v: v[0]); x = duzey(tepe(duzey(x, -20), .55), -20); yaz(ad, x * np.sin(np.pi * np.arange(N) / N), '96k'); print(ad, os.path.basename(f), b, round(d, 3))
    if ad[2] == 'o' and sys.argv[4] != '-':
        d, f = min((durgun(oku(f)), f) for f in glob.glob(f'{sys.argv[4]}/{ad}_[0-9]*.wav')); y = sosfilt(butter(2, 80, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y = tepe(duzey(y, -34), .12); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2)
        yaz(ad, duzey(y, -34), '64k', ('-ar', '32000')); print(ad, os.path.basename(f), round(d, 3))
YAN = 'mkgecti mkteget mkmakas mkyardim mkyardimyan mkhaber mkykarsi mkykaya mkykopru mkybosvagon mkytuzak mkyyanankopru mkyagac mkyserseri mkyekyeri mkycig mkyciftmakas mkykamyon mkytel mkysuru mkyciftkaya'.split()
for a in YAN: f = glob.glob(os.path.join(C, a + '.*')); assert f, a; yanlar(a, oku(f[0]), '96k')
listele()

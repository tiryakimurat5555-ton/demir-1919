# Kule Hattı'nın sesleri: kaossec.py'nin seçtiği deneme dolgunlaştırılır (trenkonak.py'deki yol), köprü sesleri sola (s) ve sağa (g) konur, 3 ortam (khz…) yazılır.
# Sıra: toplu.py, kaossec.py, python kulehattises.py <deneme klasörleri virgülle> <ortam klasörü ya da ->. kaossec.py bu sesleri yeniden yazarsa yinelenir.
import sys
KLASOR, ORT = sys.argv[1].split(','), sys.argv[2]; sys.argv = [sys.argv[0], '-', '-']
from halkazengin import *
from kiyametses import yanlar, durgun
UI = set('khsun khsec khtik khiksir10 khiksir1 kholmaz'.split())
for l in open(os.path.join(B, 'kulehatti.txt'), encoding='utf-8'):
    if l[0] == '#' or not l.strip(): continue
    ad, sn, _ = l.split('|'); sn = float(sn); fs = [f for k in KLASOR for f in glob.glob(f"{k}/{ad}_{SEC[ad]['no']}.wav")]; assert fs, ad; y = oku(fs[0]); x = y[basi(y, sn):]
    if ad in UI: yaz(ad, dolgun(x, max(.55, sn), -19.5, islak=.06, tok=.4, ac=0), None if sn < .7 else '96k'); continue
    t = ad[:3]; uz = sn if t == 'khy' else sn * 1.1 + .1 if t in ('khv', 'kho') else min(3.4, sn * 1.15 + .15)
    yaz(ad, dolgun(x, uz, -18 if t == 'khy' else -17 if t in ('khv', 'kho') else -15.8, islak=.08, tok=.75, ac=.22 if t in ('khv', 'khy') else .32), '112k')
    if t in ('khc', 'khv', 'khy', 'kho') or ad in ('khyikil', 'khkulevur'): yanlar(ad, oku(glob.glob(os.path.join(C, ad + '.*'))[0]), '96k')
if ORT != '-':
    for ad in [l.split('|')[0] for l in open(os.path.join(B, 'kulehattiortam.txt'), encoding='utf-8') if l.strip()]:
        d, f = min((durgun(oku(f)), f) for f in glob.glob(f'{ORT}/{ad}_[0-9]*.wav')); y = sosfilt(butter(2, 70, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y = tepe(duzey(y, -34), .12); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2)
        yaz(ad, duzey(y, -34), '64k', ('-ar', '32000')); print(ad, os.path.basename(f), round(d, 3))
listele()

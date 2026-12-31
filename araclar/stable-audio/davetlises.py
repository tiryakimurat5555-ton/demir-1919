# Son Davetli'nin 10 ortamı (sno…) ve işlerin yan odadan duyulan boğuk hâlleri (snu…). Önce kaossec.py tek vuruşları seçer; sonra: python davetlises.py <ortam klasörü ya da ->
import sys, os
sys.argv = [sys.argv[0], '-', '-'] + sys.argv[1:]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
if sys.argv[3] != '-':
    for ad in [l.split('|')[0] for l in open(os.path.join(B, 'davetliortam.txt'), encoding='utf-8') if l.strip()]:
        d, f = min((durgun(oku(f)), f) for f in glob.glob(f'{sys.argv[3]}/{ad}_[0-9]*.wav')); y = sosfilt(butter(2, 70, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y = tepe(duzey(y, -34), .12); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2)
        yaz(ad, duzey(y, -34), '64k', ('-ar', '32000')); print(ad, os.path.basename(f), round(d, 3))
# Duvarın arkası: tizler gider, taş koridor yankısı kalır
for f in sorted(glob.glob(os.path.join(C, 'snis*.*'))):
    ad = os.path.basename(f)[:-4]
    if ad == 'snisik' or '_' in ad: continue
    x = np.concatenate([oku(f), np.zeros(int(.5 * SR))]); y = sosfilt(butter(4, 620, 'lp', fs=SR, output='sos'), x); r = np.zeros(int(.5 * SR)); g = np.random.default_rng(len(ad)); r[:] = g.standard_normal(len(r)) * np.exp(-np.arange(len(r)) / (.11 * SR)); r = sosfilt(butter(2, 900, 'lp', fs=SR, output='sos'), r); r /= np.sqrt((r ** 2).sum())
    z = y + .35 * np.convolve(y, r)[:len(y)]; z[-2000:] *= np.linspace(1, 0, 2000); yaz('snu' + ad[4:], tepe(duzey(z, -17), .8), None)
listele()

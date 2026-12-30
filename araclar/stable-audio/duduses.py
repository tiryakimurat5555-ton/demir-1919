# Son Düdük'ün 3 stadyum ortamı (xa00…xa02). Tek vuruşları kaossec.py seçer; sonra: python duduses.py <xa klasörü>. Yol kiyametses.py'deki arena ortamlarınınkidir.
import sys, os
sys.argv = [sys.argv[0], '-', '-'] + sys.argv[1:]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
for n in range(3):
    ad = f'xa{n:02d}'; d, f = min((durgun(oku(f)), f) for f in glob.glob(f'{sys.argv[3]}/{ad}_[0-9]*.wav')); y = sosfilt(butter(2, 130, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y = tepe(duzey(y, -32), .13); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2)
    yaz(ad, duzey(y, -32), '64k', ('-ar', '32000')); print(ad, os.path.basename(f), round(d, 3))
listele()

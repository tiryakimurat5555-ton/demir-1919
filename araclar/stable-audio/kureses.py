# Küre Avcısı: mağara ortamı (zk00) ve sağ sol ayrımlı sesler. Tek vuruşları kaossec.py seçer; sonra: python kureses.py <zk klasörü>
# İki kulaklı sesler: za1, za3, za2, zo02 → adı s (sol) ve g (sağ) ile biter; ses o yandan 9 desibel yüksek, öbür kulağa yarım milisaniye geç gelir
import sys, os
sys.argv = [sys.argv[0], '-', '-'] + sys.argv[1:]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
ad = 'zk00'; d, f = min((durgun(oku(f)), f) for f in glob.glob(f'{sys.argv[3]}/{ad}_[0-9]*.wav')); y = sosfilt(butter(2, 90, 'hp', fs=SR, output='sos'), oku(f)[:int(28 * SR)]); y = tepe(duzey(y, -36), .1); n = int(1.2 * SR); K = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K * np.cos(t * np.pi / 2); yaz(ad, duzey(y, -36), '64k', ('-ar', '32000'))
import wave
for a in ('za1', 'za2', 'za3', 'zo02'):
    k = [q for q in glob.glob(os.path.join(C, a + '.*'))][0]; y = oku(k); g = np.concatenate([np.zeros(22), y])[:len(y)] * .35
    for h, (L, R) in {'s': (y, g), 'g': (g, y)}.items():
        for q in glob.glob(os.path.join(C, f'{a}{h}.*')): os.remove(q)
        with wave.open(os.path.join(C, f'{a}{h}.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([L, R], 1) * 32767).clip(-32767, 32767).astype('<i2').tobytes())
listele()

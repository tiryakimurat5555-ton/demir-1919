# Patron Avı'nın roketi ve füzesi (Bahtiyar, 31 Aralık: "roket sesini daha doygun güzel bişeyle değiştirsin"): ateşleme patlaması + uzaklaşan alev hışırtısı + yakın patlama, dip dalgası, dökülen moloz, şehir yankısı; iki kulakta ayrı.
# python roketses.py <deneme klasörü> rA_71 rB_71 rB_74 rC_74 rC_71  (rA ateşleme, rB ve rC patlama)
import sys, os
KL, SEC = sys.argv[1], sys.argv[2:]; sys.argv = [sys.argv[0], '-', '-']; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kiyametses import *
from scipy.signal import fftconvolve
rng = np.random.default_rng(4); al = lambda a: oku(f'{KL}/{a}.wav')
def vurus(y, sn, once=.004):  # en sert vuruştan başlar
    e = np.array([np.sqrt((y[i:i + 882] ** 2).mean()) for i in range(0, len(y) - 882, 220)]) + 1e-6; i = int(np.argmax(np.array([e[j:j + 25].mean() / (e[max(0, j - 25):max(1, j)].mean() + .05 * e.max()) * e[j:j + 25].max() for j in range(len(e) - 25)]))); a = max(0, int(i * 220 - once * SR)); x = y[a:a + int(sn * SR)].copy(); x[:100] *= np.linspace(0, 1, 100); return x / np.abs(x).max()
def dip(sn, f0, f1, hiz): t = np.arange(int(sn * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 9)) / SR) * np.exp(-t * hiz) * np.minimum(1, t / .004)
def koy(Z, x, an, sol=1., sag=1.): i = int(an * SR); m = min(len(x), Z.shape[1] - i); Z[0, i:i + m] += x[:m] * sol; Z[1, i:i + m] += x[:m] * sag
def yanki(Z, sn, islak):
    n = int(sn * SR); t = np.arange(n) / SR; C2 = []
    for k in (0, 1): g = sosfilt(butter(2, [70, 2200], 'bp', fs=SR, output='sos'), rng.standard_normal(n) * np.exp(-t * 3.2) * np.minimum(1, t / .06)); C2.append(Z[k] + islak * fftconvolve(Z.mean(0), g / np.sqrt((g ** 2).sum()))[:Z.shape[1]])
    return np.stack(C2)
def bitir(ad, Z, hedef, son=.9):
    f = int(son * SR); Z[:, -f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2; Z = sosfilt(butter(2, 32, 'hp', fs=SR, output='sos'), Z, axis=1); e = np.sqrt(uniform_filter1d((Z ** 2).mean(0), int(.05 * SR)) + 1e-9); Z = Z * (e.max() / (e + .03 * e.max())) ** .28  # kuyruk dolgun kalır
    Z = np.tanh(1.9 * Z / np.abs(Z).max()); Z *= 10 ** ((hedef - lufs(Z.mean(0))) / 20); e = maximum_filter1d(np.abs(Z).max(0), 221); Z = (Z * uniform_filter1d(np.minimum(1, .93 / (e + 1e-9)), 221)); yaz(ad, Z.T, '160k'); print(ad, round(Z.shape[1] / SR, 2), 'sn', round(float(lufs(Z.mean(0))), 1), 'LUFS')
A_, B1, B2, C1, C2_ = SEC
# omuz roketi: 0 ateşleme, 0,45 sn uçuş, sonra patlama
Z = np.zeros((2, int(3.7 * SR))); a = vurus(al(A_), .95); f = int(.45 * SR); a[-f:] *= np.linspace(1, 0, f); koy(Z, a, 0, 1, .75); koy(Z, dip(.3, 95, 48, 14), 0, .55, .55)
koy(Z, vurus(al(B1), 3.1), .5, 1.25, .95); koy(Z, vurus(al(B2), 3.1), .512, .7, 1.1); koy(Z, dip(1.3, 78, 31, 3.6), .5, .95, .95); bitir('pvroket', yanki(Z, 1.8, .35), -12.5)
# Predator füzesi: dikine iner, daha geniş ve uzun
Z = np.zeros((2, int(3.6 * SR))); koy(Z, vurus(al(C1), 3.5), 0, 1.2, .8); koy(Z, vurus(al(C2_), 3.5), .02, .8, 1.2); koy(Z, dip(1.6, 66, 28, 2.8), 0, 1, 1); bitir('pvpredvur', yanki(Z, 2.0, .4), -12.5)
listele()

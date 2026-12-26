# Seçilen kesitleri oyuna koyar: python yerlestir.py <kesit klasörü ya da araclar/stable-audio/ham>  → assets/ses/*.wav + src/ses/liste.js
import sys, os, glob, re, wave
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
D = sys.argv[1]; C = os.path.join(KOK, 'assets', 'ses')
def parca(t):
    m = re.fullmatch(r'([a-z]+_[\d-]+)(?:@([\d.]+))?(?:>([\d.]+))?(?:\*(-?[\d.]+))?', t); y = oku(glob.glob(os.path.join(D, m[1] + '.*'))[0]); y = y / np.abs(y).max()
    y = y[int(float(m[2] or 0) * SR):].copy(); y[:88] *= np.linspace(0, 1, 88); return tizkis(y) * 10 ** (float(m[4] or 0) / 20), int(float(m[3] or 0) * SR)
def bitir(y, sure, duzey):
    y = sosfilt(butter(2, 40, 'hp', fs=SR, output='sos'), y)[:int(sure * SR)].copy(); n = int(min(.4 * len(y), .5 * SR)); y[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
    # Vuruşun canlılığı bozulmasın: tepe en çok 5 dB bastırılır, düzey gerekirse hedefin altında kalır
    g = min(10 ** ((duzey - lufs(y)) / 20), .8 * 1.78 / np.abs(y).max()); z = y * g; e = maximum_filter1d(np.abs(z), 221); return z * uniform_filter1d(np.minimum(1, .8 / (e + 1e-9)), 221)
for f in glob.glob(C + '/*.wav'):
    if not f.endswith('sessiz.wav'): os.remove(f)
for l in open(os.path.join(B, 'secilen.txt'), encoding='utf-8'):
    if not l.strip() or l[0] == '#': continue
    ad, t, sure, dz = l.split(); P = [parca(x) for x in t.split('+')]; y = np.zeros(max(g + len(p) for p, g in P))
    for p, g in P: y[g:g + len(p)] += p
    y = np.clip(bitir(y, float(sure), float(dz)), -.95, .95)
    with wave.open(os.path.join(C, ad + '.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
    print(f'{ad:12s} {len(y) / SR:.2f} sn {lufs(y):.1f} (hedef {dz}) tepe {np.abs(y).max():.2f}')
A = sorted(os.path.basename(f)[:-4] for f in glob.glob(C + '/*.wav'))
open(os.path.join(KOK, 'src', 'ses', 'liste.js'), 'w', encoding='utf-8').write('// araclar/stable-audio/yerlestir.py yazar, elle değiştirme\nexport const K = {\n' + ''.join(f"  {a}: require('../../assets/ses/{a}.wav'),\n" for a in A) + '};\n')
print(len(A), 'ses', sum(os.path.getsize(f) for f in glob.glob(C + '/*.wav')) // 1024, 'KB')

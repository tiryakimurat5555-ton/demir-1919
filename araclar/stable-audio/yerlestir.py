# İkinci sıraya virgülle ortam adları yazılırsa yalnız onlar yenilenir, öbür seslere dokunulmaz.
# Seçilen kesitleri ve ortam seslerini oyuna koyar: python yerlestir.py <kesit klasörü ya da araclar/stable-audio/ham>  → assets/ses + src/ses/liste.js
import sys, os, glob, re, wave
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
D = sys.argv[1]; YALNIZ = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None; C = os.path.join(KOK, 'assets', 'ses')
def parca(t):
    m = re.fullmatch(r'([a-z]+_[\d-]+)(?:@([\d.]+))?(?:>([\d.]+))?(?:\*(-?[\d.]+))?', t); y = oku(glob.glob(os.path.join(D, m[1] + '.*'))[0]); y = y / np.abs(y).max()
    y = y[int(float(m[2] or 0) * SR):].copy(); y[:88] *= np.linspace(0, 1, 88); return tizkis(y) * 10 ** (float(m[4] or 0) / 20), int(float(m[3] or 0) * SR)
def bitir(y, sure, duzey):
    y = sosfilt(butter(2, 40, 'hp', fs=SR, output='sos'), y)[:int(sure * SR)].copy(); n = int(min(.4 * len(y), .5 * SR)); y[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
    # Vuruşun canlılığı bozulmasın: tepe en çok 5 dB bastırılır, düzey gerekirse hedefin altında kalır
    g = min(10 ** ((duzey - lufs(y)) / 20), .8 * 1.78 / np.abs(y).max()); z = y * g; e = maximum_filter1d(np.abs(z), 221); return z * uniform_filter1d(np.minimum(1, .8 / (e + 1e-9)), 221)
for f in glob.glob(C + '/*.wav') + glob.glob(C + '/*.m4a'):
    if not YALNIZ and not f.endswith('sessiz.wav') and not re.match(r'k(d\d|g\d|x)|d(x|[agkzem]\d\d)|v(x|c|[ksorhp]\d\d)', os.path.basename(f)): os.remove(f)  # Kaos Düellosu, Demir Taht ve Son Viraj'ınkileri kaossec.py koyar
for l in open(os.path.join(B, 'secilen.txt'), encoding='utf-8'):
    if YALNIZ or not l.strip() or l[0] == '#': continue
    ad, t, sure, dz = l.split(); P = [parca(x) for x in t.split('+')]; y = np.zeros(max(g + len(p) for p, g in P))
    for p, g in P: y[g:g + len(p)] += p
    y = np.clip(bitir(y, float(sure), float(dz)), -.95, .95)
    with wave.open(os.path.join(C, ad + '.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
    print(f'{ad:12s} {len(y) / SR:.2f} sn {lufs(y):.1f} (hedef {dz}) tepe {np.abs(y).max():.2f}')
def m4a(p, hiz, *ek):  # uzun sesler sıkıştırılır (güncelleme küçük kalsın); kısa vuruşlar gecikmesin diye wav kalır
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', p, '-c:a', 'aac', '-b:a', hiz, *ek, p[:-3] + 'm4a'], check=True); os.remove(p)
for f in glob.glob(C + '/*.wav'):
    if not YALNIZ and not f.endswith('sessiz.wav') and os.path.getsize(f) > 1.3 * SR * 2: m4a(f, '112k')
# Ortam sesleri: telefon hoparlörünün veremediği kalın uğultu atılır, ani tepeler bastırılır, başı ve sonu yumuşar (döngü eklemi duyulmasın)
for l in open(os.path.join(B, 'ortamlar.txt'), encoding='utf-8'):
    if not l.strip() or l[0] == '#': continue
    ad, no = l.split()
    if YALNIZ and ad not in YALNIZ: continue
    y = oku(glob.glob(os.path.join(D, f'{ad}_{no}.*'))[0]); y = y[:int(29 * SR)]; y = sosfilt(butter(2, 130, 'hp', fs=SR, output='sos'), y)
    y *= 10 ** ((-32 - lufs(y)) / 20); e = maximum_filter1d(np.abs(y), 881); y = y * uniform_filter1d(np.minimum(1, .13 / (e + 1e-9)) ** .8, 881)
    n = int(1.2 * SR); K_ = y[-n:].copy(); y = y[:-n]; t = np.linspace(0, 1, n); y[:n] = y[:n] * np.sin(t * np.pi / 2) + K_ * np.cos(t * np.pi / 2)  # son baş ile kaynaşır: kesintisiz döngü
    y *= 10 ** ((-32 - lufs(y)) / 20); p = os.path.join(C, ad + '.wav')
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -.9, .9) * 32767).astype('<i2').tobytes())
    m4a(p, '64k', '-ar', '32000'); print(f'{ad:12s} {len(y) / SR:.1f} sn tepe {np.abs(y).max():.2f}')
A = {os.path.basename(f)[:-4]: os.path.basename(f) for f in sorted(glob.glob(C + '/*.*'))}
open(os.path.join(KOK, 'src', 'ses', 'liste.js'), 'w', encoding='utf-8').write('// araclar/stable-audio/yerlestir.py yazar, elle değiştirme\nexport const K = {\n' + ''.join(f"  {a}: require('../../assets/ses/{A[a]}'),\n" for a in A) + '};\n')
print(len(A), 'ses', sum(os.path.getsize(f) for f in glob.glob(C + '/*.*')) // 1024, 'KB')

# Seçilen Stable Audio seslerini oyuna koyar: python yerlestir.py <aday klasörü ya da araclar/stable-audio/ham>  → assets/ses/*.wav + src/ses/liste.js
# secilen.txt satırı: "<ad> <aday> <süre sn> <düzey LUFS>"; aday "kart:3" (kaynak ad:no). Melodiler tek notadan dizilir (re majör beşli dizi).
import sys, os, glob, wave
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
from ortak import *
from scipy.signal import resample
D = sys.argv[1]; C = os.path.join(KOK, 'assets', 'ses')
N = dict(re=587.33, mi=659.25, fa=739.99, la=880.0, si=987.77, RE=1174.66, FA=1479.98, LA=1760.0, la0=440.0, re0=293.66, si0=493.88, fa0=369.99)
MELODI = {  # ad: (notalar, aralık sn, nota süresi sn, düzey)
 'pas': (['la0'], .1, .35, -24), 'teklif': (['la0', 're'], .09, .45, -20), 'ihale': (['re', 'la'], .1, .6, -19), 'tekkart': (['la', 'la'], .15, .45, -19),
 'pisti': (['re', 'fa', 'la', ('RE', 'FA')], .08, 1.0, -17), 'elbitti': (['la', 'fa', ('re', 'la')], .14, 1.0, -18), 'bitis': (['re', 'la', 're', ('la', 'RE')], .13, 1.1, -17),
 'kazandin': (['re', 'fa', 'la', 'RE', 'la', 'RE', ('RE', 'FA', 'LA')], .12, 1.5, -16), 'kaybettin': (['la', 'fa', 'mi', ('re0', 're')], .2, 1.2, -19), 'sira': (['la', 'RE'], .11, .7, -17),
 'katildi': (['re', 'mi'], .1, .5, -20), 'ayrildi': (['mi', 're'], .1, .5, -20), 'mesaj': (['si', 'RE'], .07, .45, -19), 'hata': (['si0', 'fa0'], .12, .4, -20), 'acilis': (['re0', 'la0', 're', 'fa', 'la', ('RE', 'la')], .12, 1.5, -17)}
def bitir(y, sure, duzey, tavan=.75):
    y = sosfilt(butter(2, 50, 'hp', fs=SR, output='sos'), y)[:int(sure * SR)].copy()
    n = int(min(.35 * len(y), .25 * SR)); y[-n:] *= np.linspace(1, 0, n) ** 2; y[:44] *= np.linspace(0, 1, 44)
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    z = y * min(10 ** ((duzey - lufs(y)) / 20), 8 / (np.abs(y).max() + 1e-9)); e = maximum_filter1d(np.abs(z), 221)
    return np.clip(z * uniform_filter1d(np.minimum(1, tavan / (e + 1e-9)), 221), -.95, .95)
def yaz(ad, y):
    with wave.open(os.path.join(C, ad + '.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
    print(f'{ad:14s} {len(y) / SR:.2f} sn  {lufs(y):.1f} LUFS  tepe {np.abs(y).max():.2f}')
ham = lambda a: tizkis(bastan(oku(glob.glob(os.path.join(D, a.replace(':', '_') + '.*'))[0])))
sec = [l.split() for l in open(os.path.join(B, 'secilen.txt'), encoding='utf-8') if l.strip() and l[0] != '#']
for f in glob.glob(C + '/*.wav'):
    if not f.endswith('sessiz.wav'): os.remove(f)
ek = {}
for ad, a, sure, dz in sec:
    if ad in ('nota', 'nota2', 'alkis'): ek[ad] = ham(a)
    else: yaz(ad, bitir(ham(a), float(sure), float(dz)))
def temel(z): S = np.abs(np.fft.rfft(z * np.hanning(len(z)), 1 << 19)); fr = np.fft.rfftfreq(1 << 19, 1 / SR); k = (fr > 400) & (fr < 800); return fr[k][S[k].argmax()]
z = ek['nota']; f0 = temel(z); z2 = ek['nota2']; f2 = temel(z2); print('nota', round(f0, 1), round(f2, 1), 'Hz')
z2 = resample(z2, int(len(z2) * f2 / f0)); n = min(len(z), len(z2)); z = z[:n] / np.abs(z).max() + .5 * z2[:n] / np.abs(z2).max()  # kalimba vuruşu, altında vibrafon uzaması
def nota(n, sure):
    y = resample(z, int(len(z) * f0 / N[n])); y = y / np.abs(y).max(); y = np.pad(y, (0, max(0, int(sure * SR) - len(y))))[:int(sure * SR)]
    m = int(.4 * len(y)); y[-m:] *= np.linspace(1, 0, m) ** 1.5; return y * min(1, (N['la'] / N[n]) ** .4)
for ad, (nt, adim, sure, dz) in MELODI.items():
    x = np.zeros(int(SR * (adim * (len(nt) - 1) + sure)))
    for i, n in enumerate(nt):
        for f in (n if isinstance(n, tuple) else (n,)): p = nota(f, sure); j = int(i * adim * SR); x[j:j + len(p)] += p[:len(x) - j]
    if ad == 'kazandin' and 'alkis' in ek:  # galibiyette arkadan hafif alkış
        a = ek['alkis'][:int(2.9 * SR)]; y = np.zeros(int(3.1 * SR)); y[:len(x)] = x * 10 ** ((-17 - lufs(x)) / 20); o = int(.2 * SR); a = a * np.minimum(1, np.arange(len(a)) / (.4 * SR)) * 10 ** ((-25 - lufs(a)) / 20); y[o:o + len(a)] += a[:len(y) - o]; x = y
    yaz(ad, bitir(x, len(x) / SR, dz))
A = sorted(os.path.basename(f)[:-4] for f in glob.glob(C + '/*.wav'))
open(os.path.join(KOK, 'src', 'ses', 'liste.js'), 'w', encoding='utf-8').write('// araclar/stable-audio/yerlestir.py yazar, elle değiştirme\nexport const K = {\n' + ''.join(f"  {a}: require('../../assets/ses/{a}.wav'),\n" for a in A) + '};\n')
print(len(A), 'ses', sum(os.path.getsize(f) for f in glob.glob(C + '/*.wav')) // 1024, 'KB')

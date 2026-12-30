# Patron Avı'nın silah sesleri: gerçek atış kayıtları (Sonniss GameAudioGDC 2016; Pole Position Production ve Fascinated Sound). Bahtiyar'ın Drive'ından geldi.
# Lisans: oyunda serbest, ses efekti olarak dağıtmak yasak (https://sonniss.com/gdc-bundle-license/). Bu yüzden asıl dosyalar da, işlenmiş tek tek dosyalar da depoya KONMAZ;
# yalnız oyunun açabildiği karıştırılmış paket durur: assets/paket/pvgv.db + gercek.json. Yeniden üretmek için kayıtlar bir klasöre konur: python gercek.py <klasör>
import sys, os, glob, json, wave, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from scipy.signal import fftconvolve
from scipy.ndimage import maximum_filter1d, uniform_filter1d
B = os.path.dirname(os.path.abspath(__file__)); KOK = os.path.dirname(os.path.dirname(B)); D = sys.argv[1]; MASKE = 0x5A; rng = np.random.default_rng(7)
def atis(dosya, an, son=None):  # tek atış: patlamadan 3 ms önce başlar, sonraki atıştan önce biter
    y = oku(f'{D}/{dosya}.wav'); a = int((an - .02) * SR); w = np.abs(y[a:a + int(.09 * SR)]); a += max(0, int(np.argmax(w > .2 * w.max())) - int(.003 * SR))
    x = y[a:int((son or 99) * SR)].copy(); n = min(len(x) // 3, int(.05 * SR)); x[-n:] *= np.linspace(1, 0, n); return x / np.abs(x).max()
def sehir(sn=1.5, ic=False):  # sokağın yankısı: karşı binalardan dönen vuruşlar, ardından sönen uğultu; sağ ve sol kulakta ayrı
    n = int(sn * SR); t = np.arange(n) / SR; K = []
    for k in (0, 1):
        g = rng.standard_normal(n) * np.exp(-t * (7 if ic else 4.2)) * np.minimum(1, t / .05) * .012; k1 = sosfilt(butter(2, [160, 2600], 'bp', fs=SR, output='sos'), g)
        for an, v in ((.031 + .009 * k, .16), (.083 - .012 * k, .13), (.171 + .021 * k, .12), (.297 - .03 * k, .09), (.46 + .04 * k, .06)): k1[int(an * SR) if an < sn else 0] += v * .9
        K.append(sosfilt(butter(1, 3000, 'lp', fs=SR, output='sos'), k1))
    return K
def kur(atislar, ara, kuyruk=1.3, bas=0., yanki=1., ince=1., ic=False):  # atışları üst üste koyar, yankı ve dip vuruş ekler
    yer = [int(i * ara * SR) + (int(rng.uniform(-.004, .004) * SR) if i else 0) for i in range(len(atislar))]; n = yer[-1] + int(kuyruk * SR); y = np.zeros(n)
    for i, x in zip(yer, atislar): m = min(len(x), n - i); y[i:i + m] += x[:m] * (1 if i == 0 else rng.uniform(.86, .98))
    if bas:
        t = np.arange(int(.22 * SR)) / SR; dip = np.sin(2 * np.pi * (52 * t + 3.2 * (1 - np.exp(-t * 30)))) * np.exp(-t * 16) * bas
        for i in yer: m = min(len(dip), n - i); y[i:i + m] += dip[:m]
    if ince != 1: y = np.interp(np.arange(0, n - 1, ince), np.arange(n), y); n = len(y)
    Z = np.stack([y + yanki * fftconvolve(y, k)[:n] for k in sehir(ic=ic)]); m = int(.45 * SR); Z[:, -m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2; return Z
def bitir(Z, hedef):
    Z = sosfilt(butter(2, 38, 'hp', fs=SR, output='sos'), Z, axis=1); Z = Z / np.abs(Z).max(); Z = np.tanh(2.1 * Z) / np.tanh(2.1)
    Z *= min(10 ** ((hedef - lufs(Z.mean(0))) / 20), 3.2); e = maximum_filter1d(np.abs(Z).max(0), 221); return np.clip(Z * uniform_filter1d(np.minimum(1, .93 / (e + 1e-9)), 221), -.95, .95)
A = atis; S = {
    'tarama': [kur([A('mp', .06, .235), A('mp', .25, .42), A('mp', .43, .6), A('mp', .61)], .082, bas=.25), kur([A('mp', .43, .6), A('mp', .25, .42), A('mp', .61, .9), A('mp', .06, .235)], .08, bas=.25)],
    'mafyatarama': [kur([A('tommy', .18)], .1, 1.7, bas=.2), kur([A('tommy', .27)], .1, 1.6, bas=.2)],
    'lmg': [kur([A('lmg', .1, 1.5), A('lmg', 4.08), A('lmg', .1, 1.5), A('lmg', 4.08), A('lmg', .1, 1.5)], .092, 1.5, bas=.45), kur([A('lmg', 4.08), A('lmg', .1, 1.5), A('lmg', 4.08), A('lmg', .1, 1.5), A('lmg', 4.08)], .09, 1.5, bas=.45)],
    'pompali': [kur([A('spas', .07, .46)], .1, 1.5, bas=.7), kur([A('spas', .48)], .1, 1.5, bas=.7)],
    'kisanamlu': [kur([A('usas', .1, .37), A('spas', .48)], .012, 1.6, bas=.95), kur([A('usas', .39), A('spas', .07, .46)], .012, 1.6, bas=.95)],
    'patrontufek': [kur([A('usas', .39), A('spas', .48)], .02, 1.8, bas=.8, yanki=1.7, ince=.93, ic=True), kur([A('usas', .1, .37), A('spas', .48)], .02, 1.8, bas=.8, yanki=1.7, ince=.93, ic=True)],
    'tufek': [kur([A('fal', .37)], .1, 2.1, bas=.3, yanki=1.3), kur([A('fal', .09, .35)], .1, 2.1, bas=.3, yanki=1.3)],
    'termal': [kur([A('g3', .03, .25)], .1, 1.3, bas=.35), kur([A('g3', .48)], .1, 1.3, bas=.35)],
    'zirhdelici': [kur([A('m29', 1.05, 3)], .1, 1.5, bas=.3), kur([A('m29', 5.03, 7)], .1, 1.5, bas=.3)],
    'altin': [kur([A('sw', .43, 2.5)], .1, 1.3, bas=.35), kur([A('sw', 4.44)], .1, 1.3, bas=.35)],
    'yedek': [kur([A('sig', .56, .85)], .1, 1.0, yanki=.8), kur([A('sig', 3.85)], .1, 1.0, yanki=.8)],
    'susturucu': [kur([A('sako', 8.07, 8.6)], .1, .55, yanki=.35, ince=1.12), kur([A('sako', 16.07, 16.6)], .1, .55, yanki=.35, ince=1.12)],
    'taretates': [kur([A('g3', .03, .25), A('g3', .26, .47), A('g3', .48), A('g3', .26, .47), A('g3', .03, .25), A('g3', .48)], .066, 1.1, bas=.25), kur([A('g3', .48), A('g3', .03, .25), A('g3', .26, .47), A('g3', .48), A('g3', .26, .47), A('g3', .48)], .064, 1.1, bas=.25)],
    'dronates': [kur([A('tmp', .13, .54), A('tmp', .56), A('tmp', .13, .54), A('tmp', .56), A('tmp', .13, .54)], .067, .9, yanki=.8, ince=1.12), kur([A('tmp', .56), A('tmp', .13, .54), A('tmp', .56), A('tmp', .13, .54), A('tmp', .56)], .065, .9, yanki=.8, ince=1.12)],
}
SEV = {'susturucu': -23, 'yedek': -17, 'dronates': -18, 'taretates': -16}
veri, L = b'', []
with tempfile.TemporaryDirectory() as g:
    for ad, l in S.items():
        for i, Z in enumerate(l):
            Z = bitir(Z, SEV.get(ad, -14)); a = f'pv{ad}' + (f'_{i + 1}' if i else ''); p = f'{g}/{a}.wav'
            with wave.open(p, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((Z.T * 32767).astype('<i2').tobytes())
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', p, '-c:a', 'aac', '-b:a', '128k', p[:-3] + 'm4a'], check=True); b = open(p[:-3] + 'm4a', 'rb').read(); L.append([a, len(b), 'm4a']); veri += b
            print(a, round(Z.shape[1] / SR, 2), 'sn', round(float(lufs(Z.mean(0))), 1), 'LUFS', len(b) // 1024, 'KB')
            for f in glob.glob(os.path.join(KOK, 'assets', 'ses', a + '.*')): os.remove(f)
            if len(sys.argv) > 2: os.replace(p, f'{sys.argv[2]}/{a}.wav')
open(os.path.join(KOK, 'assets', 'paket', 'pvgv.db'), 'wb').write(bytes(np.frombuffer(veri, np.uint8) ^ MASKE)); json.dump(L, open(os.path.join(B, 'gercek.json'), 'w'), indent=0)
from listele import listele; listele()

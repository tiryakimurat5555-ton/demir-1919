# Kaos Düellosu ve Demir Taht sesleri: her tarifin denemelerinden en uygununu seçer, keser, assets/ses'e koyar, src/ses/liste.js'i yeniler.
# python kaossec.py liste.txt <üretim klasörü> [ad,ad]  · Tarifler kaos.txt (400 kart), kaosolay.txt, demirtaht.txt, bogaz.txt ve sonviraj.txt (üretimden önce ', cinematic medieval fantasy sound effect, …' eki konur, bkz. demirtaht.txt başı). Seçim kaossecim.json'da durur; yerlestir.py bu dosyalara dokunmaz.
import sys, glob, os, re, wave, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
import onnxruntime as ort
from scipy.signal import resample_poly
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from transformers import AutoTokenizer
from puan_ozellik import fe
B = os.path.dirname(os.path.abspath(__file__)); KOK = os.path.dirname(os.path.dirname(B)); C = os.path.join(KOK, 'assets', 'ses')
M = glob.glob('/root/.cache/huggingface/hub/models--Xenova--larger_clap_general/snapshots/*')[0]
so = ort.SessionOptions(); so.intra_op_num_threads = 2
A = ort.InferenceSession(M + '/onnx/audio_model.onnx', so); T = ort.InferenceSession(M + '/onnx/text_model.onnx', so); tk = AutoTokenizer.from_pretrained(M)
nz = lambda x: x / np.linalg.norm(x, axis=-1, keepdims=True)
def metin(p): e = tk([p], return_tensors='np'); return nz(T.run(None, {i.name: e[i.name].astype(np.int64) for i in T.get_inputs()})[0])[0]
def ses(y): ft = fe(resample_poly(y / (np.abs(y).max() + 1e-9) * .7, 160, 147)); return nz(A.run(None, {i.name: (ft if i.name == 'input_features' else np.zeros((1, 1), bool)) for i in A.get_inputs()})[0])[0]
YAPAY, KONUS, MUZIK, HISIR = (metin(x) for x in ('artificial electronic synthesizer beep, retro video game sound effect', 'a person speaking words', 'background music melody', 'white noise hiss'))
MANA = [int(l.split('|')[1]) for l in open(os.path.join(KOK, 'src/oyunlar/kaosveri.js'), encoding='utf-8') if l.count('|') == 3 and '//' not in l]; assert len(MANA) == 400
from ozgu import oku as ozgu_oku
OZ = {x['ad']: x for x in ozgu_oku()}  # oyunların kendi sesleri: saniyesi ve çeşit sayısı ozgu.txt'te
KISA = lambda ad: ad[:2] in ('kx', 'dx', 'vx', 'hp') or KM.get(ad, SZ.get(ad, 9)) < 1.6 or bool(re.match(r'yb[a-z]', ad)) or (ad in OZ and OZ[ad]['sure'] < 1.6)
DT = {'dxzar': 1.1, 'dxadim': 1.1, 'dxcek': .7, 'dxdiz': 1.1, 'dxkalkan': .9, 'dxkayip': 1.0, 'dxvergi': 1.0, 'dxgelir': 1.0, 'dxtamir': 1.0, 'dxkonsey': .9, 'dxelendi': 2.8, 'dxejder': 2.6, 'dxkale': 2.4, 'dxbahar': 2.4, 'dxyaz': 2.2, 'dxsonbahar': 2.6, 'dxkis': 2.6, 'dxgorevson': 2.0, 'dxmeydan': 1.9, 'dxkov': 2.0}
SV = {'vxsira': 1.0, 'vxkazan': 3.2, 'vxkaybet': 2.6, 'vxzar': 1.1, 'vxkisa': 1.6, 'vxuzun': 2.1, 'vxbekle': 1.5, 'vxkalkan': .8, 'vxkalkantut': 1.0, 'vxkalkangit': 1.2, 'vxayna': 1.2, 'vxcek': .6, 'vxat': .6, 'vxdagit': 1.2, 'vxdus': 1.0, 'vxtakas': 1.0, 'vxsans': 1.2, 'vxfinis': 2.8, 'vxetap': 2.6, 'vxtuzakpat': 2.0, 'vxagac': 2.0, 'vxkum': 1.8, 'vxgazyok': 1.6}
YB = {'ybal': .8, 'ybcek': .6, 'ybat': .6, 'ybsil': .5, 'ybhareket': 1.0, 'ybkilit': 1.1, 'ybseviye': 1.3, 'ybop': 1.8, 'ybmayin': 1.9, 'ybborda': 2.0, 'ybada': 2.0, 'ybbat': 3.0, 'ybkazan': 3.2, 'ybuzul': 2.8, 'ybgorevson': 1.6, 'ybsira': .8, 'ybtur': 1.4, 'ybhasar': 1.0, 'ybkalkan': .9, 'ybyol': 1.4}
HP = {l.split('|')[0]: float(l.split('|')[1]) for l in open(os.path.join(B, 'hirsiz.txt'), encoding='utf-8') if l[0] != '#' and l.strip()}
KM = {l.split('|')[0]: float(l.split('|')[1]) for l in open(os.path.join(B, 'kiyamet.txt'), encoding='utf-8') if l[0] != '#' and l.strip()}
SZ = {l.split('|')[0]: float(l.split('|')[1]) for d in ('sizma.txt', 'kiyi.txt', 'duduk.txt', 'kure.txt', 'patron.txt', 'halka.txt', 'makinist.txt', 'davetli.txt', 'kulehatti.txt') for l in open(os.path.join(B, d), encoding='utf-8') if l[0] != '#' and l.strip()}
def sure(ad):
    if ad in SZ: return SZ[ad]
    if ad in HP: return HP[ad]
    if ad in KM: return KM[ad]
    if ad[0] == 'y' and ad not in OZ: return YB.get(ad, 1.3 if re.match(r'yb[a-z]', ad) else 2.8 if ad[:2] == 'yu' else 2.4 if ad[:2] in ('yg', 'yo', 'yk', 'yq') else 2.0)
    if ad in OZ: return OZ[ad]['sure']
    # pahalı kart daha uzun, oyunun sık olayları kısa
    if ad[:2] == 'kd': return 2.3 if MANA[int(ad[2:])] >= 5 else 1.9 if MANA[int(ad[2:])] >= 3 else 1.6
    if ad[0] == 'd': return DT.get(ad, 2.6 if ad[:2] in ('de', 'dg') else 2.2 if ad[:2] in ('da', 'dk', 'dz', 'dm') else 1.5)
    if ad[0] == 'v': return SV.get(re.sub(r'_\d+$', '', ad), 2.6 if ad[:2] in ('vh', 'vc') else 2.3 if ad[:2] in ('vo', 'vr') else 1.5 if ad[:2] in ('vx', 'vp') else 2.0)
    return 2.0 if ad[:2] == 'kg' else {'kxelbitti': 2.4, 'kxyorgun': 1.4, 'kxdiz': 1.2, 'kxbirimgit': 1.0, 'kxkirik': 1.0}.get(ad, .8)
def kes(y, L, onde):
    e = zarf(y); h = SR // 50; z = e[::h] / e.max(); n = int(L * 50); ilk = max(0, int(np.argmax(z > .05)) - 1); iyi = (-1, ilk)
    for i in range(ilk, max(ilk + 1, len(z) - 12)):
        once = z[max(0, i - 3):i].mean() if i else 0
        if i > ilk and once > .16: continue  # sesin ortasından kesme
        w = z[i:i + n]; p = (w ** .7).sum() + 6 * w.max() - .1 * max(0, int(np.argmax(w)) - 30)
        if p > iyi[0] * 1.08: iyi = (p, i)
    b = max(0, iyi[1] * h - 130); g = 0
    for _ in range(3):  # asıl ses gecikmesin
        e = zarf(y[b:][:int(L * SR)]); q = max(0, int(np.argmax(e > .17 * e.max())) - int(onde * SR)); b += q; g += q
    x = y[b:][:int(L * SR)].copy(); m = min(len(x), int(.03 * SR)) if g > 0 else 0; x[:m] *= np.linspace(0, 1, m); e = zarf(x); s = np.where(e > .012 * e.max())[0]; return x[:min(len(x), s[-1] + int(.05 * SR))]
def bitir(y, duzey):
    y = sosfilt(butter(2, 45, 'hp', fs=SR, output='sos'), tizkis(y / np.abs(y).max())); y[:88] *= np.linspace(0, 1, 88); n = int(min(.4 * len(y), .6 * SR)); y[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
    g = min(10 ** ((duzey - lufs(y)) / 20), .8 * 1.78 / np.abs(y).max()); z = y * g; e = maximum_filter1d(np.abs(z), 221); return np.clip(z * uniform_filter1d(np.minimum(1, .8 / (e + 1e-9)), 221), -.95, .95)
S = {}; yol = os.path.join(B, 'kaossecim.json'); K = json.load(open(yol)) if os.path.exists(yol) else {}; yalniz = sys.argv[3].split(',') if len(sys.argv) > 3 else None
L = [l.strip().split('|') for l in open(sys.argv[1]) if l.strip()]; G = {}
for ad, _, _, pr in L:
    if yalniz and ad not in yalniz: continue
    te = metin(pr.split(', cinematic')[0].split(', mystery mansion')[0].split(', medieval fantasy')[0].split(', car racing')[0].split(', close microphone')[0]); V = []
    for f in sorted(glob.glob(f'{sys.argv[2]}/{ad}_[0-9]*.wav')):
        no = f[len(sys.argv[2]) + len(ad) + 2:-4]
        if not no.isdigit(): continue
        y = oku(f)
        if np.abs(y).max() < .02: continue
        x = kes(y, sure(ad), .04 if KISA(ad) else .2)
        if len(x) < .12 * SR: continue
        a = ses(x); V.append((float((-.12 if len(x) < .7 * SR and not KISA(ad) else 0) + te @ a - .35 * YAPAY @ a - .25 * max(0, KONUS @ a) - .2 * max(0, MUZIK @ a) - .1 * max(0, HISIR @ a)), float(te @ a), int(no), x, a))
    if not V: print('YOK', ad); continue
    V.sort(key=lambda v: -v[0]); S[ad] = V
def yakin(ad, a): return max(((float(a @ G[q]), q) for q in G if q != ad), default=(0, ''))
def yaz(ad, v):
    y = bitir(v[3], -21 if KISA(kok(ad)) else -19.5); p = os.path.join(C, ad + '.wav')
    for q in glob.glob(p[:-3] + '*'): os.remove(q)
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
    if not KISA(kok(ad)) or len(y) > (.85 if kok(ad) in OZ else 1.3) * SR: subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', p, '-c:a', 'aac', '-b:a', '96k', p[:-3] + 'm4a'], check=True); os.remove(p)
    return round(len(y) / SR, 2), round(float(lufs(y)), 1)
kok = lambda ad: ad if ad in S else re.sub(r'_\d+$', '', ad)
for ad, V in S.items():  # birbirine çok benzeyen iki ses kalmasın
    v = max(V, key=lambda v: v[0] - .5 * max(0, yakin(ad, v[4])[0] - .72))
    G[ad] = v[4]; K[ad] = {'no': v[2], 'puan': round(v[0], 3), 'uyum': round(v[1], 3), 'yakin': yakin(ad, v[4])}; K[ad]['sure'], K[ad]['lufs'] = yaz(ad, v)
    for n, w in enumerate([w for w in V if w is not v][:OZ[ad]['cesit'] - 1 if ad in OZ else 0]): yaz(f'{ad}_{n + 2}', w)
json.dump(K, open(yol, 'w'), ensure_ascii=False, indent=0)
from listele import listele; listele()
print('ZAYIF', sorted((k['uyum'], a) for a, k in K.items())[:40]); print('YAKIN', sorted(((k['yakin'][0], a, k['yakin'][1]) for a, k in K.items()), reverse=True)[:25])

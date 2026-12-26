# Uzun kayıtlardan tek tek vuruşları keser ve ölçer: python kes.py liste.txt <kayıt klasörü> <kesit klasörü> [ad,ad]
# Kesit adı: ad_<kayıt>-<vuruş>. Puan: tarife uyum eksi yapay ses benzerliği (CLAP). sus: vuruş ile oda gürültüsü arası dB.
import sys, glob, os, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
import onnxruntime as ort
from scipy.signal import resample_poly
from transformers import AutoTokenizer
from puan_ozellik import fe
M = glob.glob('/root/.cache/huggingface/hub/models--Xenova--larger_clap_general/snapshots/*')[0]
so = ort.SessionOptions(); so.intra_op_num_threads = 2
A = ort.InferenceSession(M + '/onnx/audio_model.onnx', so); T = ort.InferenceSession(M + '/onnx/text_model.onnx', so); tk = AutoTokenizer.from_pretrained(M)
nz = lambda x: x / np.linalg.norm(x, axis=-1, keepdims=True)
def metin(p): e = tk([p], return_tensors='np'); return nz(T.run(None, {i.name: e[i.name].astype(np.int64) for i in T.get_inputs()})[0])[0]
def ses(y): ft = fe(resample_poly(y / (np.abs(y).max() + 1e-9) * .7, 160, 147)); return nz(A.run(None, {i.name: (ft if i.name == 'input_features' else np.zeros((1, 1), bool)) for i in A.get_inputs()})[0])[0]
YAPAY = metin('artificial electronic synthesizer beep, video game sound effect'); TARIF = dict(l.strip().split('|') for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tarif.txt')) if l.strip() and l[0] != '#')
liste, D, C = sys.argv[1:4]; yalniz = sys.argv[4].split(',') if len(sys.argv) > 4 else None; os.makedirs(C, exist_ok=True)
def olaylar(y):
    h = SR // 100; e = np.array([np.sqrt(np.mean(y[i:i + h] ** 2)) for i in range(0, len(y) - h, h)]); db = 20 * np.log10(e + 1e-7); taban = np.percentile(db, 20); tepe = db.max()
    ust = max(taban + 12, tepe - 26); alt = max(taban + 5, tepe - 40); l = []; i = 0
    while i < len(db):
        if db[i] > ust:
            j = i; son = i
            while j < len(db) and j - son < 14: # 140 ms sessizlik olayı bitirir
                if db[j] > alt: son = j
                j += 1
            b = i
            while b > 0 and i - b < 6 and db[b - 1] > alt: b -= 1
            l.append((b * h, min(len(y), (son + 4) * h), db[i:son + 1].max() - taban)); i = j
        else: i += 1
    return l
for l in open(liste):
    if l[0] == '#' or not l.strip(): continue
    ad, tur, sn, _ = l.strip().split('|')
    if yalniz and ad not in yalniz: continue
    te = metin(TARIF[ad]); V = []
    for f in sorted(glob.glob(f'{D}/{ad}_*.wav')):
        no = f.rsplit('_', 1)[1][:-4]; y = oku(f); O = olaylar(y) if tur == 'tek' else [(0, len(y), 0)]
        for k, (b, c, sus) in enumerate(O):
            z = y[max(0, b - 130):c]
            if len(z) < .03 * SR: continue
            a = ses(z); S = np.abs(np.fft.rfft(z)) ** 2; fr = np.fft.rfftfreq(len(z), 1 / SR); en = zarf(z); E = en[::441] / en.max(); vur = int(((E[1:] > .3) & (E[:-1] <= .3)).sum() + (E[0] > .3))
            n = f'{no}-{k}'; V.append((float(te @ a) - .5 * float(YAPAY @ a), n, len(z) / SR, sus, vur, 100 * S[fr > 5000].sum() / S.sum(), 20 * np.log10(np.abs(z).max() + 1e-9)))
            with wave.open(f'{C}/{ad}_{n}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(z, -1, 1) * 32767).astype('<i2').tobytes())
    print(f'{ad:11s}' + ' | '.join(f'{n} {p:.2f} {s:.2f}s sus{u:.0f} v{v} tiz{t:.0f} {d:.0f}dB' for p, n, s, u, v, t, d in sorted(V, reverse=True)[:9]), flush=True)

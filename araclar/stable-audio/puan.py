# Adayları ölçer: tarife uyum (CLAP) ve teknik ölçüler. python puan.py liste.txt <aday klasörü>
import sys, glob, os, collections, numpy as np, onnxruntime as ort
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
from scipy.signal import resample_poly
from transformers import AutoTokenizer
M = glob.glob('/root/.cache/huggingface/hub/models--Xenova--larger_clap_general/snapshots/*')[0]
A = ort.InferenceSession(M + '/onnx/audio_model.onnx'); T = ort.InferenceSession(M + '/onnx/text_model.onnx'); tk = AutoTokenizer.from_pretrained(M)
_h = lambda f: np.where(f >= 1000, 15 + np.log(np.maximum(f, 1e-9) / 1000) * 27 / np.log(6.4), 3 * f / 200)
_f = lambda m: np.where(m >= 15, 1000 * np.exp(np.log(6.4) / 27 * (m - 15)), 200 * m / 3)
fq = np.linspace(0, 24000, 513); mf = _f(np.linspace(_h(np.array(50.)), _h(np.array(14000.)), 66)); df = np.diff(mf); sl = mf[None] - fq[:, None]
FB = np.maximum(0, np.minimum(-sl[:, :-2] / df[:-1], sl[:, 2:] / df[1:])) * (2 / (mf[2:] - mf[:-2]))[None]
def fe(z):
    n = 480000; z = np.tile(z, n // len(z)); z = np.pad(np.pad(z, (0, n - len(z))), 512, mode='reflect'); w = np.hanning(1025)[:-1]
    return 10 * np.log10(np.maximum(np.abs(np.fft.rfft(np.stack([z[i:i + 1024] * w for i in range(0, len(z) - 1023, 480)]), axis=1)) ** 2 @ FB, 1e-10))[None, None].astype(np.float32)
nz = lambda x: x / np.linalg.norm(x, axis=-1, keepdims=True)
for l in open(sys.argv[1]):
    if l[0] == '#' or not l.strip(): continue
    ad, s, sn, pr = l.strip().split('|'); e = tk([pr], return_tensors='np')
    te = nz(T.run(None, {i.name: e[i.name].astype(np.int64) for i in T.get_inputs()})[0])[0]; V = []
    for f in sorted(glob.glob(f'{sys.argv[2]}/{ad}_*.wav')):
        y = oku(f); z = resample_poly(y / (np.abs(y).max() + 1e-9) * .7, 160, 147); ft = fe(z)
        ae = nz(A.run(None, {i.name: (ft if i.name == 'input_features' else np.zeros((1, 1), bool)) for i in A.get_inputs()})[0])[0]
        en = zarf(y); ep = en.max(); S = np.abs(np.fft.rfft(y)) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR); E = en[::441] / ep
        vur = int(((E[1:] > .25) & (E[:-1] <= .25)).sum() + (E[0] > .25))  # kaç ayrı vuruş
        V.append((float(te @ ae), f.rsplit('_', 1)[1][:-4], 20 * np.log10(np.abs(y).max() + 1e-9), np.argmax(E > .1) * .01, (E > .1).nonzero()[0][-1] * .01, vur, 100 * S[fr > 5000].sum() / S.sum(), fr[S.argmax()]))
    print(f'{ad:12s}' + ' | '.join(f'{n} {c:.2f} {t:.0f}dB {b:.2f}-{q:.2f} v{v} tiz{z:.0f} f{f0:.0f}' for c, n, t, b, q, v, z, f0 in sorted(V, reverse=True)))

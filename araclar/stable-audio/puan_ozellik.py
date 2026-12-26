# CLAP için mel öznitelikleri
import numpy as np
_h = lambda f: np.where(f >= 1000, 15 + np.log(np.maximum(f, 1e-9) / 1000) * 27 / np.log(6.4), 3 * f / 200)
_f = lambda m: np.where(m >= 15, 1000 * np.exp(np.log(6.4) / 27 * (m - 15)), 200 * m / 3)
fq = np.linspace(0, 24000, 513); mf = _f(np.linspace(_h(np.array(50.)), _h(np.array(14000.)), 66)); df = np.diff(mf); sl = mf[None] - fq[:, None]
FB = np.maximum(0, np.minimum(-sl[:, :-2] / df[:-1], sl[:, 2:] / df[1:])) * (2 / (mf[2:] - mf[:-2]))[None]
def fe(z):
    n = 480000; z = np.tile(z, n // len(z)); z = np.pad(np.pad(z, (0, n - len(z))), 512, mode='reflect'); w = np.hanning(1025)[:-1]
    return 10 * np.log10(np.maximum(np.abs(np.fft.rfft(np.stack([z[i:i + 1024] * w for i in range(0, len(z) - 1023, 480)]), axis=1)) ** 2 @ FB, 1e-10))[None, None].astype(np.float32)

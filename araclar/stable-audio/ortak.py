import subprocess, numpy as np
from scipy.signal import butter, sosfilt, lfilter
SR = 44100
def oku(f):
    h = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(h, np.float32).astype(float)
def lufs(y):  # BS.1770 K ağırlığı, kapılı, 100 ms blok
    z = lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], y))
    n = SR // 10; z = np.concatenate([z, np.zeros(max(0, n - len(z)))])
    g = np.array([np.mean(z[i:i + n] ** 2) for i in range(0, len(z) - n + 1, n * 3 // 4)]); g = g[-.691 + 10 * np.log10(g + 1e-12) > -70]
    if not len(g): return -99.
    g = g[g > g.mean() / 10]; return -.691 + 10 * np.log10(g.mean())
def zarf(y): return np.sqrt(np.convolve(y ** 2, np.ones(221) / 221, 'same'))
def bastan(y, esik=.06):  # sesten önceki boşluğu at
    e = zarf(y); return y[max(0, np.where(e > esik * e.max())[0][0] - int(.004 * SR)):]
def tizkis(y):  # yalnız kulağı tırmalayacak kadar tiz olanı en çok 6 dB yumuşatır, doğal parlaklık kalır
    S = np.abs(np.fft.rfft(y)) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR); t = S[fr > 5000].sum() / S.sum()
    if t > .5: y = y - sosfilt(butter(1, 6000, 'hp', fs=SR, output='sos'), y) * (1 - 10 ** (-(t - .4) * 10 / 20))
    return y

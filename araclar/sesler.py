# Masabaşı sesleri: hepsi kodla üretilir. Çalıştır: python3 araclar/sesler.py  (assets/ses/*.wav)
# Ses dili: gerçek masa nesneleri. Kâğıt = kısa gürültü, taş = kısa tınılı vuruş, zar = tahtada seken vuruşlar.
# Melodili sesler re majör beşli dizide (re mi fa# la si), aynı "çini" tınısıyla.
import numpy as np, os
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 32000
R = np.random.default_rng(6)
D = os.path.join(os.path.dirname(__file__), '..', 'assets', 'ses')
N = dict(re=587.33, mi=659.25, fa=739.99, la=880.0, si=987.77, RE=1174.66, FA=1479.98, LA=1760.0, la0=440.0, re0=293.66, si0=493.88, fa0=369.99)
t = lambda s: np.arange(int(SR * s)) / SR
def suz(x, alt, ust):
    return sosfilt(butter(2, [alt, min(ust, SR * .47)], 'band', fs=SR, output='sos'), x)
def koy(tuval, x, an):
    i = int(an * SR); n = min(len(x), len(tuval) - i)
    if n > 0: tuval[i:i + n] += x[:n]
    return tuval
def bos(s): return np.zeros(int(SR * s))
def vurus(f, sure=.09, sert=1., ahsap=.6):
    # Kemik/ahşap taş: üç tınlama kipi + tık
    a = t(sure); x = sum(g * np.sin(2*np.pi*f*k*a) * np.exp(-a/(sure*s)) for k, g, s in ((1, 1, .22), (2.71, .5, .13), (5.1, .25, .07)))
    x += suz(R.normal(size=len(a)), 1500, 9000) * np.exp(-a/.004) * .5 * sert
    x += np.sin(2*np.pi*190*a) * np.exp(-a/.03) * ahsap
    return x
def cini(f, sure=.7, g=1.):
    a = t(sure); x = np.zeros(len(a))
    for k, q, s in ((1, 1, .32), (2.0, .35, .2), (3.01, .18, .12), (5.4, .08, .05)): x += q * np.sin(2*np.pi*f*k*a) * np.exp(-a/(sure*s))
    return g * x * np.minimum(1, a/.003)
def kagit(sure=.12, alt=1200, ust=8000, tepe=.25):
    a = t(sure); z = np.minimum(a/(sure*tepe), 1) * np.exp(-np.maximum(a - sure*tepe, 0)/(sure*.25))
    return suz(R.normal(size=len(a)), alt, ust) * z
def melodi(notalar, adim=.09, sure=.6):
    x = bos(adim * len(notalar) + sure)
    for i, n in enumerate(notalar):
        for f in (n if isinstance(n, tuple) else (n,)): koy(x, cini(N[f], sure), i * adim)
    return x
S = {}
x = bos(.2); koy(x, kagit(.09), 0); koy(x, vurus(320, .06, .4, .8) * .6, .05); S['kart'] = x
x = bos(.26); koy(x, kagit(.2, 1500, 9000, .6), 0); S['cek'] = x
x = bos(.95)
for i in range(16): koy(x, kagit(.05, 1500, 9000) * R.uniform(.5, 1), i * .035)
koy(x, kagit(.25, 700, 5000, .5), .62); koy(x, vurus(260, .08, .3) * .7, .82); S['karistir'] = x
x = bos(.62)
for i in range(4): koy(x, kagit(.1), i * .11); koy(x, vurus(330, .05, .3) * .35, i * .11 + .05)
S['dagit'] = x
x = bos(.5)
for i in range(5): koy(x, kagit(.08) * .8, i * .045)
koy(x, cini(N['la'], .35) * .35, .2); S['topla'] = x
S['tas'] = vurus(950, .12)
x = bos(.3); koy(x, vurus(1250, .06, .6, .1) * .5, 0); koy(x, vurus(850, .1), .11); S['tascek'] = x
x = bos(1.2)
for i in range(34): koy(x, vurus(R.uniform(700, 1500), .06, .8, .3) * R.uniform(.25, .8), R.uniform(0, 1.0))
S['taskaristir'] = x
x = bos(.95)
an = 0
for f in (0, .07, .16, .2, .3, .37, .46, .5, .57, .62): koy(x, vurus(R.uniform(1300, 2100), .05, 1.2, 1.1) * (1 - f), f)
S['zar'] = x
x = bos(.28); koy(x, vurus(2300, .07, .7, .1) * .6, 0); koy(x, vurus(2050, .09, .7, .2) * .8, .07); S['pul'] = x
x = bos(.5)
for i in range(4): koy(x, vurus(500 + i * 90, .05, .6) * .5, i * .07 * (1 + i * .05))
koy(x, vurus(600, .14), .34); S['dus'] = x
S['pas'] = melodi(['la0'], .1, .22) * .7
S['teklif'] = melodi(['la0', 're'], .08, .3)
S['ihale'] = melodi(['re', 'la'], .1, .45)
S['tekkart'] = melodi(['la', 'la'], .14, .35)
S['pisti'] = melodi(['re', 'fa', 'la', ('RE', 'FA')], .075, .7)
S['elbitti'] = melodi(['la', 'fa', ('re', 'la')], .13, .8)
S['bitis'] = melodi(['re', 'la', 're', ('la', 'RE')], .12, .9)
S['kazandin'] = melodi(['re', 'fa', 'la', 'RE', 'la', 'RE', ('RE', 'FA', 'LA')], .11, 1.3)
S['kaybettin'] = melodi(['la', 'fa', 'mi', ('re0', 're')], .19, 1.0) * .8
S['sira'] = melodi(['la', 'RE'], .1, .5)
a = t(.35); S['ceza'] = (np.sin(2*np.pi*(230 - 160*a)*a) + .5*np.sin(2*np.pi*(345 - 240*a)*a)) * np.exp(-a/.11) * np.minimum(1, a/.004)
x = bos(.42); koy(x, kagit(.18, 500, 5000, .7), 0); koy(x, vurus(240, .2, 1.3, 1.6), .15); S['saldiri'] = x
S['zil'] = cini(N['RE'], .5)
a = t(.6); S['yol'] = suz(np.cumsum(R.normal(size=len(a))), 70, 420) * np.sin(np.pi * a / .6) ** 1.5
a = t(.5); f = 380 + 260*np.exp(-a/.08); S['su'] = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-a/.09) * .7 + suz(R.normal(size=len(a)), 400, 2600) * np.exp(-a/.14) * .8
a = t(.6); S['iska'] = suz(R.normal(size=len(a)), 500, 3500) * np.minimum(1, a/.02) * np.exp(-a/.15)
a = t(.7); S['isabet'] = suz(R.normal(size=len(a)), 60, 900) * np.exp(-a/.13) * 2 + np.sin(2*np.pi*(90 - 50*a)*a) * np.exp(-a/.16)
x = bos(1.5); koy(x, S['isabet'], 0); a = t(1.1)
koy(x, sum(np.sin(2*np.pi*np.cumsum(R.uniform(180, 420) + 60*np.sin(2*np.pi*R.uniform(5, 11)*a))/SR) for _ in range(5)) * .16 * np.sin(np.pi*a/1.1), .35); S['batti'] = x
S['katildi'] = melodi(['re', 'mi'], .09, .35); S['ayrildi'] = melodi(['mi', 're'], .09, .35)
S['mesaj'] = melodi(['si', 'RE'], .06, .3) * .8
S['dugme'] = vurus(1050, .05, .5, .4) * .6
S['secildi'] = vurus(1500, .06, .4, .2) * .7; S['birakildi'] = vurus(1000, .06, .4, .2) * .6
S['hata'] = melodi(['si0', 'fa0'], .11, .28)
S['acilis'] = melodi(['re0', 'la0', 're', 'fa', 'la', ('RE', 'la')], .11, 1.3)
SESSIZ = {'dugme', 'secildi', 'birakildi', 'pas'}
os.makedirs(D, exist_ok=True)
for ad, x in S.items():
    n = int(.004 * SR); x = x.copy(); x[-n * 4:] *= np.linspace(1, 0, n * 4); x -= x.mean() * 0
    x = x / np.abs(x).max() * (.32 if ad in SESSIZ else .62)
    wavfile.write(os.path.join(D, ad + '.wav'), SR, (x * 32767).astype(np.int16))
wavfile.write(os.path.join(D, 'sessiz.wav'), 8000, np.zeros(8000 * 2, np.int16))
print(len(S), 'ses', sum(os.path.getsize(os.path.join(D, f)) for f in os.listdir(D)) // 1024, 'KB')

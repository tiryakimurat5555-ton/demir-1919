# Kule Hattı ses güncellemesi (2 Ocak 2027, kule_hatti_ses_guncelleme.zip): 3 iniş yenilenir, birime özel vuruş (khw + kart), yıkılış (khq + kart) ve kesintisiz yürüyüş (khb + kart).
# kulehattizip.py ve kulehattiek.py'den SONRA. Kullanım: python kulehattigun.py <güncelleme klasörü> <kule_hatti_ek> <ilk paketin kule_hatti klasörü>. Hangi kartın özel sesi olduğu src/ses/kulehattisoz.js OZEL'dedir, test dosyaları denetler.
import sys
G, EKP, ILKP = sys.argv[1:4]; sys.argv = [sys.argv[0], G, G]
from kulehattiek import *
import kulehattizip as Q
Q.K = G
AD = {a: b for a, b in KART.items() if a not in ('klon', 'isinla', 'iskelet')} | dict(klon='klon_aynacisi', isinla='isinlanma_ustasi', iskelet='iskelet_ordusu')
var = lambda b: os.path.exists(f'{G}/sfx_{b}.ogg'); kul = set()
def koy(ad, l, d):
    for no, b in enumerate(l, 1): kul.add(b); iki(ad, no, sinir(son(al(b), .05), d))
for a, b in AD.items():
    if var('spawn_' + b): koy('khc' + a, ['spawn_' + b], -15.8)
    v = 'klon_ayna' if a == 'klon' else b
    if a == 'sahin': koy('khwsahin', ['atk_sahin'], -17); koy('khwsahinoz', ['atk_sahin2'], -17)  # 2 ya da 3 kez ilki, 1 kez ikincisi: kulehattisoz.js
    elif var('atk_' + v): koy('khw' + a, [x for x in (f'atk_{v}', f'atk_{v}2', f'atk_{v}3') if var(x)], -17)
    if var('die_' + b): koy('khq' + a, ['die_' + b], -17)
H = {**{a: 'H' for a in 'izci suvari kocbasi sahin kartal isinla kurt sentor'.split()}, 'minotor': 'OH', **{a: 'Y' for a in 'sovalye balyoz kusatma golem celik alevkoc kiklop trol'.split()}}
r = np.random.default_rng(7)
def isin(): # ışınlanma ustası: birinci ses 2 ya da 3 kez, sonra ikincisi 1 kez
    l = []
    while len(l) < 99: l += [0] * int(r.integers(2, 4)) + [1]
    return l
for a, b in AD.items():
    bas = f'move_{b}_start' if var(f'move_{b}_start') else None; l = [x for x in ([f'move_{b}_loop'] if bas else [f'move_{b}', f'move_{b}2']) if var(x)]
    if not l: continue
    kul |= set(l) | ({bas} if bas else set()); D = isin() if a == 'isinla' else [(k + int(r.integers(0, 2)) * (k % 3 == 2)) % len(l) for k in range(99)]
    print(yuru(a, bas and f'{G}/sfx_{bas}.ogg', [f'{G}/sfx_{x}.ogg' for x in l], BOY[H.get(a, 'O')], lambda k: D[k]))
# Yönergede kendi döngüsü olmayan birimler: eldeki yürüyüş kaydının baş ve son sessizliği kesilip döngü yapılır (31.4; eskiden 1,7 saniyede bir, birim dursa da çalıyordu)
def kirp(f):
    y = tam(f); e = maximum_filter1d(np.abs(y), 441); k = np.where(e > .06 * e.max())[0]; y, e = y[max(0, k[0] - 200):k[-1]], e[max(0, k[0] - 200):k[-1]]
    sus = uniform_filter1d((e < .03 * e.max()).astype(float), int(.12 * SR)) > .98  # içindeki 0,1 saniyeden uzun sessizlik kısalır (yarasa)
    return y[~sus]
for a, f, h in [(a, f'{ILKP}/sfx_move_{b}.ogg', h) for a, b, h in (('tank', 'steam_tank', 'Y'), ('balon', 'balloon_flight', 'Y'), ('yarasa', 'bats_flutter', 'H'), ('iskelet', 'skeleton_walk', 'H'))] + [(a, f'{EKP}/sfx_move_{b}.ogg', h) for a, b, h in (('kement', 'kementli_avci', 'O'), ('lagim', 'lagim_kazici', 'H'), ('kizak', 'topcu_kizagi', 'Y'), ('albatros', 'firtina_albatrosu', 'O'), ('ayna', 'ayna_yanilsamaci', 'O'), ('miknatis', 'miknatis_ustasi', 'O'))]:
    print(yuru(a, None, [f], BOY[h], al_=kirp))
for f in glob.glob(os.path.dirname(os.path.abspath(__file__)) + '/../../assets/ses/khy[a-z]*'):
    if not os.path.basename(f).startswith('khyikil'): os.remove(f)  # eski aralıklı yürüyüşler
listele(); print('kullanılmayan:', [f for f in sorted(os.path.basename(f)[4:-4] for f in glob.glob(G + '/sfx_*.ogg')) if f not in kul])

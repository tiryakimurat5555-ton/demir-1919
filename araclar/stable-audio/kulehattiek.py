# Kule Hattı ek paket 1: Murat'ın kule_hatti_ek/sfx_*.ogg seslerini yerleştirir. kulehattizip.py'den SONRA. Kullanım: python kulehattiek.py <kule_hatti_ek> <ilk paketin kule_hatti klasörü>
# Köprü sesleri yalnız sol (s) ve sağ (g) yazılır, çeşitler _2, _3 (ses.js secCesit rastgele seçer).
# Kesintisiz yürüyüş: khb = başlangıç + 3 saniyede sönen döngü, khd = 6 saniyelik yumuşak pencereli döngü (surus.js `dongu` iki oynatıcıyı yarım boy arayla çalar, toplamları düz kalır).
# Paketteki silindir ve zeplin _loop dosyaları BOŞ (tam sessiz) geldi: yerlerine ilk paketin tekerlek ve balon uçuşu konur. Dolusu gelirse DON'dan o satırı sil.
import sys
EK, ILK = sys.argv[1:3]; sys.argv = [sys.argv[0], ILK]
from kulehattizip import *
import kulehattizip as Q
from scipy.signal import resample
Q.K = EK
def iki(ad, no, y, hiz='96k'):
    g = int(.0004 * SR); uz = sosfilt(butter(1, 3500, 'lp', fs=SR, output='sos'), np.concatenate([np.zeros(g), y[:-g]])) * .3
    for ek, (L, R) in {'s': (y * 1.05, uz), 'g': (uz, y * 1.05)}.items(): yaz(ad + ek + ('' if no == 1 else f'_{no}'), np.stack([L, R], 1), hiz)
AD = dict(kement='kementli_avci', lagim='lagim_kazici', kizak='topcu_kizagi', silindir='civili_silindir', albatros='firtina_albatrosu', zeplin='barut_zeplini', ayna='ayna_yanilsamaci', miknatis='miknatis_ustasi', akrep='kristal_akrep', semender='lav_semenderi', davul='sismik_davul', ag='ag_tuzak')
L = {}
for a, b in AD.items():
    L['khc' + a] = ['spawn_' + b]; L['khv' + a] = ['atk_' + b]
    if a not in ('kement', 'lagim'): L['kho' + a] = ['die_' + b]
    if a in ('kement', 'lagim', 'kizak', 'albatros', 'ayna', 'miknatis'): L['khy' + a] = ['move_' + b]
L['khcakrep'] += ['spawn_kristal_akrep2', 'spawn_kristal_akrep3']; L['khoakrep'] += ['die_kristal_akrep2']; L['khodavul'] += ['die_sismik_davul2']; L['khvdavul'] += ['atk_sismik_davul2']; L['khvag'] += ['atk_ag_tuzak2']
for a in ('akrep', 'semender'): L['khv' + a] += [f'atk_{AD[a]}{i}' for i in (2, 3)]
L['khclagim'], L['khvlagimcik'] = ['move_lagim_kazici'], ['spawn_lagim_kazici']  # kart sürülünce kazar, yüzeye çıkınca çıkış sesi
L |= dict(khvkizakvar=['hit_topcu_kizagi'], khvalbahazir=['charge_firtina_albatrosu'], khvaynasahte=['atk2_ayna_yanilsamaci'], khvkementcek=['pull_kementli_avci'], khvmiknatiscek=['pull_miknatis_ustasi'], khcters=['spell_ters_ruzgar'], khcgecit=['spell_cift_yonlu_gecit', 'spell_cift_yonlu_gecit2'])
DON = dict(silindir='move_wheels_creak', zeplin='move_balloon_flight')
kul = set()
for ad, l in L.items():
    for no, b in enumerate(l, 1): kul.add(b); t = ad[:3]; iki(ad, no, sinir(son(al(b), .05), -18 if t == 'khy' else -17 if t in ('khv', 'kho') else -15.8))
for a in ('silindir', 'zeplin', 'akrep', 'semender'):
    bas = al(f'move_{AD[a]}_start'); bas = sinir(bas, -18); kul |= {f'move_{AD[a]}_start'}
    if a in DON: y = oku(f'{ILK}/sfx_{DON[a]}.ogg'); y = y[int(.05 * SR):-int(.1 * SR)]; n = int(.25 * SR); w = np.sin(np.linspace(0, np.pi / 2, n)); k = y[-n:].copy(); y = y[:-n]; y[:n] = y[:n] * w + k * w[::-1]
    else: y = oku(f'{EK}/sfx_move_{AD[a]}_loop.ogg')[:int({'akrep': .51, 'semender': .56}[a] * SR)]; y = resample(y, int(round(3 * SR / round(3 * SR / len(y))))); kul |= {f'move_{AD[a]}_loop'}
    N = 6 * SR; y = np.tile(y, N // len(y) + 2)[:N]; y = sinir(y, -18); w = np.sin(np.pi * np.arange(N) / N) ** 2; iki('khd' + a, 1, y * w)
    iki('khb' + a, 1, np.concatenate([bas, y[:N // 2] * np.cos(np.linspace(0, np.pi / 2, N // 2)) ** 2])); print(a, 'başlangıç', round(len(bas) / SR, 3), 'sn')
listele(); print('kullanılmayan:', [f for f in sorted(os.path.basename(f)[4:-4] for f in glob.glob(EK + '/sfx_*.ogg')) if f not in kul])

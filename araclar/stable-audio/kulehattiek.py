# Kule Hattı ek paket 1: Murat'ın kule_hatti_ek/sfx_*.ogg seslerini yerleştirir. kulehattizip.py'den SONRA. Kullanım: python kulehattiek.py <kule_hatti_ek> <ilk paketin kule_hatti klasörü>
# Köprü sesleri yalnız sol (s) ve sağ (g) yazılır, çeşitler _2, _3 (ses.js secCesit rastgele seçer).
import sys, subprocess
EK, ILK = sys.argv[1:3]; sys.argv = [sys.argv[0], ILK]
from kulehattizip import *
import kulehattizip as Q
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
# Kesintisiz yürüyüş tek dosyadır: başlangıç (varsa) + birimin köprüyü geçmesinden uzun süren döngü (BOY: hızlı 10, orta 15, yavaş 24 saniye; Sakin tempo hesaba katıldı). Örnek örnek eklenir, ek yerinde 4 ms geçiş var, ses düzeyi ikisi için birdir:
# telefonda zamanlayıcıyla birleştirmek boşluk ya da çift vuruş bırakıyordu. Gerçek boy dosyanın kendi kaydındadır (ffmpeg son bloğu sessizlikle doldurur).
def tam(f):
    y = oku(f); n = int(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=duration_ts', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().strip(',')); return y[:min(n, len(y))]
def ekle(l, g=int(.004 * SR)):
    w = np.linspace(0, 1, g); y = np.zeros(sum(map(len, l)) - g * (len(l) - 1)); k = 0
    for i, x in enumerate(l): x = x.copy(); x[:g] *= w if i else 1; x[-g:] *= w[::-1] if i < len(l) - 1 else w[::-1]; y[k:k + len(x)] += x; k += len(x) - g
    return y
BOY = dict(H=10, OH=12, O=15, Y=24)
def yuru(ad, bas, donler, boy, sec=None, al_=tam):
    """bas: başlangıç dosyası ya da None, donler: döngü dosyaları, sec(k): k. turda hangi çeşit çalınır"""
    D = [al_(f) for f in donler]; assert all(np.abs(d).max() > .01 for d in D), ad + ' döngüsü sessiz'
    D = [d * 10 ** ((-18 - lufs(d)) / 20) for d in D] if len(D) > 1 else D; l = []; b = 0
    if bas: x = tam(bas); i = int(np.argmax(np.abs(x) > .02 * np.abs(x).max())); l = [x[max(0, i - 100):]]; b = len(l[0])
    n = 0; k = 0
    while n < boy * SR: d = D[sec(k) if sec else 0]; l.append(d); n += len(d) - int(.004 * SR); k += 1
    y = ekle(l); kz = min(10 ** ((-18 - lufs(y[b:])) / 20), 20); y = y * kz; e = maximum_filter1d(np.abs(y), 221); iki('khb' + ad, 1, y * uniform_filter1d(np.minimum(1, .9 / (e + 1e-9)), 221), '64k')
    return f'{ad} {b / SR:.2f}+{len(y) / SR - b / SR:.1f} sn, {20 * np.log10(kz):+.0f} dB'
if __name__ == '__main__':
    kul = set()
    for ad, l in L.items():
        for no, b in enumerate(l, 1): kul.add(b); t = ad[:3]; iki(ad, no, sinir(son(al(b), .05), -18 if t == 'khy' else -17 if t in ('khv', 'kho') else -15.8))
    for a, h in dict(silindir='O', zeplin='Y', akrep='H', semender='O').items(): kul |= {f'move_{AD[a]}_start', f'move_{AD[a]}_loop'}; print(yuru(a, f'{EK}/sfx_move_{AD[a]}_start.ogg', [f'{EK}/sfx_move_{AD[a]}_loop.ogg'], BOY[h]))
    listele(); print('kullanılmayan:', [f for f in sorted(os.path.basename(f)[4:-4] for f in glob.glob(EK + '/sfx_*.ogg')) if f not in kul])

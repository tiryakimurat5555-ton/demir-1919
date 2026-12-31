# Makinist ve Son Davetli'nin tek vuruşlarını dolgunlaştırır (28.1 dersi: ince sesler "cılız" bulunuyor): kaossec.py'nin seçtiği deneme tarifteki süreye uzatılır, tok alt ses ve mekânın yankısı eklenir, düzeyi yükselir.
# Sıra: toplu.py, kaossec.py (ikisi de), python trenkonak.py <deneme klasörleri…>, makinistses.py - -, davetlises.py -. kaossec.py bu sesleri yeniden yazarsa hepsi yinelenir.
import sys
KLASOR = sys.argv[1:]; sys.argv = [sys.argv[0], '-', '-']
from halkazengin import *
UI = set('mkkol mkbos mkpuan mkkm mkhaber mksurtme snhazir snyenigorev snsoz snoy snolmaz snizbulas snsayfa snyetenek'.split())
for d in ('makinist.txt', 'davetli.txt'):
    for l in open(os.path.join(B, d), encoding='utf-8'):
        if l[0] == '#' or not l.strip(): continue
        ad, sn, _ = l.split('|'); sn = float(sn); fs = [f for k in KLASOR for f in glob.glob(f"{k}/{ad}_{SEC[ad]['no']}.wav")]; assert fs, ad; y = oku(fs[0]); tren = ad[:2] == 'mk'
        if ad in UI: x = y[basi(y, sn):]; yaz(ad, dolgun(x, max(.55, sn), -19.5, islak=.08, tok=.4, ac=0), None if sn < .7 else '96k'); continue
        uyari = ad[:3] == 'mky' or ad[:4] == 'snis' or ad[:6] == 'snadim'; uz = sn if uyari else min(3.4, sn * 1.2 + .15)
        yaz(ad, dolgun(y[basi(y, sn):], uz, -17 if uyari else -15.8, islak=.1 if tren else .22, tok=.7, ac=.25 if ad[:6] == 'snadim' else .32), '112k')
listele()

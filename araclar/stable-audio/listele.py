# assets/ses'teki sesleri uygulamaya tanıtır: src/ses/liste.js + assets/paket. kaossec.py ve yerlestir.py kendiliğinden çağırır; elle: python listele.py
# Expo bir güncellemede en çok 1000 dosya kabul eder. Bu yüzden oyunlara özgü kart sesleri (PAKETLI) onarlı yirmişerli paket dosyalarda toplanır, telefonda src/ses/paket.js açar.
# Ortak ve sık sesler tek dosyadır: paket açılamazsa onlar çalar. Yeni oyunun kart sesleri de PAKETLI'ye eklenmeli.
import os, glob, re, hashlib, json
B = os.path.dirname(os.path.abspath(__file__)); KOK = os.path.dirname(os.path.dirname(B)); C = os.path.join(KOK, 'assets', 'ses'); H = os.path.join(KOK, 'assets', 'paket')
PAKETLI = re.compile(r'(kd\d|kg\d|v[ksorhp]\d|vc|d[agkzem]\d|u[kdongxl]\d|y[bugqosk]\d|yt\d|hp|q[a-z]|w[a-z]\d|j[a-z]\d|x[hsdvkta]\d|z[bvdaok]\d|pv[a-z]|rh[a-z]|mk[a-z]|sn[a-z]|kh[a-z])')
def listele():
    A = {os.path.basename(f)[:-4]: os.path.basename(f) for f in sorted(glob.glob(C + '/*.*'))}; G = {}
    for a in A:
        if PAKETLI.match(a): G.setdefault("xx" if a[0] == "x" else "zz" if a[0] == "z" else 'jj' if a[0] == 'j' and a[1] != 'x' else 'qg' if a[:2] in ('qa', 'qm', 'qu') else 'wg' if a[:2] in ('wb', 'wm', 'ws', 'wk', 'wo') else a[:2], []).append(a)
    os.makedirs(H, exist_ok=True)
    for f in glob.glob(H + '/*'):
        if os.path.basename(f) != 'pvgv.db': os.remove(f)  # gerçek silah kayıtları yalnız pakettedir (gercek.py), tek dosyaları yoktur
    P, K = {}, []
    for on, l in G.items():
        BOY = 120 if on[0] in "wjxz" and on != "jx" else 60  # 27.0: 20 idi, yer açmak için 60 oldu (telefonlar eski paketleri bir kez yeniden indirdi)
        for i in range(0, len(l), BOY):
            veri = b''; ad = f'{on}{i // BOY:02d}'
            for a in l[i:i + BOY]:
                y = open(os.path.join(C, A[a]), 'rb').read(); P[a] = (len(K), len(veri), len(y), A[a].split('.')[-1]); veri += y
            open(os.path.join(H, ad + '.db'), 'wb').write(veri); K.append((ad, hashlib.md5(veri).hexdigest()[:8]))
    veri = open(os.path.join(H, 'pvgv.db'), 'rb').read(); b = 0
    for a, boy, uz in json.load(open(os.path.join(B, 'gercek.json'))): assert a not in P, a; P[a] = (len(K), b, boy, uz); b += boy
    assert b == len(veri); K.append(('pvgv', hashlib.md5(veri).hexdigest()[:8]))
    t = '// araclar/stable-audio/listele.py yazar, elle değiştirme\nexport const K = {\n' + ''.join(f"  {a}: require('../../assets/ses/{A[a]}'),\n" for a in A if a not in P) + '};\n'
    t += '// Paketteki sesler: ad → [paket sırası, başlangıç, boy, uzantı]\nexport const P = {\n' + ''.join(f"  {a}: [{p[0]}, {p[1]}, {p[2]}, '{p[3]}'],\n" for a, p in P.items()) + '};\n'
    t += '// [ad, içeriğin özeti, dosya]\nexport const PAKETLER = [\n' + ''.join(f"  ['{a}', '{h}', require('../../assets/paket/{a}.db')],\n" for a, h in K) + '];\n'
    open(os.path.join(KOK, 'src', 'ses', 'liste.js'), 'w', encoding='utf-8').write(t)
    n = len(A) - sum(a in A for a in P) + len(K); print(len(A), 'ses,', len(K), 'paket,', n, 'dosya,', sum(os.path.getsize(f) for f in glob.glob(C + '/*.*')) // 1024, 'KB'); assert n < 985, 'Expo sınırı 1000: ozgu.txt sesleri de PAKETLI olmalı'
if __name__ == '__main__': listele()

# ozgu.txt → src/ses/ozgu.js (oyun: [ad, olaylar, söz kuralı]) ve üretim listesi. python ozgu.py [üretim listesinin yazılacağı dosya]
import os, sys, re, json
B = os.path.dirname(os.path.abspath(__file__)); KOK = os.path.dirname(os.path.dirname(B))
EK = ', close microphone, clear realistic foley recording, high quality, no music, no speech'
def oku():
    oyun, L = None, []
    for l in open(os.path.join(B, 'ozgu.txt'), encoding='utf-8'):
        l = l.rstrip('\n')
        if not l or l[0] == '#': continue
        if l[0] == '@': oyun = l[1:]; continue
        p = l.split('|'); L.append(dict(oyun=oyun, ad=p[0], sure=float(p[1]), cesit=int(p[2]), olay=p[3], soz='|'.join(p[4:-1]), tarif=p[-1]))
    assert len({x['ad'] for x in L}) == len(L), [x['ad'] for x in L if [y['ad'] for y in L].count(x['ad']) > 1]
    return L
if __name__ == '__main__':
    L = oku(); G = {}
    for x in L: G.setdefault(x['oyun'], []).append(x)
    t = '// araclar/stable-audio/ozgu.py yazar (ozgu.txt\'ten), elle değiştirme. Oyunun kendi sesleri, ilk uyan kural geçerlidir: [ses, sunucunun olayları (* hepsi, - sessiz yolladığı söz), söz kuralı]\nexport const OZGU = {\n'
    for o, l in G.items(): t += f'  {o}: [\n' + ''.join(f"    ['{x['ad']}', {json.dumps(x['olay'].split(','))}" + (f", /{x['soz']}/i" if x['soz'] else '') + '],\n' for x in l) + '  ],\n'
    open(os.path.join(KOK, 'src/ses/ozgu.js'), 'w', encoding='utf-8').write(t + '};\n')
    if len(sys.argv) > 1: open(sys.argv[1], 'w').write(''.join(f"{x['ad']}|a|4|{x['tarif']}{EK}\n" for x in L))
    print(len(L), 'ses,', sum(x['cesit'] for x in L), 'çeşitle')

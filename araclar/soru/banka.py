# Murat'ın Bilgi Yarışması soru bankasını (bilgi_yarismasi_soru_bankasi.zip, 2 Ocak 2027) oyuna çevirir: sunucu/sorularTr.js. Kullanım: python3 banka.py <zip'in açıldığı klasör>
# cakisan.json: oyundaki 572 soruyla ya da paketin kendi içinde çakışanlar (elenen: benzeri). SIL: bozuk, cevabı içinde geçen ya da eskimiş sorular. DUZELT: metni, D: cevabı düzeltilenler.
import re, glob, json, sys, os
B = os.path.dirname(os.path.abspath(__file__)); CAK = json.load(open(B + '/cakisan.json'))
SIL = '''COG_061 COG_083 COG_204 ERI_031 ERI_047 ERI_134 BIL_104 BIL_112 GK_151 GK_496 GK_544 GK_606 GK_607 GK_715 GK_781 GK_815 GK_820 GK_926 GK_960 GK_962 GK_965 GK_1032 GK_1126 GK_1217 GK_1300 GK_1335 GK_1408 GK_1411
SAN_047 SAN_100 SAN_125 SAN_184 SAN_213 SPO_112 SPO_163 SPO_177 SPO_194 SPO_276 SPO_299 TAR_027 TAR_223 TAR_230 TAR_274 TAR_275'''.split()
D = {'ERI_247': 0, 'GK_699': 1}
DUZELT = {
 'COG_287': "Kuzeybatı Afrika'da Fas, Cezayir ve Tunus boyunca uzanan ünlü dağ silsilesi hangisidir?",
 'GK_214': "2020'deki törende En İyi Film Oscar'ını kazanan ve bunu başaran ilk İngilizce dışı yapım olan Güney Kore filmi hangisidir?",
 'GK_317': 'Hangi yiyecek aslında bir bitkinin toprak altındaki yumrusudur?',
 'GK_440': 'Bilgisayarda yapılan son işlemi bir adım geri almak için kullanılan yaygın kısayol hangisidir?',
 'GK_474': 'En az üç farklı notanın aynı anda uyumlu biçimde tınlamasından oluşan ses kümesine ne denir?',
 'GK_484': "Yunan mitolojisinde Girit'teki labirentte yaşayan, boğa başlı ve insan gövdeli yaratığın adı nedir?",
 'GK_706': 'Yunan mitolojisinde zaferi simgeleyen kanatlı tanrıça kimdir?',
 'GK_855': "Avını zehirle değil sarılıp sıkarak öldüren dev yılanlardan 'Yeşil Anakonda' doğal olarak hangi kıtada yaşar?",
 'GK_870': "Baştan da sondan da aynı okunan kelime veya cümlelere (örneğin 'Kabak' ya da 'Ey Edip Adana'da pide ye') ne ad verilir?",
 'GK_887': 'Değeri 1 milyar doları aşan, henüz halka açılmamış girişim şirketlerine ne ad verilir?',
 'GK_945': 'Dünyanın ilk kadın savaş pilotu olarak kabul edilen Türk pilot kimdir?',
 'GK_959': "1901'den beri neredeyse hiç sönmeden yanan ünlü ampul 'Centennial Light' hangi ülkedeki bir itfaiye istasyonundadır?",
 'GK_1037': "2023'teki törende 'Her Şey Her Yerde Aynı Anda' filmiyle En İyi Kadın Oyuncu Oscar'ını kazanan ilk Asyalı oyuncu kimdir?",
 'GK_1052': "1997'de 'Şımarık' şarkısıyla Avrupa'da listelere giren 'Megastar' lakaplı Türk pop sanatçısı kimdir?",
 'GK_1163': "2024'teki törende 'Oppenheimer' filmindeki performansıyla En İyi Erkek Oyuncu Oscar'ını kazanan İrlandalı aktör kimdir?",
 'GK_1196': "Yalnızca animasyon yapımlarına verilen prestijli ABD ödülünün adı nedir?",
 'GK_1279': 'Muz bitkisi sanıldığı gibi ağaç değildir; botanik açıdan nedir?',
 'GK_1402': "Türkiye Cumhuriyeti'nin 1971'de göreve gelen ilk kadın bakanı kimdir?",
 'GK_1450': "2020'de çıkan ve Viking Çağı İngiltere'sinde geçen Assassin's Creed oyunu hangisidir?",
 'GK_1462': 'Fransız mutfağında yumurta akı, pudra şekeri ve badem unundan yapılan renkli, dolgulu küçük kurabiye hangisidir?',
 'SAN_032': "Zafer tanrıçası Nike'yi betimleyen ve Louvre Müzesi'nin merdiven başında sergilenen kanatlı heykel hangisidir?",
 'SAN_077': "1914'te Fuat Uzkınay'ın çektiği, ilk Türk filmi kabul edilen belgesel hangisidir?",
 'SAN_211': "'İstanbul Senfonisi' ve 'Nazım Oratoryosu'nun bestecisi olan dünyaca ünlü Türk piyanist kimdir?",
 'SAN_212': "'Harika Çocuk Yasası' kapsamında Paris'e gönderilen ve genç yaşta dünyaca ünlü orkestralarla çalan Türk piyanist kimdir?",
 'SAN_242': "Yeşilçam'ın unutulmaz 'Hababam Sınıfı' ve 'Süt Kardeşler' komedilerinin yönetmeni kimdir?",
 'SPO_016': 'Güncel futbol kurallarına göre kaleci topu elinde en fazla kaç saniye tutabilir?',
 'SPO_037': "2019-2020 sezonunda şampiyon olarak Süper Lig'i kazanan altıncı farklı kulüp hangisidir?",
 'SPO_084': "Erkekler sırıkla atlamada dünya rekorunu defalarca geliştiren İsveçli atlet kimdir?",
 'SPO_150': "2020 Tokyo'da ilk kez Olimpiyat programına eklenen, yapay duvarlarda yapılan branş hangisidir?",
 'SPO_157': "FIFA Dünya Kupalarında attığı 16 golle 2014'ten 2026'ya kadar gol rekorunu elinde tutan Alman forvet kimdir?",
 'SPO_182': "2007'de Fenerbahçe'ye transfer olan, Dünya Kupası şampiyonu efsanevi Brezilyalı sol bek kimdir?",
 'SPO_208': "ABD erkek basketbol takımı 2024 Paris'te üst üste kaçıncı Olimpiyat altınını kazanmıştır?",
 'SPO_223': "400 metre dünya rekorunu (43.03 saniye) 2016 Rio Olimpiyatları'nda kıran Güney Afrikalı atlet kimdir?",
 'SPO_225': "2004'te kadınlar 5000 metrede dünya rekoru kırarak Türkiye'ye bu alandaki ilk rekoru getiren atlet kimdir?",
 'SPO_237': "2024 Paris Olimpiyatları'nda erkekler 100 metreyi 0,005 saniye farkla kazanan Amerikalı sprinter kimdir?",
 'SPO_244': "1960 Roma Olimpiyatları'nda maratonu yalınayak koşarak kazanan Etiyopyalı atlet kimdir?",
 'SPO_245': "2019'daki özel denemede maratonu 1:59:40 koşarak 2 saatin altına ilk inen Kenyalı atlet kimdir?",
 'SPO_277': "MotoGP'de 93 numarasıyla bilinen, çok sayıda dünya şampiyonluğu olan İspanyol sürücü kimdir?",
 'SPO_278': "Formula 1'de 2011-2025 arasında arka kanadı açarak geçişi kolaylaştıran sisteme ne ad verilir?",
 'TAR_232': "16. yüzyılda Kanuni döneminde Hint seferine çıkan ve 'Mir'atü'l-Memalik' (Ülkelerin Aynası) eserini yazan denizci kimdir?",
}
SIK = {'SPO_016': ['12', '4', '10', '8']}
NOT = {'SPO_016': "2025-2026 sezonundan beri süre 8 saniyedir; aşılırsa rakip korner kullanır.", 'SPO_157': "Rekoru 2026'da önce Messi, sonra 22 golle Mbappé geçti.", 'SPO_245': "Resmi yarışta 2 saatin altına ilk inen, 2026 Londra Maratonu'nda Sabastian Sawe oldu."}
KONU = dict(GK='Genel kültür', COG='Coğrafya', BIL='Bilim', TAR='Tarih', SAN='Sanat', SPO='Spor', ERI='Erişilebilirlik')
def oku(k):
    for f in sorted(glob.glob(k + '/*soru_bankasi.md')):
        for b in re.split(r'\n(?=### )', open(f, encoding='utf8').read())[1:]:
            g = re.match(r'### (\w+) — \[(.*?) \| (\w+)\]\n(.+?)\n- A\) (.*)\n- B\) (.*)\n- C\) (.*)\n- D\) (.*)\n- Doğru Cevap: `([ABCD])` — (.*)', b).groups()
            yield g[0], g[2], g[3].strip(), [x.strip() for x in g[4:8]], 'ABCD'.index(g[8]), g[9].strip()
# Parantez içi açıklama çoğunlukla yalnız doğru şıktaydı ve cevabı ele veriyordu: bütün şıklardan kalkar, şıklar ayrı kaldıkça
def sade(o):
    y = [re.sub(r'\s+', ' ', re.sub(r'\s*\((?:[^()]|\([^()]*\))*\)', '', x)).strip(' ,;') for x in o]
    return y if all(len(x) > 0 for x in y) and len({x.lower() for x in y}) == 4 else o
if __name__ == '__main__':
    Q = []; n = 0
    for i, z, s, o, d, a in oku(sys.argv[1]):
        n += 1
        if i in CAK or i in SIL: continue
        o = sade(SIK.get(i, o)); d = D.get(i, d); s = DUZELT.get(i, s); a = NOT.get(i, a)
        if s.count('?') == 0: s += '?'
        Q.append([KONU[i.split('_')[0]], s, o[d], *[x for j, x in enumerate(o) if j != d], 'KOZ'.index(z[0]), a])
    y = B + '/../../sunucu/sorularTr.js'
    open(y, 'w', encoding='utf8').write("// Türkçe soru bankası. araclar/soru/banka.py yazar, elle değiştirme. [konu, soru, doğru, yanlış, yanlış, yanlış, zorluk 0 kolay 1 orta 2 zor, açıklama]. Yeni soru SONA eklenir (süren oyun soruyu sırasıyla tutar).\nexport default [\n" + ''.join(json.dumps(q, ensure_ascii=False) + ',\n' for q in Q) + '];\n')
    print(n, 'soru okundu,', len(CAK), 'çakışan,', len(SIL), 'elenen,', len(DUZELT) + len(D), 'düzeltilen,', len(Q), 'eklendi')
    import collections; print(collections.Counter(q[0] for q in Q), collections.Counter(q[6] for q in Q)); print('soru işaretsiz biten', [q[1][-60:] for q in Q if not q[1].endswith('?')][:20]); m = [max(map(len, q[2:6])) for q in Q]; print('uzun şık', max(m), sum(x > 60 for x in m), 'doğru en uzun', sum(len(q[2]) > max(map(len, q[3:6])) for q in Q) / len(Q), 'yalnız doğruda parantez', sum('(' in q[2] and not any('(' in x for x in q[3:6]) for q in Q))

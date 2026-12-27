// Oynatıcı havuzu. Telefon aynı anda ancak sınırlı sayıda ses kanalı verir (Android'de uygulama başına 40). Eskiden çalınan her ses kendi oynatıcısını sonsuza dek
// açık tutuyordu; oyun ilerleyip farklı sesler çoğaldıkça kanal kalmıyor, yeni sesler hiç çıkmıyordu. Şimdi en çok `sinir` oynatıcı açık durur, en uzun süredir çalmayan kapatılır.
// Hata veren oynatıcı da atılır, yoksa o ses bir daha hiç çalmaz. Telefondan bağımsızdır, testler/havuz.test.js dener.
// expo-audio'da remove() yalnız kayıttan siler; ses kanalını asıl release() bırakır
export const birak = (o) => { for (const f of ['pause', 'remove', 'release']) try { o[f] && o[f](); } catch (e) {} };
// `bekleme`: atılan oynatıcı bu kadar sonra kapatılır; çalan ses yarıda kesilmez, kapatma işi yeni sesin başlangıcına denk gelmez (iPhone)
export function havuzKur({ yarat, sinir, bekleme = 0 }) {
  const H = new Map(); // anahtar → oynatıcı; en son kullanılan sondadır
  const kapat = (a) => { const p = H.get(a); H.delete(a); if (!p) return; try { p.abone && p.abone.remove(); } catch (e) {} bekleme ? setTimeout(() => birak(p.o), bekleme) : birak(p.o); };
  return {
    al(a) {
      const v = H.get(a); if (v) { H.delete(a); H.set(a, v); return v.o; }
      while (H.size >= sinir) kapat(H.keys().next().value);
      let o = null; try { o = yarat(a); } catch (e) { // kanal kalmadıysa hepsini bırakıp bir kez daha dene
        [...H.keys()].forEach(kapat); try { o = yarat(a); } catch (e2) {}
      }
      if (!o) return null; const p = { o }; H.set(a, p);
      try { p.abone = o.addListener('playbackStatusUpdate', (d) => { if (d && d.error && H.get(a) === p) kapat(a); }); } catch (e) {}
      return o;
    },
    bosalt() { [...H.keys()].forEach(kapat); },
    say: () => H.size,
  };
}

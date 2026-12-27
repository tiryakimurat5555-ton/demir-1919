// Paket açıcının telefondan bağımsız kısmı: hangi paket açık, hangisi açılıyor. testler/paket.test.js dener
export function acici({ P, PAKETLER, coz, ara = 0 }) {
  const acik = {}, suren = {}, icinde = {};
  for (const a in P) (icinde[P[a][0]] = icinde[P[a][0]] || []).push([a, P[a][1], P[a][2], P[a][3]]);
  const ac = (ad) => {
    const n = P[ad][0]; if (acik[n]) return Promise.resolve(acik[n][ad]);
    if (!suren[n]) suren[n] = coz(PAKETLER[n][0], PAKETLER[n][1], PAKETLER[n][2], icinde[n]).then((y) => { acik[n] = y; }).finally(() => { delete suren[n]; });
    return suren[n].then(() => acik[n][ad]);
  };
  return {
    adres: (ad) => { const y = P[ad] && acik[P[ad][0]]; return y ? y[ad] : null; },
    ac,
    // Masaya oturunca oyunun paketleri sırayla açılır, ilk kart sesi beklemesin
    async hazirla(on) { for (let n = 0; n < PAKETLER.length; n++) if (on && PAKETLER[n][0].startsWith(on)) try { const y = acik[n]; await ac(icinde[n][0][0]); if (!y && ara) await new Promise((r) => setTimeout(r, ara)); } catch (e) { return; } },
  };
}

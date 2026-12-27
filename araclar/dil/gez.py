import asyncio,re,sys,json
from playwright.async_api import async_playwright
K={'^İskambil':['Pişti','Batak','Scopa','Doksan Dokuz','Blöf','Papaz'],'^Özel':['Uno','Bin Mil','Exploding','Son Viraj','Kaos'],'^Taş':['.*Okey','Mangala','Domino','Tombala'],'^Zar':['Tavla','Kızma','Yalancı','Farkle','Emlak','Olay','Demir'],'^Tahta':['Satranç','Dama','Connect','Amiral','Bilgi','Kelime','Hafıza','Taş K']}
D=sys.argv[1]; SEC=sys.argv[2] if len(sys.argv)>2 else ''; W,H,Y=(int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5])) if len(sys.argv)>5 else (390,800,1)
KOTU={}
INIT="window.__sunucu='yerel';window.__m={};window.__k={};window.__dil=(s,t,o)=>{window.__m[s]=t;if(!o)window.__k[s]=t};if(!localStorage['masabasi.ayarlar.v1'])localStorage['masabasi.ayarlar.v1']=JSON.stringify({dil:'%s',yazi:%s,ses:0,ortam:0});"%(D,Y)
TIK="""(x)=>{const r=new RegExp(x);const c=new Set(Object.entries(window.__m).filter(([a])=>r.test(a)).map(a=>a[1]));const l=[...document.querySelectorAll('[role=button]')].filter(e=>e.offsetParent!==null&&e.getAttribute('aria-disabled')!=='true'&&(c.has(e.getAttribute('aria-label'))));const e=l[l.length-1];if(!e)return 0;e.scrollIntoView({block:'center'});e.click();return 1}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); sem=asyncio.Semaphore(2)
    async def yeni(o):
      c=await b.new_context(viewport={'width':W,'height':H}); s=await c.new_page(); s.set_default_timeout(4000); s.on('pageerror',lambda e:print('HATA',o,str(e)[:300]))
      await s.add_init_script(INIT); await s.goto('http://localhost:8099/'); await s.wait_for_timeout(1800); return c,s
    async def bas(s,*l):
      for x in l:
        for _ in range(8):
          if await s.evaluate(TIK,x): break
          await s.wait_for_timeout(150)
        else: print('  yok:',x)
        await s.wait_for_timeout(350)
    async def topla(s,o):
      for a,c in (await s.evaluate('window.__k')).items(): KOTU.setdefault(a,(o,c))
    async def kayit(s,foto=False):
      if foto: await s.screenshot(path=f'/tmp/s/dil_{D}_giris.png')
      await bas(s,'^Hesap oluştur$'); i=s.locator('input'); await i.nth(0).fill('Dene'); await i.nth(1).fill('gizli12'); await i.nth(2).fill('gizli12')
      if foto: await s.screenshot(path=f'/tmp/s/dil_{D}_kayit.png')
      await bas(s,'^Hesabı oluştur$'); await s.wait_for_timeout(1500)
    async def bir(k,o):
     async with sem:
      c,s=await yeni(o)
      try:
        await kayit(s); await bas(s,'^Yeni masa',k,'^'+o)
        for _ in range(3):
          await bas(s,'^Seçenekler$','^Bot ekle','^Masaya dön$')
          if await s.evaluate("(()=>{const t=Object.entries(window.__m).filter(a=>/^Oyunu başlat$/.test(a[0])).map(a=>a[1]);return [...document.querySelectorAll('[role=button]')].some(e=>t.includes(e.getAttribute('aria-label'))&&e.getAttribute('aria-disabled')!=='true')})()"): break
        await bas(s,'^Seçenekler$','^(Kurallar|Oyun kuralları|Nasıl oynanır)'); await s.wait_for_timeout(300); await s.screenshot(path=f"/tmp/s/dil_{D}_kural.png")
        await s.evaluate("history.length"); await bas(s,'^(Geri|Kapat|Masaya dön)$'); 
        await bas(s,'^Oyunu başlat$'); await s.wait_for_timeout(900)
        for x in ('^Mekanik,?','^Titan','^Keşif Korveti'):
          if o in('Son Viraj','Kaos','Olay','Demir'): await s.evaluate(TIK,x); await s.wait_for_timeout(500)
        if o=='Son Viraj': await s.evaluate(TIK,'Ödülü'); await s.wait_for_timeout(500)
        await s.wait_for_timeout(2500); ad=re.sub('[^A-Za-z]','',o); await s.screenshot(path=f'/tmp/s/dil_{D}_{ad}.png')
        # birkaç hamle: rastgele basılabilir
        for n in range(14):
          await s.evaluate("(n)=>{const l=[...document.querySelectorAll('[role=button]')].filter(e=>e.offsetParent&&e.getAttribute('aria-disabled')!=='true');const e=l.slice(4)[n*7%Math.max(1,l.length-4)];if(e)e.click()}",n); await s.wait_for_timeout(450)
        await s.screenshot(path=f'/tmp/s/dil_{D}_{ad}2.png'); await topla(s,o)
      except Exception as e: print(o,'HATA',str(e)[:200])
      await c.close()
    async def ekranlar():
      c,s=await yeni('ekran'); await kayit(s,True)
      f=lambda n: s.screenshot(path=f'/tmp/s/dil_{D}_{n}.png')
      await f('ana')
      for x in ['Mesajlar','Arkadaşlar','Profil','Oyunlar']: await bas(s,f'^(Seçili, )?{x}'); await f(x)
      await bas(s,'^Yeni masa'); await f('yeni'); await bas(s,'^Geri$','^Menü$'); await f('menu'); await bas(s,'^Ayarlar$'); await s.wait_for_timeout(500); await f('ayar')
      await topla(s,'ekran'); await bas(s,'^Dil, '); await f('dil'); await c.close()
    if not SEC: await ekranlar()
    await asyncio.gather(*[bir(k,o) for k,l in K.items() for o in l if (not SEC and len(sys.argv)<4) or (SEC and re.search(SEC,o))]); await b.close()
  print(len(KOTU)); 
  for a,(o,c) in sorted(KOTU.items(),key=lambda x:x[1][0]): print(o,'|',a[:230],'→',c[:200])
asyncio.run(main())

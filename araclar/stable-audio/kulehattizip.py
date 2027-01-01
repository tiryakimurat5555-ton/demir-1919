# Kule Hattı: Murat'ın tasarım paketindeki sesleri (kule_hatti/sfx_*.ogg) oyuna yerleştirir; karşılığı olmayan sesler kulehattises.py'nin yazdığı gibi kalır.
# Sıra: kulehattises.py'den SONRA. Kullanım: python kulehattizip.py <sfx klasörü>. kaossec.py ya da kulehattises.py yeniden çalışırsa bu da yinelenir.
import sys
K = sys.argv[1]; sys.argv = [sys.argv[0], '-', '-']
from halkazengin import *
from kiyametses import yanlar
KART = dict(l.split(':') for l in '''piyade okcu izci mizrakli suvari arbaletci tufekci kocbasi sifaci sancaktar sovalye balyoz:balyoz_dev kusatma:kusatma_kulesi tank:buharli_tank golem:tas_golem celik:celik_dev alevkoc:ates_koc kalkanaraba:kalkan_araba
sahin yarasa ejderha anka:buz_ankasi balon kartal melek gargoyle atesbuyu:ates_buyucu buzbuyu:buz_buyucu elektrik:elektrik_ustad zehir:zehir_simyaci rahip:cagirici_rahip klon:klon_ayna isinla:isinlanma ruzgar:ruzgar_buyucu
kurt:kurtlar iskelet:iskeletler minotor hydra sentor kiklop trol siren'''.replace('\n', ' ').split() for l in [l if ':' in l else f'{l}:{l}'])
E = {f'khc{a}': [f'spawn_{b}'] for a, b in KART.items()}
E |= {'khc' + a: [f'bldg_place_{z}', f'bldg_{b}'] for a, z, b in (('topcu', 'stone', 'topcu_fire'), ('zipkin', 'wood', 'zipkin_fire'), ('havan', 'stone', 'havan_launch'), ('isin', 'stone', 'ates_isini_beam'), ('kisla', 'wood', 'kisla_spawn'), ('ocak', 'stone', 'iksir_pump'))}  # kuruluş, sonra yapının kendi sesi
E |= {'khc' + a: ['spell_' + b] for a, b in (('ok', 'ok_saganagi'), ('alev', 'alev_yagmuru'), ('buzul', 'buzul_dondurma'), ('yildirim', 'yildirim'), ('ofke', 'ofke_iksiri'), ('cember', 'sifa_cemberi'))}
E |= {'khv' + a: [b] for a, b in (x.split(':') for x in '''kilic:atk_sword piyade:atk_piyade mizrak:atk_spear hancer:atk_dagger yay:atk_bow arbalet:atk_crossbow tufek:atk_musket balyoz:atk_heavy_smash carpma:hit_armor kaya:atk_boulder ates:atk_fire buz:atk_buz_buyucu simsek:atk_lightning
zehir:atk_poison sifa:atk_heal_wave ruzgar:atk_wind_push bomba:atk_balloon_bomb ejder:atk_ejderha kocalev:atk_ates_koc anka:atk_buz_ankasi boynuz:atk_minotor golem:atk_golem hydra:atk_hydra zirhli:atk_sovalye sentor:atk_sentor isinla:atk_isinlanma kurt:atk_kurtlar at:atk_suvari
top:atk_buharli_tank siren:atk_siren_lure yarasa:atk_yarasa kartal:atk_kartal gargoyle:atk_gargoyle kemik:hit_flesh topcu:bldg_topcu_fire zipkin:bldg_zipkin_fire havan:bldg_havan_launch isin:bldg_ates_isini_beam kisla:bldg_kisla_spawn ocak:bldg_iksir_pump kuleok:tower_arrow kalkan:hit_shield'''.split())}
E |= {'khy' + a: ['move_' + b] for a, b in (x.split(':') for x in 'izci:scout_sprint buyucu:mage_glide asker:march_squad iskelet:skeleton_walk hayvan:beast_prowl tank:steam_tank hafif:light_foot zirh:heavy_armor dev:giant_stomp nal:hoof_gallop kanat:wing_flap balon:balloon_flight yarasa:bats_flutter teker:wheels_creak'.split())}
E |= {'kho' + a: [b] for a, b in (x.split(':') for x in 'insan:die_human iskelet:die_skeleton hayvan:die_beast buyu:die_magic zirh:die_knight_armor dev:die_trol_giant ejder:die_dragon_boss parca:bldg_destroy yapi:bldg_destroy'.split())}
E |= {'kh' + a: [b] for a, b in (x.split(':') for x in 'sun:draft_pick sec:ui_card_select boru:arena_modifier boru2:double_elixir_horn alarm:sudden_death iksir10:elixir_full iksir1:elixir_tick kulevur:tower_hit yikil:tower_collapse kaleuyan:king_wake bol:split_spawn kazan:match_win kayip:match_lose'.split())}
UI = {'khsun', 'khsec', 'khiksir10', 'khiksir1'}
def al(b):
    y = oku(f'{K}/sfx_{b}.ogg'); e = np.abs(y); i = int(np.argmax(e > .03 * e.max())); return y[max(0, i - 200):]
def son(y, s): n = min(len(y), int(s * SR)); y[-n:] = y[-n:] * np.cos(np.linspace(0, np.pi / 2, n)) ** 2; return y
def sinir(y, d): y = y * min(10 ** ((d - lufs(y)) / 20), 20); e = maximum_filter1d(np.abs(y), 221); return y * uniform_filter1d(np.minimum(1, .9 / (e + 1e-9)), 221)
if __name__ == '__main__':
    for ad, l in E.items():
        t = ad[:3]; y = al(l[0])
        if len(l) > 1: a = son(y[:int(1.0 * SR)].copy(), .3); a /= np.abs(a).max(); b = al(l[1]); b = b / np.abs(b).max() * .8; k = int(.75 * SR); y = np.zeros(k + len(b)); y[:len(a)] += a; y[k:] += b
        if t == 'khy': y = y[:int(1.6 * SR)].copy()  # yürüyüş 1,7 saniyede bir yinelenir
        y = son(y, .25 if t == 'khy' else .05); y = sinir(y, -19.5 if ad in UI else -18 if t == 'khy' else -17 if t in ('khv', 'kho') else -15.8)
        yaz(ad, y, None if len(y) < .7 * SR else '112k')
        if t in ('khc', 'khv', 'khy', 'kho') or ad in ('khyikil', 'khkulevur'): yanlar(ad, y, '96k')
    y = oku(f'{K}/sfx_arena_crowd_loop.ogg'); y = sinir(np.tile(y, 3), -34); yaz('khzsavas', y, '64k', ('-ar', '32000')); listele()
    kul = {b for l in E.values() for b in l}; print(len(E), 'ses; kullanılmayan:', [f for f in sorted(os.path.basename(f)[4:-4] for f in glob.glob(K + '/sfx_*.ogg')) if f not in kul])

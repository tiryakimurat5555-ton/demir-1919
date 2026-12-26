# Uygulama simgesi: mürdüm zeminde altı noktalı fildişi taş. python3 araclar/simge.py
import cairocffi as c, math, os
D = os.path.join(os.path.dirname(__file__), '..', 'assets', 'simge')
def rr(x, X, Y, W, H, R):
    x.new_path()
    for a, (cx, cy) in enumerate([(X+W-R, Y+R), (X+W-R, Y+H-R), (X+R, Y+H-R), (X+R, Y+R)]): x.arc(cx, cy, R, math.pi/2*(a-1), math.pi/2*a)
    x.close_path()
h = lambda s: tuple(int(s[i:i+2], 16)/255 for i in (1, 3, 5))
def ciz(ad, zemin, o):
    s = c.ImageSurface(c.FORMAT_ARGB32, 1024, 1024); x = c.Context(s)
    if zemin: x.set_source_rgb(*h('#2B1029')); x.paint()
    x.translate(512, 512); x.scale(o, o); x.translate(-512, -512)
    x.set_source_rgb(*h('#FFC145')); rr(x, 232, 196, 560, 690, 96); x.fill()
    x.set_source_rgb(*h('#FFF3DA')); rr(x, 232, 138, 560, 680, 96); x.fill()
    x.set_source_rgb(*h('#26101F'))
    for i in range(2):
        for j in range(3): x.arc(402 + i*220, 278 + j*200, 74, 0, 7); x.fill()
    s.write_to_png(os.path.join(D, ad))
ciz('icon.png', True, 1); ciz('adaptive-on.png', False, .66)

# Bildirim simgesi: Android yalnız saydamlığı kullanır, beyaz taş ve oyuk noktalar
s = c.ImageSurface(c.FORMAT_ARGB32, 96, 96); x = c.Context(s); x.scale(96/760, 96/760); x.translate(-132, -98)
x.set_source_rgb(1, 1, 1); rr(x, 232, 138, 560, 680, 96); x.fill(); x.set_operator(c.OPERATOR_CLEAR)
for i in range(2):
    for j in range(3): x.arc(402 + i*220, 278 + j*200, 74, 0, 7); x.fill()
s.write_to_png(os.path.join(D, 'bildirim.png'))

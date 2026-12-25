"""Tạo bộ file logo (SVG, chữ đã chuyển thành đường nét). Chạy: python3 tao-logo.py <thư mục phông Montserrat woff2>"""
import math, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

OUT = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = sys.argv[1]
CONFIG = dict(
    dam="#1f5e3b", vua="#3f9a4a", non="#8cc63f", vang="#f2a93b", chu_vang="#f7c56f", troi="#f3f9e6", trang="#ffffff", den="#1b1b1b",
    vong_tren="HỢP TÁC XÃ NÔNG NGHIỆP HỮU CƠ", vong_duoi="KHÁNH VĨNH",
    dong_1="HỢP TÁC XÃ", dong_2="Khánh Vĩnh", dong_3="Nông nghiệp Hữu cơ",
)
C = CONFIG
_f = {}
def font(w):
    if w not in _f:
        _f[w] = [TTFont(f"{FONT_DIR}/montserrat-{s}-{w}-normal.woff2") for s in ("latin", "vietnamese")]
    return _f[w]
def glyph(ch, w):
    for f in font(w):
        g = f.getBestCmap().get(ord(ch))
        if g: return f, g
    raise SystemExit("Phông thiếu chữ " + ch)
def adv(ch, w, size):
    f, g = glyph(ch, w); return f["hmtx"][g][0] * size / f["head"].unitsPerEm
def draw(ch, w, size, m):
    f, g = glyph(ch, w); s = size / f["head"].unitsPerEm; gs = f.getGlyphSet(); p = SVGPathPen(gs, lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    a, b, c, d, e, h = m
    gs[g].draw(TransformPen(p, (a*s, b*s, -c*s, -d*s, e, h))); return p.getCommands()
def line(txt, w, size, x, y, sp, fill):
    out = ""
    for ch in txt: out += draw(ch, w, size, (1,0,0,1,x,y)); x += adv(ch, w, size) + sp
    return f'<path fill="{fill}" d="{out}"/>', x - sp
def arc(txt, w, size, r, sp, fill, top=True):
    total = sum(adv(c, w, size) + sp for c in txt) - sp; pos = -total / 2; out = ""
    for ch in txt:
        a = adv(ch, w, size); t = (pos + a/2) / r; pos += a + sp
        if top: px, py, rot = 100 + r*math.sin(t), 100 - r*math.cos(t), t
        else:   px, py, rot = 100 + r*math.sin(t), 100 + r*math.cos(t), -t
        co, si = math.cos(rot), math.sin(rot)
        out += draw(ch, w, size, (co, si, -si, co, px - a/2*co, py - a/2*si))
    return f'<path fill="{fill}" d="{out}"/>'

n = 0
def canh(r, mono=False, small=False):
    """Cảnh trong vòng tròn: núi, mặt trời, luống đất"""
    global n; n += 1; i = f"k{n}"
    k = C["den"]; sky = C["trang"] if mono else C["troi"]
    n1, n2, dat = (k, k, k) if mono else (C["non"], C["vua"], C["dam"])
    xs = [-150, -62, 0, 62, 150] if small else [-150, -92, -50, -16, 16, 50, 92, 150]
    luong = "".join(f'<path d="M{100+x*.12:g} 120 Q{100+x*.5:g} 144 {100+x} 206"/>' for x in xs)
    sun = f'<circle cx="112" cy="82" r="14" fill="{sky}" stroke="{k}" stroke-width="4"/>' if mono else f'<circle cx="112" cy="82" r="{17 if small else 15}" fill="{C["vang"]}"/>'
    return (f'<clipPath id="{i}"><circle cx="100" cy="100" r="{r}"/></clipPath><g clip-path="url(#{i})"><path fill="{sky}" d="M0 0H200V200H0Z"/>{sun}'
            f'<path fill="{n1}" d="M10 128 58 74 80 98 98 84 140 126 200 128V200H0Z"/>'
            f'<path fill="{n2}" {"stroke=%r stroke-width=%r" % (sky, "3") if mono else ""} d="M60 130 132 72 200 134V200H50Z"/>'.replace("'", '"') +
            f'<path fill="{dat}" stroke="{sky}" stroke-width="{4 if small else 3}" d="M-5 126Q100 104 205 126V205H-5Z"/>'
            f'<g fill="none" stroke="{sky}" stroke-width="{5 if small else 3}">{luong}</g></g>')
def huy_hieu(kind="mau"):
    ring, txt, bot = {"mau": (C["dam"], C["trang"], C["chu_vang"]), "nen": (C["trang"], C["dam"], C["dam"]), "den": (C["den"], C["trang"], C["trang"])}[kind]
    return (f'<circle cx="100" cy="100" r="99" fill="{ring}"/><circle cx="100" cy="100" r="95.5" fill="none" stroke="{txt}"/>'
            + arc(C["vong_tren"], 800, 12.4, 75, .9, txt) + arc(C["vong_duoi"], 800, 13.2, 86, 1.2, bot, False) + canh(65, kind == "den"))
def bieu_tuong(kind="mau"):
    ring = {"mau": C["dam"], "nen": C["trang"], "den": C["den"]}[kind]
    return f'<circle cx="100" cy="100" r="99" fill="{ring}"/><g transform="translate(100 100) scale(1.32) translate(-100 -100)">{canh(66, kind=="den", True)}</g>'
def chu(x, y, kind, z=100):
    c1 = {"mau": C["vua"], "nen": C["trang"], "den": C["den"]}[kind]; c2 = {"mau": C["dam"], "nen": C["trang"], "den": C["den"]}[kind]
    a, _ = line(C["dong_1"], 600, z*.27, x, y, z*.032, c1)
    b, w = line(C["dong_2"], 800, z*.8, x, y + z*.86, 0, c2)
    c, _ = line(C["dong_3"], 600, z*.29, x, y + z*1.3, z*.009, c2)
    return a + b + c, w
def save(name, body, w=200, h=200):
    open(f"{OUT}/{name}.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" width="{w:g}" height="{h:g}">{body}</svg>\n')

for k, ten in (("mau", "mau"), ("nen", "nen-xanh"), ("den", "den-trang")):
    save(f"huy-hieu-{ten}", huy_hieu(k)); save(f"bieu-tuong-{ten}", bieu_tuong(k))
    t, w = chu(228, 54, k); save(f"logo-ngang-{ten}", bieu_tuong(k) + t, math.ceil(w + 4), 200)
# Biểu tượng cho web: thêm viền trắng mảnh để nổi trên nền xanh
save("../assets/img/logo-khanh-vinh", '<circle cx="100" cy="100" r="100" fill="#fff"/><g transform="translate(100 100) scale(.96) translate(-100 -100)">' + bieu_tuong() + "</g>")

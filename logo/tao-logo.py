"""Tạo logo đầy đủ và logo ngang (SVG, chữ đã chuyển thành đường nét) từ các file bieu-tuong-*.svg.
Chạy: python3 tao-logo.py <thư mục phông Montserrat .woff2>"""
import os, re, sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

CONFIG = dict(
    dong_1="HỢP TÁC XÃ", dong_2="NÔNG NGHIỆP HỮU CƠ", dong_3="Khánh Vĩnh",
    mau_dong_1="#3a7627", mau_dong_2="#427b26", mau_dong_3="#185b26", mau_vach="#739f22", mau_net_cong="#79a820",
    rong_chu=888,        # bề rộng khối chữ
    nga_rong=.80,        # thu dấu ngã của chữ "ĩ" theo bề ngang
    nga_nang=26,         # nâng dấu ngã (đơn vị phông, 1000 = cỡ chữ)
    v_i=58,              # nới khoảng giữa V và ĩ
)
C = CONFIG; OUT = os.path.dirname(os.path.abspath(__file__)); FD = sys.argv[1]; _f = {}
NET_CONG = "M1045.33 914.48C1044.61 914.71 1043.82 914.55 1043.08 914.68L1037.30 916.25C1021.57 920.21 1005.94 923.76 989.87 926.09C932.52 934.38 874.38 932.44 816.78 927.62L772.44 923.81L732.61 920.17C678.96 915.82 624.94 913.54 571.44 920.72C541.89 924.68 511.69 930.26 484.72 943.41C527.94 937.09 571.48 934.07 615.18 936.10C647.27 937.59 679.41 940.73 711.33 944.27C814.04 955.69 955.17 975.78 1045.33 914.48Z"

def glyph(ch, w):
    if w not in _f: _f[w] = [TTFont(f"{FD}/montserrat-{s}-{w}-normal.woff2") for s in ("latin", "vietnamese", "latin-ext")]
    for f in _f[w]:
        g = f.getBestCmap().get(ord(ch))
        if g: return f, g
    raise SystemExit("Phông thiếu chữ " + ch)
def contours(ch, w):
    f, g = glyph(ch, w); gs = f.getGlyphSet(); p = DecomposingRecordingPen(gs); gs[g].draw(p); out = []
    for op in p.value:
        if op[0] == "moveTo": out.append([])
        out[-1].append(op)
    return out, f["hmtx"][g][0] * 1000 / f["head"].unitsPerEm, 1000 / f["head"].unitsPerEm
def play(c, pen):
    for n, a in c: getattr(pen, n)(*a)
def box(c):
    b = BoundsPen(None); play(c, b); return b.bounds
def line(txt, w, size, sp=0, x=0, y=0):
    """Trả về (đường nét, mép trái, mép phải); x tính theo mép nét thật"""
    s = size / 1000; d = ""; pos = 0; L = R = None; items = []
    for i, ch in enumerate(txt):
        cs, adv, k = contours(ch, w)
        if ch == "ĩ" and i and txt[i-1] == "V": pos += C["v_i"]
        for c in cs:
            x0, y0, x1, y1 = [v * k for v in box(c)]; m = (k, 0, 0, k, pos, 0)
            if ch == "ĩ" and y0 > 540:
                cx = (x0 + x1) / 2; q = C["nga_rong"]; m = (k*q, 0, 0, k, pos + cx*(1-q), C["nga_nang"]); x0, x1 = cx-(cx-x0)*q, cx+(x1-cx)*q
            items.append((c, m)); L = pos + x0 if L is None else min(L, pos + x0); R = pos + x1 if R is None else max(R, pos + x1)
        pos += adv + sp * 1000 / size
    for c, m in items:
        p = SVGPathPen(None, lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        play(c, TransformPen(p, (m[0]*s, 0, 0, -m[3]*s, x + (m[4]-L)*s, y - m[5]*s))); d += p.getCommands()
    return d, (R - L) * s
def fit(txt, w, size, width):
    """Chỉnh giãn chữ cho vừa bề rộng"""
    a = line(txt, w, size)[1]; return (width - a) / (len(txt) - 1)

def khoi_chu(x, y, mau):
    """Khối 3 dòng, mép trái x, chân dòng 1 ở y"""
    W = C["rong_chu"]; c = lambda k: mau or C[k]; P = lambda d, f: f'<path fill="{f}" d="{d}"/>'
    sp = 10; w1 = line(C["dong_1"], 700, 68, sp)[1]; x1 = x + (W - w1) / 2; d1 = line(C["dong_1"], 700, 68, sp, x1, y)[0]
    v = 106; g = 34; r = lambda a: f"M{a:.1f} {y-28.3:.1f}h{v}v8h-{v}z"
    s2 = 66; d2 = line(C["dong_2"], 700, s2, fit(C["dong_2"], 700, s2, W), x, y + 88)[0]
    z = 160 * W / line(C["dong_3"], 800, 160)[1]; d3 = line(C["dong_3"], 800, z, 0, x, y + 88 + 34 + z*.76)[0]
    return P(r(x1-g-v) + r(x1+w1+g), c("mau_vach")) + P(d1, c("mau_dong_1")) + P(d2, c("mau_dong_2")) + P(d3, c("mau_dong_3")), y + 122 + z*.76

for ten, mau in (("mau", None), ("trang-nen-toi", "#fff"), ("den", "#111")):
    s = open(f"{OUT}/bieu-tuong-{ten}.svg").read(); hinh = re.search(r"<svg[^>]*>(.*)</svg>", s, re.S).group(1)
    def save(n, vb, b): open(f"{OUT}/{n}-{ten}.svg", "w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="%g %g %g %g" width="%g" height="%g">%s</svg>\n' % (*vb, *vb[2:], b))
    t, day = khoi_chu(324, 692, mau)
    cong = f'<path transform="translate(0 {day+34-914:.1f})" fill="{mau or C["mau_net_cong"]}" d="{NET_CONG}"/>'
    save("logo-day-du", (304, 69, 928, round(day + 34 + 43 + 20 - 69)), hinh + t + cong)
    t, day = khoi_chu(476, 88, mau); h = day + 24
    save("logo-ngang", (0, 0, 1384, round(h)), f'<g transform="translate({20-446*.61:.1f} {h/2-348.5*.61:.1f}) scale(.61)">{hinh}</g>{t}')

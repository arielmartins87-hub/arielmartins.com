from PIL import Image, ImageDraw

SCALE = 4
SIZE = 64 * SCALE
S = SCALE

IVORY = (247, 245, 240, 255)
IVORY_CARD = (252, 251, 248, 255)
INK = (33, 30, 26, 255)
INK_SOFT = (74, 68, 56, 255)
BRASS = (138, 90, 34, 255)
GOLD = (232, 185, 120, 255)
LENS_FILL = (138, 90, 34, 26)  # ~10% opacity over ivory bg (flattened manually below)

img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
draw = ImageDraw.Draw(img, "RGBA")

# rounded-square ivory background (app-icon friendly)
radius = 14 * S
draw.rounded_rectangle([0, 0, SIZE, SIZE], radius=radius, fill=IVORY)

def sc(*pts):
    return [p * S for p in pts]

# shadow bar behind document
draw.rectangle(sc(16, 11, 43, 15), fill=(33, 30, 26, 90))

# document body with folded corner
doc_pts = [sc(14, 8)[:2], sc(36, 8)[:2], sc(44, 16)[:2], sc(44, 50)[:2], sc(14, 50)[:2]]
doc_pts = [(14*S, 8*S), (36*S, 8*S), (44*S, 16*S), (44*S, 50*S), (14*S, 50*S)]
draw.polygon(doc_pts, fill=IVORY_CARD, outline=BRASS, width=max(1, int(2.4*S)))
# fold triangle
fold_pts = [(36*S, 8*S), (36*S, 16*S), (44*S, 16*S)]
draw.line(fold_pts + [fold_pts[0]], fill=BRASS, width=max(1, int(2*S)), joint="curve")

# text lines
draw.line([(19*S, 24*S), (39*S, 24*S)], fill=BRASS, width=max(1, int(2.4*S)))
draw.line([(19*S, 31*S), (39*S, 31*S)], fill=INK_SOFT, width=max(1, int(2.4*S)))
draw.line([(19*S, 38*S), (32*S, 38*S)], fill=INK_SOFT, width=max(1, int(2.4*S)))

# magnifier lens (flatten translucent fill over ivory since final export may be opaque)
lens_c = (42*S, 42*S)
lens_r = 13*S
flat_lens = (
    int(IVORY[0]*0.9 + BRASS[0]*0.1),
    int(IVORY[1]*0.9 + BRASS[1]*0.1),
    int(IVORY[2]*0.9 + BRASS[2]*0.1),
    255,
)
draw.ellipse([lens_c[0]-lens_r, lens_c[1]-lens_r, lens_c[0]+lens_r, lens_c[1]+lens_r],
             fill=flat_lens, outline=BRASS, width=max(1, int(3.6*S)))

# tiny route dots inside lens
for dx, dy in [(-6.5, 4), (0, 6.4), (6.5, 4)]:
    x, y = (42+dx)*S, (42+dy)*S
    r = 1.1*S
    draw.ellipse([x-r, y-r, x+r, y+r], fill=GOLD)

# glass highlight arc
draw.arc([34*S, 33*S - 9*S, 34*S + 18*S, 33*S + 9*S], start=200, end=340, fill=IVORY_CARD, width=max(1, int(1.6*S)))

# handle
draw.line([(51*S, 51*S), (59.5*S, 59.5*S)], fill=BRASS, width=max(1, int(4.2*S)))

final = img.resize((256, 256), Image.LANCZOS)
out_path = "/tmp/claude-0/-home-claude/275ff394-f54e-57c0-8a90-cf0b5aaa20f9/scratchpad/static-site/favicon.png"
final.save(out_path)

# multi-size .ico
sizes = [16, 32, 48, 64, 128, 256]
final.save("/tmp/claude-0/-home-claude/275ff394-f54e-57c0-8a90-cf0b5aaa20f9/scratchpad/static-site/favicon.ico",
           sizes=[(s, s) for s in sizes])

print("saved", out_path)

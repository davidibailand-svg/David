# Blender (Cycles) "paper diorama" scene: first 22 s of "What If the Whole World Used One Currency?"
# Run: blender -b -P scene.py -- <out_dir> [frames e.g. 140,300 | all] [samples]
import bpy, bmesh, math, os, sys, random
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__)); TEX = os.path.join(HERE, "tex")
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else os.path.join(HERE, "frames"); FRAMES = argv[1] if len(argv) > 1 else "140"
SAMPLES = int(argv[2]) if len(argv) > 2 else 64
ENGINE = argv[3] if len(argv) > 3 else "CYCLES"
FPS = 30; DUR = 22

# ---------------- scene reset ----------------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def P(x, y, z):  # three.js (y-up, camera on +z) -> blender (z-up, camera on -y)
    return Vector((x, -z, y))

def hexc(h, a=1.0):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]; return (*c, a)

# ---------------- materials ----------------
_mats = {}
def mat(color, rough=0.85, emis=None, ei=0.0, img=None, alpha=False, emis_img=False, unlit=False):
    k = (color, rough, emis, ei, img, alpha, emis_img, unlit)
    if k in _mats: return _mats[k]
    m = bpy.data.materials.new(f"m{len(_mats)}"); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hexc(color); b.inputs["Roughness"].default_value = rough
    # paper feel: faint noise bump
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 60; bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.06
    nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    if img:
        it = nt.nodes.new("ShaderNodeTexImage"); it.image = bpy.data.images.load(os.path.join(TEX, img), check_existing=True)
        nt.links.new(it.outputs["Color"], b.inputs["Base Color"])
        if alpha: nt.links.new(it.outputs["Alpha"], b.inputs["Alpha"])
        if emis_img: nt.links.new(it.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = ei
    if emis and not emis_img: b.inputs["Emission Color"].default_value = hexc(emis); b.inputs["Emission Strength"].default_value = ei
    if unlit:
        out = nt.nodes["Material Output"]; em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = ei or 1.0
        if img: nt.links.new(it.outputs["Color"], em.inputs["Color"])
        else: em.inputs["Color"].default_value = hexc(color)
        nt.links.new(em.outputs[0], out.inputs["Surface"])
    _mats[k] = m; return m

# ---------------- geometry ----------------
_meshes = {}
def outline(w, h, r, n=8):
    r = min(r, w / 2, h / 2); pts = []
    for cx, cy, a0 in [(w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)]:
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts
def prism(key, pts, d):
    if key in _meshes: return _meshes[key]
    bm = bmesh.new(); vs = [bm.verts.new((x, d / 2, y)) for x, y in pts]
    f = bm.faces.new(vs); ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    for v in [e for e in ext["geom"] if isinstance(e, bmesh.types.BMVert)]: v.co.y -= d
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(key); bm.to_mesh(me); bm.free(); _meshes[key] = me; return me
def new_obj(name, me, m, loc, parent=None, bevel=0.02):
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    if not o.data.materials: o.data.materials.append(m)
    o.material_slots[0].link = "OBJECT"; o.material_slots[0].material = m
    if bevel:
        bv = o.modifiers.new("bv", "BEVEL"); bv.width = bevel; bv.segments = 2; bv.limit_method = "ANGLE"; bv.angle_limit = math.radians(50)
    o.parent = parent; o.location = loc; return o
def slab(w, h, color, p=(0, 0, 0), r=0.08, d=0.12, parent=None, rot=0.0, **mk):
    pts = outline(w, h, r); o = new_obj("slab", prism(f"rr{w:.3f}{h:.3f}{r:.3f}{d:.3f}", pts, d), mat(color, **mk), P(*p), parent)
    o.rotation_euler.y = -rot; return o
def disc(rad, color, p=(0, 0, 0), d=0.1, parent=None, **mk):
    pts = [(rad * math.cos(2 * math.pi * i / 48), rad * math.sin(2 * math.pi * i / 48)) for i in range(48)]
    return new_obj("disc", prism(f"c{rad:.3f}{d:.3f}", pts, d), mat(color, **mk), P(*p), parent)
def empty(name, p=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None); sc.collection.objects.link(e); e.parent = parent; e.location = P(*p); return e
def plane(w, h, m, p, parent=None, tilt=0.0, name="plane"):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    vs = [bm.verts.new(v) for v in [(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)]]
    f = bm.faces.new(vs); uv = bm.loops.layers.uv.new()
    for lp, c in zip(f.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]): lp[uv].uv = c
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m)
    o.parent = parent; o.location = P(*p); o.rotation_euler.x = tilt; return o
def light(kind, p, power, color, size=0.3, rot=None):
    ld = bpy.data.lights.new("L", kind); ld.energy = power; ld.color = hexc(color)[:3]
    if kind == "AREA": ld.size = size[0]; ld.shape = "RECTANGLE"; ld.size_y = size[1]
    elif kind == "POINT": ld.shadow_soft_size = size
    o = bpy.data.objects.new("L", ld); sc.collection.objects.link(o); o.location = P(*p)
    if rot: o.rotation_euler = rot
    return o

C = dict(sky1="#0b1030", sky2="#2a2466", far="#1b1a4a", mid="#2b2b6b", ground="#22213f", wall="#f2c48d", wallDark="#d99a62",
         floor="#8a5a44", counter="#c4553c", roof="#e8e2d4", skin="#f3c9a0", leo="#2f9e8f", leoPants="#2b3352", cashier="#e7a33a",
         cashPants="#4a3b6b", driver="#d84b5c", hair="#2a1c1c", blue="#3aa8ff", pump="#e04848", car="#4cc3a5")
rnd = random.Random(42)

# ---------------- world / city ----------------
w = bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = hexc("#3a4290"); w.node_tree.nodes["Background"].inputs[1].default_value = 0.35
sky = bpy.data.materials.new("sky"); sky.use_nodes = True; nt = sky.node_tree; out = nt.nodes["Material Output"]
tc = nt.nodes.new("ShaderNodeTexCoord"); sp = nt.nodes.new("ShaderNodeSeparateXYZ"); cr = nt.nodes.new("ShaderNodeValToRGB"); em = nt.nodes.new("ShaderNodeEmission")
nt.links.new(tc.outputs["UV"], sp.inputs[0]); nt.links.new(sp.outputs["Y"], cr.inputs[0]); nt.links.new(cr.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs["Surface"])
cr.color_ramp.elements[0].color = hexc("#5b3f86"); cr.color_ramp.elements[1].color = hexc(C["sky1"]); cr.color_ramp.elements.new(0.3).color = hexc(C["sky2"])
plane(240, 80, sky, (30, 12, -45))
disc(2.4, "#fff1c9", (50, 24, -42), emis="#fff1c9", ei=3.0, unlit=True)
winA = mat("#000000", img="winA.png", alpha=True, emis_img=True, ei=2.0); winB = mat("#000000", img="winB.png", alpha=True, emis_img=True, ei=2.5)
for i in range(22):
    bw, bh, x = 3 + rnd.random() * 3, 6 + rnd.random() * 14, -10 + i * 4.2
    slab(bw, bh, C["far"], (x, bh / 2, -26), r=0.1, d=0.5); plane(bw * 0.8, bh * 0.9, winA, (x, bh / 2, -25.7))
for i in range(14):
    bw, bh, x = 3.5 + rnd.random() * 3, 4 + rnd.random() * 8, -4 + i * 5.3
    slab(bw, bh, C["mid"], (x, bh / 2, -15), r=0.15, d=0.6); plane(bw * 0.8, bh * 0.9, winB, (x, bh / 2, -14.65))
g = plane(160, 60, mat(C["ground"], rough=0.6), (30, 0, 0), name="ground"); g.rotation_euler.x = math.pi / 2
for x in [10, 16, 52, 58]:
    slab(0.14, 4.2, "#4a4a7a", (x, 2.1, 3), d=0.14); disc(0.3, "#fff0b8", (x, 4.3, 3), d=0.2, emis="#ffd27a", ei=8)
    light("POINT", (x, 4.0, 3.5), 260, "#ffc56a", 0.3)

# ---------------- store ----------------
slab(12.4, 0.2, C["floor"], (30, 0.1, 0), r=0.05, d=5); slab(12.4, 5.2, C["wall"], (30, 2.7, -2.4), r=0.05, d=0.3)
slab(0.3, 5.2, C["wallDark"], (23.9, 2.7, 0), r=0.05, d=5); slab(0.3, 5.2, C["wallDark"], (36.1, 2.7, 0), r=0.05, d=5)
slab(13.2, 0.45, C["roof"], (30, 5.45, 0.1), r=0.08, d=5.6)
plane(5, 1.4, mat("#ffffff", img="sign.png", emis_img=True, ei=1.2), (30, 6.35, 2.95))
slab(5.2, 1.6, "#c98a52", (27.2, 2.6, -2.1), r=0.12, d=0.3)
for y in (1.95, 3.25): plane(4.6, 1.0, mat("#000000", img="shelf.png", alpha=True), (27.2, y + 0.45, -1.9))
slab(3.2, 1.25, C["counter"], (33, 0.82, -0.1), r=0.1, d=1.1); slab(3.5, 0.12, "#f6e7c8", (33, 1.5, -0.1), r=0.04, d=1.3)
reg = empty("reg", (32.2, 1.56, 0.1)); slab(0.9, 0.3, "#3d3d55", (0, 0.15, 0), r=0.06, d=0.6, parent=reg)
mon = slab(0.78, 0.5, "#2b2b40", (0, 0.55, 0), r=0.06, d=0.12, parent=reg); mon.rotation_euler.x = 0.25
scr_off = plane(0.66, 0.25, mat("#000000", img="scr_off.png", unlit=True, ei=1.0), (0, 0.555, 0.075), reg, tilt=math.pi / 2 - 0.25)
scr_on = plane(0.66, 0.25, mat("#000000", img="scr_on.png", unlit=True, ei=1.6), (0, 0.555, 0.08), reg, tilt=math.pi / 2 - 0.25)
reg_glow = light("POINT", (32.2, 2.15, 0.6), 0, "#7dffb0", 0.1)
st = light("AREA", (30, 5.1, 0.6), 900, "#ffd9a0", (5, 2)); slab(0.5, 0.12, "#fff7e0", (30, 5.18, 1), d=0.5, emis="#fff2c0", ei=6)
light("AREA", (30, 3.0, 9), 120, "#9aa6ff", (8, 4), rot=(math.radians(90), 0, 0))  # soft front fill

# ---------------- pump ----------------
slab(9, 0.35, C["roof"], (45, 4.7, 0), r=0.08, d=4.5)
for x in (41, 49): slab(0.3, 4.5, "#bdb6a8", (x, 2.25, 0), d=0.3)
light("AREA", (45, 4.45, 0.3), 700, "#e9f2ff", (7, 3))
slab(1.0, 2.1, C["pump"], (43.6, 1.05, -0.4), r=0.12, d=0.7)
pump_scr = slab(0.6, 0.4, "#16223a", (43.6, 1.6, -0.02), r=0.05, d=0.1, emis=C["blue"], ei=0.3)
slab(0.4, 0.06, "#111111", (43.6, 1.15, -0.02), d=0.12)
car = empty("car", (47.4, 0, 0.6))
slab(4.2, 1.1, C["car"], (0, 0.95, 0), r=0.4, d=1.8, parent=car, rough=0.35); slab(2.4, 0.9, C["car"], (0.2, 1.8, 0), r=0.35, d=1.6, parent=car, rough=0.35)
slab(2.0, 0.6, "#bfe8ff", (0.2, 1.85, 0), r=0.2, d=1.65, parent=car, rough=0.1)
for x in (-1.3, 1.3): disc(0.42, "#1d1d2b", (x, 0.42, 0), d=1.9, parent=car)
slab(1.4, 0.5, "#ffb547", (0.4, 2.45, 0), r=0.1, d=0.5, parent=car, emis="#ffb547", ei=1.5)

# ---------------- characters ----------------
class Person:
    def __init__(s, body, pants, hair, flip=False):
        s.root = empty("person"); s.root.scale.x = -1 if flip else 1
        def limb(at, ln, wd, color):
            pv = empty("pv", at, s.root); slab(wd, ln, color, (0, -ln / 2 + wd / 2, 0), r=wd / 2, d=0.14, parent=pv)
            hand = empty("hand", (0, -ln + wd, 0), pv); return pv, hand
        s.legB, _ = limb((0, 1.05, -0.12), 1.05, 0.26, pants); s.armB, _ = limb((0, 1.95, -0.14), 0.9, 0.22, body)
        s.legF, _ = limb((0, 1.05, 0.12), 1.05, 0.26, pants)
        slab(0.72, 1.05, body, (0, 1.55, 0), r=0.28, d=0.3, parent=s.root)
        s.head = empty("head", (0.05, 2.42, 0), s.root)
        disc(0.385, hair, (-0.07, 0.07, -0.06), d=0.2, parent=s.head); disc(0.36, C["skin"], (0, 0, 0), d=0.28, parent=s.head)
        f = slab(0.5, 0.16, hair, (-0.06, 0.29, 0.16), r=0.08, d=0.06, parent=s.head); f.rotation_euler.y = -0.12
        disc(0.05, "#1a1a1a", (0.19, 0.04, 0.17), d=0.05, parent=s.head); slab(0.12, 0.05, "#b8664e", (0.2, -0.14, 0.17), r=0.02, d=0.04, parent=s.head)
        s.armF, s.hand = limb((0, 1.95, 0.16), 0.9, 0.22, body)
    def pose(s, p, walk=0, armF=0, armB=0, head=0, bob=0):
        sw = math.sin(walk) * 0.55; s.root.location = P(p[0], p[1] + bob, p[2])
        s.legB.rotation_euler.y = sw; s.legF.rotation_euler.y = -sw
        s.armB.rotation_euler.y = -(armB + sw * 0.8); s.armF.rotation_euler.y = -(armF - sw * 0.8); s.head.rotation_euler.y = -head

cashier = Person(C["cashier"], C["cashPants"], "#5a2e1a", flip=True)
leo = Person(C["leo"], C["leoPants"], C["hair"])
driver = Person(C["driver"], "#2b2b3d", "#1a1a1a", flip=True)
cup_hand = empty("cuph", (0.05, -0.05, 0.1), leo.hand)
slab(0.22, 0.3, "#ffffff", (0, 0, 0), r=0.05, d=0.22, parent=cup_hand); slab(0.24, 0.06, "#6b3a24", (0, 0.17, 0), r=0.02, d=0.24, parent=cup_hand)
cup_counter = empty("cupc", (31.95, 1.73, 0.25))
slab(0.22, 0.3, "#ffffff", (0, 0, 0), r=0.05, d=0.22, parent=cup_counter); slab(0.24, 0.06, "#6b3a24", (0, 0.17, 0), r=0.02, d=0.24, parent=cup_counter)

# wallet + bills + globe
WP = (31.75, 1.68, 1.0)
wal = empty("wallet", WP); slab(0.5, 0.34, "#6b3f22", (0, 0, -0.02), r=0.05, d=0.05, parent=wal)
flap = empty("flap", (0, -0.17, 0), wal); slab(0.5, 0.34, "#7d4a29", (0, 0.17, 0.02), r=0.05, d=0.05, parent=flap)
mb_green = mat("#ffffff", img="bill_green.png", rough=0.7); mb_blue = mat("#ffffff", img="bill_blue.png", rough=0.7)
greens = [plane(0.46, 0.23, mb_green, ((i - 1) * 0.03, 0.1 + i * 0.015, 0.02 + i * 0.01), wal, tilt=math.pi / 2) for i in range(3)]
for i, o in enumerate(greens): o.rotation_euler.y = -(i - 1) * 0.06
puffs = [disc(0.03, "#9be39b", (0, 0, 0), d=0.02, parent=wal, emis="#9be39b", ei=1.5) for _ in range(14)]
blues = [plane(0.46, 0.23, mb_blue, (0, 0, 0), wal, tilt=math.pi / 2) for _ in range(5)]
gl = empty("globeG", (0, 0, 0.1), wal)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13, segments=64, ring_count=32); globe = bpy.context.active_object
globe.data.materials.append(mat("#ffffff", img="globe.png", rough=0.5)); bpy.ops.object.shade_smooth(); globe.parent = gl; globe.location = (0, 0, 0)
bpy.ops.mesh.primitive_torus_add(major_radius=0.18, minor_radius=0.006); ring = bpy.context.active_object
ring.data.materials.append(mat("#bfe3ff", emis="#bfe3ff", ei=4)); ring.parent = gl; ring.location = (0, 0, 0); ring.rotation_euler.x = math.pi / 2
globe_light = light("POINT", (0, 0, 0), 0, C["blue"], 0.05); globe_light.parent = gl; globe_light.location = (0, -0.15, 0)
dbill = plane(0.46, 0.23, mb_blue, (0, -0.05, 0.12), driver.hand, tilt=math.pi / 2); dbill.rotation_euler.y = -math.pi / 2

# snow
bpy.ops.mesh.primitive_ico_sphere_add(radius=1, subdivisions=2); flake_src = bpy.context.active_object; flake_me = flake_src.data
flake_me.materials.append(mat("#eef3ff", emis="#eef3ff", ei=1.2)); bpy.data.objects.remove(flake_src)
flakes = []
for i in range(260):
    x = 8 + rnd.random() * 50; z = -8 + rnd.random() * 26
    if 23.4 < x < 36.6 and z < 3.2: z = 3.2 + rnd.random() * 10
    o = bpy.data.objects.new("f", flake_me); sc.collection.objects.link(o); s = 0.025 + rnd.random() * 0.035; o.scale = (s, s, s)
    flakes.append((o, x, z, 0.5 + rnd.random() * 0.6, rnd.random() * 14))

# ---------------- camera ----------------
cam_d = bpy.data.cameras.new("cam"); cam_d.sensor_fit = "VERTICAL"; cam_d.sensor_height = 24; cam_d.lens = 24 / (2 * math.tan(math.radians(16)))
cam_d.clip_start = 0.05; cam_d.clip_end = 300; cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
tgt = empty("tgt"); tc_ = cam.constraints.new("TRACK_TO"); tc_.target = tgt; tc_.track_axis = "TRACK_NEGATIVE_Z"; tc_.up_axis = "UP_Y"
cam_d.dof.use_dof = True; cam_d.dof.focus_object = tgt; cam_d.dof.aperture_fstop = 2.8

KEYS = [
    (0.0, (18, 9.5, 36), (24, 4.5, -6)), (2.6, (24, 5.5, 22), (27, 3, -2)), (3.4, (28.5, 2.9, 12.5), (29.5, 2.2, 0)),
    (6.2, (30.0, 2.8, 11.5), (30.8, 2.1, 0)), (7.2, (32.4, 2.7, 6.2), (33.0, 2.2, -0.6)), (8.7, (32.6, 2.6, 5.4), (33.0, 2.1, -0.6)),
    (9.3, (32.2, 1.75, 2.9), (32.2, 1.55, 0.2)), (10.4, (32.2, 1.72, 2.6), (32.2, 1.55, 0.2)), (11.0, (31.75, 1.95, 3.6), (31.75, 1.65, 1.0)),
    (12.9, (31.75, 1.95, 3.3), (31.75, 1.68, 1.0)), (14.2, (31.75, 2.35, 4.4), (31.75, 2.05, 1.0)), (17.2, (31.6, 2.5, 4.9), (31.75, 2.15, 1.0)),
    (18.6, (41.0, 3.2, 13.0), (44.5, 2.0, 0)), (21.8, (40.0, 3.9, 16.5), (44.0, 2.2, 0)),
]
def e_cubic(k): return 4 * k ** 3 if k < 0.5 else 1 - (-2 * k + 2) ** 3 / 2
def e_outcubic(k): return 1 - (1 - k) ** 3
def e_outback(k, s=1.6): k -= 1; return k * k * ((s + 1) * k + s) + 1
def iv(t, a, b, f, to, e=e_cubic):
    k = min(1, max(0, (t - a) / (b - a))); return f + (to - f) * e(k)
def cam_at(t):
    i = 0
    while i < len(KEYS) - 2 and t > KEYS[i + 1][0]: i += 1
    ta, pa, la = KEYS[i]; tb, pb, lb = KEYS[i + 1]; k = e_cubic(min(1, max(0, (t - ta) / (tb - ta))))
    m = lambda a, b: tuple(a[j] + (b[j] - a[j]) * k for j in range(3)); return m(pa, pb), m(la, lb)

def update(scene, *_):
    t = (scene.frame_current + scene.frame_subframe) / FPS
    p, l = cam_at(t); sh = 0.015; cam.location = P(p[0] + math.sin(t * 1.3) * sh, p[1] + math.sin(t * 1.7) * sh, p[2]); tgt.location = P(*l)
    walking = 3.0 < t < 5.6; lx = iv(t, 3.0, 5.6, 26.2, 30.9, lambda k: k)
    walk = (t - 3.0) * 9 if walking else 0; bob = abs(math.sin(walk)) * 0.06 if walking else 0
    reach = iv(t, 5.4, 6.0, 0, 1) - iv(t, 6.4, 6.9, 0, 1); wl = iv(t, 10.5, 11.1, 0, 1)
    hold = t < 6.2
    leo.pose((lx, 0, 0.75), walk, -0.25 - reach * 1.1 - wl * 1.15, -0.15, wl * -0.25, bob)
    cup_hand.hide_render = not hold; cup_counter.hide_render = hold
    for c in cup_hand.children: c.hide_render = not hold
    for c in cup_counter.children: c.hide_render = hold
    tap = math.sin(t * 18) * 0.12 if 6.6 < t < 9.0 else 0
    cashier.pose((33.75, 0, -1.25), 0, -1.15 + tap, -0.2, -0.35)
    on = t > 8.95; scr_on.hide_render = not on; scr_off.hide_render = on
    reg_glow.data.energy = (8 + iv(t, 8.95, 9.3, 1, 0, lambda k: k) * 40) if on else 0
    # wallet
    sc_w = max(wl, 0.001); wal.scale = (sc_w, sc_w, sc_w); wal.location = P(WP[0], WP[1] - (1 - wl) * 0.5, WP[2]); wal.hide_render = wl < 0.01
    for o in wal.children_recursive: o.hide_render = wl < 0.01
    flap.rotation_euler.x = iv(t, 11.0, 11.6, 0, 1.25)
    gs = 1 - iv(t, 12.0, 12.7, 0, 1)
    for o in greens: o.scale = (max(gs, 0.001),) * 3; o.hide_render = gs < 0.01 or wl < 0.01
    for i, o in enumerate(puffs):
        a = i / 14 * math.pi * 2; r = (1 - gs) * 0.45; o.location = P(math.cos(a) * r, 0.12 + math.sin(a) * r * 0.7, 0.05)
        o.scale = (max(gs, 0.001),) * 3; o.hide_render = not (0 < gs < 1) or wl < 0.01
    fan = iv(t, 13.4, 14.8, 0, 1, e_outback)
    for j, o in enumerate(blues):
        i = j - 2; o.location = P(i * 0.11 * fan, 0.12 + 0.22 * fan - abs(i) * 0.03 * fan, 0.04 + (2 - abs(i)) * 0.01)
        o.rotation_euler.y = i * 0.28 * fan; s = max(min(1, fan * 1.2), 0.001); o.scale = (s, s, s); o.hide_render = fan < 0.01 or wl < 0.01
    gu = iv(t, 14.6, 16.2, 0, 1, e_outcubic); gl.location = P(0, 0.45 + gu * 0.35, 0.1); gl.scale = (max(gu, 0.001),) * 3
    globe.hide_render = ring.hide_render = gu < 0.01; globe.rotation_euler = (0.35, 0, t * 1.6); globe_light.data.energy = 6 * gu
    # driver
    dr = iv(t, 19.2, 19.9, 0, 1); bi = iv(t, 20.2, 20.9, 0, 1)
    driver.pose((45.0, 0, 0.5), 0, -0.3 - dr * 1.25, -0.1, -0.1)
    s = max(1.4 * (1 - bi * 0.9), 0.001); dbill.scale = (s, s, s); dbill.hide_render = bi >= 1
    pg = iv(t, 20.6, 21.0, 0, 1) * (1 - iv(t, 21.3, 21.8, 0, 0.6)); pump_scr.active_material = mat("#16223a", emis=C["blue"], ei=round(0.3 + pg * 6, 1))
    for o, x, z, spd, y0 in flakes:
        y = ((y0 - t * spd) % 14); o.location = P(x + math.sin(t * 0.8 + x) * 0.25, y, z)

bpy.app.handlers.frame_change_pre.append(update)

# ---------------- render settings ----------------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True
sc.cycles.denoiser = "OPENIMAGEDENOISE"; sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 2
sc.cycles.transmission_bounces = 2; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.02
sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.5
sc.render.resolution_x = 1920; sc.render.resolution_y = 1080; sc.render.fps = FPS
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.frame_start = 0; sc.frame_end = DUR * FPS - 1
sc.render.threads_mode = "AUTO"
if ENGINE == "EEVEE":
    sc.render.engine = "BLENDER_EEVEE_NEXT"; sc.eevee.taa_render_samples = SAMPLES; sc.eevee.use_shadows = True
    sc.eevee.use_raytracing = True; sc.eevee.ray_tracing_method = "SCREEN"
    sc.eevee.use_volumetric_shadows = False
os.makedirs(OUT, exist_ok=True)
frames = range(sc.frame_start, sc.frame_end + 1) if FRAMES == "all" else [int(f) for f in FRAMES.split(",")]
import time
for f in frames:
    path = os.path.join(OUT, f"{f:04d}.png")
    if os.path.exists(path): continue
    t0 = time.time(); sc.frame_set(f); sc.render.filepath = path; bpy.ops.render.render(write_still=True)
    print(f"FRAME {f} {time.time() - t0:.1f}s", flush=True)

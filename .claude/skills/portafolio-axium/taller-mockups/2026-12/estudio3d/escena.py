"""Studio render of a laptop + phone with real site captures as screens. No AI anywhere.

Run: blender -b -P escena.py -- <desktop.png> <mobile.png> <out.png> <bg_hex> [accent_hex]
Devices are modelled procedurally (rounded-rect extrusions), so every case renders with the
same light, lens and materials: the consistency is the point.
"""

import math
import sys

import bmesh
import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1 :]
DESK, MOB, OUT, BG = argv[0], argv[1], argv[2], argv[3]
ACCENT = argv[4] if len(argv) > 4 else "#ffffff"
SAMPLES = int(argv[5]) if len(argv) > 5 else 160


def hex_rgb(h):
    h = h.lstrip("#")
    srgb = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb) + (1,)


bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def rounded_rect(name, w, h, r, depth, segs=16, bevel=0.0):
    """Extruded rounded rectangle centred at origin, top face at z=depth, UVs from x/y."""
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(segs + 1):
            a = math.radians(a0 + 90 * i / segs)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    verts = [bm.verts.new((x, y, 0)) for x, y in pts]
    face = bm.faces.new(verts)
    if depth > 0:
        ext = bmesh.ops.extrude_face_region(bm, geom=[face])
        bmesh.ops.translate(bm, verts=[v for v in ext["geom"] if isinstance(v, bmesh.types.BMVert)], vec=(0, 0, depth))
    uv = bm.loops.layers.uv.new()
    for f in bm.faces:
        for lp in f.loops:
            lp[uv].uv = (lp.vert.co.x / w + 0.5, lp.vert.co.y / h + 0.5)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    for p in me.polygons:
        p.use_smooth = False
    if bevel:
        m = ob.modifiers.new("bevel", "BEVEL")
        m.width = bevel
        m.segments = 6
        m.limit_method = "ANGLE"
        m.angle_limit = math.radians(40)
        ob.modifiers.new("wn", "WEIGHTED_NORMAL")
        for p in me.polygons:
            p.use_smooth = True
    return ob


def mat_metal(name, color, rough=0.32):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgb(color)
    b.inputs["Metallic"].default_value = 1.0
    b.inputs["Roughness"].default_value = rough
    return m


def mat_plain(name, color, rough=0.5, spec=0.5):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgb(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = spec
    return m


def mat_screen(name, path, crop_aspect):
    """Emissive screen with a thin glossy coat. The image is cropped from the top to the screen aspect."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    img = bpy.data.images.load(path)
    iw, ih = img.size
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    tex.interpolation = "Cubic"
    tex.extension = "CLIP"
    uvn = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    # keep the top of the page: scale v so the screen shows a crop_aspect window from the top
    img_aspect = iw / ih
    sy = img_aspect / crop_aspect  # fraction of image height visible
    mp.inputs["Scale"].default_value = (1, sy, 1)
    mp.inputs["Location"].default_value = (0, 1 - sy, 0)
    nt.links.new(uvn.outputs["UV"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], tex.inputs["Vector"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.15
    nt.links.new(tex.outputs["Color"], em.inputs["Color"])
    gl = nt.nodes.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.08
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.18
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(lw.outputs["Fresnel"], mix.inputs["Fac"])
    nt.links.new(em.outputs["Emission"], mix.inputs[1])
    nt.links.new(gl.outputs["BSDF"], mix.inputs[2])
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return m


black = mat_plain("black", "#060708", rough=0.25, spec=0.6)

# ── laptop (14" class, units = 10 cm) ─────────────────────────────────────────────────────────
LW, LD, LT = 3.12, 2.21, 0.052
alu = mat_metal("alu", "#c9ccd1", 0.34)
base = rounded_rect("base", LW, LD, 0.11, LT, bevel=0.012)
base.data.materials.append(alu)
deck = rounded_rect("keyarea", 2.7, 1.05, 0.04, 0.0)
deck.location = (0, 0.42, LT + 0.0005)
deck.data.materials.append(mat_plain("keys", "#1a1b1e", 0.6))
pad = rounded_rect("pad", 1.25, 0.78, 0.05, 0.0)
pad.location = (0, -0.6, LT + 0.0005)
pad.data.materials.append(mat_metal("padm", "#bfc2c7", 0.22))

lid_pivot = bpy.data.objects.new("lid_pivot", None)
scene.collection.objects.link(lid_pivot)
lid_pivot.location = (0, LD / 2 - 0.02, LT)
lid = rounded_rect("lid", LW, LD - 0.02, 0.11, 0.04, bevel=0.01)
lid.data.materials.append(alu)
lid.parent = lid_pivot
lid.location = (0, -(LD - 0.02) / 2, 0)
lid.rotation_euler = (0, math.radians(180), 0)  # outer shell faces down, will be flipped by pivot
bezel = rounded_rect("bezel", LW - 0.06, LD - 0.08, 0.09, 0.0)
bezel.parent = lid_pivot
bezel.location = (0, -(LD - 0.02) / 2, -0.0005)
bezel.rotation_euler = (math.radians(180), 0, 0)
bezel.data.materials.append(black)
SW, SH = LW - 0.2, LD - 0.26
scr = rounded_rect("screen", SW, SH, 0.02, 0.0)
scr.parent = lid_pivot
scr.location = (0, -(LD - 0.02) / 2 + 0.035, -0.001)
scr.rotation_euler = (math.radians(180), 0, math.radians(180))
scr.data.materials.append(mat_screen("deskscr", DESK, SW / SH))
lid_pivot.rotation_euler = (math.radians(-72), 0, 0)  # opened ~108 degrees

laptop = bpy.data.objects.new("laptop", None)
scene.collection.objects.link(laptop)
for o in (base, deck, pad, lid_pivot):
    o.parent = laptop
laptop.location = (-0.55, 0.35, 0)
laptop.rotation_euler = (0, 0, math.radians(18))

# ── phone (units = 10 cm), leaning on a tiny invisible stand ──────────────────────────────────
PW, PH, PT = 0.716, 1.47, 0.083
phone = rounded_rect("phone", PW, PH, 0.115, PT, bevel=0.018)
phone.data.materials.append(mat_metal("graphite", "#3a3d42", 0.28))
pglass = rounded_rect("pglass", PW - 0.012, PH - 0.012, 0.11, 0.0)
pglass.parent = phone
pglass.location = (0, 0, PT + 0.0006)
pglass.data.materials.append(black)
PSW, PSH = PW - 0.06, PH - 0.06
pscr = rounded_rect("pscreen", PSW, PSH, 0.085, 0.0)
pscr.parent = phone
pscr.location = (0, 0, PT + 0.0012)
pscr.data.materials.append(mat_screen("mobscr", MOB, PSW / PSH))
island = rounded_rect("island", 0.17, 0.05, 0.025, 0.0)
island.parent = phone
island.location = (0, PSH / 2 - 0.06, PT + 0.0018)
island.data.materials.append(black)
phone.location = (1.55, -0.55, 0.06)
phone.rotation_euler = (math.radians(74), 0, math.radians(-14))

# ── cyclorama backdrop in the brand colour ────────────────────────────────────────────────────
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
floor = bpy.context.object
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.subdivide(number_cuts=40)
bpy.ops.object.mode_set(mode="OBJECT")
for v in floor.data.vertices:  # sweep up behind the devices
    if v.co.y > 3:
        d = v.co.y - 3
        v.co.z = d * d * 0.18
for p in floor.data.polygons:
    p.use_smooth = True
floor.data.materials.append(mat_plain("bg", BG, rough=0.85, spec=0.2))

# ── light: one big soft key, a fill and an accent rim ─────────────────────────────────────────
def area(name, loc, rot, size, energy, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA")
    d.size = size
    d.energy = energy
    d.color = color
    o = bpy.data.objects.new(name, d)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    scene.collection.objects.link(o)


area("key", (-4, -3, 6), (35, -35, 0), 6, 1600)
area("fill", (5, -5, 3), (65, 40, 0), 5, 350)
acc = hex_rgb(ACCENT)[:3]
area("rim", (3, 5, 2.5), (-70, 30, 0), 3, 500, acc)

world = bpy.data.worlds.new("w")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = hex_rgb(BG)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.25
scene.world = world

# ── camera ────────────────────────────────────────────────────────────────────────────────────
cd = bpy.data.cameras.new("cam")
cd.lens = 70
cd.dof.use_dof = True
cd.dof.aperture_fstop = 4.5
cam = bpy.data.objects.new("cam", cd)
scene.collection.objects.link(cam)
cam.location = (2.2, -9.2, 4.6)
target = Vector((0.25, 0.2, 0.75))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
cd.dof.focus_distance = (target - cam.location).length
scene.camera = cam

r = scene.render
r.engine = "CYCLES"
scene.cycles.device = "GPU"
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for dv in prefs.devices:
        dv.use = True
except Exception:
    pass
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
r.resolution_x, r.resolution_y = 2400, 1600
r.film_transparent = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
r.filepath = OUT
bpy.ops.render.render(write_still=True)

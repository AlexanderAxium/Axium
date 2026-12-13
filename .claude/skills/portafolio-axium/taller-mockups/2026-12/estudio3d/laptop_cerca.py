"""Close-up tilted laptop, transparent background, real capture as the screen. No AI.

Run: blender -b -P laptop_cerca.py -- <screen.png> <out.png> <rim_hex> [samples] [size]
After the reference Alexander chose (2026-12-13, Corsearch card): the lid fills the frame on a
dutch angle and bleeds off the right and bottom; the keyboard sits in the foreground, dark and out
of focus. The background is drawn separately (fondo_*.py) and composited, so one render pipeline
serves every brand.
"""

import math
import os
import sys

import bmesh
import bpy
from mathutils import Euler, Vector

argv = sys.argv[sys.argv.index("--") + 1 :]
SCREEN, OUT, RIM = argv[0], argv[1], argv[2]
SAMPLES = int(argv[3]) if len(argv) > 3 else 200
SIZE_ARG = argv[4] if len(argv) > 4 else "2400"
RES_X, RES_Y = (int(v) for v in SIZE_ARG.split("x")) if "x" in SIZE_ARG else (int(SIZE_ARG), int(SIZE_ARG))
LENS = float(argv[7]) if len(argv) > 7 else 42.0


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = scene.collection


def rrect(name, w, h, r, depth, bevel=0.0, segs=14):
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(segs + 1):
            a = math.radians(a0 + 90 * i / segs)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    face = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in pts])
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
    col.objects.link(ob)
    if bevel:
        m = ob.modifiers.new("bevel", "BEVEL")
        m.width, m.segments = bevel, 5
        m.limit_method = "ANGLE"
        m.angle_limit = math.radians(40)
        ob.modifiers.new("wn", "WEIGHTED_NORMAL")
        for p in me.polygons:
            p.use_smooth = True
    return ob


def principled(name, color, metal=0.0, rough=0.4, spec=0.5, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(color)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = spec
    b.inputs["Coat Weight"].default_value = coat
    return m


def screen_mat(path):
    m = bpy.data.materials.new("screen")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(path)
    tex.interpolation = "Cubic"
    tex.extension = "EXTEND"
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 0.88
    nt.links.new(tex.outputs["Color"], em.inputs["Color"])
    gl = nt.nodes.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.05
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.12
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(lw.outputs["Fresnel"], mix.inputs["Fac"])
    nt.links.new(em.outputs["Emission"], mix.inputs[1])
    nt.links.new(gl.outputs["BSDF"], mix.inputs[2])
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return m


alu = principled("spaceblack", "#1c1d20", metal=1.0, rough=0.36)
blackgl = principled("glass", "#030304", rough=0.12, spec=0.8)
keymat = principled("keys", "#0a0a0b", rough=0.55, spec=0.3)

# units: 10 cm. 14-inch class
W, D, T = 3.12, 2.21, 0.055
LH = 2.02  # lid height

# base, lying flat, rear edge at y = 0
base = rrect("base", W, D, 0.12, T, bevel=0.014)
base.location = (0, -D / 2, 0)
base.data.materials.append(principled("spaceblack_base", "#1a1b1e", metal=1.0, rough=0.55))  # rougher: the rim light must not pool on the palmrest
well = rrect("well", 2.78, 1.12, 0.05, 0.0)
well.location = (0, -0.72, T + 0.0006)
well.data.materials.append(principled("well", "#0d0d0f", rough=0.6))
cols, rows = 14, 6
kw = 2.70 / cols
for r_ in range(rows):
    for c_ in range(cols):
        k = rrect(f"k{r_}_{c_}", kw * 0.84, kw * (0.62 if r_ == 0 else 0.84), 0.018, 0.012, bevel=0.004, segs=4)
        k.location = (-1.35 + kw * (c_ + 0.5), -0.25 - 0.165 * r_, T + 0.001)
        k.data.materials.append(keymat)
pad = rrect("pad", 1.28, 0.8, 0.05, 0.0)
pad.location = (0, -1.73, T + 0.0006)
pad.data.materials.append(principled("pad", "#232428", metal=1.0, rough=0.22))

# lid: built flat (face +z), then stood up; hinge at its bottom edge
lid = bpy.data.objects.new("lid", None)
col.objects.link(lid)
shell = rrect("shell", W, LH, 0.12, 0.04, bevel=0.01)
shell.parent = lid
shell.location = (0, LH / 2, -0.04)
shell.data.materials.append(alu)
glass = rrect("bezel", W - 0.03, LH - 0.03, 0.11, 0.0)
glass.parent = lid
glass.location = (0, LH / 2, 0.0006)
glass.data.materials.append(blackgl)
SW = W - 0.17
SH = SW / 1.6
scr = rrect("display", SW, SH, 0.03, 0.0)
scr.parent = lid
scr.location = (0, LH - 0.06 - SH / 2, 0.0012)
scr.data.materials.append(screen_mat(SCREEN))
lid.location = (0, 0.0, T)
lid.rotation_euler = (math.radians(90 + 18), 0, 0)  # stood up, leaning back 18 deg

# light: the screen lights the keys; a soft cool key; a brand-coloured rim from behind right
def area(name, loc, look, size, energy, color="#ffffff"):
    d = bpy.data.lights.new(name, "AREA")
    d.size, d.energy, d.color = size, energy, lin(color)[:3]
    o = bpy.data.objects.new(name, d)
    o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    col.objects.link(o)


area("key", (-5, -4, 4), (0, -0.5, 0.5), 5, 380, "#dfe6ff")
RIM_POS = tuple(float(v) for v in os.environ.get("RIM_POS", "3.8,3.6,4.2").split(","))  # wide shots: move it where the palmrest cannot mirror it
area("rim", RIM_POS, (0.4, 0.2, 1.6), 3.0, 650 * float(os.environ.get("RIM_SCALE", "1")), RIM)  # wide shots see the palmrest: RIM_SCALE < 1
area("rim2", (-3.5, 2.5, 3.0), (0, 0, 1.0), 2.5, 260, "#8fb0ff")

w = bpy.data.worlds.new("w")
w.use_nodes = True
w.node_tree.nodes["Background"].inputs["Color"].default_value = lin("#06121c")
w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.35
scene.world = w

# camera: low and close over the left of the keyboard, looking up at the screen, rolled
cd = bpy.data.cameras.new("cam")
cd.lens = LENS
cd.sensor_width = 36
cd.dof.use_dof = True
cd.dof.aperture_fstop = float(argv[6]) if len(argv) > 6 else 1.3  # keyboard in the foreground goes soft, as in the reference
cam = bpy.data.objects.new("cam", cd)
col.objects.link(cam)
CAMX, CAMY, CAMZ, ROLL = [float(v) for v in (argv[5].split(",") if len(argv) > 5 else "-1.6,-4.2,0.9,24".split(","))]
cam.location = Vector((CAMX, CAMY, CAMZ))
focus = Vector(tuple(float(v) for v in argv[8].split(","))) if len(argv) > 8 else Vector((-0.1, 0.36, 1.15))
q = (focus - cam.location).to_track_quat("-Z", "Y")
e = q.to_euler()
cam.rotation_euler = e
cam.rotation_mode = "XYZ"
# roll around the view axis
cam.rotation_euler.rotate(Euler((0, 0, 0)))
roll = math.radians(ROLL)
mat = cam.rotation_euler.to_matrix() @ Euler((0, 0, roll)).to_matrix()
cam.rotation_euler = mat.to_euler()
cd.dof.focus_distance = (focus - cam.location).length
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
r.resolution_x, r.resolution_y = RES_X, RES_Y
r.film_transparent = True
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
r.filepath = OUT
bpy.ops.render.render(write_still=True)

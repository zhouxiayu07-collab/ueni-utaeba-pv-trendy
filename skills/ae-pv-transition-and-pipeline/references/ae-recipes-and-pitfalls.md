# AE PV Recipes & Pitfalls Reference

Concrete ExtendScript ES3 patterns and empirical pitfalls, all verified on a real
Windows + AE 2024 lyric-PV production line. Numbers are what worked; scale them with
`k = W / 1920` when your comp is not `1920×1080`.

Placeholders: `<W>/<H>/<FPS>` comp size & frame rate · `<MASTER_COMP>` master timeline ·
`<SEC_PREFIX>` section comp prefix · `<TR_PREFIX>` transition layer prefix ·
`<T_SNAP>` the aligned cut time · `<RS_TEMPLATE>` / `<OM_TEMPLATE>` render/output
templates **by their localized name on your install**.

---

## 1. Exact AE Effect MatchNames & Known Pitfalls

| Effect / Mechanism | Verified MatchName & Safe Range | Pitfall Avoided |
|---|---|---|
| **Safe Mirror Tile** | `ADBE Tile`: `-0004` / `-0005` (Output W/H %), `-0006 = 1` (Mirror Edges) | Black corners / clipped edges during whip-spins, handheld `wiggle()`, 3D camera pushes, or `Turbulent Displace` |
| **Gaussian Blur** | `ADBE Gaussian Blur 2`, Blur `-0001`: `0 -> 10` max on whip-spins; Repeat Edge Pixels `-0003 = 0` on feathered masks/bokeh | Over-blurring (`>25`) turns cuts into soup; leaving Repeat Edge Pixels `= 1` on feathered bokeh/glow layers clamps blur into hard rectangular edges |
| **CC Particle World** | Guides OFF: `-0051,-0052,-0053,-0055,-0060,-0061 = 0`, Composite Orig `-0092 = 0`; Floor `-0003`, Visibility `-0064 = 2` (Above Floor), Floor Action `-0066 = 4` (Kill); Particle Type `-0023`: `4` Shaded Sphere (zero feather), `5` Faded Sphere, `7` Bubble | **Coordinate Trap**: X, Y, **and Z** normalize by **comp WIDTH (`W`)**, NOT height — `Y_pw = (Y_ae - H/2) / W`; on `1920×1080`, `Y=740 -> +0.1042`, NOT `+0.185`. **Yellow Tint Trap**: keep Color Map `-0028 = 2` (Birth→Death) AND override `-0029,-0030,-0074..-0078` to white/cyan. Built-in `7` Bubble looks like muddy 3D glass on flat-anime MVs — prefer `Trapcode Particular` custom anime sprites! |
| **Trapcode Particular (`tc Particular`)** | Rate `-0146`, Emitter Type `-0005` (`2=Box`), Size `-0577=2` (`-0014/-0015/-0016`), Pos `-0581/-0003/-0004`, Dir `-0113` (`2=Dir`), XRot `-0112` (`90`=UP), Spread `-0010`, Vel `-0011/-0012`, PreRun `-0227`; Life `-0002/-0065`, Type `-0026` (`1=Sphere, 4=Cloudlet, 6=Sprite`), Feather `-0029` (`0`=zero feather), Tex Layer `-0066`, TimeSampling `-0067=7`, Size `-0027/-0074`, Op `-0033/-0075`, Color `-0070`; Physics `-0119` (`1=Air, 2=Bounce`), Gravity `-0017` (negative=rising), AirRes `-0018`, TurbPos `-0042`/Scale `-0046`/Evo `-0052`; Floor Layer `-0123`, Floor Mode `-0124=1`, **Collision Event `-0125=4` (Kill)**; Motion Blur `-0035=1`, Shutter `-0036` (`260–360`) | **Layer-Index Shift Trap**: every `comp.layers.add(...)` inserts at index `1` and shifts all earlier layer indices by `+1`! ALWAYS bind `-0123` (Floor Layer) and `-0066` (Sprite Texture Layer) using `.index` **AFTER** every layer and camera in that comp has been added and reordered |
| **Directional Blur** | `ADBE Motion Blur`: Direction `-0001` (`0` = vertical), Blur Length `-0002` (`14–18px` on fast foreground plunge bubbles) | Only apply to fast foreground bubble layers (NEVER as a comp-wide adjustment layer, which darkens top/bottom frame edges) |
| **Find Edges (Ink Sketch)** | `ADBE Find Edges`: `-0001 = 0`, `-0002` (Blend With Original) `>= 48%` | Setting `-0002 = 0%` on dark/flat night skies turns the background solid `255,255,255` white |
| **Turbulent Displace** | `ADBE Turbulent Displace`: `-0002` Amount (`0..65`), `-0003` Size (`85..95`), `-0006` Evolution | Always pair with `SafeEdge_Tile >= 118%` so edge ripples never pull black alpha inward |
| **Rain Veil / Adjustment** | Oversized solid `~1.15W × 1.26H` (`2200×1360` at 1920), veil opacity `<= 46%`, NO comp-wide Motion Blur adj layer | A comp-sized solid or a comp-wide `ADBE Motion Blur` adjustment layer creates dark vignette borders along top/bottom edges; `>55%` veil blows out dark-to-bright transitions |
| **Fractal Noise** | Verified AE 2024 flat matchNames: `-0001` Type, `-0002` Noise Type, `-0004` Contrast, `-0005` Brightness, `-0006` Overflow (`1=Clip`), `-0008` Rotation, `-0009` Uniform Scaling (`0=OFF`), `-0011` Scale Width, `-0012` Scale Height, **`-0013` Offset Turbulence**, **`-0015` Complexity**, **`-0023` Evolution** | Use these exact verified matchNames (e.g., slow-mo diagonal in-frame rain strictly inside panel mattes); never pass unverified transform subgroup names or let noise bleed outside panel alpha |
| **Glow (`ADBE Glo2`)** | `-0002` Threshold is **`0..255`** (use `218–230` = `85–90%`), `-0003` Radius `38–55`, `-0004` Intensity `0.10–0.22` | Passing `84` thinking it is `84%` sets threshold to `33%` and clips bright skies into cyan-white blowout |
| **Linear Wipe** | `ADBE Linear Wipe`: `-0001` Completion, `-0002` Angle (`+90°` removes **LEFT** first, `-90°` removes **RIGHT** first), `-0003` Feather (`180–240px`) | Reversed wipe angle exposes the wrong side; prefer wide wipe feather over heavy `Gaussian Blur` on narrow solids (narrow solids clip blur sharply at bounds) |
| **CC Rainfall** | MatchNames `CC Rainfall-0001` (Drops), `-0002` (Size), `-0004` (Speed), `-0005` (Wind), `-0008` (Opacity), `-0009` (Color); `SCREEN` mode | Localized parameter names (`"Color"`, `"Opacity"`) fail ES3 lint and break on non-English AE locales |
| **CC Light Burst 2.5** | Avoid localized `"Intensity"`/`"Ray Length"` calls (prefer painterly sky plates + 3D shafts + restrained `ADBE Glo2`) | Silent `try/catch` failure leaves the factory `100/100` additive blowout across the entire comp |
| **2D Rotation / Parent / HeightMap** | Use `"ADBE Rotate Z"` (not `"ADBE Rotation"`); check `L.parent && L.parent.name === "..."`; keep `HeightMap` bump solids `enabled = false` | `"ADBE Rotation"` returns `null` on 2D layers; wrapper identity `===` can miss parents; enabling a `HeightMap` overlays an opaque black solid |
| **Render Queue `applyTemplate`** | Call `rqi.applyTemplate(<RS_TEMPLATE>)` **BEFORE** setting `timeSpanStart` / `timeSpanDuration` | Calling `applyTemplate` after resets the span to the full comp instead of the 1 frame you set. Template names are **localized**: enumerate them on your install (or set them by index) instead of hard-coding a translated string |
| **`ADBE Advanced 3d` Track Matte / Coplanar Bug** | Build ALL multi-state textures, eye/mouth patches, diagonal light sweeps, and shard portals inside **pure 2D precomps** (`TrackMatteType.ALPHA`), then place the single 2D precomp as a 3D plane | 3D Track Mattes and coplanar parented 3D overlays vanish or Z-fight under `ADBE Advanced 3d` |
| **Volumetric God-Rays (`Box Blur2` Bounding Clip)** | Use an oversized solid (`~0.94W × 2.4H`, e.g. `1800×2600`) + centered **`ADBE Mask Feather = [280, 280]`** (`SCREEN` mode) instead of `Box Blur2` on narrow solids | Applying heavy `ADBE Box Blur2` (`185px`) to a narrow solid (`380×2400`) clips at the solid's bounding box and slices hard diagonal lines across foreground characters |
| **Shape Layer Vector Group Stacking Order** | Inside `ADBE Root Vectors Group`, add the **TOP/Front facet FIRST (`index 1`)** and the offset **Back/Shadow bevel SECOND (`index 2`)** | Vector groups render bottom-to-top like timeline layers; adding Back first hides the Front highlight facet underneath |
| **Portal Precomp Zero-Rect Dock Timing** | Exact `1:1` 3D dock scale: `DOCK_SCALE = (camDist / camZoom) * 100`. Dock the camera to `1:1` **~2–3 frames BEFORE** the 2D portal matte clears the comp corners | Expanding the 2D matte past the comp bounds while the 3D camera is still pulled back briefly exposes the rectangular precomp border instead of the diagonal crystal/shard edge |
| **AE 2024 `string + Array` & Log Timing** | Always log arrays with `arr.join(",")`; buffer all logs into an array and write the log file **once at the very end** of the JSX | Implicit `"pos=" + posArr` throws `Error: invalid numeric result (divide by zero?)` in AE 2024; opening the log file at script start can make a launcher terminate AE before the build finishes |
| **Frame-Boundary Rounding Leaks** | Snap master cut seams to exact frame ticks (`frame / <FPS>`, e.g. cut at `k/<FPS>` with `outPoint = (k+1)/<FPS>` for a 1-frame overlap) and explicitly disable superseded legacy `<SEC_PREFIX>` / `<TR_PREFIX>` tracks | Floating-point cut offsets (`140.0666s` vs `140.0667s`) leak 1 frame of lower legacy tracks or white borders right on the cut |
| **3D Parenting Orientation Trap (`parent3D`)** | Immediately after `child.parent = ctrl`, zero `ADBE Orientation` (`[0,0,0]`), `Rotate X/Y/Z` (`0`), and `Scale` (`[100,100,100]`) before setting local `Position` | Parenting a 3D child to a 3D null that already has non-zero `Rotate X/Y` keys at `t=0` makes AE inject counter-rotation into `child.Orientation`, swinging right-side backplates `-400px` forward in front of content |
| **Text Animator Reveal (`Shape`)** | `ADBE Text Range Shape = 2` (**Ramp Up**) + `Start = 0`, `End = 100`, `Offset: -100% → +100%` | Using `Shape = 3` (Ramp Down) with `Start: 0→100` inverts the reveal and makes Japanese lyrics vanish right after appearing |
| **Pro Levels2 (`ADBE Pro Levels2`)** | `-0004` InBlack, `-0005` InWhite, `-0006` Gamma, `-0007` OutBlack, `-0008` OutWhite | Powers both crisp anti-aliased luminance halftone-threshold dissolves (`0.482..0.518`) and warm-dawn highlight protection |
| **Precomp `.duration` Shift Guard** | When delaying a cut (`<T_SNAP>`), extend BOTH parent layer `outPoint` AND the outgoing nested precomp's `.duration` + internal layers' `outPoint` | Extending only the parent layer leaves black frames between the old comp end and the delayed incoming cut |
| **3D-to-2D Projected Pre-Cut Lock** | Project 3D panels at `zDepth != 0` via `s = CAM_Z0 / (CAM_Z0 + zDepth)` into 2D pre-cut frames (`projAtCamZ0`) and verify with a RED-ink pixel overlay | Using raw unprojected 2D vertices shifts `Z=+95` panels `~43px` inward at the cut seam |

---

## 2. True 3D Camera Z-Push Cut (`ZOOM_50MM`)

Guarantees **exact 100% scale match** (zero pop) before `cutTime - 0.45` and after
`cutTime + 0.48`. `ZOOM_50MM` is AE's `zoom` in pixels for a 50 mm equivalent lens at
this comp width — `2666.6667` at `W = 1920`; scale it with `W / 1920`.

```javascript
function add3DCameraPushCut(comp, outLayer, inLayer, cutTime, bankDeg) {
    var uid = Math.round(cutTime * 10);
    var ZOOM_50MM = 2666.6667 * (comp.width / 1920);
    var CX = comp.width * 0.5, CY = comp.height * 0.5;
    comp.motionBlur = true;

    var camCtrl = comp.layers.addNull(comp.duration);
    camCtrl.name = "[CAM3D_PushCut_" + uid + "]";
    camCtrl.threeDLayer = true;
    camCtrl.inPoint = Math.max(0, cutTime - 0.45);
    camCtrl.outPoint = inLayer.outPoint;

    var ccTr = camCtrl.property("ADBE Transform Group");
    ccTr.property("ADBE Anchor Point").setValue([50, 50, 0]);
    var cPs = ccTr.property("ADBE Position");
    var kq1 = cPs.addKey(cutTime - 0.38); cPs.setValueAtKey(kq1, [CX, CY, 0]);
    var kq2 = cPs.addKey(cutTime);        cPs.setValueAtKey(kq2, [CX + bankDeg * 7, CY - 12, ZOOM_50MM * 0.50]);
    var kq3 = cPs.addKey(cutTime + 0.48); cPs.setValueAtKey(kq3, [CX, CY, ZOOM_50MM]);
    try {
        cPs.setSpatialTangentsAtKey(kq1, [0, 0, 0], [bankDeg * 5, -14, 520]);
        cPs.setSpatialTangentsAtKey(kq2, [-bankDeg * 4, 0, -680], [bankDeg * 4, 12, 680]);
        cPs.setSpatialTangentsAtKey(kq3, [-bankDeg * 5, 14, -460], [0, 0, 0]);
    } catch (e) {}
    setSpeedEase(cPs, kq1, 0, 16.7, 0, 55.0);
    setSpeedEase(cPs, kq2, 2400, 28.0, 2400, 28.0);
    setSpeedEase(cPs, kq3, 0, 78.0, 0, 16.7);

    var cam = comp.layers.addCamera("[CAM3D_Eye_" + uid + "]", [CX, CY]);
    cam.parent = camCtrl;
    cam.inPoint = camCtrl.inPoint;
    cam.outPoint = camCtrl.outPoint;
    try { cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(ZOOM_50MM); } catch (eZ) {}
    cam.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([0, 0, 0]);
    cam.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0, -ZOOM_50MM]);

    // outLayer stays at Z = 0; inLayer sits at Z = ZOOM_50MM
    outLayer.threeDLayer = true; outLayer.motionBlur = true; ensureSafeTile(outLayer, 210);
    inLayer.threeDLayer  = true; inLayer.motionBlur  = true; ensureSafeTile(inLayer, 240);
}
```

---

## 3. Smooth Spin Velocity Handoff (Zero Mid-Cut Speed Hitch)

To accelerate smoothly from rest into a whip-spin cut and hand off to the incoming
scene at exact velocity (`210..215 deg/s`):

```javascript
// Outgoing: calm early hold -> monotonic ramp to handoff speed
var kr1 = oRz.addKey(cutTime - 0.38); oRz.setValueAtKey(kr1, 0);
var kr2 = oRz.addKey(cutTime);        oRz.setValueAtKey(kr2, 88);
setSpeedEase(oRz, kr1, 0, 16.7, 0, 68.0);
setSpeedEase(oRz, kr2, 210.0, 22.0, 210.0, 16.7);

// Incoming: catches exact 210 deg/s at cutTime -> decelerates smoothly to 0 deg
var kir1 = iRz.addKey(cutTime);        iRz.setValueAtKey(kir1, -88);
var kir2 = iRz.addKey(cutTime + 0.44); iRz.setValueAtKey(kir2, 0);
setSpeedEase(iRz, kir1, 210.0, 16.7, 210.0, 20.0);
setSpeedEase(iRz, kir2, 0, 78.0, 0, 16.7);
```

---

## 4. TimeRemap Orphan-Key Cleanup (ES3)

`layer.timeRemapEnabled = true` injects an extra key at the footage's native duration
(e.g., `15.000s`). Always prune non-target keys:

```javascript
var bTrm = bldLy.property("ADBE Time Remapping");
for (ki = 0; ki < keysJS.length; ki++) {
    bTrm.setValueAtTime(keysJS[ki][0], keysJS[ki][1]);
}
for (ki = bTrm.numKeys; ki >= 1; ki--) {
    var kt = bTrm.keyTime(ki);
    if (!isTargetTime(kt, keysJS)) {
        bTrm.removeKey(ki);
    }
}
for (ki = 1; ki <= bTrm.numKeys; ki++) {
    bTrm.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
}
```

---

## 5. ES3 String Helpers & Headless `aerender.exe` QC Command

### Pure ES3 Substring Helpers (pass ES3 lint)
```javascript
function strContains(hay, needle) {
    if (!hay || !needle) return false;
    var s = "" + hay, n = "" + needle;
    var sl = s.length, nl = n.length, i, j, ok;
    if (nl === 0) return true;
    if (nl > sl) return false;
    for (i = 0; i <= sl - nl; i++) {
        ok = true;
        for (j = 0; j < nl; j++) {
            if (s.charAt(i + j) !== n.charAt(j)) { ok = false; break; }
        }
        if (ok) return true;
    }
    return false;
}

function strStartsWith(hay, prefix) {
    if (!hay || !prefix) return false;
    var s = "" + hay, p = "" + prefix;
    if (p.length > s.length) return false;
    for (var i = 0; i < p.length; i++) {
        if (s.charAt(i) !== p.charAt(i)) return false;
    }
    return true;
}
```

### Headless Frame Extraction Pattern (Windows AE)
```python
cmd = [
    AERENDER,
    "-project", AEP,
    "-comp", COMP,
    "-RStemplate", RS_TEMPLATE,   # 本地化模板名，先枚举再传（见 §1 applyTemplate）
    "-OMtemplate", OM_TEMPLATE,   # 例：无损/高品质输出模板
    "-s", str(frm), "-e", str(frm),
    "-output", mov_path,          # 与 OM_TEMPLATE 的容器一致（无损模板常是 .mov）
]
subprocess.run(cmd, check=True)
subprocess.run(["ffmpeg", "-y", "-i", mov_path, "-vframes", "1", out_png], check=True)
os.remove(mov_path)
```

---

## 6. 一套完整流水线通常有这些脚本（照职责写，不要照文件名抄）

| 类别 | 职责 | 关键点 |
|---|---|---|
| 环境自检 | ES3 lint + AE 版本 + 字体/模板枚举 | 模板名本地化，必须运行时枚举 |
| 素材分离（Python） | 3D/RGBA 抠图、头发质检、顶部 `+500–600px` 补天花板、水花/气泡 sprite | α 不蚀；4× 放大看发丝；bounding box 必须贴满 |
| 搭建（JSX） | 单相机一镜到底、器物质感、portal/遮罩 | 先 2D 预合成再做 3D 平面；层序与 `.index` 绑定 |
| 补丁（JSX） | 独立复制合成 + 羽化入场擦除 + 零跳动到达面板 | 只改目标段落，不动别处；复制而非改源 |
| 全局治理（JSX） | 转场清理、过期 `timeRemap` 解冻、`<TR_PREFIX>` 层禁用 | 一次只做一类，做完立刻抽帧验证 |
| 渲染（Python/JSX） | 无头渲染 + 原子落盘 + 多机/多进程 | `-mfr OFF 100`、ASCII 临时路径、`Move-Item -Force` |
| 质检（Python） | 亮度扫描、抽帧接触表、红墨叠合 | 改一次结构跑一次，不看图不算过 |
| 3D 外包（Blender Python） | 高云/建筑/道具序列，多 worker 均衡 | `film_transparent`、`Standard`、RGBA 16-bit、帧率对齐 |

> 一个真实项目里这些脚本会长到几十个；判断标准只有一个——**某一段能不能单独重跑**。
> 能，就拆；不能，就合。

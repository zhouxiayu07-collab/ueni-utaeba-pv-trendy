# Mixed-Media Manga-Collage AE ES3 Recipes & QC Checklist

Production-verified ExtendScript ES3 helpers and Python QC checks. Every pattern here
was validated on a real Windows + AE 2024 build; the numbers are the ones that worked,
and the ones after `→` are what you scale to your comp.

Placeholders: `<W>/<H>/<FPS>` = comp size & frame rate, `<T_SNAP>` = first-character
frame time, `<SUB_COMP>` = optional subtitle comp, `<MASTER_COMP>` = master timeline.

---

## 1. `parent3D()` — Zero-Orientation 3D Card Tilt Trap Fix

**Bug**: Parenting a 3D child layer to a 3D null that already holds non-zero `Rotate X / Rotate Y` keyframes at `t = 0` causes After Effects to auto-inject counter-rotation into `child.Orientation`, twisting child Z-depth (e.g., swinging right-side backplates `-400px` forward in front of panel content!).

**Fix**: Always use `parent3D()` so `Orientation`, `Rotate X/Y/Z`, and `Scale` are immediately zeroed in parent-local space:

```javascript
function parent3D(child, ctrl, localPos) {
    child.threeDLayer = true;
    child.parent = ctrl;
    var tr = child.property("ADBE Transform Group");
    try { tr.property("ADBE Orientation").setValue([0, 0, 0]); } catch (e0) {}
    try { tr.property("ADBE Rotate X").setValue(0); } catch (e1) {}
    try { tr.property("ADBE Rotate Y").setValue(0); } catch (e2) {}
    try { tr.property("ADBE Rotate Z").setValue(0); } catch (e3) {}
    try { tr.property("ADBE Scale").setValue([100, 100, 100]); } catch (e4) {}
    tr.property("ADBE Position").setValue(localPos || [0, 0, 0]);
}
```

---

## 2. `projAtCamZ0()` — `0.0px` 3D-to-2D Pre-Manga Frame Alignment

When a 3D manga panel sits at depth `zDepth` (e.g., `Z = +95`) under a camera at
`[W*0.5, H*0.5, -CAM_Z0]`, project its exact 2D screen coordinates for the outgoing
2D pre-manga ink/fissure layer.

`CAM_Z0` is just the camera zoom in pixels. On `1920×1080` the value used was
`1866.67` (≈ a 55 mm lens; see the zoom formula in
`ae-pv-transition-and-pipeline` §1). For another width: `CAM_Z0 × (W / 1920)`.

```javascript
function projAtCamZ0(pts, zDepth) {
    var s = CAM_Z0 / (CAM_Z0 + zDepth);
    var out = [];
    for (var i = 0; i < pts.length; i++) {
        out.push([
            W * 0.5 + (pts[i][0] - W * 0.5) * s,
            H * 0.5 + (pts[i][1] - H * 0.5) * s
        ]);
    }
    return out;
}
```

> **AE Shape Layer Vector Group Order**: Inside `ADBE Root Vectors Group`, **earlier-added groups render ON TOP of later-added groups**. Always add the deep-navy ink border group (`#0D1B35`) **FIRST** and the wider white paper fissure group (`#FFFFFF`) **SECOND**.

---

## 3. Precomp Duration Extension Guard (Zero Black Frames on Cut Shift)

Whenever shifting `<T_SNAP>` later to align with an exact subtitle/vocal character frame:

```javascript
if (panelComp.duration < T_SNAP + 0.5) {
    panelComp.duration = T_SNAP + 0.5;
}
for (var k = 1; k <= panelComp.numLayers; k++) {
    var l = panelComp.layer(k);
    if (l.outPoint >= 7.40 && !l.locked) {   // 7.40 = old out point of the outgoing part
        try { l.outPoint = panelComp.duration; } catch (e) {}
    }
}
```

---

## 4. Delayed Outer-Sky Luminance Halftone-Threshold Dissolve

Builds a clean 2D backdrop comp (`<SKY_BASE>`) placed strictly at `moveToEnd()` behind
all 3D panels:

1. `<SKY_HT_PASS>` (the halftone pass comp):
   - Live drifting sky + billowing clouds (phase-locked via `timeOffsetSec = T_SNAP`).
   - `ADJ_LumaLift`: `ADBE Tint` (to grayscale) + `ADBE Pro Levels2` (`InBlack=0.05`, `InWhite=0.96`, `Output Black [-0007]: 0.22s->0.08, 0.52s->0.36, 1.12s->0.99`, `Gamma [-0006]: 0.22s->0.90, 1.12s->2.20`).
   - `HT_45degCircle`: Seamless 45° Euclidean circle screen tile (`Scale 34%`, `Rotation 45°`, `Opacity 50%`, `ADBE Tile` `1450%`).
   - `ADJ_ThresholdDuotone`: `ADBE Pro Levels2` (`InBlack=0.482, InWhite=0.518, Gamma=1.00`) + `ADBE Tint` (`#1492F2` dots on `#FFFFFF` paper).
2. `<SKY_BASE>`:
   - Bottom: real living sky + clouds holding solid `0.00..0.20s`, then fading `Opacity 100→0%` over `0.20..0.44s`.
   - Top: `<SKY_HT_PASS>` in **`BlendingMode.MULTIPLY`** with `Opacity`: `0.16s->0`, `0.42s->92`, `0.94s->88`, `1.28s->0`.

> 时间点（`0.20/0.44/1.28s`）是从"面板张开后的第一口气"量出来的；换段落时按音乐重测，
> 不要照抄绝对秒数。

---

## 5. Verified AE 2024 MatchNames (Newly Confirmed)

| Effect / Property | Verified MatchNames | Notes |
|---|---|---|
| **`ADBE Fractal Noise` (In-Frame Slow-Mo Rain)** | `-0001` Type, `-0002` Noise Type, `-0004` Contrast, `-0005` Brightness, `-0006` Overflow (`1=Clip`), `-0008` Rotation, `-0009` Uniform Scaling (`0=OFF`), `-0011` Scale Width, `-0012` Scale Height, **`-0013` Offset Turbulence**, **`-0015` Complexity**, **`-0023` Evolution** | Use `Overflow = 1 (Clip)` and alpha-matte strictly inside the panel comp or panel matte. |
| **`ADBE Turbulent Displace` (Billowing Clouds / 8fps Boiling Ink)** | `-0001` Displacement (`1=Turbulent`), `-0002` Amount, `-0003` Size, `-0004` Offset, `-0006` Evolution | Dual-pass on clouds (`Amount 26 / Size 150` + `Amount 12 / Size 44`); `posterizeTime(8);` on `Evolution` for hand-inked G-pen boil. **NEVER** apply to character layers. |
| **`ADBE Pro Levels2`** | `-0004` Input Black, `-0005` Input White, `-0006` Gamma, `-0007` Output Black, `-0008` Output White | Safe for both luminance halftone-threshold sweeps (`0.482..0.518`) and warm-dawn highlight protection. |
| **Kinetic Text Animator Reveal** | `ADBE Text Range Shape = 2` (**Ramp Up**) + `Start = 0`, `End = 100`, **`Offset: -100% → +100%`** | **NEVER** use `Shape = 3` (Ramp Down) with `Start: 0→100` — Japanese lyrics vanish right after revealing! |

---

## 6. `<FPS>` Black-Frame + `0.0px` RED-Ink Alignment QC Script (Python)

Run on the rendered master MP4 right after every cut/geometry adjustment and inspect
outputs via `read_file`:

```python
import subprocess, numpy as np
from PIL import Image

FPS = 30            # 你的 <FPS>
f_snap = 1234       # 你的 <T_SNAP> * FPS

# 1) Scan every frame across the cut for black-frame leaks (top_mean < 15 => FAIL!)
for f in range(f_snap - 6, f_snap + 5):
    t = f / float(FPS)
    p = "_chk_%d.png" % f
    subprocess.run(["ffmpeg", "-y", "-ss", f"{t:.4f}", "-i", mp4, "-frames:v", "1", p], check=True)
    arr = np.array(Image.open(p).convert("RGB"), dtype=np.float32)
    print("f=%d t=%.3fs top_mean=%.1f" % (f, t, arr[:400, :, :].mean()))

# 2) Paint pre-cut dark ink (snap - 1f) bright RED directly over snap frame
pre  = np.array(Image.open("_chk_%d.png" % (f_snap - 1)).convert("RGB"), dtype=np.float32)
snap = np.array(Image.open("_chk_%d.png" % f_snap).convert("RGB"), dtype=np.float32)
ink  = (pre[:, :, 0] < 55) & (pre[:, :, 1] < 65) & (pre[:, :, 2] < 95)
ov   = snap.copy(); ov[ink] = [255, 25, 25]
Image.fromarray(ov.astype(np.uint8)).resize((1280, 720), Image.LANCZOS).save("qc_red_ink_overlay.png")
```

> `arr[:400]` 取的是画面顶部 400px（1920×1080 下约 37%）；换画幅按 `H * 0.37` 取。

---

## 7. 这类构建脚本一般由 5 个部分组成（照这个骨架写自己的）

| # | 组成 | 职责 | 关键点 |
|---|---|---|---|
| 1 | 素材分离脚本（Python） | 把一张插画拆成 天空 / 云层 / 前景角色 三层、抠像、补天花板 | α 不蚀、颜色外溢 4–6px、顶部 `+500px` |
| 2 | 合成构建脚本（JSX） | 建面板、材质、破框、相机、文字 | 面板先绑 `<PANEL_ID>`，材质按语义分配 |
| 3 | 时间对齐脚本（JSX） | 把 `<T_SNAP>`、缓动、转场键写到帧边界 | 一律 `frame / <FPS>`，禁止浮点秒 |
| 4 | 渲染脚本（Python） | 无头渲染 + 原子落盘 + 抽帧 | `-mfr OFF 100`、ASCII 临时路径、`Move-Item -Force` |
| 5 | QC 脚本（Python） | 黑帧扫描、红墨叠合、接触表 | 每次改结构都重跑，不看图不算过 |

> 这 5 段可以放在同一个 `build_<section>.jsx` + `render_<section>_qc.py` 里，
> 也可以拆成流水线；拆分的唯一理由是"某一段想单独重跑"。

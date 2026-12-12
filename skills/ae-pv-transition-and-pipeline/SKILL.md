---
name: ae-pv-transition-and-pipeline
description: >-
  After Effects PV/MV transition choreography, motion-curve matching, Blender-to-AE
  bridge integration, and a Windows headless ExtendScript (ES3) + aerender QC
  pipeline. Use when refining transitions in a lyric PV, matching rotation/cutout
  speeds across cuts, integrating Blender 3D sequences into an existing .aep,
  eliminating motion hitches or AE effect/camera pitfalls, or automating ES3 builds
  with pixel-level visual QC. Project-agnostic — fill in the parameter table first.
---

# AE PV Transition Choreography & Headless Pipeline (`ae-pv-transition-and-pipeline`)

Use alongside `jp-ae-pv-director` for **audio-, lyric-, and luminance-driven motion
transitions**, **Blender-to-AE integration**, and **automated Windows ExtendScript
(`AfterFX.exe` + `aerender.exe`) verification**.

> Detailed copy-paste ES3 snippets, camera math, and QC templates live in
> [AE Recipes & Pitfalls](./references/ae-recipes-and-pitfalls.md).

---

## 0. 参数表（先填，后面所有数字按它换算）

| 参数 | 占位符 | 说明 |
|---|---|---|
| 画幅 | `<W>×<H>` | 默认 `1920×1080`；下文 `960/540` 即 `W/2, H/2` |
| 帧率 | `<FPS>` | 默认 `30`；帧边界一律 `frame / <FPS>` |
| 主合成 | `<MASTER_COMP>` | 顶层时间线，层序由 §4-3 规定 |
| 段落前缀 | `<SEC_PREFIX>` | 每个乐段一条合成 |
| 转场前缀 | `<TR_PREFIX>` | 一次性转场补丁层，审完即禁用 |
| 字幕合成（可选） | `<SUB_COMP>` | 非日语字幕；纯日语 PV 整条禁用 |
| 镜号 | `<SHOT_ID>` | 建议 `F012_rain_window` 形式 |
| ES3 检查 | `<ES3_LINT>` | 例 `node tools/check_es3.js <f>.jsx`；无则用任意 ES3 lint |
| 相机的"毫米数" | — | AE 里 `zoom` 与画幅绑定，换算见 §1 表下注 |

---

## 1. Transition Choreography & Cleanup Blacklist

Never apply one blanket transition across an entire PV. Match transition mechanics
to **vocal density, instrumentation energy, lyric meaning, and luminance shift
(`Dark ↔ Bright`)**:

| Cut Context / Emotional Shift | Transition Choice | Key Parameters & Restraint |
|---|---|---|
| **Subtle hold / narrative breath / intro or outro** | **Handheld Camera Wiggle** | `ensureSafeTile(layer, 114)` + Scale `102%` + gentle `wiggle()` on Position & Rotation |
| **Mid-energy phrase change / spatial glide** | **Curved S-Arc Multi-Motion** | Bezier spatial tangents (`setSpatialTangentsAtKey`) + `±3°..5°` roll + counter-scale (`SafeEdge_Tile >= 140%`) |
| **Dimensional dive / portal / emotional immersion** | **True 3D Camera Z-Push / wide-angle Fly-Through** | 2-key spatial Bezier with `33/38` ease; Edge-Dense/Center-Sparse Z-depth; see the zoom formula below |
| **Dark/melancholic → Bright/breakthrough** | **Rain-Curtain Screen-Fill Wipe** | Reserved ONLY for `Dark → Bright` breaks: oversized backlit mist (`<= 46%` opacity) + `SCREEN` gradient squall + motion-blurred rain needles |
| **Memory ripple / rain window / line-art bridge** | **Turbulent + Sketch Dissolve** | `ADBE Turbulent Displace` (`Amount 0→56→0`) + optional `ADBE Find Edges` (`Blend With Original >= 48%`) |
| **Climax turnaround (1–2 per PV max)** | **Direction-Matched Whip-Spin** | Progressive ease acceleration (`outSpd == inSpd` across cut), `Gaussian Blur 2` clamped `0→10`, foreground cutout & MG rotate in same direction |
| **Continuous multi-beat world crossing** | **Unified Single-Camera 3D One-Take** | Keep world planes, camera, and props in one continuous 3D camera rig (zero split 3D-to-2D handoffs); isolate any stepped-frame (`Posterize Time`) + shake strictly to the hit window |

**Camera zoom ↔ focal length** (AE's `zoom` is in pixels, so it depends on comp width):

```
zoom ≈ (W / 2) / tan(fov / 2)        // fov from sensor: 36mm still-lens convention
50mm on 1920 wide  → zoom ≈ 2666.7
19mm on 1920 wide  → zoom ≈  900
other widths       → zoom × (W / 1920)
```

> `ensureSafeTile()` / `setSpeedEase()` / `projAtCamZ0()` / `parent3D()` are small
> helpers; their ES3 implementations are in [the recipes](./references/ae-recipes-and-pitfalls.md).
> If your project lacks them, port them in — every recipe below assumes they exist.

### Visual Transition Audit Blacklist
Disable orphaned/jarring legacy clutter rather than layering over it. These are
**defect classes**, not one project's assets — rename the prefix to `<TR_PREFIX>`:

- Diagonal blade / pixel-shard cuts (对角切刀口、碎像素边缘)
- Harsh 1-frame negative-invert or line-only strobe flashes (单帧反相、单帧只剩线)
- Blurry circular donut vignettes, square preview frames, & CMYK misregistration flashes (圆外虚压暗、方窗/圆窗预览、错版青粉闪)
- Stale `timeRemapEnabled` freeze-holds left on parent section layers when replacing transitions, and sterile micro-pan/zooms on static plates.

---

## 2. Motion Physics & Critical AE Pitfalls

1. **Continuous Curve-Matching (Zero Mid-Move Hitches)**:
   - Never leave an unmatched `0`-speed Ease keyframe between two moving segments. Match outgoing/incoming tangent speeds across cuts, and use `2-key` (`33/38` ease) camera rigs for long spatial glides.
2. **`timeRemapEnabled` Keyframe Order**:
   - Always set `layer.startTime` **BEFORE** enabling `layer.timeRemapEnabled = true`, and snap boundary timestamps to exact frame ticks (`frame / <FPS>`). Write all target keys **FIRST**, then sweep backward `numKeys → 1` removing orphan default keys, set `LINEAR`, and assert strict monotonicity.
3. **`ADBE Linear Wipe` & Arrival Panels**:
   - Empirically in AE: **`-90°` wipes RIGHT first**, **`+90°` wipes LEFT first**. For zero-jump handoffs, glide a feathered (`180px → 0px`) arrival precomp matching the incoming shot's exact `t=0` Position/Scale onto `[W/2, H/2]` `0.10s` before handoff while the outgoing 3D scene keeps moving underneath.
4. **`ADBE Glo2` Property MatchName Trap**:
   - Never index `ADBE Glo2` by `property(1/2/3)` (`property(1)` is `Glow Based On`!). Always use explicit matchNames: `"ADBE Glo2-0002"` (Threshold), `"ADBE Glo2-0003"` (Radius), `"ADBE Glo2-0004"` (Intensity).
5. **One-Node 3D Camera Roll, Parenting & `copyToComp()` Lookup**:
   - `addCamera()` defaults to Two-Node (`AutoOrient` fights `Roll Z`). Set `cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT` and **do NOT touch `ADBE Anchor Point`** (throws `FATAL` on One-Node cameras).
   - Keep `worldAnchor` Null rotation at `0°` while parenting all children, and apply final `RY`/`RZ` ONLY at the end to avoid AE reverse auto-compensation.
   - Immediately after `layer.copyToComp()`, look up the copied layer by its original source name (`findLayerByName(comp, srcName)`) rather than assuming `comp.layer(1)`.
6. **Opaque Safety Floor & Backdrop Color Sync**:
   - When crossfading two skies (`100→0%` + `0→100%`), always place a `100%`-opaque matching floor solid underneath so legacy lower tracks never bleed through mid-crossfade.
   - When re-grading a plate inside a 3D pullback comp, update `comp.bgColor`, infinite backdrop Solids, `ADBE Ramp` stops, and rain `ADBE Tint` colors together so pullback never exposes old borders.
7. **Optional Top-Level Subtitle Comp (`<SUB_COMP>`)**:
   - If non-Japanese subtitles are enabled, keep a single unified `<SUB_COMP>` at `<MASTER_COMP>[1]` with clamped non-overlapping outPoints; for pure-JP PVs, keep it disabled (`enabled = false`).

---

## 3. Preservation, Project Merging & Blender-to-AE Bridge

- **Backup & Decoupled Patches**: Copy target `.aep` into `backups/` before batch edits. Keep pure color-grade/cleanup patches decoupled from experimental scene rebuilds.
- **Standalone `.aep` Merge**: Import via `ImportAsType.PROJECT`, swap master layer sources via `replaceSource()`, mute reference audio inside imported subtrees, and `.duplicate()` any comp reused across two sections so rebuilds never collide.
- **Blender 3D Sequence Integration**: Export `<W>x<H> @ <FPS>`, `film_transparent = True`, `Standard` view transform, RGBA 16-bit PNG sequence (`Straight Alpha`), import with `conformFrameRate = <FPS>`, insert below lyric text & audio, and disable (don't delete) replaced static backgrounds.

---

## 4. Mandatory ES3 Build & Headless QC Loop

1. **ES3 Lint Gate**: Run `<ES3_LINT>` (exit `0` required; no `let/const`, arrow functions, template literals, or `.indexOf()`).
2. **Headless Run + Atomic ASCII Save**: Launch `AfterFX.exe -m -r <script.jsx>`.
   - **Do NOT add `-noui`**: on AE 2024 it starts, does nothing, and exits — the classic "ran fine but nothing changed" failure.
   - Assert `missingFoot == 0` and protected comps untouched.
   - Save to an ASCII temp path (`out/_tmp_*.aep`), then atomically `Move-Item -Force` onto the target `.aep` (avoids silent non-ASCII save failures on Windows AE).
3. **Verify `<MASTER_COMP>` Layer Order**: Explicitly position new section comps above replaced legacy `<SEC_PREFIX>` tracks and below the global grade adjustment layers; if `<SUB_COMP>` is enabled, call `moveToBeginning()` LAST.
4. **`aerender.exe` QC (`-mfr OFF 100`)**: Always pass `-mfr OFF 100` to prevent AE 2024 MFR cache glitches.
   - Render-settings/output-module templates are **localized**: `applyTemplate("Best Settings")` only works on an English install, `applyTemplate("最佳设置")` only on a Chinese one. Enumerate the installed names at runtime (`app.project.renderQueue.item(1).applyTemplate(<name>)` or list templates) instead of hard-coding a translated string.
   - Call `applyTemplate(...)` **BEFORE** setting `timeSpanStart` / `timeSpanDuration`.
   - Render MP4 + contact sheets and **visually inspect via `read_file`** across exact cut/handoff frames.
5. **Process Hygiene**: Terminate lingering headless `AfterFX` (`MainWindowTitle == ''`) / `aerender` / `blender` workers so `0` residual processes remain.

---

## 5. 迁移到新项目（10 分钟清单）

1. 填 §0 参数表；把 `960/540/2666.7` 按 `W/1920` 换算。
2. 确认辅助函数齐了：`ensureSafeTile / setSpeedEase / parent3D / projAtCamZ0`（见 recipes）。
3. 先做 §4 的 lint + 无头构建闭环，再动转场 —— 否则你无法区分"效果不对"和"脚本没跑"。
4. 每加一个转场，同步在 `<MASTER_COMP>` 里禁掉被它取代的旧 `<TR_PREFIX>` 层。
5. 每次调整切点后，跑一遍 §4-4 的抽帧目检，重点看切点前后各 2 帧。
6. 交付前确认：残留进程 `0`、`<SUB_COMP>` 位置正确、素材缺失 `0`。

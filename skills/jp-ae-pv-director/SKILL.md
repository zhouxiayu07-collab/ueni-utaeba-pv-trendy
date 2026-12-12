---
name: jp-ae-pv-director
description: >-
  Japanese Vocaloid/J-Pop lyric-PV aesthetic director for After Effects (+ Blender
  + AI image generation). Turns a song into an art-directed, fully editable .aep:
  JIZURA kanji/kana typesetting hierarchy, non-PPT spatial occlusion, multi-layer
  3D depth, stylized 3D props, style-consistent anime plates, and native 撮影処理.
  Project-agnostic — fill in the parameter table and it applies to any lyric PV.
---

# Japanese AE Lyric PV Director (`jp-ae-pv-director`)

Art direction for a Japanese lyric PV built natively in After Effects.
Pairs with `ae-pv-transition-and-pipeline` (transitions, Blender bridge, headless
render/QC) and `ae-manga-collage-pv` (climax manga-collage sequences).

---

## 0. 参数表（开工前先填，后面所有数字都按它换算）

| 参数 | 占位符 | 说明 |
|---|---|---|
| 画幅 | `<W>×<H>` | 默认 `1920×1080`；竖屏 `1080×1920` 同样适用，只需按 §2 的比例换算 |
| 帧率 | `<FPS>` | 默认 `30`；所有时间点按 `frame / <FPS>` 对齐 |
| 主合成 | `<MASTER_COMP>` | 一条时间线容纳全片的顶层合成 |
| 字幕合成（可选） | `<SUB_COMP>` | 非日语字幕层；纯日语 PV 可整条禁用 |
| 段落合成前缀 | `<SEC_PREFIX>` | 每个乐段/幕一条合成，便于单独返工 |
| 转场层前缀 | `<TR_PREFIX>` | 一次性的转场补丁层，用完即禁 |
| 镜号 | `<SHOT_ID>` | 建议"序号+内容"（如 `F012_rain_window`），便于按逻辑定位 |
| 文字控制 Null | `<TEXT_CTRL>` | 每个文字组一个，字符串在被控层上 |
| ES3 检查 | `<ES3_LINT>` | 例：`node tools/check_es3.js <file>.jsx`；无此工具则用任意 ES3 lint |

> 下文出现的 `960 / 540 / 1920 / 1080 / 2666.67 / 1866.67` 都是 `1920×1080` 下的实测值，
> 换画幅时按 `scale = W / 1920` 等比换算，或用 §2 的公式重算。

---

## Core Craft Principles

1. **Preservation & Editable Native AE Output**:
   - Never overwrite user-edited compositions, scratch comps, or custom imported artwork layers.
   - Preserve complete unbroken Japanese lyric sentences per visual idea (no mid-sentence splitting), and provide `<TEXT_CTRL>` Nulls (`child.parent = ctrl` directly so AE preserves keyframes).
   - Strict ExtendScript ES3 compliance (`<ES3_LINT>` PASS required before launching After Effects).

2. **JIZURA Editorial Typography & Non-PPT Spatial Interleaving (`<W>×<H>`)**:
   - **PV Graphic Element, NOT PPT Presentation**: Treat Japanese lyrics as graphic/spatial art integrated into the scene — NEVER as sterile "PPT slides" forced into empty margins just for 100% unobstructed legibility. **Intentional partial occlusion** (placing lyrics or monumental Kanji *behind* character hair strands, shoulders, umbrellas, railings, or foreground bokeh/props in Z-space so the subject's silhouette slices across letterforms) creates genuine depth and editorial tension. Eliminate lazy "PPT blocks" (cookie-cutter left-aligned 2-line stacks, unmotivated dead-center subtitle slabs, and `/` pseudo-vertical linebreaks).
   - **Monument / Accent Kanji & Particles**: Scale key Kanji `1.14x–1.20x` vs base size and grammatical particles (`は が を に の も と で て さ よ か な`) `0.76x–0.82x` for rhythmic editorial hierarchy.
   - **Afterimage Echo & Micro HUD**: Pair foreground typography with offset low-opacity ghost outlines in Z-depth and sparse micro HUD metadata (`ShipporiMincho` / `DotGothic16`) at restrained opacity.

3. **Luminance-Contrast Color Script**:
   - Never use muddy raw `#000000` ink on warm scenes or pale type directly on bright sky without a subtle gradient scrim.
   - Match dark ink (`#141828`, `#182038`, `#0B2A4A`) on high-key daylight scenes, and glowing ivory/amber/cyan (`#F8FAFC`, `#FF9E44`, `#38BDF8`) on blue-hour / night scenes.
   - Fix murky cyan-teal drift by shifting strictly the cyan-blue hue band using **scene-differentiated palettes** (deep midnight indigo for night street, soft cerulean for night portrait) rather than blanket high-saturation neon blue.
   - 以上色值是**一套可用的示例**，换成你自己的色卡时保持"高光暖 / 暗部冷"的亮度对比关系即可。

4. **Stylized 3D Props & Craft Parity (Blender → AE)**:
   - Use Blender (`film_transparent = True`, `Standard` view transform, dark-indigo Freestyle ink isolated to architecture) for 3D props/stages painful to draw in 2D (umbrellas, street props, viaducts, volumetric cloudbanks).
   - **Strict Craft-Parity Rule**: Never mix high-craft 2D anime illustrations with crude procedural block primitives (`cube`/`cylinder` ruins) — when sculpted 3D assets aren't available, use high-resolution curated 2D artwork driven natively in AE 3D space.

5. **Poetic Visual Direction & AI Asset Hygiene**:
   - **Anti-Literal Poetic Association**: Never illustrate lyrics word-for-word ("看字画图") or force a cut on every line; design cohesive multi-beat atmospheric metaphors.
   - **Style Consistency & Multi-Roll Curation**: Keep AI-generated scenery/character plates unified in rendering style (flat-graphic cel vs painterly), roll multiple candidate seeds per hero slot, visually inspect every candidate via `read_file` before wiring into AE, and stop local generation servers before heavy AE renders to free GPU VRAM.
   - **Modular Cutout Motion**: Deconstruct high-craft illustrations along crisp contours into independent 2D/3D MG parts (building modules, cloud puffs, geometric shards) rather than dropping flat rectangular slabs.

6. **Alpha-Preserving Character Cutouts & Safe 3D Framing**:
   - **Zero Alpha Erosion on Fine Details**: Never choke/erode alpha (`MinFilter` / `Simple Choker`) on fine hair strands or eyelashes. Use exterior flood-fill + targeted enclosed-pocket cleanup (strictly protecting eyes, face highlights, and pale clothing) + `4–6px` outward interior RGB color-bleed, and verify over light, dark-indigo, and neon-magenta backgrounds.
   - **Overscan & Top-Extended Ceilings**: Always pair 3D planes with generous overscan + a 2D opaque safety backing so camera orbits never expose black edges, and pre-extend `alpha=255` sky/water ceilings upward `+500–600px` in PIL.

7. **Japanese Anime 撮影処理 (Native AE Safe Pass & Optional Subtitles)**:
   - Prefer native AE effects (or custom flat-anime RGBA sprite particles): restrained `ADBE Glo2` (protect highlights on bright dawn scenes), subtle `CC Rainfall` / `ADBE Fractal Noise` rain streaks (`Overflow=1`), optional `CC Glass` drops / sparse `CC Drizzle` ripples (`HeightMap` guide `enabled=false`), pure circular AE Shape Layer bokeh orbs across 3D Z-planes, and `2.0–3.5%` `ADBE Noise2` film grain.
   - **Optional Subtitles (any non-Japanese language)**: If subtitles are enabled, pin `<SUB_COMP>` to `<MASTER_COMP>` Layer `#1` with clamped non-overlapping outPoints; for pure-Japanese lyric PVs, keep it disabled (`enabled = false`) to free the lower-third composition.

8. **Commercial-PV Self-Audit Gate**:
   - Benchmark every preview against mature commercial J-Pop/Vocaloid PVs (*Yorushika*, *ZUTOMAYO*, *Eve*) and reject: (1) crude procedural block 3D, (2) 2D `TRACK_TO` character billboards spinning in 360° orbits, (3) mechanical `edgedetect` or plastic ellipse raindrops, (4) unmotivated geometric shards or sterile filler pan/zooms on static plates, and (5) unsolicited sentimental text during pure instrumental outros.

---

## 9. 迁移到新项目（照这个顺序）

1. 填 §0 参数表；把 `<W>/<H>/<FPS>` 之外的数字按 `scale = W / 1920` 换算一遍。
2. 定 `<MASTER_COMP>` 的层序基线：调整层 → 字幕 `<SUB_COMP>` → 段落合成 → 转场 `<TR_PREFIX>` → 音频。
3. 每个乐段建一条 `<SEC_PREFIX>_<NN>_<name>` 合成，先铺静态美术，再上文字组 + `<TEXT_CTRL>`。
4. 文字组只做"一条乐句一个视觉想法"，不要在句中断开；字重/字号按 §2 的 1.14–1.20 与 0.76–0.82 分级。
5. 3D 段落先过"α 不蚀、留 overscan、天花板 +500px"三条，再交给 `ae-pv-transition-and-pipeline` 接转场。
6. 每改一次结构就跑 `<ES3_LINT>` + 无头构建 + 抽帧目检，不要在 UI 里手改后忘记回写脚本。

---
name: ae-manga-collage-pv
description: >-
  Mixed-media Japanese manga-collage PV choreography for After Effects: storyboard
  concepts, animation physics, and pixel-exact ES3 craft standards. Use when building
  or refining a Vocaloid/J-Pop climax manga-panel sequence, a pre-manga framing
  tension buildup, a delayed luminance halftone-threshold background dissolve, 35mm
  film / acrylic glass / hand-inked tape collage frames, minimalist living-sky
  turbulent clouds, lyric-first-character snap cuts, or 3D character panel breakouts.
  Project-agnostic — fill in the parameter table first.
---

# Mixed-Media Manga-Collage PV Standard (`ae-manga-collage-pv`)

Distilled craft for building high-impact Japanese Vocaloid / J-Pop **mixed-media
manga-collage sequences** in Adobe After Effects (`<W>×<H> @ <FPS>`, strict ES3
ExtendScript). Pair with `jp-ae-pv-director` (overall aesthetic & typography) and
`ae-pv-transition-and-pipeline` (global transitions & headless `aerender` pipeline).

> Copy-paste ES3 builders (`parent3D`, `projAtCamZ0`, outer-sky halftone-threshold
> dissolve, dual-pass turbulent clouds, 35mm film-stock filter, slow-mo fractal rain,
> and RED-ink alignment QC) live in
> [ES3 Recipes & QC Checklist](./references/es3-recipes-and-checklist.md).

---

## 0. 参数表（先填，下文数字都按它换算）

| 参数 | 占位符 | 说明 |
|---|---|---|
| 画幅 / 帧率 | `<W>×<H> @ <FPS>` | 默认 `1920×1080 @ 30`；`960/540` 即 `W/2, H/2` |
| 音频 | `<AUDIO>` | 用于测起唱点、鼓点、段落能量 |
| 字幕合成（可选） | `<SUB_COMP>` | 非日语字幕；纯日语 PV 不用 |
| 段落合成 | `<SEC_PREFIX>` | 每个乐段一条 |
| 拼贴面板 | `<PANEL_ID>` | 建议 `P01…Pnn`，与分镜表一一对应 |
| 段落标题（编辑字用） | `<SECTION_TITLE>` / `<NN> // <EN>` | 竖排小字里的"段名 + 编号" |
| 起唱帧 | `<T_SNAP>` | 高潮句首字所在帧，`<T_SNAP> = frame / <FPS>` |
| ES3 检查 | `<ES3_LINT>` | 例 `node tools/check_es3.js <f>.jsx` |

---

## 1. Storyboard & Creative Direction Concepts

### 1.1 Minimalist Living-Sky Pre-Manga Lead-In (No Zoom, No Clutter)
When leading out of a calm sky/character shot into a climax manga explosion:
- **Zero sterile scale-zooms**: Lock the outgoing illustration camera & layer scale at `100%` — never push-zoom the static plate just to add motion.
- **Remove decorative particle/ring clutter**: Disable ambient bokeh particles and geometric vortex rings; preserve pure minimalist Japanese anime sky airiness.
- **3-Layer Spotless Separation + Dual-Pass Turbulent Clouds**:
  - Separate the source illustration cleanly into `(1) SkyOnly`, `(2) WideSeamlessClouds_RGBA`, and `(3) StaticForegroundCharacterRailing_RGBA`.
  - Drive **2-depth parallax horizontal cloud drift** (`+18px/s` distant pale-blue silhouette clouds at `46%` opacity + `+40px/s` foreground pure-white cumulonimbus bank) behind a rock-steady character/railing.
  - Apply **Dual-Pass `ADBE Turbulent Displace`** on the foreground clouds ONLY (never on the character!):
    - *Pass 1 (`CloudMacroRoll`)*: `Amount=26`, `Size=150`, slow diagonal offset + `Evolution = time * 48` (broad organic dome swell).
    - *Pass 2 (`CloudEdgeBillow`)*: `Amount=12`, `Size=44`, `Evolution = time * 88` (lively billowing cauliflower cloud silhouette edges).

### 1.2 "About-to-Become-Manga" Pure Framing Tension Buildup
When full-band instrumentation surges **before** the climax vocal sings its first word, create the sensation of *the real scene straining to split into manga panels without cutting yet*:
- **Measure the exact audio surge & vocal onset** in `<AUDIO>` (RMS / vocal-band envelope) AND inspect the rendered subtitle frame to lock the snap to the **exact `<FPS>` frame of the climax first character** (`<T_SNAP>`）。
- **STRICTLY ZERO ghost-content flicker**: Never flash semi-transparent B&W eyes, puddle ghosts, or preview characters during the drum buildup — keep the buildup **100% pure intensifying graphic framing** over the live sky/clouds:
  1. **Beat 1 (Surge start)**: Dashed white manga drafting blueprint lines (`Trim Paths`) + corner crop crosshairs (`+`).
  2. **Beat 2 (Drum fills)**: Breathing white paper fissures + bold deep-navy ink borders (`#0D1B35`) pulsing tighter in rhythm with the drums.
  3. **Beat 3 (Final 0.5s before vocal)**: Luminous cyan tension slashes (`#38C8FF`, `SCREEN` + subtle `ADBE Glo2`) racing cleanly along the exact midpoints of the inter-panel gaps right up to the cut.
- **No abrupt outer screen-edge white creep**: Do NOT creep a thick white frame inward along the outer screen perimeter if the outer background will remain visible after the cut — it pops/disappears on the seam.

### 1.3 Exact First-Character Snap + `0.0px` Projected Geometry Lock
At the exact climax lyric first character (`t = <T_SNAP>`, frame 0 of the manga comp):
- **Never reset back to full screen** or slide panels in from off-screen after framing tension — snap all panels open **in-place** directly inside the taut pre-manga frames.
- **`0.0px` 3D-to-2D Projection Lock**: Because 3D panels placed at `Z != 0` shrink toward screen center `(W/2, H/2)` by `s = CAM_Z0 / (CAM_Z0 + zDepth)` under the 3D camera, compute every 2D pre-manga polygon directly from the target 3D panel vertices via `projAtCamZ0(verts, zDepth)`.
- **Match ink & fissure thickness per panel**: Set each pre-manga panel's final navy ink stroke width & white fissure width to match its specific target frame (e.g., `6.5px` for hand-inked/acrylic frames, `11px` for a hero stage), and zero `t = 0.00s` position offsets and 3D tilts on the locked panels (`[0, 0]`, `tiltX=0, tiltY=0`).
- **Seamless White-Fissure Carryover**: Place an identical 2D white-fissure layer (`BG_WhiteFissureCarryover`) behind the 3D panels fading `100% → 0%` over `0.00..0.34s` so the white gutters melt smoothly instead of popping off on frame 0.
- **Precomp Duration Guard**: Whenever shifting a cut later to align with a lyric character, always extend BOTH the parent layer's `outPoint` AND the outgoing nested precomp's `.duration` + internal layers' `outPoint` to prevent black frames right before the snap.

### 1.4 Delayed Outer-Background Luminance Halftone-Threshold Dissolve
Right after the panels snap open, do not wipe the outer background abruptly to flat white:
- **Hold (`0.00..0.22s`)**: Keep the exact live drifting sky + clouds outside the panels intact briefly so the cut feels physically anchored to the outgoing scene.
- **Luminance Crystallization (`0.20..0.44s`)**: Crossfade the real outer sky (`Opacity 100→0%`) into a **45° True Euclidean Circle Screen** (`50%` opacity over grayscale sky) + crisp anti-aliased threshold (`ADBE Pro Levels2` `InBlack=0.482, InWhite=0.518`) + cobalt-on-paper duotone tint (`#1492F2` on `#FFFFFF`) composited in **`BlendingMode.MULTIPLY`**.
- **Threshold + Opacity Shrink (`0.22..1.28s`)**: Sweep `ADBE Pro Levels2` (`Output Black: 0.08 → 0.36 → 0.99`, `Gamma: 0.90 → 2.20`) paired with a smooth opacity tail (`92% → 88% → 0%`). Because threshold responds to real scene luminance, **bright white clouds dissolve into `#FFFFFF` paper first**, while deeper blue sky crystallizes into bold cobalt circles → medium dots → fine pinpoints → spotless white paper.
- **Strict Boundary**: Place this dissolve strictly as the **bottom-most 2D backdrop layer** behind all panels — **NEVER** let halftone dots touch characters, clouds inside panels, or eye close-ups.

### 1.5 Mixed-Media Collage Frame Language (Semantic Material Assignment)
Reject monotonous uniform black rectangles on every panel. Mix tactile physical media across panels, assigning each material strictly by **subject semantics** and animating the frames themselves (3D card tilt, trim draws, tape slaps, light sweeps, boiling ink):

| Frame Style (`kind`) | Visual Craft & Frame Animation | Best Subjects / Strict Exclusions |
|---|---|---|
| **`film35` (35mm Cinema Film + Real Film-Stock Filter)** | Charcoal filmstrip rails (`LR` vertical or `TB` bold `34px` horizontal), rounded white sprocket holes on BOTH rails, amber Kodak edge code (`KODAK 5219 35MM` / `KODAK PORTRA 400 // 61A` placed clear of sprockets), warm left-edge light-leak, subtle film grain (`~7%`), slight halation/lift, live `Wave Warp` for water, bold 3D card tilt entry. | **USE ONLY** on environmental/scenic shots (rainy cityscape, golden puddle ripple). **NEVER** put 35mm film mounts or heavy grain on luminous eye close-ups! |
| **`acrylic` (Frosted Translucent Glass Bevel)** | Expanded translucent ice/amber glass backing (`expandPolyPts +17px`, `72–74%` opacity), soft tinted drop shadow, live diagonal `CC Light Sweep` specular rim sheen, `Trim Paths` crisp white inner rim. | Puddles, transparent umbrellas, luminous dawn/emotional eye close-ups. |
| **`ink_tape` (Hand-Inked Overshoot G-Pen + Washi Tape)** | Overshoot ink lines (`18–26px` past corners) with `8fps` (`posterizeTime(8)`) boiling `ADBE Turbulent Displace` + angled semi-translucent cyan washi masking tape slapping onto corners via scale pop. | Graphic close-ups, pure-white B&W manga ink profiles. |
| **`hero` / `pop_plate` (Offset Print-Plate Breakout Stage)** | Morphing parametric polygon (`CTRL_*` sliders), 3D offset cyan/gold print-plate (`Z=+16`), outer floating hairline + architectural L-brackets (`Trim Paths`), animated rim glint racing along perimeter, floating breakout geometric shards & editorial `+` marks. | Primary hero character stages & rhythmic dot accent blocks. |

> 上面提到的 `#0D1B35 / #38C8FF / #1492F2` 与 Kodak 边码都是**示例质感**，换成你自己的色卡与胶片字样时保持"深墨边 + 亮纸面"的对比即可。

### 1.6 Poetic Act-to-Act Bridge & Asset-Style Consistency
- **Eliminate empty white transition voids**: Never leave half the frame bare white during a mid-chorus act switch. Balance an outgoing morphing panel with airy right-side 45° halftone breath (`MULTIPLY`), a translucent glass ribbon, diagonal `Trim Paths` guides, and vertical Japanese editorial typography (e.g., `<SECTION_TITLE>` + `<NN> // <EN>`).
- **High-Res Style-Matched Hero Props**: Never use crude vector clipart or blurry low-res (`38px`) crops for hero transition props (like a raindrop falling from an umbrella tip). Generate/curate a dedicated high-resolution cel-shaded RGBA prop matching the exact anime illustration rendering style, animate physical swell → accelerated drop → concentric ripple triggers that drive the next act's morph.

---

## 2. Animation Physics & Visual Hygiene Rules

1. **Silky Anime Motion Curves (`26 / 82` Standard)**:
   - Use unified anime ease-out (`inInfluence = 82`, `outInfluence = 26`) on parametric sliders (`addSlider`) and sliding blocks (`addStyledSlidingBlock`).
   - **Forbid** extreme `86/86` whiplash curves and desynced ease pairs (`65/65` vs `76/76`) between coupled panels.
   - **C1-Continuous Monotonic 3D Cameras**: Use `setSmoothFlow` auto-bezier on intermediate camera waypoints with `zeroTangents` spatial paths — never brick-wall stop or reverse Z mid-shot. At `t = 0.00s` on a frame-locked cut, set generous initial `outInfluence = 48` so the camera launches smoothly without jerking off the pre-manga ink lines.
2. **Synced 2-Pass Character Panel Breakout (`PASS1 + PASS2`)**:
   - Render breakout characters in two identical layers parented to one `CTRL_Hero` null:
     - `PASS1_InFrame` (`Z = +1`, `TrackMatteType.ALPHA` from panel matte): keeps lower body/calves cleanly occluded behind the bottom panel ink border.
     - `PASS2_DramaticPopOut` (`Z = -7`, above front borders, feathered polygon mask covering upper body/head/flowing coat): creates true 3D foreground breakout.
   - **Zero-Ghosting Rule**: `PASS1` and `PASS2` MUST share **identical `inPoint` and `Opacity` keyframes** (`72% → 100%` over 3 frames `0.00..0.10s` on impact beats). Never delay `PASS2` relative to `PASS1` or heads/coats will ghost!
   - **Bold Hero Presence**: Frame hero cutouts generously (`~122%` scale) so poses command the collage.
3. **In-Frame Animated Slow-Motion Rain**:
   - Generate flowing diagonal anime rain streaks using native `ADBE Fractal Noise` stretched vertically (`Uniform Scaling = 0`, `Scale Width ~7–12`, `Scale Height ~240–360`, `Rotation = 12–14°`, `Overflow = 1 [Clip]`) with animated `Offset Turbulence` (`-0013`), `Complexity` (`-0015`), and `Evolution` (`-0023`), strictly alpha-matted inside panel boundaries.
4. **Full-Bleed Edge-to-Edge Asset Audit (Mandatory)**:
   - Before rendering, verify every panel's polygon bounding box against its source artwork dimensions and any built-in white margins (especially wide eye strips, morphing umbrella wedges, and B&W profiles) — scale/reposition so **zero accidental white gaps** ever leak inside a panel frame.
5. **Warm Dawn Highlight Protection**:
   - On high-key warm/gold climax acts, prevent additive overexposure: restrain comp `ADBE Glo2` (`Threshold = 94`, `Intensity <= 0.08`), do **NOT** stack `CC Light Sweep` over sunlit characters, cap volumetric sunbeam solids at `Opacity <= 14%`, and add subtle highlight-protect `ADBE Pro Levels2` on bright sky/hero plates.
6. **Optional Subtitle Readability Over Bright Paper**:
   - If subtitles are enabled, upgrade layers spanning bright manga-paper sections to `#FFFFFF` fill with `#0A162C` `7px` stroke (`strokeOverFill = false`) and keep `<SUB_COMP>` at `<MASTER_COMP>` Layer `#1`; if disabled for a pure-Japanese PV, leave the bottom frame uncluttered.

---

## 3. Mandatory Verification Gate Before Delivery

Never deliver a manga-collage cut without running ALL four checks and inspecting outputs via `read_file`:
1. **ES3 & Structural Gate**: `<ES3_LINT>` PASS → headless AE build → assert `SAVED OK`, `missingFoot=0`, (if subtitles enabled, Layer `#1 = <SUB_COMP>`) → atomic ASCII `_tmp_*.aep` → `Move-Item -Force` → render `-mfr OFF 100` → confirm `RESIDUAL_PROCS=0`.
2. **`<FPS>` Black-Frame Scan**: Measure top-region mean luma on every single frame across `[T_SNAP - 0.25s, T_SNAP + 0.15s]` to prove **zero black frames** (no un-extended source precomps).
3. **Pixel-Exact RED-Ink Alignment Overlay**: Paint dark ink pixels (`RGB < 55,65,95`) of frame `T_SNAP - 1f` bright red directly over frame `T_SNAP + 0f` to prove **`0.0px` alignment** between pre-manga borders and post-cut panels.
4. **6-Up Close-Up Progression + Full Contact Sheet**: Visually verify: exact first-character subtitle alignment, crisp hero breakout (no ghosting/semi-transparency), outer-sky delayed hold → 45° cobalt dot crystallization → threshold shrink → clean `#FFFFFF` paper, zero white leaks inside panel borders, authentic 35mm sprockets/edge codes, and balanced dawn highlight exposure.

---

## 4. 迁移到新项目（按这个顺序）

1. 填 §0 参数表；把 `960/540/30` 换成你的 `W/2, H/2, <FPS>`。
2. 先在 `<AUDIO>` 上算出高潮句首字的**帧号**，把它写成 `<T_SNAP>`；后面所有 `0.00s` 都相对这个点。
3. 分镜先落"面板编号 `<PANEL_ID>` → 材质（`film35/acrylic/ink_tape/hero`）→ 主体"三列表，再动手建合成。
4. 建 `<SEC_PREFIX>` 里的一条独立漫画合成，`duration` 留 0.5s 余量给 §1.3 的延后保护。
5. 文本层先做"一条乐句一个视觉想法"，字重分级见 `jp-ae-pv-director` §2。
6. 过 §3 四道门，再交回主时间线；主时间线的转场规则交给 `ae-pv-transition-and-pipeline`。

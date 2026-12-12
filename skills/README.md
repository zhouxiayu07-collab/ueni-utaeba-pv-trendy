# 3 个可复用的 PV skill

从本工程（2026-11-26 → 12-12）的 agent 协作对话里提炼出来的三份方法论，已做**通用化处理**：
所有项目专有的路径、合成名、镜号、画幅都被换成占位符 + 一张参数表，换成任何一首歌都能直接用。

| Skill | 解决什么 | 规模 |
|---|---|---|
| [`jp-ae-pv-director`](jp-ae-pv-director/SKILL.md) | 艺术总控：日文字体排版层级、非 PPT 的空间遮挡、3D 景深、Blender 道具、撮影处理 | 85 行 |
| [`ae-pv-transition-and-pipeline`](ae-pv-transition-and-pipeline/SKILL.md) | 转场编排 + 运动曲线匹配 + Blender 桥接 + 无头 ES3/aerender 质检流水线 | 132 行 + [配方](ae-pv-transition-and-pipeline/references/ae-recipes-and-pitfalls.md) 204 行 |
| [`ae-manga-collage-pv`](ae-manga-collage-pv/SKILL.md) | 混合媒介漫画拼贴高潮段：前漫画张力、快门对齐、半调阈值溶解、材质框语言 | 137 行 + [配方](ae-manga-collage-pv/references/es3-recipes-and-checklist.md) 153 行 |

## 怎么用

每个目录都是一个标准 skill：`SKILL.md`（YAML frontmatter + 正文）+ 可选 `references/`。
把它整个目录拷进你的 agent 技能目录即可，例如：

```
# 通用 / DSH / WorkBuddy
<workspace>/.agents/skills/
# Claude Code
~/.claude/skills/
```

然后按这个顺序用：

1. `jp-ae-pv-director` —— 先定整片的美术方向、字体层级、调色脚本
2. `ae-pv-transition-and-pipeline` —— 再接转场、相机、Blender 素材、无头构建闭环
3. `ae-manga-collage-pv` —— 最后做高潮段的漫画拼贴

## 关键设计：参数表

每份 `SKILL.md` 开头都有一个 `## 0. 参数表`：

| 占位符 | 含义 |
|---|---|
| `<W>×<H>` / `<FPS>` | 画幅与帧率 |
| `<MASTER_COMP>` / `<SUB_COMP>` | 主合成 / 字幕合成 |
| `<SEC_PREFIX>` / `<TR_PREFIX>` | 段落合成前缀 / 转场层前缀 |
| `<SHOT_ID>` / `<PANEL_ID>` | 镜号 / 拼贴面板编号 |
| `<T_SNAP>` | 对齐到首字的那一帧 |
| `<AUDIO>` / `<ES3_LINT>` | 音频文件 / ES3 检查命令 |

先填表，再照做。文中的具体数字（`2666.67`、`0.482`、`280px` 等）都是 `1920×1080` 下的实测值，
换画幅时按 `W / 1920` 等比换算，或按文中公式重算。

## 来源与可信度

- 全部来自真实构建：`127` 个 AE effect matchName、相机换算、缓动参数、质检脚本都跑过并通过
- 每条注意事项均对应一次实际故障（例如 `-noui` 在 AE 2024 上会静默空跑、`ADBE Glo2` 阈值是 `0..255` 不是百分比）
- 不含：本工程的素材、歌词、绝对路径、任何个人信息

## 许可

MIT（与 [`tools/`](../tools/) 一致）。可自由修改与再分发；无回馈义务，但请勿声称本方法论为你独立推导。

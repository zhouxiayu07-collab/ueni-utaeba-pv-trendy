# 雨にうたえば_TrendyPV_Full —— 技术演示版

一个**原生 After Effects 工程**（图层、表达式、遮罩、3D 相机均为 AE 对象，非代码渲染出的视频）
搭建的日文歌词 PV：**203 个合成 / 3519 个图层 / 284.5 秒**。
画面素材由 Blender 与 ComfyUI 生成。工程搭建、渲染与质量验证均由 AI agent **编写并执行脚本**完成
——不通过 AE 图形界面逐层点击，而是用 ExtendScript（JSX）与 Python 调用无头 `AfterFX.exe`、
`aerender.exe` 与 Blender 命令行，再用逐帧抽取 + 逐像素比对判定结果。方法论沉淀为
[`skills/`](skills/README.md) 里的 3 个可复用 skill。

> ⚠️ **版权处理**：歌词文本全部替换为 `LYRIC nnn` 占位符（图层名 / 标记 / 注释同步处理），
> 音轨替换为等长静音。仓库内**不含**歌曲音频与歌词，与权利人无隶属关系、也未获授权 ——
> 这是非商业技术演示，详见 [NOTICE.md](NOTICE.md)。

---

## 这是什么

| 项 | 值 |
|---|---|
| 工程文件 | `project/雨にうたえば_TrendyPV_Full_share.aep`（65.9 MB，AE 2024 及以上） |
| 规格 | 1920×1080 / 30 fps / 284.5 秒（8535 帧），主合成 `PV_Master_Full` |
| 规模 | 203 合成 · 3519 图层 · 532 文本层 · 785 素材条目（206 文件型 + 579 纯色占位） |
| 素材 | 从主工程**逐字节克隆**，未转码、未压缩、未改色深 |
| 构建方式 | AI agent 编写并执行 ExtendScript / Python 脚本：无头 `AfterFX.exe -m -r` 构建工程、`aerender.exe -mfr OFF 100` 抽帧、PIL 逐像素比对；不通过图形界面手工操作 |
| 保真度 | 全片每 2.5 秒抽一帧（114 帧）逐像素比对：**113 帧完全一致，0 帧真实差异** |
| 体积 | 仓库 540 MB（**不用 Git LFS**，最大单文件 76.7 MB）；3.1 GB 大序列走 Release |
| 来源 | 从主工程 `pv-ae-v2/…Full.aep` 复制并精简，**原工程与原始素材未作任何修改** |

## 快速开始

1. 克隆整个仓库（**不要只下 `.aep`**）。
2. 从 [**Releases · v1.0.0**](https://github.com/zhouxiayu07-collab/ueni-utaeba-pv-trendy/releases/tag/v1.0.0) 下载两个 zip，解压到仓库根目录（见下）。
3. 双击 `.aep`。

**素材路径**：AE 存的是绝对路径，但打开时会在工程目录附近按文件名搜索。只要 `footage/`
与 `project/` **同级**，整包搬到别的盘也能自动接回（实测：把原素材目录改名后打开副本，
206 个素材全部找到，0 丢失）。

仍有彩条 → AE 里 `File > Scripts > Run Script File…` 选 [`tools/relink_footage.jsx`](tools/relink_footage.jsx)，
它按 `footage/` 相对路径重接并报告成功/失败/无需改动数量（只改工程引用，不动素材文件）。

### 字体（缺失时会回退为默认字体并改变排版）

532 个文本层用到 16 款字体：

`ShipporiMincho`（Medium/Bold）· `YuMincho`（Demibold）· `YuMin`（Demibold）· `YuGothic`（Bold）·
`DelaGothicOne` · `DotGothic16` · `ZenMaruGothic`（Bold）· `SourceHanSansCN`（Light/Normal/Medium/Bold/Heavy）·
`UDDigiKyokashoN` · `Consolas`（Bold）· `Arial`

除 `SourceHanSansCN`（开源）、`Arial`/`Consolas`（系统自带）外，其余为 Adobe Fonts / 森泽等商业字体，需自行授权。

## 目录

```
github_share/
├─ project/      .aep 工程（用这个打开）
├─ footage/      素材克隆（457 个文件，600 MB）
├─ tools/        relink_footage.jsx —— 换路径后重接素材
├─ skills/       3 个通用化 PV skill（58 KB）
├─ docs/         迭代过程 / 需求原话 / 分享复盘
└─ README.md · NOTICE.md · LICENSE · LICENSE-ARTWORK
```

## 大序列在 Release（3.1 GB，不进仓库）

AE 按“序列”引用 PNG，帧数少一帧时长就变，所以这两组必须整组提供：

| Release 附件 | 大小 | 对应目录（解压后即为仓库相对路径） |
|---|---|---|
| [`plan1_cloudbreak_rgba.zip`](https://github.com/zhouxiayu07-collab/ueni-utaeba-pv-trendy/releases/download/v1.0.0/plan1_cloudbreak_rgba.zip) | 1905 MB | `footage/blender_bridge_renders/plan1_cloudbreak_rgba/`（690 帧） |
| [`interlude_231_ext_rgba.zip`](https://github.com/zhouxiayu07-collab/ueni-utaeba-pv-trendy/releases/download/v1.0.0/interlude_231_ext_rgba.zip) | 1269 MB | `footage/blender_bridge_renders/interlude_231_ext_rgba/`（675 帧） |

**没解压前**：只有这 2 个序列会显示丢失，其余 204 个文件型素材正常。两者都在 GitHub 单个附件 2 GB 上限内。

## 文档与 skill

| 路径 | 内容 |
|---|---|
| [`docs/iteration-history.md`](docs/iteration-history.md) | 17 天完整迭代过程：时间线、七条版本编号线、返工热点、技术坑；**§8 是分享版精简记录**（精简范围与保留依据、保真验证、发布拆分） |
| [`docs/user-quotes.md`](docs/user-quotes.md) | 8 个会话 / 634 条需求原话（已脱敏） |
| [`docs/share-retrospective.md`](docs/share-retrospective.md) | 分享包的实施复盘：清理脚本、114 帧比对执行细节 |
| [`skills/`](skills/README.md) | 3 个通用化 skill：`jp-ae-pv-director` · `ae-pv-transition-and-pipeline` · `ae-manga-collage-pv` |

## 许可

| 部分 | 许可 |
|---|---|
| `tools/` 脚本、`skills/` 方法论 | MIT（[LICENSE](LICENSE)） |
| `.aep` 工程、自制画面、`docs/` | CC BY-NC-SA 4.0（[LICENSE-ARTWORK](LICENSE-ARTWORK)） |
| 第三方素材、字体、插件 | 见 [NOTICE.md](NOTICE.md) |

概括而言：代码可自由使用；画面素材须署名且不得商用。原曲与本仓库无关，亦未包含在内。

**English TL;DR** — A shareable, self-contained copy of a Japanese lyric PV built in
After Effects (203 comps / 3,519 layers / 532 text layers, 1920×1080, 284.5 s), made with
an AI-art + Blender + AE pipeline. Lyric text is replaced with `LYRIC nnn` tokens and audio
is a silent placeholder of equal length, so neither the song nor its lyrics are included.
Non-commercial technical demo, not affiliated with or licensed by the rights holders.
Code is MIT; artwork is CC BY-NC-SA 4.0.

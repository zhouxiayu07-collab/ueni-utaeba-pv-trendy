# 雨にうたえば_TrendyPV_Full —— 可分享精简版

从主工程 `pv-ae-v2/雨にうたえば_TrendyPV_Full.aep` **复制**出来的分享版本：

- 原工程**一个字节都没有改动**（所有操作都在副本上完成）。
- 素材全部是**克隆件**，工程里的引用全部指向克隆件，不再指向原素材。
- 删掉了大量**关闭显示（眼睛）的图层**与**未被引用的素材**，工程从 **78.9 MB → 65.9 MB**。

> ⚠️ **版权处理**：工程内的歌词文本已全部替换为 `LYRIC nnn` 占位符，图层名 / 标记 / 注释里的歌词同样处理，音轨替换为等长静音文件。
> 仓库内不包含歌曲音频与歌词，与权利人无隶属关系，也未获得其授权 —— 本仓库为非商业技术演示，详见 [NOTICE.md](NOTICE.md)。

---

**English TL;DR** — A shareable, self-contained copy of a Japanese lyric-PV
project built in After Effects (203 comps / 3,519 layers / 532 text layers,
1920×1080, 284.5 s). It demonstrates an AI-art + Blender + AE pipeline and a
verification method that proves the trimmed copy renders pixel-identically
(113/114 frames identical). Music and lyrics are **not** included — audio is a
silent placeholder of equal length, lyric text is replaced with `LYRIC nnn`
tokens. Non-commercial technical demo, not affiliated with or licensed by the
rights holders. Code is MIT; project artwork is CC BY-NC-SA 4.0. See
[NOTICE.md](NOTICE.md).

---

## 目录

- [1. 目录结构](#1-目录结构)
- [2. 打开方式](#2-打开方式)
- [3. 需要安装的字体（16 个）](#3-需要安装的字体16-个)
- [4. 这个版本删了什么](#4-这个版本删了什么)
- [5. 只是搬运，没有重新编码](#5-只是搬运没有重新编码)
- [6. 怎么验证的（可复现）](#6-怎么验证的可复现)
- [7. 仓库怎么发](#7-仓库怎么发)
- [8. 版权提示](#8-版权提示)
- [9. 已知事项](#9-已知事项)
- [10. 文档](#10-文档)
- [11. 许可证](#11-许可证)

## 1. 目录结构


```
github_share/
├─ project/
│  └─ 雨にうたえば_TrendyPV_Full_share.aep     ← 用这个打开
├─ footage/                                    ← 素材克隆（1822 个文件，3.69 GB）
│  ├─ assets/
│  ├─ blender_bridge_renders/
│  ├─ review_used_assets/
│  └─ external/                                ← 原工程之外引用的素材
└─ tools/
   └─ relink_footage.jsx                       ← 换电脑/换路径后重新接素材
```

工程尺寸：1920×1080，**30 fps**，总长 **284.5 秒（8535 帧）**，合成 `PV_Master_Full`。

---

## 2. 打开方式


1. 把整个 `github_share/` 目录下载/克隆到本地（不要只下 `.aep`）。
2. 双击 `project/雨にうたえば_TrendyPV_Full_share.aep`（AE 2024 及以上）。

**关于素材路径**：AE 存的是绝对路径，但打开工程时它会按文件名在工程目录附近搜索。
只要 `footage/` 保持与 `project/` **同级**，即使整个目录被搬到别的盘/别的位置，
AE 也会自动接回（实测：把原素材目录改名后打开副本，206 个素材全部自动找到，0 丢失）。

如果仍有素材显示为彩条/丢失，再手动兜底：

在 AE 里 `File > Scripts > Run Script File…` → 选 `tools/relink_footage.jsx`。
它会把所有文件型素材按 `footage/` 内的相对路径接回去，并弹窗报告成功/失败/无需改动的数量。
（只改当前工程的引用，不动任何素材文件。）

---

## 3. 需要安装的字体（16 个）


字幕与标题共 **532 个文本图层**，缺字体会回退成默认字体、排版会跑偏：

| 字体 | 字重 |
|---|---|
| ShipporiMincho | Medium / Bold |
| YuMincho | Demibold |
| YuMin | Demibold |
| YuGothic | Bold |
| DelaGothicOne | Regular |
| DotGothic16 | Regular |
| ZenMaruGothic | Bold |
| SourceHanSansCN（思源黑体） | Light / Normal / Medium / Bold / Heavy |
| UDDigiKyokashoN | Regular |
| Consolas | Bold |
| Arial | Regular |

除 `SourceHanSansCN`（开源）、`Arial`/`Consolas`（系统自带）外，其余为 Adobe Fonts / 森泽等商业字体，需自行授权。

---

## 4. 这个版本删了什么


| 项目 | 数量 |
|---|---|
| 删除的隐藏图层 | **330** |
| 清理的未引用素材 | **1530** |
| 保留的素材条目 | 785（其中文件型 206、纯色/占位 579） |
| 剩余图层 | 3519（原 3849） |
| 剩余合成 | 203（未变） |
| 丢失素材 | **0** |

删除时按下列规则**强制保留**（因为这些图层虽然关着眼睛，删了画面就会变）：

| 保留原因 | 数量 | 说明 |
|---|---|---|
| 轨道遮罩源（Track Matte） | 179 | 被下面图层当遮罩用，删了会露底 |
| 父级（Parent） | 33 | 可见图层的父对象，删了位置/旋转会错 |
| 带音频 | 21 | 静音但仍有音频数据 |
| 名字被表达式引用 | 5 | 表达式里有这个图层名 |
| 被效果按图层索引引用 | 11 | 如 Trapcode Particular 的 Floor Layer / Obscuration Layer |
| 整个合成跳过 | 2 个合成 | 见下 |

### 两个被整体跳过的合成


- `SEC_12_Outro`（片尾，22 个候选层）
- `COMP_MG_LineSpace_DropletStage`（水滴舞台，1 个候选层）

原因：在这两个合成里删除任何一个隐藏层，渲染结果的像素就会变化
（`SEC_12_Outro` 是全画面亚像素级差异，`DropletStage` 是 Particular 粒子地上的高光点数量变化）。
机制没有完全查清（已排除轨道遮罩、父级、表达式、图层索引引用、图层数量依赖），
所以按**防御优先**原则整体不删——宁可少删，不改变画面。

> 因此交付工程里仍有 **283 个隐藏图层**（69 个合成内含），全部属于上表的“强制保留”类别。

---

## 5. 只是搬运，没有重新编码


`footage/` 是**逐字节复制**，所有 PNG / MP4 / WAV 的原始数据与主工程引用的完全一致，
没有转码、没有压缩、没有改色深。

参考：被引用文件的字节数是 **472.4 MB**，但目录占 **3.69 GB**——因为 7 组 PNG 序列必须整组复制
（AE 按“序列”引用，帧数少一帧时长就变）。两组最大的序列：

| 序列 | 帧数 | 体积 |
|---|---|---|
| `blender_bridge_renders/plan1_cloudbreak_rgba` | 690 | 1905 MB |
| `blender_bridge_renders/interlude_231_ext_rgba` | 675 | 1269 MB |

其余全部素材合计约 600 MB（457 个文件）。按目录：

| 目录 | 文件数 | 体积 |
|---|---|---|
| `footage/blender_bridge_renders/` | 1499 | 3347 MB（其中两组大序列 3174 MB） |
| `footage/assets/` | 320 | 422 MB |
| `footage/review_used_assets/` | 2 | 3.8 MB |
| `footage/external/` | 1 | 0.9 MB |

---

## 6. 怎么验证的（可复现）


不是“看起来一样”，是**逐像素比对**：

1. 以原工程为基准，在整条时间线上**每 2.5 秒渲染一帧**（半分辨率 TIFF，共 114 帧）。
2. 精简版同样渲染 114 帧，逐帧计算最大通道差与差异像素比例。
3. 同时做**对照组**：同一个工程连续渲染两次，量化 AE 自身的不确定性
   （Trapcode Particular 的粒子渲染不保证逐像素一致，实测有 30 帧存在 ≤7 的细微差异）。
4. 判定标准：实验组差异 > 对照组差异 + 20 且 > 20 才算“改坏”。

结果：**114 帧中 113 帧完全一致，0 帧真实差异**。
唯一 1 帧（t=55.0s）差异出现在画面**最右侧一列像素**（x=959，23 行，maxdiff 20），
是图层超出画面边界时的边缘取样细节，成片不可见。

---

## 7. 仓库怎么发


3.69 GB 超过 GitHub 的限制（单文件 100 MB、免费 LFS 仅 1 GB 存储 + 1 GB/月流量，
一次 clone 就会耗尽流量），所以拆成两部分：

### 7.1 仓库里放什么（约 666 MB）


- `project/*.aep`（65.9 MB）
- `footage/` 其余全部素材（457 个文件，600 MB），最大单文件 76.7 MB
- `tools/`、`README.md`

**不使用 Git LFS**（`.gitattributes` 里已说明），普通 `git` 即可，clone 无流量限制。

### 7.2 Release 附件（两组大序列，3174 MB）


已在 `_release/` 生成（**不进仓库**，`_release/` 已加入 `.gitignore`）：

| 附件 | 大小 | 对应的素材目录 |
|---|---|---|
| `plan1_cloudbreak_rgba.zip` | 1905 MB | `footage/blender_bridge_renders/plan1_cloudbreak_rgba/`（690 帧） |
| `interlude_231_ext_rgba.zip` | 1269 MB | `footage/blender_bridge_renders/interlude_231_ext_rgba/`（675 帧） |

两者都在 GitHub Release 单个附件 2 GB 的上限内。zip 内的路径就是**仓库相对路径**
（`footage/blender_bridge_renders/...`），解压到仓库根目录即可复原。

**使用者流程**：clone 仓库 → 从 Release 下载两个 zip → 解压到仓库根目录 → 打开工程。
没解压前，这 **2 个序列素材**（`interlude_[0001-0675].png`、`PLAN1_ViaductCloudbreak_690f_RGBA`）会显示为丢失，其余 204 个文件型素材正常。

### 7.3 上传步骤


```bash
cd D:\ae\github_share
git remote add origin <你的仓库地址>
git push -u origin main

# 然后在 GitHub 网页端 Releases -> Draft a new release

# 上传 _release/ 里的两个 zip

```

> 本地已经 `git init` 并完成首次提交；`git config user.*` 用的是占位身份，
> 上传前请改成你自己的（`git config user.name "…"` / `git config user.email "…"`）。

---

## 8. 版权提示

原曲《雨にうたえば》的**音乐与歌词著作权归原作者及权利方所有**，本仓库与权利人无隶属关系，
也未获得其授权。仓库以**非商业技术演示**为目的公开：音轨是等长静音占位，歌词全部替换为
`LYRIC nnn`，因此仓库内不存在可还原的音频或歌词。

画面素材按来源分三类，逐件见 [NOTICE.md](NOTICE.md) §2：本项目自制（原画、线稿、Blender 渲染、
`tools/`、`docs/`）、ComfyUI 生成、以及工程自身的合成产物。**字体与第三方插件不在仓库内**，
需自行安装并遵守其许可；再分发本工程时请自行核对这几类授权。

工程代码以 MIT 授权，美术部分以 CC BY-NC-SA 4.0 授权（见 [LICENSE](LICENSE)、
[LICENSE-ARTWORK](LICENSE-ARTWORK)）——后者禁止商业使用，并要求署名、以同样方式共享。

---

## 9. 已知事项


- `_work/` 是构建与验证的中间产物（含原始工程副本、各阶段快照、逐帧比对用的 TIFF），
  已在 `.gitignore` 中排除，**不随仓库发布**。

- 原工程目录 `pv-ae-v2/` 与全部原始素材均未被修改（只读取过）。
- 提交前清理了工程里继承自主工程的一条**渲染队列记录**（原输出路径指向本机桌面），
  并重新核验：`206` 条素材引用全部指向仓库内 `footage/`，缺失 `0`，工程内不含任何个人绝对路径。
  该操作不涉及任何图层/参数，逐像素比对结论（§6）不受影响。

- **歌曲音频与歌词均不在仓库内**：音轨为 `footage/assets/audio/silence_296s.wav`
  （与原件等长的静音占位，296.87 秒）；532 个文本层、633 个图层名、119 条标记、
  48 条图层注释、6 个合成名里的歌词全部替换为 `LYRIC nnn`，字体与排版动画完整保留。

- **补白区残留已清理**：文件补白区有 95 处旧字符串残留，已等长覆写为 `Ｘ`，
  用 `strings` 扫描也读不到歌词。结构核验：203 合成 / 3519 图层 / 532 文本层，0 处误伤。

---

## 10. 文档


仓库同时带上这个项目的过程记录，方便接手的人理解"为什么长成这样"：

| 文件 | 内容 |
|---|---|
| [`docs/README.md`](docs/README.md) | 三份文档的导读：先读哪份、按什么顺序读 |
| `docs/iteration-history.md` | 17 天完整迭代过程：时间线、阶段拆解、七条版本编号线、返工热点、技术坑、工程健康变化、素材与快照附录 |
| `docs/user-quotes.md` | 本工作区 8 个会话 / 634 条需求原话（按会话归档，带 step 号；已脱敏、已去掉情绪化反问） |
| `docs/share-retrospective.md` | 本次分享包是怎么造的：克隆策略、隐藏层清理规则、114 帧逐像素比对、发布拆分 |

> 文档中的系统路径统一写作 `%USERPROFILE%`，外链已去掉追踪参数。

## 11. 许可证

| 部分 | 许可 | 文件 |
|---|---|---|
| `tools/` 下的脚本 | MIT | [LICENSE](LICENSE) |
| `.aep` 工程、自制渲染与合成图、文档 | CC BY-NC-SA 4.0 | [LICENSE-ARTWORK](LICENSE-ARTWORK) |
| 第三方素材 | 见声明 | [NOTICE.md](NOTICE.md) |

简言之：**代码随便用，画面署名且不可商用**。原曲与本仓库无关，也未包含在内。

# 雨にうたえば_TrendyPV_Full —— 项目总体迭代过程


> **文档范围**：从 2026-11-26 第一版工程到 2026-12-12 分享版，17 天（含 14 个有构建记录的工作日）的完整建造史。
> **本文不是回忆**，是从工程的三个"物理账本"反推出来的：
>
> | 账本 | 数量 | 能证明什么 |
> |---|---|---|
> | `backups\*.aep` 工程快照 | **64 个**（23.1 MB → 75.3 MB） | 每次大改前的时间点与体积 |
> | `jsx\*.jsx` 构建脚本 | **198 个**（11-26 → 12-09） | 每个改动叫什么、何时做的 |
> | `out\*_tmp_*_日志\` 落盘目录 | **57 个**（11-28 → 12-11） | 12-10/11 那批没有进 `jsx\` 的版本 |
>
> 另有 `assets\v*_*` **38 个素材版本目录**、`out\_build_*.txt` **28 份构建日志**、
> `分享整理\3_文档MD\` **11 个日期 / 16 组文档**（分镜、美术方向、QA、结构审查、清理审计、5 份交接、V17 修改单）。

---

## 目录

- [1. 十七天一览](#1-十七天一览)
- [1.5 你的要求 → 对应改动（按时间）](#15-你的要求--对应改动按时间)
- [1.6 远程执行的记录（12-09 → 12-11，工作区里看不到的那部分）](#16-远程执行的记录12-09--12-11工作区里看不到的那部分)
- [1.7 与 Blender / ComfyUI 的协作过程](#17-与-blender--comfyui-的协作过程)
- [1.8 Antigravity 会话记录（你的原话，共 634 条）](#18-antigravity-会话记录你的原话共-634-条)
- [2. 八个阶段](#2-八个阶段)
- [3. 版本账本：七条并行的编号线](#3-版本账本七条并行的编号线)
- [4. 返工热点分布](#4-返工热点分布)
- [5. 反复出现的六类技术坑](#5-反复出现的六类技术坑)
- [6. 流程本身的演化](#6-流程本身的演化)
- [7. 工程健康的纵向变化](#7-工程健康的纵向变化)
- [8. 分享版精简的范围与保留依据](#8-分享版精简的范围与保留依据)
- [附录 A：素材版本目录（38 个，按时间）](#附录-a素材版本目录38-个按时间)
- [附录 B：64 个工程快照（节选，完整列表见 `backups\`）](#附录-b64-个工程快照节选完整列表见-backups)

## 1. 十七天一览


| 日期 | 脚本数 | 快照数 | 版本标记 | 这一天干了什么 |
|---|---|---|---|---|
| 11-26 | 2 | 1 | `build_pv_v2` / `build_pv_full` | 从 Remotion 原型转入 AE，铺出全片骨架（23.1 MB） |
| 11-27 | 6 | 8 | v4 导演版 | 用户风格升级、F004/F020 单镜重修、虹膜 MG、玻璃碎裂 |
| 11-28 | 25 | 11 | **v5 → v12** | 一天十次推进：形状转场 → 场景耦合 → 大地标题字效 → 清素材 → 局部复审 |
| 11-29 | 7 | 2 | v13 / v14 | F050 大字物理曲线、3D Line-Space 原生 demo、音画同步与锁脚 |
| 11-30 | 45 | 6 | **v15 / v16** | 甩镜、精选转场、**Blender 桥接**（SEC_10 + 231 幕 v1–v8）、删 F049、修中文层 |
| 12-01 | 15 | 1 | v16 收尾 | 尾声 plan1 高云、地标水墨形变、水滴涟漪转场、全局审计、移交参考工程 |
| 12-02 | 31 | 4 | **大升级 v2** | 三幕整体重构、15 镜 anima 重绘、一镜到底 v9–v16、字幕调色、吉他 Solo、F058/F061 |
| 12-03 | 30 | 7 | 分镜级 | SEC_11 + 全局转场、Chain A 3D、TR2 泡沫、F021 口型、F041 P3R、F043/F044、邮筒段、瞳孔俯冲 |
| 12-04 | 9 | 4 | Chain C / 漫画 | 夜→晨 + 碎片追逐、Bridge v2/v3、F021–F022 音波、原生半调 demo、终副歌漫画三幕 |
| 12-05 | 5 | 1 | **漫画 v27→v40** | 终章漫画连做 5 版（v27/v28/v29/v30/v40）；同日建立 `AGENTS.md`、结构审查、磁盘清理审计 |
| 12-06 | 5 | 1 | batch1 / batch2 | 残余粒子与接缝修复（Particular ×4、66s 转场、132.67s 碎裂）；0–43s 重建开始 |
| 12-07 | 4 | 3 | batch2 | R5 水下 + 89 帧 Blender 日记本、F027/F028 云破、F033/F034 3D 一镜到底 |
| 12-08 | 8 | 1 | Solo v15–v18 | 清脏调色合入；吉他 Solo 四版（Tokyo 实拍）**被用户判否** |
| 12-09 | 6 + 33 远程 | 5 | v20 / v21 + filmribbon **v1–v10** | 去黑边、修 172.40s 黑屏、SOLO/BRIDGE 拆为独立合成；22:09 起连夜做尾声胶片条 10 版 |
| 12-10 | 93 + 12 改 远程 | 5 | **filmribbon v11–v16 + outro v1–v10** | 胶片条收口（v11–v16）、尾声后段 10 版、尾段精剪到 **284s**、心脏→邮筒 v1/v2、Solo v21、v22/v23 |
| 12-11 | 49 + 17 改 远程 | 4 | **bridge v25–v32（8 版）+ 收口 v1–v10** | Bridge 8 版、字幕审计 + 收口 10 版、最后 `promote_v10_and_render_final`（75.3 MB） |
| 12-12 | — | — | 分享版 | 克隆素材 + 删隐藏层 + 逐像素验证（75.3 → 66 MB） |

> **12-09 起改用远程执行**（`mcp-hand` 中继把脚本写进 `D:\ae\tmp\`，再由本地 daemon 跑 AE），
> 所以那三天的脚本数取自远程审计日志（`.hand\audit\2026-12-1*.jsonl` 的 `fs_write` 事件），
> 与 `jsx\` 口径并列，不是估算——明细见 §1.6。
>
> 本地 `jsx\` 只覆盖 11-26 → 12-09；12-10/11 的脚本**全部**在 `D:\ae\tmp\`，工作区里看不到，
> 这也是 `out\` 下那 57 个落盘目录能对上、脚本却对不上的原因。

**迭代强度**：本地 198 个脚本 + 远程 175 次写入（161 个唯一脚本）＝ **359 个脚本**；64 次快照 / 17 天 ≈ **每天 4 次存档**；
最猛的是 11-30（45 脚本）、11-28（25 脚本 + 11 快照）、12-11（单日 15 个落盘版本）。

---

## 1.5 你的要求 → 对应改动（按时间）


> 只收文档里明确写了"用户提出 / 拍板 / 判否"的条目。
> 时间戳取**这条要求真正落到工程里的那一次落盘**（脚本或备份），不是对话时间；
> 措辞原先是从 16 组 md 与脚本名反推的——但**对话原话仍保存在本地**，已从 Antigravity
> 会话库里逐条提取出来，见 §1.8；两者对得上的以 §1.8 的原文为准。

| 时间 | 你的要求 | 落到哪里 | 结果 |
|---|---|---|---|
| 11-26（v2.1 规范） | 人物**零抖动**：`two_koma_bounce`/`hair_wind_wave`/`char_walk_bob`/`lineart_boil`/`slam_recoil`/`posterizeFps`/`Turbulent Displace`/`Wave Warp`/相机 `wiggle` 全部剔除，人物只走平滑 Bezier 位移·缩放·旋转 | `ART_DIRECTION.md` §0 立为 `#40 Standing Rule`；`build_pv_v2`(17:58) 起执行 | 动能全部转移到排版/特效/转场 |
| 11-26 | 半身/特写构图 + 底边出血 ≥1085px；S28 倒立改**顶边**出血 | 同上（`focus: bust/face`、`scale 1.28–2.05`、`bleedEdge`） | 不再出现腰部/靴子悬空截断 |
| 11-26 | 歌词 165–560px、汉字 418–560px；长句用 2 列竖排；歌词比人声**提前 0.15s**，按 146.94 BPM 卡点 | 同上（`beatSec = 0.408337`；`転451/過418/伝444/雨550/感560/照520`） | 字号与卡点基准沿用到最后 |
| 11-27 00:24 | 整体风格再"像你"一点 | `upgrade_user_style` → v4 导演版 | — |
| 11-27 10:08 / 15:47 | 只改 F004 / 只改 F020；虹膜 MG 重做 | `update_f004_only`、`update_f020_only`、`upgrade_iris_mg` | 单镜返工成为常规操作 |
| 11-28 22:45–23:52 | 在局部复审工程里**亲手改了 F050 走步、F052 换角**，要保留你的改动再打补丁 | `probe_v12_user_edit`、`patch_v12_f050_walk_step`、`patch_v12_recast_F052`、`patch_v12_edge_locked_matte` | 用户改动不被覆盖 |
| 11-30 21:01 | 删掉 F049、修中文字幕层 | `patch_main_pv_remove_f049_and_fix_zh` | F049 移除、字幕对齐 |
| 12-02 19:11–21:06 | 一次提 7 项：A 字幕调色 / B 吉他 Solo / C F058 巅峰 / D F023 冰冻坠落 / E F061 金色 / F 字幕配色模板 / G 修 Solo 与字幕 | `upg_A` … `upg_G`（7 个脚本，1 小时内） | 全部落地 |
| 12-05 00:30 | 漫画终章要更"戏剧性弹出" | `fc_manga_v28_dramatic_popout` → `v40_mixedmedia` | 终副歌定稿 |
| 12-06 16:31 | 反馈三处穿帮：66.33s 接缝透底、132.67s 碎裂露白、粒子残留 | `_fix_batch1_residuals` | 4 处修复 |
| 12-06 19:03 | POV 段用你抽卡提供的雨夜街道图重做；**不切斑马线**，继续原街景向下俯冲 | `_build_batch2_0_43s` | F001/F009/F011 重建 |
| 12-07 22:45 | 人物素材**只保留** `hero_01_reach_clean.png`；尾奏文字只留两行 | `_build_f033_f034_3d_onetake` 及后续 | 一致执行 |
| 12-08 15:38 后 | 对照《群青》《秒針を噛む》判定 V3 **未达标、全部放弃**（列 4 条短板） | 17:29 起换实拍：`solo_bridge_v15_tokyo` → `v18_final` | Solo 路线重来 |
| 12-09 12:41 / 19:44 | 去黑边；排版修整（字距/字号/遮挡） | `pre_unblack_20261209`、`pre_typo_layout_20261209` | — |
| 12-10 13:36 | 拍板**方案 A**：剪掉 ~283s 后静音尾巴，3–4s 指数淡出（当时估 286.5s） | `apply_tail_trim_284s.jsx` + `pre_tailtrim_20261210` | 实际收到 **284.5s** |
| 12-10 18:57 | 心脏不要液柱转场，改成**心脏撑开露出邮筒**，交界加边缘光 | `pre_postbox_heart_v2` | 心脏→邮筒 |
| 12-10（V17 修改单） | 6 类：换掉未安装字体、`何度も覗くような` 提亮加大、F034 三行与心脏重排、白场副字幕单独设、段落头卡移到边栏、两套边框收束 | 12-09 排版 + 12-10/11 各版 | 部分落地（边框、头卡仍待办） |
| 12-11 11:13–14:27 | Bridge 用**巨型「雨」字开窗** + 竖排「虹がかかるまでの」 | `bridge v25` → `v32_final` | v32 定稿 |
| 12-11 17:38–18:56 | 字幕批量优化（水下 / 转场 / 平滑 / 干净 / 艺术字） | `sub_opt v2` → `v6` | 5 版 |
| **12-12 10:36** | 需求.pdf 五条（副本 / 克隆重链 / 删隐藏 / 输出目录 / 守 AGENTS）+ 两条会话追加（README、gitignore） | `s1` → `s18` | 65.9 MB 分享包 |

**你的介入方式可归为两类**：

1. **"改哪一镜"**——11-27 起按镜号返工、12-06 报穿帮、12-07 指定素材，都是点状修正；
2. **"否决路线"**——12-08 判否 Solo、12-10 拍板方案 A、V17 禁用糊圈/硬圆边/外圈压暗，都是整段推翻重来。

第二类对工程形态影响大得多：**每次否决都会留下一整批"不再显示但仍在工程里"的层**，
这正是本次"删隐藏层有风险、只能删 330 个"的根源。

---

## 1.6 远程执行的记录（12-09 → 12-11，工作区里看不到的那部分）


12-09 起，远程通道成了主力：脚本不再写进 `pv-ae-v2\jsx\`，而是由 `mcp-hand` 中继
（MCP over Cloudflare Worker）写进 `D:\ae\tmp\`，再由本地 daemon 调 AE 跑。
本地 `jsx\` 当天只剩 6 个脚本（最后一个 `_build_bridge_v21`，18:57），
而远程同一天有 33 次写入，分布在 00、16、17、21、22、23 点。

记录不在 `D:\ae`，在：

`%USERPROFILE%\Documents\deepseek-harness\default-workspace\mcp-hand\.hand\`

| 文件 | 内容 |
|---|---|
| `audit\2026-12-{09,10,11}.jsonl` | 每次工具调用的时间戳、工具名、目标路径、字节数 |
| `snapshots\*` | 每个脚本的原件，文件名前缀是 epoch 毫秒 |
| `history.json` | 会话历史（144 KB） |
| `daemon.log` | 中继连接日志（只剩断线重连，无业务内容） |

### 三天的工作量（取自 audit 日志，不是估算）


| 日期 | 写脚本 | 唯一脚本 | 改已有脚本 | 自动审查：放行 / 推你确认 |
|---|---|---|---|---|
| 12-09 | 33 | 30 | 0 | 12 / **18** |
| 12-10 | 93 | 84 | 12 | 21 / **60** |
| 12-11 | 49 | 47 | 17 | 16 / **33** |
| **合计** | **175** | **161** | 29 | 49 / **111** |

脚本构成：`.py` 104 / `.jsx` 65 / `.md` 4 / `.ps1` 2。其中 **10 个是 `promote_*_to_main.py`**——
"先在副本里建好、验收后再原子覆盖主工程"的固定动作，也是这三天唯一能安全动主工程的原因。
另有 **111 次被判为需要人工确认**（覆盖主工程、跑长渲染这类不可逆操作），推到本地控制台等你放行。

### 这三天修正了原先的四个统计


1. **Bridge 是 8 版，不是 5 版**：`v26_bold`、`v27_wel_fusion`、`v28_shadow_strokes` 三版没留下独立落盘目录，
   只存在于 `D:\ae\tmp\` 与快照里；`v32` 的文件名是 `build_bridge_v32_v25typo.jsx`——**v32 是借用 v25 排版收口的**。
2. **12-11 的收口是 10 版，不是 5 版**：`optimize_subtitles_v1` 之后还有 `underwater_shuxia1_v2`、
   `diary3d_and_transitions_v3`、`plunge_and_parapet_v4`、`fix_bleed_and_bubbles_v5`、`global_typo_artstyle_v6`、
   `final_polish_v7`、`f011_and_f057_frame_v8`、`outro_rooftop_v9`、`outro_polish_v10`。
   其中 **`v4_plunge_and_parapet` 正是 V17 修改单里的"夜唱 → 女儿墙"**——这条待办实际在当天即已完成。
3. **尾段实际收到 284s，不是 286.5s**：脚本名即 `apply_tail_trim_284s.jsx`，与最终测得 284.5s 吻合；
   方案 A 当时估的 286.5s 被多剪了约 2 秒。
4. **你中途亲手改过工程两次**：`probe_v7_user_edits.jsx`（12-10 17:28）、`probe_v29_user_edits.jsx`（12-11）——
   都是"你先在 AE 里改，agent 再探测你的改动、以你的版本为基线继续"，
   与 11-28 的 `UserFix` / `UserF050Edit` 是同一套协作方式。

### 顺带两件事


- 12-11 22:26 有 `make_cover_3350_notext.jsx` + `run_render_cover_3350_notext.py`：
  正片之外还渲了一张 **3350 封面（无字版）**，用途没有记录。

- 12-09 至 12-11 的交接文档也是**远程 agent 通过中继写进 `pv-ae-v2\`** 的
  （`HANDOFF_NEXT_SESSION_20261210.md` 写了 3 次、`20261211.md` 写了 1 次），
  说明那份文档本身也在被反复迭代，而不是最后一次性写就。

---

## 1.7 与 Blender / ComfyUI 的协作过程


AE 不产出"真实镜头运动"和"角色的其他角度"，这两件事分别外包给了 Blender 和 ComfyUI，
再由脚本把结果拉回 AE 合成。两条链的接口都是 **PNG 序列 / 静帧**，不是视频文件。

| 链 | 谁做 | 交付物 | 落到 AE 的方式 |
|---|---|---|---|
| Blender | `bpy` 无头脚本（`--background --python`） | `.blend` + RGBA PNG 序列 | `integrate_blender_*` / `_build_*` 按序列导入 |
| ComfyUI | `comfy-mcp`（`comfy-local` 插件）驱动本地 ComfyUI | 167 张静帧 | 按镜号命名，`anima_redo` / `manga` 等构建脚本引用 |

### Blender：三种用法，从道具到真实场景


**① 程序化小道具（11-28，一次性铺开）**

`tools\blender_generate_pv_assets.py`（01:15，生成 10 个）与 `blender_generate_pv_v6_assets.py`（10:03，生成 6 个），
各生成 8 个，共 **16 个 `BL3D_*`**（0.1–0.2 MB，纯程序化）：
透明雨伞、湿红邮筒、水晶雨棱镜、星盘、鸟居霓虹、Voronoi 玻璃碎片、电线杆信号灯、
问号雕塑、折纸日记本、道口栏杆、路灯、雨滴棱镜球、悬浮磁带、伞面剪影框架、新干线车窗、悬浮拍立得。
它们对应 `ART_DIRECTION.md` 里"3D 道具"那一档，是 11-28 一天十次版本推进里的素材基础。

底层用的是 11-28 引入的 13 个通用库（`refs\ai-motion-creation\skills\ae-motion-craft\scripts\bl_*.py`：
`bl_camera_motion` / `bl_curves` / `bl_shutter` / `bl_track` / `bl_render` …），
所以后面所有 Blender 活儿都是同一套相机与快门曲线，跨镜头运动才能对齐。

**② 相机运动 + 云雨渲染序列（11-30 → 12-07，主力）**

这是真正的"Blender 交片"，全部落在 `blender_bridge_renders\`，共 **8 条序列 / 3272 帧 / 6.8 GB**：

| 序列 | 帧数 | 大小 | 落盘 | 用途 |
|---|---|---|---|---|
| `sky_pan_rgba` | 120 | 234 MB | 11-30 12:45 | 天空横摇 |
| `interlude_231_rgba` | 450 | 852 MB | 11-30 13:19 | 231 间奏第一版 |
| `interlude_231_ext_rgba` | 675 | 1269 MB | 11-30 21:01 | 间奏加长（450 → 675 帧） |
| `plan1_cloudbreak_rgba` | 690 | 1905 MB | 11-30 22:16 | 高架桥云破 |
| `plan1_outro_highclouds_rgba` | 1155 | 2462 MB | 12-01 11:16 | 尾声高云（最长一条） |
| `f027_cloud_punch_rgba` | 45 | 92 MB | 12-06 23:21 | F027 云层破开 |
| `r5_blue_diary_fold_rgba` | 48 | 60 MB | 12-07 18:27 | R5 日记本翻页（试作） |
| `r5_blue_diary_v14_89f` | 89 | 82 MB | 12-07 19:17 | R5 日记本定稿（89 帧 C² 曲线） |

对应的构建脚本：`build_blender_healing_pv_demo.py`（11-30 17:29）、
`build_blender_plan1_cloudbreak.py`（11-30 21:59）、`py\build_f024_mirrored_city.py` /
`build_f024_urban_canyon.py` / `_v13.py`（12-02）、
`plan_sec12_miniature\npr_style_test\*.py`（12-06，NPR 纸艺微缩风格测试）、
`sec12_13_finale\scripts\build_part1_finale.py` + `build_part2_motifs.py`（12-06 13:00）。

**③ 导入真实资产（12-08，Solo 段重来后才出现）**

被判定 V3 不行之后，Blender 侧的资产从"程序化"变成"导入"——文件体积直接跳了两个数量级：

| `.blend` | 大小 | 时间 | 说明 |
|---|---|---|---|
| `v15_ruin_3d\st_alphage_storm_scene.blend` | 66 MB | 12-08 16:16 | 废墟风暴场景 |
| `v15_street_3d\jp_rain_street_scene.blend` | 97 MB | 12-08 16:43 | 日本雨街 |
| `v15_tokyo_3d\tokyo_rain_crossing_scene.blend` | 62 MB | 12-08 17:05 | 东京路口 |
| `tokyo_surreal_tilted_orbit_1080p.blend` | 88 MB | 12-08 17:24 | 倾斜环绕 |
| `tokyo_surreal_v16_cinema.blend` | 88 MB | 12-08 17:58 | v16 电影感 |
| `tokyo_surreal_v17_continuous.blend` | 88 MB | 12-08 18:19 | v17 连续 |
| `tokyo_surreal_v19_defringe.blend` | 88 MB | 12-08 19:35 | v19 **去边缘溢色** |
| `tokyo_surreal_v20_usercutout.blend` | 88 MB | 12-09 18:18 | v20 **接你的抠图** |

### ComfyUI：四代用法，从概念图到转换工具


本地两套安装（`D:\Comfy` 10-29、`D:\Comfy-Desktop` 11-02），实际在用的是：

`D:\Comfy-Desktop\ComfyUI-Installs\ANIMA\ComfyUI\`，由 `comfy-local` 插件
（`D:\ae\.agents\plugins\comfy-local\mcp_config.json`）调 `comfy-mcp.exe` 驱动。

模型：`anima-base-v1.0.safetensors`、`silvermoonmixAnimaEvolved_v2329B_bf16.safetensors`，
LoRA `Anima\Ask`、`Anima\anima-base-1-light-concepts-v31`；
采样 `dpmpp_2m` / `er_sde`，20–24 步，CFG 4.0–4.5，`ModelSamplingAuraFlow`，
末端 `UpscaleModelLoader` + 分块 VAE（显存不够整图解码）。
工作流存档在 `tools\anima_pv_base_workflow.json`（12-03）与
`out\anima_redo_qc\workflows\wf_anima_pure_ask.json`（12-02）。

| 日期 | 批次 | 张数 | 内容 |
|---|---|---|---|
| 11-26 | `S01`–`S07` | 7 | 七个场景概念图（阴天公路→彩虹黎明） |
| 11-28 | `CF_01`–`CF_16` | 16 | 场景库扩充（积水镜面、蒸汽车窗、邮筒巷、晴空彩虹…） |
| 12-02 | `PV_ANIMA_F018`–`F057` | 17 | 按镜号出图，配 anima 重绘 15 镜 |
| 12-03 | `CA_*` / `UW_*` / `R1–R8` / `CB_*` / `F037_*` | 47 | 四组候选：教室、水下、立绘角度、凝视 |
| 12-04 | `ChainC_Tachie_*` / `FC_Manga_M1–M4` | 41 | 漫画终章立绘（眼/扑/笑/晴 四幕各 6–10 张） |
| 12-05 | `M2R_*` / `M2IC_*` | 16 | 同一姿态的连贯帧（供延时叠化） |
| 12-07 | `F033_*_cand1–4` / `anatomical_heart` | 5 | 街道背景候选、解剖心脏 |
| 12-08 | `ink_rush_*` / `bridge_*` / `*_lineart` | 18 | 墨rush 四联、桥段线稿 |

合计 **167 张**（另 1 个占位文件），0.2 GB，全部在 ComfyUI 的 `output\` 里，按镜号命名。

### 两条链真正的接口：3D 渲图 → Comfy 转线稿 → AE 当 2D 用


12-08 的 `input\` 与 `output\` 能一一对上，这是全项目第一次把两条链串起来：

| 喂进 Comfy 的（Blender 渲染） | Comfy 产出 | 用途 |
|---|---|---|
| `st_alphage_bg_only_v4.png` / `_highkey_v4` | `bridge_2d_ruin_whitekey_v2` | 废墟段 2D 白键抠像 |
| `tokyo_crossing_highkey_v5.png` | `tokyo_bridge_2d_v1`、`tokyo_bridge_lineart_v1` | 东京路口转 2D 线稿 |
| `surreal_f210_lineart_guide.png` | `surreal_bridge_lineart` | F210 线稿 |
| `v16_f210_lineart_guide.png` / `v17_f268_lineart_guide.png` | `v16_bridge_lineart` / `v17_bridge_lineart` | v16/v17 线稿版 |

即：**Blender 出高键（highkey）背景 → Comfy 压成线稿/白键 → AE 叠在 2D 上**。
Solo 段最终"实拍感 3D 环绕 + 线稿叠层"就是这么来的。

### 这套协作的代价


1. **磁盘**：6.8 GB 序列全在 `pv-ae-v2\out\`，是 12-05 体检出 19 GB 的主要来源。
2. **候选浪费**：Comfy 167 张里进片的不到一半，`v14_clean_blue_and_solo` 511 个文件、
   `v15_tokyo_3d` 1404 个文件都留着试错存量。
3. **12-08 被判否的正是这两条链的产物**：你批的"代码拼方块废墟"= Blender 程序化场景，
   "抠线白场"= Comfy 线稿——问题不在工具，在于**用程序化几何冒充实拍**。
   这才是后来改成"导入 62–97 MB 真实资产"的直接原因。
4. **边缘溢色**：高键背景抠出来的线稿带蓝边，12-08 19:35 专门出了 `v19_defringe`；
   12-09 又出 `v20_usercutout` 来接你手抠的图。
5. **第三方 AI 图的额外工序**：豆包等来源的图带水印，需要
   `cutout_madoka_standee.py`（12-09 22:51）、`analyze_cutout_wm_v2.py`（12-10 14:30）去水印再抠。
6. **序列不是视频**：Blender 交付是 PNG 序列，AE 侧导入时帧率/起始帧错一位就整段黑，
   这也是 12-10 那批 `inspect_f066_v2.jsx` / `diag_pv_244.jsx` 反复探测的原因。

---

## 1.8 Antigravity 会话记录（你的原话，共 634 条）


Antigravity（Google 的 agent IDE）也在这个工作区里干过活，会话库就在本地：

`%USERPROFILE%\.gemini\antigravity\`

| 位置 | 内容 |
|---|---|
| `conversations\<uuid>.db` | 每个会话一个 SQLite（共 181 个、1.51 GB，11-04 → 12-12） |
| `conversation_summaries.db` | 标题、步数、时间、**以及全文检索索引**（`user_body` / `agent_body`） |
| `brain\<uuid>\` | 该会话产出的图片/中间件（3.85 GB） |

按 `workspace_uris = file:///d%3A/ae` 过滤得 35 个会话；再剔除 4 个同工作区但属于其他项目的会话
（11-13 三个、12-03 一个），再剔 2 个纯环境/排障会话（AE MCP 安装、517 报错），剩 29 个。
其中 **8 个是你直接对话的**（合计 18,385 步、634 条消息），**21 个是这些会话派生出的子会话**
（`nesting_depth=1`，共 2,734 步，无用户文本，不计入下表和 §1.8 摘录）。
每一条原文单独整理成 `user-quotes.md`；其中 8 条纯施压/催促句已删去，
16 条带「你理解吗」类反问的保留内容、只去掉反问（清单见该文件第三节）。
下面引的都是去反问后的版本，所以不会再出现「到底有没有理解」这种句子。
全文已脱敏：系统用户名写作 `%USERPROFILE%`，外链去掉追踪参数，账号与额度信息泛化。其他工作区（ComfyUI 相关 8 个、PS 相关 3 个等）同已排除。

### 会话清单


| 日期 | 步数 | 消息 | 标题 | 归属 |
|---|---|---|---|---|
| 11-28 01:59 | 1,873 | 40 | AE Shatter Script and Plugins | 雨にうたえば（起步） |
| 11-30 15:28 | 2,144 | 61 | pv工程定稿 | 雨にうたえば |
| 12-04 01:20 | 392 | 28 | pv意象与文字美术 | 雨にうたえば |
| 12-06 09:51 | **10,141** | **320** | pv主工程优化1 | 雨にうたえば（**互动量占全项目一半**） |
| 12-07 11:54 | 1,807 | 92 | pv主工程优化2 | 雨にうたえば |
| 12-08 06:44 | 852 | 50 | Preparing Next Session Optimization | 雨にうたえば |
| 12-09 12:04 | 1,060 | 37 | Resume Session Handoff 20261208 | 雨にうたえば |
| 12-11 16:30 | 116 | 6 | Workspace File Organization And Cleanup | 分享整理 |

> 另有 21 个子会话（由上面几个会话派生，其中 6 个在 11-26 被 kill、7 个挂在 `AE Shatter`、
> 11 个挂在 `pv主工程优化1`、3 个挂在 `Preparing Next Session`）：无标题、无用户文本，
> 内容是各自的 tool 调用与截图，合计 2,734 步 / 约 550 MB 产物，已从本文所有统计中剔除。

### 决定性原话（逐字，附 step 号）


**① Blender + ComfyUI 的起点，是 11-28 的一条指令**

> 下载blender mcp 链接本地blender 走ae路线 把能最好优化目前的pv的skill或插件或工具都下载一下 学习之后重新优化我未改部分 同时可以使用blender建模自行生成所需素材 **调用本地comfy生成图片素材** 整体大规模优化pv 注意美学和画面
> — 11-28，`AE Shatter Script and Plugins`，step 1538

这条把两条外部链同时引进来，也解释了 §1.7 为什么两条链是一起长出来的。

**② 11-28：你定下了"要什么参考、不要什么"**

> 字在人后并不是铁律 需要美术视角编排 …… 模仿我发的两个视频 效果至少做到89% 开头分镜模仿一下mygo op 之后需要有线稿人物元素的出现 画面有几处做出噪点视频效果 作出一处类似p3的效果分镜 注意镜头的切换与文字效果的动画
> — step 153，同上

> 50%的画面不要出现无意义人物画面了 直接用歌词当作主体 …… 左下角翻译也没有正常渲染 人物图减少一些 歌词和音乐轴对不上
> — step 282，同上（这条直接对应后来"歌词主体化 + 中文字幕重做"）

**③ 11-30：F050 的关键帧物理，与"完全对标另一个工程"**

> 请把f050前半段歌词做大一些 放在画面右半部分 …… 最后所有字在完整立绘接到worldendloneliness段时设定物理效果逐个笔画掉落至画面外消失 因此f050段所有字需要笔画关键帧k字 直接复刻 `D:\Looking_for_Edge_of_Ground_20261127\大地の閾_公开轻量版_20261127` 的k字
> — 11-30 `pv工程定稿`，step 1139

> F003, F005, F006, F007, F008全部删了 f015我对自己手改效果也不满意 需要优化 new 02 我想要做成类似persona3r …… 字改为歌词 颜色换用冷蓝雨色
> — step 424

**④ 12-04：点缀物体与字体美术，是你要的第三层**

> 因为歌曲还有许多未优化的分镜 我希望你能尽量多考虑一些字体美术 现在为整pv制作一些点缀物体 可以是svg矢量图 可以是blender建模 可以是ae做形状效果 贴合歌曲音乐和画面美术
> — 12-04 `pv意象与文字美术`，step 109

> 我觉得本质还是没有变化 我不要这么丰富的形状 要合适简约的线组成的svg
> — step 248（这条之后才有 `ornaments` 的线稿版）

**⑤ 12-06：全片最重的一次验收，你一次列了 11 条穿帮**

> 开头残余粒子效果 开头段到雨伞段前未优化 1min6s 10帧左右转场需要重做 有原本工程残留 1min20s到第一段休息段前还没有优化 1min45s 5帧 有工程残余 …… 2min12s 20帧左右城市碎裂变成了整体突然向左下 第二段间奏未优化 3min4s到19s处未优化 …… 这是我目前人工核验所有问题
> — 12-06 `pv主工程优化1`，step 9855

> F009 …… F011 …… **直接推翻** 一定要能够起势 足够承接f011之后的复杂画面
> — step 9983（推翻重来，对应 12-06 的 `_build_batch2_0_43s`）

**⑥ 12-07：尾声"桌面长出城市"是你提的概念**

> 我目前的想法是一座城，从桌面长出来 镜头始终是微距俯视：木纹工作台、纸板楼、胶水痕、迷你 LED 路灯、指尖放下的小人偶 …… 后半段一束台灯的光扫过，模型的投影逐渐拉长成真实高楼的阴影 —— 尺度在观众没察觉的时候翻了过去
> — 12-07 `pv主工程优化2`，step 0

> 单条 89 帧 Blender 连续缓动曲线 人物向下运动原画风持续气泡发射并且向上到画面外消失 **纯 RGB 扩边**保留完整人物细节
> — step 1693（这条直接产出 `r5_blue_diary_v14_89f`）

**⑦ 12-08：Solo 是三段式方案，你连秒数都定了**

> 吉他solo段总共约22S …… 用blender建一个快速绕角色旋转的镜头，时长约7s，处于被暴雨淋毁的废墟中 …… 抽帧、调色、噪点、黑白处理后的现实雨天行人素材，6s …… 桥接段开头，旋转镜头停下后，人物伸出手触碰一滴正在下落的雨，白色调以此为原点圆状扩散开来
> — 12-08 `Preparing Next Session Optimization`，step 471

> 7s 环绕段与桥接段应该共用场景的 …… 到桥接段的过渡应是：伸手接雨，环境变白，变 2d 渲染，雨滴悬停 …… 目前是建模精度与渲染不达标
> — step 543（"建模精度与渲染不达标"= §1.7 里 V3 被判否的技术判词）

**⑧ 12-09：拆分合成、加遮罩、字体艺术统一**

> blender和后续片段中 请更改使用这两张我抠出的立绘 **bridge段请和blender做的solo段分开为两个合成** 我自己自行对主合成做过修改 你可以看一下
> — 12-09 `Resume Session Handoff`，step 710（→ `pre_v20_split`）

> 现在我们来整体重构规范一下歌曲的字体艺术 p3r段不用优化 全部需要优化 **可以取消中文字幕**
> — step 923（⚠️ 与 12-11 又做了 10 版字幕相矛盾，需你确认最终口径）

**⑨ 12-11：分享整理的要求，就是"别删东西"**

> 目前工程的构建已经完全结束 可喜可贺 请整理一下工作区中的文件 不要碰skill以及插件 按照预览 脚本 md 工程文件 分享整理 **不要删去任何东西**
> — 12-11 `Workspace File Organization And Cleanup`，step 0

> 请移动到对应绝对路径中 按日期分子文件夹
> — step 12

### 从会话里新发现的四件事（修正正文）


1. **11-26 的 6 个会话都是子会话，且全部 `KILLED`**（07:10–10:25，2,204 步、0 条消息入库），
   父会话是 `AE Shatter Script and Plugins`——说明那天上午是主会话在连续派生子任务（眩光/抖动帧序列、
   v21 审计拼图），跑到一半被打断，正是 §5① `-noui` 排障的现场。
2. **12-06 一个会话就吃掉 10,141 步 / 320 条消息**，占全项目交互量 **55%**：
   全片最难的"逐镜核对 + 推翻重做"都发生在这一次会话里。
3. **"取消中文字幕"是 12-09 说的**，但 12-11 又做了 10 版字幕——两条指令口径冲突，文档里存疑保留。
4. **`brain\<uuid>\` 里 3.85 GB 产物**：会话产生的对照图、QC 拼图、中间视频都在这里，是 `out\` 之外的另一处膨胀源。

### 提取方法与局限


- 用户原文取自 FTS 索引的 `user_body`，用 `user_step_byte_offsets` 逐条切分；
   649 条全部整理成 `user-quotes.md`（含 step 号，可回原库核对）。

- **逐条时间戳无法恢复**：库内只保留了最后一次请求的 `current local time`，其余只有会话级时间窗
  （`last_modified_time` / `last_user_input_time`）。因此上表按会话日期归档，不冒充分钟级精度。

- 6 个被 kill 的会话没有文本入库；超长消息在索引里可能被截断。

---

## 2. 八个阶段


### P1｜11-26：从 Remotion 原型落到 AE（v2 → v4）


- **起点（有证据）**：工作区有独立的 `pv-remotion\` 分区（`remotion.config.ts` / `package.json` / `tsconfig.json`），
  `分享整理\2026-11-26\README.md` 也是 Remotion 模板说明；分镜与美术方向文档写明的执行器是 `build_pv_v2.jsx`。
  → 进 AE 之前有一版代码（Remotion）原型，11-26 才整体落到 AE。

- **动作**：`build_pv_v2`（17:58）→ `build_pv_full`（19:29）→ `upgrade_user_style`（次日 00:24）。
- **产物**：23.1 MB 的 `UserSaved_2348.aep`；`DRAFT_STORYBOARD.md` 的 25 镜五幕结构成形；
  `ART_DIRECTION.md v2.1` 定义了节拍网格、角色×字幕交互、字效物理；`QA_REPORT.md` 给出
  **v2.0 83.9%→93.9%、v2.1 91.5%→96.4%** 的评分卡。

- **意义**：这一版确立了后面一直沿用的骨架——`PV_Master_Full` 主合成 + `SHOT_F0xx` 分镜 + `SEC_xx` 段落，
  `Layer #1` 永久留给 `COMP_ZH_Subtitles_Master`。

### P2｜11-27：单镜突破（v4 导演版）


- `update_f004_only` / `update_f020_only`：第一次按镜号单独返工（不是全片重跑）。
- `build_glass_shatter_ps`：玻璃碎裂（PS 分层素材）。
- `upgrade_iris_mg` + `PreIrisMG.aep`：虹膜 MG——后面演变成 `[PUPIL_*]` 系列与 P3R 进眼。
- `upgrade_pv_v4_director`：第一次"导演版"整体升级。
- **方法论定形**：`backups\Pre<镜号>.aep` 的命名习惯从这天开始（改前必存）。

### P3｜11-28：一天十次版本推进（v5 → v12）


一天之内（7 个 `upgrade_pv_*` + v9a/v9b + v12）：`v5_aesthetic_master` → `v6_director_master` → `v7_shape_transitions` →
`v8_coupled_transitions` → `v8_daichi_transitions` → `v9a purge_deleted_assets` →
`v9b intro_transitions` → `v10_daichi_ktype` → `v11_master_unique` → `v12_local_review`。

- **转场从"贴效果"升级为"场景耦合"**：v7 是形状层转场，v8 起改成前后镜共用同一运动曲线。
- **大地（Daichi）标题字效**：`probe_daichi_aep` → `build_daichi_title_stroke_demo` → `v10_daichi_ktype`，
  即后来全片标题的笔触/曲线体系。

- **v11 的关键词是 `master_unique`**：开始治理重复素材与重复合成。
- **v12 引入"局部复审工程"**：`V12_LocalShots_Review.aep` 只有 1.3–2.6 MB，专门用来快速看几个镜头，
  不必打开 30 MB 的主工程——这个做法一直用到最后。

### P4｜11-29 – 11-30：Blender 桥接与 231 幕（v13 → v16）


- 11-29：`patch_v13_f050_daichi_ktype_physics`（大字物理曲线）、`build_demo_3d_linespace_native`（纯 AE 3D 线空间 demo）、
  `upgrade_pv_v13_full_master`、`patch_v14_sync_mg_morph_foot_lock`。

- 11-30（**全项目最忙的一天，45 个脚本**）：
  - `v15_master_whipspin`：甩镜；
  - `v16_curated_transitions`：转场从"能用"变"精选"；
  - **Blender 桥接两条线**：`integrate_blender_bridge_sec10`（Bridge 段）、`integrate_blender_231_interlude`（间奏）；
  - **231 幕的 Standalone 流水线**：`extract_231_standalone` → `patch_standalone_231_v3/v4_speedfix/v5_fx/v7_rain_ripples`
    → `render_standalone_231_qc9` → `merge_231_v8_into_main`。**独立建工程打磨 8 版再合回主线**，
    这是本项目管理复杂段落的标准手法；
  - `patch_main_pv_remove_f049_and_fix_zh`、`fix_f041_f060_bg_zorder`、`patch_interlude1_overcast_migration`、
    `patch_interlude2_plan1_cloudbreak`、`patch_global_transitions_and_blank_i2`。

- **代价**：这一天快照 6 次、体积从 30.1 → 36.4 MB（+6.3 MB 素材与层）。

### P5｜12-01 – 12-02：大升级 v2 与"一镜到底"（v9 → v16）


- 12-01：尾声 `plan1` 高云、`landmark_ink_morphs`（地标水墨形变）、`linespace_droplet_ripple_tr`、
  三次全局审计、以及 `export_char_handoff_ref` + `make_handoff_ref_centered`（**导出角色移交参考工程**）。

- 12-02（31 脚本、体积 38 → 49.4 MB）：三幕整体重构（`upgrade_act1_sec01_04`、`act2_sec05_07`、`act3_sec08_12`）、
  15 镜 anima 重绘、`rebuild_f041_f054_pure_mg`、`build_chorus1_highangle_precomp`、
  `build_frozen_rain_pullback`、`build_f024_leap_precomp`；
  **一镜到底连做 8 版**：`build_f023_f024_onetake` → `true_onetake_v9 → v11 → v13 → v14 → v15 → v16` → `integrate_v16_subs_and_solo`。

- **关键判断**：从这一阶段起，改动单位从"整片版本"变成"段落/镜头 + 一次性整合"，
  于是出现 `_tmp_Master_*.aep 日志` 这类"临时主工程"——先在副本里合成，再原子覆盖主工程。

### P6｜12-03 – 12-05：分镜级重构与漫画终章（v27 → v40）+ 治理建立


- 12-03（30 脚本、7 快照）：`upgrade_sec11_and_global_transitions`、`build_chain_a_3d_onetake`（3D 一镜到底）、
  `build_tr2_foam_standalone` + `merge_tr2_foam_to_master`、`apply_f021_lipsync_to_master`、
  `build_f041_p3r_center_leap` + `merge_f041_p3r_to_master`、`build_f043_f044_chorus2_end`、
  `build_f035_f038_postbox_pullback`、`merge_f035_f038_and_f039_pupil_dive`、
  `upgrade_f038_to_f039_whipzoom` → `blink_light_bridge`、`fix_f041_f043_seam_and_sub`。
  这一天是**"每镜一 Standalone 工程 + 合回"**的密集期。

- 12-04：`build_f043_night_to_dawn_and_shard_chase`、`build_chain_c_bridge_v2/v3`、
  `upgrade_f021_f022_wave_melody`、`build_ae_native_halftone_demo`、
  `build_final_chorus_manga_3act` → `fc_manga_8phase_partial_popout` → `v2_anima_suite`。

- 12-05：**漫画终章连做 5 版**——`v27_dynamic_polygons` → `v28_dramatic_popout` → `v29_ma_3drain`
  → `v30_master` → **`v40_mixedmedia`**（最终形态）。同日：
  - 建立 `AGENTS.md`（多 agent 分区/锁/断链红线）+ `guard.py`；
  - `PROJECT_REVIEW_20261205.md`：只读解析 `.aep` 二进制体检（187 合成 / 3212 层 / 520 空名层 / 13 组同名合成 / 3 条历史断链）；
  - `cleanup_report_20261205.md`：磁盘 28 GB 体检（未用素材 994 MB、`out/` 19 GB、78 个 `.aep`）。

- **转折**：从"只做画面"进入"画面 + 工程卫生"双线。

### P7｜12-06 – 12-08：批次优化与 Solo 被否


- 12-06：`_probe_bugs_batch1` → `_diag_batch1_frames` → `_fix_batch1_residuals`
  （清 4 处 Particular 残留、重做 66s 天蓝水雾转场、修 132.67s 城市碎裂露白）；
  `_build_batch2_0_43s`：F001/F009/F011 全部重做（POV 雨夜、跌倒俯冲、阴雨天空）。

- 12-07：`_build_act2_r5_rig_and_diary`（89 帧 Blender C² 曲线日记本）、`_build_batch2_f027_f028`（云破）、
  `_build_f033_f034_3d_onetake`（3D 摄取心脏）。

- 12-08：`_build_solo_part1_part2` → `_build_solo_v3_and_bridge_start` → `_apply_clean_blue_only`（清脏调色正式合入）
  → **`_build_solo_bridge_v15_tokyo` → `v16_cinema` → `v17_cinema` → `v18_final`（四版）**。

- **用户判定**（写进 12-08 交接）：对着成熟商业 PV（《群青》《秒針を噛む》等）审看后，
  判定 V3 预览**未达目标、全部放弃**，并列出四条短板：代码拼方块废墟、抠线白场、幻灯片式拼接、碎片单薄。

- **意义**：这是全项目唯一一次"明确判否并全部回退"，也直接导致后面 Solo 改用实拍（Tokyo 素材 1404 个文件）
  与 Blender 环绕轨道的组合。

### P8｜12-09 – 12-11：尾声与 Bridge 的马拉松


- 12-09：`_dump_main_structure` → `_split_solo_bridge_v20`（把 SOLO/BRIDGE 拆成独立合成，为并行改创造条件）
  → `_build_bridge_v21` → 排版修整 → **尾声胶片条 v1**（22:09）。

- 12-10（**16 + 10 = 26 个版本**，93 次远程写入、60 次人工放行）：
  - `filmribbon v1 → v16`（22:09 → 次日 13:10，跨 15 小时）：35mm 双曲线胶片条转场，
    逐版解决"胶片不可见（负 `startTime` 截断 `outPoint`）→ 运动方向与动态模糊 → 轨道 X 型交叉 → 转场突兀放大"；
  - `outro_rebuild v1 → v10`（13:53 → 18:07）：尾声后段 F064–F069 整体重建；
  - `postbox_heart v1/v2`（心脏开窗露邮筒）、`solo_v21`、`v22_solo_p3r`、`v23_all_fixes`、`v24_all_fixes`。

- 12-11（**单日 18 个版本**：Bridge 8 版 + 收口 10 版；49 次远程写入、33 次人工放行）：
  - `bridge v25 → v29 → v30 → v31 → v32_final`（11:13 → 14:27）：Bridge 开头巨型「雨」字开窗 + 竖排「虹がかかるまでの」；
  - `sub_opt v2_uw → v3_tr_diary → v4_smooth → v5_clean → v6_artstyle`（17:38 → 18:56）：字幕批量优化 5 版；
  - `v7_f011_zh_manga` → `v8_f011_f057_final` → `v9_outro_rooftop_final` → `v10_outro_final`（19:26 → 20:26）：
    最后一小时连收 4 版，20:22 落定主工程 **75.3 MB**。

### P9｜12-12：分享版


- 以副本为基础：克隆被引用素材（1822 文件 / 3.69 GB）→ 重链接 206 个素材条目 →
  删 330 个隐藏层 + 清 1530 个未引用素材 → 114 点逐像素比对（0 真实差异）→ **65.9 MB**（69,108,592 B）。

- 详见 `share-retrospective.md`。

---

## 3. 版本账本：七条并行的编号线


工程里同时存在七套版本号，各自独立演进，**没有单一主线版本号**：

| 编号线 | 范围 | 时间 | 说明 |
|---|---|---|---|
| 主升级线 | `v4 → v16` | 11-27 → 11-30 | 整片级：`upgrade_pv_v4…v16` |
| 大升级线 | `upgrade_v2` + `v16_pre_master_merge` | 12-02 | 三幕重构，与上面同名但不连续 |
| 段落线 | `v19 → v24` | 12-08 → 12-11 | `solo_bridge_v19`、`v20_split`、`v21_bridge`、`v22_solo_p3r`、`v23/v24_all_fixes` |
| 尾声胶片线 | `filmribbon v1 → v16` | 12-09 → 12-10 | 只做 F062–F063 一个转场 |
| 尾声重建线 | `outro_rebuild v1 → v10` | 12-10 | 只做 F064–F069 |
| Bridge 线 | `v20 → v32`（**8 版**） | 12-09 → 12-11 | `v20/v21` 是拆分与首版；`v25–v32` 是「雨」字开窗版，其中 `v26 bold`/`v27 wel_fusion`/`v28 shadow_strokes` 没留独立落盘目录 |
| 收口线 | `v1 → v10` | 12-11 | `v1` 字幕审计与优化，`v2–v6` 水下/转场/平滑/干净/艺术字，`v7–v10` 全局收口（含 F011、F057、尾声屋顶） |

**为什么这是问题**：

- `v16` 同时指"11-30 的精选转场版"和"12-02 的合并前版本"；
- `v20` 同时指"Solo/Bridge 拆分"和"Bridge 首版"；
- 备份名 `pre_bridge_v32_20261211.aep` 的时间（11:03）早于 `_tmp_bridge_v32_final` 的落盘（14:27）；
- 交接文档写的"v25 待审"（12-11 11:19）已经落后于当天 14:27 的 v32——**文档追不上工程**。

**后果**：本次做分享版时，`s1_report` 只能按"图层/素材/表达式"的物理状态判断，无法依靠版本号。

---

## 4. 返工热点分布


| 段落 | 版本数 | 时间跨度 | 结果 |
|---|---|---|---|
| 终副歌漫画分镜 | 8 版（`3act`→`v27`→`v40`） | 12-04 18:18 → 12-05 14:50（约 20 h） | ✅ 定稿 `COMP_FC_Manga_V40_Master`（复杂度 9.8，全片最高） |
| 尾声前段胶片条 | 16 版 | 12-09 22:09 → 12-10 13:10（15 h） | ✅ 定稿五轨自然胶片 |
| 尾声后段 | 10 版 | 12-10 13:53 → 18:07（4 h） | ✅ 定稿 |
| Bridge 开头 | 8 版（`v25`–`v32`，另有 `v20/v21` 前身） | 12-11 11:13 → 14:27（3.5 h） | ✅ v32（借用 v25 排版） |
| 吉他 Solo | 9 版（V1–V3 被否 + v15–v18 + v20/v21） | 12-08 13:27 → 12-10 23:12（约 34 h） | ⚠️ V1–V3 全部废弃，改用实拍 + Blender 环绕 |
| 字幕 | 4 版（`upg_A/F` + 审计 + `optimize_subtitles_v1` + `underwater_v2`） | 12-02 → 12-11 | ✅ |
| 12-11 收口 | 10 版（`v3`–`v10`） | 12-11 18:22 → 20:26（2 h） | ✅ 最终渲染 |
| 一镜到底 F023/F024 | 9 个 onetake 脚本（v9→v16） | 12-02 16:39 → 22:36（6 h） | ✅ v16 |
| 231 幕 | 5 次落版（v3–v8，Standalone） | 11-30 18:33 → 19:57（1.5 h） | ✅ v8 合入 |

**观察**：返工量最大的三段（漫画 8 版、尾声 16+10 版、Bridge 8 版）合计 **42 个版本、约 83 小时**，
它们恰好也是"复杂度最高、素材最重"的三段——说明返工不是流程问题，而是**画面上限**问题。

---

## 5. 反复出现的六类技术坑


### ① `-noui` 无头 AE 与中文路径（代价最大）

- **现象**：`AfterFX.exe -m -noui -r` 打开工程后遍历即静默退出；日志为空；`catch` 里写日志也失败。
- **真因**：无头模式 + 中文路径 `.aep` 的组合不可靠，AE 无法正常初始化与保存。
- **已写进铁律**（12-07/12-08 交接）：*「AE `-noui` 严禁直接保存覆盖中文路径 `.aep`，必须先存 ASCII 临时路径再原子覆盖」*。
- **仍然复发**：12-12 的分享任务又踩了一次（需求文档第 4 节），最后用 `-m -r`（带 UI）解决。

### ② 负 `startTime` 截断 `outPoint`（胶片不可见）

- 12-10 filmribbon v12→v13：`layers.add(rib)` 传入负 `startTime` 导致图层出点被提前截断，胶片整条不显示。
- 解法：`add` 后显式重置 `inPoint`/`outPoint`。

### ③ 第三方粒子（Trapcode Particular）的三重陷阱

1. **残留**：早期版本禁用了层但没删粒子效果，`[UPG_PART_*]` 在 4 处（F001/F009/F033/F034）继续渲染 → 12-06 batch1 统一禁用；
2. **图层索引**：`Floor Layer` / `Obscuration Layer` 指向别的图层，删那个图层粒子画面就变（12-12 的 t=45s 差异即此）；
3. **渲染不确定**：GPU 粒子逐帧不完全可复现，同工程渲两遍 30/114 帧存在 ≤7 的差异 → 任何逐像素 QC 必须做对照组。

### ④ 渲染模板与品质的暗坑

- 中文版 AE 的输出模板里没有 "PNG Sequence"，只有 `带有 Alpha 的 TIFF 序列 `（带尾随空格）；
- **"最佳设置"会覆盖 `comp.resolutionFactor`**，所以半分辨率 QC 必须显式套"当前设置"；
- `制作记录` 里记着另一条：点阵层必须保持"草图"品质，一旦被切成"最佳"就糊——说明**渲染设置被模板悄悄改掉**是这个环境的常态。

### ⑤ 2D 立绘跟随 360° 旋转相机 = 纸片感

- 12-08 复盘第 1 条：把立绘 `TRACK_TO` 死锁到旋转相机上，像"纸片人跟着镜头自转"。
- 解法：要么用真实扫描级 3D 资产，要么改用实拍/Blender 环绕（Solo 段最终的路线）。

### ⑥ 命名与结构的长期债

- 520 个空名层（16.2%，12-05 数据）；
- 13 组同名合成（`SEC_08_Chorus2`、`SHOT_F041` 等各 2 份），ES3 按名字取会取错；
- 绝对路径 100%，工程不可整体迁移（本次已用克隆 + 重链接解决分享侧，主工程仍是绝对路径）。

---

## 6. 流程本身的演化


| 时期 | 流程 | 触发原因 |
|---|---|---|
| 11-26 – 11-28 | 整片重跑，一天多版 | 版本快、但每次都要重开 30 MB 主工程 |
| 11-28 起 | **局部复审工程**（`V12_LocalShots_Review`，1–3 MB） | 只看几个镜头，几十秒就能开 |
| 11-28 → 12-08 | **Blender + ComfyUI 双通道**（bpy 出序列 / Anima 出静帧，AE 只做合成） | AE 做不出真实相机运动与角色多角度 |
| 11-30 起 | **Standalone 段落工程**（231 幕、TR2 泡沫、F041、邮筒段…） | 复杂段落独立打磨 5–8 版再合回，避免污染主线 |
| 12-02 起 | **临时主工程 + 原子覆盖**（`_tmp_Master_*.aep`） | 长脚本一次跑完，失败不影响主工程 |
| 12-05 | **AGENTS.md + guard.py**（分区、锁、断链红线） | 多 agent 共用工作区，出现真实断链事故 |
| 12-05 | **只读二进制审计**（`audit_aep_structure.py`） | 不启动 AE 就能查合成/层/断链/空名层 |
| 12-06 起 | **批次化**（batch1 / batch2 / sub_opt v2–v6） | 一次只动一类问题，可回退 |
| 12-09 起 | **远程执行 + 原子覆盖**（`mcp-hand` 中继写 `tmp\`，`promote_*_to_main.py` 合回） | 3 天 175 次写入、10 次 promote，主工程只在验收后被覆盖 |
| 12-12 | **对照组逐像素 QC** | 需要证明"删了 330 层但画面没变" |

**一句话**：从"整片重跑到能开就行"，一路演进到"段落隔离 + 原子写回 + 只读审计 + 可证伪的像素比对"。

---

## 7. 工程健康的纵向变化


| 时间点 | 体积 | 合成 | 图层 | 表达式 | 素材项 | 断链 |
|---|---|---|---|---|---|---|
| 11-26 首版 | 23.1 MB | — | — | — | — | — |
| 11-30 v16 | 36.4 MB | — | — | — | — | — |
| 12-02 大升级后 | 49.4 MB | — | — | — | — | — |
| 12-04 漫画前 | 60.2 MB | — | — | — | — | — |
| 12-05 体检 | 63.6 MB | 187 | 3212 | 502 | 2186 | 0（主工程） |
| 12-09 v20 拆分 | 63.8 MB | — | — | — | — | — |
| 12-10 V16 合入 | 73.4 MB | 191 | — | — | — | 0 |
| 12-11 主工程 | 75.3 MB | — | — | — | — | 0 |
| 12-12 分享版 | **65.9 MB** | 203 | **3519** | 1288 | 1104 | 0 |

> 合成/层/表达式三列在 12-05 与 12-12 之间口径不同（前者来自 RIFX 二进制解析，后者来自 AE 运行时逐属性统计），
> 绝对数不完全可比，但趋势明确：**一周内合成 +8%、图层 +20%、表达式 +2.5 倍**。
> 体积在 12-12 反而下降 12%，因为分享版删了 330 个隐藏层与 1530 个未引用素材。

---

## 8. 分享版精简的范围与保留依据

分享版（`github_share/`）不是重新搭的，是把主工程**复制一份**再瘦身。所有操作都在副本上完成，
主工程与原始素材未作任何修改。

| 项 | 数量 |
|---|---|
| 删除的隐藏图层 | **330** |
| 清理的未引用素材 | **1530** |
| 保留的素材条目 | 785（文件型 206 + 纯色/占位 579） |
| 剩余图层 / 合成 | 3519（原 3849）/ 203（未变） |
| 丢失素材 | **0** |
| 工程体积 | 78.9 MB → **65.9 MB** |

### 8.1 关闭显示的图层并不都能删

删除前先判定图层依赖关系。以下图层**强制保留**：其显示开关虽处于关闭状态，删除后仍会改变渲染结果。

| 保留原因 | 数量 | 说明 |
|---|---|---|
| 轨道遮罩源（Track Matte） | 179 | 被下层图层用作遮罩，删除后会露出下层画面 |
| 父级（Parent） | 33 | 可见图层的父对象，删了位置/旋转会错 |
| 带音频 | 21 | 静音但仍携带音频数据 |
| 名字被表达式引用 | 5 | 表达式里按名字取这个图层 |
| 被效果按图层索引引用 | 11 | 如 Trapcode Particular 的 Floor / Obscuration Layer |

### 8.2 两个整体跳过的合成

- `SEC_12_Outro`（片尾，22 个候选层）
- `COMP_MG_LineSpace_DropletStage`（水滴舞台，1 个候选层）

在这两个合成里**删任何一个隐藏层，渲染结果像素都会变**：`SEC_12_Outro` 是全画面亚像素级差异，
`DropletStage` 是 Particular 粒子地上的高光点数量变化。机制没有完全查清（已排除轨道遮罩、父级、
表达式、图层索引引用、图层数量依赖），按**防御优先**原则整体保留：以不改变渲染结果为优先。

> 因此交付工程里仍留有 **283 个隐藏图层**（分布在 69 个合成），全部属于上表的强制保留类别。

### 8.3 怎么证明没删坏

全片每 2.5 秒渲染一帧（半分辨率 TIFF，共 114 帧），精简版同样渲染 114 帧逐像素比对；
同时做**对照组**（同一工程连渲两次）量化 AE 自身的不确定性——Trapcode Particular 不保证逐像素
一致，实测有 30 帧存在 ≤7 的细微差异。判定标准：实验组差异 > 对照组差异 + 20 且 > 20 才判定为异常差异。

结果：**114 帧中 113 帧完全一致，0 帧真实差异**。唯一 1 帧（t=55.0s）差异落在画面最右一列像素
（x=959，23 行，maxdiff 20），是图层超出画面边界时的边缘取样细节，成片不可见。

### 8.4 发布拆分

3.69 GB 超过 GitHub 的常规做法（单文件 100 MB 上限；免费 LFS 仅 1 GB 存储 + 1 GB/月流量，
一次 clone 就会耗尽流量），所以拆成两半：

| 部分 | 体积 | 说明 |
|---|---|---|
| 仓库内 | ~540 MB | `.aep` 65.9 MB + 其余素材 457 个文件（600 MB）+ `tools/` `docs/` `skills/`；最大单文件 76.7 MB；**不用 LFS** |
| Release 附件 | 3174 MB | `plan1_cloudbreak_rgba.zip`（1905 MB / 690 帧）、`interlude_231_ext_rgba.zip`（1269 MB / 675 帧） |

两组 PNG 序列必须整组提供——AE 按"序列"引用，少一帧时长就变。

> 精简规则、清理脚本与逐帧比对的完整执行记录见 [share-retrospective.md](share-retrospective.md)。

---

## 附录 A：素材版本目录（38 个，按时间）


| 日期 | 目录 | 文件数 | 用途 |
|---|---|---|---|
| 11-26 | `assets\`（audio / chars / lineart / scenes） | 1 / 8 / 18 / 19 | 首版基础素材 |
| 11-27 | `overlays` / `user_art` | 1 / 17 | 用户提供的美术 |
| 11-28 | `blender_3d` / `comfy_scenes` / `v12_local` | 32 / 16 / 4 | Blender 中间产物、AI 生成稿 |
| 11-30 | `v15_linespace_fall` | 8 | 3D 线空间坠落 |
| 12-01 | `interlude2_plan1` / `morph_sequences` | 14 / 139 | 间奏云破、形变序列 |
| 12-02 | `anima_redo` / `chorus1_highangle` / `f024_leap_4k` / `f024_mirrored_city_seq` / `p3_cutin` / `user_imported` / `v11_curated` | 12 / 15 / 15 / **212** / 5 / 11 / 13 | 大升级 v2 的素材 |
| 12-03 | `chain_a_3d` / `chain_b_end_3d` / `f038_f039_bridge` / `f039_pupil_dive` / `p3r_new02_demo` | 61 / 11 / 6 / 2 / 11 | 分镜级重构 |
| 12-04 | `chain_c_v2` / `f043_night_to_dawn` / `final_chorus_manga` | 14 / 8 / 27 | Bridge v2/v3、漫画终章 |
| 12-05 | `anima_v2_review` | 114 | 审片副本 |
| 12-06 | `v12_f027_f028` | 11 | 云破段 |
| 12-07 | `v13_f033_f034_review` | 7 | F033/F034 复审 |
| 12-08 | `v14_clean_blue_and_solo` / `v15_ruin_3d` / `v15_street_3d` | **511** / 15 / 6 | Solo 试错（大量存量） |
| 12-10 | `f035_f038_pullback` / `v20_user_cutouts` | 7 / 10 | 邮筒、用户抠图 |
| 12-11 | `chain_a_3d`(更新) / `ornaments` / `v12_batch2` / `v15_tokyo_3d` / `v22_film_frames` | 61 / 61 / 6 / **1404** / 32 | Tokyo 实拍、胶片帧 |

## 附录 B：64 个工程快照（节选，完整列表见 `backups\`）


```
11-26 23:48   23.1 MB  UserSaved_2348                     ← 首版
11-27 17:43   27.8 MB  PreV41_1743                        ← v4 导演版
11-28 11:10   37.0 MB  PreV8_SceneCoupled                 ← 场景耦合转场
11-28 21:07   25.8 MB  PreV13_20261129                    ← 体积回落（清素材）
11-30 00:44   30.1 MB  preV16                             ← v16 精选转场
11-30 22:31   36.4 MB  pre_outro_and_tr_clean             ← 尾声 + 全局转场清理
12-02 22:37   49.4 MB  v16_pre_master_merge               ← 大升级 v2 前
12-03 23:40   57.9 MB  pre_f043_f044_merge                ← 分镜合入密集期
12-04 15:51   60.2 MB  pre_fc_manga                       ← 漫画终章前
12-05 19:05   63.6 MB  _pre_batch1_fix                    ← batch1 前
12-07 23:07   59.2 MB  pre_cleanblue_p3r_20261208         ← 清脏调色前
12-09 17:22   63.8 MB  pre_v20_split_20261209             ← SOLO/BRIDGE 拆分前
12-10 13:36   70.1 MB  pre_tailtrim_20261210              ← 尾段精剪前
12-11 10:55   69.9 MB  pre_v24_20261211                   ← v24 合入前
12-11 20:22   75.3 MB  pre_v10_20261211                   ← 最终落定
```

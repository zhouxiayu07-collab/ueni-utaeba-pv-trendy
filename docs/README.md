# 过程文档

这个仓库除了工程与素材，还带着"它是怎么做出来的"三份记录。按阅读顺序：

| # | 文件 | 行数 | 读它能知道什么 |
|---|---|---|---|
| 1 | [iteration-history.md](iteration-history.md) | 740 | 11-26 → 12-12 的完整建造史：17 天时间线、需求到改动的映射、远程执行记录、Blender/ComfyUI 协作、八个阶段、七条版本线、返工热点、六类技术坑 |
| 2 | [user-quotes.md](user-quotes.md) | 2895 | 8 个会话 / 634 条需求原话，带 step 号，按时间归档（已脱敏、已去掉情绪化反问） |
| 3 | [share-retrospective.md](share-retrospective.md) | 504 | 分享包本身是怎么造的：克隆策略、隐藏层清理规则、114 帧逐像素比对、发布拆分 |

## 怎么读

- 想快速判断"这工程值不值得看" → 读 [iteration-history.md](iteration-history.md) 的 §1 和 §7
- 想知道某个效果当初是怎么调出来的 → 读 [user-quotes.md](user-quotes.md)，按 §一 的会话索引定位
- 想复现"怎么在不动原工程的前提下做分享版" → 读 [share-retrospective.md](share-retrospective.md)

## 说明

- 文档中的系统路径统一写作 `%USERPROFILE%`，外链已去掉追踪参数
- 工程内的歌词与音轨已占位化，文档中的歌词引用同样已泛化，详见 [../NOTICE.md](../NOTICE.md)
- 文档里的时间、帧号、字节数均取自构建日志与 `.aep` 二进制实测，不是估算

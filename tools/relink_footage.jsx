#target aftereffects
// ============================================================
// relink_footage.jsx —— 重新链接素材到本工程同级的 footage/ 文件夹
//
// 用途：AE 用「绝对路径」保存素材引用。仓库 clone 到别的位置、
//       或换电脑后，工程会显示素材丢失（彩条）。
//       在 AE 里运行本脚本即可全部接回。
//
// 用法：
//   1. 先保存工程（File > Save），确保 project/*.aep 与本脚本同盘可写
//   2. AE 菜单：File > Scripts > Run Script File...  选中本文件
//   3. 等提示框出现结果
//
// 说明：只修改当前打开工程的素材引用，不移动/不改写任何素材文件。
// ============================================================
(function () {
  var P = app.project;
  if (!P.file) {
    alert("请先保存工程（File > Save）再运行本脚本。");
    return;
  }
  var projDir = P.file.parent;
  var root = new Folder(projDir.fsName + "/footage");
  if (!root.exists) {
    alert("在本工程同级目录找不到 footage 文件夹：\n" + root.fsName +
          "\n\n请确认 footage/ 与 project/ 在同一层目录下。");
    return;
  }

  function relKey(base, full) {
    var b = base.replace(/\\/g, "/").toLowerCase();
    var f = full.replace(/\\/g, "/").toLowerCase();
    if (f.indexOf(b) === 0) {
      var r = f.substring(b.length);
      if (r.charAt(0) === "/") r = r.substring(1);
      return r;
    }
    return f;
  }

  // ---------- 建立 footage/ 索引 ----------
  var map = {}, names = {}, nf = 0;
  var stack = [root], guard = 0;
  while (stack.length > 0 && guard < 60000) {
    var dir = stack.pop();
    var items = dir.getFiles();
    for (var i = 0; i < items.length; i++) {
      var f = items[i];
      if (f instanceof Folder) {
        stack.push(f);
      } else {
        var key = relKey(root.fsName, f.fsName);
        map[key] = f;
        var bn = f.name.toLowerCase();
        if (!names[bn]) names[bn] = [];
        names[bn].push(f);
        nf++;
        guard++;
      }
    }
  }

  // ---------- 逐个素材重新链接 ----------
  var nTotal = 0, nDone = 0, nSkip = 0, nFail = 0;
  var failed = [];
  for (var k = 1; k <= P.numItems; k++) {
    var it = P.item(k);
    if (!(it instanceof FootageItem)) continue;
    var src = null;
    try { src = it.mainSource; } catch (e0) {}
    if (!(src instanceof FileSource)) continue;
    nTotal++;

    var cur = null;
    try { if (src.file) cur = src.file.fsName; } catch (e1) {}
    if (!cur) { try { cur = src.missingFootagePath; } catch (e2) {} }
    if (!cur) { nSkip++; continue; }

    // 已指向 footage/ 且文件存在 -> 跳过
    var already = relKey(root.fsName, cur);
    if (map[already] && map[already].exists) { nSkip++; continue; }

    // 用路径尾部逐段尝试匹配（robust 于任意旧前缀）
    var parts = cur.replace(/\\/g, "/").split("/");
    var found = null;
    for (var n = parts.length - 1; n >= 1 && !found; n--) {
      var tail = parts.slice(parts.length - n).join("/").toLowerCase();
      if (map[tail]) found = map[tail];
    }
    if (!found) {
      // 退化为按文件名找（仅当唯一时采用）
      var bn2 = parts[parts.length - 1].toLowerCase();
      if (names[bn2] && names[bn2].length === 1) found = names[bn2][0];
    }
    if (!found) {
      nFail++;
      failed.push(it.name + "  <-  " + cur);
      continue;
    }

    var isStill = true;
    try { isStill = src.isStill; } catch (e3) {}
    var isImg = /\.(png|jpe?g|exr|tif|tiff|psd|tga|dpx|hdr)$/i.test(found.name);
    try {
      if (!isStill && isImg) { it.replaceWithSequence(found, true); }
      else { it.replace(found); }
      nDone++;
    } catch (e4) {
      nFail++;
      failed.push(it.name + "  !!  " + e4.toString());
    }
  }

  var msg = "素材索引：" + nf + " 个文件\n" +
            "文件型素材：" + nTotal + " 个\n" +
            "已重新链接：" + nDone + "\n" +
            "无需改动：" + nSkip + "\n" +
            "失败：" + nFail;
  if (nFail > 0) {
    msg += "\n\n失败明细（前 15 条）：\n";
    for (var q = 0; q < failed.length && q < 15; q++) msg += "  " + failed[q] + "\n";
  }
  alert(msg);
})();

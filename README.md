# 七宗罪 · 暗面图鉴

> 十五道题，测出你心里最深的那个罪。

在线体验：**https://cyc20261.github.io/seven-deadly-sins/**
安卓安装包：见 [Releases](https://github.com/cyc20261/seven-deadly-sins/releases)

15 道题的娱乐向人格测评。单人作答，约 3 分钟，出结果后可生成一张可保存/分享的结果卡。

纯静态前端（HTML + CSS + 原生 JS），**无框架、无构建、无后端、无任何网络请求** —— 断网也能完整跑通。

---

## 它长什么样

| 封面 | 七罪图鉴 | 答题 |
|---|---|---|
| 七罪同框版画 + 金线装帧 | 七个原型各一张卡 | 一题一屏，点选自动进入下一题 |

结果页：主罪巨幅插画 → 判定语 → 暗面档案（关键词 / 两面性 / 建议）→ 灵魂构成雷达 → 七罪序列 → 主罪 × 次罪组合解读 → 生成 1080×1440 结果卡。

截图在 [`store/`](store/) 里，共 5 张。

---

## 目录

```
.
├─ index.html               入口（单页，视图全在 JS 里）
├─ manifest.webmanifest     PWA 清单（可添加到主屏，全屏竖屏）
├─ assets/
│  ├─ theme.css             全部样式（暗黑图鉴风设计系统）
│  ├─ app.js                全部逻辑与文案（题库、七罪数据、评分、五个视图、结果卡 canvas）
│  ├─ icon-192 / 512 / 180  应用图标
│  └─ sins/webp/            七罪插画 + 封面图（1080 宽 WebP，共约 2.4MB）
├─ android/                 安卓工程（WebView 外壳 + 一键打包脚本）
├─ store/                   上架素材：5 张预览图、图标、上架资料
└─ README.md
```

---

## 本地运行

```bash
python -m http.server 8080
# 打开 http://127.0.0.1:8080
```

> 直接双击 `index.html` 也能看，但 `file://` 下浏览器会限制 canvas 导出，**结果卡会生成失败**，其余功能正常。

---

## 计分规则

- 15 道题，5 级量表（非常不符合 → 非常符合，记 1–5 分）。
- 七个维度各自取平均分后归一到 0–100：`round(维度总分 / (5 × 该维度题数) × 100)`。
- 题量分布：傲慢 3 题（第 1、2、15 题），其余各 2 题；未答按 1 分计。
- 取分数最高的两个维度：第一名为主罪，第二名作「暗处的回声」参与组合解读。

## 改内容

| 想改什么 | 改哪里 |
|---|---|
| 题目文案 | `assets/app.js` 的 `QUESTIONS` 数组 |
| 七罪的名称 / 文案 / 配色 / 插画 | `assets/app.js` 的 `SINS` 数组 |
| 量表措辞 | `assets/app.js` 的 `SCALE` |
| 免责声明 | `assets/app.js` 的 `DISCLAIMER` |
| 配色、字号、间距 | `assets/theme.css` 顶部的 `:root` 变量 |

改完刷新浏览器即可，没有任何编译步骤。

---

## 安卓安装包

`android/` 是一个不依赖 Android Studio / Gradle 的极简 WebView 外壳（只有一个 `MainActivity.java`），打包脚本走 `aapt2 → javac → d8 → zipalign → apksigner`，约 15 秒出包：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File android/build.ps1
```

需要 JDK 17 与 Android SDK（platform 34 + build-tools 34.0.0）。脚本里把 SDK 路径放在纯英文目录（`C:\sins-sdk`）——`aapt2`、`d8` 不支持中文路径，会报 `Illegal byte sequence`。

### 打包坑：Android 11+ 装不上（INSTALL_PARSE_FAILED_RESOURCES_ARSC_COMPRESSED）

当 targetSdkVersion >= 30 时，系统要求 APK 里的 resources.arsc 必须是**不压缩存储**且 4 字节对齐，否则新系统会直接拒绝安装（旧系统却能装，非常容易误判成「个别机型不兼容」）。TapTap 用 vivo X200 / 荣耀 400 实测「无法安装」就是这个原因。

本工程的 aapt2 link 产物要经 Python 重新打包（修正 Windows 反斜杠条目名），那一步会顺手把 resources.arsc 一起 deflate，所以 android/_tools/fixapk.py 里对它单独用 ZIP_STORED，并自带断言；之后照常 zipalign -f 4 对齐、apksigner 签名。

```bash
python -c "import zipfile;z=zipfile.ZipFile('app.apk');print([(i.filename,i.compress_type) for i in z.infolist() if i.filename=='resources.arsc'])"
# 期望 [('resources.arsc', 0)]，0 = stored；同时 header_offset % 4 应为 0
```

---

## 说明

- 本测试仅供趣味娱乐参考，不构成任何专业心理评估或诊断依据。
- 应用不收集任何个人信息：不联网、不上报、无第三方 SDK，作答记录只存在浏览器 `localStorage`（键名 `sintest.v1`），清除浏览器数据即消失。
- 代码可自由阅读与学习；`assets/sins/` 下的插画版权归原作者所有，请勿直接商用。

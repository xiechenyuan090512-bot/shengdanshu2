# 圣诞树 · 助力宝贝回家

这是一个可部署到 **GitHub Pages** 的静态网页项目，入口文件是 `index.html`。不需要电脑，也不需要 Node.js 或构建工具。

## 构建 Android APK

本项目原本是静态网页；现在增加了一个 Android WebView 外壳，网页文件仍保留在仓库根目录，
同时复制到 `app/src/main/assets/www/` 供 APK 加载。

1. 将整个项目目录中的文件上传到 GitHub 仓库根目录（不要只上传 `index.html`）。
2. 推送到仓库后，打开 GitHub 仓库的 **Actions**。
3. 进入 **Build APK** 工作流，等待构建成功。
4. 打开成功的运行记录，在 **Artifacts** 中下载 `shengdanshu-debug-apk`。
5. 解压下载的 ZIP，里面的 `app-debug.apk` 可安装到 Android 手机上。

APK 使用 WebView 加载本地网页资源。Three.js 当前没有随源码附带本地库文件，
因此 3D 场景仍会尝试从 jsDelivr / unpkg 下载 Three.js，需要设备可以访问网络。
官方寻人图片和数据仍按原项目配置；本次没有替换或伪造相关资料。

构建配置使用 Android Gradle Plugin 8.7.3、Gradle 8.9 和 JDK 17。
这些版本相互兼容；Android Gradle Plugin 8.7 的最低 Gradle 版本为 8.9，要求 JDK 17。

## 本次修复

- 开场寻人资料默认从仓库内的 `data/posters.json` 加载，不再因为原代码中的接口地址为空而跳过刷新。
- 增加开场“刷新”按钮、超时处理和缓存绕过；首次同步完成后才进入后续动画，避免 3 秒时限导致结果还没显示就切屏。
- JSON 接口支持数组、`{ "items": [...] }`、`{ "data": [...] }` 三种常见结构。
- 没有官方海报/照片时显示明确占位，不生成、不拼接、不修改任何人物肖像。
- 圣诞树改为有起伏枝层的 3D 树体，并增加金色环绕灯带、彩色装饰球、雪地底座和星环。
- 降低手机端渲染像素比，兼顾清晰度和性能。

## 本次更新：音乐 / 圣诞树 / 动画

- **背景音乐**：换成你提供的 MP3，放在 `audio/bgm.mp3`（APK 用的是 `app/src/main/assets/www/audio/bgm.mp3`，两处都要有）。
  以后想换歌，直接覆盖这个文件即可；也可以在 `config.js` 里改 `bgmUrl`。
  使用 Web Audio 无缝循环；浏览器要求首次触摸/点击后才会出声，Android APK 内会自动播放。
  海报墙退场后右上角出现音乐开关，静音状态会被记住；切到后台会自动暂停。
- **圣诞树**：不再是光滑圆锥，而是 700 多片带针叶纹理的枝叶，枝条向外斜伸并自然下垂，
  配有可见的树干、暗色内芯（产生深浅与体积感）、挂在枝梢上会轻摆的彩球、金色彩带、彩灯、礼物盒和雪丘。
  便签现在用细绳挂在树上并随风摇晃。
- **动画**：
  - 开场寻人资料墙更柔和地淡出；便签从上方落下并轻轻浮动，退场时向上飘走。
  - 心愿墙从中心向外依次展开，轻微漂浮和视差；结束时心愿从外圈向中心汇聚，闪光后生出圣诞树。
  - 圣诞树由下往上逐层“长”出（带旋转和回弹），随后彩带绕树、彩球弹出、礼物落地、彩灯自下而上点亮、星星从天而降。
  - 镜头从高处缓缓推近；拖动带惯性，停手 3 秒后自动旋转；支持双指/滚轮缩放（电脑上可用鼠标拖动）。
  - 彩灯在“随机闪烁”和“流水”两种模式间缓慢切换，另有绕树上升的金色微光和更自然的飘雪。

## 只用手机上传 GitHub

### 1. 下载和解压

下载本项目 ZIP，在手机“文件 / Files”应用中点开 ZIP 并解压。不要把 ZIP 文件本身直接当网页上传，GitHub Pages 不会自动替你解压。

### 2. 创建仓库

在浏览器打开 GitHub 并登录，点 **New repository** 新建仓库。若希望网站公开访问，按自己的隐私需要选择仓库可见性；公开的 GitHub Pages 网站任何人都能访问。

### 3. 上传根目录文件

进入仓库，点 **Add file → Upload files**，先上传解压目录最外层的：

- `audio/bgm.mp3`（背景音乐；需要保留 `audio` 文件夹，手机网页不能保留文件夹时，可在 GitHub 里用 **Create new file** 建好 `audio/` 路径后再上传，或改用电脑上传）
- `index.html`
- `config.js`
- `.nojekyll`
- `README.md`

### 4. 在手机上补建数据文件

若手机文件选择器不方便保留文件夹结构，直接在 GitHub 网页中点 **Add file → Create new file**：

- 文件名填写 `data/posters.json`（斜杠会创建 `data` 文件夹），把 ZIP 中同名文件的内容粘贴进去，然后 Commit。
- 可选地再创建 `posters/README.md`。只有要上传官方原图时才需要 `posters` 文件夹。

注意：`data/posters.json` 是开场刷新功能所需的文件，不能漏掉。`vendor/` 不需要上传也能运行，因为页面会尝试从 CDN 加载 Three.js。

### 5. 开启 GitHub Pages

进入仓库 **Settings → Pages**，在 **Build and deployment** 的 **Source** 里选 **Deploy from a branch**；分支选择 `main`，目录选择 `/ (root)`，然后保存。稍后页面会给出网站地址。GitHub 官方步骤见：[配置 GitHub Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 更新寻人资料

默认数据文件是 `data/posters.json`。编辑其中的 JSON 数组并 Commit 后，下一次打开网页会重新读取。

每条记录支持这些字段：

- `posterImage`：官方发布的整张寻人启事图片路径，例如 `posters/1.jpg`。
- `photo`：官方发布的照片路径；只放入已由权威渠道发布、可公开使用的真实图片。
- `code`、`title`、`name`、`gender`、`birth`、`missingDate`、`place`、`extra`、`feature`：寻人信息字段。
- `headBlue`、`sideText`、`leftPhotoTag`、`bottomTag`：版式字段。

把官方原图上传到 `posters/` 后，将对应记录的 `posterImage` 改成相对路径，例如 `posters/1.jpg`。没有原图时保持空字符串即可，页面会显示文字资料和“官方照片未配置”占位。

## 可选：改用外部官方数据接口

编辑 `config.js`：

```js
window.APP_CONFIG = {
  posterApiUrl: 'https://你的官方接口地址',
  posterTimeoutMs: 10000,
  posterIntroMs: 5200,
  threeLocalPath: './vendor/three.min.js'
};
```

外部接口必须允许浏览器跨域读取（CORS），并返回 JSON 数组，或 `{ "items": [...] }` / `{ "data": [...] }`。若接口没有 CORS 权限，建议把获得授权的资料整理进 `data/posters.json`，不要尝试绕过对方服务器限制。本项目没有绑定未经确认的官方 API。

## Three.js 依赖

页面优先加载 `vendor/three.min.js`；如果该文件不存在，就从 jsDelivr / unpkg 加载 Three.js 0.128.0。因此默认版本需要网络连接。若需离线运行，可从 Three.js 官方发行包获取对应版本的 `build/three.min.js`，放入 `vendor/three.min.js`。

## 项目目录

```text
.
├── index.html
├── config.js
├── audio/
│   └── bgm.mp3
├── .nojekyll
├── README.md
├── data/
│   └── posters.json
├── posters/
│   └── README.md
└── vendor/
    └── README.md
```

## 发布前请核对

你上传的原始 HTML 没有附带 `posters/1.jpg` 到 `posters/9.jpg`，也没有提供可用的官方 API 地址。因此我没有伪造、搜索或下载任何人物图片；内置资料沿用原文件中的文字内容，图片路径留空。原文件中有重复记录，我也没有擅自删除或更改。公开发布前请核实每条资料是否仍然有效，并以权威寻人渠道为准。


## 本次视觉与照片修复

- 开场寻人墙调整为手机端双列、桌面端三列，放大照片与资料字号，并增加海报边框、层次光影和照片完整显示。
- 为寻亲编号 6077 的尹畅接入“宝贝回家”官方登记页对应的原始照片与来源链接；重复展示的同一条记录同步使用该照片。
- 其他记录没有找到可确认身份的官方照片，继续显示“暂未取得官方照片”，不会用合成人像或相似图片冒充。
- 便签升级纸纤维、颗粒、折痕、胶带、卷角与多层投影；3D 便签增加薄纸厚度、粗糙纸面材质和更自然的暖色光照。
- 远端资料支持 `photoUrl`、`portrait`、`imageUrl`、`picture` 等常见图片字段；优先加载清晰原图，不强制裁切照片。

尹畅照片来源：[宝贝回家官方登记页（编号 6077）](https://baobeihuijia.com/bbhj/contents/3/1046.html)。

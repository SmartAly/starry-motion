# Starry Motion

![Starry Motion — 100 个组件 · 9 大分类](docs/preview.svg)

**Live demo:** https://smartaly.github.io/starry-motion/

中文 UI/UX 微动效组件库：100 个组件、9 大分类（按钮 12 / 开关与选择 12 / 表单与输入 12 / 导航与标签 10 / 卡片与内容 12 / 反馈与加载 12 / 文字与光标 10 / 数据与图表 10 / 商业与工具 10），含搜索（桌面+移动端）、分类筛选、收藏、暗黑/浅色切换、复制 Prompt、查看代码（真实可运行源码片段）。

`index.html` 是构建产物：单文件、零 CDN、离线可用（Tailwind 已预编译、Phosphor 图标已子集内嵌、字体走系统栈）。**不要直接编辑 `index.html`**，改 `src/` 后重新构建。

## 构建

```bash
node build.mjs        # src/ → index.html，无需联网、无需 npm install
```

本地预览：直接打开 `index.html`，或 `python3 -m http.server` 后访问 http://localhost:8000。

## 目录结构

```
src/
  shell.html          页面骨架（顶栏/Hero/筛选/网格/弹窗），占位符由 build 注入 CSS/JS
  styles.css          自定义样式（动效 CSS 全在这里）
  globals.js          组件注册表 SM_COMPONENTS + logo SVG
  components/         组件定义，按分类分文件，每项 { id, title, subtitle, category, preview }
    01-buttons.js     按钮
    02-toggles.js     开关与选择
    03-forms.js       表单与输入
    04-navigation.js  导航与标签
    05-cards.js       卡片与内容
    06-feedback.js    反馈与加载
    07-text.js        文字与光标
    08-data.js        数据与图表
    09-business.js    商业与工具
  demos.js            全部交互绑定，每个区块以 document.querySelectorAll('[data-demo="键名"]') 开头
  app.js              应用逻辑：状态/筛选/渲染/收藏/弹窗/搜索/代码片段拼装
  vendor/
    tailwind.css      Tailwind 预编译产物（勿手改）
    phosphor.css      Phosphor 图标子集（勿手改）
scripts/vendor.mjs    重新生成 vendor（见下）
build.mjs             构建脚本
docs/                 logo.svg / favicon.svg / preview.svg
```

## 上新一个组件（三步）

1. 在对应分类文件 `src/components/0X-*.js` 的数组里加一项：

   ```js
   {
     id: 'my-effect', title: '我的动效', subtitle: 'My Effect', category: '按钮',
     preview: `<button data-demo="my-effect" class="...">点我</button>`
   },
   ```

   动效专用 CSS 加到 `src/styles.css`；`category` 必须是已有 9 类之一（新分类还要改 `src/app.js` 的 `CATEGORIES`）。

2. 需要 JS 交互时，在 `src/demos.js` 的 `bindDemos()` 里加一个区块，**保持写法与缩进**（build 靠它抽取代码片段）：

   ```js
     // 我的动效
     document.querySelectorAll('[data-demo="my-effect"]').forEach(el => {
       if (el.dataset.bound === '1') return;
       el.dataset.bound = '1';
       el.addEventListener('click', () => { /* ... */ });
     });
   ```

   纯 CSS 动效可跳过这步。「查看代码」会自动拼出该组件的预览 HTML + 相关 CSS + 这段 JS，组成可直接运行的完整页面。

3. 跑 `node build.mjs`。若用到了新的 Tailwind 类名或 Phosphor 图标，先跑 `node scripts/vendor.mjs` 重新生成 vendor（需联网 + python3 fontTools），再 build。

## License

MIT © 2026 訾亚磊 (Aly). See [LICENSE](./LICENSE).

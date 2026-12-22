# Starry Motion

[![Starry Motion — 100 个组件 · 9 大分类](docs/preview.svg)](docs/preview.svg)

**Live demo:** [https://smartaly.github.io/starry-motion/](https://smartaly.github.io/starry-motion/)

中文 UI/UX 微动效组件库：100 个组件、9 大分类（按钮 12 / 开关与选择 12 / 表单与输入 12 / 导航与标签 10 / 卡片与内容 12 / 反馈与加载 12 / 文字与光标 10 / 数据与图表 10 / 商业与工具 10），含搜索（桌面+移动端）、分类筛选、收藏、暗黑/浅色切换、复制 Prompt（含完整可运行组件代码与 AI 移植指令）、查看代码（真实可运行源码片段）。

`index.html` 是构建产物：单文件、零 CDN、离线可用（Tailwind 已预编译、Phosphor 图标已子集内嵌、字体走系统栈）。**不要直接编辑 `index.html`**，改 `src/` 后重新构建。

## 复制 Prompt（AI 移植说明）

点击卡片上的「复制 Prompt」，会生成一段结构化、可直接发给 AI 的移植指令（包含组件完整单文件 HTML/CSS/JS 代码）：

- 预留 **`[插入位置]`** 与 **`[替换目标]`** 两个槽位，方便指定接入位置
- 要求 AI 先确认目标项目的框架（React / Vue / Svelte / 原生 HTML 等）、样式方案与主题机制，再按项目约定改写
- 明确保留动效时长、缓动曲线（弹簧与常规过渡）、双主题变量映射、键盘可达性、触摸反馈及 `prefers-reduced-motion` 处理

## 环境要求

- **日常构建与校验**：Node.js **>= 18**（推荐 LTS）。`build.mjs` 与 `scripts/check.mjs` 均为零依赖原生 ESM 脚本，无需联网、无需 `npm install`。
- **重新生成 vendor（仅新增 Tailwind 类名或 Phosphor 图标时需要）**：需联网，以及 `python3`（含 `fontTools` 与 `brotli`）。
  - Tailwind CSS 已在 `package.json` 的 `devDependencies` 中锁定为 `3.4.17`（不升级 v4，以保持构建与样式行为稳定）。
  - `scripts/vendor.mjs` 仍会从 `https://unpkg.com/@phosphor-icons/web@2.1.1/src/{regular,fill}/` 拉取图标字体与样式元数据并按需子集化内嵌。

## 构建与校验

```bash
node build.mjs        # src/ → index.html，无需联网、无需 npm install
node scripts/check.mjs  # 校验组件 ID 唯一性、分类计数、data-demo 抽取与 index.html 结构
```

也支持通过 `package.json` 脚本运行：

```bash
npm run build         # 等价于 node build.mjs
npm run check         # 等价于 node scripts/check.mjs
npm run vendor        # 等价于 node scripts/vendor.mjs（需联网 + python3 fontTools/brotli）
```

本地预览：直接打开 `index.html`，或运行 `python3 -m http.server` 后访问 `http://localhost:8000`。

## 目录结构

```text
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
  app.js              应用逻辑：状态/筛选/渲染/收藏/弹窗/搜索/代码片段拼装/Prompt 生成
  vendor/
    tailwind.css      Tailwind 预编译产物（勿手改）
    phosphor.css      Phosphor 图标子集（勿手改）
scripts/
  check.mjs           零依赖一致性与完整性校验脚本
  vendor.mjs          重新生成 vendor（见「环境要求」）
build.mjs             构建脚本
package.json          脚本入口与 devDependencies（锁定 tailwindcss@3.4.17）
CHANGELOG.md          版本变更记录
docs/                 logo.svg / favicon.svg / preview.svg
.github/
  ISSUE_TEMPLATE/     Bug 反馈与新组件/功能建议模板
  workflows/          CI 构建一致性校验（verify-build.yml）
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
2. 需要 JS 交互时，在 `src/demos.js` 的 `bindDemos()` 里加一个区块，**保持写法与缩进**（`build.mjs` 靠它抽取代码片段）：
   ```js
     // 我的动效
     document.querySelectorAll('[data-demo="my-effect"]').forEach(el => {
       if (el.dataset.bound === '1') return;
       el.dataset.bound = '1';
       el.addEventListener('click', () => { /* ... */ });
     });
   ```
   纯 CSS 动效可跳过这步。「查看代码」会自动拼出该组件的预览 HTML + 相关 CSS + 这段 JS，组成可直接运行的完整页面。
3. 运行 `node build.mjs && node scripts/check.mjs`。若用到了新的 Tailwind 类名或 Phosphor 图标，先运行 `node scripts/vendor.mjs` 重新生成 vendor，再 build 并提交 `index.html`。

## 贡献与反馈

提交前请确保 `node build.mjs`、`git diff --exit-code index.html` 与 `node scripts/check.mjs` 均通过（PR 到 `main` 时 CI 会自动执行相同校验）。发现问题或想推荐新组件，欢迎使用 `.github/ISSUE_TEMPLATE/` 中的模板提交 Issue。

## License

MIT © 2026 訾亚磊 (Aly). See [LICENSE](LICENSE).

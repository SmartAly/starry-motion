# Changelog

All notable changes to Starry Motion will be documented in this file.

## [Unreleased]

### Removed
- 液态玻璃按钮、拉绳灯开关、优惠券应用、荧光笔划过、动态柱状图（组件总数 100 → 95）
- 二维码分享卡片（组件总数 95 → 94）
- 组件预览元素描边（靠背景色/阴影区分，功能性虚线与加载环保留）

### Fixed
- 支付完成勾环：恢复原胶囊样式，点击图标弹跳反馈

### Added
- Lucian 六组件英文集成：选择控件组 #433、日期选择器 #431、语言选择器 #448、登机牌撕票 #461、工具执行批准 #455、支付方式选择 #443（MIT License (c) 2026 Seokwoooo，组件总数 95 → 101）
- 删除确认弹窗（Delete Confirm Dialog，英文文案；改编自 Lucian UX/UI Prompt #436，MIT License (c) 2026 Seokwoooo，归入反馈与加载，组件总数 94 → 95）
- `scripts/check.mjs`：零依赖校验脚本（组件 ID 唯一性、分类计数、`data-demo` 代码块抽取及 `index.html` 结构检查）
- `.github/workflows/verify-build.yml`：push/PR 到 `main` 时自动执行 `node build.mjs`、校验 `index.html` 与 `src/` 一致性并运行 `node scripts/check.mjs`
- `.github/ISSUE_TEMPLATE/`：Bug 反馈与新组件/功能建议模板
- `package.json`：统一管理 `build` / `check` / `vendor` 脚本，锁定 `tailwindcss` 为 `3.4.17`（零运行时依赖）
- `CHANGELOG.md`：记录版本演进历史

### Changed
- `README.md`：同步「复制 Prompt」功能说明、本地环境要求、校验命令与目录结构
- `.gitignore`：保留现有忽略规则并补充 `node_modules/`、`.vscode/`、`.idea/`、`Thumbs.db`

## [1.0.0] - 2026-12-22

### Added
- Lucian 六组件英文集成：选择控件组 #433、日期选择器 #431、语言选择器 #448、登机牌撕票 #461、工具执行批准 #455、支付方式选择 #443（MIT License (c) 2026 Seokwoooo，组件总数 95 → 101）
- `66baa6b` — 增强「复制 Prompt」功能：生成含完整可运行组件代码与 AI 移植指令（含 `[插入位置]` / `[替换目标]` 槽位、双主题与无障碍要求）的 Prompt
- `076c303` — 首发 Starry Motion：100 个中文 UI/UX 微动效组件、9 大分类、搜索、筛选、收藏、暗黑/浅色切换、查看代码及零 CDN 单文件构建流程
- `bcd4cfa` — Initial commit

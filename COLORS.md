# Starry Motion Color System

本文档定义 `SmartAly/starry-motion` 的语义色彩 Token 规范、3 阶暗色表面体系与迁移说明。

## 1. 语义 CSS 自定义属性（`src/styles.css`）

在保留原有 `--spring`、`--smooth` 缓动变量的基础上，新增 `:root` 与 `.dark` 双主题语义色彩 Token：

| Token | 浅色模式 (`:root`) | 暗黑模式 (`.dark`) | 用途说明 |
| :--- | :--- | :--- | :--- |
| `--sm-bg` | `#f4f4f5` | `#0a0a0d` | 页面/卡片舞台底色（Tier 1） |
| `--sm-surface` | `#ffffff` | `#141418` | 卡片、输入框、控件表面（Tier 2） |
| `--sm-surface-elevated` | `#fafafa` | `#18181f` | 浮层、下拉菜单、堆叠卡片（Tier 3） |
| `--sm-border` | `rgba(24, 24, 27, 0.12)` | `rgba(255, 255, 255, 0.08)` | 常规描边与分隔线 |
| `--sm-text` | `#18181b` | `#f4f4f5` | 主文字颜色 |
| `--sm-muted` | `#71717a` | `#a1a1aa` | 次级文字与说明文案 |
| `--sm-accent` | `#6366f1` | `#6366f1` | 主强调色（`indigo-500`） |
| `--sm-success` | `#10b981` | `#10b981` | 成功 / 完成 / 解锁态（`emerald-500`） |
| `--sm-warning` | `#f59e0b` | `#f59e0b` | 警告 / 评分 / 提示（`amber-500`） |
| `--sm-danger` | `#f43f5e` | `#f43f5e` | 危险 / 删除 / 收藏（`rose-500`） |
| `--sm-info` | `#38bdf8` | `#38bdf8` | 信息 / 辅助渐变（`sky-400`） |

## 2. 3 阶暗色表面收敛规则

原仓库并存的 8+ 组深色表面 hex 收敛如下：

- **Tier 1 舞台底色 `--sm-bg` (`#0a0a0d`)**：100 个 `.preview-stage` 舞台底色
- **Tier 2 控件/卡片面 `--sm-surface` (`#141418`)**：收敛 `#16161b`（修复 `search-auto` 同组件内 `#141418`/`#16161b` 冲突）、`#111116`（`shimmer-cta`）、`#111114`、`#0f0f12`
- **Tier 3 浮层/弹层面 `--sm-surface-elevated` (`#18181f`)**：`dropdown-menu`、`card-stack`、`swipe-msg`
- **保留的对比色例外**：`#040405`（极深外壳黑底）、`#27272a`（`.elastic-switch` 轨道）

## 3. 中性色与语义色约定

- **中性色统一为 `zinc`**：与 `#0a0a0d` / `#141418` / `#18181f` 这套微冷炭黑表面最协调。若后续你想切回偏冷蓝灰的 `slate`，只需把 `scripts/migrate-colors.mjs` 中的 `slate` → `zinc` 映射反向替换即可。
- **保留 5 个语义强调色**：`indigo`、`emerald`、`amber`、`rose`、`sky`。
- **保留功能性多色展示组件**：`color-picker`、`radial-fab`、`theme-palette`、`confetti-burst`（含唯一 `pink` 彩带渐变）。

## 4. 对「查看代码 / 复制 Prompt」便携性的影响

- `scripts/migrate-colors.mjs` 仅将组件 HTML 中的 `slate-*` 统一替换为标准 Tailwind 类 `zinc-*`，并收敛硬编码暗色 hex，**不会破坏单文件源码片段的独立可运行性**。
- 新加入 `src/styles.css` 的 `:root` / `.dark` 变量供全站与新组件逐步复用；导出到 AI Prompt 时，AI 仍可按目标项目的主题变量直接映射。

## 5. 本地应用与验证命令

可独立于 `starry-motion-bugfixes.patch` 应用，也可在其后应用：

```bash
unzip -o starry-motion-color-tokens.zip scripts/migrate-colors.mjs scripts/check.mjs COLORS.md
git apply --check starry-motion-color-tokens.patch && git apply starry-motion-color-tokens.patch
node scripts/migrate-colors.mjs --dry-run
node scripts/migrate-colors.mjs
```

随后重建并校验（因为新增了 `zinc-*` 类名，**请先联网执行一次 `node scripts/vendor.mjs`** 确保 `src/vendor/tailwind.css` 涵盖全部 `zinc-*` 工具类）：

```bash
node scripts/vendor.mjs && node build.mjs && node scripts/check.mjs
git add src/styles.css src/components/ src/app.js src/shell.html src/vendor/tailwind.css scripts/migrate-colors.mjs scripts/check.mjs COLORS.md index.html && git commit -m "style: add semantic color tokens, unify zinc neutrals & 3-tier dark surfaces" && git push origin main
```

> 说明：由于当前沙盒禁止出网且无法克隆完整仓库，`starry-motion-color-tokens.patch` 基于 `src/styles.css` 第 1–15 行精确原文生成；`src/components/*.js` 的 `slate` → `zinc` 与 hex 替换通过零依赖、幂等的 `scripts/migrate-colors.mjs` 在你本地精准执行并可先 `--dry-run` 预览。

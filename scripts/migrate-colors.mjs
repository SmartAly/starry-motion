// Starry Motion 色彩系统统一迁移脚本（幂等、零依赖、支持 --dry-run）
// 功能：
// 1. 将 src/components/*.js、src/app.js 与 src/shell.html 中的中性色 slate-* 统一为 zinc-*
//    （保留 indigo / emerald / amber / rose / sky / pink 等语义与功能展示色不变）
// 2. 将分散的暗色表面硬编码 hex 收敛至 3 阶 Token 对应的色值：
//    - 舞台底 (--sm-bg): #0a0a0d
//    - 卡片/控件面 (--sm-surface): #141418  <- 收敛 #16161b、#111116、#111114、#0f0f12
//    - 浮层/弹层面 (--sm-surface-elevated): #18181f
//    （保留 .elastic-switch 的 #27272a 与外壳极深黑 #040405 例外）
// 用法：
//   node scripts/migrate-colors.mjs --dry-run   # 仅预览改动统计
//   node scripts/migrate-colors.mjs             # 写入改动（完成后需再跑 node build.mjs 与 node scripts/vendor.mjs）
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dryRun = process.argv.includes('--dry-run');

// 需要收敛的分散暗色表面色 -> 3 阶标准色值
const DARK_SURFACE_MAP = [
  [/#16161b\b/gi, '#141418'], // search-auto 与 #141418 冲突处
  [/#111116\b/gi, '#141418'], // shimmer-cta
  [/#111114\b/gi, '#141418'], // shell 表面
  [/#0f0f12\b/gi, '#141418'], // 预编译/外壳深色表面
];

// 精确匹配 Tailwind 中性色 slate-* 工具类，避免误伤普通文案
const SLATE_CLASS_RE = /(?<=(?:^|[\s"'`:])(?:bg|text|border|ring|ring-offset|from|via|to|fill|stroke|divide|placeholder|outline|decoration|caret|accent|shadow)-)slate(?=-\d{2,3}(?:\/[0-9.\[\]]+)?(?:$|[\s"'`]))/g;

const targetFiles = [
  ...readdirSync(join(root, 'src/components'))
    .filter(f => f.endsWith('.js'))
    .sort()
    .map(f => `src/components/${f}`),
  'src/app.js',
  'src/shell.html',
].filter(rel => existsSync(join(root, rel)));

let totalSlate = 0;
let totalHex = 0;
let touchedFiles = 0;

for (const rel of targetFiles) {
  const fullPath = join(root, rel);
  const original = readFileSync(fullPath, 'utf8');
  let next = original;
  let fileSlate = 0;
  let fileHex = 0;

  next = next.replace(SLATE_CLASS_RE, () => {
    fileSlate += 1;
    return 'zinc';
  });

  for (const [re, replacement] of DARK_SURFACE_MAP) {
    next = next.replace(re, () => {
      fileHex += 1;
      return replacement;
    });
  }

  if (next !== original) {
    touchedFiles += 1;
    totalSlate += fileSlate;
    totalHex += fileHex;
    console.log(`${dryRun ? '[dry-run] ' : ''}${rel}: slate→zinc ${fileSlate} 处，暗色表面 hex 收敛 ${fileHex} 处`);
    if (!dryRun) {
      writeFileSync(fullPath, next, 'utf8');
    }
  }
}

console.log(
  `\n${dryRun ? '预演完成' : '迁移完成'}：涉及 ${touchedFiles} 个文件，slate→zinc 共 ${totalSlate} 处，暗色表面 hex 收敛共 ${totalHex} 处。`
);
if (touchedFiles > 0) {
  console.log('提示：因为新增了 zinc-* 类名，若之前未预编译对应 Tailwind 类，请先执行 `node scripts/vendor.mjs`（需联网），再执行 `node build.mjs && node scripts/check.mjs`。');
}

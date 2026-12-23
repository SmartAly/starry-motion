// Starry Motion 零依赖校验脚本：
// 1. 所有组件 id 唯一且非空
// 2. 分类名称与数量匹配 src/app.js 中定义的 9 大分类
// 3. src/demos.js 中的每个 data-demo 区块均符合 build.mjs 的抽取规则且完整闭合
// 4. 组件 preview 中的每个交互式 data-demo 均能被抽入 SM_DEMO_JS（纯 CSS 键需在白名单登记）
// 5. 轻量色彩系统规范告警：检测同组件混用 slate/zinc 及未登记的暗色表面硬编码 hex
// 6. index.html 存在且包含预期结构、无未替换的 <!--SM: 占位符
// 用法：node scripts/check.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = p => readFileSync(join(root, p), 'utf8');
const errors = [];
const warnings = [];

// 纯 CSS / 暂未在 src/demos.js 绑定 JS 的 data-demo 白名单
// 若后续为其中某项补充了交互 JS，请同步从此集合中移除，以便纳入强制抽取校验。
const PURE_CSS_DEMO_ALLOWLIST = new Set([
  'liquid',       // liquid-glass（液态玻璃按钮）
  'roller-btn',   // text-roller-btn（文字滚轮按钮）
  'split-main',   // split-action（拆分执行按钮）
  'split-sub',    // split-action（拆分执行按钮）
  'shimmer-cta',  // shimmer-cta（流光边框 CTA）
  'cmd-btn',      // command-trigger（命令面板触发）
  'pay-ok',       // pay-success（支付完成勾环）
  'palette',      // theme-palette（主题色盘切换）
]);

// 已登记的 3 阶暗色表面 Token（见 COLORS.md）及保留的对比色例外
const ALLOWED_DARK_SURFACE_HEX = new Set([
  '#0a0a0d', // --sm-bg（舞台底色）
  '#141418', // --sm-surface（卡片/控件表面）
  '#18181f', // --sm-surface-elevated（浮层/弹层表面）
  '#040405', // 外壳极深黑底 / 边框例外
  '#27272a', // zinc-800（如 .elastic-switch 轨道）
]);

// 与 build.mjs 保持完全一致的 data-demo 区块匹配正则（支持后代选择器，如 [data-demo="chips"] .chip-btn）
const DEMO_SELECTOR_RE = /^ {2}document\.querySelectorAll\('\[data-demo="([^"]+)"\][^']*'\)/;

// —— 1. 解析 src/app.js 的 CATEGORIES ——
const appSource = read('src/app.js');
const catMatch = appSource.match(/const CATEGORIES\s*=\s*(\[[\s\S]*?\]);/);
if (!catMatch) {
  errors.push('未在 src/app.js 中找到 CATEGORIES 常量定义');
}
const allCategories = catMatch ? vm.runInNewContext(catMatch[1]) : [];
const contentCategories = allCategories.filter(c => c !== '全部' && c !== '已收藏');

// —— 2. 加载 src/globals.js 与 src/components/*.js，校验组件注册表与色彩规范 ——
const globalsPath = join(root, 'src/globals.js');
if (!existsSync(globalsPath)) {
  errors.push('缺少 src/globals.js');
}
const compDir = join(root, 'src/components');
const componentFiles = existsSync(compDir)
  ? readdirSync(compDir).filter(f => f.endsWith('.js')).sort()
  : [];

if (componentFiles.length === 0) {
  errors.push('src/components/ 下未找到任何 .js 组件文件');
}

const sandbox = {
  console,
  document: { querySelectorAll: () => [], getElementById: () => null },
  window: {},
};
vm.createContext(sandbox);

try {
  vm.runInContext(read('src/globals.js'), sandbox, { filename: 'src/globals.js' });
  for (const f of componentFiles) {
    vm.runInContext(read(`src/components/${f}`), sandbox, { filename: `src/components/${f}` });
  }
} catch (err) {
  errors.push(`加载组件定义失败: ${err.message}`);
}

const components = sandbox.SM_COMPONENTS || sandbox.COMPONENTS || vm.runInContext(
  "typeof SM_COMPONENTS !== 'undefined' ? SM_COMPONENTS : (typeof COMPONENTS !== 'undefined' ? COMPONENTS : [])",
  sandbox
);

if (!Array.isArray(components) || components.length === 0) {
  errors.push('未能读取到有效的组件数组（SM_COMPONENTS / COMPONENTS）');
}

const idSet = new Set();
const dupIds = new Set();
const categoryCounts = Object.fromEntries(contentCategories.map(c => [c, 0]));
const unknownCategories = new Set();
const previewDemoKeys = new Set();
const mixedNeutralIds = [];
const unregisteredDarkHexes = [];

for (const item of components) {
  if (!item || typeof item.id !== 'string' || !item.id.trim()) {
    errors.push(`存在缺少有效 id 的组件项: ${JSON.stringify(item)}`);
    continue;
  }
  if (idSet.has(item.id)) {
    dupIds.add(item.id);
  }
  idSet.add(item.id);

  if (contentCategories.length > 0) {
    if (!contentCategories.includes(item.category)) {
      unknownCategories.add(`${item.id} -> "${item.category}"`);
    } else {
      categoryCounts[item.category] += 1;
    }
  }

  for (const field of ['title', 'subtitle', 'preview']) {
    if (typeof item[field] !== 'string' || !item[field].trim()) {
      errors.push(`组件 "${item.id}" 缺少有效字段 "${field}"`);
    }
  }

  if (typeof item.preview === 'string') {
    for (const m of item.preview.matchAll(/data-demo="([^"]+)"/g)) {
      previewDemoKeys.add(m[1]);
    }

    // 色彩规范告警 1：同一组件内混用 slate 与 zinc
    const hasSlate = /\b(?:dark:|hover:|focus:|active:|group-hover:)*(?:bg|text|border|ring|from|via|to|fill|stroke|divide|placeholder)-slate-/.test(item.preview);
    const hasZinc = /\b(?:dark:|hover:|focus:|active:|group-hover:)*(?:bg|text|border|ring|from|via|to|fill|stroke|divide|placeholder)-zinc-/.test(item.preview);
    if (hasSlate && hasZinc) {
      mixedNeutralIds.push(item.id);
    }

    // 色彩规范告警 2：暗色表面使用未登记的 hex（dark:bg-[#xxxxxx]）
    for (const m of item.preview.matchAll(/dark:bg-\[(#[0-9a-fA-F]{6})\]/g)) {
      const hex = m[1].toLowerCase();
      if (!ALLOWED_DARK_SURFACE_HEX.has(hex)) {
        unregisteredDarkHexes.push(`${item.id}: ${hex}`);
      }
    }
  }
}

if (dupIds.size > 0) {
  errors.push(`发现重复组件 id: ${[...dupIds].join(', ')}`);
}
if (unknownCategories.size > 0) {
  errors.push(`发现未在 CATEGORIES 中登记的分类: ${[...unknownCategories].join(', ')}`);
}

const totalCounted = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
if (components.length > 0 && contentCategories.length > 0 && totalCounted !== components.length) {
  errors.push(`分类计数之和 (${totalCounted}) 与组件总数 (${components.length}) 不一致`);
}

if (mixedNeutralIds.length > 0) {
  warnings.push(
    `有 ${mixedNeutralIds.length} 个组件混用了 slate 与 zinc（建议运行 node scripts/migrate-colors.mjs 统一到 zinc）: ${mixedNeutralIds.slice(0, 10).join(', ')}${mixedNeutralIds.length > 10 ? ' ...' : ''}`
  );
}
if (unregisteredDarkHexes.length > 0) {
  warnings.push(
    `检测到未在 3 阶暗色表面 Token 登记的 dark:bg-[#...] 色值: ${[...new Set(unregisteredDarkHexes)].join(', ')}`
  );
}

// —— 3. 校验 src/demos.js 抽取逻辑（与 build.mjs 一致） ——
const demos = read('src/demos.js');
const demoJS = {};
const demoLines = demos.split('\n');
for (let i = 0; i < demoLines.length; i++) {
  const m = demoLines[i].match(DEMO_SELECTOR_RE);
  if (!m) continue;
  let j = i;
  while (j < demoLines.length && demoLines[j] !== '  });') j++;
  if (j >= demoLines.length) {
    errors.push(`src/demos.js 区块未闭合（第 ${i + 1} 行）: ${m[1]}`);
    continue;
  }
  const block = demoLines.slice(i, j + 1).join('\n');
  (demoJS[m[1]] ||= []).push(block);
  i = j;
}

if (!/function initPillTabs\(\) \{[\s\S]*?\n\}/.test(demos)) {
  errors.push('src/demos.js 缺少 initPillTabs() 定义');
}

// —— 4. 强制校验每个非白名单 data-demo 键均被抽入 SM_DEMO_JS ——
const missingInteractive = [...previewDemoKeys]
  .filter(k => !demoJS[k] && !PURE_CSS_DEMO_ALLOWLIST.has(k))
  .sort();
if (missingInteractive.length > 0) {
  errors.push(
    `以下 preview 中的 data-demo 未能被 build.mjs 抽入 SM_DEMO_JS（请检查缩进/选择器，或确认纯 CSS 后加入白名单）: ${missingInteractive.join(', ')}`
  );
}

const staleAllowlist = [...PURE_CSS_DEMO_ALLOWLIST]
  .filter(k => demoJS[k])
  .sort();
if (staleAllowlist.length > 0) {
  warnings.push(
    `以下白名单键已有可抽取的 JS 交互区块，可从 PURE_CSS_DEMO_ALLOWLIST 移除: ${staleAllowlist.join(', ')}`
  );
}

// —— 5. 校验 index.html 构建产物 ——
const indexPath = join(root, 'index.html');
if (!existsSync(indexPath)) {
  errors.push('缺少构建产物 index.html，请先运行 node build.mjs');
} else {
  const html = read('index.html');
  if (html.includes('<!--SM:')) {
    errors.push('index.html 仍存在未替换的 <!--SM: 占位符');
  }
  for (const marker of ['<!DOCTYPE html', '<style>', '<script>', 'id="filterBar"', 'id="componentGrid"']) {
    if (!html.toLowerCase().includes(marker.toLowerCase())) {
      errors.push(`index.html 缺少预期结构标记: ${marker}`);
    }
  }
  if (/<script[^>]+src=["']https?:\/\//i.test(html) || /<link[^>]+href=["']https?:\/\//i.test(html)) {
    warnings.push('index.html 中检测到外部 http(s) script/link 引用，请确认是否符合零 CDN 要求');
  }
}

// —— 输出结果 ——
console.log(`组件文件: ${componentFiles.length} 个`);
console.log(`组件总数: ${components.length} 个`);
console.log(`分类统计: ${contentCategories.map(c => `${c} ${categoryCounts[c]}`).join(' / ')}`);
console.log(`demos.js 可抽取交互区块: ${Object.keys(demoJS).length} 个`);
console.log(`纯 CSS 白名单键: ${PURE_CSS_DEMO_ALLOWLIST.size} 个`);

for (const w of warnings) {
  console.warn(`WARN: ${w}`);
}

if (errors.length > 0) {
  console.error('\n校验失败：');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('\nPASS: 所有一致性、交互抽取与色彩规范校验完成。');

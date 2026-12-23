// Starry Motion 构建：把 src/ 源码拼成单文件 index.html（零 CDN、离线可用）。
// 用法：node build.mjs
// 新增组件：在 src/components/<分类>.js 加一项，交互写进 src/demos.js（data-demo 区块），重新跑本脚本。
// 新增图标/Tailwind 类名后需重新生成 src/vendor/（见 README「重新生成 vendor」）。
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const read = p => readFileSync(join(root, p), 'utf8');

// —— 从 demos.js 抽取每个 data-demo 区块，供「查看代码」拼真实源码 ——
const demos = read('src/demos.js');
const demoJS = {};
{
  const lines = demos.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^ {2}document\.querySelectorAll\('\[data-demo="([^"]+)"\][^']*'\)/);
    if (!m) continue;
    let j = i;
    while (j < lines.length && lines[j] !== '  });') j++;
    if (j >= lines.length) throw new Error(`demos.js 区块未闭合: ${m[1]}`);
    const block = lines.slice(i, j + 1).join('\n');
    (demoJS[m[1]] ||= []).push(block);
    i = j;
  }
  for (const k of Object.keys(demoJS)) demoJS[k] = demoJS[k].join('\n\n');
}
const initPill = demos.match(/function initPillTabs\(\) \{[\s\S]*?\n\}/)?.[0];
if (!initPill) throw new Error('demos.js 缺少 initPillTabs');

const componentFiles = readdirSync(join(root, 'src/components'))
  .filter(f => f.endsWith('.js')).sort();

const js = [
  '// 由 build.mjs 从 src/ 生成，请勿直接编辑 index.html；改源码后跑 node build.mjs。',
  "document.addEventListener('DOMContentLoaded', () => {",
  read('src/globals.js'),
  ...componentFiles.map(f => `// —— src/components/${f} ——\n` + read(`src/components/${f}`)),
  `const SM_CUSTOM_CSS = ${JSON.stringify(read('src/styles.css'))};`,
  `const SM_DEMO_JS = ${JSON.stringify(demoJS)};`,
  `const SM_INIT_PILL = ${JSON.stringify(initPill + '\ninitPillTabs();')};`,
  read('src/demos.js'),
  read('src/app.js'),
  '});'
].join('\n');

const css = [
  '/* Tailwind 预编译（src/vendor/tailwind.css）+ Phosphor 图标子集（src/vendor/phosphor.css）+ 自定义样式（src/styles.css），由 build.mjs 内嵌，零 CDN。 */',
  read('src/vendor/tailwind.css'),
  read('src/vendor/phosphor.css'),
  read('src/styles.css')
].join('\n');

const html = read('src/shell.html')
  .replace('<!--SM:HEAD_CSS-->', () => `<style>\n${css}\n</style>`)
  .replace('<!--SM:BODY_JS-->', () => `<script>\n${js}\n</script>`);

if (html.includes('<!--SM:')) throw new Error('shell.html 占位符未全部替换');
writeFileSync(join(root, 'index.html'), html);
console.log(`index.html 已生成：${(html.length / 1024).toFixed(0)}K，组件文件 ${componentFiles.length} 个，交互区块 ${Object.keys(demoJS).length} 个`);

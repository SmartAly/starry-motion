// 应用逻辑：状态、筛选、网格渲染、收藏、弹窗、搜索、代码片段拼装。
// 组件数据来自 src/components/*.js（SM_COMPONENTS），交互来自 src/demos.js。
const CATEGORIES = ['全部', '按钮', '开关与选择', '表单与输入', '导航与标签', '卡片与内容', '反馈与加载', '文字与光标', '数据与图表', '商业与工具', '已收藏'];
const COMPONENTS = SM_COMPONENTS;
// 新集成组件置顶（Yalei 2026-12-23 确认）：默认「全部」视图排最前面，
// 分类/收藏/搜索筛选沿用同一顺序，自然排在各自分类前列。
const FEATURED_IDS = ['delete-dialog', 'selection-controls', 'date-picker', 'language-picker', 'boarding-pass', 'tool-approval', 'payment-methods'];
COMPONENTS.sort((a, b) => {
  const ia = FEATURED_IDS.indexOf(a.id), ib = FEATURED_IDS.indexOf(b.id);
  return (ia === -1 ? FEATURED_IDS.length : ia) - (ib === -1 ? FEATURED_IDS.length : ib);
});
function getPreviewHTML(id) {
  const c = COMPONENTS.find(x => x.id === id);
  return c ? c.preview : `<span class="text-xs text-zinc-400">${id}</span>`;
}

let activeCategory = '全部';
let searchQuery = '';
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem('starry_motion_favs') || '[]');
} catch (e) {
  favorites = [];
}

// 主题切换
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
}

// Toast & 复制
let toastTimer = null;
function showGlobalToast(text) {
  const el = document.getElementById('globalToast');
  const txt = document.getElementById('globalToastText');
  if (!el || !txt) return;
  txt.textContent = text;
  el.classList.remove('opacity-0', 'translate-y-4');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-4');
    el.classList.remove('opacity-100', 'translate-y-0');
  }, 2000);
}

function copyText(text, msg) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showGlobalToast(msg || '已复制到剪贴板');
  } catch (err) {
    showGlobalToast('复制失败，请手动复制');
  }
}

// 渲染分类栏

function renderFilters() {
  const bar = document.getElementById('filterBar');
  bar.innerHTML = CATEGORIES.map(cat => {
    const active = cat === activeCategory;
    const count = cat === '已收藏'
      ? favorites.length
      : cat === '全部'
        ? COMPONENTS.length
        : COMPONENTS.filter(c => c.category === cat).length;
    return `<button data-cat="${cat}" class="filter-pill shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-300 ${
      active
        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm'
        : 'bg-white/75 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08] hover:bg-zinc-100 dark:hover:bg-white/[0.1]'
    }">${cat} <span class="opacity-65 ml-0.5">${count}</span></button>`;
  }).join('');

  bar.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderGrid();
    });
  });
}

function renderGrid() {
  const grid = document.getElementById('componentGrid');
  const empty = document.getElementById('emptyState');

  const filtered = COMPONENTS.filter(item => {
    const matchCat = activeCategory === '全部' || (activeCategory === '已收藏' ? favorites.includes(item.id) : item.category === activeCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q || item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = filtered.map((item, idx) => {
    const isFav = favorites.includes(item.id);
    return `
      <article class="motion-card rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white/85 dark:bg-surface/90 shadow-sm overflow-hidden flex flex-col hover:border-zinc-300 dark:hover:border-white/[0.16] transition" style="animation-delay: ${Math.min(idx * 15, 240)}ms">
        <div class="preview-stage relative h-[230px] w-full flex items-center justify-center p-4 bg-zinc-100/75 dark:bg-[#0a0a0d] border-b border-zinc-200/70 dark:border-white/[0.06] overflow-hidden" data-stage-id="${item.id}">
          <div class="absolute top-3 right-3 z-20 flex items-center gap-1.5">
            <button class="reset-btn w-8 h-8 rounded-full flex items-center justify-center bg-white/85 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] text-zinc-400 hover:text-indigo-500 transition active:scale-90" data-id="${item.id}" title="还原初始状态">
              <i class="ph ph-arrow-counter-clockwise text-sm"></i>
            </button>
            <button class="fav-btn w-8 h-8 rounded-full flex items-center justify-center bg-white/85 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] text-zinc-400 hover:text-rose-500 transition active:scale-90 ${isFav ? '!text-rose-500' : ''}" data-id="${item.id}" title="${isFav ? '取消收藏' : '收藏'}">
              <svg class="w-4 h-4" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>
          </div>
          <div class="demo-mount w-full h-full flex items-center justify-center">${getPreviewHTML(item.id)}</div>
        </div>
        <div class="p-4 flex flex-col gap-3 flex-1 justify-between">
          <div>
            <h3 class="text-sm font-semibold text-zinc-900 dark:text-white truncate mb-1">${item.title}</h3>
            <div class="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-500">
              <span class="truncate">${item.subtitle}</span>
              <span class="shrink-0 ml-2">${item.category}</span>
            </div>
          </div>
          <div class="flex items-center gap-2 pt-2 border-t border-zinc-100 dark:border-white/[0.05]">
            <button class="copy-prompt-btn flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-zinc-700 dark:text-zinc-200 transition active:scale-95" data-id="${item.id}">复制 Prompt</button>
            <button class="view-code-btn flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-white/[0.1] hover:bg-zinc-50 dark:hover:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 transition active:scale-95" data-id="${item.id}">查看代码</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindCardActions();
  bindDemos();
}

function bindCardActions() {
  document.querySelectorAll('.reset-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const stage = btn.closest('.preview-stage');
      const mount = stage ? stage.querySelector('.demo-mount') : null;
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.remove('reset-spin');
        void icon.offsetWidth;
        icon.classList.add('reset-spin');
      }
      if (mount) {
        mount.innerHTML = getPreviewHTML(id);
        bindDemos();
      }
    });
  });

  document.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
        showGlobalToast('已取消收藏');
      } else {
        favorites.push(id);
        showGlobalToast('已加入收藏');
      }
      localStorage.setItem('starry_motion_favs', JSON.stringify(favorites));
      renderFilters();
      renderGrid();
    });
  });
  document.querySelectorAll('.copy-prompt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = COMPONENTS.find(c => c.id === btn.dataset.id);
      if (item) copyText(buildPrompt(item), `已复制「${item.title}」的 AI Prompt`);
    });
  });
  document.querySelectorAll('.view-code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = COMPONENTS.find(c => c.id === btn.dataset.id);
      if (item) openModal(item);
    });
  });
}

// —— 真实代码片段：预览 HTML + 相关自定义 CSS + 对应 data-demo 的交互 JS ——
// SM_CUSTOM_CSS / SM_DEMO_JS / SM_INIT_PILL 由 build.mjs 注入。
function relevantCSS(preview) {
  const classes = new Set();
  (preview.match(/class="([^"]*)"/g) || []).forEach(s => s.slice(7, -1).split(/\s+/).forEach(c => c && classes.add(c)));
  const keep = [];
  const css = SM_CUSTOM_CSS;
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const head = css.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
    const rule = css.slice(i, j).trim();
    if (head.startsWith('@keyframes')) {
      const name = head.split(/\s+/)[1];
      if (keep.join('').includes(name) || preview.includes(name)) keep.push(rule);
    } else if (head.startsWith(':root') || /^body\b/.test(head) || head.startsWith('@media (prefers-reduced-motion')) {
      keep.push(rule);
    } else {
      const sels = [...head.matchAll(/\.([A-Za-z0-9_-]+)/g)].map(m => m[1]);
      if (sels.length && sels.some(s => classes.has(s))) keep.push(rule);
    }
    i = j;
  }
  return keep.join('\n');
}
function buildSnippet(item) {
  const keys = [...item.preview.matchAll(/data-demo="([^"]+)"/g)].map(m => m[1]);
  const jsParts = [];
  keys.forEach(k => { if (SM_DEMO_JS[k]) jsParts.push(SM_DEMO_JS[k]); });
  if (keys.includes('pill-tabs')) jsParts.unshift(SM_INIT_PILL);
  const css = relevantCSS(item.preview);
  return [
    `<!-- ${item.title} (${item.subtitle}) · Starry Motion -->`,
    '<!DOCTYPE html>',
    '<html lang="zh-CN" class="dark">',
    '<head>',
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    `<title>${item.title}</title>`,
    '<script src="https://cdn.tailwindcss.com"><\/script>',
    '<script>tailwind.config = { darkMode: "class", theme: { extend: { colors: { obsidian: "#040405", surface: "#141418" } } } };<\/script>',
    '<script src="https://unpkg.com/@phosphor-icons/web"><\/script>',
    css ? `<style>\n${css}\n</style>` : '',
    '</head>',
    '<body class="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-obsidian p-6">',
    item.preview,
    jsParts.length ? `<script>\n${jsParts.join('\n\n')}\n<\/script>` : '',
    '</body>',
    '</html>'
  ].filter(Boolean).join('\n');
}

// —— AI Prompt：移植说明 + 组件完整可运行代码（对标 Lucian 的做法）——
// Lucian 的 prompt 不是一句描述，而是「完整代码 + 移植指令 + 两个槽位」：
// 让 AI 先看项目框架/样式/主题，再把已验证的组件移植进去并汇报改动。
function buildPrompt(item) {
  return [
    `请把下面这个已验证的 UI 微动效组件移植到我的项目里：「${item.title} (${item.subtitle})」，分类「${item.category}」，来自 Starry Motion。`,
    '',
    '插入位置：[插入位置]',
    '替换目标（可选，没有就删掉这行）：[替换目标]',
    '',
    '移植要求：',
    '1. 先确认我项目的框架（React / Vue / Svelte / 原生 HTML 等）、样式方案（Tailwind / CSS Modules / 全局 CSS）和主题机制（dark class / data-theme / CSS 变量），按项目现有方式改写，不要原样粘贴、不要引入新的 UI 库。',
    '2. 保留组件的交互流程、状态变化、动画时长与缓动曲线（弹簧 cubic-bezier(0.34, 1.45, 0.64, 1)，常规过渡 cubic-bezier(0.2, 0.8, 0.2, 1)），只动 transform 与 opacity。',
    '3. 颜色映射到我项目的主题变量，浅色与暗黑双主题都要成立；图标换成项目现有的图标库，没有就保留内联 SVG。',
    '4. 保留键盘可达性、触摸反馈和 prefers-reduced-motion 处理；文案可按插入位置的语境调整，交互逻辑不要改。',
    '5. 完成后汇报：改了哪些文件、颜色/字体映射到什么、哪些地方没能验证（比如真实设备手感）。',
    '',
    '组件完整代码（单文件可直接运行，含预览 HTML、相关 CSS 与交互 JS）：',
    '```html',
    buildSnippet(item),
    '```'
  ].join('\n');
}

// 代码查看弹窗
const modal = document.getElementById('codeModal');
const backdrop = document.getElementById('modalBackdrop');
const panel = document.getElementById('modalPanel');
let currentModalCode = '';

function openModal(item) {
  document.getElementById('modalTitle').textContent = item.title;
  currentModalCode = buildSnippet(item);
  document.getElementById('modalCodeContent').textContent = currentModalCode;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0');
    panel.classList.remove('opacity-0', 'scale-95');
    panel.classList.add('opacity-100', 'scale-100');
  });
}
function closeModal() {
  backdrop.classList.add('opacity-0');
  panel.classList.remove('opacity-100', 'scale-100');
  panel.classList.add('opacity-0', 'scale-95');
  setTimeout(() => {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  }, 320);
}

document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);
document.getElementById('modalCopyBtn').addEventListener('click', () => {
  copyText(currentModalCode, '组件代码已复制');
});

// 搜索：桌面顶栏 + 移动端输入框，双向同步
const searchInputs = ['searchInput', 'searchInputMobile'].map(id => document.getElementById(id)).filter(Boolean);
searchInputs.forEach(inp => inp.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  searchInputs.forEach(o => { if (o !== inp) o.value = searchQuery; });
  renderGrid();
}));

window.addEventListener('resize', initPillTabs);

renderFilters();
renderGrid();

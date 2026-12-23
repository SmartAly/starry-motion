// 导航与标签（11）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "pill-tabs", title: "滑块分段器", subtitle: "Sliding Pill Tabs", category: "导航与标签",
    preview: `<div class="pill-tabs-track bg-zinc-200/80 dark:bg-white/[0.08]" data-demo="pill-tabs"><div class="pill-tabs-indicator bg-white dark:bg-zinc-800 shadow-sm"></div><button class="tab-btn relative z-10 px-3 py-1.5 text-xs font-medium rounded-full text-zinc-900 dark:text-white" data-active="true">全部</button><button class="tab-btn relative z-10 px-3 py-1.5 text-xs font-medium rounded-full text-zinc-500 dark:text-zinc-400">设计</button><button class="tab-btn relative z-10 px-3 py-1.5 text-xs font-medium rounded-full text-zinc-500 dark:text-zinc-400">动效</button></div>`
  },
  {
    id: "underline-tabs", title: "下划线滑动 Tab", subtitle: "Underline Tabs", category: "导航与标签",
 preview: `<div data-demo="ul-tabs" class="relative flex gap-4 ">${['概览','数据','设置'].map((t,i) => `<button class="ul-btn pb-2 text-xs font-medium ${i===0 ? 'text-indigo-500' : 'text-zinc-500 dark:text-zinc-400'}">${t}</button>`).join('')}<span class="ul-line absolute bottom-0 left-0 h-0.5 w-6 bg-indigo-500"></span></div>`
  },
  {
    id: "collapse-sidebar", title: "折叠侧边栏", subtitle: "Collapsible Sidebar", category: "导航与标签",
 preview: `<div data-demo="mini-side" class="flex h-24 w-48 rounded-xl overflow-hidden bg-white dark:bg-[#141418]"><aside class="side-rail w-12 bg-zinc-100 dark:bg-white/[0.05] transition-all duration-300 flex flex-col items-center py-2 gap-2.5 text-zinc-600 dark:text-zinc-300"><button class="side-toggle text-sm"><i class="ph ph-arrows-left-right"></i></button><i class="ph ph-house text-sm"></i><i class="ph ph-gear text-sm"></i></aside><div class="flex-1 p-3 text-[11px] text-zinc-500 dark:text-zinc-400">点击切换栏宽</div></div>`
  },
  {
    id: "breadcrumb-nav", title: "路径面包屑", subtitle: "Animated Breadcrumb", category: "导航与标签",
    preview: `<nav class="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400"><span class="hover:text-indigo-500 cursor-pointer">首页</span><span>/</span><span class="hover:text-indigo-500 cursor-pointer">组件库</span><span>/</span><span class="text-zinc-900 dark:text-white font-medium">微动效</span></nav>`
  },
  {
    id: "spring-accordion", title: "折叠手风琴 FAQ", subtitle: "Spring Accordion", category: "导航与标签",
 preview: `<div class="w-full max-w-[230px] rounded-xl bg-white dark:bg-[#141418] overflow-hidden"><div class="accordion-item" data-demo="accordion"><button class="accordion-trigger w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-zinc-800 dark:text-zinc-100"><span>点击展开动效细节</span><svg class="accordion-chevron w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg></button><div class="accordion-body"><div class="overflow-hidden"><div class="px-3.5 pb-3 text-[11px] text-zinc-500 dark:text-zinc-400">CSS Grid 平滑高度过渡，无卡顿。</div></div></div></div></div>`
  },
  {
    id: "dropdown-menu", title: "下拉菜单展开", subtitle: "Spring Dropdown", category: "导航与标签",
 preview: `<div data-demo="dropdown" class="relative"><button class="dd-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-white dark:bg-white/[0.08] text-zinc-800 dark:text-white">更多操作 <i class="ph ph-caret-down"></i></button><div class="dd-menu absolute top-11 left-0 w-28 rounded-xl bg-white dark:bg-[#18181f] shadow-xl p-1 text-[11px] z-20"><div class="px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.08] cursor-pointer">编辑</div><div class="px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.08] cursor-pointer text-rose-500">删除</div></div></div>`
  },
  {
    id: "command-trigger", title: "命令面板触发", subtitle: "Command Palette Trigger", category: "导航与标签",
 preview: `<button data-demo="cmd-btn" class="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white dark:bg-[#141418] text-xs text-zinc-500 dark:text-zinc-400 shadow-sm transition"><span>快速搜索命令...</span><kbd class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.08] font-mono text-[10px]"><i class="ph ph-command"></i>K</kbd></button>`
  },
  {
    id: "bottom-nav-bump", title: "底部导航凸起", subtitle: "Bottom Nav Bump", category: "导航与标签",
 preview: `<div data-demo="bnav" class="flex items-center gap-5 px-5 py-2 rounded-2xl bg-white dark:bg-[#141418] shadow-sm">${['ph-house','ph-sparkle','ph-heart','ph-user'].map((ic,i) => `<button class="bnav-btn text-base inline-flex transition-all duration-300 ${i===1 ? '-translate-y-1 text-indigo-500 scale-110' : 'text-zinc-400'}"><i class="ph ${ic}"></i></button>`).join('')}</div>`
  },
  {
    id: "hover-dock", title: "悬浮放大 Dock", subtitle: "Magnify Dock", category: "导航与标签",
 preview: `<div class="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/80 dark:bg-white/[0.06] overflow-hidden">${['ph-command','ph-sparkle','ph-cube','ph-circle-half','ph-music-note'].map(ic => `<button class="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-white/[0.1] text-base text-zinc-700 dark:text-zinc-200 flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all duration-300"><i class="ph ${ic}"></i></button>`).join('')}</div>`
  },
  {
    id: "pagination-dots", title: "分页指示器", subtitle: "Pagination Indicator", category: "导航与标签",
    preview: `<div data-demo="page-dots" class="flex items-center gap-2">${[0,1,2,3].map(i => `<button class="pdot h-2 rounded-full transition-all duration-300 ${i===0 ? 'w-6 bg-indigo-500' : 'w-2 bg-zinc-300 dark:bg-zinc-700'}"></button>`).join('')}</div>`
  },
  {
    id: "language-picker", title: "语言选择器", subtitle: "Language Picker", category: "导航与标签",
    preview: `<!-- Lucian UX/UI Prompt #448 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#448 --><div class="u448" data-demo="language-picker"> <div class="u448-w"> <button type="button" class="u448-b" aria-haspopup="listbox" aria-expanded="false"> <span class="u448-g" aria-hidden="true"><svg viewBox="0 0 22 22"><defs><clipPath class="cp"><circle cx="11" cy="11" r="8.6"/></clipPath></defs><circle cx="11" cy="11" r="8.6"/><g class="clip"><g class="mer"><path d="M-13 2.4c-4.2 2.6-4.2 14.6 0 17.2M-13 2.4c4.2 2.6 4.2 14.6 0 17.2M-5 2.4c-4.2 2.6-4.2 14.6 0 17.2M-5 2.4c4.2 2.6 4.2 14.6 0 17.2M3 2.4c-4.2 2.6-4.2 14.6 0 17.2M3 2.4c4.2 2.6 4.2 14.6 0 17.2M11 2.4c-4.2 2.6-4.2 14.6 0 17.2M11 2.4c4.2 2.6 4.2 14.6 0 17.2M19 2.4c-4.2 2.6-4.2 14.6 0 17.2M19 2.4c4.2 2.6 4.2 14.6 0 17.2M27 2.4c-4.2 2.6-4.2 14.6 0 17.2M27 2.4c4.2 2.6 4.2 14.6 0 17.2"/></g><path d="M2.6 8.2h16.8M2.6 13.8h16.8"/></g></svg></span> <span class="u448-lb"><span lang="ko">한국어</span></span> <svg class="u448-cv" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.6 6 7.6l3-3"/></svg> </button> <ul class="u448-p" role="listbox" aria-label="Language" tabindex="-1"> <li class="u448-o" role="option" lang="ko" data-code="KO" style="--i:0"><span>한국어</span><em>KO</em><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg></li> <li class="u448-o" role="option" lang="en" data-code="EN" style="--i:1"><span>English</span><em>EN</em><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg></li> <li class="u448-o" role="option" lang="ja" data-code="JA" style="--i:2"><span>日本語</span><em>JA</em><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg></li> <li class="u448-o" role="option" lang="zh-Hans" data-code="ZH" style="--i:3"><span>简体中文</span><em>ZH</em><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg></li> <li class="u448-o" role="option" lang="es" data-code="ES" style="--i:4"><span>Español</span><em>ES</em><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg></li> </ul> </div> <p class="u448-live" role="status"></p> </div>`
  },
);

// 反馈与加载（12）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "dynamic-island", title: "灵动岛展开", subtitle: "Dynamic Island", category: "反馈与加载",
    preview: `<button data-demo="island" class="island-shell h-9 rounded-full bg-black text-white text-xs flex items-center gap-2 shadow-lg border border-white/10 overflow-hidden"><span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span><span class="shrink-0">灵动岛</span><span class="island-extra inline-flex items-center gap-1.5 text-zinc-300"><i class="ph-fill ph-music-note text-emerald-400"></i> 正在播放 Starry</span></button>`
  },
  {
    id: "undo-snackbar", title: "底部撤销消息条", subtitle: "Undo Snackbar", category: "反馈与加载",
    preview: `<div class="relative w-full h-full flex flex-col items-center justify-center" data-demo="snackbar-wrap"><button class="snack-trigger px-4 py-2 rounded-full text-xs font-medium bg-rose-500/10 text-rose-500 border border-rose-500/25">删除条目</button><div class="mini-snackbar absolute bottom-2 left-2 right-2 mx-auto max-w-[220px] rounded-xl bg-zinc-900 dark:bg-zinc-800 text-white shadow-xl border border-white/10 overflow-hidden"><div class="px-3 py-2 flex items-center justify-between text-xs"><span>已删除</span><button class="snack-undo text-indigo-400 font-medium">撤销</button></div><div class="h-[2px] w-full bg-white/10"><div class="snack-progress-bar h-full w-full bg-indigo-400"></div></div></div></div>`
  },
  {
    id: "toast-stack", title: "堆叠 Toast 通知", subtitle: "Stacked Toasts", category: "反馈与加载",
    preview: `<div data-demo="toast-stack" class="relative w-full h-full flex flex-col items-center justify-center"><button class="toast-push-btn px-4 py-2 rounded-full text-xs font-medium bg-indigo-500 text-white shadow-md active:scale-95 transition">触发堆叠通知</button><div class="toast-stack-layer pointer-events-none absolute bottom-2 inset-x-3 h-16 flex items-end justify-center"></div></div>`
  },
  {
    id: "skeleton-shimmer", title: "骨架屏流光加载", subtitle: "Skeleton Shimmer", category: "反馈与加载",
    preview: `<div class="w-48 rounded-xl p-3 bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/[0.08] flex items-center gap-2.5"><div class="shimmer-box w-8 h-8 rounded-full shrink-0"></div><div class="flex-1 space-y-1.5"><div class="shimmer-box h-2.5 w-20 rounded-full"></div><div class="shimmer-box h-2 w-28 rounded-full"></div></div></div>`
  },
  {
    id: "orbit-loader", title: "轨道同步加载", subtitle: "Orbit Sync Loader", category: "反馈与加载",
    preview: `<div class="relative w-12 h-12 flex items-center justify-center"><div class="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500" style="animation: orbitSpin 0.9s linear infinite"></div><div class="absolute w-3 h-3 rounded-full bg-indigo-500"></div></div>`
  },
  {
    id: "pay-success", title: "支付完成勾环", subtitle: "Payment Success Ring", category: "反馈与加载",
    preview: `<button data-demo="pay-ok" class="pay-ok-btn flex flex-col items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium cursor-pointer"><svg class="pay-ok-svg" width="52" height="52" viewBox="0 0 52 52" fill="none"><circle class="pay-ok-track" cx="26" cy="26" r="23" stroke="currentColor" stroke-opacity="0.18" stroke-width="3"/><circle class="pay-ok-ring" cx="26" cy="26" r="23" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="144.5" transform="rotate(-90 26 26)"/><path class="pay-ok-check" d="M16 27l7 7 13-14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="30" stroke-dashoffset="30"/></svg><span class="pay-ok-label">点击支付 ¥99</span></button>`
  },
  {
    id: "wave-dot-loader", title: "声波点加载", subtitle: "Wave Dot Loader", category: "反馈与加载",
    preview: `<div class="flex items-center gap-1.5">${[0,0.15,0.3].map(d => `<span class="w-2.5 h-2.5 rounded-full bg-indigo-500" style="animation: floatDot 0.9s ease-in-out ${d}s infinite"></span>`).join('')}</div>`
  },
  {
    id: "pull-refresh", title: "下拉刷新提示", subtitle: "Pull to Refresh", category: "反馈与加载",
    preview: `<button data-demo="pull-ref" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] text-xs text-zinc-600 dark:text-zinc-300"><span class="ref-icon inline-flex transition-transform duration-500"><i class="ph ph-arrows-clockwise"></i></span><span>点击刷新</span></button>`
  },
  {
    id: "ai-thinking", title: "AI 思考流光", subtitle: "AI Thinking Shimmer", category: "反馈与加载",
    preview: `<div class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs font-medium anim-gradient-text"><i class="ph ph-sparkle"></i> AI 正在思考中...</div>`
  },
  {
    id: "step-progress", title: "进度条阶段", subtitle: "Step Progress Bar", category: "反馈与加载",
    preview: `<div data-demo="step-prog" class="flex items-center gap-2 cursor-pointer">${[1,2,3].map(i => `<span class="st-dot w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold transition ${i===1 ? 'bg-indigo-500 text-white' : 'bg-zinc-200 dark:bg-white/[0.08] text-zinc-500'}">${i}</span>${i<3 ? '<span class="w-6 h-0.5 bg-zinc-200 dark:bg-white/10"></span>' : ''}`).join('')}</div>`
  },
  {
    id: "hover-tooltip", title: "气泡提示 Tooltip", subtitle: "Interactive Tooltip", category: "反馈与加载",
    preview: `<div class="relative group"><button class="px-4 py-2 rounded-full text-xs bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.12] text-zinc-700 dark:text-zinc-200">悬停查看提示</button><div class="opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:-translate-y-2 transition-all pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-[10px] whitespace-nowrap shadow-lg">丝滑气泡提示</div></div>`
  },
  {
    id: "confetti-burst", title: "庆祝彩带迸发", subtitle: "Confetti Burst", category: "反馈与加载",
    preview: `<button data-demo="confetti" class="relative inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md active:scale-95 transition"><i class="ph ph-confetti text-sm"></i> 庆祝一下</button>`
  },
);

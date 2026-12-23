// 反馈与加载（14）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "dynamic-island", title: "灵动岛展开", subtitle: "Dynamic Island", category: "反馈与加载",
 preview: `<button data-demo="island" class="island-shell h-9 rounded-full bg-black text-white text-xs flex items-center gap-2 shadow-lg overflow-hidden"><span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span><span class="shrink-0">灵动岛</span><span class="island-extra inline-flex items-center gap-1.5 text-zinc-300"><i class="ph-fill ph-music-note text-emerald-400"></i> 正在播放 Starry</span></button>`
  },
  {
    id: "undo-snackbar", title: "底部撤销消息条", subtitle: "Undo Snackbar", category: "反馈与加载",
 preview: `<div class="relative w-full h-full flex flex-col items-center justify-center" data-demo="snackbar-wrap"><button class="snack-trigger px-4 py-2 rounded-full text-xs font-medium bg-rose-500/10 text-rose-500 ">删除条目</button><div class="mini-snackbar absolute bottom-2 left-2 right-2 mx-auto max-w-[220px] rounded-xl bg-zinc-900 dark:bg-zinc-800 text-white shadow-xl overflow-hidden"><div class="px-3 py-2 flex items-center justify-between text-xs"><span>已删除</span><button class="snack-undo text-indigo-400 font-medium">撤销</button></div><div class="h-[2px] w-full bg-white/10"><div class="snack-progress-bar h-full w-full bg-indigo-400"></div></div></div></div>`
  },
  {
    id: "toast-stack", title: "堆叠 Toast 通知", subtitle: "Stacked Toasts", category: "反馈与加载",
    preview: `<div data-demo="toast-stack" class="relative w-full h-full flex flex-col items-center justify-center"><button class="toast-push-btn px-4 py-2 rounded-full text-xs font-medium bg-indigo-500 text-white shadow-md active:scale-95 transition">触发堆叠通知</button><div class="toast-stack-layer pointer-events-none absolute bottom-2 inset-x-3 h-16 flex items-end justify-center"></div></div>`
  },
  {
    id: "skeleton-shimmer", title: "骨架屏流光加载", subtitle: "Skeleton Shimmer", category: "反馈与加载",
 preview: `<div class="w-48 rounded-xl p-3 bg-white dark:bg-[#141418] flex items-center gap-2.5"><div class="shimmer-box w-8 h-8 rounded-full shrink-0"></div><div class="flex-1 space-y-1.5"><div class="shimmer-box h-2.5 w-20 rounded-full"></div><div class="shimmer-box h-2 w-28 rounded-full"></div></div></div>`
  },
  {
    id: "orbit-loader", title: "轨道同步加载", subtitle: "Orbit Sync Loader", category: "反馈与加载",
    preview: `<div class="relative w-12 h-12 flex items-center justify-center"><div class="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500" style="animation: orbitSpin 0.9s linear infinite"></div><div class="absolute w-3 h-3 rounded-full bg-indigo-500"></div></div>`
  },
  {
    id: "pay-success", title: "支付完成勾环", subtitle: "Payment Success Ring", category: "反馈与加载",
    preview: `<button data-demo="pay-ok" class="pay-ok-btn relative overflow-hidden flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-medium cursor-pointer"><svg class="pay-ok-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle class="pay-ok-ring" cx="12" cy="12" r="9"></circle><path class="pay-ok-check" d="M8 12.5l2.6 2.6L16.2 9.4"></path></svg><span class="pay-ok-label w-12 text-center">支付成功</span></button>`
  },
  {
    id: "wave-dot-loader", title: "声波点加载", subtitle: "Wave Dot Loader", category: "反馈与加载",
    preview: `<div class="flex items-center gap-1.5">${[0,0.15,0.3].map(d => `<span class="w-2.5 h-2.5 rounded-full bg-indigo-500" style="animation: floatDot 0.9s ease-in-out ${d}s infinite"></span>`).join('')}</div>`
  },
  {
    id: "pull-refresh", title: "下拉刷新提示", subtitle: "Pull to Refresh", category: "反馈与加载",
 preview: `<button data-demo="pull-ref" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/[0.06] text-xs text-zinc-600 dark:text-zinc-300"><span class="ref-icon inline-flex transition-transform duration-500"><i class="ph ph-arrows-clockwise"></i></span><span>点击刷新</span></button>`
  },
  {
    id: "ai-thinking", title: "AI 思考流光", subtitle: "AI Thinking Shimmer", category: "反馈与加载",
 preview: `<div class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-500/10 text-xs font-medium anim-gradient-text"><i class="ph ph-sparkle"></i> AI 正在思考中...</div>`
  },
  {
    id: "step-progress", title: "进度条阶段", subtitle: "Step Progress Bar", category: "反馈与加载",
    preview: `<div data-demo="step-prog" class="flex items-center gap-2 cursor-pointer">${[1,2,3].map(i => `<span class="st-dot w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold transition ${i===1 ? 'bg-indigo-500 text-white' : 'bg-zinc-200 dark:bg-white/[0.08] text-zinc-500'}">${i}</span>${i<3 ? '<span class="w-6 h-0.5 bg-zinc-200 dark:bg-white/10"></span>' : ''}`).join('')}</div>`
  },
  {
    id: "hover-tooltip", title: "气泡提示 Tooltip", subtitle: "Interactive Tooltip", category: "反馈与加载",
 preview: `<div class="relative group"><button class="px-4 py-2 rounded-full text-xs bg-white dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200">悬停查看提示</button><div class="opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:-translate-y-2 transition-all pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-[10px] whitespace-nowrap shadow-lg">丝滑气泡提示</div></div>`
  },
  {
    id: "confetti-burst", title: "庆祝彩带迸发", subtitle: "Confetti Burst", category: "反馈与加载",
    preview: `<button data-demo="confetti" class="relative inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md active:scale-95 transition"><i class="ph ph-confetti text-sm"></i> 庆祝一下</button>`
  },
  {
    id: "delete-dialog", title: "删除确认弹窗", subtitle: "Delete Confirm Dialog", category: "反馈与加载",
    preview: `<!-- Lucian UX/UI Prompt #436 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#436 --><div class="u436" data-demo="delete-dialog"><div class="u436-d" role="alertdialog" tabindex="-1"><div class="u436-ic" aria-hidden="true"></div><h3>Delete this project?</h3><p>All files in ‘Spring Campaign Landing’ will be deleted. This can’t be undone.</p><div class="u436-bs"><button type="button" class="u436-no">Cancel</button><button type="button" class="u436-ok">Delete</button></div></div><p class="u436-live" role="status"></p></div>`
  },
  {
    id: "tool-approval", title: "工具执行批准", subtitle: "Tool Call Approval", category: "反馈与加载",
    preview: `<!-- Lucian UX/UI Prompt #455 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#455 --><div class="u455" data-demo="tool-approval"> <div class="u455-c" data-s="ask" role="group" aria-label="Approve command"> <div class="u455-full"> <div class="u455-hd"> <span class="u455-tl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6.5 8 4 4-4 4M12.5 16.5h5"/></svg></span> <span class="u455-tt"><b>Run terminal command</b><small>The agent wants to run this</small></span> </div> <div class="u455-cd"><span aria-hidden="true">$</span><code>npm test</code></div> <div class="u455-ft"> <label class="u455-al"><input type="checkbox" class="u455-cb"><span class="u455-bx" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg></span>Always allow</label> <button type="button" class="u455-b u455-no">Deny</button> <button type="button" class="u455-b u455-ok">Allow</button> </div> </div> <p class="u455-line" role="status"> <span class="u455-li" aria-hidden="true"><i class="u455-sp"></i><span class="u455-ck"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg></span><span class="u455-xx"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg></span></span> <code class="u455-lc">npm test</code><span class="u455-lt"></span><span class="u455-tag" hidden></span> </p> </div> </div>`
  },
);

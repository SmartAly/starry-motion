// 按钮（12）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "liquid-glass", title: "液态玻璃按钮", subtitle: "Liquid Glass Button", category: "按钮",
    preview: `<button data-demo="liquid" class="liquid-glass-btn inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-semibold text-indigo-700 dark:text-white border border-indigo-400/30 dark:border-white/25 hover:scale-105 active:scale-95 transition"><i class="ph ph-sparkle text-sm"></i> 液态玻璃按钮</button>`
  },
  {
    id: "magnetic-btn", title: "磁吸箭头按钮", subtitle: "Magnetic Arrow Button", category: "按钮",
    preview: `<button data-demo="magnetic" class="magnetic-btn px-6 py-2.5 rounded-full text-xs font-medium bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25 cursor-pointer flex items-center gap-1.5"><span>开始探索</span><i class="ph ph-arrow-right text-sm"></i></button>`
  },
  {
    id: "hold-delete", title: "长按确认删除", subtitle: "Hold to Delete", category: "按钮",
    preview: `<button data-demo="hold-del" class="relative overflow-hidden px-5 py-2.5 rounded-full text-xs font-medium bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 select-none"><span class="hold-fill absolute inset-0 bg-rose-500 origin-left scale-x-0"></span><span class="relative z-10 hold-label inline-flex items-center gap-1.5"><i class="ph ph-trash"></i> 按住确认删除</span></button>`
  },
  {
    id: "progress-download", title: "进度下载按钮", subtitle: "Progress Download", category: "按钮",
    preview: `<button data-demo="prog-dl" class="relative overflow-hidden w-40 h-10 rounded-full text-xs font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md"><span class="dl-fill absolute inset-0 bg-emerald-500 origin-left scale-x-0"></span><span class="relative z-10 dl-label inline-flex items-center gap-1.5"><i class="ph ph-download-simple"></i> 下载资源</span></button>`
  },
  {
    id: "plane-send", title: "纸飞机发送", subtitle: "Paper Plane Send", category: "按钮",
    preview: `<button data-demo="plane-send" class="px-5 py-2.5 rounded-full text-xs font-medium bg-sky-500 hover:bg-sky-400 text-white shadow-md flex items-center gap-2 overflow-hidden active:scale-95 transition"><span class="plane-icon inline-flex transition-transform duration-500"><i class="ph ph-paper-plane-tilt text-sm"></i></span><span class="plane-label">发送消息</span></button>`
  },
  {
    id: "subscribe-ripple", title: "订阅涟漪按钮", subtitle: "Subscribe Ripple", category: "按钮",
    preview: `<button data-demo="ripple-btn" class="relative overflow-hidden px-6 py-2.5 rounded-full text-xs font-medium bg-indigo-600 text-white shadow-md active:scale-95 transition">立即订阅</button>`
  },
  {
    id: "play-morph", title: "播放暂停变形", subtitle: "Play / Pause Morph", category: "按钮",
    preview: `<button data-demo="play-morph" class="w-12 h-12 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg flex items-center justify-center text-lg active:scale-90 transition"><i class="ph-fill ph-play"></i></button>`
  },
  {
    id: "text-roller-btn", title: "文字滚轮按钮", subtitle: "Text Roller Button", category: "按钮",
    preview: `<button data-demo="roller-btn" class="group relative h-10 w-36 overflow-hidden rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium"><span class="flex flex-col transition-transform duration-500 group-hover:-translate-y-10"><span class="h-10 flex items-center justify-center">悬停查看</span><span class="h-10 flex items-center justify-center gap-1 text-indigo-400 dark:text-indigo-600">立即前往 <i class="ph ph-arrow-right"></i></span></span></button>`
  },
  {
    id: "split-action", title: "拆分执行按钮", subtitle: "Split Action Button", category: "按钮",
    preview: `<div class="inline-flex rounded-full overflow-hidden shadow-md border border-indigo-500/30"><button data-demo="split-main" class="px-4 py-2 text-xs font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition">发布更新</button><button data-demo="split-sub" class="px-2.5 py-2 text-xs bg-indigo-600 text-white hover:bg-indigo-500 transition border-l border-white/20 flex items-center"><i class="ph ph-caret-down"></i></button></div>`
  },
  {
    id: "radial-fab", title: "扇形悬浮菜单", subtitle: "Radial FAB Menu", category: "按钮",
    preview: `<div class="relative flex items-center justify-center" data-demo="radial-fab"><button class="fab-sub absolute w-8 h-8 rounded-full bg-sky-500 text-white text-sm opacity-0 scale-50 transition-all duration-500 flex items-center justify-center"><i class="ph ph-pencil-simple"></i></button><button class="fab-sub absolute w-8 h-8 rounded-full bg-emerald-500 text-white text-sm opacity-0 scale-50 transition-all duration-500 flex items-center justify-center"><i class="ph ph-arrow-up"></i></button><button class="fab-sub absolute w-8 h-8 rounded-full bg-rose-500 text-white text-sm opacity-0 scale-50 transition-all duration-500 flex items-center justify-center"><i class="ph-fill ph-heart"></i></button><button class="fab-main relative z-10 w-11 h-11 rounded-full bg-indigo-500 text-white text-lg font-medium shadow-lg transition-transform duration-500 flex items-center justify-center"><i class="ph ph-plus"></i></button></div>`
  },
  {
    id: "shimmer-cta", title: "流光边框 CTA", subtitle: "Shimmer Border CTA", category: "按钮",
    preview: `<div class="shimmer-border-wrap rounded-full"><button data-demo="shimmer-cta" class="relative z-10 inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-white dark:bg-[#111116] text-xs font-semibold text-slate-900 dark:text-white active:scale-95 transition"><i class="ph ph-sparkle text-indigo-500"></i> 立即升级</button></div>`
  },
  {
    id: "slide-unlock", title: "滑动确认解锁", subtitle: "Slide to Unlock", category: "按钮",
    preview: `<div data-demo="slide-unlock" class="relative w-52 h-11 rounded-full bg-slate-200 dark:bg-white/[0.08] p-1 flex items-center select-none overflow-hidden touch-none"><span class="unlock-fill absolute inset-0 bg-emerald-500/20 dark:bg-emerald-500/25 pointer-events-none"></span><span class="unlock-text relative z-10 w-full text-center text-[11px] font-medium text-slate-500 dark:text-zinc-400 pointer-events-none transition-opacity duration-200">向右滑动解锁</span><button type="button" class="unlock-knob absolute left-1 z-20 w-9 h-9 rounded-full bg-white dark:bg-indigo-500 text-slate-800 dark:text-white shadow-md flex items-center justify-center text-sm cursor-grab active:cursor-grabbing"><i class="ph ph-arrow-right"></i></button></div>`
  },
);

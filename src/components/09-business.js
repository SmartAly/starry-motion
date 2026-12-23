// 商业与工具（10）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "cart-fly", title: "购物车飞入", subtitle: "Fly to Cart", category: "商业与工具",
    preview: `<div data-demo="cart-fly" data-count="0" class="relative flex items-center gap-4"><button class="cart-add-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-indigo-500 hover:bg-indigo-400 text-white shadow-md active:scale-95 transition"><i class="ph ph-plus text-xs"></i> 加入购物车</button><div class="cart-target relative w-10 h-10 rounded-full bg-white dark:bg-white/[0.08] border border-zinc-200 dark:border-white/[0.12] flex items-center justify-center text-zinc-700 dark:text-white shadow-sm"><i class="ph ph-shopping-cart text-lg"></i><span class="cart-badge absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">0</span></div></div>`
  },
  {
    id: "rolling-stepper", title: "数量步进滚轮", subtitle: "Rolling Quantity Stepper", category: "商业与工具",
    preview: `<div class="inline-flex items-center gap-1 p-1.5 rounded-full bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.12]" data-demo="stepper" data-count="1"><button class="step-minus w-7 h-7 rounded-full hover:bg-zinc-100 dark:hover:bg-white/[0.1]">−</button><div class="roller-viewport text-sm font-semibold text-zinc-900 dark:text-white"><span class="roller-digit">1</span></div><button class="step-plus w-7 h-7 rounded-full hover:bg-zinc-100 dark:hover:bg-white/[0.1]">+</button></div>`
  },
  {
    id: "pricing-toggle", title: "价格月/年切换", subtitle: "Monthly / Yearly Pricing", category: "商业与工具",
    preview: `<div data-demo="pricing" class="flex flex-col items-center gap-2"><div class="inline-flex p-0.5 rounded-full bg-zinc-200 dark:bg-white/[0.08] text-[11px]"><button class="pr-btn px-3 py-1 rounded-full bg-white dark:bg-zinc-800 font-medium">月付</button><button class="pr-btn px-3 py-1 rounded-full text-zinc-500">年付</button></div><div class="pr-val font-mono text-sm font-bold text-indigo-500">¥99 / 月</div></div>`
  },
  {
    id: "filter-drawer", title: "筛选抽屉计数", subtitle: "Filter Badge Counter", category: "商业与工具",
    preview: `<button data-demo="filter-cnt" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.12] text-xs font-medium text-zinc-700 dark:text-zinc-200"><span>筛选条件</span><span class="fc-badge px-1.5 py-0.5 rounded-full bg-indigo-500 text-white text-[10px]">2</span></button>`
  },
  {
    id: "voice-pulse", title: "语音输入脉冲", subtitle: "Voice Input Pulse", category: "商业与工具",
    preview: `<div data-demo="voice" class="voice-pulse-wrap relative flex items-center justify-center"><span class="voice-ring pointer-events-none absolute w-12 h-12 rounded-full bg-indigo-500/40"></span><span class="voice-ring voice-ring-delay pointer-events-none absolute w-12 h-12 rounded-full bg-indigo-500/30"></span><button class="voice-btn relative z-10 w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xl shadow-lg shadow-indigo-500/30 active:scale-90 transition"><i class="ph-fill ph-microphone"></i></button></div>`
  },
  {
    id: "focus-mode", title: "聚焦模式切换", subtitle: "Focus Mode Toggle", category: "商业与工具",
    preview: `<button data-demo="focus-m" data-active="false" class="focus-pill inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.12] text-zinc-700 dark:text-zinc-200"><span class="relative w-9 h-5 rounded-full bg-zinc-200 dark:bg-white/[0.12] p-0.5 flex items-center"><span class="focus-dot w-4 h-4 rounded-full bg-white dark:bg-zinc-200 shadow-sm"></span></span><span class="focus-label">专注模式</span></button>`
  },
  {
    id: "dial-knob", title: "旋钮刻度调节", subtitle: "Rotary Dial Knob", category: "商业与工具",
    preview: `<div data-demo="knob" class="dial-knob w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-indigo-500/40 flex items-center justify-center cursor-pointer"><span class="w-1 h-4 bg-indigo-500 rounded-full -translate-y-2"></span></div>`
  },
  {
    id: "exposure-slider", title: "曝光调节滑块", subtitle: "Exposure Slider", category: "商业与工具",
    preview: `<div data-demo="expo" class="flex flex-col items-center gap-1.5 w-44"><span class="expo-val font-mono text-xs text-zinc-600 dark:text-zinc-300">+0.0 EV</span><input type="range" min="-20" max="20" value="0" class="w-full accent-amber-400" /></div>`
  },
  {
    id: "qr-share", title: "二维码分享卡片", subtitle: "QR Share Card", category: "商业与工具",
    preview: `<div data-demo="qr-share" class="qr-share-card flex flex-col items-center gap-2 px-5 py-3 rounded-2xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/[0.12] shadow-sm cursor-pointer select-none"><div class="qr-share-code relative w-16 h-16 p-1.5 rounded-xl bg-white border border-zinc-200 overflow-hidden"><div class="grid grid-cols-4 gap-0.5 w-full h-full">${[1,1,0,1,1,0,1,0,0,1,1,1,1,0,1,1].map(b => `<span class="${b ? 'bg-zinc-900' : 'bg-transparent'} rounded-[1px]"></span>`).join('')}</div><span class="qr-share-scan"></span></div><span class="qr-share-label text-xs font-medium text-zinc-700 dark:text-zinc-200">点击分享</span><div class="qr-share-actions"><button class="qr-share-copy px-3 py-1 rounded-full text-[11px] bg-zinc-900 dark:bg-white text-white dark:text-zinc-900">复制链接</button><span class="qr-share-done text-[11px] text-emerald-500"></span></div></div>`
  },
  {
    id: "theme-palette", title: "主题色盘切换", subtitle: "Accent Palette Switch", category: "商业与工具",
    preview: `<div data-demo="palette" class="flex gap-2">${['bg-indigo-500','bg-emerald-500','bg-rose-500','bg-amber-500'].map(bg => `<button class="pal-btn w-6 h-6 rounded-full ${bg} hover:scale-125 transition"></button>`).join('')}</div>`
  },
);

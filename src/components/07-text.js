// 文字与光标（10）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "typewriter", title: "打字机轮播", subtitle: "Typewriter Loop", category: "文字与光标",
    preview: `<div data-demo="typewriter" class="font-mono text-sm font-medium text-slate-800 dark:text-zinc-100"><span>设计让体验</span><span class="tw-word text-indigo-500"></span><span class="animate-pulse">|</span></div>`
  },
  {
    id: "scramble-text", title: "乱码解码标题", subtitle: "Scramble Decode Text", category: "文字与光标",
    preview: `<button data-demo="scramble" class="font-mono text-sm font-semibold tracking-wider text-slate-900 dark:text-white">STARRY MOTION</button>`
  },
  {
    id: "marker-highlight", title: "荧光笔划过", subtitle: "Marker Highlight", category: "文字与光标",
    preview: `<p class="text-xs font-medium text-slate-800 dark:text-zinc-100">这是一段<span class="px-1 rounded bg-amber-300/60 dark:bg-amber-400/30">重点高亮文字</span>示例</p>`
  },
  {
    id: "spoiler-mask", title: "剧透遮罩点击", subtitle: "Spoiler Blur Reveal", category: "文字与光标",
    preview: `<span data-demo="spoiler" class="spoiler-blur inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-white/[0.08] text-xs text-slate-800 dark:text-white">点击揭示隐藏彩蛋 <i class="ph ph-sparkle text-indigo-500"></i></span>`
  },
  {
    id: "gradient-text", title: "渐变流光文字", subtitle: "Animated Gradient Text", category: "文字与光标",
    preview: `<div class="text-lg font-bold anim-gradient-text">Starry Motion</div>`
  },
  {
    id: "circular-badge", title: "环形旋转徽章", subtitle: "Circular Text Badge", category: "文字与光标",
    preview: `<div class="w-16 h-16 rounded-full border border-dashed border-indigo-400/60 flex items-center justify-center gap-0.5 text-[10px] font-medium text-indigo-500" style="animation: orbitSpin 8s linear infinite"><i class="ph ph-sparkle"></i><span>MOTION</span></div>`
  },
  {
    id: "spotlight-box", title: "鼠标聚光灯框", subtitle: "Spotlight Hover Box", category: "文字与光标",
    preview: `<div data-demo="spotlight" class="relative w-48 h-20 rounded-xl bg-slate-900 border border-white/10 overflow-hidden flex items-center justify-center text-xs text-zinc-300 cursor-pointer"><div class="sp-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity" style="background: radial-gradient(80px circle at var(--x,50%) var(--y,50%), rgba(99,102,241,0.45), transparent)"></div><span class="relative z-10">移动鼠标聚光</span></div>`
  },
  {
    id: "wave-text", title: "波浪跳动文字", subtitle: "Wave Bounce Text", category: "文字与光标",
    preview: `<div class="flex gap-0.5 text-sm font-semibold text-indigo-500">${'STARRY'.split('').map((ch,i) => `<span style="animation: floatDot 1.1s ease-in-out ${i*0.08}s infinite">${ch}</span>`).join('')}</div>`
  },
  {
    id: "cube-flip-text", title: "词块翻转立方", subtitle: "3D Word Flip", category: "文字与光标",
    preview: `<div data-demo="cube-text" class="cube-3d flex items-center justify-center cursor-pointer"><span class="cube-word text-sm font-semibold text-indigo-500">极致流畅</span></div>`
  },
  {
    id: "focus-quote", title: "逐词聚焦引用", subtitle: "Word Focus Quote", category: "文字与光标",
    preview: `<div class="flex gap-1.5 text-xs">${['设计','源于','细节','之美'].map(w => `<span class="text-slate-400 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white hover:scale-110 transition cursor-default">${w}</span>`).join('')}</div>`
  },
);

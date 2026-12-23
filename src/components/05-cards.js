// 卡片与内容（13）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "tilt-card", title: "3D 光泽倾斜卡", subtitle: "3D Tilt Card", category: "卡片与内容",
 preview: `<div class="tilt-stage"><div data-demo="tilt" class="tilt-card w-52 h-28 rounded-2xl p-4 flex flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950 text-white shadow-xl cursor-pointer"><div class="tilt-glare"></div><div class="relative z-10 text-[10px] text-indigo-300 tracking-wider uppercase">Starry UI</div><div class="relative z-10 text-xs font-semibold">移动鼠标体验光影</div></div></div>`
  },
  {
    id: "card-flip", title: "翻转会员黑卡", subtitle: "Membership Card Flip", category: "卡片与内容",
 preview: `<div class="flip-scene" data-demo="flip-card"><div class="flip-card-inner"><div class="flip-face p-4 flex flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950 text-white shadow-xl"><div class="flex items-center justify-between"><span class="text-[10px] text-indigo-300 uppercase">Starry Member</span>${LOGO_SVG(24, 20)}</div><div class="text-xs font-semibold">点击翻转黑卡</div></div><div class="flip-face flip-back p-4 flex flex-col justify-between bg-gradient-to-br from-indigo-950 to-zinc-950 text-white shadow-xl"><div class="h-5 -mx-4 mt-1 bg-black/70"></div><div class="flex justify-between text-[10px] font-mono text-zinc-300"><span>STARRY</span><span>2026</span></div></div></div></div>`
  },
  {
    id: "card-stack", title: "堆叠卡片切换", subtitle: "Card Stack Switch", category: "卡片与内容",
 preview: `<div data-demo="card-stack" class="relative w-44 h-24 cursor-pointer select-none"><div class="stack-item absolute inset-0 rounded-xl bg-sky-100 dark:bg-sky-950 p-3 flex flex-col justify-center shadow-sm" style="transform:translateY(12px) scale(0.9);z-index:1;opacity:0.75"><div class="text-xs font-semibold text-zinc-900 dark:text-white">卡片 03</div><div class="stack-hint text-[10px] text-zinc-500 dark:text-zinc-400">待机排队中</div></div><div class="stack-item absolute inset-0 rounded-xl bg-indigo-100 dark:bg-indigo-950 p-3 flex flex-col justify-center shadow-sm" style="transform:translateY(6px) scale(0.95);z-index:2;opacity:0.9"><div class="text-xs font-semibold text-zinc-900 dark:text-white">卡片 02</div><div class="stack-hint text-[10px] text-zinc-500 dark:text-zinc-400">下一张就绪</div></div><div class="stack-item absolute inset-0 rounded-xl bg-white dark:bg-[#18181f] p-3 flex flex-col justify-center shadow-md" style="transform:translateY(0) scale(1);z-index:3;opacity:1"><div class="text-xs font-semibold text-zinc-900 dark:text-white">卡片 01</div><div class="stack-hint text-[10px] text-zinc-500 dark:text-zinc-400">点击切换下一张</div></div></div>`
  },
  {
    id: "compare-slider", title: "前后对比滑块", subtitle: "Before / After Slider", category: "卡片与内容",
 preview: `<div data-demo="compare" class="relative w-52 h-24 rounded-xl shadow-sm overflow-hidden "><div class="absolute inset-0 bg-gradient-to-r from-indigo-500 to-sky-400 flex items-center justify-end pr-3 text-white text-[10px] font-medium">优化后</div><div class="cmp-before absolute inset-0 bg-zinc-800 flex items-center pl-3 text-zinc-300 text-[10px] font-medium overflow-hidden" style="clip-path:inset(0 50% 0 0)">优化前</div><input type="range" min="10" max="90" value="50" class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" /></div>`
  },
  {
    id: "expand-card", title: "展开详情卡片", subtitle: "Expandable Card", category: "卡片与内容",
 preview: `<div data-demo="expand-card" class="expand-card w-48 rounded-xl p-3 bg-white dark:bg-[#141418] cursor-pointer"><div class="text-xs font-semibold text-zinc-900 dark:text-white">点击展开详情</div><div class="exp-body"><div><div class="exp-more mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">这里展示了更多组件属性与设计说明。</div></div></div></div>`
  },
  {
    id: "vinyl-player", title: "音乐黑胶旋转", subtitle: "Vinyl Turntable", category: "卡片与内容",
 preview: `<button data-demo="vinyl" class="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white dark:bg-[#141418] shadow-sm"><div class="vinyl-disc is-playing w-11 h-11 rounded-full bg-gradient-to-tr from-zinc-900 via-zinc-700 to-zinc-900 flex items-center justify-center"><span class="w-3.5 h-3.5 rounded-full bg-indigo-500"></span></div><span class="vinyl-label text-xs font-medium text-zinc-700 dark:text-zinc-200">播放中</span></button>`
  },
  {
    id: "bell-notify", title: "通知铃铛摇晃", subtitle: "Bell Notification", category: "卡片与内容",
 preview: `<button data-demo="bell" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.06] text-xs font-medium text-zinc-700 dark:text-zinc-200"><span class="bell-shake inline-flex text-base text-amber-500"><i class="ph-fill ph-bell-ringing"></i></span><span>响铃提醒</span></button>`
  },
  {
    id: "swipe-msg", title: "消息左滑操作", subtitle: "Swipe Action Row", category: "卡片与内容",
 preview: `<div data-demo="swipe-msg" class="relative w-52 h-11 rounded-xl overflow-hidden bg-rose-500 flex items-center justify-end pr-3 text-white text-xs"><span class="text-[11px]">删除</span><div class="swipe-front absolute inset-0 bg-white dark:bg-[#18181f] px-3 flex items-center justify-between text-xs text-zinc-700 dark:text-zinc-200 cursor-pointer transition-transform duration-300"><span>点击模拟左滑</span><i class="ph ph-arrow-left text-zinc-400"></i></div></div>`
  },
  {
    id: "audio-wave-card", title: "音频波形卡片", subtitle: "Audio Waveform Card", category: "卡片与内容",
 preview: `<button data-demo="eq-card" class="flex items-end gap-1 h-10 px-4 py-2 rounded-xl bg-indigo-500/10 ">${[0,0.2,0.4,0.1,0.3,0.5,0.2].map(d => `<span class="eq-bar h-6 bg-indigo-500" style="animation-delay:${d}s"></span>`).join('')}</button>`
  },
  {
    id: "flip-clock", title: "倒计时翻页卡", subtitle: "Countdown Flip Card", category: "卡片与内容",
    preview: `<div data-demo="flip-clock" class="flex items-center gap-1.5 font-mono text-xl font-bold text-white cursor-pointer select-none" title="点击翻页"><span class="flip-clock-unit"><span class="flip-clock-card clk-min inline-block px-2.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-800 shadow-inner">09</span></span><span class="text-zinc-500">:</span><span class="flip-clock-unit"><span class="flip-clock-card clk-sec inline-block px-2.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-800 shadow-inner">42</span></span></div>`
  },
  {
    id: "coupon-tear", title: "优惠券撕开", subtitle: "Tearable Coupon", category: "卡片与内容",
    preview: `<div data-demo="coupon-tear" class="flex items-center cursor-pointer select-none"><div class="px-3 py-2 rounded-l-xl bg-amber-500 text-white text-xs font-bold">¥20</div><div class="tear-stub px-3 py-2 rounded-r-xl bg-amber-100 dark:bg-amber-500/20 border-l-2 border-dashed border-amber-500 text-amber-700 dark:text-amber-300 text-xs transition-all duration-300">点击撕开</div></div>`
  },
  {
    id: "scratch-card", title: "刮刮卡涂层", subtitle: "Scratch Reveal Card", category: "卡片与内容",
 preview: `<div data-demo="scratch" class="relative w-48 h-16 rounded-xl bg-indigo-500/15 flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300 overflow-hidden cursor-pointer"><i class="ph ph-confetti text-base"></i><span>恭喜获得 8 折券</span><div class="scratch-cover absolute inset-0 bg-zinc-300 dark:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 text-xs transition-opacity duration-500">点击刮开涂层</div></div>`
  },
  {
    id: "boarding-pass", title: "登机牌撕票", subtitle: "Boarding Pass", category: "卡片与内容",
    preview: `<!-- Lucian UX/UI Prompt #461 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#461 --><div class="u461" data-demo="boarding-pass"> <div class="u461-scene"> <div class="u461-card" role="group" aria-label="Boarding pass"> <div class="u461-main"> <div class="u461-top u461-lay"> <span class="u461-mk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21.6 12c0-.85-.75-1.4-1.6-1.4h-5.1L9.9 3.4H7.6l2.5 7.2H5.4L3.7 8.5H2.1l.95 3.5-.95 3.5h1.6l1.7-2.1h4.7l-2.5 7.2h2.3l5-7.2H20c.85 0 1.6-.55 1.6-1.4z"/></svg></span> <span class="u461-k">Boarding pass</span> <span class="u461-fl">LC 1207</span> </div> <div class="u461-rt u461-lay"> <div class="u461-ap"><b>ICN</b><small>Seoul/Incheon</small></div> <div class="u461-pa" aria-hidden="true"> <svg class="u461-arc" viewBox="0 0 60 30" preserveAspectRatio="none"><path d="M3 27C14 6 46 6 57 27"/></svg> <span class="u461-pl"><svg viewBox="0 0 24 24"><path d="M21.6 12c0-.85-.75-1.4-1.6-1.4h-5.1L9.9 3.4H7.6l2.5 7.2H5.4L3.7 8.5H2.1l.95 3.5-.95 3.5h1.6l1.7-2.1h4.7l-2.5 7.2h2.3l5-7.2H20c.85 0 1.6-.55 1.6-1.4z"/></svg></span> </div> <div class="u461-ap"><b>CJU</b><small>Jeju</small></div> </div> <div class="u461-fd u461-lay"> <div><span>Date</span><b>11.28</b></div> <div><span>Boards</span><b>09:40</b></div> <div><span>Gate</span><b>12</b></div> </div> <i class="u461-sh"></i><i class="u461-gl"></i> </div> <button type="button" class="u461-stub" aria-label="Tear off seat stub" aria-pressed="false"> <i class="u461-perf" aria-hidden="true"></i> <span class="u461-sb u461-lay" aria-hidden="true"><span>Seat</span><b>14A</b><em>LC 1207</em><svg class="u461-bc" viewBox="0 0 58 30"></svg></span> <i class="u461-sh"></i><i class="u461-gl"></i><i class="u461-ring"></i> </button> </div> </div> <p class="u461-live" role="status"></p> </div>`
  },
);

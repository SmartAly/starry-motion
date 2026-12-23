// 开关与选择（12）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "elastic-toggle", title: "弹性滑动开关", subtitle: "Elastic Toggle Switch", category: "开关与选择",
    preview: `<div class="flex flex-col items-center gap-2"><button class="elastic-switch" data-demo="elastic-switch"><span class="elastic-knob block"></span></button><span class="elastic-status text-[11px] text-zinc-500 dark:text-zinc-400">按住体验拉伸形变</span></div>`
  },
  {
    id: "day-night-switch", title: "日夜天空开关", subtitle: "Day / Night Sky Switch", category: "开关与选择",
    preview: `<div class="flex flex-col items-center gap-2"><button class="sky-toggle-btn is-night" data-demo="sky-toggle"><div class="sky-stars"><span class="sky-star" style="top:10px;left:16px;width:3px;height:3px;"></span><span class="sky-star" style="top:24px;left:26px;width:2px;height:2px;animation-delay:0.5s"></span></div><div class="sky-clouds"></div><div class="sky-thumb"><span class="moon-crater" style="top:8px;left:10px;width:9px;height:9px"></span><span class="moon-crater" style="top:21px;left:20px;width:7px;height:7px"></span></div></button><span class="sky-state-label text-[11px] text-zinc-500 dark:text-zinc-400">夜间星空模式</span></div>`
  },
  {
    id: "lock-switch", title: "锁环安全开关", subtitle: "Lock Security Switch", category: "开关与选择",
 preview: `<button data-demo="lock-switch" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-medium active:scale-95 transition"><span class="lock-icon inline-flex text-sm"><i class="ph ph-lock-key"></i></span><span class="lock-label">已安全锁定</span></button>`
  },
  {
    id: "follow-toggle", title: "关注状态切换", subtitle: "Follow Toggle", category: "开关与选择",
    preview: `<button data-demo="follow-btn" class="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90 active:scale-95 transition"><i class="ph ph-plus"></i> 关注作者</button>`
  },
  {
    id: "bookmark-ribbon", title: "书签丝带下拉", subtitle: "Bookmark Ribbon", category: "开关与选择",
 preview: `<button class="bookmark-ribbon-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 active:scale-95 shadow-sm" data-demo="bookmark-btn" data-saved="false"><svg class="bookmark-svg w-4 h-4 text-zinc-400 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg><span class="bookmark-label text-xs font-medium">收藏灵感</span></button>`
  },
  {
    id: "heart-like-burst", title: "点赞爱心迸发", subtitle: "Heart Like Burst", category: "开关与选择",
 preview: `<button class="like-burst-btn relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 active:scale-95 shadow-sm" data-demo="like-six" data-liked="false"><svg class="heart-svg w-4 h-4 text-zinc-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg><span class="text-xs font-medium">点赞收藏</span></button>`
  },
  {
    id: "star-rating", title: "星级评分交互", subtitle: "Star Rating", category: "开关与选择",
    preview: `<div class="flex flex-col items-center gap-1.5" data-demo="star-rating" data-score="4"><div class="flex items-center gap-1">${[1,2,3,4,5].map(n => `<button class="star-rate-btn text-xl ${n <= 4 ? 'text-amber-400' : 'text-zinc-300 dark:text-zinc-700'}" data-val="${n}"><i class="ph-fill ph-star"></i></button>`).join('')}</div><span class="star-caption text-xs text-zinc-500 dark:text-zinc-400">推荐</span></div>`
  },
  {
    id: "mood-slider", title: "心情表情滑块", subtitle: "Mood Slider", category: "开关与选择",
    preview: `<div data-demo="mood-slider" class="flex flex-col items-center gap-2 w-48"><span class="mood-emoji text-3xl text-indigo-500 inline-flex transition-transform duration-200"><i class="ph-fill ph-smiley"></i></span><input type="range" min="0" max="4" value="3" class="w-full accent-indigo-500 cursor-pointer" /></div>`
  },
  {
    id: "interest-chips", title: "兴趣标签多选", subtitle: "Multi-Select Chips", category: "开关与选择",
 preview: `<div data-demo="chips" class="flex flex-wrap justify-center gap-1.5 max-w-[220px]">${['动效','插画','排版','3D','交互','字体'].map((t,i) => `<button class="chip-btn px-3 py-1 rounded-full text-xs transition ${i<2 ? 'bg-indigo-500 text-white ' : 'bg-white dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 '}">${t}</button>`).join('')}</div>`
  },
  {
    id: "color-picker", title: "颜色圆点选择", subtitle: "Color Swatch Picker", category: "开关与选择",
    preview: `<div data-demo="color-pick" class="flex items-center gap-2.5">${['#6366f1','#ec4899','#10b981','#f59e0b','#38bdf8'].map((c,i) => `<button data-c="${c}" class="swatch-btn w-7 h-7 rounded-full transition-transform ${i===0 ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110 dark:ring-offset-[#0a0a0d]' : ''}" style="background:${c}"></button>`).join('')}</div>`
  },
  {
    id: "size-selector", title: "尺寸版本切换", subtitle: "Size / Tier Selector", category: "开关与选择",
    preview: `<div data-demo="size-sel" class="inline-flex gap-1.5 p-1 rounded-xl bg-zinc-200/70 dark:bg-white/[0.06]">${['S','M','L','XL'].map((s,i) => `<button class="size-btn w-9 h-8 rounded-lg text-xs font-medium transition ${i===1 ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500 dark:text-zinc-400'}">${s}</button>`).join('')}</div>`
  },
  {
    id: "selection-controls", title: "选择控件组", subtitle: "Checkbox, Radio & Switch", category: "开关与选择",
    preview: `<!-- Lucian UX/UI Prompt #433 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#433 --><div class="u433" data-demo="selection-controls"> <div class="u433-g"> <label class="u433-row"><input class="u433-in" type="checkbox"><span class="u433-cb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5.5 12.5 4 4 9-9.5"/></svg></span>I agree to the terms</label> <div class="u433-rg" role="radiogroup" aria-label="Frequency"> <label class="u433-row"><input class="u433-in" type="radio" checked><span class="u433-rd" aria-hidden="true"></span>Daily</label> <label class="u433-row"><input class="u433-in" type="radio"><span class="u433-rd" aria-hidden="true"></span>Weekly</label> </div> <label class="u433-row u433-sw-row">Push notifications<input class="u433-in" type="checkbox" role="switch" checked><span class="u433-sw" aria-hidden="true"></span></label> </div> </div>`
  },
);

// 数据与图表（10）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "dynamic-bars", title: "动态柱状图", subtitle: "Animated Bar Chart", category: "数据与图表",
    preview: `<div data-demo="dyn-bars" class="flex items-end gap-2 h-20 cursor-pointer">${[45,80,60,95,70].map(h => `<div class="dbar w-5 h-full rounded-t-md bg-gradient-to-t from-indigo-600 to-sky-400" style="transform:scaleY(${h / 100})"></div>`).join('')}</div>`
  },
  {
    id: "activity-rings", title: "环形进度活动环", subtitle: "Activity Rings", category: "数据与图表",
    preview: `<svg data-demo="activity-rings" class="cursor-pointer" width="68" height="68" viewBox="0 0 64 64" title="点击重播"><circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" class="text-slate-200 dark:text-white/10" stroke-width="5"/><circle class="activity-ring-progress ring-outer" cx="32" cy="32" r="24" fill="none" stroke="#6366f1" stroke-width="5" stroke-linecap="round" stroke-dasharray="151" stroke-dashoffset="151" data-target="36" transform="rotate(-90 32 32)"/><circle cx="32" cy="32" r="16" fill="none" stroke="currentColor" class="text-slate-200 dark:text-white/10" stroke-width="5"/><circle class="activity-ring-progress ring-inner" cx="32" cy="32" r="16" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="100" data-target="22" transform="rotate(-90 32 32)"/></svg>`
  },
  {
    id: "rolling-counter", title: "滚动数字计数器", subtitle: "Rolling Counter", category: "数据与图表",
    preview: `<div class="flex flex-col items-center gap-2" data-demo="counter"><div class="counter-val font-mono text-2xl font-bold text-slate-900 dark:text-white">12,840</div><button class="counter-replay px-3 py-1 rounded-full text-[11px] bg-slate-200/80 dark:bg-white/[0.08] text-slate-700 dark:text-zinc-200">重播数字滚动</button></div>`
  },
  {
    id: "trend-line", title: "交互折线趋势", subtitle: "Interactive Sparkline", category: "数据与图表",
    preview: `<svg width="160" height="54" viewBox="0 0 160 54"><polyline fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="5,42 35,28 65,34 95,16 125,22 155,8"/><circle cx="155" cy="8" r="4" fill="#38bdf8"/></svg>`
  },
  {
    id: "pie-donut", title: "饼图环形图切换", subtitle: "Pie / Donut Toggle", category: "数据与图表",
    preview: `<button data-demo="pie-donut" data-mode="donut" class="flex items-center gap-3 cursor-pointer"><svg width="56" height="56" viewBox="0 0 36 36"><circle class="pie-donut-seg" cx="18" cy="18" r="12" fill="none" stroke="#6366f1" stroke-width="8" stroke-dasharray="52 75"/><circle class="pie-donut-seg" cx="18" cy="18" r="12" fill="none" stroke="#38bdf8" stroke-width="8" stroke-dasharray="23 75" stroke-dashoffset="-52"/></svg><span class="pd-label text-xs font-medium text-slate-600 dark:text-zinc-300">环形图</span></button>`
  },
  {
    id: "heatmap-grid", title: "贡献热力格", subtitle: "Contribution Heatmap", category: "数据与图表",
    preview: `<div class="grid grid-cols-7 gap-1">${[1,2,3,2,4,3,1,0,3,4,2,1,3,2].map(v => `<span class="w-3.5 h-3.5 rounded-sm ${['bg-slate-200 dark:bg-white/[0.06]','bg-emerald-200 dark:bg-emerald-900','bg-emerald-300 dark:bg-emerald-700','bg-emerald-400 dark:bg-emerald-500','bg-emerald-500 dark:bg-emerald-400'][v]}"></span>`).join('')}</div>`
  },
  {
    id: "gauge-needle", title: "仪表盘指针", subtitle: "Gauge Meter", category: "数据与图表",
    preview: `<svg width="100" height="60" viewBox="0 0 100 60"><path d="M12 50 A38 38 0 0 1 88 50" fill="none" stroke="#6366f1" stroke-width="7" stroke-linecap="round"/><line x1="50" y1="50" x2="72" y2="24" stroke="#f43f5e" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#f43f5e"/></svg>`
  },
  {
    id: "funnel-bars", title: "漏斗转化条", subtitle: "Conversion Funnel", category: "数据与图表",
    preview: `<div class="flex flex-col items-center gap-1 w-40"><div class="h-3 w-full rounded bg-indigo-500"></div><div class="h-3 w-3/4 rounded bg-indigo-400"></div><div class="h-3 w-1/2 rounded bg-sky-400"></div></div>`
  },
  {
    id: "resource-bar", title: "资源占比条", subtitle: "Resource Allocation", category: "数据与图表",
    preview: `<div class="w-48 h-3 rounded-full overflow-hidden flex"><div class="h-full w-1/2 bg-indigo-500"></div><div class="h-full w-1/4 bg-emerald-500"></div><div class="h-full w-1/6 bg-amber-400"></div></div>`
  },
  {
    id: "live-orders", title: "实时订单滚动", subtitle: "Live Order Ticker", category: "数据与图表",
    preview: `<div class="px-3.5 py-2 rounded-xl bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.1] flex items-center gap-2 text-xs"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span><span class="text-slate-700 dark:text-zinc-200">新订单 · 专业版年付</span></div>`
  },
);

// 表单与输入（12）— 新增组件：在数组里加一项 { id, title, subtitle, category, preview }，交互写到 src/demos.js 并给根元素加 data-demo，跑 node build.mjs。
SM_COMPONENTS.push(
  {
    id: "float-label", title: "浮动标签输入", subtitle: "Floating Label Input", category: "表单与输入",
    preview: `<div class="relative w-52"><input type="text" placeholder=" " class="float-input peer w-full px-3.5 pt-4 pb-1.5 rounded-xl text-xs bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40" /><label class="float-label pointer-events-none absolute left-3.5 top-3 text-xs text-slate-400">电子邮箱</label></div>`
  },
  {
    id: "otp-input", title: "6位验证码输入", subtitle: "6-Digit OTP Input", category: "表单与输入",
    preview: `<div data-demo="otp" class="flex gap-1.5">${[0,1,2,3,4,5].map(() => `<input maxlength="1" class="otp-box w-8 h-9 text-center rounded-lg text-sm font-mono font-semibold bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.15] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />`).join('')}</div>`
  },
  {
    id: "password-meter", title: "密码强度检测", subtitle: "Password Strength Meter", category: "表单与输入",
    preview: `<div class="w-full max-w-[228px] flex flex-col gap-2" data-demo="password-meter"><input type="password" placeholder="输入密码测试强度" class="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-800 dark:text-white focus:outline-none" /><div class="grid grid-cols-4 gap-1.5"><span class="strength-bar h-1.5 rounded-full transition-colors duration-300 bg-slate-200 dark:bg-white/10"></span><span class="strength-bar h-1.5 rounded-full transition-colors duration-300 bg-slate-200 dark:bg-white/10"></span><span class="strength-bar h-1.5 rounded-full transition-colors duration-300 bg-slate-200 dark:bg-white/10"></span><span class="strength-bar h-1.5 rounded-full transition-colors duration-300 bg-slate-200 dark:bg-white/10"></span></div><div class="strength-label text-[11px] text-slate-500 dark:text-zinc-400 text-right">等待输入</div></div>`
  },
  {
    id: "char-limit", title: "字数限制提示", subtitle: "Character Counter", category: "表单与输入",
    preview: `<div data-demo="char-limit" class="w-52 flex flex-col gap-1"><input maxlength="20" placeholder="最多输入 20 字..." class="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-900 dark:text-white focus:outline-none" /><div class="char-num text-[11px] text-slate-400 text-right font-mono">0 / 20</div></div>`
  },
  {
    id: "search-auto", title: "搜索自动补全", subtitle: "Search Autocomplete", category: "表单与输入",
    preview: `<div data-demo="search-auto" class="relative w-52"><input placeholder="输入 “S” 查看补全..." class="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-900 dark:text-white focus:outline-none" /><div class="auto-list hidden mt-1 rounded-xl bg-white dark:bg-[#16161b] border border-slate-200 dark:border-white/[0.1] p-1 text-[11px] text-slate-700 dark:text-zinc-300 shadow-lg"></div></div>`
  },
  {
    id: "email-fix", title: "邮箱纠错提示", subtitle: "Email Typo Suggest", category: "表单与输入",
    preview: `<div data-demo="email-fix" class="w-52 flex flex-col gap-1.5"><input value="hello@gmial.com" class="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-[#141418] border border-amber-400/50 text-slate-900 dark:text-white focus:outline-none" /><button class="fix-btn text-[11px] text-amber-500 hover:underline text-left">您是不是想输入 @gmail.com ？</button></div>`
  },
  {
    id: "auto-textarea", title: "评论框自动增高", subtitle: "Auto-Grow Textarea", category: "表单与输入",
    preview: `<textarea rows="1" data-demo="auto-ta" placeholder="输入多行自动增高..." class="auto-ta w-52 px-3 py-2 rounded-xl text-xs bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-900 dark:text-white resize-none overflow-hidden focus:outline-none"></textarea>`
  },
  {
    id: "dropzone", title: "文件拖拽上传", subtitle: "File Dropzone", category: "表单与输入",
    preview: `<div data-demo="dropzone" class="w-52 h-24 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/20 flex flex-col items-center justify-center gap-1 text-xs text-slate-500 dark:text-zinc-400 cursor-pointer hover:border-indigo-400 transition"><i class="ph ph-upload-simple text-base"></i><span class="dz-text">点击模拟上传文件</span></div>`
  },
  {
    id: "phone-code", title: "电话区号输入", subtitle: "Phone Code Input", category: "表单与输入",
    preview: `<div class="inline-flex w-52 rounded-xl overflow-hidden border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#141418]"><select class="bg-slate-100 dark:bg-white/[0.06] px-2 text-xs text-slate-700 dark:text-zinc-200 focus:outline-none"><option>+86</option><option>+82</option><option>+1</option></select><input placeholder="输入手机号" class="flex-1 px-2.5 py-2 text-xs bg-transparent text-slate-900 dark:text-white focus:outline-none" /></div>`
  },
  {
    id: "coupon-apply", title: "优惠券应用", subtitle: "Coupon Apply", category: "表单与输入",
    preview: `<div data-demo="coupon-apply" class="flex w-52 gap-1.5"><input value="STARRY20" class="flex-1 px-2.5 py-1.5 rounded-xl text-xs font-mono bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-900 dark:text-white uppercase focus:outline-none" /><button class="cp-btn px-3 py-1.5 rounded-xl text-xs font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition">应用</button></div>`
  },
  {
    id: "signature-pad", title: "签名手写板", subtitle: "Signature Pad", category: "表单与输入",
    preview: `<div data-demo="sig-pad" class="flex flex-col items-center gap-1.5"><canvas width="200" height="72" class="rounded-xl bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] cursor-crosshair"></canvas><button class="sig-clear text-[10px] text-slate-400 hover:text-rose-400">清除签名</button></div>`
  },
  {
    id: "tag-creator", title: "快速添加标签", subtitle: "Quick Tag Input", category: "表单与输入",
    preview: `<div data-demo="tag-creator" class="w-52 flex flex-col gap-1.5"><div class="tag-pool flex flex-wrap gap-1"><span class="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/15 text-indigo-500">UI设计</span></div><input placeholder="回车添加新标签" class="w-full px-2.5 py-1.5 rounded-xl text-xs bg-white dark:bg-[#141418] border border-slate-200 dark:border-white/[0.12] text-slate-900 dark:text-white focus:outline-none" /></div>`
  },
);

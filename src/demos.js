// 全部组件的交互绑定。每个区块以 document.querySelectorAll('[data-demo="键名"]') 开头，
// build.mjs 会按 data-demo 键名抽取对应区块，拼进「查看代码」的真实源码片段——新增交互请保持这个写法与 8 空格缩进。
function initPillTabs() {
  document.querySelectorAll('[data-demo="pill-tabs"]').forEach(track => {
    if (track.dataset.bound === '1') return;
    track.dataset.bound = '1';
    const indicator = track.querySelector('.pill-tabs-indicator');
    const buttons = track.querySelectorAll('.tab-btn');
    const moveTo = (btn) => {
      indicator.style.width = `${btn.offsetWidth}px`;
      indicator.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
      buttons.forEach(b => {
        const act = b === btn;
        b.dataset.active = String(act);
        b.classList.toggle('text-slate-900', act);
        b.classList.toggle('dark:text-white', act);
        b.classList.toggle('text-slate-500', !act);
        b.classList.toggle('dark:text-zinc-400', !act);
      });
    };
    const initial = track.querySelector('[data-active="true"]') || buttons[0];
    if (initial) { // 首帧直接落位，不从 0 宽长出来（Lucian 同法）
      indicator.style.transition = 'none';
      moveTo(initial);
      requestAnimationFrame(() => { indicator.style.transition = ''; });
    }
    buttons.forEach(b => b.addEventListener('click', () => moveTo(b)));
  });
}

const REDUCE_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function bindDemos() {
  // 磁吸按钮
  document.querySelectorAll('[data-demo="magnetic"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    let cx = 0, cy = 0;
    btn.addEventListener('pointerenter', () => {
      const r = btn.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    });
    btn.addEventListener('pointermove', e => {
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const p = Math.max(0, 1 - Math.hypot(dx, dy) / 240); // Lucian 002 距离衰减
      btn.style.transform = `translate(${(dx * 0.25 * p).toFixed(1)}px, ${(dy * 0.3 * p).toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = 'translate(0,0)'; });
  });

  // 长按删除（Lucian 003：rAF 推进、松手 2.4 倍速回落、可续按）
  document.querySelectorAll('[data-demo="hold-del"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const fill = btn.querySelector('.hold-fill');
    const label = btn.querySelector('.hold-label');
    const HOLD = 1200;
    let p = 0, raf = 0, last = 0, holding = false, done = false;
    const set = v => { p = v; fill.style.transform = `scaleX(${v.toFixed(4)})`; };
    const tick = now => {
      if (!btn.isConnected) { raf = 0; return; }
      const dt = now - (last || now);
      last = now;
      if (holding) set(Math.min(1, p + dt / HOLD));
      else set(Math.max(0, p - dt / (HOLD / 2.4)));
      if (p >= 1 && holding && !done) {
        done = true;
        label.innerHTML = '<i class="ph ph-check"></i> 已删除';
      }
      if (holding || p > 0) raf = requestAnimationFrame(tick);
      else {
        raf = 0; last = 0;
        if (done) { done = false; label.innerHTML = '<i class="ph ph-trash"></i> 按住确认删除'; }
      }
    };
    const start = () => {
      if (REDUCE_MOTION) {
        holding = true;
        set(1);
        if (!done) { done = true; label.innerHTML = '<i class="ph ph-check"></i> 已删除'; }
        return;
      }
      holding = true;
      if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
    };
    const stop = () => {
      holding = false;
      if (REDUCE_MOTION) {
        set(0);
        if (done) { done = false; label.innerHTML = '<i class="ph ph-trash"></i> 按住确认删除'; }
        return;
      }
      if (!raf && p > 0) raf = requestAnimationFrame(tick);
    };
    btn.addEventListener('pointerdown', e => { if (e.button === 0) { btn.setPointerCapture(e.pointerId); start(); } });
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointercancel', stop);
    btn.addEventListener('lostpointercapture', stop);
    btn.addEventListener('contextmenu', e => e.preventDefault());
    btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } });
    btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); });
    btn.addEventListener('blur', stop);
  });

  // 进度下载（Lucian 004：rAF + 非匀速曲线，下载中再点取消）
  document.querySelectorAll('[data-demo="prog-dl"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const fill = btn.querySelector('.dl-fill');
    const label = btn.querySelector('.dl-label');
    const DUR = 2200;
    let raf = 0, timer = 0, running = false;
    const set = v => {
      fill.style.transform = `scaleX(${v.toFixed(4)})`;
      label.innerHTML = v >= 1 ? '<i class="ph ph-check"></i> 下载完成' : `下载中 ${Math.round(v * 100)}%`;
    };
    const reset = () => {
      cancelAnimationFrame(raf); clearTimeout(timer); running = false;
      fill.style.transform = 'scaleX(0)';
      label.innerHTML = '<i class="ph ph-download-simple"></i> 下载资源';
    };
    btn.addEventListener('click', () => {
      if (running) { reset(); return; }
      running = true;
      set(0);
      const t0 = performance.now();
      const step = now => {
        if (!btn.isConnected) return;
        const x = Math.min(1, (now - t0) / DUR);
        set(Math.min(1, x + Math.sin(x * Math.PI * 3) * 0.045 * (1 - x))); // Lucian 004 曲线
        if (x < 1) raf = requestAnimationFrame(step);
        else timer = setTimeout(reset, 1400);
      };
      raf = requestAnimationFrame(step);
    });
  });

  // 纸飞机发送
  document.querySelectorAll('[data-demo="plane-send"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const ic = btn.querySelector('.plane-icon');
      const lb = btn.querySelector('.plane-label');
            ic.style.transition = 'transform 0.45s cubic-bezier(0.34,1.45,0.64,1), opacity 0.35s cubic-bezier(0.2,0.8,0.2,1)';
            ic.style.transform = 'translate(26px, -18px) scale(0.6)';
            ic.style.opacity = '0';
      lb.textContent = '已发送';
      setTimeout(() => {
              ic.style.transition = 'none';
              ic.style.transform = 'translate(-14px, 8px) scale(0.8)';
              requestAnimationFrame(() => {
                ic.style.transition = 'transform 0.5s cubic-bezier(0.34,1.45,0.64,1), opacity 0.35s cubic-bezier(0.2,0.8,0.2,1)';
                ic.style.transform = 'translate(0,0) scale(1)';
                ic.style.opacity = '1';
                lb.textContent = '发送消息';
              });
            }, 750);
    });
  });

  // 涟漪按钮
  document.querySelectorAll('[data-demo="ripple-btn"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', e => {
      const r = btn.getBoundingClientRect();
      const d = document.createElement('span');
      d.className = 'ripple-dot';
      const size = Math.max(r.width, r.height);
      d.style.width = d.style.height = `${size}px`;
      d.style.left = `${e.clientX - r.left - size / 2}px`;
      d.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(d);
      setTimeout(() => d.remove(), 600);
    });
  });

  // 播放变形
  document.querySelectorAll('[data-demo="play-morph"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    let playing = false;
    btn.addEventListener('click', () => {
            playing = !playing;
      btn.innerHTML = playing ? '<i class="ph-fill ph-pause"></i>' : '<i class="ph-fill ph-play"></i>';
            btn.firstElementChild.animate(
              [{ transform: 'scale(0.55) rotate(-25deg)', opacity: 0.4 }, { transform: 'scale(1) rotate(0)', opacity: 1 }],
              { duration: 450, easing: 'cubic-bezier(0.34,1.45,0.64,1)' }
            );
    });
  });

  // 扇形菜单
  document.querySelectorAll('[data-demo="radial-fab"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const main = wrap.querySelector('.fab-main');
    const subs = wrap.querySelectorAll('.fab-sub');
    let open = false;
    const offsets = ['translate(-46px,-18px)','translate(0,-52px)','translate(46px,-18px)'];
    main.addEventListener('click', () => {
      open = !open;
      main.style.transform = open ? 'rotate(45deg)' : 'rotate(0)';
      subs.forEach((s,i) => {
        s.style.transitionDelay = `${(open ? i : subs.length - 1 - i) * 55}ms`;
        s.style.opacity = open ? '1' : '0';
        s.style.transform = open ? `${offsets[i]} scale(1)` : 'translate(0,0) scale(0.5)';
      });
    });
  });

  // 滑动解锁
  document.querySelectorAll('[data-demo="slide-unlock"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const knob = wrap.querySelector('.unlock-knob');
    const txt = wrap.querySelector('.unlock-text');
    const fill = wrap.querySelector('.unlock-fill');
    let unlocked = false;
    let dragging = false;
    let startX = 0;
    let currentX = 0;
    let maxSlide = 164;

    const getMax = () => Math.max(0, wrap.clientWidth - knob.offsetWidth - 8);
    const applyX = (x, animate) => {
      knob.style.transition = animate ? 'transform 0.45s cubic-bezier(0.34, 1.45, 0.64, 1), background-color 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none';
      fill.style.transition = animate ? 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none';
      knob.style.transform = `translateX(${x}px)`;
      fill.style.transform = `scaleX(${Math.min(1, (x + knob.offsetWidth / 2 + 4) / wrap.clientWidth).toFixed(4)})`;
      if (!unlocked) {
        txt.style.opacity = String(Math.max(0, 1 - x / (maxSlide * 0.75)));
      }
    };

    const setUnlocked = (state) => {
      unlocked = state;
      maxSlide = getMax();
      if (state) {
        applyX(maxSlide, true);
        knob.innerHTML = '<i class="ph ph-check"></i>';
        knob.classList.add('!bg-emerald-500', '!text-white');
        txt.textContent = '已解锁（点击复位）';
        txt.style.opacity = '1';
      } else {
        applyX(0, true);
        fill.style.transform = 'scaleX(0)';
        knob.innerHTML = '<i class="ph ph-arrow-right"></i>';
        knob.classList.remove('!bg-emerald-500', '!text-white');
        txt.textContent = '向右滑动解锁';
        txt.style.opacity = '1';
      }
    };

    const onDown = (e) => {
      if (unlocked) {
        setUnlocked(false);
        return;
      }
      dragging = true;
      maxSlide = getMax();
      startX = (e.touches ? e.touches[0].clientX : e.clientX);
      currentX = 0;
      knob.style.transition = 'none';
      fill.style.transition = 'none';
    };

    const onMove = (e) => {
      if (!dragging) return;
      const clientX = (e.touches ? e.touches[0].clientX : e.clientX);
      currentX = Math.max(0, Math.min(maxSlide, clientX - startX));
      applyX(currentX, false);
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      if (currentX >= maxSlide * 0.75) {
        setUnlocked(true);
      } else {
        setUnlocked(false);
      }
    };

    knob.addEventListener('pointerdown', e => { knob.setPointerCapture(e.pointerId); onDown(e); });
    knob.addEventListener('pointermove', onMove);
    knob.addEventListener('pointerup', onUp);
    knob.addEventListener('pointercancel', onUp);
  });

  // 弹性开关
  document.querySelectorAll('[data-demo="elastic-switch"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const status = btn.parentElement.querySelector('.elastic-status');
    btn.addEventListener('click', () => {
      status.textContent = btn.classList.toggle('is-on') ? '已开启' : '已关闭';
    });
  });

  // 日夜开关
  document.querySelectorAll('[data-demo="sky-toggle"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const label = btn.parentElement.querySelector('.sky-state-label');
    btn.addEventListener('click', () => {
      label.textContent = btn.classList.toggle('is-night') ? '夜间星空模式' : '日间晴空模式';
    });
  });

  // 锁环开关
  document.querySelectorAll('[data-demo="lock-switch"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    let locked = true;
    btn.addEventListener('click', () => {
      locked = !locked;
      btn.querySelector('.lock-icon').innerHTML = locked ? '<i class="ph ph-lock-key"></i>' : '<i class="ph ph-lock-open"></i>';
      btn.querySelector('.lock-label').textContent = locked ? '已安全锁定' : '已解锁';
    });
  });

  // 关注切换
  document.querySelectorAll('[data-demo="follow-btn"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    let f = false;
    btn.addEventListener('click', () => {
      f = !f;
      btn.innerHTML = f ? '<i class="ph ph-check"></i> 已关注' : '<i class="ph ph-plus"></i> 关注作者';
    });
  });

  // 书签丝带
  document.querySelectorAll('[data-demo="bookmark-btn"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const next = btn.dataset.saved !== 'true';
      btn.dataset.saved = String(next);
      const svg = btn.querySelector('.bookmark-svg');
      btn.classList.toggle('is-saved', next);
      svg.setAttribute('fill', next ? 'currentColor' : 'none');
      svg.classList.toggle('text-amber-400', next);
      svg.classList.toggle('text-slate-400', !next);
      btn.querySelector('.bookmark-label').textContent = next ? '已收藏' : '收藏灵感';
    });
  });

  // 点赞迸发
  document.querySelectorAll('[data-demo="like-six"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const next = btn.dataset.liked !== 'true';
      btn.dataset.liked = String(next);
      const heart = btn.querySelector('.heart-svg');
      btn.classList.toggle('is-liked', next);
      heart.classList.toggle('text-rose-500', next);
      heart.classList.toggle('text-slate-400', !next);
      if (next) {
        ['#f43f5e','#fb7185','#f59e0b','#ec4899','#a855f7','#38bdf8'].forEach((c, i) => {
          const dot = document.createElement('span');
          dot.className = 'spark-dot';
          const a = (i / 6) * Math.PI * 2;
          dot.style.left = '26px';
          dot.style.top = '18px';
          dot.style.background = c;
          dot.style.setProperty('--tx', `${Math.cos(a) * 28}px`);
          dot.style.setProperty('--ty', `${Math.sin(a) * 28}px`);
          btn.appendChild(dot);
          setTimeout(() => dot.remove(), 580);
        });
      }
    });
  });

  // 星级评分
  const captions = ['', '很差', '一般', '还不错', '推荐', '超棒！'];
  document.querySelectorAll('[data-demo="star-rating"]').forEach(group => {
    if (group.dataset.bound === '1') return;
    group.dataset.bound = '1';
    const stars = group.querySelectorAll('.star-rate-btn');
    const caption = group.querySelector('.star-caption');
    const paint = val => {
      stars.forEach(s => {
        const a = Number(s.dataset.val) <= val;
        s.classList.toggle('text-amber-400', a);
        s.classList.toggle('text-slate-300', !a);
        s.classList.toggle('dark:text-zinc-700', !a);
      });
      caption.textContent = captions[val] || '';
    };
    stars.forEach(star => {
      star.addEventListener('mouseenter', () => paint(Number(star.dataset.val)));
      star.addEventListener('click', () => {
        const v = Number(star.dataset.val);
        group.dataset.score = String(v);
        paint(v);
        star.classList.remove('is-pop');
        void star.offsetWidth;
        star.classList.add('is-pop');
      });
    });
    group.addEventListener('mouseleave', () => paint(Number(group.dataset.score)));
  });

  // 心情滑块
  const moods = ['ph-smiley-sad','ph-smiley-meh','ph-smiley-blank','ph-smiley','ph-smiley-wink'];
  document.querySelectorAll('[data-demo="mood-slider"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const em = wrap.querySelector('.mood-emoji');
    wrap.querySelector('input').addEventListener('input', e => {
      em.innerHTML = `<i class="ph-fill ${moods[e.target.value]}"></i>`;
      em.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'cubic-bezier(0.34,1.45,0.64,1)' });
    });
  });

  // 兴趣多选
  document.querySelectorAll('[data-demo="chips"] .chip-btn').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    b.addEventListener('click', () => {
      const isSelected = b.classList.contains('bg-indigo-500');
      if (isSelected) {
        b.className = 'chip-btn px-3 py-1 rounded-full text-xs transition bg-white dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 shadow-sm';
      } else {
        b.className = 'chip-btn px-3 py-1 rounded-full text-xs transition bg-indigo-500 text-white shadow-sm';
      }
    });
  });

  // 颜色选择
  document.querySelectorAll('[data-demo="color-pick"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const btns = wrap.querySelectorAll('.swatch-btn');
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.className = 'swatch-btn w-7 h-7 rounded-full transition-transform');
      b.classList.add('ring-2','ring-offset-2','ring-indigo-500','scale-110','dark:ring-offset-[#0a0a0d]');
    }));
  });

  // 尺寸选择
  document.querySelectorAll('[data-demo="size-sel"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const btns = wrap.querySelectorAll('.size-btn');
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.className = 'size-btn w-9 h-8 rounded-lg text-xs font-medium transition text-slate-500 dark:text-zinc-400');
      b.className = 'size-btn w-9 h-8 rounded-lg text-xs font-medium transition bg-white dark:bg-zinc-800 text-slate-900 dark:text-white shadow-sm';
    }));
  });

  // OTP 自动跳焦
  document.querySelectorAll('[data-demo="otp"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const boxes = [...wrap.querySelectorAll('.otp-box')];
    boxes.forEach((box, i) => {
      box.addEventListener('input', () => { if (box.value && boxes[i + 1]) boxes[i + 1].focus(); });
    });
  });

  // 密码强度
  document.querySelectorAll('[data-demo="password-meter"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const input = wrap.querySelector('input');
    const bars = wrap.querySelectorAll('.strength-bar');
    const label = wrap.querySelector('.strength-label');
    const lv = ['等待输入','较弱','一般','良好','非常强'];
    const cl = ['','bg-rose-500','bg-amber-500','bg-sky-500','bg-emerald-500'];
    input.addEventListener('input', () => {
      const v = input.value;
      let s = 0;
      if (v.length >= 6) s++;
      if (v.length >= 10) s++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
      if (/[0-9]/.test(v) || /[^A-Za-z0-9]/.test(v)) s++;
      bars.forEach((b,i) => b.className = 'strength-bar h-1.5 rounded-full transition-colors duration-300 ' + (i < s ? cl[s] : 'bg-slate-200 dark:bg-white/10'));
      label.textContent = v ? `强度：${lv[s]}` : lv[0];
    });
  });

  // 字数限制
  document.querySelectorAll('[data-demo="char-limit"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const inp = wrap.querySelector('input');
    const num = wrap.querySelector('.char-num');
    inp.addEventListener('input', () => { num.textContent = `${inp.value.length} / 20`; });
  });

  // 搜索补全
  document.querySelectorAll('[data-demo="search-auto"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const inp = wrap.querySelector('input');
    const list = wrap.querySelector('.auto-list');
    const items = ['Starry Motion','Spring Tabs','Skeleton Shimmer','Swipe Card'];
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase();
      if (!q) { list.classList.add('hidden'); return; }
      const hit = items.filter(x => x.toLowerCase().includes(q));
      list.innerHTML = hit.map(h => `<div class="px-2 py-1 rounded hover:bg-indigo-500/10 cursor-pointer">${h}</div>`).join('');
      list.classList.toggle('hidden', hit.length === 0);
    });
  });

  // 邮箱纠错
  document.querySelectorAll('[data-demo="email-fix"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    wrap.querySelector('.fix-btn').addEventListener('click', e => {
      wrap.querySelector('input').value = 'hello@gmail.com';
      e.target.innerHTML = '<i class="ph ph-check"></i> 已修正邮箱域名';
    });
  });

  // 自动增高
  document.querySelectorAll('[data-demo="auto-ta"]').forEach(ta => {
    if (ta.dataset.bound === '1') return;
    ta.dataset.bound = '1';
    ta.addEventListener('input', () => {
      const cur = ta.offsetHeight;
      ta.style.height = 'auto';
      const target = Math.min(ta.scrollHeight, 84);
      ta.style.height = `${cur}px`;
      requestAnimationFrame(() => { ta.style.height = `${target}px`; });
    });
  });

  // 拖拽上传
  document.querySelectorAll('[data-demo="dropzone"]').forEach(dz => {
    if (dz.dataset.bound === '1') return;
    dz.dataset.bound = '1';
    dz.addEventListener('click', () => {
      dz.querySelector('.dz-text').innerHTML = '<i class="ph ph-check"></i> 已选择 design.fig';
    });
  });

  // 签名板
  document.querySelectorAll('[data-demo="sig-pad"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const cv = wrap.querySelector('canvas');
    const ctx = cv.getContext('2d');
    let draw = false;
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    let rect = null, lastPt = null, midPt = null;
    const pos = e => [e.clientX - rect.left, e.clientY - rect.top];
    const start = e => {
      draw = true; rect = cv.getBoundingClientRect();
      cv.setPointerCapture(e.pointerId);
      lastPt = pos(e); midPt = lastPt;
      ctx.beginPath(); ctx.moveTo(...lastPt);
    };
    const move = e => {
      if (!draw) return;
      const pt = pos(e);
      const mid = [(lastPt[0] + pt[0]) / 2, (lastPt[1] + pt[1]) / 2];
      ctx.beginPath(); ctx.moveTo(...midPt);
      ctx.quadraticCurveTo(lastPt[0], lastPt[1], mid[0], mid[1]);
      ctx.stroke();
      lastPt = pt; midPt = mid;
    };
    const end = () => { draw = false; };
    cv.addEventListener('pointerdown', start);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    wrap.querySelector('.sig-clear').addEventListener('click', () => ctx.clearRect(0,0,cv.width,cv.height));
  });

  // 标签创建
  document.querySelectorAll('[data-demo="tag-creator"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const pool = w.querySelector('.tag-pool');
    const inp = w.querySelector('input');
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && inp.value.trim()) {
        const s = document.createElement('span');
        s.className = 'px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/15 text-indigo-500';
        s.textContent = inp.value.trim();
        pool.appendChild(s);
        s.animate([{ transform: 'scale(0.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
          { duration: 400, easing: 'cubic-bezier(0.34,1.45,0.64,1)' });
        inp.value = '';
      }
    });
  });

  // 动态 Tab
  initPillTabs();

  // 下划线 Tab
  document.querySelectorAll('[data-demo="ul-tabs"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const line = wrap.querySelector('.ul-line');
    const btns = wrap.querySelectorAll('.ul-btn');
    const move = b => {
      line.style.transform = `translateX(${b.offsetLeft}px)`;
      line.style.width = `${b.offsetWidth}px`;
    };
    line.style.transition = 'none'; move(btns[0]);
    requestAnimationFrame(() => { line.style.transition = ''; });
    btns.forEach(b => b.addEventListener('click', () => {
      move(b);
      btns.forEach(x => x.classList.toggle('text-indigo-500', x === b));
    }));
  });

  // 折叠侧栏
  document.querySelectorAll('[data-demo="mini-side"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const rail = w.querySelector('.side-rail');
    w.querySelector('.side-toggle').addEventListener('click', () => {
      rail.classList.toggle('w-12');
      rail.classList.toggle('w-24');
    });
  });

  // 手风琴
  document.querySelectorAll('[data-demo="accordion"]').forEach(item => {
    if (item.dataset.bound === '1') return;
    item.dataset.bound = '1';
    item.querySelector('.accordion-trigger').addEventListener('click', () => item.classList.toggle('is-open'));
  });

  // 下拉菜单
  document.querySelectorAll('[data-demo="dropdown"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    w.querySelector('.dd-btn').addEventListener('click', () => w.querySelector('.dd-menu').classList.toggle('is-open'));
  });

  // 底部导航（收敛凸起幅度）
  document.querySelectorAll('[data-demo="bnav"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const btns = w.querySelectorAll('.bnav-btn');
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.className = 'bnav-btn text-base inline-flex transition-all duration-300 text-slate-400');
      b.className = 'bnav-btn text-base inline-flex transition-all duration-300 -translate-y-1 text-indigo-500 scale-110';
    }));
  });

  // 分页指示点
  document.querySelectorAll('[data-demo="page-dots"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const dots = w.querySelectorAll('.pdot');
    dots.forEach(d => d.addEventListener('click', () => {
      dots.forEach(x => x.className = 'pdot h-2 rounded-full transition-all duration-300 w-2 bg-slate-300 dark:bg-zinc-700');
      d.className = 'pdot h-2 rounded-full transition-all duration-300 w-6 bg-indigo-500';
    }));
  });

  // 3D 倾斜卡
  document.querySelectorAll('[data-demo="tilt"]').forEach(card => {
    if (card.dataset.bound === '1') return;
    card.dataset.bound = '1';
    let rect = null, raf = 0, px = 0, py = 0;
    card.addEventListener('pointerenter', () => { rect = card.getBoundingClientRect(); });
    card.addEventListener('pointermove', e => {
      if (!rect) rect = card.getBoundingClientRect();
      px = e.clientX - rect.left; py = e.clientY - rect.top;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!rect || rect.width <= 0 || rect.height <= 0) return;
        card.style.transform = `rotateX(${((py / rect.height) - 0.5) * -18}deg) rotateY(${((px / rect.width) - 0.5) * 18}deg) scale(1.03)`;
        card.style.setProperty('--mx', `${px}px`);
        card.style.setProperty('--my', `${py}px`);
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf); raf = 0; rect = null;
      card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    });
  });

  // 翻转黑卡
  document.querySelectorAll('[data-demo="flip-card"]').forEach(s => {
    if (s.dataset.bound === '1') return;
    s.dataset.bound = '1';
    s.addEventListener('click', () => s.classList.toggle('is-flipped'));
  });

  // 堆叠卡（3张循环）
  document.querySelectorAll('[data-demo="card-stack"]').forEach(stack => {
    if (stack.dataset.bound === '1') return;
    stack.dataset.bound = '1';
    // 位置表：下标 0=队尾，2=顶卡。顺序只由 order 数组维护，不靠 DOM 顺序猜。
    const POS = [
      { transform: 'translateY(12px) scale(0.9)', zIndex: '1', opacity: '0.75', hint: '待机排队中' },
      { transform: 'translateY(6px) scale(0.95)', zIndex: '2', opacity: '0.9', hint: '下一张就绪' },
      { transform: 'translateY(0) scale(1)', zIndex: '3', opacity: '1', hint: '点击切换下一张' }
    ];
    let order = [...stack.querySelectorAll('.stack-item')]; // [队尾, 中间, 顶卡]
    const place = (card, i) => {
      const s = POS[i];
      card.style.transform = s.transform;
      card.style.zIndex = s.zIndex;
      card.style.opacity = s.opacity;
      const hint = card.querySelector('.stack-hint');
      if (hint) hint.textContent = s.hint;
    };
    order.forEach(place);
    let busy = false;
    stack.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      const top = order[2];
      const rest = order.slice(0, 2);
      // 其余两张立刻 spring 前移一位
      rest.forEach((c, i) => place(c, i + 1));
      // 顶卡向右上飞出并淡出（幅度收敛，避免被预览舞台裁切）
      top.style.zIndex = '4';
      top.style.transform = 'translate(56px, -14px) rotate(8deg) scale(0.96)';
      top.style.opacity = '0';
      setTimeout(() => {
        // 飞出卡无过渡落到队尾位置，再淡入，避免闪现/扫回
        top.style.transition = 'none';
        place(top, 0);
        top.style.opacity = '0';
        void top.offsetWidth;
        top.style.transition = '';
        top.style.opacity = POS[0].opacity;
        order = [top, ...rest];
        busy = false;
      }, 520);
    });
  });

  // 前后对比
  document.querySelectorAll('[data-demo="compare"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    w.querySelector('input').addEventListener('input', e => {
      w.querySelector('.cmp-before').style.clipPath = `inset(0 ${100 - e.target.value}% 0 0)`;
    });
  });

  // 展开卡
  document.querySelectorAll('[data-demo="expand-card"]').forEach(c => {
    if (c.dataset.bound === '1') return;
    c.dataset.bound = '1';
    c.addEventListener('click', () => c.classList.toggle('is-open'));
  });

  // 黑胶
  document.querySelectorAll('[data-demo="vinyl"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    b.addEventListener('click', () => {
      const on = b.querySelector('.vinyl-disc').classList.toggle('is-playing');
      b.querySelector('.vinyl-label').textContent = on ? '播放中' : '已暂停';
    });
  });

  // 铃铛摇晃
  document.querySelectorAll('[data-demo="bell"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    b.addEventListener('click', () => {
      const ic = b.querySelector('.bell-shake');
      ic.classList.remove('is-ringing');
      void ic.offsetWidth;
      ic.classList.add('is-ringing');
    });
  });

  // 左滑消息
  document.querySelectorAll('[data-demo="swipe-msg"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    let open = false;
    w.querySelector('.swipe-front').addEventListener('click', e => {
      open = !open;
      e.currentTarget.style.transform = open ? 'translateX(-52px)' : 'translateX(0)';
    });
  });

  // 音频波形
  document.querySelectorAll('[data-demo="eq-card"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    b.addEventListener('click', () => b.querySelectorAll('.eq-bar').forEach(bar => bar.classList.toggle('paused')));
  });

  // 翻页钟（3D rotateX 翻页）
  document.querySelectorAll('[data-demo="flip-clock"]').forEach(clock => {
    if (clock.dataset.bound === '1') return;
    clock.dataset.bound = '1';
    const minEl = clock.querySelector('.clk-min');
    const secEl = clock.querySelector('.clk-sec');
    let sec = 42;
    let min = 9;
    const pendingTimers = new WeakMap();
    const flipEl = (el, nextVal) => {
      const prev = pendingTimers.get(el);
      if (prev) clearTimeout(prev);
      if (REDUCE_MOTION) {
        el.textContent = String(nextVal).padStart(2, '0');
        return;
      }
      el.classList.remove('is-flipping');
      void el.offsetWidth;
      el.classList.add('is-flipping');
      const tid = setTimeout(() => { pendingTimers.delete(el); if (el.isConnected) el.textContent = String(nextVal).padStart(2, '0'); }, 220);
      pendingTimers.set(el, tid);
    };
    const tick = () => {
      if (!clock.isConnected) { clearInterval(timer); clearTimeout(pendingTimers.get(minEl)); clearTimeout(pendingTimers.get(secEl)); return; }
      sec++;
      if (sec >= 60) {
        sec = 0;
        min = (min + 1) % 60;
        flipEl(minEl, min);
      }
      flipEl(secEl, sec);
    };
    const timer = setInterval(tick, 1000);
    clock.addEventListener('click', tick);
  });

  // 优惠券撕开
  document.querySelectorAll('[data-demo="coupon-tear"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const stub = w.querySelector('.tear-stub');
    w.addEventListener('click', () => {
      stub.style.transform = 'translate(16px, 12px) rotate(12deg)';
      stub.style.opacity = '0.3';
    });
  });

  // 刮刮卡
  document.querySelectorAll('[data-demo="scratch"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    w.addEventListener('click', () => { w.querySelector('.scratch-cover').style.opacity = '0'; });
  });

  // 灵动岛（连贯展开）
  document.querySelectorAll('[data-demo="island"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    b.addEventListener('click', () => {
      const expanded = b.classList.toggle('is-expanded');
      // max-width 的 spring 过冲在收起时被内容最小宽度吃掉，用 scale 补回双向弹性
      b.animate(
        expanded
          ? [{ transform: 'scale(0.92, 0.88)' }, { transform: 'scale(1.06, 1.12)', offset: 0.5 }, { transform: 'scale(0.99, 0.98)', offset: 0.75 }, { transform: 'scale(1, 1)' }]
          : [{ transform: 'scale(1.04, 1.08)' }, { transform: 'scale(0.9, 0.86)', offset: 0.45 }, { transform: 'scale(1.02, 1.03)', offset: 0.72 }, { transform: 'scale(1, 1)' }],
        { duration: 700, easing: 'cubic-bezier(0.34, 1.45, 0.64, 1)' }
      );
    });
  });

  // 底部消息条
  document.querySelectorAll('[data-demo="snackbar-wrap"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const snack = wrap.querySelector('.mini-snackbar');
    let timer;
    wrap.querySelector('.snack-trigger').addEventListener('click', () => {
      snack.classList.remove('is-visible');
      void snack.offsetWidth;
      snack.classList.add('is-visible');
      clearTimeout(timer);
      timer = setTimeout(() => snack.classList.remove('is-visible'), 3500);
    });
    wrap.querySelector('.snack-undo').addEventListener('click', () => {
      snack.classList.remove('is-visible');
      showGlobalToast('已撤销删除');
    });
  });

  // Toast 堆叠（真实层叠）
  document.querySelectorAll('[data-demo="toast-stack"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const btn = wrap.querySelector('.toast-push-btn');
    const layer = wrap.querySelector('.toast-stack-layer');
    let idx = 1;
    const restack = () => {
      const items = [...layer.querySelectorAll('.stacked-toast')];
      items.forEach((el, i) => {
        const rev = items.length - 1 - i;
        el.style.transform = `translateY(${-rev * 8}px) scale(${1 - rev * 0.06})`;
        el.style.opacity = `${Math.max(0.45, 1 - rev * 0.22)}`;
        el.style.zIndex = String(10 + i);
      });
    };
    btn.addEventListener('click', () => {
      const el = document.createElement('div');
      el.className = 'stacked-toast absolute bottom-0 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-zinc-800 text-white text-[11px] shadow-lg flex items-center gap-1.5 whitespace-nowrap';
      el.style.transition = 'transform 0.45s cubic-bezier(0.34,1.45,0.64,1), opacity 0.3s cubic-bezier(0.2,0.8,0.2,1)';
      el.innerHTML = `<i class="ph-fill ph-check-circle text-emerald-400"></i><span>新通知 #${idx++}</span>`;
      el.style.transform = 'translateY(16px) scale(0.92)';
      el.style.opacity = '0';
      layer.appendChild(el);
      const all = layer.querySelectorAll('.stacked-toast');
      if (all.length > 3) all[0].remove();
      requestAnimationFrame(restack);
      setTimeout(() => {
        if (el.parentElement) {
          el.style.opacity = '0';
          el.style.transform = 'translateY(-12px) scale(0.9)';
          setTimeout(() => { el.remove(); restack(); }, 260);
        }
      }, 3200);
    });
  });

  // 下拉刷新
  document.querySelectorAll('[data-demo="pull-ref"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    let deg = 0;
    b.addEventListener('click', () => {
      deg += 360;
      b.querySelector('.ref-icon').style.transform = `rotate(${deg}deg)`;
    });
  });

  // 阶段进度
  document.querySelectorAll('[data-demo="step-prog"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    let cur = 0;
    const dots = w.querySelectorAll('.st-dot');
    w.addEventListener('click', () => {
      cur = (cur + 1) % 3;
      dots.forEach((d, i) => d.className = `st-dot w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold transition ${i <= cur ? 'bg-indigo-500 text-white' : 'bg-slate-200 dark:bg-white/[0.08] text-slate-500'}`);
    });
  });

  // 彩带迸发
  document.querySelectorAll('[data-demo="confetti"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      ['#6366f1','#f43f5e','#10b981','#f59e0b','#38bdf8','#ec4899'].forEach((c, i) => {
        const p = document.createElement('span');
        p.style.cssText = `position:absolute;width:6px;height:6px;border-radius:2px;background:${c};left:50%;top:50%;pointer-events:none;animation:confettiFall 0.75s cubic-bezier(0.2,0.8,0.2,1) forwards;`;
        const a = (i / 6) * Math.PI * 2;
        p.style.setProperty('--tx', `${Math.cos(a) * 44}px`);
        p.style.setProperty('--ty', `${Math.sin(a) * 44 - 12}px`);
        btn.appendChild(p);
        setTimeout(() => p.remove(), 760);
      });
    });
  });

  // 打字机
  document.querySelectorAll('[data-demo="typewriter"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const el = w.querySelector('.tw-word');
    const words = ['更生动','更优雅','更细腻'];
    if (REDUCE_MOTION) {
      el.textContent = words[0];
      return;
    }
    let wi = 0, ci = 0;
    const timer = setInterval(() => {
      if (!w.isConnected) { clearInterval(timer); return; }
      el.textContent = words[wi].slice(0, ++ci);
      if (ci > words[wi].length + 4) { ci = 0; wi = (wi + 1) % words.length; }
    }, 220);
  });

  // 乱码解码
  document.querySelectorAll('[data-demo="scramble"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const target = 'STARRY MOTION';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let iv = 0;
    const run = () => {
      if (iv) { clearInterval(iv); iv = 0; }
      if (REDUCE_MOTION) {
        btn.textContent = target;
        return;
      }
      let it = 0;
      iv = setInterval(() => {
        if (!btn.isConnected) { clearInterval(iv); iv = 0; return; }
        btn.textContent = target.split('').map((ch, i) => i < it ? ch : (ch === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)])).join('');
        if (it++ >= target.length) { clearInterval(iv); iv = 0; }
      }, 35);
    };
    btn.addEventListener('mouseenter', run);
    btn.addEventListener('click', run);
  });

  // 剧透遮罩
  document.querySelectorAll('[data-demo="spoiler"]').forEach(el => {
    if (el.dataset.bound === '1') return;
    el.dataset.bound = '1';
    el.addEventListener('click', () => el.classList.toggle('is-revealed'));
  });

  // 聚光灯
  document.querySelectorAll('[data-demo="spotlight"]').forEach(box => {
    if (box.dataset.bound === '1') return;
    box.dataset.bound = '1';
    const glow = box.querySelector('.sp-glow');
    let rect = null, raf = 0, px = 0, py = 0;
    box.addEventListener('pointerenter', () => { rect = box.getBoundingClientRect(); glow.style.opacity = '1'; });
    box.addEventListener('pointermove', e => {
      if (!rect) rect = box.getBoundingClientRect();
      px = e.clientX - rect.left; py = e.clientY - rect.top;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        glow.style.setProperty('--x', `${px}px`);
        glow.style.setProperty('--y', `${py}px`);
      });
    });
    box.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); raf = 0; rect = null; glow.style.opacity = '0'; });
  });

  // 词块翻转
  document.querySelectorAll('[data-demo="cube-text"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const list = ['极致流畅','优雅克制','丝滑反馈'];
    let i = 0;
    const el = w.querySelector('.cube-word');
    w.addEventListener('click', () => {
      el.style.transform = 'rotateX(90deg)';
      setTimeout(() => {
        i = (i + 1) % list.length;
        el.textContent = list[i];
        el.style.transform = 'rotateX(0deg)';
      }, 220);
    });
  });

  // 活动环动态填充与点击重播
  document.querySelectorAll('[data-demo="activity-rings"]').forEach(svg => {
    if (svg.dataset.bound === '1') return;
    svg.dataset.bound = '1';
    const rings = svg.querySelectorAll('.activity-ring-progress');
    const play = () => {
      rings.forEach(r => {
        const full = r.getAttribute('stroke-dasharray');
        r.style.transition = 'none';
        // 起始帧透明：dashoffset=满长时圆头线帽会在顶部露一个孤点
        r.style.opacity = '0';
        r.setAttribute('stroke-dashoffset', full);
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          rings.forEach(r => {
            r.style.transition = 'stroke-dashoffset 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.18s ease 0.05s';
            r.style.opacity = '1';
            r.setAttribute('stroke-dashoffset', r.dataset.target);
          });
        });
      });
    };
    play();
    svg.addEventListener('click', play);
  });

  // 饼图 / 环形图切换
  // 外半径恒定 16：环形 r12/线宽8（孔半径8）↔ 饼图 r8/线宽16（孔半径0），
  // dash 随周长同步缩放保持扇区角度不变，避免旧版线宽24溢出 viewBox 被裁成方块
  document.querySelectorAll('[data-demo="pie-donut"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const segs = btn.querySelectorAll('.pie-donut-seg');
    const label = btn.querySelector('.pd-label');
    const FRAC = 52 / 75; // 第一扇区占比，与初始 dasharray 一致
    let t = 0; // 0=环形 1=饼图
    let raf = 0;
    const render = () => {
      const r = 12 - 4 * t;
      const c = 2 * Math.PI * r;
      segs.forEach((s, i) => {
        s.setAttribute('r', r.toFixed(3));
        s.setAttribute('stroke-width', (8 + 8 * t).toFixed(3));
        const len = (i === 0 ? FRAC : 1 - FRAC) * c;
        s.setAttribute('stroke-dasharray', `${len.toFixed(3)} ${(c - len).toFixed(3)}`);
        s.setAttribute('stroke-dashoffset', i === 0 ? '0' : (-FRAC * c).toFixed(3));
      });
    };
    btn.addEventListener('click', () => {
      const isPie = btn.dataset.mode !== 'pie';
      btn.dataset.mode = isPie ? 'pie' : 'donut';
      label.textContent = isPie ? '饼图' : '环形图';
      const from = t;
      const to = isPie ? 1 : 0;
      cancelAnimationFrame(raf);
      if (REDUCE_MOTION) { t = to; render(); return; }
      const start = performance.now();
      const DURATION = 560;
      const tick = now => {
        const p = Math.min((now - start) / DURATION, 1);
        // easeOutBack 轻微过冲，孔半径短暂越过终点再回弹
        const e = 1 + 1.2 * Math.pow(p - 1, 3) + 0.2 * Math.pow(p - 1, 2);
        t = from + (to - from) * (p === 1 ? 1 : e);
        render();
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
  });

  // 滚动数字统计
  document.querySelectorAll('[data-demo="counter"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const valEl = wrap.querySelector('.counter-val');
    let raf = 0;
    wrap.querySelector('.counter-replay').addEventListener('click', () => {
      cancelAnimationFrame(raf);
      if (REDUCE_MOTION) {
        valEl.textContent = (12840).toLocaleString();
        return;
      }
      const start = performance.now();
      const step = now => {
        const t = Math.min((now - start) / 850, 1);
        valEl.textContent = Math.round(12840 * (1 - Math.pow(2, -10 * t))).toLocaleString();
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
  });

  // 数量步进滚轮
  document.querySelectorAll('[data-demo="stepper"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const vp = wrap.querySelector('.roller-viewport');
    const update = delta => {
      const cur = Number(wrap.dataset.count);
      const next = Math.max(0, Math.min(99, cur + delta));
      if (next === cur) return;
      wrap.dataset.count = String(next);
      const oldEl = vp.querySelector('.roller-digit');
      const newEl = document.createElement('span');
      newEl.className = 'roller-digit';
      newEl.textContent = String(next);
      newEl.style.transform = delta > 0 ? 'translateY(100%)' : 'translateY(-100%)';
      newEl.style.opacity = '0';
      vp.appendChild(newEl);
      requestAnimationFrame(() => {
        if (oldEl) { oldEl.style.transform = delta > 0 ? 'translateY(-100%)' : 'translateY(100%)'; oldEl.style.opacity = '0'; }
        newEl.style.transform = 'translateY(0)';
        newEl.style.opacity = '1';
      });
      setTimeout(() => { if (oldEl) oldEl.remove(); }, 280);
    };
    wrap.querySelector('.step-minus').addEventListener('click', () => update(-1));
    wrap.querySelector('.step-plus').addEventListener('click', () => update(1));
  });

  // 价格切换
  document.querySelectorAll('[data-demo="pricing"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const btns = w.querySelectorAll('.pr-btn');
    const val = w.querySelector('.pr-val');
    btns.forEach((b, i) => b.addEventListener('click', () => {
      btns.forEach(x => x.className = 'pr-btn px-3 py-1 rounded-full text-slate-500');
      b.className = 'pr-btn px-3 py-1 rounded-full bg-white dark:bg-zinc-800 font-medium';
      val.textContent = i === 0 ? '¥99 / 月' : '¥79 / 月';
      val.animate([{ transform: 'translateY(6px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
        { duration: 400, easing: 'cubic-bezier(0.34,1.45,0.64,1)' });
    }));
  });

  // 旋钮
  document.querySelectorAll('[data-demo="knob"]').forEach(k => {
    if (k.dataset.bound === '1') return;
    k.dataset.bound = '1';
    let deg = 0;
    k.addEventListener('click', () => { deg += 45; k.style.transform = `rotate(${deg}deg)`; });
  });

  // 曝光滑块
  document.querySelectorAll('[data-demo="expo"]').forEach(w => {
    if (w.dataset.bound === '1') return;
    w.dataset.bound = '1';
    const v = w.querySelector('.expo-val');
    w.querySelector('input').addEventListener('input', e => {
      const n = (e.target.value / 10).toFixed(1);
      v.textContent = `${n >= 0 ? '+' : ''}${n} EV`;
    });
  });

  // 筛选计数
  document.querySelectorAll('[data-demo="filter-cnt"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    let n = 2;
    b.addEventListener('click', () => { n = (n % 9) + 1; b.querySelector('.fc-badge').textContent = String(n); });
  });

  // 购物车飞入
  document.querySelectorAll('[data-demo="cart-fly"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const addBtn = wrap.querySelector('.cart-add-btn');
    const target = wrap.querySelector('.cart-target');
    const badge = wrap.querySelector('.cart-badge');
    addBtn.addEventListener('click', () => {
      const wr = wrap.getBoundingClientRect();
      const br = addBtn.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      const dot = document.createElement('span');
      const startX = br.left - wr.left + br.width / 2;
      const startY = br.top - wr.top + br.height / 2;
      const endX = tr.left - wr.left + tr.width / 2;
      const endY = tr.top - wr.top + tr.height / 2;
      dot.style.cssText = `position:absolute;left:${startX}px;top:${startY}px;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:9999px;background:#6366f1;pointer-events:none;z-index:30;`;
      wrap.appendChild(dot);
      dot.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${(endX - startX) / 2}px, ${Math.min(startY, endY) - startY - 42}px) scale(0.8)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.45)`, opacity: 0.35 }
      ], { duration: 600, easing: 'cubic-bezier(0.2,0.8,0.2,1)', fill: 'forwards' });
      setTimeout(() => {
        dot.remove();
        const next = Number(wrap.dataset.count || 0) + 1;
        wrap.dataset.count = String(next);
        badge.textContent = String(next);
        target.classList.remove('cart-bounce');
        void target.offsetWidth;
        target.classList.add('cart-bounce');
      }, 580);
    });
  });

  // 聚焦模式切换
  document.querySelectorAll('[data-demo="focus-m"]').forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    const label = b.querySelector('.focus-label');
    b.addEventListener('click', () => {
      const isOn = b.dataset.active !== 'true';
      b.dataset.active = String(isOn);
      b.classList.toggle('is-active', isOn);
      b.classList.toggle('!bg-indigo-500', isOn);
      b.classList.toggle('!text-white', isOn);
      if (label) label.textContent = isOn ? '专注模式中' : '专注模式';
    });
  });

  // 语音脉冲
  document.querySelectorAll('[data-demo="voice"]').forEach(wrap => {
    if (wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';
    const btn = wrap.querySelector('.voice-btn');
    btn.addEventListener('click', () => {
      wrap.classList.toggle('is-recording');
    });
  });

  // 支付完成勾环（原样式胶囊不变，点击跑完整序列，可重复点击重播）
  document.querySelectorAll('[data-demo="pay-ok"]').forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    const icon = btn.querySelector('.pay-ok-icon');
    const label = btn.querySelector('.pay-ok-label');
    let timers = [];
    btn.addEventListener('click', () => {
      timers.forEach(clearTimeout);
      timers = [];
      btn.getAnimations().forEach(a => a.cancel());
      icon.classList.remove('is-pop');
      btn.classList.remove('is-paying');
      if (REDUCE_MOTION) {
        label.textContent = '支付成功';
        return;
      }
      // 阶段一：圆环描绘 + 文案「支付中」，胶囊轻压
      label.textContent = '支付中';
      void btn.offsetWidth;
      btn.classList.add('is-paying');
      btn.animate(
        [{ transform: 'scale(0.97)' }, { transform: 'scale(0.98)' }],
        { duration: 600, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
      );
      // 阶段二：对勾落点（约 920ms）→ 文案切换 + 图标弹跳
      timers.push(setTimeout(() => {
        label.textContent = '支付成功';
        icon.classList.add('is-pop');
      }, 920));
      // 阶段三：胶囊 spring 弹跳
      timers.push(setTimeout(() => {
        btn.animate(
          [{ transform: 'scale(0.98)' }, { transform: 'scale(1.06)', offset: 0.5 }, { transform: 'scale(1)' }],
          { duration: 560, easing: 'cubic-bezier(0.34, 1.45, 0.64, 1)' }
        );
      }, 950));
      // 收尾清理，回到可重播终态
      timers.push(setTimeout(() => {
        btn.classList.remove('is-paying');
        icon.classList.remove('is-pop');
      }, 1750));
    });
  });

  // 删除确认弹窗（Lucian UX/UI Prompt #436 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#436）
  document.querySelectorAll('[data-demo="delete-dialog"]').forEach(root => {
    if (root.dataset.bound === '1') return;
    root.dataset.bound = '1';
    const d = root.querySelector('.u436-d');
    const ic = root.querySelector('.u436-ic');
    const no = root.querySelector('.u436-no');
    const ok = root.querySelector('.u436-ok');
    const live = root.querySelector('.u436-live');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const uid = 'u436' + Math.random().toString(36).slice(2, 7);
    d.querySelector('h3').id = uid + 't';
    d.querySelector('p').id = uid + 'p';
    d.setAttribute('aria-labelledby', uid + 't');
    d.setAttribute('aria-describedby', uid + 'p');
    // Trash can: lid (hinged left, opens), body, and the document dropping in;
    // the document is clipped below the rim so it disappears into the bin.
    ic.innerHTML = '<svg viewBox="0 0 32 32"><defs><clipPath id="' + uid + 'c"><rect x="-10" y="-30" width="52" height="40.5"/></clipPath></defs>' +
      '<g clip-path="url(#' + uid + 'c)"><g class="doc"><path d="M12.5 -1.5h5l3 3v8h-8z"/><path d="M14.5 3.5h3.5M14.5 6h3.5" stroke-width="1.2"/></g></g>' +
      '<g class="lid"><path d="M5.5 9.5h21"/><path d="M12.5 9V7a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 19.5 7v2"/></g>' +
      '<g class="bd"><path d="M8 10.5l1.3 14.6a2.4 2.4 0 0 0 2.4 2.2h8.6a2.4 2.4 0 0 0 2.4-2.2L24 10.5"/><path d="M13.5 15v7.5M18.5 15v7.5"/></g></svg>';
    let busy = false, kb = false;
    const timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(() => { if (root.isConnected) fn(); }, ms)); };
    const lock = v => { [ok, no].forEach(b => { if (v) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }); };
    // Close, then spring back shortly after so the demo can be replayed.
    const closeThenReturn = () => {
      root.classList.add('is-gone');
      later(() => {
        root.classList.remove('is-gone', 'is-del');
        root.classList.add('is-pre');
        void d.offsetWidth;
        root.classList.remove('is-pre');
        busy = false;
        lock(false);
        if (kb) no.focus({ preventScroll: true });
      }, rm ? 300 : 900);
    };
    const cancel = fromKey => {
      if (busy) return;
      busy = true;
      kb = !!fromKey || d.contains(document.activeElement);
      lock(true);
      closeThenReturn();
    };
    no.addEventListener('click', e => { cancel(e.detail === 0); });
    ok.addEventListener('click', e => {
      if (busy) return;
      busy = true;
      kb = e.detail === 0 || d.contains(document.activeElement);
      lock(true);
      root.classList.add('is-del');
      later(() => { live.textContent = 'Deleted.'; closeThenReturn(); }, rm ? 200 : 1350);
    });
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !busy && !root.classList.contains('is-gone')) {
        e.preventDefault();
        e.stopPropagation();
        cancel(true);
        return;
      }
      // Keep Tab cycling inside the dialog.
      if (e.key === 'Tab' && d.contains(document.activeElement)) {
        const a = document.activeElement;
        if (e.shiftKey && a === no) { e.preventDefault(); ok.focus({ preventScroll: true }); }
        else if (!e.shiftKey && a === ok) { e.preventDefault(); no.focus({ preventScroll: true }); }
      }
    });
  });
}

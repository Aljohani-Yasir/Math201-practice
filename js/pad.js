/* Writing pad for stylus work (Apple Pencil, S Pen, other pens) with
   palm rejection: a pen draws, a finger scrolls — unless "finger mode" is on
   (for phones and basic capacitive styluses, which report themselves as touch).
   Ink is stored in logical units (sheet width = 1000) so it survives rotation. */
(function (global) {
  'use strict';
  const LW = 1000;
  const PEN_W = 3.7, HL_W = 26, ERASE_R = 16;
  const START_H = 760, GROW_H = 520, MAX_H = 6000;
  const PREFS_KEY = 'm201.padprefs';
  const INK = {
    light: { k: '#1c2230', b: '#2563eb', r: '#d93636', y: 'rgba(255, 205, 60, 0.42)' },
    dark: { k: '#eef1f7', b: '#7aa7ff', r: '#ff7d7d', y: 'rgba(255, 213, 79, 0.30)' },
  };

  const ICONS = {
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.6L15.6 5a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M13.5 7l3.5 3.5"/></svg>',
    hl: '<svg viewBox="0 0 24 24"><path d="M9 14l-4 4v2h5l3-3"/><path d="M9 14l8.5-8.5a2.1 2.1 0 0 1 3 3L12 17z"/></svg>',
    eraser: '<svg viewBox="0 0 24 24"><path d="M7 20h12"/><path d="M5.6 15.6l8.5-8.5a2 2 0 0 1 2.8 0l2 2a2 2 0 0 1 0 2.8L12 18.8H8.8z"/><path d="M9.5 11.5l4.9 4.9"/></svg>',
    undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>',
    clear: '<svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4h6v3"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16M15 4v16"/></svg>',
    lines: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h7"/></svg>',
    blank: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>',
    finger: '<svg viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.8-2.4L4 15.5a1.6 1.6 0 0 1 2.4-2l2.6 2.5"/></svg>',
    expand: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    collapse: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
  };

  function loadPrefs() {
    try { return Object.assign({ tool: 'pen', color: 'k', bg: 'grid', finger: false }, JSON.parse(localStorage.getItem(PREFS_KEY)) || {}); }
    catch (e) { return { tool: 'pen', color: 'k', bg: 'grid', finger: false }; }
  }
  function savePrefs(p) { try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch (e) { /* storage unavailable */ } }

  function isDark() { return document.documentElement.dataset.theme === 'dark'; }

  class WritingPad {
    constructor(root, opts) {
      this.root = root;
      this.key = opts.key;
      this.headHTML = opts.headHTML || '';
      this.onExpand = opts.onExpand || (() => {});
      this.prefs = loadPrefs();
      this.strokes = [];
      this.undoStack = [];
      this.redoStack = [];
      this.height = START_H;
      this.cur = null;
      this.pan = null;
      this.raf = 0;
      this.load();
      this.build();
      this.resize();
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.sheet);
      this.themeObs = new MutationObserver(() => this.redraw());
      this.themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    destroy() {
      this.ro.disconnect();
      this.themeObs.disconnect();
      if (this.expanded) this.toggleExpand(false);
      this.flushSave();
    }

    /* ---------- storage ---------- */
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem(this.key));
        if (!raw) return;
        this.height = Math.max(START_H, raw.h || START_H);
        this.strokes = (raw.s || []).map((s) => {
          const pts = [];
          for (let i = 0; i < s.p.length; i += 3) pts.push([s.p[i], s.p[i + 1], s.p[i + 2]]);
          return { t: s.t, c: s.c, w: s.w, pts };
        });
      } catch (e) { /* ignore corrupt data */ }
    }
    save() {
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(() => this.flushSave(), 350);
    }
    flushSave() {
      clearTimeout(this.saveTimer);
      const data = {
        h: this.height,
        s: this.strokes.map((s) => ({ t: s.t, c: s.c, w: s.w, p: s.pts.flatMap((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10, Math.round(p[2] * 100) / 100]) })),
      };
      try {
        if (!data.s.length) localStorage.removeItem(this.key);
        else localStorage.setItem(this.key, JSON.stringify(data));
      } catch (e) { /* quota or private mode: work stays on screen only */ }
    }
    get isEmpty() { return this.strokes.length === 0; }

    /* ---------- DOM ---------- */
    build() {
      const b = (attrs, icon, label) => `<button type="button" class="tbtn" ${attrs} title="${label}" aria-label="${label}">${icon}</button>`;
      this.root.innerHTML = `
        <div class="pad">
          <div class="pad-head">${this.headHTML}</div>
          <div class="pad-toolbar" role="toolbar" aria-label="Writing tools">
            <div class="tgroup">
              ${b('data-tool="pen"', ICONS.pen, 'Pen')}
              ${b('data-tool="hl"', ICONS.hl, 'Highlighter')}
              ${b('data-tool="eraser"', ICONS.eraser, 'Eraser (erases whole strokes)')}
            </div>
            <div class="tgroup">
              ${['k', 'b', 'r'].map((c) => b(`data-color="${c}"`, `<span class="sw sw-${c}"></span>`, { k: 'Black ink', b: 'Blue ink', r: 'Red ink' }[c])).join('')}
            </div>
            <div class="tgroup">
              ${b('data-act="undo"', ICONS.undo, 'Undo')}
              ${b('data-act="redo"', ICONS.redo, 'Redo')}
              ${b('data-act="clear"', ICONS.clear, 'Clear page')}
            </div>
            <div class="tgroup">
              ${b('data-act="bg"', ICONS.grid, 'Paper style')}
              ${b('data-act="finger"', ICONS.finger, 'Write with finger / basic stylus')}
              ${b('data-act="expand"', ICONS.expand, 'Full screen')}
            </div>
          </div>
          <div class="pad-scroll">
            <div class="pad-sheet"><canvas></canvas></div>
            <button type="button" class="pad-more">+ More space</button>
          </div>
          <div class="pad-hint"></div>
        </div>`;
      this.el = this.root.querySelector('.pad');
      this.scrollEl = this.root.querySelector('.pad-scroll');
      this.sheet = this.root.querySelector('.pad-sheet');
      this.canvas = this.root.querySelector('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.hint = this.root.querySelector('.pad-hint');

      this.el.querySelector('.pad-toolbar').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        if (btn.dataset.tool) { this.prefs.tool = btn.dataset.tool; }
        if (btn.dataset.color) { this.prefs.color = btn.dataset.color; if (this.prefs.tool === 'eraser') this.prefs.tool = 'pen'; }
        switch (btn.dataset.act) {
          case 'undo': this.undo(); break;
          case 'redo': this.redo(); break;
          case 'clear': this.clear(); break;
          case 'bg': this.prefs.bg = { grid: 'lines', lines: 'blank', blank: 'grid' }[this.prefs.bg] || 'grid'; break;
          case 'finger': this.prefs.finger = !this.prefs.finger; break;
          case 'expand': this.toggleExpand(); break;
        }
        savePrefs(this.prefs);
        this.syncToolbar();
      });
      this.root.querySelector('.pad-more').addEventListener('click', () => this.grow(GROW_H));

      const c = this.canvas;
      c.addEventListener('pointerdown', (e) => this.onDown(e));
      c.addEventListener('pointermove', (e) => this.onMove(e));
      c.addEventListener('pointerup', (e) => this.onUp(e));
      c.addEventListener('pointercancel', (e) => this.onUp(e));
      c.addEventListener('lostpointercapture', (e) => this.onUp(e));
      // iPadOS: stop the Pencil from triggering text selection / the magnifier.
      c.addEventListener('touchstart', (e) => {
        const t = e.touches[0];
        if ((t && t.touchType === 'stylus') || this.prefs.finger) e.preventDefault();
      }, { passive: false });
      c.addEventListener('contextmenu', (e) => e.preventDefault());
      this.syncToolbar();
    }

    syncToolbar() {
      const p = this.prefs;
      this.el.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('on', b.dataset.tool === p.tool));
      this.el.querySelectorAll('[data-color]').forEach((b) => b.classList.toggle('on', b.dataset.color === p.color && p.tool !== 'eraser'));
      this.el.querySelector('[data-act="finger"]').classList.toggle('on', p.finger);
      this.el.querySelector('[data-act="bg"]').innerHTML = ICONS[p.bg];
      this.el.querySelector('[data-act="expand"]').innerHTML = this.expanded ? ICONS.collapse : ICONS.expand;
      this.el.querySelector('[data-act="undo"]').disabled = !this.undoStack.length;
      this.el.querySelector('[data-act="redo"]').disabled = !this.redoStack.length;
      this.sheet.className = 'pad-sheet bg-' + p.bg;
      this.hint.textContent = p.finger
        ? 'Finger mode: your finger (or a basic stylus) writes. Scroll outside the page, or turn off ✋.'
        : 'Write with Apple Pencil, S Pen or a mouse · a finger scrolls · tap ✋ to write with your finger or a basic stylus';
    }

    toggleExpand(force) {
      this.expanded = force != null ? force : !this.expanded;
      this.el.classList.toggle('expanded', this.expanded);
      document.documentElement.classList.toggle('pad-open', this.expanded);
      this.syncToolbar();
      this.resize();
      this.onExpand(this.expanded, this.el.querySelector('.pad-head'));
    }

    resize() {
      const cssW = this.sheet.clientWidth;
      if (!cssW) return;
      this.scale = cssW / LW;
      if (this.expanded) {
        // In full screen the paper should at least fill the visible area.
        const fill = Math.ceil((this.scrollEl.clientHeight - 56) / this.scale);
        if (fill > this.height) this.height = Math.min(MAX_H, fill);
      }
      const cssH = Math.round(this.height * this.scale);
      this.sheet.style.height = cssH + 'px';
      this.sheet.style.setProperty('--grid', (40 * this.scale).toFixed(2) + 'px');
      let dpr = Math.min(global.devicePixelRatio || 1, 2);
      dpr = Math.min(dpr, Math.sqrt(16e6 / (cssW * cssH))); // iOS canvas area limit
      this.dpr = dpr;
      this.canvas.width = Math.round(cssW * dpr);
      this.canvas.height = Math.round(cssH * dpr);
      this.canvas.style.width = cssW + 'px';
      this.canvas.style.height = cssH + 'px';
      this.redraw();
    }

    grow(by) {
      if (this.height >= MAX_H) return;
      this.height = Math.min(MAX_H, this.height + by);
      this.resize();
      this.save();
    }

    /* ---------- input ---------- */
    point(e) {
      const r = this.canvas.getBoundingClientRect();
      const pressure = e.pointerType === 'pen' ? (e.pressure > 0 ? e.pressure : 0.5) : 0.5;
      return [(e.clientX - r.left) / this.scale, (e.clientY - r.top) / this.scale, pressure];
    }

    onDown(e) {
      if (e.pointerType === 'touch' && !this.prefs.finger) { this.startPan(e); return; }
      if (this.cur) return; // palm or second finger while drawing
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      const erasing = this.prefs.tool === 'eraser' || (e.buttons & 32) === 32 || e.button === 5;
      const p = this.point(e);
      if (erasing) {
        this.cur = { id: e.pointerId, erase: true, removed: [] };
        this.eraseAt(p);
      } else {
        const hl = this.prefs.tool === 'hl';
        const stroke = { t: hl ? 'hl' : 'pen', c: hl ? 'y' : this.prefs.color, w: hl ? HL_W : PEN_W, pts: [p] };
        this.strokes.push(stroke);
        this.cur = { id: e.pointerId, stroke, type: e.pointerType };
        this.drawDot(stroke);
      }
    }

    onMove(e) {
      if (this.pan && e.pointerId === this.pan.id) { this.movePan(e); return; }
      if (!this.cur || e.pointerId !== this.cur.id) return;
      e.preventDefault();
      const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of (events.length ? events : [e])) {
        const p = this.point(ev);
        if (this.cur.erase) { this.eraseAt(p); continue; }
        const pts = this.cur.stroke.pts;
        const last = pts[pts.length - 1];
        if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.8) continue;
        pts.push(p);
        if (this.cur.stroke.t === 'pen') this.drawSegment(this.cur.stroke, pts.length - 1);
      }
      if (this.cur.stroke && this.cur.stroke.t === 'hl') this.scheduleRedraw();
    }

    onUp(e) {
      if (this.pan && e.pointerId === this.pan.id) { this.endPan(); return; }
      if (!this.cur || e.pointerId !== this.cur.id) return;
      const cur = this.cur;
      this.cur = null;
      if (cur.erase) {
        if (cur.removed.length) this.pushAction({ type: 'erase', items: cur.removed });
      } else {
        this.pushAction({ type: 'add', stroke: cur.stroke });
        this.redraw();
        const maxY = Math.max(...cur.stroke.pts.map((p) => p[1]));
        if (maxY > this.height - 140) this.grow(GROW_H);
      }
      this.save();
    }

    /* Finger scrolling over the sheet, with a little momentum. */
    scrollTarget() { return this.expanded ? this.scrollEl : null; }
    scrollBy(dx, dy) {
      const t = this.scrollTarget();
      if (t) { t.scrollTop += dy; t.scrollLeft += dx; } else global.scrollBy(dx, dy);
    }
    startPan(e) {
      cancelAnimationFrame(this.momentum);
      this.pan = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), vy: 0 };
      try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    movePan(e) {
      const now = performance.now();
      const dy = this.pan.y - e.clientY;
      this.scrollBy(0, dy);
      const dt = Math.max(1, now - this.pan.t);
      this.pan.vy = 0.8 * (dy / dt) + 0.2 * this.pan.vy;
      this.pan.y = e.clientY;
      this.pan.t = now;
    }
    endPan() {
      let v = this.pan.vy;
      this.pan = null;
      let last = performance.now();
      const step = (now) => {
        const dt = now - last;
        last = now;
        this.scrollBy(0, v * dt);
        v *= Math.pow(0.94, dt / 16);
        if (Math.abs(v) > 0.02) this.momentum = requestAnimationFrame(step);
      };
      if (Math.abs(v) > 0.1) this.momentum = requestAnimationFrame(step);
    }

    eraseAt(p) {
      const r2 = ERASE_R * ERASE_R;
      let hit = false;
      for (let i = this.strokes.length - 1; i >= 0; i--) {
        const s = this.strokes[i];
        const reach = r2 + (s.w * s.w) / 4;
        if (s.pts.some((q, j) => {
          if (j === 0) return (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 <= reach;
          return segDist2(p, s.pts[j - 1], q) <= reach;
        })) {
          this.cur.removed.push({ stroke: s, index: i });
          this.strokes.splice(i, 1);
          hit = true;
        }
      }
      if (hit) this.scheduleRedraw();
    }

    /* ---------- history ---------- */
    pushAction(a) {
      this.undoStack.push(a);
      if (this.undoStack.length > 200) this.undoStack.shift();
      this.redoStack = [];
      this.syncToolbar();
    }
    undo() {
      const a = this.undoStack.pop();
      if (!a) return;
      if (a.type === 'add') this.strokes.splice(this.strokes.lastIndexOf(a.stroke), 1);
      else if (a.type === 'erase') [...a.items].sort((x, y) => x.index - y.index).forEach((it) => this.strokes.splice(it.index, 0, it.stroke));
      else if (a.type === 'clear') this.strokes = a.strokes.slice();
      this.redoStack.push(a);
      this.afterHistory();
    }
    redo() {
      const a = this.redoStack.pop();
      if (!a) return;
      if (a.type === 'add') this.strokes.push(a.stroke);
      else if (a.type === 'erase') a.items.forEach((it) => { const i = this.strokes.indexOf(it.stroke); if (i >= 0) this.strokes.splice(i, 1); });
      else if (a.type === 'clear') this.strokes = [];
      this.undoStack.push(a);
      this.afterHistory();
    }
    clear() {
      if (!this.strokes.length) return;
      this.pushAction({ type: 'clear', strokes: this.strokes.slice() });
      this.strokes = [];
      this.afterHistory(true);
    }
    afterHistory(skipSync) {
      this.redraw();
      this.save();
      if (!skipSync) this.syncToolbar();
    }

    /* ---------- rendering ---------- */
    scheduleRedraw() {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => { this.raf = 0; this.redraw(); });
    }
    prep() {
      const ctx = this.ctx;
      ctx.setTransform(this.dpr * this.scale, 0, 0, this.dpr * this.scale, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      return ctx;
    }
    color(c) { return INK[isDark() ? 'dark' : 'light'][c] || INK.light.k; }
    width(s, p) { return s.w * (0.42 + 0.9 * p[2]); }

    redraw() {
      if (!this.ctx || !this.scale) return;
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.prep();
      for (const s of this.strokes) if (s.t === 'hl') this.drawHighlighter(s);
      for (const s of this.strokes) {
        if (s.t !== 'pen') continue;
        this.drawDot(s);
        for (let i = 1; i < s.pts.length; i++) this.drawSegment(s, i);
        this.drawTail(s);
      }
    }
    drawDot(s) {
      if (s.t !== 'pen' || s.pts.length !== 1) return;
      const ctx = this.prep();
      const p = s.pts[0];
      ctx.fillStyle = this.color(s.c);
      ctx.beginPath();
      ctx.arc(p[0], p[1], this.width(s, p) / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    drawSegment(s, i) {
      const P = s.pts;
      const ctx = this.prep();
      const a = i === 1 ? P[0] : mid(P[i - 2], P[i - 1]);
      const c = P[i - 1];
      const b = mid(P[i - 1], P[i]);
      ctx.strokeStyle = this.color(s.c);
      ctx.lineWidth = this.width(s, c);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]);
      ctx.stroke();
    }
    drawTail(s) {
      const P = s.pts;
      if (P.length < 2) return;
      const ctx = this.prep();
      const a = mid(P[P.length - 2], P[P.length - 1]);
      const b = P[P.length - 1];
      ctx.strokeStyle = this.color(s.c);
      ctx.lineWidth = this.width(s, b);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
    drawHighlighter(s) {
      const P = s.pts;
      const ctx = this.prep();
      ctx.strokeStyle = this.color('y');
      ctx.lineWidth = s.w;
      ctx.beginPath();
      ctx.moveTo(P[0][0], P[0][1]);
      if (P.length === 1) ctx.lineTo(P[0][0] + 0.1, P[0][1]);
      for (let i = 1; i < P.length - 1; i++) {
        const m = mid(P[i], P[i + 1]);
        ctx.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]);
      }
      if (P.length > 1) ctx.lineTo(P[P.length - 1][0], P[P.length - 1][1]);
      ctx.stroke();
    }
  }

  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; }
  function segDist2(p, a, b) {
    const vx = b[0] - a[0], vy = b[1] - a[1];
    const len2 = vx * vx + vy * vy;
    let t = len2 ? ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    const dx = a[0] + t * vx - p[0], dy = a[1] + t * vy - p[1];
    return dx * dx + dy * dy;
  }

  global.WritingPad = WritingPad;
})(window);

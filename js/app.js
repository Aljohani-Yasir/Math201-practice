/* MATH 201 practice — screens, navigation and progress tracking. */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const M = window.M201;
  const MAX_TRIES = 2;

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tex = (latex, display) => (window.katex ? katex.renderToString(latex, { throwOnError: false, displayMode: !!display }) : esc(latex));
  function typeset(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false,
      });
    }
  }
  const fmtTime = (ms) => {
    const s = Math.round(ms / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return h ? `${h}h ${m}m` : m ? `${m}m ${String(r).padStart(2, '0')}s` : `${r}s`;
  };
  const padKey = (secId, qid) => `m201.pad.${secId}.${qid}`;

  /* ---------- persisted progress ---------- */
  const KEY = 'm201.v1';
  const Store = {
    data: { s: {} },
    load() {
      try { this.data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { this.data = {}; }
      if (!this.data.s) this.data.s = {};
    },
    save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* storage unavailable */ } },
    sec(id) { return this.data.s[id] || (this.data.s[id] = { q: {} }); },
    peek(secId, qid) { const s = this.data.s[secId]; return s && s.q[qid]; },
    q(secId, qid) {
      const s = this.sec(secId);
      return s.q[qid] || (s.q[qid] = { tries: 0, parts: {}, revealed: false, done: false, time: 0 });
    },
    reset(secId, qid, clearPad) {
      const s = this.sec(secId);
      delete s.q[qid];
      if (clearPad) { try { localStorage.removeItem(padKey(secId, qid)); } catch (e) { /* ignore */ } }
    },
  };

  function qStatus(st) {
    if (!st) return 'todo';
    if (st.done) return st.status === 'correct' ? (st.firstTry ? 'first' : 'second') : 'missed';
    if (st.tries || st.revealed || Object.values(st.parts || {}).some((p) => p.self)) return 'progress';
    return 'todo';
  }
  function sectionStats(sec) {
    const c = { first: 0, second: 0, missed: 0, progress: 0, todo: 0, time: 0, selfMarked: 0 };
    sec.questions.forEach((q) => {
      const st = Store.peek(sec.id, q.id);
      c[qStatus(st)]++;
      if (st) c.time += st.time || 0;
      if (st && st.done && st.status === 'correct' && st.selfMarked) c.selfMarked++;
    });
    c.total = sec.questions.length;
    c.done = c.first + c.second + c.missed;
    c.correct = c.first + c.second;
    return c;
  }

  /* ---------- theme ---------- */
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    document.documentElement.dataset.theme = Store.data.theme || (darkQuery.matches ? 'dark' : 'light');
  }
  darkQuery.addEventListener && darkQuery.addEventListener('change', () => { if (!Store.data.theme) { applyTheme(); rerenderFigures(); } });
  const ICON_SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';

  function topbar(crumb) {
    const dark = document.documentElement.dataset.theme === 'dark';
    return `<header class="topbar">
      <a class="brand" href="#/"><span class="logo">∂</span><span class="brand-t">MATH 201 <b>Practice</b></span></a>
      <div class="crumb">${crumb || ''}</div>
      <button type="button" class="iconbtn theme-toggle" aria-label="Switch to ${dark ? 'light' : 'dark'} mode">${dark ? ICON_SUN : ICON_MOON}</button>
    </header>`;
  }
  app.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-toggle')) return;
    Store.data.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    Store.save();
    applyTheme();
    const btn = app.querySelector('.theme-toggle');
    const dark = Store.data.theme === 'dark';
    btn.innerHTML = dark ? ICON_SUN : ICON_MOON;
    btn.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    rerenderFigures();
  });

  /* ---------- figures ---------- */
  let activeFigs = [];
  function renderFigure(el, spec) {
    activeFigs.push({ el, spec });
    return window.Plots.render(el, spec);
  }
  /* Several small graphs side by side (e.g. "match the equation with its graph"). */
  const figGrid = (figs, key) => `<div class="figgrid">${figs.map((f, i) => `
    <figure class="figcell"><div class="figure small" data-fig="${key}${i}"></div>${f.label ? `<figcaption>${f.label}</figcaption>` : ''}</figure>`).join('')}</div>`;
  async function renderFigGrid(root, figs, key) {
    for (let i = 0; i < figs.length; i++) {
      const el = root.querySelector(`[data-fig="${key}${i}"]`);
      if (!el || !el.isConnected) return;
      await renderFigure(el, Object.assign({ small: true }, figs[i].spec));
    }
  }
  function releaseFigures() {
    // Free WebGL contexts; tablets only allow a handful at once.
    if (window.Plotly) activeFigs.forEach(({ el }) => { try { window.Plotly.purge(el); } catch (e) { /* ignore */ } });
    activeFigs = [];
  }
  function rerenderFigures() {
    activeFigs.forEach(({ el, spec }) => { if (el.isConnected && window.Plotly) { window.Plotly.purge(el); window.Plots.render(el, spec); } });
  }

  /* ---------- math input fields ---------- */
  let mathReadyP = null;
  function mathReady() {
    // Every answer is picked now, so the page no longer loads MathLive: don't wait for it.
    if (!mathReadyP && !document.querySelector('script[src*="mathlive"]')) mathReadyP = Promise.resolve(false);
    if (!mathReadyP) {
      mathReadyP = Promise.race([
        customElements.whenDefined('math-field').then(() => {
          if (window.MathfieldElement) window.MathfieldElement.soundsDirectory = null;
          return true;
        }),
        new Promise((r) => setTimeout(() => r(false), 6000)),
      ]);
    }
    return mathReadyP;
  }
  function makeField(cls, ml) {
    if (ml) {
      const mf = document.createElement('math-field');
      mf.className = 'mf ' + cls;
      return mf;
    }
    const inp = document.createElement('input');
    inp.className = 'mf mf-plain ' + cls;
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    inp.setAttribute('autocapitalize', 'off');
    return inp;
  }

  function buildInput(part, holder, ml, onInput, key) {
    const a = part.answer;
    const fields = [];
    const choiceBtns = [];
    const pick = a.type === 'choice' || a.type === 'mcq';
    const correctIdx = a.type === 'mcq' ? 0 : a.correct;
    let choiceIdx = null;
    const field = (cls) => { const f = makeField(cls, ml); fields.push(f); return f; };
    const span = (html, cls) => { const s = document.createElement('span'); s.className = cls || 'pre'; s.innerHTML = html; return s; };
    const row = (kids, cls) => { const d = document.createElement('div'); d.className = 'irow ' + (cls || ''); kids.forEach((k) => d.append(k)); return d; };
    const select = (oi) => {
      choiceIdx = oi;
      choiceBtns.forEach((x) => x.classList.toggle('sel', Number(x.dataset.oi) === oi));
    };

    switch (a.type) {
      case 'choice': {
        const wrap = document.createElement('div');
        wrap.className = 'choices';
        a.options.forEach((o, oi) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice';
          b.dataset.oi = oi;
          b.innerHTML = o;
          b.addEventListener('click', () => { select(oi); onInput(); });
          choiceBtns.push(b);
          wrap.append(b);
        });
        holder.append(wrap);
        break;
      }
      case 'mcq': {
        // choices[0] is the right answer; the options appear shuffled, in an order fixed for this question.
        const wrap = document.createElement('div');
        wrap.className = 'choices mcq';
        shuffledOrder(a.choices.length, key || '').forEach((oi, pos) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice mcq-opt';
          b.dataset.oi = oi;
          b.innerHTML = `<span class="mcq-letter">${'ABCDEF'[pos]}</span><span class="mcq-body">${mcqHTML(a, oi)}</span>`;
          b.addEventListener('click', () => { if (!b.classList.contains('elim')) { select(oi); onInput(); } });
          choiceBtns.push(b);
          wrap.append(b);
        });
        holder.append(wrap);
        break;
      }
      case 'number':
      case 'expr': {
        const f = field(a.type === 'expr' ? 'w-wide' : 'w-num');
        holder.append(row([
          ...(a.prefix ? [span(tex(a.prefix))] : []),
          f,
          ...(a.unit === 'deg' ? [span('degrees', 'post')] : []),
          ...(a.suffix ? [span(tex(a.suffix), 'post')] : []),
        ]));
        if (a.allowDNE) {
          const dne = document.createElement('button');
          dne.type = 'button';
          dne.className = 'btn small ghost dne-btn';
          dne.textContent = 'Does not exist';
          dne.addEventListener('click', () => { if (f.readOnly) return; f.value = ml ? '\\text{DNE}' : 'DNE'; onInput(); });
          holder.append(dne);
        }
        break;
      }
      case 'differential': {
        const kids = [span(tex(a.lhs + '='))];
        (a.dvars || a.vars).forEach((v, k) => {
          if (k) kids.push(span('+'));
          kids.push(field('w-diff'));
          kids.push(span(tex('\\,d' + v), 'post'));
        });
        holder.append(row(kids));
        break;
      }
      case 'equation':
      case 'region':
      case 'interval':
        holder.append(row([...(a.prefix ? [span(tex(a.prefix))] : []), field('w-full')]));
        break;
      case 'vector':
      case 'point': {
        const [l, r] = a.type === 'vector' ? ['\\langle', '\\rangle'] : ['(', ')'];
        const n = (a.value || (a.line && a.line.p) || [0, 0, 0]).length;
        const kids = [span(tex((a.prefix || '') + l))];
        for (let k = 0; k < n; k++) { if (k) kids.push(span(',')); kids.push(field('w-s')); }
        kids.push(span(tex(r)));
        holder.append(row(kids, 'tuple'));
        break;
      }
      case 'line':
        ['x', 'y', 'z'].forEach((v) => holder.append(row([span(tex(v + ' =')), field('w-wide')])));
        break;
      case 'symmetric':
      case 'plane':
        holder.append(row([field('w-full')]));
        break;
    }
    fields.forEach((f) => f.addEventListener('input', onInput));
    if (a.placeholder && fields[0] && !ml) fields[0].placeholder = a.placeholder;

    return {
      type: a.type,
      get() { return pick ? [choiceIdx] : fields.map((f) => String(f.value || '').trim()); },
      set(vals) {
        if (!vals) return;
        if (pick) select(Number.isInteger(vals[0]) ? vals[0] : null); // ignore a typed answer saved before a part became multiple choice
        else fields.forEach((f, i) => { if (vals[i] != null) f.value = vals[i]; });
      },
      lock(on) {
        fields.forEach((f) => { f.readOnly = on; f.classList.toggle('locked', on); });
        choiceBtns.forEach((b) => { b.disabled = on || b.classList.contains('elim'); });
        holder.querySelectorAll('.dne-btn').forEach((b) => { b.hidden = on; });
      },
      empty() { return pick ? choiceIdx == null : fields.some((f) => !String(f.value || '').trim()); },
      /* Cross out options already tried; a crossed-out selection is cleared. */
      eliminate(list) {
        choiceBtns.forEach((b) => {
          const out = (list || []).includes(Number(b.dataset.oi));
          b.classList.toggle('elim', out);
          if (out) b.disabled = true;
        });
        if ((list || []).includes(choiceIdx)) select(null);
      },
      showCorrect() {
        if (!pick) return;
        choiceBtns.forEach((b) => {
          const i = Number(b.dataset.oi);
          b.classList.toggle('right', i === correctIdx);
          b.classList.toggle('wrong', i === choiceIdx && i !== correctIdx);
        });
      },
    };
  }

  function mcqHTML(a, oi) {
    // Escape < and > so a choice such as -1<x+y<1 is not read as an HTML tag (KaTeX reads the text back).
    return a.text ? a.choices[oi] : `\\(\\displaystyle ${a.choices[oi].replace(/</g, '&lt;').replace(/>/g, '&gt;')}\\)`;
  }
  /* A shuffle that is the same every time for the same key (so a saved answer keeps its letter). */
  function shuffledOrder(n, key) {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    const rand = () => { h += 0x6d2b79f5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const order = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return order;
  }

  function answerDisplay(a) {
    const note = (t) => ` <span class="muted small">(${t})</span>`;
    switch (a.type) {
      case 'choice': return `<b>${a.options[a.correct]}</b>`;
      case 'mcq': return mcqHTML(a, 0);
      case 'number': return a.dne ? '<b>The limit does not exist.</b>' : `\\(${a.display}\\)`;
      case 'expr': return `\\(${a.display}\\)` + note('equivalent forms are accepted');
      case 'equation': return `\\(${a.display}\\)` + note('equivalent forms are accepted');
      case 'region': return `\\(${a.display}\\)` + note('any equivalent description is accepted');
      case 'differential': return `\\(${a.display}\\)` + note('equivalent forms are accepted');
      case 'interval': return `\\(${a.display}\\)`;
      case 'vector': return `\\(${a.display}\\)` + (a.mode === 'parallel' ? note('any nonzero multiple is correct') : a.mode === 'unit' ? note('its negative is also correct') : a.mode === 'direction' ? note('any positive multiple is correct') : '');
      case 'point': return `\\(${a.display}\\)` + (a.mode === 'onLine' ? note('any point on the line is correct') : '');
      case 'line': return `\\(${a.display}\\)` + note('equivalent forms are accepted');
      case 'symmetric': return `\\(${a.display}\\)` + note('equivalent forms are accepted');
      case 'plane': return `\\(${a.display}\\)` + note('any nonzero multiple is correct');
      case 'self': return a.model;
    }
    return '';
  }

  /* ---------- views ---------- */
  let cleanup = null;
  let flushHook = null; // saves in-progress work when the tab is hidden or closed

  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    releaseFigures();
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const sec = parts[0] === 's' ? M.sections[parts[1]] : null;
    if (parts[0] === 'exam') {
      if (parts[1] === 'q') renderExamQuestion((parseInt(parts[2], 10) || 1) - 1);
      else if (parts[1] === 'results') renderExamResults();
      else renderExamSetup();
    } else if (sec && parts[2] === 'q') {
      const idx = Math.min(sec.questions.length - 1, Math.max(0, (parseInt(parts[3], 10) || 1) - 1));
      renderQuestion(sec, idx);
    } else if (sec && parts[2] === 'results') renderResults(sec);
    else if (sec) renderIntro(sec);
    else renderHome();
    window.scrollTo(0, 0);
  }

  function ring(pct, size) {
    const r = 15.5, c = 2 * Math.PI * r;
    return `<svg class="ring" viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="18" cy="18" r="${r}" class="ring-bg"/>
      <circle cx="18" cy="18" r="${r}" class="ring-fg" stroke-dasharray="${(pct / 100) * c} ${c}" transform="rotate(-90 18 18)"/>
    </svg>`;
  }

  function renderHome() {
    let solved = 0, total = 0;
    const card = (meta) => {
      const sec = M.sections[meta.id];
      const ch = 'ch' + meta.id.split('.')[0];
      total += meta.count;
      if (!sec) {
        return `<div class="scard soon ${ch}" aria-disabled="true">
          <div class="snum">${meta.id}</div>
          <div class="stitle">${esc(meta.title)}</div>
          <div class="smeta">${meta.count} problems</div>
          <div class="soon-tag">Coming soon</div>
        </div>`;
      }
      const s = sectionStats(sec);
      solved += s.done;
      const pct = Math.round((s.done / s.total) * 100);
      const status = s.done === s.total ? `Score ${Math.round((s.correct / s.total) * 100)}%` : s.done ? `${s.done} / ${s.total} done` : 'Not started';
      const mcq = sec.questions.every((q) => q.parts.every((p) => ['mcq', 'choice', 'self'].includes(p.answer.type)));
      return `<a class="scard ${ch}" href="#/s/${sec.id}">
        <div class="snum">${sec.id}${mcq ? '<span class="mcq-tag">MCQ</span>' : ''}</div>
        <div class="stitle">${esc(sec.title)}</div>
        <div class="smeta">${s.total} problems</div>
        <div class="sbar"><span style="width:${pct}%"></span></div>
        <div class="sstat">${status}</div>
      </a>`;
    };
    const exams = M.exams.map((ex) => `
      <section class="exam-block">
        <div class="exam-head"><h2>${esc(ex.title)}</h2><span class="muted small">${esc(ex.note)}</span></div>
        ${ex.groups.map((g) => `
          <div class="chapter ch${g.chapter}">
            <h3><span class="chip">${g.label || 'Chapter ' + g.chapter}</span>${esc(g.title)}</h3>
            <div class="sgrid">${g.sections.map(card).join('')}</div>
          </div>`).join('')}
      </section>`).join('');
    const pct = total ? Math.round((solved / total) * 100) : 0;
    const exam = Store.data.exam;
    const examLive = exam && !exam.finished;

    app.innerHTML = `${topbar('')}
      <main class="page home">
        <section class="hero">
          <div>
            <div class="eyebrow">MATH 201 · Suggested problems</div>
            <h1>Practice it. Check it. Learn from every step.</h1>
            <p class="lede">Work each problem on the writing pad with your pen, pick the final answer, and get instant feedback — with a worked solution whenever you need it.</p>
          </div>
          <div class="hero-ring">${ring(pct, 96)}<div class="hero-ring-t"><b>${solved}</b><span>of ${total} done</span></div></div>
        </section>
        <ol class="howto">
          <li><span>1</span>Pick a section and skim the quick ideas</li>
          <li><span>2</span>Solve on the pad — Apple Pencil, S Pen or finger</li>
          <li><span>3</span>Choose your answer: one retry, then the full solution</li>
        </ol>
        <a class="scard wide exam-card" href="#/exam">
          <div class="snum">∑</div>
          <div>
            <div class="stitle">Exam mix — timed practice test</div>
            <div class="smeta">${examLive ? `Exam in progress · ${Object.keys(exam.answers || {}).length} of ${exam.items.length} answered` : 'Random questions from the sections you choose, graded at the end like the real final'}</div>
          </div>
          <span class="btn primary small">${examLive ? 'Resume' : 'Start'}</span>
        </a>
        ${exams}
        <footer class="foot">Problems are from the course textbook (Larson, <i>Calculus: Early Transcendental Functions</i>, Chapters 11, 13 &amp; 14). Worked solutions are written for study use. Your progress is saved on this device only.</footer>
      </main>`;
  }

  function firstOpenIndex(sec) {
    const i = sec.questions.findIndex((q) => { const s = qStatus(Store.peek(sec.id, q.id)); return s === 'todo' || s === 'progress'; });
    return i;
  }

  function renderIntro(sec) {
    const s = sectionStats(sec);
    const open = firstOpenIndex(sec);
    let cta;
    if (!s.done && !s.progress) cta = `<a class="btn primary lg" href="#/s/${sec.id}/q/1">Start practising →</a>`;
    else if (open >= 0) cta = `<a class="btn primary lg" href="#/s/${sec.id}/q/${open + 1}">Continue · question ${open + 1} →</a><a class="btn ghost" href="#/s/${sec.id}/results">Progress so far</a>`;
    else cta = `<a class="btn primary lg" href="#/s/${sec.id}/results">See your results →</a><a class="btn ghost" href="#/s/${sec.id}/q/1">Go through again</a>`;

    const list = sec.questions.map((q, i) => {
      const st = qStatus(Store.peek(sec.id, q.id));
      const label = { first: 'Correct', second: '2nd try', missed: 'Review', progress: 'In progress', todo: '' }[st];
      return `<li><a href="#/s/${sec.id}/q/${i + 1}"><span class="qi">${i + 1}</span><span class="ql">${esc(q.label)}</span><span class="qt">${esc(q.topic)}</span>${label ? `<span class="badge b-${st}">${label}</span>` : ''}</a></li>`;
    }).join('');

    app.innerHTML = `${topbar(`<span>${sec.id} · ${esc(sec.title)}</span>`)}
      <main class="page intro">
        <a class="backlink" href="#/">← All sections</a>
        <div class="intro-head">
          <div class="snum big">${sec.id}</div>
          <div>
            <div class="eyebrow">Chapter ${sec.chapter} · ${esc(sec.chapterTitle)}</div>
            <h1>${esc(sec.title)}</h1>
            <p class="muted">${s.total} problems · instant checking · worked solutions</p>
          </div>
        </div>
        <h2 class="h-sm">Quick ideas for this section</h2>
        <div class="ideas">${sec.ideas.map((it) => `<div class="idea"><div class="idea-t">${it.t}</div><div class="idea-b">${it.b}</div></div>`).join('')}</div>
        <div class="cta-row">${cta}</div>
        <h2 class="h-sm">Problems</h2>
        <ol class="qlist">${list}</ol>
      </main>`;
    typeset(app);
  }

  function renderQuestion(sec, idx) {
    const q = sec.questions[idx];
    const st = Store.q(sec.id, q.id);
    const total = sec.questions.length;
    const autoIdx = [], selfIdx = [];
    q.parts.forEach((p, i) => (p.answer.type === 'self' ? selfIdx : autoIdx).push(i));
    const ps = (i) => st.parts[i] || (st.parts[i] = {});
    const dotCls = (qq) => 'd-' + qStatus(Store.peek(sec.id, qq.id));

    const partShell = (p, i) => `
      <div class="part" data-pi="${i}">
        ${p.label ? `<div class="plabel">${p.label}</div>` : ''}
        <div class="pbody">
          ${p.prompt ? `<div class="pprompt">${p.prompt}</div>` : ''}
          <div class="pinput"></div>
          <div class="pfeed"></div>
          <div class="pself" hidden></div>
        </div>
      </div>`;

    app.innerHTML = `${topbar(`<a href="#/s/${sec.id}">${sec.id} · ${esc(sec.title)}</a>`)}
      <div class="qprogress">
        <div class="qprog-top">
          <span>Question <b>${idx + 1}</b> of ${total}</span>
          <span class="qprog-right"><span class="qtimer" title="Time on this question"></span><a href="#/s/${sec.id}/results">Results</a></span>
        </div>
        <div class="dots">${sec.questions.map((qq, i) => `<a href="#/s/${sec.id}/q/${i + 1}" class="dot ${dotCls(qq)}${i === idx ? ' cur' : ''}" aria-label="Question ${i + 1}"></a>`).join('')}</div>
      </div>
      <main class="page qpage">
        <article class="card qcard">
          <div class="qmeta"><span class="tag">${esc(q.label)}</span><span class="topic">${esc(q.topic)}</span></div>
          ${q.instr ? `<p class="instr">${q.instr}</p>` : ''}
          <div class="statement">${q.statement}</div>
          ${q.figure ? '<div class="figure" data-fig="q"></div>' : ''}
          ${q.figures ? figGrid(q.figures, 'q') : ''}
          ${q.figCaption ? `<p class="figcap">${q.figCaption}</p>` : ''}
        </article>
        <section class="card padcard">
          <div class="card-h"><h3>Your work</h3><span class="muted small">Saved automatically</span></div>
          <div class="padmount"></div>
        </section>
        <section class="card anscard">
          <div class="card-h"><h3>Final answer</h3><span class="tries muted small"></span></div>
          <div class="parts">${q.parts.map(partShell).join('')}</div>
          <div class="feedback" role="status" aria-live="polite" hidden></div>
          <div class="actions">
            <button type="button" class="btn primary check">Check answer</button>
            <button type="button" class="btn ghost reveal">Show solution</button>
          </div>
        </section>
        <section class="card solcard" hidden></section>
        <nav class="qnav">
          ${idx > 0 ? `<a class="btn ghost" href="#/s/${sec.id}/q/${idx}">← Previous</a>` : '<span></span>'}
          ${idx < total - 1 ? `<a class="btn primary" href="#/s/${sec.id}/q/${idx + 2}">Next question →</a>` : `<a class="btn primary" href="#/s/${sec.id}/results">See results →</a>`}
        </nav>
      </main>`;

    const $ = (sel) => app.querySelector(sel);
    const checkBtn = $('.check'), revealBtn = $('.reveal'), fb = $('.feedback'), sol = $('.solcard'), triesEl = $('.tries');
    const partEl = (i) => app.querySelector(`.part[data-pi="${i}"]`);

    const pad = new window.WritingPad($('.padmount'), {
      key: padKey(sec.id, q.id),
      headHTML: `<div class="pad-q"><span class="tag">${esc(q.label)}</span>${q.instr ? `<span class="instr">${q.instr}</span>` : ''}<div class="statement">${q.statement}</div></div>`,
    });
    typeset(app);
    if (q.figure) renderFigure($('[data-fig="q"]'), q.figure);
    if (q.figures) renderFigGrid(app, q.figures, 'q');

    // Timer for this question.
    const enteredAt = Date.now();
    const timerEl = $('.qtimer');
    const tick = () => { timerEl.textContent = '⏱ ' + fmtTime((st.time || 0) + (st.done ? 0 : Date.now() - enteredAt)); };
    tick();
    const timer = setInterval(tick, 1000);
    let saveDraft = 0;

    flushHook = () => { pad.flushSave(); Store.save(); };
    cleanup = () => {
      flushHook = null;
      clearInterval(timer);
      clearTimeout(saveDraft);
      if (!st.done) st.time = (st.time || 0) + Math.min(Date.now() - enteredAt, 30 * 60 * 1000);
      Store.save();
      pad.destroy();
    };

    // A part counts as right when the checker accepted it or the student marked it right
    // after comparing with the correct answer (an equivalent form the checker missed).
    const partOk = (i) => ps(i).ok === true || ps(i).selfOk === true;
    const canSelfMark = (i) => q.parts[i].answer.type !== 'choice' && q.parts[i].answer.type !== 'mcq';

    function autoFinal() {
      return autoIdx.every((i) => ps(i).ok === true) || st.tries >= MAX_TRIES || st.revealed;
    }
    function computeStatus() {
      const allOk = autoIdx.every(partOk) && selfIdx.every((i) => ps(i).self === 'got');
      const selfMarked = autoIdx.some((i) => ps(i).selfOk && ps(i).ok !== true);
      st.status = allOk ? 'correct' : 'missed';
      st.selfMarked = allOk && selfMarked;
      st.firstTry = allOk && st.tries <= 1 && (selfMarked || !st.revealed);
      const dot = app.querySelectorAll('.dot')[idx];
      dot.className = 'dot cur d-' + qStatus(st);
    }
    function finalize() {
      if (st.done || !autoFinal() || !selfIdx.every((i) => ps(i).self)) return;
      st.time = (st.time || 0) + (Date.now() - enteredAt);
      st.done = true;
      computeStatus();
      Store.save();
      tick();
    }
    function setSelfOk(i, on) {
      ps(i).selfOk = on;
      if (st.done) computeStatus();
      else finalize();
      restoreMessage();
      Store.save();
      sync();
    }

    function message(kind, html) {
      fb.hidden = !html;
      fb.className = 'feedback fb-' + kind;
      fb.innerHTML = html || '';
    }

    function restoreMessage() {
      if (st.done) {
        if (st.status === 'correct' && st.selfMarked) message('ok', '✓ Counted as correct — you marked your answer as right.');
        else if (st.status === 'correct') message('ok', st.firstTry ? '✓ Correct!' : '✓ Correct on your second try.');
        else message('bad', (st.revealed && st.tries < MAX_TRIES && !autoIdx.every((i) => ps(i).ok) ? 'Solution shown — study the steps, then retry it later from your results page.' : 'Not this time — compare with the correct answer and the worked solution below.')
          + (autoIdx.some((i) => canSelfMark(i) && !partOk(i)) ? '<div class="fb-sub">Was your answer actually right, just written in a different form? Use “My answer was correct” on that part.</div>' : ''));
      } else if (autoIdx.length && autoIdx.every(partOk) && (st.tries || st.revealed)) {
        message('ok', '✓ Your answers are correct. Now mark the self-check part(s).');
      } else if (st.tries === 1 && !st.revealed) {
        message('warn', 'Not quite — you have <b>one more try</b>. Correct parts are locked in.');
      }
    }

    let solVisible = false;
    let solBuilt = false;
    function showSolution(visible, scroll) {
      solVisible = visible;
      sol.hidden = !visible;
      if (visible && !solBuilt) {
        solBuilt = true;
        const answers = q.parts.map((p) => `<div class="ans-row">${p.label ? `<span class="plabel sm">${p.label}</span>` : ''}<div>${answerDisplay(p.answer)}</div></div>`).join('');
        sol.innerHTML = `
          <div class="card-h"><h3>Worked solution</h3></div>
          <div class="ansbox"><div class="ansbox-t">Correct answer</div>${answers}</div>
          <ol class="steps">${q.solution.steps.map((s, i) => `<li><div class="stepn">${i + 1}</div><div class="stepb">${s}</div></li>`).join('')}</ol>
          ${q.solution.figure ? `<div class="figure" data-fig="sol"></div>` : ''}
          ${q.solution.figures ? figGrid(q.solution.figures, 's') : ''}
          ${q.solution.figCaption ? `<p class="figcap">${q.solution.figCaption}</p>` : ''}`;
        typeset(sol);
        if (q.solution.figure) renderFigure(sol.querySelector('[data-fig="sol"]'), q.solution.figure);
        if (q.solution.figures) renderFigGrid(sol, q.solution.figures, 's');
      }
      if (visible && scroll) sol.scrollIntoView({ behavior: 'smooth', block: 'start' });
      sync();
    }

    function sync() {
      const fin = autoFinal();
      triesEl.textContent = autoIdx.length && !fin ? `Attempt ${Math.min(st.tries + 1, MAX_TRIES)} of ${MAX_TRIES}` : '';
      autoIdx.forEach((i) => {
        const P = ps(i), ctl = ctrls[i], el = partEl(i);
        if (!ctl) return;
        if (!fin && P.ok !== true) ctl.eliminate(P.x);
        const locked = P.ok === true || fin;
        ctl.lock(locked);
        el.classList.toggle('ok', partOk(i));
        el.classList.toggle('self', P.selfOk === true && P.ok !== true);
        el.classList.toggle('bad', P.ok === false && !P.selfOk);
        el.querySelector('.pfeed').textContent = P.selfOk && P.ok !== true ? 'You marked this answer as correct.' : P.msg || '';
        if (fin) ctl.showCorrect();
        // Once the correct answer is showing, let the student overrule the checker.
        const box = el.querySelector('.pself');
        const offer = fin && P.ok !== true && canSelfMark(i) && !ctl.empty();
        box.hidden = !offer;
        if (offer) {
          box.innerHTML = P.selfOk
            ? '<button type="button" class="btn small ghost self-undo">Undo</button>'
            : '<button type="button" class="btn small self-ok">✓ My answer was correct</button><span class="muted small">Same answer in a different form? Compare with the correct answer below.</span>';
        }
      });
      checkBtn.hidden = !autoIdx.length || fin;
      revealBtn.textContent = st.done || fin ? (solVisible ? 'Hide solution' : 'View worked solution') : 'Show solution';
    }

    // Build answer inputs (MathLive when available, plain inputs otherwise).
    const ctrls = {};
    mathReady().then((ml) => {
      if (!app.contains(checkBtn)) return; // navigated away
      autoIdx.forEach((i) => {
        const p = q.parts[i];
        const holder = partEl(i).querySelector('.pinput');
        ctrls[i] = buildInput(p, holder, ml, () => {
          if (ps(i).msg && ps(i).ok === false) { ps(i).msg = ''; partEl(i).querySelector('.pfeed').textContent = ''; }
          ps(i).d = ctrls[i].get();
          clearTimeout(saveDraft);
          saveDraft = setTimeout(() => Store.save(), 500);
        }, `${sec.id}:${q.id}:${i}`);
        ctrls[i].set(ps(i).v || ps(i).d);
        typeset(holder); // math inside choice buttons and labels
      });
      if (ml) {
        app.querySelectorAll('math-field').forEach((mf) => {
          mf.setAttribute('aria-label', 'Answer');
          mf.mathVirtualKeyboardPolicy = 'auto';
        });
      }
      selfIdx.forEach((i) => buildSelf(i));
      sync();
    });

    function buildSelf(i) {
      const p = q.parts[i];
      const holder = partEl(i).querySelector('.pinput');
      holder.innerHTML = `
        <div class="selfbox">
          <button type="button" class="btn ghost small show-model">Show model answer</button>
          <div class="model" hidden><div class="model-t">Model answer</div>${p.answer.model}${p.answer.figure ? '<div class="figure" data-fig="m"></div>' : ''}</div>
          <div class="selfmark" hidden>
            <span class="muted small">Compare with your work. How did you do?</span>
            <button type="button" class="btn small okbtn" data-m="got">✓ I got it</button>
            <button type="button" class="btn small badbtn" data-m="missed">✗ I missed it</button>
          </div>
        </div>`;
      const model = holder.querySelector('.model'), mark = holder.querySelector('.selfmark'), showBtn = holder.querySelector('.show-model');
      let figDone = false;
      const open = () => {
        model.hidden = false;
        showBtn.hidden = true;
        mark.hidden = !!ps(i).self;
        if (!figDone && p.answer.figure) { figDone = true; renderFigure(model.querySelector('[data-fig="m"]'), p.answer.figure); }
        const el = partEl(i);
        el.classList.toggle('ok', ps(i).self === 'got');
        el.classList.toggle('bad', ps(i).self === 'missed');
        el.querySelector('.pfeed').textContent = ps(i).self ? (ps(i).self === 'got' ? 'You marked this as correct.' : 'You marked this for review.') : '';
      };
      typeset(model);
      showBtn.addEventListener('click', open);
      mark.addEventListener('click', (e) => {
        const b = e.target.closest('[data-m]');
        if (!b) return;
        ps(i).self = b.dataset.m;
        Store.save();
        open();
        finalize();
        restoreMessage();
        if (st.done && st.status !== 'correct') showSolution(true, false);
        sync();
      });
      if (ps(i).self || st.revealed || (autoIdx.length && autoFinal() && autoIdx.some((j) => ps(j).ok !== true))) open();
    }

    app.querySelector('.parts').addEventListener('click', (e) => {
      const b = e.target.closest('.self-ok, .self-undo');
      if (!b) return;
      setSelfOk(Number(b.closest('.part').dataset.pi), b.classList.contains('self-ok'));
    });

    checkBtn.addEventListener('click', () => {
      const pending = autoIdx.filter((i) => ps(i).ok !== true);
      if (!pending.length || autoFinal()) return;
      if (pending.some((i) => !ctrls[i] || ctrls[i].empty())) {
        message('warn', 'Answer every part first (or use “Show solution”).');
        return;
      }
      const results = {};
      for (const i of pending) {
        const vals = ctrls[i].get();
        try {
          results[i] = window.Checkers.check(q.parts[i].answer, vals);
        } catch (err) {
          if (err instanceof window.Checkers.UserError) {
            const el = partEl(i);
            el.classList.remove('ok');
            el.classList.add('bad');
            el.querySelector('.pfeed').textContent = err.message;
            message('warn', "Part of your answer couldn't be read — fix it and check again. This didn't use up a try.");
            return;
          }
          throw err;
        }
        results[i].vals = vals;
      }
      st.tries++;
      for (const i of pending) {
        const P = ps(i);
        P.v = results[i].vals;
        P.ok = !!results[i].ok;
        P.msg = results[i].msg || (P.ok ? '' : st.tries >= MAX_TRIES ? '' : q.parts[i].answer.type === 'mcq' ? 'Not that one — it is crossed out. Pick again.' : 'Not correct yet.');
        if (!P.ok && q.parts[i].answer.type === 'mcq' && st.tries < MAX_TRIES) P.x = (P.x || []).concat(P.v[0]);
      }
      const allAuto = autoIdx.every((i) => ps(i).ok === true);
      if (allAuto) {
        if (selfIdx.length) {
          message('ok', '✓ Your answers are correct. Now mark the self-check part(s).');
          selfIdx.forEach((i) => partEl(i).querySelector('.show-model') && partEl(i).querySelector('.show-model').click());
        }
      } else if (st.tries >= MAX_TRIES) {
        if (selfIdx.length) selfIdx.forEach((i) => partEl(i).querySelector('.show-model') && partEl(i).querySelector('.show-model').click());
      }
      finalize();
      restoreMessage();
      Store.save();
      sync();
      if (!allAuto && st.tries >= MAX_TRIES) showSolution(true, true);
      if (st.done && st.status === 'correct') fb.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    revealBtn.addEventListener('click', () => {
      if (st.done || autoFinal()) { showSolution(!solVisible, !solVisible); return; }
      st.revealed = true;
      autoIdx.forEach((i) => { if (ps(i).ok !== true) { ps(i).ok = false; ps(i).msg = ''; } });
      selfIdx.forEach((i) => { const b = partEl(i).querySelector('.show-model'); if (b && !b.hidden) b.click(); });
      finalize();
      restoreMessage();
      if (!st.done) message('bad', 'Solution shown. Mark the self-check part(s) to finish this question.');
      Store.save();
      showSolution(true, true);
    });

    restoreMessage();
    if (st.done ? st.status !== 'correct' : autoFinal() && st.tries > 0 && !autoIdx.every((i) => ps(i).ok === true)) showSolution(true, false);
    else if (st.revealed) showSolution(true, false);
  }

  function renderResults(sec) {
    const s = sectionStats(sec);
    const pct = Math.round((s.correct / s.total) * 100);
    const rows = sec.questions.map((q, i) => ({ q, i, st: qStatus(Store.peek(sec.id, q.id)) }));
    const review = rows.filter((r) => r.st === 'missed' || r.st === 'second');
    const open = rows.filter((r) => r.st === 'todo' || r.st === 'progress');
    const missed = rows.filter((r) => r.st === 'missed');
    const item = (r) => `<li><a href="#/s/${sec.id}/q/${r.i + 1}"><span class="qi">${r.i + 1}</span><span class="ql">${esc(r.q.label)}</span><span class="qt">${esc(r.q.topic)}</span><span class="badge b-${r.st}">${{ missed: 'Missed', second: '2nd try', todo: 'Not tried', progress: 'Unfinished' }[r.st]}</span></a></li>`;
    const verdict = !s.done ? 'Nothing answered yet'
      : open.length ? `${s.done} of ${s.total} answered — keep going!`
      : pct >= 90 ? 'Excellent work!' : pct >= 70 ? 'Solid — review the few below.' : pct >= 50 ? 'Getting there — the review list is your next step.' : 'Keep going — review the solutions, then retry.';

    app.innerHTML = `${topbar(`<a href="#/s/${sec.id}">${sec.id} · ${esc(sec.title)}</a>`)}
      <main class="page results">
        <a class="backlink" href="#/s/${sec.id}">← ${sec.id} overview</a>
        <section class="card res-hero">
          <div class="res-ring">${ring(pct, 132)}<div class="res-ring-t"><b>${pct}%</b><span>${s.correct} / ${s.total}</span></div></div>
          <div class="res-main">
            <div class="eyebrow">${sec.id} · ${esc(sec.title)}</div>
            <h1>${verdict}</h1>
            <div class="stats">
              <div class="stat s-first"><b>${s.first}</b><span>Correct first try</span></div>
              <div class="stat s-second"><b>${s.second}</b><span>Correct on 2nd try</span></div>
              <div class="stat s-missed"><b>${s.missed}</b><span>Missed</span></div>
              <div class="stat"><b>${s.todo + s.progress}</b><span>Not finished</span></div>
            </div>
            <p class="muted small">Time spent: ${fmtTime(s.time)}${s.selfMarked ? ` · ${s.selfMarked} question${s.selfMarked > 1 ? 's' : ''} marked correct by you` : ''}</p>
          </div>
        </section>
        ${review.length ? `<h2 class="h-sm">Questions to review</h2><ol class="qlist">${review.map(item).join('')}</ol>` : s.done ? '<p class="card pad-msg">No mistakes to review. 🎉</p>' : ''}
        ${open.length ? `<h2 class="h-sm">Not finished yet</h2><ol class="qlist">${open.map(item).join('')}</ol>` : ''}
        <div class="cta-row">
          ${open.length ? `<a class="btn primary lg" href="#/s/${sec.id}/q/${open[0].i + 1}">Continue · question ${open[0].i + 1} →</a>` : ''}
          ${missed.length ? `<button type="button" class="btn ${open.length ? 'ghost' : 'primary lg'} retry">Retry the ${missed.length} missed</button>` : ''}
          <button type="button" class="btn ghost restart">Restart section</button>
          <a class="btn ghost" href="#/">All sections</a>
        </div>
      </main>`;

    const retry = app.querySelector('.retry');
    if (retry) {
      retry.addEventListener('click', () => {
        missed.forEach((r) => Store.reset(sec.id, r.q.id, false));
        Store.save();
        location.hash = `#/s/${sec.id}/q/${missed[0].i + 1}`;
      });
    }
    app.querySelector('.restart').addEventListener('click', () => {
      if (!confirm('Restart ' + sec.id + '? This clears your answers and your pad work for this section.')) return;
      sec.questions.forEach((q) => Store.reset(sec.id, q.id, true));
      Store.save();
      location.hash = `#/s/${sec.id}`;
    });
  }

  /* ---------- exam mix: a timed test graded at the end ---------- */
  const examPadKey = (ex, n) => `m201.pad.exam.${ex.id}.${n}`;
  const examItem = (ex, n) => {
    const it = ex.items[n], sec = M.sections[it.s];
    return sec && { sec, q: sec.questions.find((qq) => qq.id === it.q) };
  };
  const examLeft = (ex) => (ex.endsAt ? Math.max(0, ex.endsAt - Date.now()) : null);
  const clock = (ms) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const isGradable = (q) => q.parts.every((p) => p.answer.type !== 'self');

  function renderExamSetup() {
    const ex = Store.data.exam;
    const live = ex && !ex.finished;
    const prefs = Store.data.examPrefs || {};
    const loaded = M.allSections.filter((m) => M.sections[m.id]);
    const finalIds = new Set(M.exams[0].groups.flatMap((g) => g.sections.map((s) => s.id)));
    const chosen = new Set(prefs.sections || loaded.filter((m) => finalIds.has(m.id)).map((m) => m.id));
    if (!chosen.size) loaded.forEach((m) => chosen.add(m.id));
    const n = prefs.n || 15, per = prefs.per != null ? prefs.per : 3;
    const seg = (name, vals, cur, fmt) => `<div class="seg" data-name="${name}">${vals.map((v) => `<button type="button" class="seg-btn${v === cur ? ' on' : ''}" data-v="${v}">${fmt(v)}</button>`).join('')}</div>`;

    app.innerHTML = `${topbar('<span>Exam mix</span>')}
      <main class="page intro exam-setup">
        <a class="backlink" href="#/">← All sections</a>
        <div class="intro-head"><div class="snum big">∑</div><div>
          <div class="eyebrow">Practice test</div><h1>Exam mix</h1>
          <p class="muted">Random questions from the sections you pick. One attempt each, no hints, graded at the end — like the real final.</p>
        </div></div>
        ${live ? `<div class="card resume-card"><b>You have an unfinished exam</b> — ${Object.keys(ex.answers || {}).length} of ${ex.items.length} answered${ex.endsAt ? `, ${clock(examLeft(ex))} left` : ''}.
          <div class="cta-row"><a class="btn primary" href="#/exam/q/${(ex.at || 0) + 1}">Resume exam →</a><button type="button" class="btn ghost discard">Discard it</button></div></div>` : ''}
        <h2 class="h-sm">Sections</h2>
        <div class="sec-picks">${M.exams.map((e) => {
          const ids = e.groups.flatMap((g) => g.sections).filter((m) => M.sections[m.id]);
          if (!ids.length) return '';
          return `<fieldset class="pick-group"><legend>${esc(e.title)} <button type="button" class="linkbtn pick-all">all</button> <button type="button" class="linkbtn pick-none">none</button></legend>
            ${ids.map((m) => `<label class="pick"><input type="checkbox" value="${m.id}"${chosen.has(m.id) ? ' checked' : ''}><span><b>${m.id}</b> ${esc(m.title)}</span></label>`).join('')}</fieldset>`;
        }).join('')}</div>
        <h2 class="h-sm">Number of questions</h2>
        ${seg('n', [10, 15, 20, 30], n, (v) => v)}
        <h2 class="h-sm">Time limit</h2>
        ${seg('per', [0, 2, 3, 4], per, (v) => (v ? `${v} min / question` : 'No timer'))}
        <p class="muted small pool-note"></p>
        <div class="cta-row"><button type="button" class="btn primary lg start">${live ? 'Start a new exam' : 'Start exam'} →</button></div>
      </main>`;

    const $ = (s) => app.querySelector(s);
    const pool = () => [...app.querySelectorAll('.pick input:checked')].flatMap((c) => M.sections[c.value].questions.filter(isGradable).map((q) => ({ s: c.value, q: q.id })));
    const state = { n, per };
    const note = () => { const p = pool().length; $('.pool-note').textContent = p ? `${p} questions available · the exam takes ${Math.min(state.n, p)}${state.per ? ` · ${Math.min(state.n, p) * state.per} minutes` : ''}` : 'Pick at least one section.'; $('.start').disabled = !p; };
    app.querySelectorAll('.seg').forEach((sg) => sg.addEventListener('click', (e) => {
      const b = e.target.closest('.seg-btn'); if (!b) return;
      state[sg.dataset.name] = Number(b.dataset.v);
      sg.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('on', x === b));
      note();
    }));
    app.querySelector('.sec-picks').addEventListener('change', note);
    app.querySelectorAll('.pick-group').forEach((g) => {
      g.querySelector('.pick-all').addEventListener('click', () => { g.querySelectorAll('input').forEach((c) => { c.checked = true; }); note(); });
      g.querySelector('.pick-none').addEventListener('click', () => { g.querySelectorAll('input').forEach((c) => { c.checked = false; }); note(); });
    });
    const disc = $('.discard');
    if (disc) disc.addEventListener('click', () => {
      if (disc.dataset.sure !== '1') { disc.dataset.sure = '1'; disc.textContent = 'Tap again to discard'; return; }
      clearExamPads(); delete Store.data.exam; Store.save(); renderExamSetup();
    });
    $('.start').addEventListener('click', () => {
      const p = pool();
      for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
      const items = p.slice(0, state.n);
      clearExamPads();
      Store.data.examPrefs = { sections: [...app.querySelectorAll('.pick input:checked')].map((c) => c.value), n: state.n, per: state.per };
      Store.data.exam = { id: Date.now().toString(36), items, answers: {}, at: 0, startedAt: Date.now(), endsAt: state.per ? Date.now() + items.length * state.per * 60000 : 0, finished: false };
      Store.save();
      location.hash = '#/exam/q/1';
    });
    note();
  }

  function clearExamPads() {
    try { Object.keys(localStorage).filter((k) => k.startsWith('m201.pad.exam.')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
  }

  function finishExam() {
    const ex = Store.data.exam;
    if (!ex || ex.finished) return;
    ex.graded = ex.items.map((it, n) => {
      const found = examItem(ex, n);
      if (!found) return { ok: false, parts: [] };
      const parts = found.q.parts.map((p, pi) => {
        const vals = (ex.answers[n] || {})[pi];
        if (!vals || vals.every((v) => v == null || v === '')) return null;
        try { return !!window.Checkers.check(p.answer, vals).ok; } catch (e) { return false; }
      });
      return { ok: parts.every((x) => x === true), parts };
    });
    ex.finished = true;
    ex.finishedAt = Date.now();
    Store.save();
  }

  function renderExamQuestion(n) {
    const ex = Store.data.exam;
    if (!ex || ex.finished) { location.hash = ex ? '#/exam/results' : '#/exam'; return; }
    if (ex.endsAt && examLeft(ex) <= 0) { finishExam(); location.hash = '#/exam/results'; return; }
    n = Math.min(ex.items.length - 1, Math.max(0, n));
    ex.at = n;
    const found = examItem(ex, n);
    if (!found) { finishExam(); location.hash = '#/exam/results'; return; }
    const { sec, q } = found;
    const total = ex.items.length;
    const answered = (k) => { const a = ex.answers[k]; return a && Object.values(a).some((v) => v && v.some((x) => x != null && x !== '')); };
    const autoParts = q.parts.map((p, i) => i);

    app.innerHTML = `${topbar('<a href="#/exam">Exam mix</a>')}
      <div class="qprogress">
        <div class="qprog-top">
          <span>Question <b>${n + 1}</b> of ${total}</span>
          <span class="qprog-right"><span class="qtimer exam-clock"></span><button type="button" class="btn small ghost finish">Finish exam</button></span>
        </div>
        <div class="dots">${ex.items.map((it, k) => `<a href="#/exam/q/${k + 1}" class="dot${answered(k) ? ' d-answered' : ''}${k === n ? ' cur' : ''}" aria-label="Question ${k + 1}"></a>`).join('')}</div>
      </div>
      <main class="page qpage">
        <article class="card qcard">
          <div class="qmeta"><span class="tag">${sec.id} · ${esc(q.label)}</span><span class="topic">${esc(q.topic)}</span></div>
          ${q.instr ? `<p class="instr">${q.instr}</p>` : ''}
          <div class="statement">${q.statement}</div>
          ${q.figure ? '<div class="figure" data-fig="q"></div>' : ''}
          ${q.figures ? figGrid(q.figures, 'q') : ''}
          ${q.figCaption ? `<p class="figcap">${q.figCaption}</p>` : ''}
        </article>
        <section class="card padcard"><div class="card-h"><h3>Your work</h3><span class="muted small">Saved automatically</span></div><div class="padmount"></div></section>
        <section class="card anscard">
          <div class="card-h"><h3>Your answer</h3><span class="muted small">Graded when you finish</span></div>
          <div class="parts">${q.parts.map((p, i) => `
            <div class="part" data-pi="${i}">${p.label ? `<div class="plabel">${p.label}</div>` : ''}
              <div class="pbody">${p.prompt ? `<div class="pprompt">${p.prompt}</div>` : ''}<div class="pinput"></div></div></div>`).join('')}</div>
        </section>
        <nav class="qnav">
          ${n > 0 ? `<a class="btn ghost" href="#/exam/q/${n}">← Previous</a>` : '<span></span>'}
          ${n < total - 1 ? `<a class="btn primary" href="#/exam/q/${n + 2}">Next question →</a>` : '<button type="button" class="btn primary finish">Finish exam →</button>'}
        </nav>
      </main>`;

    const pad = new window.WritingPad(app.querySelector('.padmount'), {
      key: examPadKey(ex, n),
      headHTML: `<div class="pad-q"><span class="tag">${sec.id} · ${esc(q.label)}</span>${q.instr ? `<span class="instr">${q.instr}</span>` : ''}<div class="statement">${q.statement}</div></div>`,
    });
    typeset(app);
    if (q.figure) renderFigure(app.querySelector('[data-fig="q"]'), q.figure);
    if (q.figures) renderFigGrid(app, q.figures, 'q');

    const clockEl = app.querySelector('.exam-clock');
    const tick = () => {
      if (!ex.endsAt) { clockEl.textContent = '⏱ ' + fmtTime(Date.now() - ex.startedAt); return; }
      const left = examLeft(ex);
      clockEl.textContent = '⏳ ' + clock(left) + ' left';
      clockEl.classList.toggle('low', left < 60000);
      if (left <= 0) { finishExam(); location.hash = '#/exam/results'; }
    };
    tick();
    const timer = setInterval(tick, 1000);
    let saveSoon = 0;
    flushHook = () => { pad.flushSave(); Store.save(); };
    cleanup = () => { flushHook = null; clearInterval(timer); clearTimeout(saveSoon); Store.save(); pad.destroy(); };

    mathReady().then((ml) => {
      if (!app.contains(clockEl)) return;
      autoParts.forEach((i) => {
        const holder = app.querySelector(`.part[data-pi="${i}"] .pinput`);
        const ctl = buildInput(q.parts[i], holder, ml, () => {
          ex.answers[n] = ex.answers[n] || {};
          ex.answers[n][i] = ctl.get();
          app.querySelectorAll('.dot')[n].classList.toggle('d-answered', answered(n));
          clearTimeout(saveSoon);
          saveSoon = setTimeout(() => Store.save(), 400);
        }, `${sec.id}:${q.id}:${i}`);
        ctl.set((ex.answers[n] || {})[i]);
        typeset(holder);
      });
    });

    app.querySelectorAll('.finish').forEach((b) => b.addEventListener('click', () => {
      const missing = ex.items.length - ex.items.filter((it, k) => answered(k)).length;
      if (missing && b.dataset.sure !== '1') {
        b.dataset.sure = '1';
        b.textContent = `${missing} unanswered — tap again to finish`;
        return;
      }
      finishExam();
      location.hash = '#/exam/results';
    }));
  }

  function renderExamResults() {
    const ex = Store.data.exam;
    if (!ex) { location.hash = '#/exam'; return; }
    if (!ex.finished) { location.hash = `#/exam/q/${(ex.at || 0) + 1}`; return; }
    const total = ex.items.length;
    const right = ex.graded.filter((g) => g.ok).length;
    const pct = Math.round((right / total) * 100);
    const used = (ex.finishedAt || Date.now()) - ex.startedAt;
    const rows = ex.items.map((it, n) => {
      const found = examItem(ex, n);
      if (!found) return '';
      const { sec, q } = found;
      const g = ex.graded[n];
      const blank = g.parts.every((x) => x === null);
      return `<li class="exr ${g.ok ? 'exr-ok' : 'exr-bad'}">
        <details>
          <summary><span class="qi">${n + 1}</span><span class="ql">${sec.id} · ${esc(q.label)}</span><span class="qt">${esc(q.topic)}</span><span class="badge ${g.ok ? 'b-first' : 'b-missed'}">${g.ok ? 'Correct' : blank ? 'Blank' : 'Wrong'}</span></summary>
          <div class="exr-body">
            <div class="statement">${q.statement}</div>
            <div class="ansbox"><div class="ansbox-t">Correct answer</div>${q.parts.map((p, pi) => `<div class="ans-row">${p.label ? `<span class="plabel sm">${p.label}</span>` : ''}<div>${answerDisplay(p.answer)}</div>${g.parts[pi] === true ? '<span class="badge b-first">✓</span>' : `<span class="badge b-missed">${g.parts[pi] === null ? 'blank' : '✗'}</span>`}</div>`).join('')}</div>
            <ol class="steps">${q.solution.steps.map((s, i) => `<li><div class="stepn">${i + 1}</div><div class="stepb">${s}</div></li>`).join('')}</ol>
          </div>
        </details>
      </li>`;
    }).join('');

    app.innerHTML = `${topbar('<a href="#/exam">Exam mix</a>')}
      <main class="page results">
        <a class="backlink" href="#/">← All sections</a>
        <section class="card res-hero">
          <div class="res-ring">${ring(pct, 132)}<div class="res-ring-t"><b>${pct}%</b><span>${right} / ${total}</span></div></div>
          <div class="res-main">
            <div class="eyebrow">Exam mix</div>
            <h1>${pct >= 90 ? 'Excellent — ready for the final!' : pct >= 70 ? 'Good work — review the misses below.' : pct >= 50 ? 'Getting there — study the solutions below.' : 'Keep practising — start with the questions you missed.'}</h1>
            <div class="stats">
              <div class="stat s-first"><b>${right}</b><span>Correct</span></div>
              <div class="stat s-missed"><b>${total - right}</b><span>Wrong or blank</span></div>
              <div class="stat"><b>${fmtTime(used)}</b><span>Time used</span></div>
            </div>
            <p class="muted small">Tap a question to see its correct answer and worked solution.</p>
          </div>
        </section>
        <ol class="qlist exam-review">${rows}</ol>
        <div class="cta-row">
          <a class="btn primary lg" href="#/exam">New exam →</a>
          <a class="btn ghost" href="#/">All sections</a>
        </div>
      </main>`;
    app.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', () => { if (d.open && !d.dataset.done) { d.dataset.done = '1'; typeset(d); } }, { once: false }));
  }

  /* ---------- boot ---------- */
  Store.load();
  applyTheme();
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', () => flushHook && flushHook());
  document.addEventListener('visibilitychange', () => { if (document.hidden && flushHook) flushHook(); });
  mathReady().then((ml) => {
    const kb = ml && window.mathVirtualKeyboard;
    if (kb && kb.addEventListener) {
      kb.addEventListener('geometrychange', () => {
        document.body.style.paddingBottom = (kb.visible ? kb.boundingRect.height : 0) + 'px';
      });
    }
  });
  route();
})();

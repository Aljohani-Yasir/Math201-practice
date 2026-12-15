/* Turns the typed-answer parts of the Major 2 sections into multiple choice.
   data/mcq-major2.js gives, for M201.mcqMajor2[section][`${questionId}:${partIndex}`]:
   - an array of wrong choices (LaTeX), with the stored `display` as the right choice, or
   - { d: [wrong choices], c: right choice (default: display), p: new prompt ('' drops it),
       pre / suf: what goes before / after the answer box (default: the typed part's prefix / suffix),
       text: true when the choices are HTML with inline math, v: false to skip the checker test }.
   'DNE' as a choice means "Does not exist".
   The original answer spec is kept as `verify`, so test.html can confirm that only the
   right choice passes the original checker. Load after the data files, before app.js. */
(function () {
  const M = window.M201;
  const map = M.mcqMajor2 || {};
  const VERIFY = new Set(['number', 'expr', 'equation', 'plane', 'symmetric', 'line', 'point', 'vector', 'region', 'interval']);
  const DNE = '\\text{Does not exist}';
  Object.keys(map).forEach((sid) => {
    const sec = M.sections[sid];
    if (!sec) return;
    sec.questions.forEach((q) => q.parts.forEach((p, i) => {
      let m = map[sid][`${q.id}:${i}`];
      if (!m) return;
      if (Array.isArray(m)) m = { d: m };
      const orig = p.answer;
      const right = m.c != null ? m.c : orig.dne ? 'DNE' : orig.display;
      p.answer = {
        type: 'mcq',
        choices: [right].concat(m.d).map((c) => (c === 'DNE' ? DNE : c)),
        text: !!m.text,
        verify: m.v === false || !VERIFY.has(orig.type) ? null : orig,
        from: orig.type,
      };
      // Show what is being asked for, e.g. "∂z/∂x = [?]" (the typed version used this as the box label).
      const pre = m.pre !== undefined ? m.pre : orig.prefix;
      const suf = m.suf !== undefined ? m.suf : orig.unit === 'deg' ? '' : orig.suffix;
      const base = m.p !== undefined ? m.p : p.prompt || '';
      const box = pre ? `\\(${pre}\\ \\boxed{\\;?\\;}${suf ? '\\ ' + suf : ''}\\)` : '';
      p.prompt = [base, box].filter(Boolean).join(' ');
    }));
  });
})();

/* Answer checkers. Each takes an answer spec (from the data files) and the
   student's raw input(s) and returns { ok, msg }. Input that cannot be read
   throws a UserError so it does not use up an attempt. */
(function (global) {
  'use strict';
  const MP = global.MathParse;

  class UserError extends Error {}

  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const norm = (a) => Math.sqrt(dot(a, a));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  /* True when two vectors (any length) are nonzero multiples of each other,
     i.e. the sine of the angle between them is ~0 (allows rounded decimals). */
  function parallel(a, b, tol = 2e-3) {
    const na = norm(a), nb = norm(b);
    if (na < 1e-12 || nb < 1e-12) return false;
    const c = Math.min(1, Math.abs(dot(a, b)) / (na * nb));
    return Math.sqrt(1 - c * c) <= tol;
  }
  function near(a, b, tol) {
    return Math.abs(a - b) <= (tol != null ? tol : Math.max(1e-6, 1e-6 * Math.abs(b)));
  }
  const numTol = (ref) => Math.max(0.01, 0.003 * Math.abs(ref));
  const onLine = (q, p, d) => norm(cross(sub(q, p), d)) <= 2e-3 * norm(d) * Math.max(1, norm(sub(q, p)));

  function parseOrThrow(fn) {
    try { return fn(); } catch (e) {
      if (e instanceof MP.ParseError) throw new UserError(e.message);
      throw e;
    }
  }

  function evalNumber(latex) {
    const r = parseOrThrow(() => MP.parse(latex));
    if (r.dne) return { dne: true };
    if (r.vars.size) throw new UserError('This answer should be a number, but it contains ' + [...r.vars].join(', ') + '.');
    const v = parseOrThrow(() => MP.evaluate(r.node, {}));
    if (!isFinite(v)) throw new UserError('That expression is undefined.');
    return { v, hasDeg: r.hasDeg };
  }

  function evalTriple(vals) {
    return vals.map((s) => {
      const r = evalNumber(s);
      if (r.dne) throw new UserError('Each box needs a number.');
      return r.v;
    });
  }

  /* Reads three expressions x(t), y(t), z(t) as a point plus a direction. */
  function readParametric(vals) {
    const parsed = vals.map((s) => parseOrThrow(() => MP.parse(s)));
    const params = new Set();
    parsed.forEach((r) => r.vars.forEach((v) => params.add(v)));
    if (params.size > 1) throw new UserError('Use one parameter (such as t) in all three equations — found ' + [...params].join(', ') + '.');
    if (!params.size) return { degenerate: true };
    const t = [...params][0];
    const at = (s) => parsed.map((r) => parseOrThrow(() => MP.evaluate(r.node, { [t]: s })));
    const p0 = at(0), p1 = at(1), d = sub(p1, p0);
    for (const s of [2, -1.7, 3.3]) {
      const ps = at(s);
      if (ps.some((v, i) => !near(v, p0[i] + s * d[i], 1e-6 * (1 + Math.abs(v))))) {
        throw new UserError('Each equation should be linear in ' + t + ' (for example  x = 2 − 3' + t + ').');
      }
    }
    if (norm(d) < 1e-12) return { degenerate: true };
    return { p: p0, d };
  }

  function compareLines(stu, spec) {
    if (stu.degenerate) return { ok: false, msg: 'Your equations describe a single point, not a line.' };
    const dirOk = parallel(stu.d, spec.d);
    const ptOk = onLine(stu.p, spec.p, spec.d);
    if (dirOk && ptOk) return { ok: true };
    if (dirOk) return { ok: false, msg: 'The direction is right, but your line does not pass through the required point.' };
    if (ptOk) return { ok: false, msg: 'Your line passes through a correct point, but its direction is wrong.' };
    return { ok: false, msg: 'Both the point and the direction need another look.' };
  }

  /* Random sample point for the given variables (defaults to a safe positive range). */
  function samplePoint(vars, domain, fallback) {
    const env = {};
    vars.forEach((v) => {
      const d = (domain && domain[v]) || fallback;
      env[v] = d[0] + (d[1] - d[0]) * Math.random();
    });
    return env;
  }
  function checkVars(found, allowed) {
    for (const v of found) {
      if (!allowed.includes(v)) throw new UserError('Use only ' + allowed.join(', ') + ' in this answer (found ' + v + ').');
    }
  }

  /* ---------- inequalities (domains) and intervals (ranges) ---------- */
  function normalizeRelations(s) {
    return String(s || '')
      .replace(/\\(left|right|mleft|mright)(?![a-zA-Z])/g, '')
      .replace(/\\(leqslant|leq|le)(?![a-zA-Z])/g, '≤').replace(/\\(geqslant|geq|ge)(?![a-zA-Z])/g, '≥')
      .replace(/\\lt(?![a-zA-Z])/g, '<').replace(/\\gt(?![a-zA-Z])/g, '>').replace(/\\(neq|ne)(?![a-zA-Z])/g, '≠')
      .replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/!=/g, '≠');
  }
  /* Splits "a ≤ b < c" into pieces and relation symbols. */
  function splitChain(s) {
    const parts = s.split(/([≤≥<>≠=])/);
    const pieces = [], rels = [];
    parts.forEach((p, i) => (i % 2 ? rels.push(p) : pieces.push(p)));
    if (pieces.some((p) => !p.trim())) throw new UserError('Each inequality needs something on both sides.');
    return { pieces, rels };
  }
  function holds(a, rel, b) {
    const eps = 1e-9 * (1 + Math.abs(a) + Math.abs(b));
    switch (rel) {
      case '≤': return a <= b + eps;
      case '<': return a < b - eps;
      case '≥': return a >= b - eps;
      case '>': return a > b + eps;
      case '≠': return Math.abs(a - b) > eps;
      case '=': return Math.abs(a - b) <= eps;
    }
    return false;
  }
  const ALL_REALS = /\\mathbb\{R\}|ℝ|all\s*real|entire|whole/i;

  /* A set of points described by inequalities, e.g. "xy > 6" or "-1 ≤ x+y ≤ 1, x ≠ 0". */
  function readRegion(latex, vars) {
    let s = normalizeRelations(latex);
    if (ALL_REALS.test(s)) return () => true;
    s = s.replace(/^\s*(\\\{|\\lbrace)/, '').replace(/(\\\}|\\rbrace)\s*$/, '');
    s = s.replace(/^\s*\(\s*x\s*,\s*y\s*(,\s*z\s*)?\)\s*(:|\\mid|\||\\colon)/, '');
    const conds = s.split(/,|\\text\{\s*and\s*\}|\\land|\\wedge|\\text\{\s*,\s*\}/).filter((c) => c.trim());
    if (!conds.length) throw new UserError('Type an inequality, for example  x^2 + y^2 ≤ 4.');
    const compiled = conds.map((c) => {
      const { pieces, rels } = splitChain(c);
      if (!rels.length) throw new UserError('Use ≤, ≥, <, > or ≠ to describe the region.');
      const nodes = pieces.map((p) => parseOrThrow(() => MP.parse(p)));
      nodes.forEach((n) => checkVars(n.vars, vars));
      return { nodes, rels };
    });
    return (env) => compiled.every(({ nodes, rels }) => {
      let vals;
      try { vals = nodes.map((n) => MP.evaluate(n.node, env)); } catch (e) { return false; }
      if (vals.some((v) => !isFinite(v))) return false;
      return rels.every((r, i) => holds(vals[i], r, vals[i + 1]));
    });
  }

  function evalEnd(s) {
    const t = s.trim();
    if (/\\infty|∞|infty/.test(t)) return /^\s*-/.test(t) ? -Infinity : Infinity;
    return evalNumber(t).v;
  }
  /* Reads "[0, \infty)", "0 ≤ z ≤ \pi", "z > 0" or "\mathbb{R}" as an interval. */
  function readInterval(latex) {
    let s = normalizeRelations(latex).replace(/\\lbrack/g, '[').replace(/\\rbrack/g, ']')
      .replace(/\\lparen/g, '(').replace(/\\rparen/g, ')').trim();
    if (ALL_REALS.test(s)) return { lo: -Infinity, hi: Infinity, lc: false, hc: false };
    const m = /^([[(])(.*),(.*)([\])])$/.exec(s);
    if (m) return { lo: evalEnd(m[2]), hi: evalEnd(m[3]), lc: m[1] === '[', hc: m[4] === ']' };
    const { pieces, rels } = splitChain(s);
    if (!rels.length) throw new UserError('Write an interval such as [0, ∞) or an inequality such as 0 ≤ z ≤ 3.');
    const iv = { lo: -Infinity, hi: Infinity, lc: false, hc: false };
    const isVar = pieces.map((p) => /^\s*[a-zA-Z]\s*$/.test(p) || /^\s*f\s*\(\s*x\s*,\s*y\s*\)\s*$/.test(p));
    if (isVar.filter(Boolean).length !== 1) throw new UserError('Put the output variable (such as z) in the middle, e.g. 0 ≤ z ≤ 3.');
    rels.forEach((r, i) => {
      const varLeft = isVar[i], varRight = isVar[i + 1];
      if (!varLeft && !varRight) return;
      const v = evalEnd(varLeft ? pieces[i + 1] : pieces[i]);
      const upper = (varLeft && (r === '≤' || r === '<')) || (varRight && (r === '≥' || r === '>'));
      const strict = r === '<' || r === '>';
      if (r === '≠' || r === '=') throw new UserError('Use ≤, ≥, < or > for a range.');
      if (upper) { iv.hi = v; iv.hc = !strict; } else { iv.lo = v; iv.lc = !strict; }
    });
    return iv;
  }

  const checkers = {
    region(spec, vals) {
      const vars = spec.vars || ['x', 'y'];
      const stu = readRegion(vals[0], vars);
      const box = spec.box || vars.map(() => [-6, 6]);
      const at = (pt) => { const env = {}; vars.forEach((v, k) => { env[v] = pt[k]; }); return env; };
      for (const e of spec.edge || []) {
        if (stu(at(e)) !== e[vars.length]) return { ok: false, msg: 'Check the boundary: should it be included (≤) or excluded (<)?' };
      }
      for (let i = 0; i < 1500; i++) {
        const pt = box.map((r) => r[0] + (r[1] - r[0]) * Math.random());
        if (stu(at(pt)) !== spec.inside(...pt)) return { ok: false };
      }
      return { ok: true };
    },

    interval(spec, vals) {
      const iv = readInterval(vals[0]);
      const same = (a, b) => (a === b) || (isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)));
      if (!same(iv.lo, spec.lo) || !same(iv.hi, spec.hi)) return { ok: false };
      if ((isFinite(spec.lo) && iv.lc !== spec.lc) || (isFinite(spec.hi) && iv.hc !== spec.hc)) {
        return { ok: false, msg: 'Right endpoints, but check which endpoints are included.' };
      }
      return { ok: true };
    },

    /* An expression in the given variables, e.g. a partial derivative. Any equivalent form passes. */
    expr(spec, vals) {
      const r = parseOrThrow(() => MP.parse(vals[0]));
      if (r.dne) return { ok: false };
      checkVars(r.vars, spec.vars);
      let used = 0;
      for (let i = 0; i < 80 && used < 8; i++) {
        const env = samplePoint(spec.vars, spec.domain, [0.3, 2.2]);
        const ref = spec.f(env);
        if (!isFinite(ref)) continue;
        const s = parseOrThrow(() => MP.evaluate(r.node, env));
        if (!isFinite(s)) continue;
        if (Math.abs(s - ref) > 1e-5 * Math.max(1, Math.abs(ref))) return { ok: false };
        used++;
      }
      return { ok: used >= 4 };
    },

    /* A total differential: one coefficient per differential, e.g. dz = [..]dx + [..]dy. */
    differential(spec, vals) {
      const dvars = spec.dvars || spec.vars;
      const bad = [];
      spec.fs.forEach((f, k) => {
        if (!checkers.expr({ vars: spec.vars, f, domain: spec.domain }, [vals[k]]).ok) bad.push('d' + dvars[k]);
      });
      return bad.length ? { ok: false, msg: 'Check the coefficient of ' + bad.join(' and ') + '.' } : { ok: true };
    },

    /* An equation (e.g. of a surface) that may be rearranged or multiplied by any nonzero constant. */
    equation(spec, vals) {
      const sides = parseOrThrow(() => MP.parseEquation(vals[0]));
      if (sides.length !== 2) throw new UserError('Write one equation with a single equals sign.');
      const vars = spec.vars || ['x', 'y', 'z'];
      sides.forEach((s) => checkVars(s.vars, vars));
      let ratio = null, used = 0;
      for (let i = 0; i < 80 && used < 8; i++) {
        const env = samplePoint(vars, spec.domain, [-3, 3]);
        const g = spec.F(env);
        if (!isFinite(g) || Math.abs(g) < 1e-3) continue;
        const f = parseOrThrow(() => MP.evaluate(sides[0].node, env) - MP.evaluate(sides[1].node, env));
        if (!isFinite(f)) continue;
        const r = f / g;
        if (ratio === null) {
          if (Math.abs(r) < 1e-9) return { ok: false };
          ratio = r;
        } else if (Math.abs(r - ratio) > 1e-6 * Math.max(1, Math.abs(ratio))) return { ok: false };
        used++;
      }
      return { ok: used >= 4 };
    },

    /* Multiple choice: the data lists the right answer first. */
    mcq(spec, vals) {
      if (vals[0] == null) throw new UserError('Choose one option.');
      return { ok: Number(vals[0]) === 0 };
    },

    choice(spec, vals) {
      if (vals[0] == null) throw new UserError('Choose one option.');
      return { ok: Number(vals[0]) === spec.correct };
    },

    number(spec, vals) {
      const r = evalNumber(vals[0]);
      if (spec.dne) return { ok: !!r.dne, msg: r.dne ? '' : 'Check again whether this limit exists.' };
      if (r.dne) return { ok: false, msg: 'This limit does exist.' };
      const ref = spec.value;
      if (spec.unit === 'deg') {
        if (near(r.v, ref, numTol(ref))) return { ok: true };
        if (!r.hasDeg && near(r.v, (ref * Math.PI) / 180, 0.005)) return { ok: true, msg: 'Correct (in radians).' };
        return { ok: false };
      }
      return { ok: near(r.v, ref, spec.tol != null ? spec.tol : numTol(ref)) };
    },

    vector(spec, vals) {
      const v = evalTriple(vals);
      if (spec.mode === 'parallel' || spec.mode === 'unit' || spec.mode === 'direction') {
        if (norm(v) < 1e-12) return { ok: false, msg: 'The zero vector has no direction.' };
        if (!parallel(v, spec.value)) return { ok: false };
        if (spec.mode === 'direction' && dot(v, spec.value) < 0) return { ok: false, msg: 'That points the opposite way.' };
        if (spec.mode === 'unit' && Math.abs(norm(v) - 1) > 0.005) {
          return { ok: false, msg: 'Right direction, but this is not a unit vector — divide by its length.' };
        }
        return { ok: true };
      }
      return { ok: v.every((x, i) => near(x, spec.value[i], numTol(spec.value[i]))) };
    },

    point(spec, vals) {
      const q = evalTriple(vals);
      if (spec.mode === 'onLine') {
        const ok = onLine(q, spec.line.p, spec.line.d);
        return { ok, msg: ok ? '' : 'That point is not on the line.' };
      }
      return { ok: q.every((x, i) => near(x, spec.value[i], numTol(spec.value[i]))) };
    },

    line(spec, vals) {
      return compareLines(readParametric(vals), spec);
    },

    symmetric(spec, vals) {
      const sides = parseOrThrow(() => MP.parseEquation(vals[0]));
      if (sides.length < 3) throw new UserError('Write all three parts:  (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.');
      const found = {};
      for (const side of sides) {
        const vs = [...side.vars];
        if (vs.length !== 1 || !'xyz'.includes(vs[0])) throw new UserError('Each part should contain exactly one of x, y, z.');
        const v = vs[0];
        if (found[v]) throw new UserError(v + ' appears in more than one part.');
        const g = (s) => parseOrThrow(() => MP.evaluate(side.node, { [v]: s }));
        const c0 = g(0), slope = g(1) - c0;
        if (Math.abs(slope) < 1e-12 || !near(g(2.5), c0 + 2.5 * slope, 1e-6 * (1 + Math.abs(c0)))) {
          throw new UserError('Each part should look like (' + v + ' − number)/number.');
        }
        found[v] = { a: 1 / slope, v0: -c0 / slope };
      }
      if (!found.x || !found.y || !found.z) throw new UserError('Use x, y and z — one in each part.');
      return compareLines({ p: [found.x.v0, found.y.v0, found.z.v0], d: [found.x.a, found.y.a, found.z.a] }, spec);
    },

    plane(spec, vals) {
      const sides = parseOrThrow(() => MP.parseEquation(vals[0]));
      if (sides.length !== 2) throw new UserError('Write one equation, for example  2x − y + 3z = 4.');
      for (const s of sides) {
        for (const v of s.vars) if (!'xyz'.includes(v)) throw new UserError('A plane equation can only use x, y and z (found ' + v + ').');
      }
      const F = (x, y, z) => parseOrThrow(() => MP.evaluate(sides[0].node, { x, y, z }) - MP.evaluate(sides[1].node, { x, y, z }));
      const f0 = F(0, 0, 0);
      const n = [F(1, 0, 0) - f0, F(0, 1, 0) - f0, F(0, 0, 1) - f0];
      for (const [x, y, z] of [[1.3, -2.1, 0.7], [-3.2, 0.4, 2.9]]) {
        if (!near(F(x, y, z), f0 + n[0] * x + n[1] * y + n[2] * z, 1e-6 * (1 + Math.abs(f0)))) {
          return { ok: false, msg: 'That equation is not linear, so it is not a plane.' };
        }
      }
      if (norm(n) < 1e-12) return { ok: false, msg: 'That equation has no x, y or z terms.' };
      const [A, B, C, D] = spec.coef;
      if (parallel([n[0], n[1], n[2], -f0], [A, B, C, D])) return { ok: true };
      if (parallel(n, [A, B, C])) return { ok: false, msg: 'Right normal vector, but the constant is off — the plane is in the wrong position.' };
      return { ok: false };
    },
  };

  /* Students often type the label too ("D = 4.49", "f_x = 2x", "θ ≈ 55.5"):
     for value answers, grade what comes after the last = or ≈. */
  const VALUE_TYPES = new Set(['number', 'expr', 'vector', 'point', 'line', 'differential']);
  function stripLabel(v) {
    if (typeof v !== 'string') return v;
    const pieces = v.split(/=|\\approx(?![a-zA-Z])|≈/);
    const last = pieces[pieces.length - 1];
    return pieces.length > 1 && pieces[0].trim() && last.trim() ? last : v;
  }

  function check(spec, vals) {
    const fn = checkers[spec.type];
    if (!fn) throw new Error('Unknown answer type ' + spec.type);
    return fn(spec, VALUE_TYPES.has(spec.type) ? vals.map(stripLabel) : vals);
  }

  global.Checkers = { check, UserError, vec: { sub, dot, norm, cross } };
})(typeof window !== 'undefined' ? window : globalThis);

/* Parses the LaTeX that MathLive produces (or plain typed text) into an
   expression tree that can be evaluated numerically. Used for answer checking. */
(function (global) {
  'use strict';

  const FUNCS = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan,
    sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x), cot: (x) => 1 / Math.tan(x),
    arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
    ln: Math.log, log: Math.log, exp: Math.exp, sqrt: Math.sqrt, abs: Math.abs,
  };
  const INVERSE = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' };
  const GREEK = new Set(['alpha', 'beta', 'gamma', 'delta', 'theta', 'lambda', 'mu', 'phi', 'varphi', 'rho', 'sigma', 'tau', 'omega', 'psi']);
  const CONSTS = { pi: Math.PI, infty: Infinity };
  const WORD_FUNCS = new Set([...Object.keys(FUNCS), 'pi']);

  class ParseError extends Error {}

  function normalize(src) {
    let s = String(src == null ? '' : src);
    if (/\\placeholder/.test(s)) throw new ParseError('Fill in the empty box in your answer.');
    // "DNE" typed as letters or as text means "does not exist".
    if (/^\s*(\\(text|mathrm)\{\s*)?(D\s*N\s*E|does\s*not\s*exist)\s*\}?\s*$/i.test(s)) return '\\DNE';
    s = s.replace(/\\differentialD(?![a-zA-Z])/g, 'd');
    s = s.replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/π/g, '\\pi ').replace(/°/g, '\\degree ');
    s = s.replace(/\\(operatorname|mathrm|mathit|textrm|text|mathbf|boldsymbol)\{([^{}]*)\}/g, (m, cmd, body) => {
      const b = body.trim();
      if (/^(dne|does\s*not\s*exist)$/i.test(b)) return '\\DNE ';
      if (WORD_FUNCS.has(b)) return '\\' + b + ' ';
      return ' ' + b + ' ';
    });
    s = s.replace(/\\(left|right|mleft|mright|bigl|bigr|Bigl|Bigr|big|Big)(?![a-zA-Z])/g, '');
    s = s.replace(/\\(dfrac|tfrac|cfrac)(?![a-zA-Z])/g, '\\frac');
    // LaTeX shorthand without braces: \frac14 means \frac{1}{4}, \sqrt2 means \sqrt{2}.
    s = s.replace(/\\frac\s*([0-9a-zA-Z])\s*([0-9a-zA-Z])/g, '\\frac{$1}{$2}');
    s = s.replace(/\\sqrt\s*([0-9])/g, '\\sqrt{$1}');
    s = s.replace(/\\(cdot|times|ast)(?![a-zA-Z])/g, '*').replace(/\\div(?![a-zA-Z])/g, '/');
    s = s.replace(/\\(quad|qquad)(?![a-zA-Z])/g, ' ').replace(/\\[,;:! ]/g, ' ').replace(/~/g, ' ');
    s = s.replace(/\\lbrack(?![a-zA-Z])/g, '[').replace(/\\rbrack(?![a-zA-Z])/g, ']');
    s = s.replace(/\\(vert|lvert|rvert|mid)(?![a-zA-Z])/g, '|');
    s = s.replace(/\\exponentialE(?![a-zA-Z])/g, 'e');
    s = s.replace(/\^\s*\{\s*\\circ\s*\}|\^\s*\\circ(?![a-zA-Z])/g, '\\degree ');
    // Plain typed words such as "sqrt" or "sin" become commands.
    s = s.replace(/(\\?)([a-zA-Z]+)/g, (m, bs, word) => (!bs && WORD_FUNCS.has(word) ? '\\' + word + ' ' : m));
    return s;
  }

  function tokenize(s) {
    const toks = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        let j = i;
        const prev = toks[toks.length - 1];
        // LaTeX: an unbraced exponent is one character, so x^23 means x^2·3.
        if (prev && prev.t === 'op' && prev.v === '^') j = i + 1;
        else while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const txt = s.slice(i, j);
        if (!/^(\d+\.?\d*|\.\d+)$/.test(txt)) throw new ParseError('"' + txt + '" is not a valid number.');
        toks.push({ t: 'num', v: parseFloat(txt) });
        i = j;
        continue;
      }
      if (c === '\\') {
        let j = i + 1;
        while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
        let name = s.slice(i + 1, j);
        if (!name) { name = s[j] || ''; j++; }
        i = j;
        if (name === '{') { toks.push({ t: 'open', v: '(' }); continue; }
        if (name === '}') { toks.push({ t: 'close', v: ')' }); continue; }
        if (name === 'frac' || name === 'sqrt') { toks.push({ t: 'cmd', v: name }); continue; }
        if (FUNCS[name]) { toks.push({ t: 'fn', v: name }); continue; }
        if (name in CONSTS) { toks.push({ t: 'const', v: name }); continue; }
        if (GREEK.has(name)) { toks.push({ t: 'id', v: name }); continue; }
        if (name === 'degree') { toks.push({ t: 'deg' }); continue; }
        if (name === 'DNE') { toks.push({ t: 'dne' }); continue; }
        throw new ParseError('The symbol \\' + name + ' is not supported in answers.');
      }
      if (/[a-zA-Z]/.test(c)) { toks.push({ t: 'id', v: c }); i++; continue; }
      if ('+-*/^_=,!|'.includes(c)) { toks.push({ t: 'op', v: c }); i++; continue; }
      if ('({['.includes(c)) { toks.push({ t: 'open', v: c }); i++; continue; }
      if (')}]'.includes(c)) { toks.push({ t: 'close', v: c }); i++; continue; }
      throw new ParseError('Unexpected symbol "' + c + '".');
    }
    return toks;
  }

  class Parser {
    constructor(toks) { this.toks = toks; this.i = 0; this.absDepth = 0; this.hasDeg = false; }
    peek() { return this.toks[this.i]; }
    isOp(v) { const t = this.peek(); return !!t && t.t === 'op' && t.v === v; }
    expectClose(open) {
      const t = this.peek();
      if (!t || t.t !== 'close') throw new ParseError('A closing bracket is missing.');
      // LaTeX braces must pair with each other; ( and [ may close each other.
      if ((open === '{') !== (t.v === '}')) throw new ParseError('Brackets do not match.');
      this.i++;
    }
    startsPrimary(t) {
      if (!t) return false;
      if (t.t === 'op') return t.v === '|' && this.absDepth === 0;
      return t.t === 'num' || t.t === 'id' || t.t === 'const' || t.t === 'cmd' || t.t === 'fn' || t.t === 'dne' || t.t === 'open';
    }
    parseExpr() {
      let node = this.parseTerm();
      while (this.isOp('+') || this.isOp('-')) {
        const op = this.toks[this.i++].v;
        node = { k: 'bin', op, a: node, b: this.parseTerm() };
      }
      return node;
    }
    parseTerm() {
      let node = this.parseUnary();
      for (;;) {
        if (this.isOp('*') || this.isOp('/')) {
          const op = this.toks[this.i++].v;
          node = { k: 'bin', op, a: node, b: this.parseUnary() };
        } else if (this.startsPrimary(this.peek())) {
          node = { k: 'bin', op: '*', a: node, b: this.parsePower() };
        } else break;
      }
      return node;
    }
    parseUnary() {
      if (this.isOp('-')) { this.i++; return { k: 'neg', a: this.parseUnary() }; }
      if (this.isOp('+')) { this.i++; return this.parseUnary(); }
      return this.parsePower();
    }
    parsePower() {
      let base = this.parsePostfix();
      while (this.isOp('^')) {
        this.i++;
        const ex = this.parseExponent();
        base = ex === 'deg' ? this.degree(base) : { k: 'pow', a: base, b: ex };
      }
      return base;
    }
    degree(node) { this.hasDeg = true; return { k: 'deg', a: node }; }
    parseExponent() {
      const t = this.peek();
      if (!t) throw new ParseError('An exponent is missing.');
      if (t.t === 'deg') { this.i++; return 'deg'; }
      if (t.t === 'open' && t.v === '{') {
        this.i++;
        if (this.peek() && this.peek().t === 'deg') { this.i++; this.expectClose('{'); return 'deg'; }
        const e = this.parseExpr();
        this.expectClose('{');
        return e;
      }
      if (this.isOp('-')) { this.i++; return { k: 'neg', a: this.parseExponent() }; }
      return this.parsePostfix();
    }
    parsePostfix() {
      let node = this.parsePrimary();
      for (;;) {
        const t = this.peek();
        if (t && t.t === 'deg') { this.i++; node = this.degree(node); continue; }
        if (this.isOp('!')) throw new ParseError('Factorials are not needed here.');
        break;
      }
      return node;
    }
    parseGroup() {
      const t = this.peek();
      if (t && t.t === 'open' && t.v === '{') {
        this.i++;
        const e = this.parseExpr();
        this.expectClose('{');
        return e;
      }
      return this.parsePrimary();
    }
    parsePrimary() {
      const t = this.toks[this.i++];
      if (!t) throw new ParseError('Your answer looks incomplete.');
      switch (t.t) {
        case 'num': return { k: 'num', v: t.v };
        case 'const': return { k: 'num', v: CONSTS[t.v] };
        case 'dne': return { k: 'dne' };
        case 'id': {
          let name = t.v;
          if (this.isOp('_')) {
            this.i++;
            const s = this.peek();
            if (s && s.t === 'open' && s.v === '{') {
              this.i++;
              let sub = '';
              while (this.peek() && this.peek().t !== 'close') { const x = this.toks[this.i++]; sub += x.v; }
              this.expectClose('{');
              name += '_' + sub;
            } else if (s) { this.i++; name += '_' + s.v; }
          }
          return { k: 'var', n: name };
        }
        case 'open': {
          const e = this.parseExpr();
          this.expectClose(t.v);
          return e;
        }
        case 'op':
          if (t.v === '|') {
            this.absDepth++;
            const e = this.parseExpr();
            this.absDepth--;
            if (!this.isOp('|')) throw new ParseError('An absolute-value bar is missing.');
            this.i++;
            return { k: 'call', f: 'abs', a: e };
          }
          throw new ParseError('Unexpected "' + t.v + '".');
        case 'cmd':
          if (t.v === 'frac') {
            const a = this.parseGroup();
            const b = this.parseGroup();
            return { k: 'bin', op: '/', a, b };
          }
          if (this.peek() && this.peek().t === 'open' && this.peek().v === '[') {
            this.i++;
            const n = this.parseExpr();
            this.expectClose('[');
            return { k: 'root', n, a: this.parseGroup() };
          }
          return { k: 'call', f: 'sqrt', a: this.parseGroup() };
        case 'fn': return this.parseFunction(t.v);
        default:
          throw new ParseError('Unexpected symbol in your answer.');
      }
    }
    parseFunction(name) {
      let powerAfter = null;
      if (this.isOp('^')) {
        this.i++;
        const ex = this.parseExponent();
        const isMinusOne = ex !== 'deg' && ex.k === 'neg' && ex.a.k === 'num' && ex.a.v === 1;
        if (isMinusOne && INVERSE[name]) name = INVERSE[name];
        else if (ex !== 'deg') powerAfter = ex;
      }
      let arg;
      const t = this.peek();
      if (t && t.t === 'open' && t.v !== '{') {
        arg = this.parsePrimary();
      } else {
        arg = this.parsePower();
        while (this.startsPrimary(this.peek()) && this.peek().t !== 'fn') {
          arg = { k: 'bin', op: '*', a: arg, b: this.parsePower() };
        }
      }
      const call = { k: 'call', f: name, a: arg };
      return powerAfter ? { k: 'pow', a: call, b: powerAfter } : call;
    }
  }

  function parseTokens(toks) {
    if (!toks.length) throw new ParseError('Your answer is empty.');
    const p = new Parser(toks);
    const node = p.parseExpr();
    if (p.i < toks.length) {
      const t = toks[p.i];
      if (t.t === 'close') throw new ParseError('There is an extra closing bracket.');
      if (t.t === 'op' && t.v === ',') throw new ParseError('Use one box per coordinate (no commas).');
      throw new ParseError('Part of your answer could not be read.');
    }
    return { node, hasDeg: p.hasDeg, vars: collectVars(node), dne: node.k === 'dne' };
  }

  function collectVars(node, out = new Set()) {
    if (!node || typeof node !== 'object') return out;
    if (node.k === 'var' && node.n !== 'e') out.add(node.n);
    for (const key of ['a', 'b', 'n']) if (node[key]) collectVars(node[key], out);
    return out;
  }

  function parse(latex) {
    return parseTokens(tokenize(normalize(latex)));
  }

  /* Splits "lhs = mid = rhs" into separately parsed sides. */
  function parseEquation(latex) {
    const toks = tokenize(normalize(latex));
    const sides = [[]];
    for (const t of toks) {
      if (t.t === 'op' && t.v === '=') sides.push([]);
      else sides[sides.length - 1].push(t);
    }
    return sides.map(parseTokens);
  }

  function evaluate(node, env) {
    switch (node.k) {
      case 'num': return node.v;
      case 'var':
        if (env && Object.prototype.hasOwnProperty.call(env, node.n)) return env[node.n];
        if (node.n === 'e') return Math.E;
        throw new ParseError('Unexpected variable "' + node.n + '".');
      case 'neg': return -evaluate(node.a, env);
      case 'deg': return evaluate(node.a, env);
      case 'dne': return NaN;
      case 'bin': {
        const a = evaluate(node.a, env), b = evaluate(node.b, env);
        switch (node.op) {
          case '+': return a + b;
          case '-': return a - b;
          case '*': return a * b;
          case '/': return a / b;
        }
        return NaN;
      }
      case 'pow': {
        const a = evaluate(node.a, env), b = evaluate(node.b, env);
        if (a < 0 && !Number.isInteger(b)) {
          const inv = 1 / b;
          if (Number.isInteger(Math.round(inv)) && Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2) return -Math.pow(-a, b);
        }
        return Math.pow(a, b);
      }
      case 'root': {
        const n = evaluate(node.n, env), a = evaluate(node.a, env);
        if (a < 0 && Math.round(n) % 2) return -Math.pow(-a, 1 / n);
        return Math.pow(a, 1 / n);
      }
      case 'call': return FUNCS[node.f](evaluate(node.a, env));
    }
    throw new ParseError('Could not evaluate your answer.');
  }

  global.MathParse = { parse, parseEquation, evaluate, ParseError };
})(typeof window !== 'undefined' ? window : globalThis);

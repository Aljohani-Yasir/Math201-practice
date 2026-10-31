/* Section 13.2 — Limits and Continuity. */
(function () {
  const T = String.raw;
  const G = (f, o) => Object.assign({ type: 'graph', f, n: 64 }, o);
  const SURF = '#9b5de5', SURF2 = '#d4bdf7';

  const lim = (value, display, tests) => ({ type: 'number', allowDNE: true, prefix: T`L=`, value, display, tests });
  const dne = (extraNo) => ({ type: 'number', allowDNE: true, prefix: T`L=`, dne: true, tests: { ok: ['DNE', T`\text{DNE}`], no: ['0'].concat(extraNo || []) } });
  const why = (i) => ({ type: 'choice', correct: i, options: [
    T`The function grows without bound (\(\pm\infty\)) near the point`,
    'Two different paths give two different results',
    'The function is not defined at the point itself'] });
  const CONT_HINT = T`Type the condition, e.g. \(y\neq 0\) (use the ≠ key or type !=).`;
  const exceptOrigin = (i) => ({ type: 'choice', correct: i, options: ['Continuous everywhere', T`Continuous everywhere except at \((0,0)\)`, 'Continuous nowhere'] });

  window.M201.sections['13.2'] = {
    id: '13.2',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Limits and Continuity',
    ideas: [
      { t: 'Plug in first', b: T`Polynomials, exponentials, sines and cosines, and quotients with nonzero denominators are continuous, so the limit is just the value.` },
      { t: 'Getting 0/0? Simplify', b: T`Factor, cancel, or multiply by a conjugate, then substitute.` },
      { t: 'Two paths ⇒ DNE', b: T`Try \(y=0\), \(x=0\), \(y=mx\), \(y=x^2\), \(x=y^2\). Different results (or unbounded values) ⇒ the limit does not exist. Equal results prove nothing.` },
      { t: 'Polar coordinates at (0, 0)', b: T`Put \(x=r\cos\theta,\ y=r\sin\theta\). If the expression tends to \(L\) as \(r\to0\) for every \(\theta\), the limit is \(L\).` },
      { t: 'Continuity', b: T`\(f\) is continuous at \((a,b)\) when \(\lim f=f(a,b)\). Quotients fail only where the denominator is \(0\).` },
      { t: 'Removable discontinuity', b: T`If the limit exists but \(f(a,b)\) is missing or different, redefine \(f(a,b)\) as the limit.` },
    ],
    questions: [
      {
        id: '10', label: 'Exercise 10', topic: 'Properties of limits',
        instr: T`Find the indicated limit by using \(\displaystyle\lim_{(x,y)\to(a,b)} f(x,y)=4\) and \(\displaystyle\lim_{(x,y)\to(a,b)} g(x,y)=-5\).`,
        statement: T`\[\lim_{(x,y)\to(a,b)}\left[\frac{f(x,y)+g(x,y)}{f(x,y)}\right]\]`,
        parts: [{ answer: lim(-0.25, T`-\tfrac14`, { ok: [T`-\frac{1}{4}`, '-0.25'], no: [T`\frac{1}{4}`, T`-\frac{9}{4}`, 'DNE'] }) }],
        solution: {
          steps: [
            T`Limits of sums and quotients are the sums and quotients of the limits (the denominator's limit is \(4\neq0\)).`,
            T`\[\lim\frac{f+g}{f}=\frac{4+(-5)}{4}=-\frac14\]`,
          ],
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Limit and continuity',
        instr: T`Find the limit and discuss the continuity of the function.`,
        statement: T`\[\lim_{(x,y)\to(0,2)}\frac{x}{y}\]`,
        parts: [
          { label: '(a)', prompt: 'Limit', answer: lim(0, '0', { ok: ['0'], no: [T`\frac{1}{2}`, 'DNE'] }) },
          { label: '(b)', prompt: CONT_HINT, answer: { type: 'region', prefix: T`\text{Continuous for}`, inside: (x, y) => y !== 0, edge: [[1, 0, false], [0, 0, false]], display: T`y\neq0`,
            tests: { ok: [T`y\ne0`, T`\{(x,y):y\ne0\}`], no: [T`x\ne0`, 'y>0'] } } },
        ],
        solution: {
          steps: [
            T`At \((0,2)\) the denominator is \(2\neq0\), so substitute: \(\dfrac{0}{2}=0\).`,
            T`A quotient is continuous wherever its denominator is nonzero: \(f\) is continuous for all \((x,y)\) with \(y\neq0\).`,
          ],
        },
      },
      {
        id: '16', label: 'Exercise 16', topic: 'Limit and continuity',
        instr: T`Find the limit and discuss the continuity of the function.`,
        statement: T`\[\lim_{(x,y)\to(-1,2)}\frac{x+y}{x-y}\]`,
        parts: [
          { label: '(a)', prompt: 'Limit', answer: lim(-1 / 3, T`-\tfrac13`, { ok: [T`-\frac{1}{3}`, '-0.333'], no: [T`\frac{1}{3}`, '-3'] }) },
          { label: '(b)', prompt: CONT_HINT, answer: { type: 'region', prefix: T`\text{Continuous for}`, inside: (x, y) => x !== y, edge: [[1, 1, false], [-2, -2, false]], display: T`x\neq y`,
            tests: { ok: [T`x\ne y`, T`x-y\ne0`], no: [T`x\ne-y`, 'x>y'] } } },
        ],
        solution: {
          steps: [
            T`The denominator at \((-1,2)\) is \(-1-2=-3\neq0\), so substitute: \(\dfrac{-1+2}{-1-2}=-\dfrac13\).`,
            T`The function is continuous wherever \(x-y\neq0\), i.e. for all \(x\neq y\) (everywhere except on the line \(y=x\)).`,
          ],
        },
      },
      {
        id: '22', label: 'Exercise 22', topic: 'Limit and continuity',
        instr: T`Find the limit and discuss the continuity of the function.`,
        statement: T`\[\lim_{(x,y)\to(0,1)}\frac{\arccos(x/y)}{1+xy}\]`,
        parts: [
          { label: '(a)', prompt: 'Limit', answer: lim(Math.PI / 2, T`\tfrac{\pi}{2}`, { ok: [T`\frac{\pi}{2}`, '1.5708'], no: ['0', T`\pi`] }) },
          { label: '(b)', prompt: T`Continuous on the interior of the domain. ${CONT_HINT}`, answer: { type: 'region', prefix: T`\text{Continuous for}`,
            inside: (x, y) => y !== 0 && Math.abs(x / y) < 1 && Math.abs(x * y + 1) > 1e-12,
            edge: [[-0.5, 2, false], [1, 1, false], [0, 0, false], [0, 1, true]], display: T`-1<\tfrac{x}{y}<1,\ \ xy\neq-1`,
            tests: { ok: [T`-1<\frac{x}{y}<1,xy\ne-1`, T`\left|x\right|<\left|y\right|,xy\ne-1`], no: [T`-1\le\frac{x}{y}\le1,xy\ne-1`, T`-1<\frac{x}{y}<1`] } } },
        ],
        solution: {
          steps: [
            T`At \((0,1)\): \(\arccos(0/1)=\arccos0=\tfrac{\pi}{2}\) and \(1+0\cdot1=1\). So the limit is \(\dfrac{\pi/2}{1}=\dfrac{\pi}{2}\).`,
            T`Domain: \(y\neq0\) (for \(x/y\)), \(-1\le\tfrac{x}{y}\le1\) (for \(\arccos\)), and \(xy\neq-1\) (denominator).`,
            T`The function is continuous on the interior of its domain: \(-1<\tfrac{x}{y}<1\) and \(xy\neq-1\).`,
          ],
        },
      },
      {
        id: '28', label: 'Exercise 28', topic: 'Limit that does not exist',
        instr: T`Find the limit (if it exists). If the limit does not exist, explain why.`,
        statement: T`\[\lim_{(x,y)\to(0,0)}\frac{1}{x^2y^2}\]`,
        parts: [
          { label: '(a)', prompt: 'Limit', answer: dne() },
          { label: '(b)', prompt: 'Why?', answer: why(0) },
        ],
        solution: {
          steps: [
            T`As \((x,y)\to(0,0)\), the denominator \(x^2y^2\to0^+\) while the numerator stays \(1\).`,
            T`So \(\dfrac{1}{x^2y^2}\) grows without bound: the limit <b>does not exist</b>.`,
          ],
        },
      },
      {
        id: '30', label: 'Exercise 30', topic: '0/0 — rationalize',
        instr: T`Find the limit (if it exists). If the limit does not exist, explain why.`,
        statement: T`\[\lim_{(x,y)\to(2,1)}\frac{x-y-1}{\sqrt{x-y}-1}\]`,
        parts: [{ prompt: 'Limit', answer: lim(2, '2', { ok: ['2'], no: ['0', 'DNE', '1'] }) }],
        solution: {
          steps: [
            T`Direct substitution gives \(\tfrac{0}{0}\). Multiply by the conjugate \(\sqrt{x-y}+1\): \[\frac{(x-y-1)(\sqrt{x-y}+1)}{(x-y)-1}=\sqrt{x-y}+1\quad(x-y\neq1)\]`,
            T`Now substitute: \(\sqrt{2-1}+1=2\).`,
          ],
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Limit that does not exist',
        instr: T`Find the limit (if it exists). If the limit does not exist, explain why.`,
        statement: T`\[\lim_{(x,y)\to(0,0)}\frac{x+y}{x^2+y}\]`,
        parts: [
          { label: '(a)', prompt: 'Limit', answer: dne(['1']) },
          { label: '(b)', prompt: T`Along the path \(x=0\) (the \(y\)-axis), the function tends to…`, answer: lim(1, '1', { ok: ['1'], no: ['0', 'DNE'] }) },
        ],
        solution: {
          steps: [
            T`Along \(x=0\): \(\dfrac{y}{y}=1\to1\).`,
            T`Along \(y=0\): \(\dfrac{x}{x^2}=\dfrac1x\), which is unbounded as \(x\to0\).`,
            T`Different behaviour along different paths ⇒ the limit <b>does not exist</b>.`,
          ],
        },
      },
      {
        id: '35', label: 'Exercise 35', topic: 'Limit in three variables',
        instr: T`Find the limit (if it exists). If the limit does not exist, explain why.`,
        statement: T`\[\lim_{(x,y,z)\to(0,0,0)}\frac{xy+yz+xz}{x^2+y^2+z^2}\]`,
        parts: [
          { label: '(a)', prompt: 'Limit', answer: dne(['1']) },
          { label: '(b)', prompt: 'Why?', answer: why(1) },
        ],
        solution: {
          steps: [
            T`Along the \(z\)-axis (\(x=y=0\)): \(\dfrac{0}{z^2}=0\).`,
            T`Along \(x=y=z\): \(\dfrac{x^2+x^2+x^2}{x^2+x^2+x^2}=1\).`,
            T`Two paths give \(0\) and \(1\), so the limit <b>does not exist</b>.`,
          ],
        },
      },
      {
        id: '42', label: 'Exercise 42', topic: 'Continuity and limit at the origin',
        instr: T`Discuss the continuity of the function and evaluate the limit of \(f(x,y)\) (if it exists) as \((x,y)\to(0,0)\).`,
        statement: T`\[f(x,y)=1-\frac{\cos(x^2+y^2)}{x^2+y^2}\]`,
        figure: { box: [[-3, 3], [-3, 3], [-4, 2]], eye: { x: 1.6, y: 1.2, z: 0.6 }, items: [G((x, y) => 1 - Math.cos(x * x + y * y) / (x * x + y * y), { color: SURF, color2: SURF2 })] },
        parts: [
          { label: '(a)', prompt: T`\(\displaystyle\lim_{(x,y)\to(0,0)} f(x,y)\)`, answer: dne() },
          { label: '(b)', prompt: 'Continuity', answer: exceptOrigin(1) },
        ],
        solution: {
          steps: [
            T`Let \(r^2=x^2+y^2\). As \(r\to0\): \(\cos(r^2)\to1\) while \(r^2\to0^+\), so \(\dfrac{\cos(r^2)}{r^2}\to+\infty\).`,
            T`Hence \(f(x,y)\to-\infty\): the limit <b>does not exist</b> (the graph plunges downward at the origin).`,
            T`\(f\) is a composition and quotient of continuous functions with denominator \(x^2+y^2\), so it is continuous everywhere except at \((0,0)\).`,
          ],
        },
      },
      {
        id: '44', label: 'Exercise 44', topic: 'Testing limits along paths',
        instr: T`Examine the function along the given paths, decide whether the limit as \((x,y)\to(0,0)\) exists, and discuss the continuity of the function.`,
        statement: T`\[f(x,y)=-\frac{xy^2}{x^2+y^4}\qquad\text{Paths: } x=y^2\ \text{ and }\ x=-y^2\]`,
        figure: { box: [[-2, 2], [-2, 2], [-1, 1]], items: [G((x, y) => -(x * y * y) / (x * x + y ** 4), { color: '#e8833a', color2: '#f7c99f' })] },
        parts: [
          { label: '(a)', prompt: T`Along \(x=y^2\), \(f\) equals…`, answer: lim(-0.5, T`-\tfrac12`, { ok: [T`-\frac{1}{2}`, '-0.5'], no: [T`\frac{1}{2}`, '0'] }) },
          { label: '(b)', prompt: T`Along \(x=-y^2\), \(f\) equals…`, answer: lim(0.5, T`\tfrac12`, { ok: [T`\frac{1}{2}`], no: [T`-\frac{1}{2}`] }) },
          { label: '(c)', prompt: T`\(\displaystyle\lim_{(x,y)\to(0,0)} f(x,y)\)`, answer: dne() },
          { label: '(d)', prompt: 'Continuity', answer: exceptOrigin(1) },
        ],
        solution: {
          steps: [
            T`Along \(x=y^2\): \(f=-\dfrac{y^2\cdot y^2}{y^4+y^4}=-\dfrac{y^4}{2y^4}=-\dfrac12\).`,
            T`Along \(x=-y^2\): \(f=-\dfrac{(-y^2)y^2}{y^4+y^4}=\dfrac12\).`,
            T`Two paths give different values ⇒ the limit <b>does not exist</b>. (Along every straight line \(y=mx\) the limit is \(0\) — straight lines alone would have fooled us!)`,
            T`\(f\) is continuous everywhere except at \((0,0)\).`,
          ],
        },
      },
      {
        id: '47', label: 'Exercise 47', topic: 'Limits along lines and a parabola',
        instr: T`Consider \(\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2+y^2}{xy}\).`,
        statement: T`\[f(x,y)=\frac{x^2+y^2}{xy}\]`,
        figure: { box: [[-3, 3], [-3, 3], [-20, 20]], items: [G((x, y) => (x * x + y * y) / (x * y), { color: '#2ba36b', color2: '#9be3c0' })] },
        parts: [
          { label: '(a)', prompt: T`The limit along a line \(y=ax\) \((a\neq0)\), as an expression in \(a\)`, answer: { type: 'expr', vars: ['a'], f: (v) => (1 + v.a * v.a) / v.a, display: T`\dfrac{1+a^2}{a}`,
            tests: { ok: [T`\frac{1+a^2}{a}`, T`\frac{1}{a}+a`], no: [T`\frac{1+a^2}{a^2}`, '1'] } } },
          { label: '(b)', prompt: T`The limit along the parabola \(y=x^2\)`, answer: dne() },
          { label: '(c)', prompt: 'Does the limit exist?', answer: { type: 'choice', options: ['Yes', 'No'], correct: 1 } },
        ],
        solution: {
          steps: [
            T`(a) Along \(y=ax\): \(\dfrac{x^2+a^2x^2}{ax^2}=\dfrac{1+a^2}{a}\) — a different value for each slope \(a\).`,
            T`(b) Along \(y=x^2\): \(\dfrac{x^2+x^4}{x^3}=\dfrac{1+x^2}{x}\), which is unbounded as \(x\to0\): no limit.`,
            T`(c) No. Different paths give different results, so the limit does not exist.`,
          ],
        },
      },
      {
        id: '49', label: 'Exercise 49', topic: 'Comparing continuity',
        instr: T`Discuss the continuity of the functions \(f\) and \(g\). Explain any differences.`,
        statement: T`\[f(x,y)=\begin{cases}\dfrac{x^4-y^4}{x^2+y^2}, & (x,y)\neq(0,0)\\ 0, & (x,y)=(0,0)\end{cases}\]\[g(x,y)=\begin{cases}\dfrac{x^4-y^4}{x^2+y^2}, & (x,y)\neq(0,0)\\ 1, & (x,y)=(0,0)\end{cases}\]`,
        parts: [
          { label: '(a)', prompt: T`\(\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^4-y^4}{x^2+y^2}\)`, answer: lim(0, '0', { ok: ['0'], no: ['1', 'DNE'] }) },
          { label: '(b)', prompt: T`Continuity of \(f\)`, answer: exceptOrigin(0) },
          { label: '(c)', prompt: T`Continuity of \(g\)`, answer: exceptOrigin(1) },
        ],
        solution: {
          steps: [
            T`Factor: \(\dfrac{x^4-y^4}{x^2+y^2}=\dfrac{(x^2+y^2)(x^2-y^2)}{x^2+y^2}=x^2-y^2\to0\).`,
            T`\(f(0,0)=0\) equals the limit, so \(f\) is <b>continuous everywhere</b>.`,
            T`\(g(0,0)=1\neq0\), so \(g\) is continuous everywhere <b>except at \((0,0)\)</b> — a removable discontinuity.`,
          ],
        },
      },
      {
        id: '51', label: 'Exercise 51', topic: 'Limit with polar coordinates',
        instr: T`Use polar coordinates to find the limit. (Let \(x=r\cos\theta,\ y=r\sin\theta\); \((x,y)\to(0,0)\) means \(r\to0\).)`,
        statement: T`\[\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^2}\]`,
        parts: [{ prompt: 'Limit', answer: lim(0, '0', { ok: ['0'], no: ['1', 'DNE'] }) }],
        solution: {
          steps: [
            T`\[\frac{xy^2}{x^2+y^2}=\frac{(r\cos\theta)(r^2\sin^2\theta)}{r^2}=r\cos\theta\sin^2\theta\]`,
            T`Since \(|\cos\theta\sin^2\theta|\le1\), the expression is at most \(r\) in size, and \(r\to0\). The limit is \(0\).`,
          ],
        },
      },
      {
        id: '53', label: 'Exercise 53', topic: 'Limit with polar coordinates',
        instr: T`Use polar coordinates to find the limit.`,
        statement: T`\[\lim_{(x,y)\to(0,0)}\frac{x^2y^2}{x^2+y^2}\]`,
        parts: [{ prompt: 'Limit', answer: lim(0, '0', { ok: ['0'], no: ['1', 'DNE'] }) }],
        solution: {
          steps: [
            T`\[\frac{x^2y^2}{x^2+y^2}=\frac{r^4\cos^2\theta\sin^2\theta}{r^2}=r^2\cos^2\theta\sin^2\theta\]`,
            T`This is at most \(r^2\) in size, which \(\to0\). The limit is \(0\).`,
          ],
        },
      },
      {
        id: '58', label: 'Exercise 58', topic: "Polar coordinates and L'Hôpital's Rule",
        instr: T`Use polar coordinates and L'Hôpital's Rule to find the limit.`,
        statement: T`\[\lim_{(x,y)\to(0,0)}\frac{\sin(x^2+y^2)}{x^2+y^2}\]`,
        parts: [{ prompt: 'Limit', answer: lim(1, '1', { ok: ['1'], no: ['0', 'DNE'] }) }],
        solution: {
          steps: [
            T`With \(x^2+y^2=r^2\): \(\displaystyle\lim_{r\to0}\frac{\sin r^2}{r^2}\), a \(\tfrac00\) form.`,
            T`L'Hôpital: \(\displaystyle\lim_{r\to0}\frac{2r\cos r^2}{2r}=\lim_{r\to0}\cos r^2=1\).`,
          ],
        },
      },
      {
        id: '60', label: 'Exercise 60', topic: "Polar coordinates and L'Hôpital's Rule",
        instr: T`Use polar coordinates and L'Hôpital's Rule to find the limit.`,
        statement: T`\[\lim_{(x,y)\to(0,0)}(x^2+y^2)\ln(x^2+y^2)\]`,
        parts: [{ prompt: 'Limit', answer: lim(0, '0', { ok: ['0'], no: ['1', 'DNE', '-1'] }) }],
        solution: {
          steps: [
            T`With \(x^2+y^2=r^2\): \(\displaystyle\lim_{r\to0^+}r^2\ln r^2=\lim_{r\to0^+}2r^2\ln r\), a \(0\cdot(-\infty)\) form.`,
            T`Rewrite as a quotient and use L'Hôpital: \[\lim_{r\to0^+}\frac{2\ln r}{1/r^2}=\lim_{r\to0^+}\frac{2/r}{-2/r^3}=\lim_{r\to0^+}(-r^2)=0\]`,
          ],
        },
      },
      {
        id: '62', label: 'Exercise 62', topic: 'Continuity of a function of three variables',
        instr: T`Discuss the continuity of the function.`,
        statement: T`\[f(x,y,z)=\frac{z}{x^2+y^2-4}\]`,
        parts: [
          { prompt: CONT_HINT, answer: { type: 'region', vars: ['x', 'y', 'z'], prefix: T`\text{Continuous for}`, inside: (x, y) => Math.abs(x * x + y * y - 4) > 1e-12,
            box: [[-4, 4], [-4, 4], [-4, 4]], edge: [[2, 0, 1, false], [0, -2, 5, false], [0, 0, 0, true]], display: T`x^2+y^2\neq4`,
            tests: { ok: [T`x^2+y^2\ne4`, T`x^2+y^2-4\ne0`], no: [T`x^2+y^2<4`, T`z\ne0`] } } },
        ],
        solution: {
          steps: [
            T`A quotient of polynomials is continuous wherever the denominator is not zero.`,
            T`The denominator vanishes on \(x^2+y^2=4\) (a circular cylinder of radius 2 around the \(z\)-axis).`,
            T`So \(f\) is continuous at every point with \(x^2+y^2\neq4\).`,
          ],
        },
      },
      {
        id: '63', label: 'Exercise 63', topic: 'Continuity of a function of three variables',
        instr: T`Discuss the continuity of the function.`,
        statement: T`\[f(x,y,z)=\frac{\sin z}{e^x+e^y}\]`,
        parts: [{ answer: { type: 'choice', correct: 0, options: ['Continuous at every point of space', T`Discontinuous where \(e^x+e^y=0\), i.e. on a surface`, T`Discontinuous where \(z=0\)`, T`Discontinuous only at the origin`] } }],
        solution: {
          steps: [
            T`Numerator and denominator are continuous everywhere.`,
            T`The denominator \(e^x+e^y\) is always positive, so it is never \(0\).`,
            T`Hence \(f\) is continuous <b>everywhere</b>.`,
          ],
        },
      },
      {
        id: '66', label: 'Exercise 66', topic: 'Continuity of a piecewise function',
        instr: T`Discuss the continuity of the function.`,
        statement: T`\[f(x,y)=\begin{cases}\dfrac{\sin(x^2-y^2)}{x^2-y^2}, & x^2\neq y^2\\ 1, & x^2=y^2\end{cases}\]`,
        parts: [{ answer: { type: 'choice', correct: 0, options: ['Continuous everywhere', T`Discontinuous on the lines \(y=\pm x\)`, T`Discontinuous only at \((0,0)\)`] } }],
        solution: {
          steps: [
            T`Where \(x^2\neq y^2\), \(f\) is a quotient with nonzero denominator, so it is continuous there.`,
            T`On the lines \(x^2=y^2\), let \(u=x^2-y^2\to0\). Then \(\dfrac{\sin u}{u}\to1\), which equals the defined value \(1\).`,
            T`So \(f\) is continuous <b>everywhere</b>.`,
          ],
        },
      },
      {
        id: '71', label: 'Exercise 71', topic: 'Limits that define partial derivatives',
        instr: T`Find (a) \(\displaystyle\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}\) and (b) \(\displaystyle\lim_{\Delta y\to0}\frac{f(x,y+\Delta y)-f(x,y)}{\Delta y}\).`,
        statement: T`\[f(x,y)=x^2-4y\]`,
        parts: [
          { label: '(a)', answer: { type: 'expr', vars: ['x', 'y'], f: (v) => 2 * v.x, display: '2x', tests: { ok: ['2x', 'x+x'], no: ['x^2', '2'] } } },
          { label: '(b)', answer: { type: 'expr', vars: ['x', 'y'], f: () => -4, display: '-4', tests: { ok: ['-4'], no: ['4', '-4y'] } } },
        ],
        solution: {
          steps: [
            T`(a) \(\dfrac{(x+\Delta x)^2-4y-(x^2-4y)}{\Delta x}=\dfrac{2x\Delta x+(\Delta x)^2}{\Delta x}=2x+\Delta x\to2x\).`,
            T`(b) \(\dfrac{x^2-4(y+\Delta y)-(x^2-4y)}{\Delta y}=\dfrac{-4\Delta y}{\Delta y}=-4\).`,
            T`(These are the partial derivatives \(f_x\) and \(f_y\) of Section 13.3.)`,
          ],
        },
      },
      {
        id: '77', label: 'Exercise 77', topic: 'Limit with spherical coordinates',
        instr: T`Use spherical coordinates to find the limit. (Let \(x=\rho\sin\phi\cos\theta,\ y=\rho\sin\phi\sin\theta,\ z=\rho\cos\phi\); then \(\rho\to0^+\).)`,
        statement: T`\[\lim_{(x,y,z)\to(0,0,0)}\frac{xyz}{x^2+y^2+z^2}\]`,
        parts: [{ prompt: 'Limit', answer: lim(0, '0', { ok: ['0'], no: ['1', 'DNE'] }) }],
        solution: {
          steps: [
            T`Numerator: \(\rho^3\sin^2\phi\cos\theta\sin\theta\cos\phi\). Denominator: \(\rho^2\).`,
            T`So the expression equals \(\rho\,\sin^2\phi\cos\theta\sin\theta\cos\phi\), which is at most \(\rho\) in size and \(\to0\). The limit is \(0\).`,
          ],
        },
      },
      {
        id: '83', label: 'Exercise 83', topic: 'Finding a limit',
        instr: T`Find the following limit.`,
        statement: T`\[\lim_{(x,y)\to(0,1)}\tan^{-1}\!\left[\frac{x^2+1}{x^2+(y-1)^2}\right]\]`,
        parts: [{ prompt: 'Limit', answer: lim(Math.PI / 2, T`\tfrac{\pi}{2}`, { ok: [T`\frac{\pi}{2}`, '1.571'], no: ['DNE', '0', T`\pi`] }) }],
        solution: {
          steps: [
            T`As \((x,y)\to(0,1)\): the numerator \(x^2+1\to1\) and the denominator \(x^2+(y-1)^2\to0^+\).`,
            T`So the argument of \(\tan^{-1}\) tends to \(+\infty\), and \(\tan^{-1}u\to\tfrac{\pi}{2}\) as \(u\to+\infty\).`,
          ],
        },
      },
      {
        id: '84', label: 'Exercise 84', topic: 'Removing a discontinuity',
        instr: T`For the function below, define \(f(0,0)\) so that \(f\) is continuous at the origin.`,
        statement: T`\[f(x,y)=xy\left(\frac{x^2-y^2}{x^2+y^2}\right)\]`,
        parts: [{ answer: { type: 'number', prefix: T`f(0,0)=`, value: 0, display: '0', tests: { ok: ['0'], no: ['1'] } } }],
        solution: {
          steps: [
            T`Polar coordinates: \[f=(r\cos\theta)(r\sin\theta)\frac{r^2(\cos^2\theta-\sin^2\theta)}{r^2}=r^2\cos\theta\sin\theta(\cos^2\theta-\sin^2\theta)\]`,
            T`This is at most \(r^2\) in size, so the limit at the origin is \(0\).`,
            T`Define \(f(0,0)=0\); then \(\lim f=f(0,0)\) and \(f\) is continuous at the origin.`,
          ],
        },
      },
    ],
  };
})();

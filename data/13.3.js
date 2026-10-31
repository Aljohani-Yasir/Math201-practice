/* Section 13.3 — Partial Derivatives. */
(function () {
  const T = String.raw;
  const { exp, sin, cos, sinh, sqrt, PI } = Math;
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);
  const PT = (p, label, o) => Object.assign({ type: 'point', p, label }, o);
  const SEG = (a, b, o) => Object.assign({ type: 'segment', a, b }, o);

  // An answer that is an expression; any equivalent form is accepted.
  const ex = (prefix, vars, f, display, ok, no, domain) => ({ type: 'expr', prefix, vars, f, display, domain, tests: { ok, no } });
  const num = (prefix, value, display, ok, no) => ({ type: 'number', prefix, value, display, tests: { ok, no } });
  const XY = ['x', 'y'], XYZ = ['x', 'y', 'z'];

  window.M201.sections['13.3'] = {
    id: '13.3',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Partial Derivatives',
    ideas: [
      { t: 'One variable at a time', b: T`For \(f_x\), treat every other variable as a constant and differentiate with ordinary rules. Same for \(f_y\), \(f_z\).` },
      { t: 'Constants stay constants', b: T`A factor like \(\dfrac{1}{y^2-3}\) is a constant when you differentiate in \(x\) — no Quotient Rule needed.` },
      { t: 'Geometric meaning', b: T`\(f_x(a,b)\) is the slope of the surface in the \(x\)-direction at \((a,b)\); \(f_y(a,b)\) is the slope in the \(y\)-direction.` },
      { t: 'Higher order', b: T`\(f_{xy}=(f_x)_y\): differentiate left to right. When the mixed partials are continuous, \(f_{xy}=f_{yx}\).` },
      { t: 'Where both partials vanish', b: T`Solve \(f_x=0\) and \(f_y=0\) together — this finds the candidates for highs, lows and saddles (Section 13.8).` },
      { t: 'Using the definition', b: T`\(f_x(a,b)=\displaystyle\lim_{\Delta x\to0}\frac{f(a+\Delta x,b)-f(a,b)}{\Delta x}\). Use it at points where the formula breaks down, e.g. at \((0,0)\) for piecewise functions.` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Is the Quotient Rule needed?',
        instr: T`Explain whether the Quotient Rule should be used to find the partial derivative. Do not differentiate.`,
        statement: T`\[\frac{\partial}{\partial x}\left(\frac{x^2y}{y^2-3}\right)\]`,
        parts: [{ answer: { type: 'choice', correct: 1, options: [
          T`Yes — the expression is a quotient`,
          T`No — the denominator \(y^2-3\) is constant with respect to \(x\), so use the Constant Multiple Rule`] } }],
        solution: {
          steps: [
            T`When differentiating with respect to \(x\), \(y\) is a constant, so \(\dfrac{y}{y^2-3}\) is just a constant factor.`,
            T`\[\frac{\partial}{\partial x}\left(\frac{y}{y^2-3}\,x^2\right)=\frac{y}{y^2-3}\cdot 2x=\frac{2xy}{y^2-3}\]`,
            T`The Quotient Rule would give the same answer, just with more work.`,
          ],
        },
      },
      {
        id: '10', label: 'Exercise 10', topic: 'Is the Quotient Rule needed?',
        instr: T`Explain whether the Quotient Rule should be used to find the partial derivative. Do not differentiate.`,
        statement: T`\[\frac{\partial}{\partial y}\left(\frac{xy}{x^2+1}\right)\]`,
        parts: [{ answer: { type: 'choice', correct: 1, options: [
          T`Yes — the expression is a quotient`,
          T`No — the denominator \(x^2+1\) is constant with respect to \(y\)`] } }],
        solution: {
          steps: [
            T`With respect to \(y\), the factor \(\dfrac{x}{x^2+1}\) is a constant.`,
            T`\[\frac{\partial}{\partial y}\left(\frac{x}{x^2+1}\,y\right)=\frac{x}{x^2+1}\]`,
          ],
        },
      },
      {
        id: '19', label: 'Exercise 19', topic: 'First partial derivatives',
        instr: T`Find both first partial derivatives.`,
        statement: T`\[z=x^2e^{2y}\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial z}{\partial x}=`, XY, (v) => 2 * v.x * exp(2 * v.y), T`2xe^{2y}`, ['2xe^{2y}', T`2x\cdot e^{2y}`], ['2x', '2x^2e^{2y}']) },
          { label: '(b)', answer: ex(T`\dfrac{\partial z}{\partial y}=`, XY, (v) => 2 * v.x * v.x * exp(2 * v.y), T`2x^2e^{2y}`, ['2x^2e^{2y}', 'x^2\\cdot2e^{2y}'], ['x^2e^{2y}', '2xe^{2y}']) },
        ],
        solution: {
          steps: [
            T`\(\dfrac{\partial z}{\partial x}\): \(e^{2y}\) is a constant, so \(z_x=e^{2y}\cdot2x=2xe^{2y}\).`,
            T`\(\dfrac{\partial z}{\partial y}\): \(x^2\) is a constant, and \(\dfrac{d}{dy}e^{2y}=2e^{2y}\) (chain rule), so \(z_y=2x^2e^{2y}\).`,
          ],
        },
      },
      {
        id: '22', label: 'Exercise 22', topic: 'First partial derivatives',
        instr: T`Find both first partial derivatives.`,
        statement: T`\[z=\ln\sqrt{xy}\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial z}{\partial x}=`, XY, (v) => 1 / (2 * v.x), T`\dfrac{1}{2x}`, [T`\frac{1}{2x}`, T`\frac{y}{2xy}`], [T`\frac{1}{x}`, T`\frac{1}{2y}`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial z}{\partial y}=`, XY, (v) => 1 / (2 * v.y), T`\dfrac{1}{2y}`, [T`\frac{1}{2y}`, T`0.5y^{-1}`], [T`\frac{1}{y}`, T`\frac{1}{2x}`]) },
        ],
        solution: {
          steps: [
            T`Simplify first with log rules: \(z=\tfrac12\ln(xy)=\tfrac12(\ln x+\ln y)\) (for \(x,y>0\)).`,
            T`\(z_x=\tfrac12\cdot\dfrac1x=\dfrac{1}{2x}\) and \(z_y=\tfrac12\cdot\dfrac1y=\dfrac{1}{2y}\).`,
          ],
        },
      },
      {
        id: '27', label: 'Exercise 27', topic: 'First partial derivatives',
        instr: T`Find both first partial derivatives.`,
        statement: T`\[h(x,y)=e^{-(x^2+y^2)}\]`,
        parts: [
          { label: '(a)', answer: ex(T`h_x=`, XY, (v) => -2 * v.x * exp(-(v.x * v.x + v.y * v.y)), T`-2xe^{-(x^2+y^2)}`, [T`-2xe^{-\left(x^2+y^2\right)}`, T`\frac{-2x}{e^{x^2+y^2}}`], [T`e^{-\left(x^2+y^2\right)}`, T`2xe^{-\left(x^2+y^2\right)}`]) },
          { label: '(b)', answer: ex(T`h_y=`, XY, (v) => -2 * v.y * exp(-(v.x * v.x + v.y * v.y)), T`-2ye^{-(x^2+y^2)}`, [T`-2ye^{-\left(x^2+y^2\right)}`, T`-2ye^{-x^2-y^2}`], [T`-2xe^{-\left(x^2+y^2\right)}`]) },
        ],
        solution: {
          steps: [
            T`Chain rule: \(\dfrac{\partial}{\partial x}e^{u}=e^{u}\,u_x\) with \(u=-(x^2+y^2)\), \(u_x=-2x\).`,
            T`\(h_x=-2x\,e^{-(x^2+y^2)}\). In the same way, \(u_y=-2y\) gives \(h_y=-2y\,e^{-(x^2+y^2)}\).`,
          ],
        },
      },
      {
        id: '38', label: 'Exercise 38', topic: 'First partial derivatives',
        instr: T`Find both first partial derivatives.`,
        statement: T`\[z=\cosh xy^2\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial z}{\partial x}=`, XY, (v) => v.y * v.y * sinh(v.x * v.y * v.y), T`y^2\sinh xy^2`, [T`y^2\sinh\left(xy^2\right)`], [T`\sinh\left(xy^2\right)`, T`y^2\cosh\left(xy^2\right)`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial z}{\partial y}=`, XY, (v) => 2 * v.x * v.y * sinh(v.x * v.y * v.y), T`2xy\sinh xy^2`, [T`2xy\sinh\left(xy^2\right)`], [T`2y\sinh\left(xy^2\right)`, T`-2xy\sinh\left(xy^2\right)`]) },
        ],
        solution: {
          steps: [
            T`Use \(\dfrac{d}{du}\cosh u=\sinh u\) with \(u=xy^2\).`,
            T`\(z_x=\sinh(xy^2)\cdot y^2=y^2\sinh xy^2\).`,
            T`\(z_y=\sinh(xy^2)\cdot 2xy=2xy\sinh xy^2\).`,
          ],
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Partial derivatives of an integral',
        instr: T`Find both first partial derivatives.`,
        statement: T`\[f(x,y)=\int_x^y (t^2-1)\,dt\]`,
        parts: [
          { label: '(a)', answer: ex(T`f_x=`, XY, (v) => 1 - v.x * v.x, T`1-x^2`, ['1-x^2', '-(x^2-1)'], ['x^2-1', 'y^2-1']) },
          { label: '(b)', answer: ex(T`f_y=`, XY, (v) => v.y * v.y - 1, T`y^2-1`, ['y^2-1'], ['1-y^2', 'x^2-1']) },
        ],
        solution: {
          steps: [
            T`Evaluate the integral: \[f(x,y)=\left[\frac{t^3}{3}-t\right]_x^y=\frac{y^3}{3}-y-\frac{x^3}{3}+x\]`,
            T`\(f_x=-x^2+1=1-x^2\) and \(f_y=y^2-1\).`,
            T`(Shortcut: by the Fundamental Theorem of Calculus, the upper limit gives \(+(y^2-1)\) and the lower limit gives \(-(x^2-1)\).)`,
          ],
        },
      },
      {
        id: '41', label: 'Exercise 41', topic: 'Partial derivatives from the definition',
        instr: T`Use the limit definition of partial derivatives to find \(f_x(x,y)\) and \(f_y(x,y)\).`,
        statement: T`\[f(x,y)=3x+2y\]`,
        parts: [
          { label: '(a)', answer: ex(T`f_x=`, XY, () => 3, '3', ['3'], ['3x', '2']) },
          { label: '(b)', answer: ex(T`f_y=`, XY, () => 2, '2', ['2'], ['2y', '3']) },
        ],
        solution: {
          steps: [
            T`\[f_x=\lim_{\Delta x\to0}\frac{3(x+\Delta x)+2y-(3x+2y)}{\Delta x}=\lim_{\Delta x\to0}\frac{3\Delta x}{\Delta x}=3\]`,
            T`\[f_y=\lim_{\Delta y\to0}\frac{3x+2(y+\Delta y)-(3x+2y)}{\Delta y}=\lim_{\Delta y\to0}\frac{2\Delta y}{\Delta y}=2\]`,
          ],
        },
      },
      {
        id: '48', label: 'Exercise 48', topic: 'Evaluating partial derivatives',
        instr: T`Find \(f_x\) and \(f_y\), and evaluate each at the given point.`,
        statement: T`\[f(x,y)=\sin xy,\qquad \left(2,\tfrac{\pi}{4}\right)\]`,
        parts: [
          { label: '(a)', answer: num(T`f_x\!\left(2,\tfrac{\pi}{4}\right)=`, 0, '0', ['0'], [T`\frac{\pi}{4}`, '1']) },
          { label: '(b)', answer: num(T`f_y\!\left(2,\tfrac{\pi}{4}\right)=`, 0, '0', ['0'], ['2']) },
        ],
        solution: {
          steps: [
            T`\(f_x=y\cos xy\) and \(f_y=x\cos xy\).`,
            T`At \(\left(2,\tfrac{\pi}{4}\right)\): \(xy=\tfrac{\pi}{2}\) and \(\cos\tfrac{\pi}{2}=0\).`,
            T`So \(f_x=\tfrac{\pi}{4}\cdot0=0\) and \(f_y=2\cdot0=0\).`,
          ],
        },
      },
      {
        id: '49', label: 'Exercise 49', topic: 'Evaluating partial derivatives',
        instr: T`Find \(f_x\) and \(f_y\), and evaluate each at the given point.`,
        statement: T`\[f(x,y)=\arctan\frac{y}{x},\qquad (2,\,-2)\]`,
        parts: [
          { label: '(a)', answer: num(T`f_x(2,-2)=`, 0.25, T`\tfrac14`, [T`\frac{1}{4}`, '0.25'], [T`-\frac{1}{4}`]) },
          { label: '(b)', answer: num(T`f_y(2,-2)=`, 0.25, T`\tfrac14`, [T`\frac{1}{4}`], [T`-\frac{1}{4}`, '0.5']) },
        ],
        solution: {
          steps: [
            T`\[f_x=\frac{1}{1+(y/x)^2}\cdot\left(-\frac{y}{x^2}\right)=\frac{-y}{x^2+y^2},\qquad f_y=\frac{1}{1+(y/x)^2}\cdot\frac1x=\frac{x}{x^2+y^2}\]`,
            T`At \((2,-2)\): \(x^2+y^2=8\). So \(f_x=\dfrac{2}{8}=\dfrac14\) and \(f_y=\dfrac{2}{8}=\dfrac14\).`,
          ],
        },
      },
      {
        id: '51', label: 'Exercise 51', topic: 'Evaluating partial derivatives',
        instr: T`Find \(f_x\) and \(f_y\), and evaluate each at the given point.`,
        statement: T`\[f(x,y)=\frac{xy}{x-y},\qquad (2,\,-2)\]`,
        parts: [
          { label: '(a)', answer: num(T`f_x(2,-2)=`, -0.25, T`-\tfrac14`, [T`-\frac{1}{4}`, '-0.25'], [T`\frac{1}{4}`]) },
          { label: '(b)', answer: num(T`f_y(2,-2)=`, 0.25, T`\tfrac14`, [T`\frac{1}{4}`], [T`-\frac{1}{4}`]) },
        ],
        solution: {
          steps: [
            T`Quotient Rule: \[f_x=\frac{y(x-y)-xy(1)}{(x-y)^2}=\frac{-y^2}{(x-y)^2},\qquad f_y=\frac{x(x-y)-xy(-1)}{(x-y)^2}=\frac{x^2}{(x-y)^2}\]`,
            T`At \((2,-2)\): \((x-y)^2=16\). So \(f_x=-\dfrac{4}{16}=-\dfrac14\) and \(f_y=\dfrac{4}{16}=\dfrac14\).`,
          ],
        },
      },
      {
        id: '54', label: 'Exercise 54', topic: 'Slopes of a surface',
        instr: T`Find the slopes of the surface in the \(x\)- and \(y\)-directions at the given point.`,
        statement: T`\[z=\sqrt{25-x^2-y^2},\qquad (3,\,0,\,4)\]`,
        figure: { box: [[-6, 6], [-6, 6], [-1, 6]], items: [
          G((x, y) => sqrt(25 - x * x - y * y), { color: '#2ba36b', color2: '#9be3c0', opacity: 0.75 }),
          PT([3, 0, 4], '(3, 0, 4)'),
          SEG([1.4, 0, 5.2], [4.6, 0, 2.8], { color: '#d6455d', name: 'x-direction slope' }),
          SEG([3, -1.8, 4], [3, 1.8, 4], { color: '#1d4ed8', name: 'y-direction slope' })] },
        parts: [
          { label: '(a)', prompt: T`Slope in the \(x\)-direction`, answer: num(T`\dfrac{\partial z}{\partial x}=`, -0.75, T`-\tfrac34`, [T`-\frac{3}{4}`, '-0.75'], ['-1', T`\frac{3}{4}`]) },
          { label: '(b)', prompt: T`Slope in the \(y\)-direction`, answer: num(T`\dfrac{\partial z}{\partial y}=`, 0, '0', ['0'], ['1']) },
        ],
        solution: {
          steps: [
            T`\[\frac{\partial z}{\partial x}=\frac{-x}{\sqrt{25-x^2-y^2}},\qquad \frac{\partial z}{\partial y}=\frac{-y}{\sqrt{25-x^2-y^2}}\]`,
            T`At \((3,0)\): \(\sqrt{25-9-0}=4\). So the \(x\)-slope is \(-\dfrac34\) and the \(y\)-slope is \(\dfrac{0}{4}=0\).`,
            T`<i>Note:</i> some answer keys print \(-1\) here because they substitute \(25-0-4^2\) under the root; the correct value under the root is \(25-3^2-0^2=16\).`,
          ],
        },
      },
      {
        id: '60', label: 'Exercise 60', topic: 'Partial derivatives in three variables',
        instr: T`Find the first partial derivatives with respect to \(x\), \(y\), and \(z\).`,
        statement: T`\[w=\frac{7xz}{x+y}\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial w}{\partial x}=`, XYZ, (v) => (7 * v.y * v.z) / (v.x + v.y) ** 2, T`\dfrac{7yz}{(x+y)^2}`, [T`\frac{7yz}{\left(x+y\right)^2}`], [T`\frac{7z}{x+y}`, T`\frac{-7xz}{\left(x+y\right)^2}`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial w}{\partial y}=`, XYZ, (v) => (-7 * v.x * v.z) / (v.x + v.y) ** 2, T`-\dfrac{7xz}{(x+y)^2}`, [T`-\frac{7xz}{\left(x+y\right)^2}`], [T`\frac{7xz}{\left(x+y\right)^2}`]) },
          { label: '(c)', answer: ex(T`\dfrac{\partial w}{\partial z}=`, XYZ, (v) => (7 * v.x) / (v.x + v.y), T`\dfrac{7x}{x+y}`, [T`\frac{7x}{x+y}`], [T`\frac{7z}{x+y}`]) },
        ],
        solution: {
          steps: [
            T`\(w_x\) (Quotient Rule, \(y,z\) constant): \[\frac{7z(x+y)-7xz(1)}{(x+y)^2}=\frac{7yz}{(x+y)^2}\]`,
            T`\(w_y\): write \(w=7xz\,(x+y)^{-1}\), so \(w_y=-7xz(x+y)^{-2}=-\dfrac{7xz}{(x+y)^2}\).`,
            T`\(w_z\): \(\dfrac{7x}{x+y}\) is a constant factor, so \(w_z=\dfrac{7x}{x+y}\).`,
          ],
        },
      },
      {
        id: '67', label: 'Exercise 67', topic: 'Evaluating partials in three variables',
        instr: T`Find \(f_x\), \(f_y\), and \(f_z\), and evaluate each at the given point.`,
        statement: T`\[f(x,y,z)=z\sin(x+6y),\qquad \left(0,\,\tfrac{\pi}{2},\,-4\right)\]`,
        parts: [
          { label: '(a)', answer: num(T`f_x=`, 4, '4', ['4'], ['-4', '0']) },
          { label: '(b)', answer: num(T`f_y=`, 24, '24', ['24'], ['-24', '4']) },
          { label: '(c)', answer: num(T`f_z=`, 0, '0', ['0'], ['1']) },
        ],
        solution: {
          steps: [
            T`\(f_x=z\cos(x+6y)\), \(f_y=6z\cos(x+6y)\), \(f_z=\sin(x+6y)\).`,
            T`At the point, \(x+6y=3\pi\): \(\cos3\pi=-1\) and \(\sin3\pi=0\).`,
            T`\(f_x=(-4)(-1)=4\), \(f_y=6(-4)(-1)=24\), \(f_z=0\).`,
          ],
        },
      },
      {
        id: '69', label: 'Exercise 69', topic: 'Where both partials are zero',
        instr: T`Find all values of \(x\) and \(y\) such that \(f_x(x,y)=0\) and \(f_y(x,y)=0\) simultaneously.`,
        statement: T`\[f(x,y)=x^2+xy+y^2-2x+2y\]`,
        parts: [{ prompt: 'The point', answer: { type: 'point', value: [2, -2], display: T`(2,\,-2)`, tests: { ok: [['2', '-2']], no: [['-2', '2']] } } }],
        solution: {
          steps: [
            T`\(f_x=2x+y-2=0\) and \(f_y=x+2y+2=0\).`,
            T`From the first, \(y=2-2x\). Substitute: \(x+2(2-2x)+2=0\Rightarrow -3x+6=0\Rightarrow x=2\), so \(y=-2\).`,
            T`The only point is \((2,-2)\).`,
          ],
        },
      },
      {
        id: '73', label: 'Exercise 73', topic: 'Where both partials are zero',
        instr: T`Find all values of \(x\) and \(y\) such that \(f_x(x,y)=0\) and \(f_y(x,y)=0\) simultaneously.`,
        statement: T`\[f(x,y)=\frac1x+\frac1y+xy\]`,
        parts: [{ prompt: 'The point', answer: { type: 'point', value: [1, 1], display: T`(1,\,1)`, tests: { ok: [['1', '1']], no: [['-1', '-1'], ['0', '0']] } } }],
        solution: {
          steps: [
            T`\(f_x=-\dfrac1{x^2}+y=0\Rightarrow y=\dfrac1{x^2}\) and \(f_y=-\dfrac1{y^2}+x=0\Rightarrow x=\dfrac1{y^2}\).`,
            T`Substitute: \(x=\dfrac{1}{(1/x^2)^2}=x^4\Rightarrow x^4-x=0\Rightarrow x(x^3-1)=0\).`,
            T`\(x=0\) is not allowed (\(1/x\) undefined), so \(x=1\) and \(y=1\). The only point is \((1,1)\).`,
          ],
        },
      },
      {
        id: '82', label: 'Exercise 82', topic: 'Second partial derivatives',
        instr: T`Find the four second partial derivatives. Observe that the second mixed partials are equal.`,
        statement: T`\[z=\ln(x-y)\]`,
        parts: [
          { label: '(a)', answer: ex(T`z_{xx}=`, XY, (v) => -1 / (v.x - v.y) ** 2, T`-\dfrac{1}{(x-y)^2}`, [T`-\frac{1}{\left(x-y\right)^2}`, T`-(x-y)^{-2}`], [T`\frac{1}{\left(x-y\right)^2}`], { x: [2, 3], y: [0.2, 1.5] }) },
          { label: '(b)', answer: ex(T`z_{yy}=`, XY, (v) => -1 / (v.x - v.y) ** 2, T`-\dfrac{1}{(x-y)^2}`, [T`-\frac{1}{\left(x-y\right)^2}`], [T`\frac{1}{\left(x-y\right)^2}`], { x: [2, 3], y: [0.2, 1.5] }) },
          { label: '(c)', answer: ex(T`z_{xy}=`, XY, (v) => 1 / (v.x - v.y) ** 2, T`\dfrac{1}{(x-y)^2}`, [T`\frac{1}{\left(x-y\right)^2}`, T`\frac{1}{\left(y-x\right)^2}`], [T`-\frac{1}{\left(x-y\right)^2}`], { x: [2, 3], y: [0.2, 1.5] }) },
          { label: '(d)', answer: ex(T`z_{yx}=`, XY, (v) => 1 / (v.x - v.y) ** 2, T`\dfrac{1}{(x-y)^2}`, [T`\frac{1}{\left(x-y\right)^2}`], [T`\frac{1}{x-y}`], { x: [2, 3], y: [0.2, 1.5] }) },
        ],
        solution: {
          steps: [
            T`First partials: \(z_x=\dfrac{1}{x-y}=(x-y)^{-1}\) and \(z_y=\dfrac{-1}{x-y}=-(x-y)^{-1}\).`,
            T`\(z_{xx}=-(x-y)^{-2}\) and \(z_{yy}=\dfrac{\partial}{\partial y}\left[-(x-y)^{-1}\right]=(x-y)^{-2}\cdot(-1)=-\dfrac{1}{(x-y)^2}\).`,
            T`\(z_{xy}=\dfrac{\partial}{\partial y}(x-y)^{-1}=-(x-y)^{-2}(-1)=\dfrac{1}{(x-y)^2}\), and \(z_{yx}=\dfrac{\partial}{\partial x}\left[-(x-y)^{-1}\right]=\dfrac{1}{(x-y)^2}\).`,
            T`The mixed partials agree: \(z_{xy}=z_{yx}\).`,
          ],
        },
      },
      {
        id: '93', label: 'Exercise 93', topic: 'Third-order mixed partials',
        instr: T`Show that the mixed partial derivatives \(f_{xyy}\), \(f_{yxy}\), and \(f_{yyx}\) are equal.`,
        statement: T`\[f(x,y,z)=e^{-x}\sin yz\]`,
        parts: ['xyy', 'yxy', 'yyx'].map((o, i) => ({ label: `(${'abc'[i]})`, answer: ex(T`f_{${o}}=`, XYZ, (v) => v.z * v.z * exp(-v.x) * sin(v.y * v.z), T`z^2e^{-x}\sin yz`,
          [T`z^2e^{-x}\sin\left(yz\right)`, T`\frac{z^2\sin\left(yz\right)}{e^x}`], [T`-z^2e^{-x}\sin\left(yz\right)`, T`ze^{-x}\cos\left(yz\right)`]) })),
        solution: {
          steps: [
            T`\(f_x=-e^{-x}\sin yz\), \(f_{xy}=-ze^{-x}\cos yz\), \(f_{xyy}=z^2e^{-x}\sin yz\).`,
            T`\(f_y=ze^{-x}\cos yz\), \(f_{yx}=-ze^{-x}\cos yz\), \(f_{yxy}=z^2e^{-x}\sin yz\).`,
            T`\(f_{yy}=-z^2e^{-x}\sin yz\), \(f_{yyx}=z^2e^{-x}\sin yz\).`,
            T`All three equal \(z^2e^{-x}\sin yz\).`,
          ],
        },
      },
      {
        id: '98', label: 'Exercise 98', topic: "Laplace's equation",
        instr: T`Show that the function satisfies Laplace's equation \(\dfrac{\partial^2 z}{\partial x^2}+\dfrac{\partial^2 z}{\partial y^2}=0\).`,
        statement: T`\[z=\arctan\frac{y}{x}\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial^2 z}{\partial x^2}=`, XY, (v) => (2 * v.x * v.y) / (v.x * v.x + v.y * v.y) ** 2, T`\dfrac{2xy}{(x^2+y^2)^2}`, [T`\frac{2xy}{\left(x^2+y^2\right)^2}`], [T`-\frac{2xy}{\left(x^2+y^2\right)^2}`, T`\frac{-y}{x^2+y^2}`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial^2 z}{\partial y^2}=`, XY, (v) => (-2 * v.x * v.y) / (v.x * v.x + v.y * v.y) ** 2, T`-\dfrac{2xy}{(x^2+y^2)^2}`, [T`-\frac{2xy}{\left(x^2+y^2\right)^2}`], [T`\frac{2xy}{\left(x^2+y^2\right)^2}`]) },
        ],
        solution: {
          steps: [
            T`From Exercise 49: \(z_x=\dfrac{-y}{x^2+y^2}\) and \(z_y=\dfrac{x}{x^2+y^2}\).`,
            T`\(z_{xx}=-y\cdot\dfrac{-2x}{(x^2+y^2)^2}=\dfrac{2xy}{(x^2+y^2)^2}\).`,
            T`\(z_{yy}=x\cdot\dfrac{-2y}{(x^2+y^2)^2}=-\dfrac{2xy}{(x^2+y^2)^2}\).`,
            T`Adding: \(z_{xx}+z_{yy}=0\), so Laplace's equation holds.`,
          ],
        },
      },
      {
        id: '99', label: 'Exercise 99', topic: 'Wave equation',
        instr: T`Show that the function satisfies the wave equation \(\dfrac{\partial^2 z}{\partial t^2}=c^2\dfrac{\partial^2 z}{\partial x^2}\).`,
        statement: T`\[z=\sin(x-ct)\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial^2 z}{\partial t^2}=`, ['x', 't', 'c'], (v) => -v.c * v.c * sin(v.x - v.c * v.t), T`-c^2\sin(x-ct)`, [T`-c^2\sin\left(x-ct\right)`], [T`c^2\sin\left(x-ct\right)`, T`-c\cos\left(x-ct\right)`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial^2 z}{\partial x^2}=`, ['x', 't', 'c'], (v) => -sin(v.x - v.c * v.t), T`-\sin(x-ct)`, [T`-\sin\left(x-ct\right)`, T`\sin\left(ct-x\right)`], [T`\sin\left(x-ct\right)`]) },
        ],
        solution: {
          steps: [
            T`\(z_t=-c\cos(x-ct)\) and \(z_{tt}=-c^2\sin(x-ct)\).`,
            T`\(z_x=\cos(x-ct)\) and \(z_{xx}=-\sin(x-ct)\).`,
            T`So \(c^2z_{xx}=-c^2\sin(x-ct)=z_{tt}\): the wave equation holds.`,
          ],
        },
      },
      {
        id: '116', label: 'Exercise 116', topic: 'Rates of change of a volume',
        instr: T`The volume of a right circular cone of radius \(r\) and height \(h\) is \(V=\tfrac13\pi r^2h\).`,
        statement: T`(a) Find the rate of change of \(V\) with respect to \(r\) for \(r=2\) and \(h=2\). (b) Find the rate of change of \(V\) with respect to \(h\) for \(r=2\) and \(h=2\).`,
        parts: [
          { label: '(a)', answer: num(T`\dfrac{\partial V}{\partial r}=`, (8 * PI) / 3, T`\tfrac{8\pi}{3}`, [T`\frac{8\pi}{3}`, '8.378'], [T`\frac{4\pi}{3}`]) },
          { label: '(b)', answer: num(T`\dfrac{\partial V}{\partial h}=`, (4 * PI) / 3, T`\tfrac{4\pi}{3}`, [T`\frac{4\pi}{3}`, '4.189'], [T`\frac{2\pi}{3}`, T`\frac{8\pi}{3}`]) },
        ],
        solution: {
          steps: [
            T`(a) \(\dfrac{\partial V}{\partial r}=\tfrac23\pi rh=\tfrac23\pi(2)(2)=\dfrac{8\pi}{3}\).`,
            T`(b) \(\dfrac{\partial V}{\partial h}=\tfrac13\pi r^2=\tfrac13\pi(2)^2=\dfrac{4\pi}{3}\).`,
            T`<i>Note:</i> some answer keys print \(\tfrac{2\pi}{3}\) for (b) because they use \(r\) instead of \(r^2=4\).`,
          ],
        },
      },
      {
        id: '129', label: 'Exercise 129', topic: 'Mixed partials that differ',
        instr: T`Consider the function defined below.`,
        statement: T`\[f(x,y)=\begin{cases}\dfrac{xy(x^2-y^2)}{x^2+y^2}, & (x,y)\neq(0,0)\\ 0, & (x,y)=(0,0)\end{cases}\]`,
        parts: [
          { label: '(a)', prompt: T`\(f_x(x,y)\) for \((x,y)\neq(0,0)\)`, answer: ex(T`f_x=`, XY, (v) => (v.y * (v.x ** 4 + 4 * v.x * v.x * v.y * v.y - v.y ** 4)) / (v.x * v.x + v.y * v.y) ** 2, T`\dfrac{y(x^4+4x^2y^2-y^4)}{(x^2+y^2)^2}`,
            [T`\frac{y\left(x^4+4x^2y^2-y^4\right)}{\left(x^2+y^2\right)^2}`, T`\frac{\left(x^2+y^2\right)\left(3x^2y-y^3\right)-\left(x^3y-xy^3\right)2x}{\left(x^2+y^2\right)^2}`], [T`\frac{3x^2y-y^3}{x^2+y^2}`]) },
          { label: '(b)', prompt: T`\(f_y(x,y)\) for \((x,y)\neq(0,0)\)`, answer: ex(T`f_y=`, XY, (v) => (v.x * (v.x ** 4 - 4 * v.x * v.x * v.y * v.y - v.y ** 4)) / (v.x * v.x + v.y * v.y) ** 2, T`\dfrac{x(x^4-4x^2y^2-y^4)}{(x^2+y^2)^2}`,
            [T`\frac{x\left(x^4-4x^2y^2-y^4\right)}{\left(x^2+y^2\right)^2}`], [T`\frac{x\left(x^4+4x^2y^2-y^4\right)}{\left(x^2+y^2\right)^2}`]) },
          { label: '(c)', prompt: T`\(f_x(0,0)\) (use the definition)`, answer: num(T`f_x(0,0)=`, 0, '0', ['0'], ['1']) },
          { label: '(d)', prompt: T`\(f_{xy}(0,0)\)`, answer: num(T`f_{xy}(0,0)=`, -1, '-1', ['-1'], ['1', '0']) },
          { label: '(e)', prompt: T`\(f_{yx}(0,0)\)`, answer: num(T`f_{yx}(0,0)=`, 1, '1', ['1'], ['-1', '0']) },
          { label: '(f)', prompt: T`What does Theorem 13.3 tell you?`, answer: { type: 'choice', correct: 1, options: [
            T`Nothing — mixed partials are always equal`,
            T`Since \(f_{xy}(0,0)\neq f_{yx}(0,0)\), at least one of \(f_{xy}\), \(f_{yx}\) is not continuous at \((0,0)\)`,
            T`\(f\) itself is not continuous at \((0,0)\)`] } },
        ],
        solution: {
          steps: [
            T`(a), (b) Quotient Rule with numerator \(x^3y-xy^3\): \[f_x=\frac{(x^2+y^2)(3x^2y-y^3)-(x^3y-xy^3)(2x)}{(x^2+y^2)^2}=\frac{y(x^4+4x^2y^2-y^4)}{(x^2+y^2)^2}\] and similarly \(f_y=\dfrac{x(x^4-4x^2y^2-y^4)}{(x^2+y^2)^2}\).`,
            T`(c) \(f(\Delta x,0)=0\), so \(f_x(0,0)=\displaystyle\lim_{\Delta x\to0}\frac{0-0}{\Delta x}=0\). Likewise \(f_y(0,0)=0\).`,
            T`(d) \(f_x(0,\Delta y)=\dfrac{\Delta y(-\Delta y^4)}{\Delta y^4}=-\Delta y\), so \(f_{xy}(0,0)=\displaystyle\lim_{\Delta y\to0}\frac{-\Delta y-0}{\Delta y}=-1\).`,
            T`(e) \(f_y(\Delta x,0)=\dfrac{\Delta x(\Delta x^4)}{\Delta x^4}=\Delta x\), so \(f_{yx}(0,0)=\displaystyle\lim_{\Delta x\to0}\frac{\Delta x-0}{\Delta x}=1\).`,
            T`(f) Theorem 13.3 says continuous mixed partials are equal. Here they differ, so \(f_{xy}\) or \(f_{yx}\) (or both) is not continuous at \((0,0)\).`,
          ],
        },
      },
      {
        id: '131', label: 'Exercise 131', topic: 'A partial derivative at the origin',
        instr: T`Consider the function \(f(x,y)=(x^2+y^2)^{2/3}\).`,
        statement: T`Show that \[f_x(x,y)=\begin{cases}\dfrac{4x}{3(x^2+y^2)^{1/3}}, & (x,y)\neq(0,0)\\ 0, & (x,y)=(0,0)\end{cases}\]`,
        parts: [
          { label: '(a)', prompt: T`\(f_x(x,y)\) for \((x,y)\neq(0,0)\)`, answer: ex(T`f_x=`, XY, (v) => (4 * v.x) / (3 * Math.cbrt(v.x * v.x + v.y * v.y)), T`\dfrac{4x}{3(x^2+y^2)^{1/3}}`,
            [T`\frac{4x}{3\left(x^2+y^2\right)^{\frac{1}{3}}}`, T`\frac{2}{3}\left(x^2+y^2\right)^{-\frac{1}{3}}\cdot2x`], [T`\frac{2}{3}\left(x^2+y^2\right)^{-\frac{1}{3}}`]) },
          { label: '(b)', prompt: T`\(f_x(0,0)\) (use the definition)`, answer: num(T`f_x(0,0)=`, 0, '0', ['0'], ['1']) },
        ],
        solution: {
          steps: [
            T`For \((x,y)\neq(0,0)\), the Power and Chain Rules give \[f_x=\tfrac23(x^2+y^2)^{-1/3}(2x)=\frac{4x}{3(x^2+y^2)^{1/3}}\]`,
            T`At the origin the formula has \(0\) in the denominator, so use the definition: \[f_x(0,0)=\lim_{\Delta x\to0}\frac{f(\Delta x,0)-f(0,0)}{\Delta x}=\lim_{\Delta x\to0}\frac{(\Delta x^2)^{2/3}}{\Delta x}=\lim_{\Delta x\to0}\frac{|\Delta x|^{4/3}}{\Delta x}=0\]`,
          ],
        },
      },
    ],
  };
})();

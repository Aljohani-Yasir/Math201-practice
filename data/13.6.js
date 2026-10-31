/* Section 13.6 — Directional Derivatives and Gradients. */
(function () {
  const T = String.raw;
  const { sqrt, tan, cos } = Math;
  const num = (prefix, value, display, ok, no, extra) => Object.assign({ type: 'number', prefix, value, display, tests: { ok, no } }, extra);
  const vec = (prefix, value, display, ok, no, mode) => ({ type: 'vector', prefix, value, display, mode, tests: { ok, no } });
  const sec2 = 1 / (cos(2) * cos(2));
  const r13 = sqrt(13);

  window.M201.sections['13.6'] = {
    id: '13.6',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Directional Derivatives and Gradients',
    ideas: [
      { t: 'Gradient', b: T`\(\nabla f=\langle f_x,f_y\rangle\) (add \(f_z\) in 3D). It is a vector — evaluate it at the point.` },
      { t: 'Directional derivative', b: T`\(D_{\mathbf u}f=\nabla f\cdot\mathbf u\), where \(\mathbf u\) must be a <b>unit</b> vector. Normalize \(\mathbf v\) (or \(\overrightarrow{PQ}\)) first: \(\mathbf u=\mathbf v/\|\mathbf v\|\).` },
      { t: 'Using an angle', b: T`\(\mathbf u=\cos\theta\,\mathbf i+\sin\theta\,\mathbf j\), so \(D_{\mathbf u}f=f_x\cos\theta+f_y\sin\theta\).` },
      { t: 'Fastest increase', b: T`\(f\) increases fastest in the direction of \(\nabla f\); the maximum rate is \(\|\nabla f\|\). Fastest decrease: \(-\nabla f\), rate \(-\|\nabla f\|\).` },
      { t: 'Normal to level curves', b: T`\(\nabla f(P)\) is perpendicular to the level curve \(f(x,y)=c\) through \(P\). The tangent line is \(f_x(x-x_0)+f_y(y-y_0)=0\).` },
      { t: 'When ∇f = 0', b: T`Every directional derivative is \(0\) at that point (a flat spot on the surface).` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Directional derivative from an angle',
        instr: T`Find the directional derivative of the function at \(P\) in the direction of the unit vector \(\mathbf u=\cos\theta\,\mathbf i+\sin\theta\,\mathbf j\).`,
        statement: T`\[f(x,y)=\sin(2x+y),\qquad P(0,\pi),\qquad \theta=-\tfrac{5\pi}{6}\]`,
        parts: [{ answer: num(T`D_{\mathbf u}f(P)=`, sqrt(3) + 0.5, T`\sqrt3+\tfrac12=\tfrac{2\sqrt3+1}{2}\approx2.232`, [T`\sqrt3+\frac{1}{2}`, T`\frac{2\sqrt3+1}{2}`, '2.232'], [T`-\sqrt3-\frac{1}{2}`, T`\sqrt3-\frac{1}{2}`]) }],
        solution: {
          steps: [
            T`\(\mathbf u=\cos\!\left(-\tfrac{5\pi}{6}\right)\mathbf i+\sin\!\left(-\tfrac{5\pi}{6}\right)\mathbf j=-\tfrac{\sqrt3}{2}\,\mathbf i-\tfrac12\,\mathbf j\).`,
            T`\(f_x=2\cos(2x+y)\), \(f_y=\cos(2x+y)\). At \((0,\pi)\): \(\cos\pi=-1\), so \(f_x=-2\), \(f_y=-1\).`,
            T`\(D_{\mathbf u}f=(-2)\left(-\tfrac{\sqrt3}{2}\right)+(-1)\left(-\tfrac12\right)=\sqrt3+\tfrac12\approx2.232\).`,
          ],
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Directional derivative along a vector',
        instr: T`Find the directional derivative of the function at \(P\) in the direction of \(\mathbf v\).`,
        statement: T`\[g(x,y)=\sqrt{x^2+y^2},\qquad P(3,4),\qquad \mathbf v=3\mathbf i-4\mathbf j\]`,
        parts: [{ answer: num(T`D_{\mathbf u}g(P)=`, -7 / 25, T`-\tfrac{7}{25}`, [T`-\frac{7}{25}`, '-0.28'], ['-7', T`\frac{7}{25}`, '-1.4']) }],
        solution: {
          steps: [
            T`Normalize: \(\|\mathbf v\|=5\), so \(\mathbf u=\tfrac35\,\mathbf i-\tfrac45\,\mathbf j\).`,
            T`\(\nabla g=\left\langle\dfrac{x}{\sqrt{x^2+y^2}},\dfrac{y}{\sqrt{x^2+y^2}}\right\rangle\); at \((3,4)\): \(\left\langle\tfrac35,\tfrac45\right\rangle\).`,
            T`\(D_{\mathbf u}g=\tfrac35\cdot\tfrac35+\tfrac45\cdot\left(-\tfrac45\right)=\tfrac{9}{25}-\tfrac{16}{25}=-\tfrac{7}{25}\).`,
          ],
        },
      },
      {
        id: '12', label: 'Exercise 12', topic: 'Directional derivative toward a point',
        instr: T`Find the directional derivative of the function at \(P\) in the direction of \(\overrightarrow{PQ}\).`,
        statement: T`\[f(x,y)=\cos(x+y),\qquad P(0,\pi),\qquad Q\!\left(\tfrac{\pi}{2},0\right)\]`,
        parts: [{ answer: num(T`D_{\mathbf u}f(P)=`, 0, '0', ['0'], ['1', '-1']) }],
        solution: {
          steps: [
            T`\(\overrightarrow{PQ}=\left\langle\tfrac{\pi}{2},-\pi\right\rangle\), so \(\mathbf u=\tfrac{1}{\sqrt5}\mathbf i-\tfrac{2}{\sqrt5}\mathbf j\).`,
            T`\(\nabla f=\langle-\sin(x+y),-\sin(x+y)\rangle\). At \((0,\pi)\): \(\sin\pi=0\), so \(\nabla f=\mathbf 0\).`,
            T`Therefore \(D_{\mathbf u}f=\mathbf 0\cdot\mathbf u=0\) — in every direction.`,
          ],
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Gradient at a point',
        instr: T`Find the gradient of the function at the given point.`,
        statement: T`\[z=\frac{\ln(x^2-y)}{x}-4,\qquad (2,\,3)\]`,
        parts: [{ answer: vec(T`\nabla z(2,3)=`, [2, -0.5], T`\langle 2,\,-\tfrac12\rangle=2\mathbf i-\tfrac12\mathbf j`, [['2', T`-\frac{1}{2}`]], [['2', T`\frac{1}{2}`], [T`-\frac{1}{2}`, '2']]) }],
        solution: {
          steps: [
            T`Quotient Rule: \[z_x=\frac{\frac{2x}{x^2-y}\cdot x-\ln(x^2-y)}{x^2}=\frac{2}{x^2-y}-\frac{\ln(x^2-y)}{x^2},\qquad z_y=\frac{-1}{x(x^2-y)}\]`,
            T`At \((2,3)\): \(x^2-y=1\) and \(\ln1=0\). So \(z_x=2\) and \(z_y=-\tfrac12\).`,
            T`\(\nabla z(2,3)=2\mathbf i-\tfrac12\mathbf j\).`,
          ],
        },
      },
      {
        id: '20', label: 'Exercise 20', topic: 'Gradient in three variables',
        instr: T`Find the gradient of the function at the given point.`,
        statement: T`\[w=x\tan(y+z),\qquad (4,\,3,\,-1)\]`,
        parts: [{ answer: vec(T`\nabla w=`, [tan(2), 4 * sec2, 4 * sec2], T`\langle\tan2,\ 4\sec^2 2,\ 4\sec^2 2\rangle\approx\langle-2.185,\ 23.10,\ 23.10\rangle`,
          [[T`\tan2`, T`4\sec^22`, T`4\sec^22`], ['-2.185', '23.1', '23.1']], [[T`\tan2`, T`\sec^22`, T`\sec^22`], [T`\tan2`, '4', '4']]) }],
        solution: {
          steps: [
            T`\(w_x=\tan(y+z)\), \(w_y=x\sec^2(y+z)\), \(w_z=x\sec^2(y+z)\).`,
            T`At \((4,3,-1)\): \(y+z=2\) (radians).`,
            T`\(\nabla w=\tan2\,\mathbf i+4\sec^2 2\,\mathbf j+4\sec^2 2\,\mathbf k\approx-2.185\,\mathbf i+23.10\,\mathbf j+23.10\,\mathbf k\).`,
          ],
        },
      },
      {
        id: '24', label: 'Exercise 24', topic: 'Directional derivative in 3D',
        instr: T`Use the gradient to find the directional derivative of the function at \(P\) in the direction of \(\mathbf v\).`,
        statement: T`\[f(x,y,z)=xy+yz+xz,\qquad P(1,2,-1),\qquad \mathbf v=2\mathbf i+\mathbf j-\mathbf k\]`,
        parts: [{ answer: num(T`D_{\mathbf u}f(P)=`, -1 / sqrt(6), T`-\tfrac{1}{\sqrt6}=-\tfrac{\sqrt6}{6}\approx-0.408`, [T`-\frac{\sqrt6}{6}`, T`-\frac{1}{\sqrt6}`, '-0.408'], ['-1', T`\frac{1}{\sqrt6}`]) }],
        solution: {
          steps: [
            T`\(\nabla f=\langle y+z,\ x+z,\ x+y\rangle\). At \((1,2,-1)\): \(\nabla f=\langle1,0,3\rangle\).`,
            T`\(\|\mathbf v\|=\sqrt6\), so \(\mathbf u=\tfrac{1}{\sqrt6}\langle2,1,-1\rangle\).`,
            T`\(D_{\mathbf u}f=\tfrac{1}{\sqrt6}(2+0-3)=-\tfrac{1}{\sqrt6}=-\tfrac{\sqrt6}{6}\).`,
          ],
        },
      },
      {
        id: '28', label: 'Exercise 28', topic: 'Directional derivative toward a point (3D)',
        instr: T`Use the gradient to find the directional derivative of the function at \(P\) in the direction of \(\overrightarrow{PQ}\).`,
        statement: T`\[h(x,y,z)=\ln(x+y+z),\qquad P(1,0,0),\qquad Q(4,3,1)\]`,
        parts: [{ answer: num(T`D_{\mathbf u}h(P)=`, 7 / sqrt(19), T`\tfrac{7}{\sqrt{19}}=\tfrac{7\sqrt{19}}{19}\approx1.606`, [T`\frac{7\sqrt{19}}{19}`, T`\frac{7}{\sqrt{19}}`, '1.606'], ['7', T`\frac{7}{19}`]) }],
        solution: {
          steps: [
            T`\(\overrightarrow{PQ}=\langle3,3,1\rangle\), \(\|\overrightarrow{PQ}\|=\sqrt{19}\), so \(\mathbf u=\tfrac{1}{\sqrt{19}}\langle3,3,1\rangle\).`,
            T`\(\nabla h=\dfrac{1}{x+y+z}\langle1,1,1\rangle\); at \((1,0,0)\): \(\langle1,1,1\rangle\).`,
            T`\(D_{\mathbf u}h=\tfrac{1}{\sqrt{19}}(3+3+1)=\tfrac{7}{\sqrt{19}}\approx1.606\).`,
          ],
        },
      },
      {
        id: '29', label: 'Exercise 29', topic: 'Maximum directional derivative',
        instr: T`Find the gradient of the function and the maximum value of the directional derivative at the given point.`,
        statement: T`\[f(x,y)=y^2-x\sqrt y,\qquad (0,\,3)\]`,
        parts: [
          { label: '(a)', answer: vec(T`\nabla f(0,3)=`, [-sqrt(3), 6], T`\langle-\sqrt3,\ 6\rangle`, [[T`-\sqrt3`, '6']], [[T`\sqrt3`, '6'], ['0', '6']]) },
          { label: '(b)', prompt: 'Maximum value of the directional derivative', answer: num(T`\|\nabla f\|=`, sqrt(39), T`\sqrt{39}\approx6.245`, [T`\sqrt{39}`, '6.245'], ['39', '6']) },
        ],
        solution: {
          steps: [
            T`\(f_x=-\sqrt y\), \(f_y=2y-\dfrac{x}{2\sqrt y}\). At \((0,3)\): \(\nabla f=-\sqrt3\,\mathbf i+6\,\mathbf j\).`,
            T`The maximum directional derivative is \(\|\nabla f\|=\sqrt{3+36}=\sqrt{39}\), in the direction of \(\nabla f\).`,
          ],
        },
      },
      {
        id: '36', label: 'Exercise 36', topic: 'Maximum directional derivative',
        instr: T`Find the gradient of the function and the maximum value of the directional derivative at the given point.`,
        statement: T`\[w=\frac{1}{\sqrt{1-x^2-y^2-z^2}},\qquad (0,\,0,\,0)\]`,
        parts: [
          { label: '(a)', answer: vec(T`\nabla w(0,0,0)=`, [0, 0, 0], T`\langle0,0,0\rangle=\mathbf 0`, [['0', '0', '0']], [['1', '1', '1']]) },
          { label: '(b)', prompt: 'Maximum value of the directional derivative', answer: num(T`\|\nabla w\|=`, 0, '0', ['0'], ['1']) },
        ],
        solution: {
          steps: [
            T`\(w=(1-x^2-y^2-z^2)^{-1/2}\), so \(w_x=x(1-x^2-y^2-z^2)^{-3/2}\), and similarly \(w_y=y(\cdots)^{-3/2}\), \(w_z=z(\cdots)^{-3/2}\).`,
            T`At the origin all three are \(0\): \(\nabla w=\mathbf 0\).`,
            T`So the maximum directional derivative is \(\|\nabla w\|=0\) — every directional derivative there is \(0\).`,
          ],
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Normal vector to a level curve',
        instr: T`Find a normal vector to the level curve \(f(x,y)=c\) at \(P\).`,
        statement: T`\[f(x,y)=6-2x-3y,\qquad c=6,\qquad P(0,0)\]`,
        parts: [{ answer: vec(T`\mathbf n=`, [-2, -3], T`\nabla f=\langle-2,\,-3\rangle`, [['-2', '-3'], ['2', '3'], ['4', '6']], [['3', '-2'], ['-3', '-2']], 'parallel') }],
        solution: {
          steps: [
            T`The gradient is normal to the level curve: \(\nabla f=-2\mathbf i-3\mathbf j\) (constant everywhere).`,
            T`Check: the level curve \(6-2x-3y=6\) is the line \(2x+3y=0\), whose normal vector is \(\langle2,3\rangle\) — parallel to \(\nabla f\). ✓`,
          ],
        },
      },
      {
        id: '45', label: 'Exercise 45', topic: 'Gradient, unit normal and tangent line',
        instr: T`(a) Find the gradient of the function at \(P\), (b) find a unit normal vector to the level curve \(f(x,y)=c\) at \(P\), (c) find the tangent line to the level curve at \(P\), and (d) sketch the level curve, the unit normal vector, and the tangent line.`,
        statement: T`\[f(x,y)=3x^2-2y^2,\qquad c=1,\qquad P(1,1)\]`,
        parts: [
          { label: '(a)', answer: vec(T`\nabla f(1,1)=`, [6, -4], T`\langle6,\,-4\rangle`, [['6', '-4']], [['6', '4'], ['3', '-2']]) },
          { label: '(b)', answer: vec(T`\mathbf u=`, [3 / r13, -2 / r13], T`\tfrac{1}{\sqrt{13}}\langle3,\,-2\rangle`, [[T`\frac{3}{\sqrt{13}}`, T`-\frac{2}{\sqrt{13}}`], [T`-\frac{3\sqrt{13}}{13}`, T`\frac{2\sqrt{13}}{13}`], ['0.832', '-0.555']], [['6', '-4'], ['3', '-2']], 'unit') },
          { label: '(c)', prompt: 'Tangent line', answer: { type: 'equation', vars: ['x', 'y'], F: (v) => 3 * v.x - 2 * v.y - 1, display: T`3x-2y=1`,
            tests: { ok: ['3x-2y=1', T`y=\frac{3x-1}{2}`, '6(x-1)-4(y-1)=0'], no: ['2x+3y=5', '3x-2y=0'] } } },
          { label: '(d)', prompt: 'Your sketch (self-check)', answer: { type: 'self',
            model: T`<p>The level curve \(3x^2-2y^2=1\) is a hyperbola opening left/right. At \((1,1)\) the unit normal points along \(\langle3,-2\rangle\), and the tangent line \(3x-2y=1\) is perpendicular to it.</p>`,
            figure: { dim: 2, box: [[-3, 3], [-3, 3]], items: [
              { type: 'contour', f: (x, y) => 3 * x * x - 2 * y * y, levels: [1], labels: false, color: '#3b6fe0' },
              { type: 'curve', fn: (t) => [t, (3 * t - 1) / 2], t: [-1.5, 3], color: '#e8833a', dash: 'dash', name: 'Tangent line' },
              { type: 'arrow', a: [1, 1], b: [1 + 3 / r13, 1 - 2 / r13], color: '#d6455d', label: '' },
              { type: 'point', p: [1, 1], label: 'P(1, 1)', pos: 'top left' }] } } },
        ],
        solution: {
          steps: [
            T`(a) \(\nabla f=\langle6x,-4y\rangle\); at \((1,1)\): \(\langle6,-4\rangle\).`,
            T`(b) \(\|\nabla f\|=\sqrt{36+16}=2\sqrt{13}\), so \(\mathbf u=\dfrac{\langle6,-4\rangle}{2\sqrt{13}}=\dfrac{1}{\sqrt{13}}\langle3,-2\rangle\).`,
            T`(c) The tangent line is perpendicular to \(\nabla f\): \(6(x-1)-4(y-1)=0\), i.e. \(3x-2y=1\).`,
          ],
        },
      },
      {
        id: '57', label: 'Exercise 57', topic: 'Direction of maximum increase',
        instr: T`The temperature in degrees Celsius on the surface of a metal plate is \(T(x,y)\), where \(x\) and \(y\) are in centimeters. Find the direction from \(P\) where the temperature increases most rapidly and this rate of increase.`,
        statement: T`\[T(x,y)=80-3x^2-y^2,\qquad P(-1,5)\]`,
        figure: { dim: 2, box: [[-6, 6], [-1, 9]], items: [
          { type: 'contour', f: (x, y) => 80 - 3 * x * x - y * y, levels: [40, 50, 55, 60, 70, 75], labels: true, color: '#e8833a' },
          { type: 'arrow', a: [-1, 5], b: [0.5, 2.5], color: '#d6455d', label: '∇T' },
          { type: 'point', p: [-1, 5], label: 'P', pos: 'top left' }] },
        parts: [
          { label: '(a)', prompt: 'Direction of most rapid increase', answer: vec(T`\nabla T(P)=`, [6, -10], T`6\mathbf i-10\mathbf j`, [['6', '-10'], ['3', '-5']], [['-6', '10'], ['-6', '-10']], 'direction') },
          { label: '(b)', prompt: 'Maximum rate of increase', answer: num(T`\|\nabla T\|=`, sqrt(136), T`2\sqrt{34}\approx11.66^\circ\text{C per cm}`, [T`2\sqrt{34}`, T`\sqrt{136}`, '11.66'], ['136', '16']) },
        ],
        solution: {
          steps: [
            T`\(\nabla T=\langle-6x,-2y\rangle\); at \((-1,5)\): \(\nabla T=6\mathbf i-10\mathbf j\). The temperature rises fastest in this direction.`,
            T`The rate is \(\|\nabla T\|=\sqrt{36+100}=\sqrt{136}=2\sqrt{34}\approx11.66^\circ\)C per cm.`,
          ],
        },
      },
      {
        id: '68', label: 'Exercise 68', topic: 'A directional derivative that fails to exist',
        instr: T`Consider the function below and the unit vector \(\mathbf u=\tfrac{1}{\sqrt2}(\mathbf i+\mathbf j)\).`,
        statement: T`\[f(x,y)=\begin{cases}\dfrac{4xy}{x^2+y^2}, & (x,y)\neq(0,0)\\ 0, & (x,y)=(0,0)\end{cases}\]`,
        parts: [
          { label: '(a)', prompt: T`\(D_{\mathbf u}f(0,0)\)`, answer: { type: 'number', allowDNE: true, dne: true, prefix: T`D_{\mathbf u}f(0,0)=`, tests: { ok: ['DNE'], no: ['0', '2'] } } },
          { label: '(b)', prompt: T`\(D_{\mathbf u}f(0,0)\) if \(f(0,0)\) were defined as \(2\) instead`, answer: { type: 'number', allowDNE: true, prefix: T`D_{\mathbf u}f(0,0)=`, value: 0, display: '0', tests: { ok: ['0'], no: ['DNE', '2'] } } },
        ],
        solution: {
          steps: [
            T`By definition, \(D_{\mathbf u}f(0,0)=\displaystyle\lim_{t\to0}\frac{f\!\left(\tfrac{t}{\sqrt2},\tfrac{t}{\sqrt2}\right)-f(0,0)}{t}\).`,
            T`For \(t\neq0\): \(f\!\left(\tfrac{t}{\sqrt2},\tfrac{t}{\sqrt2}\right)=\dfrac{4(t^2/2)}{t^2}=2\).`,
            T`(a) With \(f(0,0)=0\): the quotient is \(\dfrac{2-0}{t}=\dfrac2t\), which is unbounded — the directional derivative <b>does not exist</b>.`,
            T`(b) With \(f(0,0)=2\): the quotient is \(\dfrac{2-2}{t}=0\), so the directional derivative exists and equals \(0\) (along this line \(f\) is constant).`,
          ],
        },
      },
    ],
  };
})();

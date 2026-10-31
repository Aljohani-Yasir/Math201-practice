/* Section 13.4 — Differentials. */
(function () {
  const T = String.raw;
  const { exp, sin, cos, sqrt, PI } = Math;
  const num = (prefix, value, display, ok, no, extra) => Object.assign({ type: 'number', prefix, value, display, tests: { ok, no } }, extra);
  const ex = (prefix, vars, f, display, ok, no) => ({ type: 'expr', prefix, vars, f, display, tests: { ok, no } });

  const d14 = cos(1) * 0.1 - 2 * sin(1) * 0.05;
  const D14 = 2.1 * cos(1.05) - 2 * cos(1);

  window.M201.sections['13.4'] = {
    id: '13.4',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Differentials',
    ideas: [
      { t: 'Total differential', b: T`\(dz=f_x\,dx+f_y\,dy\) (add \(f_z\,dz\) for three variables). Each term is a partial derivative times the small change in that variable.` },
      { t: 'dz approximates Δz', b: T`For small \(\Delta x=dx\) and \(\Delta y=dy\): \(\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y)\approx dz\).` },
      { t: 'Approximating a number', b: T`Pick \(f\), a nearby "nice" point \((x,y)\), and \(dx,dy\) as the small offsets. Then the change \(\approx dz\).` },
      { t: 'Propagated error', b: T`Measurement errors \(dx,dy\) give an error in the result \(\approx dz\). Use the worst-case signs for the maximum error.` },
      { t: 'Relative error', b: T`Relative error \(=\dfrac{dz}{z}\); multiply by 100 for a percent.` },
      { t: 'Differentiable', b: T`\(f\) is differentiable at a point if \(\Delta z=f_x\Delta x+f_y\Delta y+\varepsilon_1\Delta x+\varepsilon_2\Delta y\) with \(\varepsilon_1,\varepsilon_2\to0\). Differentiable ⇒ continuous.` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Total differential',
        instr: T`Find the total differential.`,
        statement: T`\[z=\tfrac12\left(e^{x^2+y^2}-e^{-x^2-y^2}\right)\]`,
        parts: [{ answer: { type: 'differential', lhs: 'dz', vars: ['x', 'y'],
          fs: [(v) => v.x * (exp(v.x * v.x + v.y * v.y) + exp(-v.x * v.x - v.y * v.y)), (v) => v.y * (exp(v.x * v.x + v.y * v.y) + exp(-v.x * v.x - v.y * v.y))],
          display: T`dz=x\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)dx+y\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)dy`,
          tests: { ok: [[T`x\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)`, T`y\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)`]], no: [[T`x\left(e^{x^2+y^2}-e^{-x^2-y^2}\right)`, T`y\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)`]] } } }],
        solution: {
          steps: [
            T`\(z_x=\tfrac12\left(2xe^{x^2+y^2}-(-2x)e^{-x^2-y^2}\right)=x\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)\). Note the minus signs combine into a plus.`,
            T`By symmetry, \(z_y=y\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)\).`,
            T`\[dz=\left(e^{x^2+y^2}+e^{-x^2-y^2}\right)(x\,dx+y\,dy)\]`,
          ],
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'Total differential in three variables',
        instr: T`Find the total differential.`,
        statement: T`\[w=x^2yz^2+\sin yz\]`,
        parts: [{ answer: { type: 'differential', lhs: 'dw', vars: ['x', 'y', 'z'],
          fs: [(v) => 2 * v.x * v.y * v.z * v.z, (v) => v.x * v.x * v.z * v.z + v.z * cos(v.y * v.z), (v) => 2 * v.x * v.x * v.y * v.z + v.y * cos(v.y * v.z)],
          display: T`dw=2xyz^2\,dx+\left(x^2z^2+z\cos yz\right)dy+\left(2x^2yz+y\cos yz\right)dz`,
          tests: { ok: [['2xyz^2', T`x^2z^2+z\cos\left(yz\right)`, T`2x^2yz+y\cos\left(yz\right)`]], no: [['2xyz^2', T`x^2z^2+\cos\left(yz\right)`, T`2x^2yz+y\cos\left(yz\right)`]] } } }],
        solution: {
          steps: [
            T`\(w_x=2xyz^2\).`,
            T`\(w_y=x^2z^2+z\cos yz\) (chain rule on \(\sin yz\) gives the factor \(z\)).`,
            T`\(w_z=2x^2yz+y\cos yz\).`,
            T`\[dw=2xyz^2\,dx+\left(x^2z^2+z\cos yz\right)dy+\left(2x^2yz+y\cos yz\right)dz\]`,
          ],
        },
      },
      {
        id: '14', label: 'Exercise 14', topic: 'Differential as an approximation',
        instr: T`(a) Find \(f(2,1)\) and \(f(2.1,1.05)\) and calculate \(\Delta z\), and (b) use the total differential \(dz\) to approximate \(\Delta z\).`,
        statement: T`\[f(x,y)=x\cos y\]`,
        parts: [
          { label: '(a)', prompt: T`\(\Delta z=f(2.1,1.05)-f(2,1)\) (4 decimal places)`, answer: num(T`\Delta z=`, D14, T`2.1\cos1.05-2\cos1\approx-0.0357`, ['-0.0357', T`2.1\cos\left(1.05\right)-2\cos\left(1\right)`], ['-0.0301', '0.0357'], { tol: 0.0004 }) },
          { label: '(b)', prompt: T`\(dz\) (4 decimal places)`, answer: num(T`dz=`, d14, T`0.1\cos1-0.1\sin1\approx-0.0301`, ['-0.0301', T`0.1\cos1-0.1\sin1`], ['-0.0357', '0.0301'], { tol: 0.0004 }) },
        ],
        solution: {
          steps: [
            T`(a) \(f(2,1)=2\cos1\approx1.0806\) and \(f(2.1,1.05)=2.1\cos1.05\approx1.0449\), so \(\Delta z\approx-0.0357\).`,
            T`(b) \(dz=f_x\,dx+f_y\,dy=\cos y\,dx-x\sin y\,dy\) with \(x=2,\ y=1,\ dx=0.1,\ dy=0.05\).`,
            T`\(dz=0.1\cos1-2(0.05)\sin1=0.1(\cos1-\sin1)\approx-0.0301\), close to \(\Delta z\).`,
          ],
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Approximating an expression',
        instr: T`Find \(z=f(x,y)\) and use the total differential to approximate the quantity.`,
        statement: T`\[\sin\!\left[(1.05)^2+(0.95)^2\right]-\sin\!\left(1^2+1^2\right)\]`,
        parts: [{ prompt: 'Approximation', answer: num(T`\approx`, 0, '0', ['0'], ['0.05', '-0.05'], { tol: 0.001 }) }],
        solution: {
          steps: [
            T`Let \(z=\sin(x^2+y^2)\) at \(x=1,\ y=1\) with \(dx=0.05,\ dy=-0.05\).`,
            T`\(dz=2x\cos(x^2+y^2)\,dx+2y\cos(x^2+y^2)\,dy=2\cos2\,(0.05)+2\cos2\,(-0.05)=0\).`,
            T`So the quantity is approximately \(0\). (Exact value: about \(-0.0021\) — tiny, as predicted.)`,
          ],
        },
      },
      {
        id: '18', label: 'Exercise 18', topic: 'Approximating an expression',
        instr: T`Find \(z=f(x,y)\) and use the total differential to approximate the quantity.`,
        statement: T`\[\sqrt{(4.03)^2+(3.1)^2}-\sqrt{4^2+3^2}\]`,
        parts: [{ prompt: 'Approximation', answer: num(T`\approx`, 0.084, '0.084', ['0.084', T`\frac{0.42}{5}`], ['0.13', '0.42'], { tol: 0.0005 }) }],
        solution: {
          steps: [
            T`Let \(z=\sqrt{x^2+y^2}\) at \(x=4,\ y=3\) (where \(z=5\)), with \(dx=0.03,\ dy=0.1\).`,
            T`\(dz=\dfrac{x\,dx+y\,dy}{\sqrt{x^2+y^2}}=\dfrac{4(0.03)+3(0.1)}{5}=\dfrac{0.42}{5}=0.084\).`,
          ],
        },
      },
      {
        id: '21', label: 'Exercise 21', topic: 'Differential of an area',
        instr: T`The area of a rectangle is \(A=lh\). The possible errors in the length and height are \(\Delta l\) and \(\Delta h\).`,
        statement: T`Find \(dA\) and identify the regions whose areas are given by the terms of \(dA\). What region represents the difference between \(\Delta A\) and \(dA\)?`,
        parts: [
          { label: '(a)', answer: { type: 'differential', lhs: 'dA', vars: ['l', 'h'], fs: [(v) => v.h, (v) => v.l], display: T`dA=h\,dl+l\,dh`,
            tests: { ok: [['h', 'l']], no: [['l', 'h'], ['lh', 'lh']] } } },
          { label: '(b)', prompt: T`\(\Delta A-dA\) is the area of…`, answer: { type: 'choice', correct: 2, options: [
            T`the strip of width \(\Delta l\) along the side (area \(h\,\Delta l\))`,
            T`the strip of height \(\Delta h\) along the top (area \(l\,\Delta h\))`,
            T`the small corner rectangle (area \(\Delta l\,\Delta h\))`] } },
        ],
        solution: {
          steps: [
            T`\(dA=A_l\,dl+A_h\,dh=h\,dl+l\,dh\).`,
            T`\(h\,dl\) is the area of the thin strip added on the side, and \(l\,dh\) is the strip added on top.`,
            T`The exact change is \(\Delta A=(l+\Delta l)(h+\Delta h)-lh=h\Delta l+l\Delta h+\Delta l\Delta h\). So \(\Delta A-dA=\Delta l\,\Delta h\): the small corner rectangle.`,
          ],
        },
      },
      {
        id: '22', label: 'Exercise 22', topic: 'Differential of a volume',
        instr: T`The volume of a right circular cylinder is \(V=\pi r^2h\). The possible errors in the radius and height are \(\Delta r\) and \(\Delta h\).`,
        statement: T`Find \(dV\) and identify the solids whose volumes are given by the terms of \(dV\). What solid represents the difference between \(\Delta V\) and \(dV\)?`,
        parts: [
          { label: '(a)', answer: { type: 'differential', lhs: 'dV', vars: ['r', 'h'], fs: [(v) => 2 * PI * v.r * v.h, (v) => PI * v.r * v.r], display: T`dV=2\pi rh\,dr+\pi r^2\,dh`,
            tests: { ok: [[T`2\pi rh`, T`\pi r^2`]], no: [[T`\pi r^2`, T`2\pi rh`], [T`2\pi r`, T`\pi r^2`]] } } },
          { label: '(b)', prompt: T`\(\Delta V-dV\) is (approximately) the volume of…`, answer: { type: 'choice', correct: 2, options: [
            T`the thin shell around the side (\(2\pi rh\,\Delta r\))`,
            T`the thin disk on top (\(\pi r^2\,\Delta h\))`,
            T`the thin ring at the top edge, of thickness \(\Delta r\) and height \(\Delta h\)`] } },
        ],
        solution: {
          steps: [
            T`\(dV=V_r\,dr+V_h\,dh=2\pi rh\,dr+\pi r^2\,dh\).`,
            T`\(2\pi rh\,dr\): a cylindrical shell of thickness \(dr\) around the side. \(\pi r^2\,dh\): a disk of thickness \(dh\) on top.`,
            T`\(\Delta V-dV=\pi(2r\,\Delta r+\Delta r^2)\Delta h+\pi\Delta r^2h\): mainly the ring at the top outer edge (thickness \(\Delta r\), height \(\Delta h\)), plus tiny higher-order pieces.`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Propagated error in a volume',
        instr: T`The possible error in measuring each dimension of a rectangular box is \(\pm0.02\) inch. The dimensions are 8 in by 5 in by 12 in.`,
        statement: T`Approximate the propagated error and the relative error in the calculated volume of the box.`,
        parts: [
          { label: '(a)', prompt: 'Propagated error', answer: num(T`dV=\pm`, 3.92, T`3.92\ \text{in}^3`, ['3.92'], ['0.02', '480'], { tol: 0.005, suffix: T`\text{in}^3` }) },
          { label: '(b)', prompt: 'Relative error (as a percent)', answer: num(T`\dfrac{dV}{V}\approx`, (100 * 3.92) / 480, T`0.82\%`, ['0.82', '0.817'], ['8.2', '0.0082'], { tol: 0.01, suffix: T`\%` }) },
        ],
        solution: {
          steps: [
            T`\(V=xyz=8\cdot5\cdot12=480\ \text{in}^3\), and \(dV=yz\,dx+xz\,dy+xy\,dz\).`,
            T`With \(dx=dy=dz=\pm0.02\): \(dV=(60+96+40)(0.02)=196(0.02)=3.92\ \text{in}^3\).`,
            T`Relative error: \(\dfrac{3.92}{480}\approx0.0082\), about \(0.82\%\).`,
          ],
        },
      },
      {
        id: '24', label: 'Exercise 24', topic: 'Propagated error in a volume',
        instr: T`The possible error in measuring each dimension of a right circular cylinder is \(\pm0.05\) cm. The radius is 3 cm and the height is 10 cm.`,
        statement: T`Approximate the propagated error and the relative error in the calculated volume of the cylinder.`,
        parts: [
          { label: '(a)', prompt: 'Propagated error', answer: num(T`dV=\pm`, 3.45 * PI, T`3.45\pi\approx10.84\ \text{cm}^3`, [T`3.45\pi`, '10.84'], ['3', '90'], { tol: 0.02, suffix: T`\text{cm}^3` }) },
          { label: '(b)', prompt: 'Relative error (as a percent)', answer: num(T`\dfrac{dV}{V}\approx`, (100 * 3.45) / 90, T`3.83\%`, ['3.83', '3.8'], ['0.0383', '38.3'], { tol: 0.05, suffix: T`\%` }) },
        ],
        solution: {
          steps: [
            T`\(V=\pi r^2h=90\pi\ \text{cm}^3\) and \(dV=2\pi rh\,dr+\pi r^2\,dh\).`,
            T`\(dV=2\pi(3)(10)(0.05)+\pi(9)(0.05)=3\pi+0.45\pi=3.45\pi\approx10.84\ \text{cm}^3\).`,
            T`Relative error: \(\dfrac{3.45\pi}{90\pi}\approx0.0383\), about \(3.83\%\).`,
          ],
        },
      },
      {
        id: '28', label: 'Exercise 28', topic: 'Change in resistance',
        instr: T`The total resistance \(R\) of two resistors connected in parallel is given by \(\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}\).`,
        statement: T`Approximate the change in \(R\) as \(R_1\) is increased from 10 ohms to 10.5 ohms and \(R_2\) is decreased from 15 ohms to 13 ohms.`,
        parts: [{ prompt: 'Change in R', answer: num(T`dR\approx`, -0.14, T`-0.14\ \Omega`, ['-0.14'], ['0.14', '0.5'], { tol: 0.002, suffix: T`\Omega` }) }],
        solution: {
          steps: [
            T`Solve for \(R\): \(R=\dfrac{R_1R_2}{R_1+R_2}\). Then \(\dfrac{\partial R}{\partial R_1}=\dfrac{R_2^2}{(R_1+R_2)^2}\) and \(\dfrac{\partial R}{\partial R_2}=\dfrac{R_1^2}{(R_1+R_2)^2}\).`,
            T`At \(R_1=10,\ R_2=15\): \(\dfrac{225}{625}=0.36\) and \(\dfrac{100}{625}=0.16\).`,
            T`\(dR=0.36(0.5)+0.16(-2)=0.18-0.32=-0.14\) ohm.`,
          ],
        },
      },
      {
        id: '36', label: 'Exercise 36', topic: 'Showing differentiability',
        instr: T`Show that the function is differentiable by finding values of \(\varepsilon_1\) and \(\varepsilon_2\) as designated in the definition of differentiability, and verify that both approach 0 as \((\Delta x,\Delta y)\to(0,0)\).`,
        statement: T`\[f(x,y)=x^2+y^2\]`,
        parts: [
          { label: '(a)', answer: ex(T`f_x=`, ['x', 'y'], (v) => 2 * v.x, '2x', ['2x'], ['x^2', '2y']) },
          { label: '(b)', answer: ex(T`f_y=`, ['x', 'y'], (v) => 2 * v.y, '2y', ['2y'], ['2x']) },
          { label: '(c)', prompt: T`Choose \(\varepsilon_1,\varepsilon_2\)`, answer: { type: 'choice', correct: 0, options: [
            T`\(\varepsilon_1=\Delta x,\ \varepsilon_2=\Delta y\)`, T`\(\varepsilon_1=2x,\ \varepsilon_2=2y\)`, T`\(\varepsilon_1=\Delta x^2,\ \varepsilon_2=\Delta y^2\)`] } },
        ],
        solution: {
          steps: [
            T`\(\Delta z=(x+\Delta x)^2+(y+\Delta y)^2-(x^2+y^2)=2x\Delta x+\Delta x^2+2y\Delta y+\Delta y^2\).`,
            T`Write it as \(\Delta z=f_x\Delta x+f_y\Delta y+\varepsilon_1\Delta x+\varepsilon_2\Delta y\) with \(f_x=2x\), \(f_y=2y\), \(\varepsilon_1=\Delta x\), \(\varepsilon_2=\Delta y\).`,
            T`As \((\Delta x,\Delta y)\to(0,0)\), \(\varepsilon_1\to0\) and \(\varepsilon_2\to0\), so \(f\) is differentiable.`,
          ],
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Partials exist but not differentiable',
        instr: T`Show that \(f_x(0,0)\) and \(f_y(0,0)\) both exist but that \(f\) is not differentiable at \((0,0)\).`,
        statement: T`\[f(x,y)=\begin{cases}\dfrac{3x^2y}{x^4+y^2}, & (x,y)\neq(0,0)\\ 0, & (x,y)=(0,0)\end{cases}\]`,
        parts: [
          { label: '(a)', answer: num(T`f_x(0,0)=`, 0, '0', ['0'], ['3']) },
          { label: '(b)', answer: num(T`f_y(0,0)=`, 0, '0', ['0'], ['3']) },
          { label: '(c)', prompt: T`Limit of \(f\) as \((x,y)\to(0,0)\) along the parabola \(y=x^2\)`, answer: num('', 1.5, T`\tfrac32`, [T`\frac{3}{2}`, '1.5'], ['0', '3']) },
          { label: '(d)', prompt: T`Why is \(f\) not differentiable at \((0,0)\)?`, answer: { type: 'choice', correct: 1, options: [
            'Because the partial derivatives do not exist there',
            T`Because \(f\) is not continuous at \((0,0)\), and differentiable functions are continuous`,
            T`Because \(f(0,0)=0\)`] } },
        ],
        solution: {
          steps: [
            T`\(f(\Delta x,0)=0\), so \(f_x(0,0)=\displaystyle\lim_{\Delta x\to0}\frac{0-0}{\Delta x}=0\). Similarly \(f(0,\Delta y)=0\) gives \(f_y(0,0)=0\).`,
            T`Along \(y=x^2\): \(f=\dfrac{3x^2\cdot x^2}{x^4+x^4}=\dfrac32\), but \(f(0,0)=0\).`,
            T`So \(f\) is not continuous at the origin. A differentiable function must be continuous, so \(f\) is <b>not differentiable</b> at \((0,0)\) even though both partials exist.`,
          ],
        },
      },
    ],
  };
})();

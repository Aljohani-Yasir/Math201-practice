/* Section 13.5 — Chain Rules for Functions of Several Variables. */
(function () {
  const T = String.raw;
  const { exp, sin, cos, log, sqrt } = Math;
  const sec2 = (u) => 1 / (cos(u) * cos(u));
  const ex = (prefix, vars, f, display, ok, no, domain) => ({ type: 'expr', prefix, vars, f, display, domain, tests: { ok, no } });
  const num = (prefix, value, display, ok, no) => ({ type: 'number', prefix, value, display, tests: { ok, no } });

  window.M201.sections['13.5'] = {
    id: '13.5',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Chain Rules for Functions of Several Variables',
    ideas: [
      { t: 'One parameter', b: T`\(w=f(x,y)\), \(x,y\) depend on \(t\): \[\frac{dw}{dt}=\frac{\partial w}{\partial x}\frac{dx}{dt}+\frac{\partial w}{\partial y}\frac{dy}{dt}\]` },
      { t: 'Two parameters', b: T`\(x,y\) depend on \(s,t\): \(\dfrac{\partial w}{\partial s}=w_x\,x_s+w_y\,y_s\) and \(\dfrac{\partial w}{\partial t}=w_x\,x_t+w_y\,y_t\). One term per path in the tree diagram.` },
      { t: 'Check by substituting', b: T`You can also write \(w\) directly in terms of \(t\) (or \(s,t\)) and differentiate. Both methods must agree.` },
      { t: 'Implicit dy/dx', b: T`For \(F(x,y)=0\): \(\dfrac{dy}{dx}=-\dfrac{F_x}{F_y}\). Move everything to one side first.` },
      { t: 'Implicit partials', b: T`For \(F(x,y,z)=0\): \(\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}\), \(\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}\). Same idea with more variables.` },
      { t: 'Homogeneous functions', b: T`\(f(tx,ty)=t^nf(x,y)\) means degree \(n\), and then \(xf_x+yf_y=nf\) (Euler's theorem).` },
    ],
    questions: [
      {
        id: '4', label: 'Exercise 4', topic: 'Chain Rule with one parameter',
        instr: T`Find \(dw/dt\) using the appropriate Chain Rule. Evaluate \(dw/dt\) at the given value of \(t\).`,
        statement: T`\[w=\sqrt{x^2+y^2},\qquad x=\cos t,\ \ y=e^t,\qquad t=0\]`,
        parts: [
          { label: '(a)', prompt: T`\(dw/dt\) in terms of \(t\)`, answer: ex(T`\dfrac{dw}{dt}=`, ['t'], (v) => (-sin(v.t) * cos(v.t) + exp(2 * v.t)) / sqrt(cos(v.t) ** 2 + exp(2 * v.t)), T`\dfrac{e^{2t}-\sin t\cos t}{\sqrt{\cos^2t+e^{2t}}}`,
            [T`\frac{e^{2t}-\sin t\cos t}{\sqrt{\cos^2t+e^{2t}}}`, T`\frac{-\cos t\sin t+e^te^t}{\sqrt{\cos^2\left(t\right)+e^{2t}}}`], [T`\frac{e^{2t}+\sin t\cos t}{\sqrt{\cos^2t+e^{2t}}}`]) },
          { label: '(b)', prompt: T`Value at \(t=0\)`, answer: num(T`\dfrac{dw}{dt}\Big|_{t=0}=`, Math.SQRT1_2, T`\tfrac{\sqrt2}{2}`, [T`\frac{\sqrt2}{2}`, T`\frac{1}{\sqrt2}`, '0.7071'], ['1', T`\sqrt2`]) },
        ],
        solution: {
          steps: [
            T`\(w_x=\dfrac{x}{\sqrt{x^2+y^2}}\), \(w_y=\dfrac{y}{\sqrt{x^2+y^2}}\), \(\dfrac{dx}{dt}=-\sin t\), \(\dfrac{dy}{dt}=e^t\).`,
            T`\[\frac{dw}{dt}=\frac{x(-\sin t)+y\,e^t}{\sqrt{x^2+y^2}}=\frac{e^{2t}-\sin t\cos t}{\sqrt{\cos^2t+e^{2t}}}\]`,
            T`At \(t=0\): \(x=1,\ y=1\), so \(\dfrac{dw}{dt}=\dfrac{1-0}{\sqrt2}=\dfrac{\sqrt2}{2}\).`,
          ],
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Chain Rule with one parameter',
        instr: T`Find \(dw/dt\) (a) by using the appropriate Chain Rule and (b) by converting \(w\) to a function of \(t\) before differentiating.`,
        statement: T`\[w=x^2+y^2+z^2,\qquad x=\cos t,\ \ y=\sin t,\ \ z=e^t\]`,
        parts: [{ answer: ex(T`\dfrac{dw}{dt}=`, ['t'], (v) => 2 * exp(2 * v.t), T`2e^{2t}`, ['2e^{2t}', T`2e^te^t`], ['e^{2t}', T`2e^{2t}+2`]) }],
        solution: {
          steps: [
            T`(a) \(\dfrac{dw}{dt}=2x(-\sin t)+2y(\cos t)+2z(e^t)=-2\cos t\sin t+2\sin t\cos t+2e^{2t}=2e^{2t}\).`,
            T`(b) Substitute first: \(w=\cos^2t+\sin^2t+e^{2t}=1+e^{2t}\), so \(\dfrac{dw}{dt}=2e^{2t}\). Both methods agree.`,
          ],
        },
      },
      {
        id: '13', label: 'Exercise 13', topic: 'Rate of change of a distance',
        instr: T`The parametric equations for the paths of two objects are given. At what rate is the distance between the two objects changing at the given value of \(t\)?`,
        statement: T`\[\begin{aligned}&\text{First object: } x_1=10\cos2t,\ \ y_1=6\sin2t\\ &\text{Second object: } x_2=7\cos t,\ \ y_2=4\sin t\\ &t=\tfrac{\pi}{2}\end{aligned}\]`,
        figure: { dim: 2, box: [[-11, 11], [-7, 7]], items: [
          { type: 'curve', fn: (t) => [10 * cos(2 * t), 6 * sin(2 * t)], t: [0, Math.PI], name: 'First object', color: '#3b6fe0' },
          { type: 'curve', fn: (t) => [7 * cos(t), 4 * sin(t)], t: [0, 2 * Math.PI], name: 'Second object', color: '#e8833a' },
          { type: 'point', p: [-10, 0], label: 'first, t = π/2', pos: 'top right', color: '#3b6fe0' },
          { type: 'point', p: [0, 4], label: 'second, t = π/2', pos: 'top center', color: '#e8833a' }] },
        parts: [{ prompt: T`\(\dfrac{ds}{dt}\) at \(t=\tfrac{\pi}{2}\)`, answer: num('', -11 / sqrt(29), T`-\dfrac{11\sqrt{29}}{29}\approx-2.04`, [T`-\frac{11\sqrt{29}}{29}`, T`\frac{-22}{\sqrt{116}}`, '-2.043'], [T`\frac{11\sqrt{29}}{29}`, '-22']) }],
        solution: {
          steps: [
            T`Distance: \(s=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}\), so \[\frac{ds}{dt}=\frac{(x_1-x_2)(x_1'-x_2')+(y_1-y_2)(y_1'-y_2')}{s}\]`,
            T`At \(t=\tfrac{\pi}{2}\): \(x_1=-10,\ y_1=0,\ x_2=0,\ y_2=4\), so \(s=\sqrt{100+16}=\sqrt{116}\).`,
            T`Rates: \(x_1'=-20\sin2t=0\), \(y_1'=12\cos2t=-12\), \(x_2'=-7\sin t=-7\), \(y_2'=4\cos t=0\).`,
            T`\[\frac{ds}{dt}=\frac{(-10)(0+7)+(-4)(-12-0)}{\sqrt{116}}=\frac{-70+48}{\sqrt{116}}=\frac{-22}{2\sqrt{29}}=-\frac{11\sqrt{29}}{29}\approx-2.04\]`,
            T`The objects are getting closer at about 2.04 units per unit time.`,
          ],
        },
      },
      {
        id: '18', label: 'Exercise 18', topic: 'Chain Rule with two parameters',
        instr: T`Find \(\partial w/\partial s\) and \(\partial w/\partial t\) using the appropriate Chain Rule. Evaluate each partial derivative at the given values of \(s\) and \(t\).`,
        statement: T`\[w=x^2-y^2,\qquad x=s\cos t,\ \ y=s\sin t,\qquad s=3,\ t=\tfrac{\pi}{4}\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial w}{\partial s}=`, ['s', 't'], (v) => 2 * v.s * cos(2 * v.t), T`2s\cos2t`, [T`2s\cos\left(2t\right)`, T`2s\cos^2t-2s\sin^2t`], [T`2s\sin\left(2t\right)`, T`s\cos\left(2t\right)`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial w}{\partial t}=`, ['s', 't'], (v) => -2 * v.s * v.s * sin(2 * v.t), T`-2s^2\sin2t`, [T`-2s^2\sin\left(2t\right)`, T`-4s^2\sin t\cos t`], [T`2s^2\sin\left(2t\right)`]) },
          { label: '(c)', prompt: T`\(\partial w/\partial s\) at \(s=3,\ t=\tfrac{\pi}{4}\)`, answer: num('', 0, '0', ['0'], ['6']) },
          { label: '(d)', prompt: T`\(\partial w/\partial t\) at \(s=3,\ t=\tfrac{\pi}{4}\)`, answer: num('', -18, '-18', ['-18'], ['18', '0']) },
        ],
        solution: {
          steps: [
            T`\(\dfrac{\partial w}{\partial s}=2x\cos t-2y\sin t=2s\cos^2t-2s\sin^2t=2s\cos2t\).`,
            T`\(\dfrac{\partial w}{\partial t}=2x(-s\sin t)-2y(s\cos t)=-4s^2\sin t\cos t=-2s^2\sin2t\).`,
            T`At \(s=3,\ t=\tfrac{\pi}{4}\): \(\cos\tfrac{\pi}{2}=0\) and \(\sin\tfrac{\pi}{2}=1\), so \(\dfrac{\partial w}{\partial s}=0\) and \(\dfrac{\partial w}{\partial t}=-18\).`,
          ],
        },
      },
      {
        id: '22', label: 'Exercise 22', topic: 'Chain Rule with three intermediate variables',
        instr: T`Find \(\partial w/\partial s\) and \(\partial w/\partial t\) (a) by using the appropriate Chain Rule and (b) by converting \(w\) to a function of \(s\) and \(t\) before differentiating.`,
        statement: T`\[w=x\cos yz,\qquad x=s^2,\ \ y=t^2,\ \ z=s-2t\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial w}{\partial s}=`, ['s', 't'], (v) => { const u = v.s * v.t * v.t - 2 * v.t ** 3; return 2 * v.s * cos(u) - v.s * v.s * v.t * v.t * sin(u); }, T`2s\cos(st^2-2t^3)-s^2t^2\sin(st^2-2t^3)`,
            [T`2s\cos\left(st^2-2t^3\right)-s^2t^2\sin\left(st^2-2t^3\right)`, T`2s\cos\left(t^2\left(s-2t\right)\right)-s^2t^2\sin\left(t^2\left(s-2t\right)\right)`], [T`2s\cos\left(st^2-2t^3\right)`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial w}{\partial t}=`, ['s', 't'], (v) => { const u = v.s * v.t * v.t - 2 * v.t ** 3; return -v.s * v.s * (2 * v.s * v.t - 6 * v.t * v.t) * sin(u); }, T`-s^2(2st-6t^2)\sin(st^2-2t^3)`,
            [T`-s^2\left(2st-6t^2\right)\sin\left(st^2-2t^3\right)`, T`\left(6s^2t^2-2s^3t\right)\sin\left(st^2-2t^3\right)`], [T`s^2\left(2st-6t^2\right)\sin\left(st^2-2t^3\right)`]) },
        ],
        solution: {
          steps: [
            T`Partials of \(w\): \(w_x=\cos yz\), \(w_y=-xz\sin yz\), \(w_z=-xy\sin yz\).`,
            T`\(\dfrac{\partial w}{\partial s}=w_x(2s)+w_y(0)+w_z(1)=2s\cos yz-xy\sin yz=2s\cos(st^2-2t^3)-s^2t^2\sin(st^2-2t^3)\).`,
            T`\(\dfrac{\partial w}{\partial t}=w_y(2t)+w_z(-2)=-2txz\sin yz+2xy\sin yz=-s^2(2st-6t^2)\sin(st^2-2t^3)\), using \(x=s^2,\ y=t^2,\ z=s-2t\).`,
            T`Check by substitution: \(w=s^2\cos(st^2-2t^3)\). Differentiating directly gives the same two results.`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Implicit dy/dx',
        instr: T`Differentiate implicitly to find \(dy/dx\).`,
        statement: T`\[x^2-xy+y^2-x+y=0\]`,
        parts: [{ answer: ex(T`\dfrac{dy}{dx}=`, ['x', 'y'], (v) => (v.y - 2 * v.x + 1) / (2 * v.y - v.x + 1), T`\dfrac{y-2x+1}{2y-x+1}`,
          [T`\frac{y-2x+1}{2y-x+1}`, T`-\frac{2x-y-1}{-x+2y+1}`], [T`\frac{2x-y-1}{2y-x+1}`, T`\frac{y-2x+1}{2y-x-1}`]) }],
        solution: {
          steps: [
            T`Let \(F(x,y)=x^2-xy+y^2-x+y\). Then \(F_x=2x-y-1\) and \(F_y=-x+2y+1\).`,
            T`\[\frac{dy}{dx}=-\frac{F_x}{F_y}=-\frac{2x-y-1}{-x+2y+1}=\frac{y-2x+1}{2y-x+1}\]`,
          ],
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Implicit partial derivatives of z',
        instr: T`Differentiate implicitly to find the first partial derivatives of \(z\).`,
        statement: T`\[\tan(x+y)+\cos z=2\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial z}{\partial x}=`, ['x', 'y', 'z'], (v) => sec2(v.x + v.y) / sin(v.z), T`\dfrac{\sec^2(x+y)}{\sin z}`, [T`\frac{\sec^2\left(x+y\right)}{\sin z}`, T`\frac{1}{\cos^2\left(x+y\right)\sin z}`], [T`-\frac{\sec^2\left(x+y\right)}{\sin z}`], { x: [0.1, 0.6], y: [0.1, 0.6], z: [0.3, 2.5] }) },
          { label: '(b)', answer: ex(T`\dfrac{\partial z}{\partial y}=`, ['x', 'y', 'z'], (v) => sec2(v.x + v.y) / sin(v.z), T`\dfrac{\sec^2(x+y)}{\sin z}`, [T`\frac{\sec^2\left(x+y\right)}{\sin z}`], [T`\frac{\sec\left(x+y\right)}{\sin z}`], { x: [0.1, 0.6], y: [0.1, 0.6], z: [0.3, 2.5] }) },
        ],
        solution: {
          steps: [
            T`Let \(F=\tan(x+y)+\cos z-2\). Then \(F_x=\sec^2(x+y)\), \(F_y=\sec^2(x+y)\), \(F_z=-\sin z\).`,
            T`\[\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}=\frac{\sec^2(x+y)}{\sin z},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}=\frac{\sec^2(x+y)}{\sin z}\]`,
          ],
        },
      },
      {
        id: '34', label: 'Exercise 34', topic: 'Implicit partial derivatives of z',
        instr: T`Differentiate implicitly to find the first partial derivatives of \(z\).`,
        statement: T`\[x\ln y+y^2z+z^2=8\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial z}{\partial x}=`, ['x', 'y', 'z'], (v) => -log(v.y) / (v.y * v.y + 2 * v.z), T`-\dfrac{\ln y}{y^2+2z}`, [T`-\frac{\ln y}{y^2+2z}`, T`\frac{-\ln\left(y\right)}{2z+y^2}`], [T`\frac{\ln y}{y^2+2z}`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial z}{\partial y}=`, ['x', 'y', 'z'], (v) => -(v.x / v.y + 2 * v.y * v.z) / (v.y * v.y + 2 * v.z), T`-\dfrac{x+2y^2z}{y(y^2+2z)}`,
            [T`-\frac{x+2y^2z}{y\left(y^2+2z\right)}`, T`-\frac{\frac{x}{y}+2yz}{y^2+2z}`], [T`-\frac{x+2yz}{y^2+2z}`]) },
        ],
        solution: {
          steps: [
            T`Let \(F=x\ln y+y^2z+z^2-8\). Then \(F_x=\ln y\), \(F_y=\dfrac{x}{y}+2yz\), \(F_z=y^2+2z\).`,
            T`\(\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{\ln y}{y^2+2z}\).`,
            T`\(\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}=-\dfrac{x/y+2yz}{y^2+2z}=-\dfrac{x+2y^2z}{y(y^2+2z)}\).`,
          ],
        },
      },
      {
        id: '37', label: 'Exercise 37', topic: 'Implicit partial derivatives of w',
        instr: T`Differentiate implicitly to find the first partial derivatives of \(w\).`,
        statement: T`\[\cos xy+\sin yz+wz=20\]`,
        parts: [
          { label: '(a)', answer: ex(T`\dfrac{\partial w}{\partial x}=`, ['x', 'y', 'z', 'w'], (v) => (v.y * sin(v.x * v.y)) / v.z, T`\dfrac{y\sin xy}{z}`, [T`\frac{y\sin\left(xy\right)}{z}`], [T`-\frac{y\sin\left(xy\right)}{z}`]) },
          { label: '(b)', answer: ex(T`\dfrac{\partial w}{\partial y}=`, ['x', 'y', 'z', 'w'], (v) => (v.x * sin(v.x * v.y) - v.z * cos(v.y * v.z)) / v.z, T`\dfrac{x\sin xy-z\cos yz}{z}`,
            [T`\frac{x\sin\left(xy\right)-z\cos\left(yz\right)}{z}`, T`\frac{x\sin\left(xy\right)}{z}-\cos\left(yz\right)`], [T`\frac{x\sin\left(xy\right)+z\cos\left(yz\right)}{z}`]) },
          { label: '(c)', answer: ex(T`\dfrac{\partial w}{\partial z}=`, ['x', 'y', 'z', 'w'], (v) => -(v.y * cos(v.y * v.z) + v.w) / v.z, T`-\dfrac{y\cos yz+w}{z}`, [T`-\frac{y\cos\left(yz\right)+w}{z}`], [T`-\frac{y\cos\left(yz\right)}{z}`]) },
        ],
        solution: {
          steps: [
            T`Let \(F=\cos xy+\sin yz+wz-20\). Then \(F_x=-y\sin xy\), \(F_y=-x\sin xy+z\cos yz\), \(F_z=y\cos yz+w\), \(F_w=z\).`,
            T`\(\dfrac{\partial w}{\partial x}=-\dfrac{F_x}{F_w}=\dfrac{y\sin xy}{z}\).`,
            T`\(\dfrac{\partial w}{\partial y}=-\dfrac{F_y}{F_w}=\dfrac{x\sin xy-z\cos yz}{z}\).`,
            T`\(\dfrac{\partial w}{\partial z}=-\dfrac{F_z}{F_w}=-\dfrac{y\cos yz+w}{z}\).`,
          ],
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Homogeneous function',
        instr: T`A function \(f\) is homogeneous of degree \(n\) when \(f(tx,ty)=t^nf(x,y)\). (a) Show that the function is homogeneous and determine \(n\), and (b) show that \(xf_x(x,y)+yf_y(x,y)=nf(x,y)\).`,
        statement: T`\[f(x,y)=2x^2-5xy\]`,
        parts: [
          { label: '(a)', prompt: 'Degree', answer: num('n=', 2, '2', ['2'], ['1', '3']) },
          { label: '(b)', prompt: T`\(xf_x+yf_y\)`, answer: ex(T`xf_x+yf_y=`, ['x', 'y'], (v) => 4 * v.x * v.x - 10 * v.x * v.y, T`4x^2-10xy=2f(x,y)`, ['4x^2-10xy', '2(2x^2-5xy)'], ['2x^2-5xy', '4x^2-5xy']) },
        ],
        solution: {
          steps: [
            T`(a) \(f(tx,ty)=2t^2x^2-5t^2xy=t^2(2x^2-5xy)=t^2f(x,y)\), so \(n=2\).`,
            T`(b) \(f_x=4x-5y\), \(f_y=-5x\). Then \(xf_x+yf_y=4x^2-5xy-5xy=4x^2-10xy=2(2x^2-5xy)=2f(x,y)\). ✓`,
          ],
        },
      },
      {
        id: '44', label: 'Exercise 44', topic: 'Chain Rule from a table of values',
        instr: T`Let \(w=f(x,y)\), \(x=g(s,t)\), and \(y=h(s,t)\), where \(f,g,h\) are differentiable. Use the appropriate Chain Rule and the table of values to find \(w_s(1,2)\).`,
        statement: T`\[\begin{array}{|c|c|c|c|c|c|}\hline g(1,2)&h(1,2)&g_s(1,2)&h_s(1,2)&f_x(4,3)&f_y(4,3)\\ \hline 4&3&-3&5&-5&7\\ \hline\end{array}\]`,
        parts: [{ answer: num(T`w_s(1,2)=`, 50, '50', ['50'], ['-50', '20']) }],
        solution: {
          steps: [
            T`\(w_s=f_x\,g_s+f_y\,h_s\), with \(f_x,f_y\) evaluated at \((x,y)=(g(1,2),h(1,2))=(4,3)\).`,
            T`\(w_s(1,2)=f_x(4,3)\,g_s(1,2)+f_y(4,3)\,h_s(1,2)=(-5)(-3)+(7)(5)=15+35=50\).`,
          ],
        },
      },
      {
        id: '47', label: 'Exercise 47', topic: 'Chain Rule with a general function',
        instr: T`Let \(F(u,v)\) be a function of two variables. Find a formula for \(f'(x)\).`,
        statement: T`(a) \(f(x)=F(4x,\,4)\) &nbsp;&nbsp; (b) \(f(x)=F(-2x,\,x^2)\)`,
        parts: [
          { label: '(a)', answer: { type: 'choice', correct: 1, options: [
            T`\(f'(x)=F_u(4x,4)+F_v(4x,4)\)`, T`\(f'(x)=4F_u(4x,4)\)`, T`\(f'(x)=4F_u(4x,4)+4F_v(4x,4)\)`] } },
          { label: '(b)', answer: { type: 'choice', correct: 0, options: [
            T`\(f'(x)=-2F_u(-2x,x^2)+2xF_v(-2x,x^2)\)`, T`\(f'(x)=-2F_u(-2x,x^2)+x^2F_v(-2x,x^2)\)`, T`\(f'(x)=F_u(-2x,x^2)+F_v(-2x,x^2)\)`] } },
        ],
        solution: {
          steps: [
            T`With \(u=u(x)\) and \(v=v(x)\): \(f'(x)=F_u\,\dfrac{du}{dx}+F_v\,\dfrac{dv}{dx}\).`,
            T`(a) \(u=4x,\ v=4\): \(\dfrac{du}{dx}=4,\ \dfrac{dv}{dx}=0\), so \(f'(x)=4F_u(4x,4)\).`,
            T`(b) \(u=-2x,\ v=x^2\): \(f'(x)=-2F_u(-2x,x^2)+2xF_v(-2x,x^2)\).`,
          ],
        },
      },
    ],
  };
})();

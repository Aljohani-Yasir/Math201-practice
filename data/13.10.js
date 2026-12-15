/* Section 13.10 — Lagrange Multipliers.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, cos, sin, PI } = Math;
  const TAU = 2 * PI;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const txt = (choices) => mcq(choices, null, { text: true });
  const num = (value) => ({ type: 'number', value });
  const BLUE = '#3b6fe0', RED = '#d6455d', ORANGE = '#e8833a', SURF = '#2ba36b', SURF2 = '#9be3c0';
  const s265 = sqrt(265);

  window.M201.sections['13.10'] = {
    id: '13.10',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Lagrange Multipliers',
    ideas: [
      { t: 'The tangency condition', b: T`At a constrained extremum of \(f\) on \(g=c\), the level curve of \(f\) touches the constraint, so \(\nabla f=\lambda\nabla g\).` },
      { t: 'The system to solve', b: T`Solve \(\nabla f=\lambda\nabla g\) together with \(g=c\). Evaluate \(f\) at every solution: the largest is the maximum, the smallest the minimum.` },
      { t: 'Two constraints', b: T`With \(g=c_1\) and \(h=c_2\): \(\nabla f=\lambda\nabla g+\mu\nabla h\), plus both constraints.` },
      { t: 'Distance problems', b: T`Minimise the squared distance \(d^2\) subject to the curve or surface as the constraint.` },
      { t: 'A region like x² + y² ≤ 1', b: T`Check the critical points inside, then use Lagrange multipliers on the boundary.` },
    ],
    questions: [
      {
        id: '4', label: 'Exercise 4', topic: 'One constraint',
        instr: T`Use Lagrange multipliers to find the indicated extremum, assuming that \(x\) and \(y\) are positive.`,
        statement: T`\[\text{Minimize } f(x,y)=2x+y\qquad\text{Constraint: } xy=32\]`,
        parts: [{ answer: mcq([T`f(4,8)=16`, T`f(8,4)=20`, T`f(16,2)=34`, T`f(4\sqrt{2},4\sqrt{2})=12\sqrt{2}`], num(16)) }],
        solution: {
          steps: [
            T`\(\nabla f=\langle2,1\rangle\) and \(\nabla g=\langle y,x\rangle\) for \(g=xy\).`,
            T`\(2=\lambda y\) and \(1=\lambda x\). Dividing: \(\dfrac{2}{1}=\dfrac{y}{x}\), so \(y=2x\).`,
            T`Constraint: \(x(2x)=32\Rightarrow x^2=16\Rightarrow x=4\), \(y=8\).`,
            T`Minimum \(f(4,8)=8+8=16\).`,
          ],
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'One constraint',
        instr: T`Use Lagrange multipliers to find the indicated extremum, assuming that \(x\) and \(y\) are positive.`,
        statement: T`\[\text{Maximize } f(x,y)=2x+2xy+y\qquad\text{Constraint: } 2x+y=100\]`,
        parts: [{ answer: mcq([T`f(25,50)=2600`, T`f(20,60)=2500`, T`f(50,25)=2625`, T`f(10,80)=1700`], num(2600)) }],
        solution: {
          steps: [
            T`\(\nabla f=\langle2+2y,\ 2x+1\rangle=\lambda\langle2,1\rangle\).`,
            T`So \(\lambda=1+y\) and \(\lambda=2x+1\Rightarrow y=2x\).`,
            T`Constraint: \(2x+2x=100\Rightarrow x=25\), \(y=50\).`,
            T`Maximum \(f(25,50)=50+2500+50=2600\). (\((50,25)\) is not on the constraint line.)`,
          ],
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'One constraint',
        instr: T`Use Lagrange multipliers to find the indicated extremum, assuming that \(x\) and \(y\) are positive.`,
        statement: T`\[\text{Maximize } f(x,y)=\sqrt{6-x^2-y^2}\qquad\text{Constraint: } x+y-2=0\]`,
        parts: [{ answer: mcq([T`f(1,1)=2`, T`f(1,1)=4`, T`f(2,0)=\sqrt{2}`, T`f(0,0)=\sqrt{6}`], num(2)) }],
        solution: {
          steps: [
            T`\(f\) is largest exactly where \(6-x^2-y^2\) is largest, so maximise \(F=6-x^2-y^2\) instead.`,
            T`\(\nabla F=\langle-2x,-2y\rangle=\lambda\langle1,1\rangle\Rightarrow x=y\).`,
            T`Constraint: \(2x=2\Rightarrow x=y=1\).`,
            T`Maximum \(f(1,1)=\sqrt{6-1-1}=2\). (\((0,0)\) is not on the line.)`,
          ],
        },
      },
      {
        id: '11', label: 'Exercise 11', topic: 'Three variables',
        instr: T`Use Lagrange multipliers to find the indicated extremum, assuming that \(x\), \(y\) and \(z\) are positive.`,
        statement: T`\[\text{Minimize } f(x,y,z)=x^2+y^2+z^2\qquad\text{Constraint: } x+y+z-9=0\]`,
        parts: [{ answer: mcq([T`f(3,3,3)=27`, T`f(3,3,3)=9`, T`f(1,1,7)=51`, T`f(1,1,1)=3`], num(27)) }],
        solution: {
          steps: [
            T`\(\langle2x,2y,2z\rangle=\lambda\langle1,1,1\rangle\Rightarrow x=y=z\).`,
            T`Constraint: \(3x=9\Rightarrow x=y=z=3\).`,
            T`Minimum \(f(3,3,3)=9+9+9=27\). (\((1,1,1)\) is not on the plane.)`,
          ],
        },
      },
      {
        id: '12', label: 'Exercise 12', topic: 'Three variables',
        instr: T`Use Lagrange multipliers to find the indicated extremum, assuming that \(x\), \(y\) and \(z\) are positive.`,
        statement: T`\[\text{Maximize } f(x,y,z)=xyz\qquad\text{Constraint: } x+y+z-3=0\]`,
        parts: [{ answer: mcq([T`f(1,1,1)=1`, T`f(1,1,1)=3`, T`f\left(\frac{1}{2},1,\frac{3}{2}\right)=\frac{3}{4}`, T`f(3,3,3)=27`], num(1)) }],
        solution: {
          steps: [
            T`\(\langle yz,\ xz,\ xy\rangle=\lambda\langle1,1,1\rangle\), so \(yz=xz=xy\).`,
            T`With all variables positive: \(yz=xz\Rightarrow x=y\), and \(xz=xy\Rightarrow y=z\). So \(x=y=z\).`,
            T`Constraint: \(3x=3\Rightarrow x=y=z=1\).`,
            T`Maximum \(f(1,1,1)=1\).`,
          ],
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Constraint with an inequality',
        instr: T`Use Lagrange multipliers to find any extrema of the function subject to the constraint \(x^2+y^2\le1\).`,
        statement: T`\[f(x,y)=x^2+3xy+y^2\]`,
        parts: [
          { label: '(a)', prompt: 'Maximum', answer: txt([
            T`\(\tfrac52\), at \(\left(\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\) and \(\left(-\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)\)`,
            T`\(\tfrac32\), at \(\left(\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\) and \(\left(-\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)\)`,
            T`\(1\), at \((\pm1,0)\) and \((0,\pm1)\)`,
            T`\(\tfrac52\), at \(\left(\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)\) and \(\left(-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\)`]) },
          { label: '(b)', prompt: 'Minimum', answer: txt([
            T`\(-\tfrac12\), at \(\left(-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\) and \(\left(\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)\)`,
            T`\(0\), at \((0,0)\)`,
            T`\(-\tfrac32\), at \(\left(-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\) and \(\left(\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)\)`,
            T`\(-\tfrac52\), at \(\left(-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\) and \(\left(\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)\)`]) },
        ],
        solution: {
          steps: [
            T`<b>Inside</b> the disk: \(f_x=2x+3y=0\) and \(f_y=3x+2y=0\) give only \((0,0)\), with \(f=0\). There \(d=2\cdot2-3^2=-5<0\): a saddle point, not an extremum.`,
            T`<b>On the circle</b> \(x^2+y^2=1\): \(\langle2x+3y,\ 3x+2y\rangle=\lambda\langle2x,2y\rangle\).`,
            T`Adding the two equations: \(5(x+y)=2\lambda(x+y)\); subtracting: \(-(x-y)=2\lambda(x-y)\). So either \(y=x\) or \(y=-x\).`,
            T`On the circle \(f=1+3xy\). With \(y=x=\pm\tfrac{\sqrt2}{2}\): \(xy=\tfrac12\), \(f=\tfrac52\). With \(y=-x\): \(xy=-\tfrac12\), \(f=-\tfrac12\).`,
            T`Maximum \(\tfrac52\) at \(\pm\left(\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\); minimum \(-\tfrac12\) at \(\pm\left(-\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)\).`,
          ],
          figure: { dim: 2, box: [[-1.6, 1.6], [-1.6, 1.6]], items: [
            { type: 'region', inside: (x, y) => x * x + y * y <= 1, color: BLUE, opacity: 0.18 },
            { type: 'curve', fn: (t) => [cos(t), sin(t)], t: [0, TAU], color: BLUE },
            { type: 'contour', f: (x, y) => x * x + 3 * x * y + y * y, levels: [-0.5, 2.5], colors: [ORANGE, RED] },
            { type: 'point', p: [sqrt(0.5), sqrt(0.5)], color: RED }, { type: 'point', p: [-sqrt(0.5), -sqrt(0.5)], color: RED },
            { type: 'point', p: [-sqrt(0.5), sqrt(0.5)], color: ORANGE }, { type: 'point', p: [sqrt(0.5), -sqrt(0.5)], color: ORANGE }] },
          figCaption: T`The level curves \(f=\tfrac52\) (red) and \(f=-\tfrac12\) (orange) just touch the unit circle.`,
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Two constraints',
        instr: T`Use Lagrange multipliers to find the indicated extremum of \(f\) subject to two constraints, assuming that \(x\), \(y\) and \(z\) are nonnegative.`,
        statement: T`\[\text{Maximize } f(x,y,z)=xyz\qquad\text{Constraints: } x+y+z=32,\quad x-y+z=0\]`,
        parts: [{ answer: mcq([T`f(8,16,8)=1024`, T`f\left(\frac{32}{3},\frac{32}{3},\frac{32}{3}\right)=\frac{32768}{27}`, T`f(4,16,12)=768`, T`f(16,16,0)=0`], num(1024)) }],
        solution: {
          steps: [
            T`\(\langle yz,xz,xy\rangle=\lambda\langle1,1,1\rangle+\mu\langle1,-1,1\rangle\). The first and third components give \(yz=\lambda+\mu=xy\), so \(x=z\) (when \(y\neq0\)).`,
            T`Subtracting the constraints: \(2y=32\Rightarrow y=16\). Then \(x+z=16\) with \(x=z\): \(x=z=8\).`,
            T`Maximum \(f(8,16,8)=1024\). (The point \(\left(\tfrac{32}{3},\tfrac{32}{3},\tfrac{32}{3}\right)\) breaks the second constraint.)`,
          ],
        },
      },
      {
        id: '19', label: 'Exercise 19', topic: 'Minimum distance',
        instr: T`Use Lagrange multipliers to find the minimum distance from the curve to the indicated point. (Hint: minimise the square of the distance.)`,
        statement: T`\[\text{Line: } x+y=1,\qquad\text{Point: } (0,0)\]`,
        parts: [{ answer: mcq([T`\frac{\sqrt{2}}{2}`, T`\frac{1}{2}`, T`1`, T`\sqrt{2}`], num(sqrt(2) / 2)) }],
        solution: {
          steps: [
            T`Minimise \(d^2=x^2+y^2\) subject to \(x+y=1\): \(\langle2x,2y\rangle=\lambda\langle1,1\rangle\Rightarrow x=y\).`,
            T`\(2x=1\Rightarrow x=y=\tfrac12\).`,
            T`\(d=\sqrt{\tfrac14+\tfrac14}=\dfrac{1}{\sqrt2}=\dfrac{\sqrt2}{2}\).`,
          ],
          figure: { dim: 2, box: [[-1, 1.6], [-1, 1.6]], items: [
            { type: 'curve', fn: (t) => [t, 1 - t], t: [-1, 2], color: BLUE, name: 'x + y = 1' },
            { type: 'curve', fn: (t) => [sqrt(0.5) * cos(t), sqrt(0.5) * sin(t)], t: [0, TAU], color: ORANGE, dash: 'dash' },
            { type: 'point', p: [0, 0], label: '(0, 0)' }, { type: 'point', p: [0.5, 0.5], label: '(½, ½)', color: RED }] },
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Minimum distance',
        instr: T`Use Lagrange multipliers to find the minimum distance from the curve to the indicated point. (Hint: minimise the square of the distance.)`,
        statement: T`\[\text{Parabola: } y=x^2,\qquad\text{Point: } (0,3)\]`,
        parts: [{ answer: mcq([T`\frac{\sqrt{11}}{2}`, T`3`, T`\frac{11}{4}`, T`\frac{5}{2}`], num(sqrt(11) / 2)) }],
        solution: {
          steps: [
            T`Minimise \(d^2=x^2+(y-3)^2\) subject to \(g=y-x^2=0\): \[\langle2x,\ 2(y-3)\rangle=\lambda\langle-2x,\ 1\rangle\]`,
            T`First equation: \(2x=-2\lambda x\), so \(x=0\) or \(\lambda=-1\).`,
            T`\(x=0\): the point \((0,0)\), distance \(3\).<br>\(\lambda=-1\): \(2(y-3)=-1\Rightarrow y=\tfrac52\), \(x^2=\tfrac52\); \(d^2=\tfrac52+\tfrac14=\tfrac{11}{4}\).`,
            T`The minimum distance is \(\sqrt{\tfrac{11}{4}}=\dfrac{\sqrt{11}}{2}\approx1.66\), at \(\left(\pm\sqrt{\tfrac52},\tfrac52\right)\).`,
          ],
          figure: { dim: 2, box: [[-3, 3], [-0.5, 4.5]], items: [
            { type: 'curve', fn: (t) => [t, t * t], t: [-2.2, 2.2], color: BLUE, name: 'y = x²' },
            { type: 'curve', fn: (t) => [(sqrt(11) / 2) * cos(t), 3 + (sqrt(11) / 2) * sin(t)], t: [0, TAU], color: ORANGE, dash: 'dash' },
            { type: 'point', p: [0, 3], label: '(0, 3)' }, { type: 'point', p: [sqrt(2.5), 2.5], color: RED }, { type: 'point', p: [-sqrt(2.5), 2.5], color: RED }] },
          figCaption: T`The circle of radius \(\tfrac{\sqrt{11}}{2}\) about \((0,3)\) is tangent to the parabola at the two closest points.`,
        },
      },
      {
        id: '28', label: 'Exercise 28', topic: 'Minimum distance to a surface',
        instr: T`Use Lagrange multipliers to find the minimum distance from the surface to the indicated point. (Hint: minimise the square of the distance.)`,
        statement: T`\[\text{Cone: } z=\sqrt{x^2+y^2},\qquad\text{Point: } (4,0,0)\]`,
        parts: [{ answer: mcq([T`2\sqrt{2}`, T`4`, T`8`, T`\sqrt{2}`], num(2 * sqrt(2))) }],
        solution: {
          steps: [
            T`Minimise \(d^2=(x-4)^2+y^2+z^2\) subject to \(g=x^2+y^2-z^2=0\) (\(z\ge0\)): \[\langle2(x-4),\ 2y,\ 2z\rangle=\lambda\langle2x,\ 2y,\ -2z\rangle\]`,
            T`\(y\)-equation: \(y=\lambda y\). If \(\lambda=1\), the \(x\)-equation gives \(x-4=x\), impossible. So \(y=0\).`,
            T`\(z\)-equation: \(z=-\lambda z\). \(z=0\) forces \(x=0\): the vertex, distance \(4\). Otherwise \(\lambda=-1\): \(x-4=-x\Rightarrow x=2\), and \(z=\sqrt{4}=2\).`,
            T`At \((2,0,2)\): \(d^2=4+0+4=8\), so the minimum distance is \(2\sqrt2\).`,
          ],
          figure: { box: [[-1, 5], [-3, 3], [0, 6]], items: [
            { type: 'param', fn: (r, t) => [r * cos(t), r * sin(t), r], u: [0, 4.2], v: [0, TAU], color: SURF, color2: SURF2, opacity: 0.6 },
            { type: 'segment', a: [4, 0, 0], b: [2, 0, 2], color: RED, name: 'shortest distance' },
            { type: 'point', p: [4, 0, 0], label: '(4, 0, 0)' }, { type: 'point', p: [2, 0, 2], label: '(2, 0, 2)', color: RED }] },
        },
      },
      {
        id: '30', label: 'Exercise 30', topic: 'Intersection of surfaces',
        instr: T`Use Lagrange multipliers to find the highest point on the curve of intersection of the surfaces.`,
        statement: T`\[\text{Sphere: } x^2+y^2+z^2=36,\qquad\text{Plane: } 2x+y-z=2\]`,
        parts: [{ answer: mcq([
          T`\left(\frac{10+2\sqrt{265}}{15},\,\frac{5+\sqrt{265}}{15},\,\frac{\sqrt{265}-1}{3}\right)`,
          T`\left(\frac{10-2\sqrt{265}}{15},\,\frac{5-\sqrt{265}}{15},\,\frac{-\sqrt{265}-1}{3}\right)`,
          T`(0,\,0,\,6)`,
          T`\left(\frac{4}{3},\,\frac{2}{3},\,\frac{4}{3}\right)`], { type: 'point', value: [(10 + 2 * s265) / 15, (5 + s265) / 15, (s265 - 1) / 3] }) }],
        solution: {
          steps: [
            T`Maximise \(f=z\) with \(g=x^2+y^2+z^2=36\) and \(h=2x+y-z=2\): \[\langle0,0,1\rangle=\lambda\langle2x,2y,2z\rangle+\mu\langle2,1,-1\rangle\]`,
            T`\(0=2\lambda x+2\mu\) and \(0=2\lambda y+\mu\). So \(\mu=-\lambda x\) and \(\lambda(2y-x)=0\). (\(\lambda=0\) would make \(\mu=0\) and the third equation \(1=0\).) Hence \(x=2y\).`,
            T`Plane: \(4y+y-z=2\Rightarrow z=5y-2\). Sphere: \(4y^2+y^2+(5y-2)^2=36\Rightarrow15y^2-10y-16=0\).`,
            T`\(y=\dfrac{5\pm\sqrt{265}}{15}\). The \(+\) sign gives the larger \(z=5y-2=\dfrac{\sqrt{265}-1}{3}\approx5.09\).`,
            T`Highest point: \(\left(\dfrac{10+2\sqrt{265}}{15},\ \dfrac{5+\sqrt{265}}{15},\ \dfrac{\sqrt{265}-1}{3}\right)\approx(2.84,\ 1.42,\ 5.09)\). The \(-\) sign gives the lowest point.`,
          ],
        },
      },
      {
        id: '46', label: 'Exercise 46', topic: 'Temperature on a curve',
        instr: T`Let \(T(x,y,z)=100+x^2+y^2\) represent the temperature at each point on the sphere \(x^2+y^2+z^2=50\). Use Lagrange multipliers to find the maximum temperature on the curve formed by the intersection of the sphere and the plane \(x-z=0\).`,
        statement: T`\[T=100+x^2+y^2,\qquad x^2+y^2+z^2=50,\qquad x-z=0\]`,
        parts: [{ prompt: 'Maximum temperature', answer: mcq([T`150`, T`125`, T`200`, T`100`], num(150)) }],
        solution: {
          steps: [
            T`\(\nabla T=\lambda\nabla g+\mu\nabla h\): \(\langle2x,\ 2y,\ 0\rangle=\lambda\langle2x,2y,2z\rangle+\mu\langle1,0,-1\rangle\).`,
            T`\(y\)-equation: \(2y=2\lambda y\), so \(y=0\) or \(\lambda=1\).`,
            T`\(\lambda=1\): the \(x\)-equation gives \(\mu=0\), then \(0=2z\Rightarrow z=0=x\), and \(y^2=50\): \(T=100+0+50=150\).`,
            T`\(y=0\): \(x=z\) and \(2x^2=50\Rightarrow x=\pm5\): \(T=100+25=125\).`,
            T`Maximum temperature \(150\), at \((0,\pm5\sqrt2,0)\).`,
          ],
        },
      },
    ],
  };
})();

/* Section 14.2 — Double Integrals and Volume.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, exp, cos, sin, log, PI, E } = Math;
  const TAU = 2 * PI;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const num = (value) => ({ type: 'number', value });
  const BLUE = '#3b6fe0', SURF = '#2ba36b', SURF2 = '#9be3c0', ORANGE = '#e8833a';
  const R2 = (box, inside, curves, extra) => ({ dim: 2, box, items: [{ type: 'region', inside, color: BLUE }]
    .concat((curves || []).map(([fn, t0, t1, name]) => ({ type: 'curve', fn, t: [t0, t1], color: BLUE, name }))).concat(extra || []) });
  const X = (g) => (t) => [t, g(t)];
  const Y = (g) => (t) => [g(t), t];
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);

  window.M201.sections['14.2'] = {
    id: '14.2',
    chapter: 14,
    chapterTitle: 'Multiple Integration',
    title: 'Double Integrals and Volume',
    ideas: [
      { t: 'Volume under a surface', b: T`For \(f\ge0\) on \(R\): \(V=\displaystyle\iint_R f(x,y)\,dA\), evaluated as an iterated integral (Fubini's Theorem).` },
      { t: 'Pick the easier order', b: T`Both orders give the same value. Choose the one with fewer pieces or an inner integral you can do.` },
      { t: 'Between two surfaces', b: T`\(V=\displaystyle\iint_R(\text{top}-\text{bottom})\,dA\), where \(R\) is the projection of the solid — often found by setting the two surfaces equal.` },
      { t: 'Average value', b: T`\(\text{Average}=\dfrac{1}{A}\displaystyle\iint_R f(x,y)\,dA\), where \(A\) is the area of \(R\).` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Approximation by squares',
        instr: T`Approximate the integral by dividing the rectangle \(R\) with vertices \((0,0),(4,0),(4,2),(0,2)\) into eight equal squares and finding \(\sum f(x_i,y_i)\,\Delta A_i\), where \((x_i,y_i)\) is the centre of the \(i\)th square. Then evaluate the iterated integral.`,
        statement: T`\[\int_0^4\!\int_0^2(x^2+y^2)\,dy\,dx\]`,
        parts: [
          { label: '(a)', prompt: 'Approximation', answer: mcq([T`52`, T`48`, T`\frac{160}{3}`, T`104`], num(52)) },
          { label: '(b)', prompt: 'Exact value', answer: mcq([T`\frac{160}{3}`, T`52`, T`\frac{128}{3}`, T`\frac{80}{3}`], num(160 / 3)) },
        ],
        solution: {
          steps: [
            T`(a) The squares have side \(1\) (\(\Delta A=1\)) and centres \(x\in\{0.5,1.5,2.5,3.5\}\), \(y\in\{0.5,1.5\}\).`,
            T`\(\sum x_i^2=2(0.25+2.25+6.25+12.25)=42\) and \(\sum y_i^2=4(0.25+2.25)=10\). Approximation: \(42+10=52\).`,
            T`(b) \(\displaystyle\int_0^4\Big[x^2y+\tfrac{y^3}{3}\Big]_0^2dx=\int_0^4\left(2x^2+\tfrac83\right)dx=\tfrac{128}{3}+\tfrac{32}{3}=\tfrac{160}{3}\approx53.3\).`,
          ],
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'Double integral over a rectangle',
        instr: T`Sketch the region \(R\) and evaluate the iterated integral \(\iint_R f(x,y)\,dA\).`,
        statement: T`\[\int_0^2\!\int_0^1(1-4x+8y)\,dy\,dx\]`,
        parts: [{ answer: mcq([T`2`, T`6`, T`4`, T`10`], num(2)) }],
        solution: {
          steps: [
            T`\(R\) is the rectangle \(0\le x\le2\), \(0\le y\le1\).`,
            T`Inner: \(\Big[y-4xy+4y^2\Big]_0^1=5-4x\).`,
            T`Outer: \(\displaystyle\int_0^2(5-4x)\,dx=10-8=2\).`,
          ],
        },
      },
      {
        id: '12', label: 'Exercise 12', topic: 'Two pieces, one region',
        instr: T`Sketch the region \(R\) and evaluate the iterated integral \(\iint_R f(x,y)\,dA\).`,
        statement: T`\[\int_0^1\!\int_{y-1}^{0}e^{x+y}\,dx\,dy+\int_0^1\!\int_0^{1-y}e^{x+y}\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\frac{e+e^{-1}}{2}`, T`e-1`, T`\frac{e-e^{-1}}{2}`, T`e^{2}-1`], num((E + 1 / E) / 2)) }],
        solution: {
          steps: [
            T`Together the pieces cover \(0\le y\le1\), \(y-1\le x\le1-y\): the triangle with vertices \((-1,0),(1,0),(0,1)\).`,
            T`Inner over the whole strip: \(\displaystyle\int_{y-1}^{1-y}e^{x+y}dx=e^y\left(e^{1-y}-e^{y-1}\right)=e-e^{2y-1}\).`,
            T`Outer: \(\displaystyle\int_0^1\left(e-e^{2y-1}\right)dy=e-\frac{e-e^{-1}}{2}=\frac{e+e^{-1}}{2}\approx1.543\).`,
          ],
          figure: R2([[-1.4, 1.4], [-0.3, 1.4]], (x, y) => y >= 0 && x >= y - 1 && x <= 1 - y, [[X((x) => x + 1), -1, 0, 'y = x + 1'], [X((x) => 1 - x), 0, 1, 'y = 1 − x']]),
        },
      },
      {
        id: '13', label: 'Exercise 13', topic: 'Both orders',
        instr: T`Set up integrals for both orders of integration. Use the more convenient order to evaluate the integral over the plane region \(R\).`,
        statement: T`\[\iint_R xy\,dA\]\(R\): the rectangle with vertices \((0,0),(0,5),(3,5),(3,0)\).`,
        parts: [{ answer: mcq([T`\frac{225}{4}`, T`\frac{225}{2}`, T`\frac{75}{4}`, T`\frac{15}{4}`], num(225 / 4)) }],
        solution: {
          steps: [
            T`\(\displaystyle\int_0^3\!\int_0^5xy\,dy\,dx=\int_0^5\!\int_0^3xy\,dx\,dy\) — equally easy.`,
            T`\(\displaystyle\int_0^3x\cdot\frac{25}{2}\,dx=\frac{25}{2}\cdot\frac92=\frac{225}{4}\).`,
          ],
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Both orders',
        instr: T`Set up integrals for both orders of integration. Use the more convenient order to evaluate the integral over the plane region \(R\).`,
        statement: T`\[\iint_R\frac{y}{x^2+y^2}\,dA\]\(R\): the trapezoid bounded by \(y=x\), \(y=2x\), \(x=1\), \(x=2\).`,
        parts: [{ answer: mcq([T`\frac{1}{2}\ln\frac{5}{2}`, T`\ln\frac{5}{2}`, T`\frac{1}{2}\ln 2`, T`\frac{1}{2}\ln 5`], num(0.5 * log(2.5))) }],
        solution: {
          steps: [
            T`\(dy\,dx\) needs one integral: \(\displaystyle\int_1^2\!\int_x^{2x}\frac{y}{x^2+y^2}\,dy\,dx\). (\(dx\,dy\) needs two pieces, split at \(y=2\).)`,
            T`Inner: \(\tfrac12\ln(x^2+y^2)\Big|_x^{2x}=\tfrac12\ln\dfrac{5x^2}{2x^2}=\tfrac12\ln\tfrac52\) — a constant.`,
            T`Outer: \(\displaystyle\int_1^2\tfrac12\ln\tfrac52\,dx=\tfrac12\ln\tfrac52\approx0.458\).`,
          ],
          figure: R2([[-0.3, 2.5], [-0.3, 4.5]], (x, y) => x >= 1 && x <= 2 && y >= x && y <= 2 * x, [[X((x) => x), 0, 2.3, 'y = x'], [X((x) => 2 * x), 0, 2.2, 'y = 2x']]),
        },
      },
      {
        id: '19', label: 'Exercise 19', topic: 'Region with a circular edge',
        instr: T`Set up integrals for both orders of integration. Use the more convenient order to evaluate the integral over the plane region \(R\).`,
        statement: T`\[\iint_R x\,dA\]\(R\): the sector of a circle in the first quadrant bounded by \(y=\sqrt{25-x^2}\), \(3x-4y=0\), \(y=0\).`,
        figure: R2([[-0.5, 5.5], [-0.5, 5.5]], (x, y) => y >= 0 && 3 * x - 4 * y >= 0 && x * x + y * y <= 25, [[(t) => [5 * cos(t), 5 * sin(t)], 0, PI / 2, 'x² + y² = 25'], [X((x) => 0.75 * x), 0, 5, 'y = 3x/4']]),
        parts: [{ answer: mcq([T`25`, T`\frac{125}{3}`, T`16`, T`\frac{25}{2}`], num(25)) }],
        solution: {
          steps: [
            T`The line \(y=\tfrac34x\) meets the circle at \((4,3)\). Horizontal strips need only one integral: \(0\le y\le3\), from \(x=\tfrac{4y}{3}\) to \(x=\sqrt{25-y^2}\).`,
            T`Inner: \(\displaystyle\int_{4y/3}^{\sqrt{25-y^2}}x\,dx=\tfrac12\left(25-y^2-\tfrac{16y^2}{9}\right)=\tfrac12\left(25-\tfrac{25y^2}{9}\right)\).`,
            T`Outer: \(\displaystyle\int_0^3\tfrac{25}{2}\left(1-\tfrac{y^2}{9}\right)dy=\tfrac{25}{2}(3-1)=25\).`,
          ],
        },
      },
      {
        id: '21', label: 'Exercise 21', topic: 'Volume of a solid',
        instr: 'Use a double integral to find the volume of the indicated solid.',
        statement: T`The solid under \(z=\dfrac y2\) over the rectangle \(0\le x\le4\), \(0\le y\le2\).`,
        figure: { box: [[0, 4.2], [0, 2.2], [0, 1.5]], items: [G((x, y) => y / 2, { x: [0, 4], y: [0, 2], color: SURF, color2: SURF2, n: 12 })] },
        parts: [{ answer: mcq([T`4`, T`8`, T`2`, T`16`], num(4)) }],
        solution: {
          steps: [
            T`\(V=\displaystyle\int_0^4\!\int_0^2\frac y2\,dy\,dx=\int_0^4\Big[\frac{y^2}{4}\Big]_0^2dx=\int_0^4 1\,dx=4\).`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Volume of a tetrahedron',
        instr: 'Use a double integral to find the volume of the indicated solid.',
        statement: T`The solid in the first octant under the plane \(2x+3y+4z=12\).`,
        figure: { box: [[0, 6.5], [0, 4.5], [0, 3.5]], items: [{ type: 'triangle', pts: [[6, 0, 0], [0, 4, 0], [0, 0, 3]], color: SURF, opacity: 0.7 }] },
        parts: [{ answer: mcq([T`12`, T`24`, T`36`, T`4`], num(12)) }],
        solution: {
          steps: [
            T`\(z=\dfrac{12-2x-3y}{4}\). The base is the triangle under \(2x+3y=12\): \(0\le x\le6\), \(0\le y\le\tfrac{12-2x}{3}\).`,
            T`\(\displaystyle V=\int_0^6\!\int_0^{(12-2x)/3}\frac{12-2x-3y}{4}\,dy\,dx=\int_0^6\frac{(12-2x)^2}{24}\,dx=12\).`,
            T`Check: a tetrahedron with legs \(6,4,3\) has volume \(\tfrac16\cdot6\cdot4\cdot3=12\).`,
          ],
        },
      },
      {
        id: '25', label: 'Exercise 25', topic: 'Volume of a solid',
        instr: 'Use a double integral to find the volume of the indicated solid.',
        statement: T`The solid under \(z=1-xy\) over the triangle bounded by \(y=x\), \(y=1\) and \(x=0\).`,
        parts: [{ answer: mcq([T`\frac{3}{8}`, T`\frac{1}{2}`, T`\frac{1}{8}`, T`\frac{5}{8}`], num(3 / 8)) }],
        solution: {
          steps: [
            T`The base is \(0\le y\le1\), \(0\le x\le y\).`,
            T`\(\displaystyle V=\int_0^1\!\int_0^y(1-xy)\,dx\,dy=\int_0^1\left(y-\frac{y^3}{2}\right)dy=\frac12-\frac18=\frac38\).`,
          ],
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Volume bounded by graphs',
        instr: 'Set up and evaluate a double integral to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`\[z=x+y,\qquad x^2+y^2=4,\qquad\text{first octant}\]`,
        parts: [{ answer: mcq([T`\frac{16}{3}`, T`\frac{8}{3}`, T`8`, T`\frac{4\pi}{3}`], num(16 / 3)) }],
        solution: {
          steps: [
            T`The base is the quarter disk \(0\le x\le2\), \(0\le y\le\sqrt{4-x^2}\).`,
            T`\(\displaystyle V=\int_0^2\!\int_0^{\sqrt{4-x^2}}(x+y)\,dy\,dx=\int_0^2\left(x\sqrt{4-x^2}+\frac{4-x^2}{2}\right)dx\).`,
            T`\(\displaystyle\int_0^2x\sqrt{4-x^2}\,dx=\frac83\) and \(\displaystyle\int_0^2\frac{4-x^2}{2}\,dx=\frac83\), so \(V=\frac{16}{3}\).`,
          ],
        },
      },
      {
        id: '34', label: 'Exercise 34', topic: 'Volume bounded by graphs',
        instr: 'Set up and evaluate a double integral to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`\[x^2+z^2=1,\qquad y^2+z^2=1,\qquad\text{first octant}\]`,
        parts: [{ answer: mcq([T`\frac{2}{3}`, T`\frac{\pi}{4}`, T`1`, T`\frac{1}{3}`], num(2 / 3)) }],
        solution: {
          steps: [
            T`Over the unit square the top is the lower of the two cylinders: \(z=\min\left(\sqrt{1-x^2},\sqrt{1-y^2}\right)\).`,
            T`Where \(y\le x\), the lower one is \(\sqrt{1-x^2}\). By symmetry the two triangles of the square contribute equally: \[V=2\int_0^1\!\int_0^x\sqrt{1-x^2}\,dy\,dx=2\int_0^1x\sqrt{1-x^2}\,dx\]`,
            T`\(=2\cdot\tfrac13=\tfrac23\).`,
          ],
          figure: { box: [[0, 1.05], [0, 1.05], [0, 1.05]], items: [G((x, y) => Math.min(sqrt(Math.max(0, 1 - x * x)), sqrt(Math.max(0, 1 - y * y))), { x: [0, 1], y: [0, 1], color: SURF, color2: SURF2, n: 50 })] },
        },
      },
      {
        id: '35', label: 'Exercise 35', topic: 'Between two surfaces',
        instr: 'Set up a double integral to find the volume of the solid region bounded by the graphs of the equations. Do not evaluate the integral.',
        statement: T`\[z=4-2x\quad\text{(plane)},\qquad z=4-x^2-y^2\quad\text{(paraboloid)}\]`,
        figure: { box: [[-0.5, 2.5], [-1.5, 1.5], [0, 4.5]], items: [
          G((x, y) => 4 - x * x - y * y, { color: SURF, color2: SURF2, opacity: 0.7 }),
          { type: 'plane', coef: [2, 0, 1, 4], color: '#d6455d', opacity: 0.35 }] },
        parts: [{ answer: mcq([
          T`2\int_0^2\!\int_0^{\sqrt{1-(x-1)^2}}(2x-x^2-y^2)\,dy\,dx`,
          T`2\int_0^2\!\int_0^{\sqrt{1-(x-1)^2}}(x^2+y^2-2x)\,dy\,dx`,
          T`2\int_0^2\!\int_0^{\sqrt{4-x^2}}(2x-x^2-y^2)\,dy\,dx`,
          T`\int_0^2\!\int_0^{\sqrt{1-(x-1)^2}}(2x-x^2-y^2)\,dy\,dx`]) }],
        solution: {
          steps: [
            T`The surfaces meet where \(4-2x=4-x^2-y^2\), i.e. \(x^2-2x+y^2=0\), or \((x-1)^2+y^2=1\). So the base is the disk of radius \(1\) centred at \((1,0)\).`,
            T`Inside that disk the paraboloid is on top: \((4-x^2-y^2)-(4-2x)=2x-x^2-y^2\ge0\).`,
            T`Use the upper half (\(0\le y\le\sqrt{1-(x-1)^2}\), \(0\le x\le2\)) and double it: \[V=2\int_0^2\!\int_0^{\sqrt{1-(x-1)^2}}(2x-x^2-y^2)\,dy\,dx\]`,
            T`Note: the book's answer key prints the integrand as \(2x-x^2+y^2\); the sign of \(y^2\) there is a misprint. (The volume works out to \(\tfrac{\pi}{2}\).)`,
          ],
        },
      },
      {
        id: '37', label: 'Exercise 37', topic: 'Volume under a paraboloid',
        instr: 'Set up a double integral to find the volume of the solid region bounded by the graphs of the equations. Do not evaluate the integral.',
        statement: T`\[z=x^2+y^2,\qquad x^2+y^2=4,\qquad z=0\]`,
        parts: [{ answer: mcq([
          T`4\int_0^2\!\int_0^{\sqrt{4-x^2}}(x^2+y^2)\,dy\,dx`,
          T`\int_0^2\!\int_0^{\sqrt{4-x^2}}(x^2+y^2)\,dy\,dx`,
          T`4\int_0^2\!\int_0^{2}(x^2+y^2)\,dy\,dx`,
          T`4\int_0^2\!\int_0^{\sqrt{4-x^2}}(4-x^2-y^2)\,dy\,dx`]) }],
        solution: {
          steps: [
            T`The solid sits over the disk \(x^2+y^2\le4\), between \(z=0\) and \(z=x^2+y^2\).`,
            T`By symmetry, use the first-quadrant quarter (\(0\le x\le2\), \(0\le y\le\sqrt{4-x^2}\)) and multiply by \(4\): \[V=4\int_0^2\!\int_0^{\sqrt{4-x^2}}(x^2+y^2)\,dy\,dx\]`,
            T`(It equals \(8\pi\) — easiest in polar coordinates, Section 14.3.)`,
          ],
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Between two surfaces',
        instr: 'Set up a double integral to find the volume of the solid region bounded by the graphs of the equations. Do not evaluate the integral.',
        statement: T`\[z=x^2+2y^2,\qquad z=4y\]`,
        parts: [{ answer: mcq([
          T`\int_0^2\!\int_{-\sqrt{2-2(y-1)^2}}^{\sqrt{2-2(y-1)^2}}(4y-x^2-2y^2)\,dx\,dy`,
          T`\int_0^2\!\int_{-\sqrt{2-2(y-1)^2}}^{\sqrt{2-2(y-1)^2}}(x^2+2y^2-4y)\,dx\,dy`,
          T`\int_0^2\!\int_{-\sqrt{2-(y-1)^2}}^{\sqrt{2-(y-1)^2}}(4y-x^2-2y^2)\,dx\,dy`,
          T`2\int_0^1\!\int_{-\sqrt{2-2(y-1)^2}}^{\sqrt{2-2(y-1)^2}}(4y-x^2-2y^2)\,dx\,dy`]) }],
        solution: {
          steps: [
            T`Set the surfaces equal: \(x^2+2y^2=4y\Rightarrow x^2+2(y-1)^2=2\), an ellipse with \(0\le y\le2\).`,
            T`Inside the ellipse the plane is on top: \(4y-(x^2+2y^2)\ge0\).`,
            T`For each \(y\), \(x=\pm\sqrt{2-2(y-1)^2}\): \[V=\int_0^2\!\int_{-\sqrt{2-2(y-1)^2}}^{\sqrt{2-2(y-1)^2}}(4y-x^2-2y^2)\,dx\,dy\]`,
            T`(The integrand is not symmetric about \(y=1\), so you cannot just double the integral over \(0\le y\le1\).)`,
          ],
        },
      },
      {
        id: '45', label: 'Exercise 45', topic: 'Change the order to evaluate',
        instr: 'Sketch the region of integration. Then evaluate the iterated integral, changing the order of integration if necessary.',
        statement: T`\[\int_0^1\!\int_{y/2}^{1/2}e^{-x^2}\,dx\,dy\]`,
        parts: [{ answer: mcq([T`1-e^{-1/4}`, T`e^{-1/4}`, T`1-e^{-1}`, T`\frac{1}{2}\left(1-e^{-1/4}\right)`], num(1 - exp(-0.25))) }],
        solution: {
          steps: [
            T`\(e^{-x^2}\) has no elementary antiderivative, so reverse the order. The region: \(0\le y\le1\), \(\tfrac y2\le x\le\tfrac12\) — the triangle under \(y=2x\) with \(0\le x\le\tfrac12\).`,
            T`\(\displaystyle\int_0^{1/2}\!\int_0^{2x}e^{-x^2}dy\,dx=\int_0^{1/2}2xe^{-x^2}dx\).`,
            T`\(=\Big[-e^{-x^2}\Big]_0^{1/2}=1-e^{-1/4}\approx0.221\).`,
          ],
          figure: R2([[-0.1, 0.8], [-0.1, 1.2]], (x, y) => y >= 0 && x <= 0.5 && y <= 2 * x, [[X((x) => 2 * x), 0, 0.58, 'y = 2x'], [Y(() => 0.5), 0, 1]]),
        },
      },
      {
        id: '50', label: 'Exercise 50', topic: 'Change the order to evaluate',
        instr: 'Sketch the region of integration. Then evaluate the iterated integral, changing the order of integration if necessary.',
        statement: T`\[\int_0^2\!\int_{x^2/2}^{2}\sqrt{y}\cos y\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\sqrt{2}(2\sin 2+\cos 2-1)`, T`\sqrt{2}(2\sin 2-\cos 2+1)`, T`2\sin 2+\cos 2-1`, T`\sqrt{2}(2\cos 2+\sin 2-1)`], num(sqrt(2) * (2 * sin(2) + cos(2) - 1))) }],
        solution: {
          steps: [
            T`The region: \(0\le x\le2\), \(\tfrac{x^2}{2}\le y\le2\). Horizontally: \(0\le y\le2\), \(0\le x\le\sqrt{2y}\).`,
            T`\(\displaystyle\int_0^2\!\int_0^{\sqrt{2y}}\sqrt y\cos y\,dx\,dy=\int_0^2\sqrt{2y}\,\sqrt y\cos y\,dy=\sqrt2\int_0^2y\cos y\,dy\).`,
            T`By parts: \(\sqrt2\Big[y\sin y+\cos y\Big]_0^2=\sqrt2\,(2\sin2+\cos2-1)\approx0.569\).`,
          ],
          figure: R2([[-0.3, 2.5], [-0.3, 2.5]], (x, y) => x >= 0 && y <= 2 && y >= (x * x) / 2, [[X((x) => (x * x) / 2), 0, 2.15, 'y = x²/2'], [X(() => 2), 0, 2]]),
        },
      },
      {
        id: '51', label: 'Exercise 51', topic: 'Average value',
        instr: T`Find the average value of \(f(x,y)\) over the plane region \(R\).`,
        statement: T`\[f(x,y)=x\]\(R\): the rectangle with vertices \((0,0),(4,0),(4,2),(0,2)\).`,
        parts: [{ answer: mcq([T`2`, T`4`, T`1`, T`16`], num(2)) }],
        solution: {
          steps: [
            T`Area of \(R\): \(4\cdot2=8\).`,
            T`\(\displaystyle\int_0^4\!\int_0^2x\,dy\,dx=\int_0^42x\,dx=16\).`,
            T`Average \(=\dfrac{16}{8}=2\).`,
          ],
        },
      },
      {
        id: '54', label: 'Exercise 54', topic: 'Average value',
        instr: T`Find the average value of \(f(x,y)\) over the plane region \(R\).`,
        statement: T`\[f(x,y)=\frac{1}{x+y}\]\(R\): the triangle with vertices \((0,0),(1,0),(1,1)\).`,
        parts: [{ answer: mcq([T`2\ln 2`, T`\ln 2`, T`\frac{1}{2}\ln 2`, T`2`], num(2 * log(2))) }],
        solution: {
          steps: [
            T`\(R\): \(0\le x\le1\), \(0\le y\le x\); its area is \(\tfrac12\).`,
            T`Inner: \(\displaystyle\int_0^x\frac{dy}{x+y}=\ln(2x)-\ln x=\ln2\).`,
            T`\(\displaystyle\iint_R f\,dA=\int_0^1\ln2\,dx=\ln2\), so the average is \(\dfrac{\ln2}{1/2}=2\ln2\approx1.386\).`,
          ],
        },
      },
    ],
  };
})();

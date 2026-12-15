/* Section 14.6 — Triple Integrals and Applications.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, cos, sin, PI, E } = Math;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const num = (value) => ({ type: 'number', value });
  const SURF = '#2ba36b', SURF2 = '#9be3c0', WALL = '#3b6fe0', WALL2 = '#a9c1f5';
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);
  const S = (fn, u, v, o) => Object.assign({ type: 'param', fn, u, v }, o);

  window.M201.sections['14.6'] = {
    id: '14.6',
    chapter: 14,
    chapterTitle: 'Multiple Integration',
    title: 'Triple Integrals and Applications',
    ideas: [
      { t: 'Inside out, again', b: T`Evaluate the innermost integral first; its limits may depend on both outer variables, the middle limits on the outer variable only, and the outer limits are constants.` },
      { t: 'Volume', b: T`\(V=\displaystyle\iiint_Q dV=\iint_R\left[\int_{h_1(x,y)}^{h_2(x,y)}dz\right]dA\): bottom surface to top surface over the shadow \(R\) of the solid.` },
      { t: 'Changing the order', b: T`Write the solid as inequalities, project it onto the plane of the two outer variables, and read off the new limits. Some orders need two pieces.` },
      { t: 'Average value', b: T`\(\text{Average}=\dfrac1V\displaystyle\iiint_Q f(x,y,z)\,dV\). Symmetry can make it \(0\) with no work.` },
    ],
    questions: [
      {
        id: '7', label: 'Exercise 7', topic: 'Triple iterated integral',
        instr: 'Evaluate the triple iterated integral.',
        statement: T`\[\int_1^4\!\int_0^1\!\int_0^x 2ze^{-x^2}\,dy\,dx\,dz\]`,
        parts: [{ answer: mcq([T`\frac{15}{2}\left(1-\frac{1}{e}\right)`, T`15\left(1-\frac{1}{e}\right)`, T`\frac{15}{4}\left(1-\frac{1}{e}\right)`, T`\frac{15}{2}\left(1-e^{-4}\right)`], num(7.5 * (1 - 1 / E))) }],
        solution: {
          steps: [
            T`Inner (\(y\)): \(\displaystyle\int_0^x2ze^{-x^2}dy=2xze^{-x^2}\).`,
            T`Middle (\(x\)): \(\displaystyle\int_0^12xze^{-x^2}dx=z\Big[-e^{-x^2}\Big]_0^1=z\left(1-\tfrac1e\right)\).`,
            T`Outer (\(z\)): \(\displaystyle\left(1-\tfrac1e\right)\int_1^4z\,dz=\left(1-\tfrac1e\right)\cdot\frac{15}{2}\approx4.74\).`,
          ],
        },
      },
      {
        id: '10', label: 'Exercise 10', topic: 'Triple iterated integral',
        instr: 'Evaluate the triple iterated integral.',
        statement: T`\[\int_0^{\pi/2}\!\int_0^{y/2}\!\int_0^{1/y}\sin y\,dz\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\frac{1}{2}`, T`1`, T`\frac{1}{4}`, T`\frac{\pi}{4}`], num(0.5)) }],
        solution: {
          steps: [
            T`Inner (\(z\)): \(\dfrac{\sin y}{y}\).`,
            T`Middle (\(x\)): \(\dfrac{\sin y}{y}\cdot\dfrac y2=\dfrac{\sin y}{2}\).`,
            T`Outer (\(y\)): \(\displaystyle\int_0^{\pi/2}\frac{\sin y}{2}\,dy=\frac12\).`,
          ],
        },
      },
      {
        id: '11', label: 'Exercise 11', topic: 'Triple iterated integral',
        instr: 'Evaluate the triple iterated integral.',
        statement: T`\[\int_0^3\!\int_{-\sqrt{9-y^2}}^{\sqrt{9-y^2}}\!\int_0^{y^2}y\,dz\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\frac{324}{5}`, T`\frac{162}{5}`, T`\frac{648}{5}`, T`\frac{81}{5}`], num(324 / 5)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{y^2}y\,dz=y^3\). Middle: \(y^3\cdot2\sqrt{9-y^2}\).`,
            T`Outer: \(\displaystyle\int_0^32y^3\sqrt{9-y^2}\,dy\). Let \(u=9-y^2\), \(du=-2y\,dy\), \(y^2=9-u\): \[\int_0^9(9-u)\sqrt u\,du=\Big[6u^{3/2}-\tfrac25u^{5/2}\Big]_0^9=162-\tfrac{486}{5}=\tfrac{324}{5}\]`,
          ],
        },
      },
      {
        id: '13', label: 'Exercise 13', topic: 'Setting up a volume',
        instr: 'Set up a triple integral for the volume of the solid. Do not evaluate the integral.',
        statement: T`The solid in the first octant bounded by the coordinate planes and the plane \(z=7-x-2y\).`,
        figure: { box: [[0, 7.5], [0, 3.8], [0, 7.5]], items: [{ type: 'triangle', pts: [[7, 0, 0], [0, 3.5, 0], [0, 0, 7]], color: SURF, opacity: 0.7 }] },
        parts: [{ answer: mcq([
          T`\int_0^7\!\int_0^{(7-x)/2}\!\int_0^{7-x-2y}dz\,dy\,dx`,
          T`\int_0^7\!\int_0^{7-x}\!\int_0^{7-x-2y}dz\,dy\,dx`,
          T`\int_0^7\!\int_0^{7/2}\!\int_0^{7-x-2y}dz\,dy\,dx`,
          T`\int_0^7\!\int_0^{2(7-x)}\!\int_0^{7-x-2y}dz\,dy\,dx`]) }],
        solution: {
          steps: [
            T`\(z\) runs from \(0\) up to the plane: \(0\le z\le7-x-2y\).`,
            T`The shadow in the \(xy\)-plane (set \(z=0\)): the triangle under \(x+2y=7\), so \(0\le y\le\tfrac{7-x}{2}\), \(0\le x\le7\).`,
            T`\[V=\int_0^7\!\int_0^{(7-x)/2}\!\int_0^{7-x-2y}dz\,dy\,dx\]`,
          ],
        },
      },
      {
        id: '14', label: 'Exercise 14', topic: 'Setting up a volume',
        instr: 'Set up a triple integral for the volume of the solid. Do not evaluate the integral.',
        statement: T`The solid bounded by \(z=9-x^2\), \(z=0\), \(y=0\) and \(y=2x\) (with \(x\ge0\)).`,
        figure: { box: [[0, 3.3], [0, 6.5], [0, 9.5]], items: [
          S((u, v) => [u, v * 2 * u, 9 - u * u], [0, 3], [0, 1], { color: SURF, color2: SURF2 }),
          S((u, v) => [u, 2 * u, v * (9 - u * u)], [0, 3], [0, 1], { color: WALL, color2: WALL2, opacity: 0.6 })] },
        parts: [{ answer: mcq([
          T`\int_0^3\!\int_0^{2x}\!\int_0^{9-x^2}dz\,dy\,dx`,
          T`\int_0^3\!\int_0^{x/2}\!\int_0^{9-x^2}dz\,dy\,dx`,
          T`\int_0^3\!\int_0^{2x}\!\int_0^{9-y^2}dz\,dy\,dx`,
          T`\int_0^9\!\int_0^{2x}\!\int_0^{9-x^2}dz\,dy\,dx`]) }],
        solution: {
          steps: [
            T`\(z\) runs from the plane \(z=0\) up to the cylinder \(z=9-x^2\), which meets \(z=0\) at \(x=3\).`,
            T`The shadow: between \(y=0\) and \(y=2x\), for \(0\le x\le3\).`,
            T`\[V=\int_0^3\!\int_0^{2x}\!\int_0^{9-x^2}dz\,dy\,dx\quad\left(=\tfrac{81}{2}\right)\]`,
          ],
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Setting up a volume',
        instr: 'Set up a triple integral for the volume of the solid. Do not evaluate the integral.',
        statement: T`The solid bounded by \(z=6-x^2-y^2\) and \(z=0\).`,
        figure: { box: [[-2.6, 2.6], [-2.6, 2.6], [0, 6.3]], items: [
          S((u, v) => [u * cos(v), u * sin(v), 6 - u * u], [0, sqrt(6)], [0, 2 * PI], { color: SURF, color2: SURF2 })] },
        parts: [{ answer: mcq([
          T`\int_{-\sqrt{6}}^{\sqrt{6}}\!\int_{-\sqrt{6-y^2}}^{\sqrt{6-y^2}}\!\int_0^{6-x^2-y^2}dz\,dx\,dy`,
          T`\int_{-6}^{6}\!\int_{-\sqrt{6-y^2}}^{\sqrt{6-y^2}}\!\int_0^{6-x^2-y^2}dz\,dx\,dy`,
          T`\int_{-\sqrt{6}}^{\sqrt{6}}\!\int_{-\sqrt{6}}^{\sqrt{6}}\!\int_0^{6-x^2-y^2}dz\,dx\,dy`,
          T`\int_0^{\sqrt{6}}\!\int_0^{\sqrt{6-y^2}}\!\int_0^{6-x^2-y^2}dz\,dx\,dy`]) }],
        solution: {
          steps: [
            T`\(0\le z\le6-x^2-y^2\). The paraboloid meets \(z=0\) on the circle \(x^2+y^2=6\), so the shadow is that disk.`,
            T`\[V=\int_{-\sqrt6}^{\sqrt6}\!\int_{-\sqrt{6-y^2}}^{\sqrt{6-y^2}}\!\int_0^{6-x^2-y^2}dz\,dx\,dy\]`,
            T`(The last choice covers only one quarter of the solid; it would need a factor of \(4\).)`,
          ],
        },
      },
      {
        id: '18', label: 'Exercise 18', topic: 'Between two surfaces',
        instr: 'Set up a triple integral for the volume of the solid. Do not evaluate the integral.',
        statement: T`The solid bounded above by the cylinder \(z=4-x^2\) and below by the paraboloid \(z=x^2+3y^2\).`,
        parts: [{ answer: mcq([
          T`\int_{-\sqrt{2}}^{\sqrt{2}}\!\int_{-\sqrt{(4-2x^2)/3}}^{\sqrt{(4-2x^2)/3}}\!\int_{x^2+3y^2}^{4-x^2}dz\,dy\,dx`,
          T`\int_{-\sqrt{2}}^{\sqrt{2}}\!\int_{-\sqrt{(4-2x^2)/3}}^{\sqrt{(4-2x^2)/3}}\!\int_{4-x^2}^{x^2+3y^2}dz\,dy\,dx`,
          T`\int_{-2}^{2}\!\int_{-\sqrt{(4-x^2)/3}}^{\sqrt{(4-x^2)/3}}\!\int_{x^2+3y^2}^{4-x^2}dz\,dy\,dx`,
          T`\int_{-\sqrt{2}}^{\sqrt{2}}\!\int_{-\sqrt{4-2x^2}}^{\sqrt{4-2x^2}}\!\int_{x^2+3y^2}^{4-x^2}dz\,dy\,dx`]) }],
        solution: {
          steps: [
            T`Bottom to top: \(x^2+3y^2\le z\le4-x^2\).`,
            T`The surfaces meet where \(x^2+3y^2=4-x^2\), i.e. \(2x^2+3y^2=4\) — an ellipse. That is the shadow: \(-\sqrt2\le x\le\sqrt2\), \(|y|\le\sqrt{(4-2x^2)/3}\).`,
            T`\[V=\int_{-\sqrt2}^{\sqrt2}\!\int_{-\sqrt{(4-2x^2)/3}}^{\sqrt{(4-2x^2)/3}}\!\int_{x^2+3y^2}^{4-x^2}dz\,dy\,dx\]`,
          ],
          figure: { box: [[-2.1, 2.1], [-1.3, 1.3], [0, 4.3]], items: [
            S((u, v) => { const x = u * sqrt(2) * cos(v), y = u * (2 / sqrt(3)) * sin(v); return [x, y, 4 - x * x]; }, [0, 1], [0, 2 * PI], { color: WALL, color2: WALL2, opacity: 0.6 }),
            S((u, v) => { const x = u * sqrt(2) * cos(v), y = u * (2 / sqrt(3)) * sin(v); return [x, y, x * x + 3 * y * y]; }, [0, 1], [0, 2 * PI], { color: SURF, color2: SURF2 })] },
          figCaption: T`Top: \(z=4-x^2\) (blue). Bottom: \(z=x^2+3y^2\) (green).`,
        },
      },
      {
        id: '19', label: 'Exercise 19', topic: 'Volume with a triple integral',
        instr: 'Use a triple integral to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`\[z=x,\qquad x=4-y^2,\qquad z=0\]`,
        figure: { box: [[0, 4.3], [-2.2, 2.2], [0, 4.3]], items: [
          S((u, v) => [v * (4 - u * u), u, v * (4 - u * u)], [-2, 2], [0, 1], { color: SURF, color2: SURF2 }),
          S((u, v) => [4 - u * u, u, v * (4 - u * u)], [-2, 2], [0, 1], { color: WALL, color2: WALL2, opacity: 0.55 })] },
        parts: [{ answer: mcq([T`\frac{256}{15}`, T`\frac{128}{15}`, T`\frac{512}{15}`, T`\frac{32}{3}`], num(256 / 15)) }],
        solution: {
          steps: [
            T`\(0\le z\le x\), and the shadow is \(0\le x\le4-y^2\), \(-2\le y\le2\).`,
            T`\(\displaystyle V=\int_{-2}^{2}\!\int_0^{4-y^2}\!\int_0^xdz\,dx\,dy=\int_{-2}^{2}\frac{(4-y^2)^2}{2}\,dy=\int_0^2(16-8y^2+y^4)\,dy\).`,
            T`\(=32-\tfrac{64}{3}+\tfrac{32}{5}=\tfrac{256}{15}\approx17.07\).`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Volume with a triple integral',
        instr: 'Use a triple integral to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`\[z=2-y,\quad z=4-y^2,\quad x=0,\quad x=3,\quad y=0\]`,
        figure: { box: [[0, 3.2], [0, 2.2], [0, 4.3]], items: [
          G((x, y) => 4 - y * y, { x: [0, 3], y: [0, 2], color: SURF, color2: SURF2, n: 24 }),
          G((x, y) => 2 - y, { x: [0, 3], y: [0, 2], color: WALL, color2: WALL2, opacity: 0.6, n: 12 })] },
        parts: [{ answer: mcq([T`10`, T`\frac{10}{3}`, T`12`, T`8`], num(10)) }],
        solution: {
          steps: [
            T`\(4-y^2\ge2-y\iff y^2-y-2\le0\iff-1\le y\le2\). With \(y\ge0\): \(0\le y\le2\), \(2-y\le z\le4-y^2\), \(0\le x\le3\).`,
            T`\(\displaystyle V=\int_0^3\!\int_0^2\!\int_{2-y}^{4-y^2}dz\,dy\,dx=3\int_0^2(2+y-y^2)\,dy=3\left(4+2-\tfrac83\right)=10\).`,
          ],
        },
      },
      {
        id: '24', label: 'Exercise 24', topic: 'Volume with a triple integral',
        instr: 'Use a triple integral to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`\[z=\sqrt{x},\qquad y=x+2,\qquad y=x^2,\qquad\text{first octant}\]`,
        figure: { box: [[0, 2.2], [0, 4.3], [0, 1.6]], items: [
          S((u, v) => [u, u * u + v * (u + 2 - u * u), sqrt(u)], [0, 2], [0, 1], { color: SURF, color2: SURF2 })] },
        parts: [{ answer: mcq([T`\frac{208\sqrt{2}}{105}`, T`\frac{104\sqrt{2}}{105}`, T`\frac{8\sqrt{2}}{15}`, T`\frac{16\sqrt{2}}{21}`], num((208 * sqrt(2)) / 105)) }],
        solution: {
          steps: [
            T`\(y=x^2\) and \(y=x+2\) meet at \(x=2\) (and \(x=-1\), outside the first octant). The shadow: \(0\le x\le2\), \(x^2\le y\le x+2\); and \(0\le z\le\sqrt x\).`,
            T`\(\displaystyle V=\int_0^2\!\int_{x^2}^{x+2}\!\int_0^{\sqrt x}dz\,dy\,dx=\int_0^2\left(x^{3/2}+2x^{1/2}-x^{5/2}\right)dx\).`,
            T`\(=\tfrac25(4\sqrt2)+\tfrac43(2\sqrt2)-\tfrac27(8\sqrt2)=\sqrt2\left(\tfrac85+\tfrac83-\tfrac{16}{7}\right)=\tfrac{208\sqrt2}{105}\approx2.80\).`,
          ],
        },
      },
      {
        id: '25', label: 'Exercise 25', topic: 'Changing the order',
        instr: 'Sketch the solid whose volume is given by the iterated integral. Then rewrite the integral using the indicated order of integration.',
        statement: T`\[\int_0^1\!\int_{-1}^{0}\!\int_0^{y^2}dz\,dy\,dx\qquad\text{Rewrite using } dy\,dz\,dx.\]`,
        figure: { box: [[0, 1.1], [-1.1, 0.1], [0, 1.1]], items: [
          S((u, v) => [u, v, v * v], [0, 1], [-1, 0], { color: SURF, color2: SURF2 })] },
        parts: [{ answer: mcq([
          T`\int_0^1\!\int_0^1\!\int_{-1}^{-\sqrt{z}}dy\,dz\,dx`,
          T`\int_0^1\!\int_0^1\!\int_{-\sqrt{z}}^{0}dy\,dz\,dx`,
          T`\int_0^1\!\int_0^1\!\int_{-1}^{\sqrt{z}}dy\,dz\,dx`,
          T`\int_0^1\!\int_0^1\!\int_{-1}^{-z^2}dy\,dz\,dx`]) }],
        solution: {
          steps: [
            T`The solid: \(0\le x\le1\), \(-1\le y\le0\), \(0\le z\le y^2\) — under the parabolic cylinder \(z=y^2\).`,
            T`For fixed \(x\) and \(z\) (with \(0\le z\le1\)): \(z\le y^2\) with \(y\le0\) means \(y\le-\sqrt z\). So \(-1\le y\le-\sqrt z\).`,
            T`\[\int_0^1\!\int_0^1\!\int_{-1}^{-\sqrt z}dy\,dz\,dx\]`,
          ],
        },
      },
      {
        id: '27', label: 'Exercise 27', topic: 'Changing the order',
        instr: 'Sketch the solid whose volume is given by the iterated integral. Then rewrite the integral using the indicated order of integration.',
        statement: T`\[\int_0^4\!\int_0^{(4-x)/2}\!\int_0^{(12-3x-6y)/4}dz\,dy\,dx\qquad\text{Rewrite using } dy\,dx\,dz.\]`,
        figure: { box: [[0, 4.3], [0, 2.3], [0, 3.3]], items: [{ type: 'triangle', pts: [[4, 0, 0], [0, 2, 0], [0, 0, 3]], color: SURF, opacity: 0.7 }] },
        parts: [{ answer: mcq([
          T`\int_0^3\!\int_0^{(12-4z)/3}\!\int_0^{(12-4z-3x)/6}dy\,dx\,dz`,
          T`\int_0^3\!\int_0^{(12-4z)/3}\!\int_0^{(12-4z-3x)/4}dy\,dx\,dz`,
          T`\int_0^4\!\int_0^{(12-4z)/3}\!\int_0^{(12-4z-3x)/6}dy\,dx\,dz`,
          T`\int_0^3\!\int_0^{4}\!\int_0^{(12-4z-3x)/6}dy\,dx\,dz`]) }],
        solution: {
          steps: [
            T`The top is the plane \(3x+6y+4z=12\), with intercepts \(x=4\), \(y=2\), \(z=3\): the solid is a tetrahedron.`,
            T`Innermost \(y\): from \(0\) to \(\dfrac{12-4z-3x}{6}\). Its shadow in the \(xz\)-plane (\(y=0\)) is the triangle under \(3x+4z=12\): \(0\le x\le\dfrac{12-4z}{3}\), \(0\le z\le3\).`,
            T`\[\int_0^3\!\int_0^{(12-4z)/3}\!\int_0^{(12-4z-3x)/6}dy\,dx\,dz\]`,
          ],
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Orders of integration',
        instr: T`Write a triple integral for \(f(x,y,z)=xyz\) over the solid region \(Q\) for each of the six possible orders of integration. Then evaluate one of the triple integrals.`,
        statement: T`\[Q=\{(x,y,z):\ 0\le x\le1,\ 0\le y\le5x,\ 0\le z\le3\}\]`,
        parts: [
          { label: '(a)', prompt: T`The order \(dx\,dy\,dz\)`, answer: mcq([
            T`\int_0^3\!\int_0^5\!\int_{y/5}^{1}xyz\,dx\,dy\,dz`,
            T`\int_0^3\!\int_0^5\!\int_0^{y/5}xyz\,dx\,dy\,dz`,
            T`\int_0^3\!\int_0^1\!\int_{y/5}^{1}xyz\,dx\,dy\,dz`,
            T`\int_0^3\!\int_0^5\!\int_{5y}^{1}xyz\,dx\,dy\,dz`]) },
          { label: '(b)', prompt: 'Value', answer: mcq([T`\frac{225}{16}`, T`\frac{225}{8}`, T`\frac{75}{16}`, T`\frac{45}{16}`], num(225 / 16)) },
        ],
        solution: {
          steps: [
            T`(a) In the \(xy\)-plane the region is the triangle \(0\le y\le5x\), \(0\le x\le1\). Described horizontally: \(0\le y\le5\), \(\tfrac y5\le x\le1\). With \(0\le z\le3\) outermost: \[\int_0^3\!\int_0^5\!\int_{y/5}^{1}xyz\,dx\,dy\,dz\]`,
            T`(b) Easiest order: \(\displaystyle\int_0^1\!\int_0^{5x}\!\int_0^3xyz\,dz\,dy\,dx=\frac92\int_0^1x\cdot\frac{25x^2}{2}\,dx=\frac{225}{4}\cdot\frac14=\frac{225}{16}\).`,
            T`The other orders: \(dy\,dx\,dz\): \(\int_0^3\!\int_0^1\!\int_0^{5x}\); \(dx\,dz\,dy\): \(\int_0^5\!\int_0^3\!\int_{y/5}^1\); \(dy\,dz\,dx\): \(\int_0^1\!\int_0^3\!\int_0^{5x}\); \(dz\,dx\,dy\): \(\int_0^5\!\int_{y/5}^1\!\int_0^3\).`,
          ],
        },
      },
      {
        id: '35', label: 'Exercise 35', topic: 'Five other orders',
        instr: 'The figure shows the region of integration for the given integral. Rewrite the integral as an equivalent iterated integral in the five other orders.',
        statement: T`\[\int_0^1\!\int_0^{1-y^2}\!\int_0^{1-y}dz\,dx\,dy\]`,
        figure: { box: [[0, 1.1], [0, 1.1], [0, 1.1]], items: [
          S((u, v) => [v * (1 - u * u), u, 1 - u], [0, 1], [0, 1], { color: SURF, color2: SURF2 }),
          S((u, v) => [1 - u * u, u, v * (1 - u)], [0, 1], [0, 1], { color: WALL, color2: WALL2, opacity: 0.6 })] },
        figCaption: T`Top: the plane \(z=1-y\). Side: the cylinder \(x=1-y^2\).`,
        parts: [
          { label: '(a)', prompt: T`The order \(dz\,dy\,dx\)`, answer: mcq([
            T`\int_0^1\!\int_0^{\sqrt{1-x}}\!\int_0^{1-y}dz\,dy\,dx`,
            T`\int_0^1\!\int_0^{1-x^2}\!\int_0^{1-y}dz\,dy\,dx`,
            T`\int_0^1\!\int_0^{\sqrt{1-x}}\!\int_0^{1-x}dz\,dy\,dx`,
            T`\int_0^1\!\int_0^{1-x}\!\int_0^{1-y}dz\,dy\,dx`]) },
          { label: '(b)', prompt: T`The order \(dx\,dy\,dz\)`, answer: mcq([
            T`\int_0^1\!\int_0^{1-z}\!\int_0^{1-y^2}dx\,dy\,dz`,
            T`\int_0^1\!\int_0^{1-z}\!\int_0^{\sqrt{1-y}}dx\,dy\,dz`,
            T`\int_0^1\!\int_0^{1}\!\int_0^{1-y^2}dx\,dy\,dz`,
            T`\int_0^1\!\int_0^{1-y}\!\int_0^{1-y^2}dx\,dy\,dz`]) },
        ],
        solution: {
          steps: [
            T`The solid: \(0\le y\le1\), \(0\le x\le1-y^2\), \(0\le z\le1-y\).`,
            T`(a) Shadow in the \(xy\)-plane: \(0\le x\le1\), \(0\le y\le\sqrt{1-x}\); then \(0\le z\le1-y\): \(\displaystyle\int_0^1\!\int_0^{\sqrt{1-x}}\!\int_0^{1-y}dz\,dy\,dx\).`,
            T`(b) \(x\) innermost: \(0\le x\le1-y^2\). Shadow in the \(yz\)-plane: the triangle \(y+z\le1\): \(0\le y\le1-z\), \(0\le z\le1\): \(\displaystyle\int_0^1\!\int_0^{1-z}\!\int_0^{1-y^2}dx\,dy\,dz\).`,
            T`Also \(dx\,dz\,dy\): \(\int_0^1\!\int_0^{1-y}\!\int_0^{1-y^2}dx\,dz\,dy\). The orders with \(y\) innermost need two pieces, split along \(x=2z-z^2\) (where \(\sqrt{1-x}=1-z\)): \[\int_0^1\!\int_0^{2z-z^2}\!\int_0^{1-z}dy\,dx\,dz+\int_0^1\!\int_{2z-z^2}^{1}\!\int_0^{\sqrt{1-x}}dy\,dx\,dz\] and similarly for \(dy\,dz\,dx\). (Every order gives volume \(\tfrac5{12}\).)`,
          ],
        },
      },
      {
        id: '63', label: 'Exercise 63', topic: 'Average value',
        instr: T`Find the average value of the function over the given solid region: \(\text{Average}=\dfrac1V\displaystyle\iiint_Q f(x,y,z)\,dV\).`,
        statement: T`\(f(x,y,z)=z^2+4\) over the cube in the first octant bounded by the coordinate planes and the planes \(x=1\), \(y=1\) and \(z=1\).`,
        parts: [{ answer: mcq([T`\frac{13}{3}`, T`4`, T`\frac{14}{3}`, T`\frac{13}{9}`], num(13 / 3)) }],
        solution: {
          steps: [
            T`The cube has volume \(V=1\).`,
            T`\(\displaystyle\int_0^1\!\int_0^1\!\int_0^1(z^2+4)\,dz\,dy\,dx=\int_0^1(z^2+4)\,dz=\frac13+4=\frac{13}{3}\).`,
            T`Average \(=\dfrac{13/3}{1}=\dfrac{13}{3}\).`,
          ],
        },
      },
      {
        id: '66', label: 'Exercise 66', topic: 'Average value by symmetry',
        instr: T`Find the average value of the function over the given solid region.`,
        statement: T`\(f(x,y,z)=x+y\) over the solid bounded by the sphere \(x^2+y^2+z^2=3\).`,
        parts: [{ answer: mcq([T`0`, T`\sqrt{3}`, T`1`, T`2`], num(0)) }],
        solution: {
          steps: [
            T`The ball is symmetric under \(x\to-x\), and \(x\) is odd, so \(\iiint_Qx\,dV=0\). The same holds for \(y\).`,
            T`So \(\iiint_Q(x+y)\,dV=0\), and the average value is \(0\).`,
          ],
        },
      },
      {
        id: '72', label: 'Exercise 72', topic: 'Finding a value',
        instr: T`Solve for \(a\) in the triple integral.`,
        statement: T`\[\int_0^1\!\int_0^{3-a-y^2}\!\int_a^{4-x-y^2}dz\,dx\,dy=\frac{14}{15}\]`,
        parts: [{ answer: mcq([T`a=2`, T`a=1`, T`a=3`, T`a=\frac{1}{2}`], num(2)) }],
        solution: {
          steps: [
            T`Let \(b=3-a\). Inner: \(\displaystyle\int_a^{4-x-y^2}dz=(b+1-y^2)-x\).`,
            T`Middle, with \(c=b-y^2\): \(\displaystyle\int_0^{c}(c+1-x)\,dx=c+\frac{c^2}{2}\).`,
            T`Outer: \(\displaystyle\int_0^1\left[(b-y^2)+\tfrac12(b-y^2)^2\right]dy=\frac{b^2}{2}+\frac{2b}{3}-\frac{7}{30}\).`,
            T`Set it equal to \(\tfrac{14}{15}\): \(15b^2+20b-35=0\Rightarrow3b^2+4b-7=0\Rightarrow b=1\) or \(b=-\tfrac73\).`,
            T`\(b=1\) gives \(a=2\). (The other root, \(a=\tfrac{16}{3}\), makes the upper \(x\)-limit \(3-a-y^2\) negative, so it does not describe a solid.)`,
          ],
        },
      },
    ],
  };
})();

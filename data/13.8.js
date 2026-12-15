/* Section 13.8 — Extrema of Functions of Two Variables.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { exp, cbrt, abs } = Math;
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);
  const PT = (p, label, o) => Object.assign({ type: 'point', p, label }, o);
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const txt = (choices) => mcq(choices, null, { text: true });
  const SURF = '#2ba36b', SURF2 = '#9be3c0', BLUE = '#3b6fe0', RED = '#d6455d';
  // point (x, y) inside the triangle a-b-c (edges included)
  const inTri = (a, b, c) => (x, y) => {
    const s = (p, q) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
    const d1 = s(a, b), d2 = s(b, c), d3 = s(c, a);
    return !((d1 < -1e-9 || d2 < -1e-9 || d3 < -1e-9) && (d1 > 1e-9 || d2 > 1e-9 || d3 > 1e-9));
  };
  const seg = (a, b, o) => Object.assign({ type: 'curve', fn: (t) => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])], t: [0, 1] }, o);

  window.M201.sections['13.8'] = {
    id: '13.8',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Extrema of Functions of Two Variables',
    ideas: [
      { t: 'Critical points', b: T`\((a,b)\) is critical when \(f_x=f_y=0\) there, or when \(f_x\) or \(f_y\) does not exist there. Relative extrema can only occur at critical points.` },
      { t: 'Second Partials Test', b: T`\(d=f_{xx}f_{yy}-(f_{xy})^2\) at the critical point. \(d>0,\ f_{xx}>0\): minimum. \(d>0,\ f_{xx}<0\): maximum. \(d<0\): saddle point. \(d=0\): no conclusion.` },
      { t: 'Completing the square', b: T`Writing \(f\) as a sum of squares plus a constant shows the extremum at once — e.g. \((x+1)^2+(y-3)^2-4\ge-4\).` },
      { t: 'Absolute extrema on a region', b: T`On a closed, bounded region: check critical points inside, then each boundary piece (a one-variable problem) and the corners. Largest value = absolute max, smallest = absolute min.` },
    ],
    questions: [
      {
        id: '3', label: 'Exercise 3', topic: 'Extrema by completing the square',
        instr: T`Identify any extrema of the function by recognizing its given form or its form after completing the square. Verify your results by using the partial derivatives.`,
        statement: T`\[g(x,y)=(x-1)^2+(y-3)^2\]`,
        parts: [{ answer: txt([
          T`Relative minimum \((1,3,0)\)`,
          T`Relative maximum \((1,3,0)\)`,
          T`Relative minimum \((-1,-3,0)\)`,
          T`Saddle point \((1,3,0)\)`]) }],
        solution: {
          steps: [
            T`A sum of squares is never negative, and \(g=0\) only when \(x=1\) and \(y=3\). So \(g\) has a minimum \(0\) at \((1,3)\).`,
            T`Check: \(g_x=2(x-1)=0\) and \(g_y=2(y-3)=0\) give the critical point \((1,3)\).`,
            T`\(g_{xx}=2,\ g_{yy}=2,\ g_{xy}=0\Rightarrow d=4>0\) and \(g_{xx}>0\): relative minimum \((1,3,0)\).`,
          ],
          figure: { box: [[-1, 3], [1, 5], [-0.5, 6]], items: [G((x, y) => (x - 1) ** 2 + (y - 3) ** 2, { color: SURF, color2: SURF2 }), PT([1, 3, 0], '(1, 3, 0)')] },
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'Extrema by completing the square',
        instr: T`Identify any extrema of the function by recognizing its given form or its form after completing the square. Verify your results by using the partial derivatives.`,
        statement: T`\[f(x,y)=x^2+y^2+2x-6y+6\]`,
        parts: [{ answer: txt([
          T`Relative minimum \((-1,3,-4)\)`,
          T`Relative maximum \((-1,3,-4)\)`,
          T`Relative minimum \((1,-3,-4)\)`,
          T`Relative minimum \((-1,3,6)\)`]) }],
        solution: {
          steps: [
            T`Complete the squares: \(f=(x^2+2x+1)+(y^2-6y+9)+6-1-9=(x+1)^2+(y-3)^2-4\).`,
            T`So \(f\ge-4\), with equality only at \((-1,3)\).`,
            T`Check: \(f_x=2x+2=0,\ f_y=2y-6=0\Rightarrow(-1,3)\); \(d=2\cdot2-0=4>0,\ f_{xx}>0\).`,
            T`Relative minimum \((-1,3,-4)\).`,
          ],
        },
      },
      {
        id: '10', label: 'Exercise 10', topic: 'Second Partials Test',
        instr: T`Find all relative extrema and saddle points of the function. Use the Second Partials Test where applicable.`,
        statement: T`\[g(x,y)=x^2-y^2-x-y\]`,
        parts: [{ answer: txt([
          T`Saddle point \(\left(\tfrac12,-\tfrac12,0\right)\)`,
          T`Relative minimum \(\left(\tfrac12,-\tfrac12,0\right)\)`,
          T`Relative maximum \(\left(\tfrac12,-\tfrac12,0\right)\)`,
          T`Saddle point \(\left(-\tfrac12,\tfrac12,0\right)\)`]) }],
        solution: {
          steps: [
            T`\(g_x=2x-1=0\Rightarrow x=\tfrac12\) and \(g_y=-2y-1=0\Rightarrow y=-\tfrac12\).`,
            T`\(g_{xx}=2,\ g_{yy}=-2,\ g_{xy}=0\Rightarrow d=(2)(-2)-0=-4<0\).`,
            T`\(d<0\) means a saddle point. \(g\left(\tfrac12,-\tfrac12\right)=\tfrac14-\tfrac14-\tfrac12+\tfrac12=0\).`,
            T`Saddle point \(\left(\tfrac12,-\tfrac12,0\right)\).`,
          ],
          figure: { box: [[-1.5, 2.5], [-2.5, 1.5], [-3, 3]], items: [G((x, y) => x * x - y * y - x - y, { color: SURF, color2: SURF2 }), PT([0.5, -0.5, 0], 'saddle')] },
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Second Partials Test',
        instr: T`Find all relative extrema and saddle points of the function. Use the Second Partials Test where applicable.`,
        statement: T`\[f(x,y)=7x^2+2y^2-7x+16y-13\]`,
        parts: [{ answer: txt([
          T`Relative minimum \(\left(\tfrac12,-4,-\tfrac{187}{4}\right)\)`,
          T`Relative maximum \(\left(\tfrac12,-4,-\tfrac{187}{4}\right)\)`,
          T`Saddle point \(\left(\tfrac12,-4,-\tfrac{187}{4}\right)\)`,
          T`Relative minimum \(\left(-\tfrac12,4,-\tfrac{187}{4}\right)\)`]) }],
        solution: {
          steps: [
            T`\(f_x=14x-7=0\Rightarrow x=\tfrac12\); \(f_y=4y+16=0\Rightarrow y=-4\).`,
            T`\(f_{xx}=14,\ f_{yy}=4,\ f_{xy}=0\Rightarrow d=56>0\) and \(f_{xx}>0\): relative minimum.`,
            T`\(f\left(\tfrac12,-4\right)=\tfrac74-\tfrac72+32-64-13=-\tfrac{187}{4}\).`,
          ],
        },
      },
      {
        id: '20', label: 'Exercise 20', topic: 'Critical point where partials fail',
        instr: T`Find all relative extrema and saddle points of the function. Use the Second Partials Test where applicable.`,
        statement: T`\[h(x,y)=(x^2+y^2)^{1/3}+2\]`,
        parts: [{ answer: txt([
          T`Relative minimum \((0,0,2)\); the Second Partials Test does not apply there`,
          T`Relative maximum \((0,0,2)\)`,
          T`Saddle point \((0,0,2)\)`,
          T`No critical points, so no relative extrema`]) }],
        solution: {
          steps: [
            T`\[h_x=\frac{2x}{3(x^2+y^2)^{2/3}},\qquad h_y=\frac{2y}{3(x^2+y^2)^{2/3}}\]`,
            T`Away from the origin, \(h_x=0\) needs \(x=0\) and \(h_y=0\) needs \(y=0\) — so there is no critical point with \(h_x=h_y=0\). At \((0,0)\) both partials are undefined, so \((0,0)\) is the only critical point.`,
            T`The test cannot be used (the second partials do not exist at the origin). Instead: \((x^2+y^2)^{1/3}\ge0\), so \(h\ge2=h(0,0)\).`,
            T`Relative (in fact absolute) minimum \((0,0,2)\).`,
          ],
          figure: { box: [[-2, 2], [-2, 2], [1.5, 4]], items: [G((x, y) => cbrt(x * x + y * y) + 2, { color: SURF, color2: SURF2, n: 60 }), PT([0, 0, 2], '(0, 0, 2)')] },
        },
      },
      {
        id: '28', label: 'Exercise 28', topic: 'Relative extrema and saddle points',
        instr: T`Locate any relative extrema and saddle points.`,
        statement: T`\[z=e^{xy}\]`,
        parts: [{ answer: txt([
          T`Saddle point \((0,0,1)\)`,
          T`Relative minimum \((0,0,1)\)`,
          T`Relative maximum \((0,0,1)\)`,
          T`No critical points`]) }],
        solution: {
          steps: [
            T`\(z_x=ye^{xy}\) and \(z_y=xe^{xy}\). Since \(e^{xy}>0\), both are \(0\) only at \((0,0)\).`,
            T`\(z_{xx}=y^2e^{xy}=0,\ z_{yy}=x^2e^{xy}=0,\ z_{xy}=e^{xy}+xye^{xy}=1\) at \((0,0)\).`,
            T`\(d=0\cdot0-1^2=-1<0\): saddle point \((0,0,1)\).`,
          ],
          figure: { box: [[-1.6, 1.6], [-1.6, 1.6], [0, 4]], items: [G((x, y) => exp(x * y), { color: SURF, color2: SURF2 }), PT([0, 0, 1], '(0, 0, 1)')] },
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Think about it',
        instr: T`Determine whether there is a relative maximum, a relative minimum, a saddle point, or insufficient information to determine the nature of the function \(f(x,y)\) at the critical point \((x_0,y_0)\).`,
        statement: T`\[f_{xx}(x_0,y_0)=9,\qquad f_{yy}(x_0,y_0)=4,\qquad f_{xy}(x_0,y_0)=6\]`,
        parts: [{ answer: txt([
          T`Insufficient information`,
          T`Relative minimum`,
          T`Relative maximum`,
          T`Saddle point`]) }],
        solution: {
          steps: [
            T`\(d=f_{xx}f_{yy}-(f_{xy})^2=9\cdot4-6^2=36-36=0\).`,
            T`When \(d=0\) the Second Partials Test gives no conclusion: insufficient information.`,
          ],
        },
      },
      {
        id: '34', label: 'Exercise 34', topic: 'Think about it',
        instr: T`Determine whether there is a relative maximum, a relative minimum, a saddle point, or insufficient information to determine the nature of the function \(f(x,y)\) at the critical point \((x_0,y_0)\).`,
        statement: T`\[f_{xx}(x_0,y_0)=25,\qquad f_{yy}(x_0,y_0)=8,\qquad f_{xy}(x_0,y_0)=10\]`,
        parts: [{ answer: txt([
          T`Relative minimum`,
          T`Relative maximum`,
          T`Saddle point`,
          T`Insufficient information`]) }],
        solution: {
          steps: [
            T`\(d=25\cdot8-10^2=200-100=100>0\).`,
            T`\(d>0\) and \(f_{xx}=25>0\): relative minimum.`,
          ],
        },
      },
      {
        id: '38', label: 'Exercise 38', topic: 'When the test fails',
        instr: T`(a) Find the critical points, (b) test for relative extrema, (c) list the critical points for which the Second Partials Test fails.`,
        statement: T`\[f(x,y)=x^{2/3}+y^{2/3}\]`,
        parts: [
          { label: '(a)', prompt: T`Why is \((0,0)\) a critical point?`, answer: txt([
            T`\(f_x\) and \(f_y\) do not exist there`,
            T`\(f_x=f_y=0\) there`,
            T`\(d>0\) there`,
            T`It is not a critical point`]) },
          { label: '(b)', prompt: T`At \((0,0)\), \(f\) has…`, answer: txt([
            T`a relative (and absolute) minimum, \((0,0,0)\)`,
            T`a relative maximum, \((0,0,0)\)`,
            T`a saddle point, \((0,0,0)\)`,
            T`no extremum`]) },
          { label: '(c)', prompt: T`The Second Partials Test at \((0,0)\)…`, answer: txt([
            T`fails, because the second partial derivatives do not exist there`,
            T`gives \(d>0\), so a minimum`,
            T`gives \(d<0\), so a saddle point`,
            T`gives \(d=0\)`]) },
        ],
        solution: {
          steps: [
            T`(a) \(f_x=\dfrac{2}{3x^{1/3}}\) and \(f_y=\dfrac{2}{3y^{1/3}}\). They are never \(0\), and they do not exist when \(x=0\) or \(y=0\). The critical point of interest is \((0,0)\), where neither exists.`,
            T`(b) \(x^{2/3}=(x^{1/3})^2\ge0\) and likewise for \(y\), so \(f\ge0=f(0,0)\): a relative (and absolute) minimum \((0,0,0)\).`,
            T`(c) The second partials \(f_{xx}=-\tfrac{2}{9}x^{-4/3}\) and \(f_{yy}=-\tfrac29y^{-4/3}\) do not exist at \((0,0)\), so the test fails there.`,
          ],
          figure: { box: [[-2, 2], [-2, 2], [0, 3.4]], items: [G((x, y) => cbrt(x * x) + cbrt(y * y), { color: SURF, color2: SURF2, n: 60 }), PT([0, 0, 0], '(0, 0, 0)')] },
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Absolute extrema on a rectangle',
        instr: T`Find the absolute extrema of the function over the region \(R\). (\(R\) contains its boundary.)`,
        statement: T`\[f(x,y)=x^2-4xy+5,\qquad R=\{(x,y):\ 1\le x\le4,\ 0\le y\le2\}\]`,
        figure: { dim: 2, box: [[-0.5, 5], [-0.5, 3]], items: [{ type: 'region', inside: (x, y) => x >= 1 && x <= 4 && y >= 0 && y <= 2, color: BLUE }] },
        parts: [
          { label: '(a)', prompt: 'Absolute maximum', answer: mcq(['(4,\\,0,\\,21)', '(1,\\,0,\\,6)', '(4,\\,1,\\,5)', '(1,\\,2,\\,-2)'], { type: 'point', value: [4, 0, 21] }) },
          { label: '(b)', prompt: 'Absolute minimum', answer: mcq(['(4,\\,2,\\,-11)', '(1,\\,2,\\,-2)', '(2,\\,2,\\,-7)', '(0,\\,0,\\,5)'], { type: 'point', value: [4, 2, -11] }) },
        ],
        solution: {
          steps: [
            T`Inside: \(f_x=2x-4y=0\) and \(f_y=-4x=0\) give \((0,0)\), which is <b>not</b> in \(R\). So the extrema are on the boundary.`,
            T`\(x=1\): \(f=6-4y\), from \(6\) (at \(y=0\)) down to \(-2\) (at \(y=2\)).<br>\(x=4\): \(f=21-16y\), from \(21\) down to \(-11\).`,
            T`\(y=0\): \(f=x^2+5\), from \(6\) to \(21\).<br>\(y=2\): \(f=x^2-8x+5\); \(f'=2x-8=0\) at \(x=4\) (a corner): values \(-2\) and \(-11\).`,
            T`Absolute maximum \((4,0,21)\); absolute minimum \((4,2,-11)\).`,
          ],
        },
      },
      {
        id: '42', label: 'Exercise 42', topic: 'Absolute extrema on a triangle',
        instr: T`Find the absolute extrema of the function over the region \(R\). (\(R\) contains its boundary.)`,
        statement: T`\[f(x,y)=(2x-y)^2\]\(R\): the triangular region in the \(xy\)-plane with vertices \((2,0)\), \((0,1)\) and \((1,2)\).`,
        figure: { dim: 2, box: [[-0.5, 2.5], [-0.5, 2.5]], items: [
          { type: 'region', inside: inTri([2, 0], [0, 1], [1, 2]), color: BLUE },
          seg([2, 0], [0, 1], { color: BLUE }), seg([0, 1], [1, 2], { color: BLUE }), seg([1, 2], [2, 0], { color: BLUE })] },
        parts: [
          { label: '(a)', prompt: 'Absolute maximum', answer: mcq(['(2,\\,0,\\,16)', '(2,\\,0,\\,4)', '(0,\\,1,\\,1)', '(1,\\,1,\\,1)'], { type: 'point', value: [2, 0, 16] }) },
          { label: '(b)', prompt: 'Absolute minimum', answer: txt([
            T`\(0\), at every point \((x,2x)\) with \(\tfrac25\le x\le1\)`,
            T`\(0\), only at \((1,2)\)`,
            T`\(1\), at \((0,1)\)`,
            T`\(0\), only at \((0,0)\)`]) },
        ],
        solution: {
          steps: [
            T`\(f=(2x-y)^2\ge0\), and \(f=0\) exactly on the line \(y=2x\). (Indeed \(f_x=4(2x-y)\) and \(f_y=-2(2x-y)\) vanish on that whole line.)`,
            T`The linear expression \(2x-y\) has the values \(4,\ -1,\ 0\) at the vertices \((2,0),(0,1),(1,2)\), so on \(R\) it runs from \(-1\) to \(4\).`,
            T`Maximum: \(|2x-y|\) is largest, \(4\), at \((2,0)\) ⇒ absolute maximum \((2,0,16)\).`,
            T`Minimum \(0\): the line \(y=2x\) crosses \(R\) from \((1,2)\) to the edge \(y=1-\tfrac x2\), where \(2x=1-\tfrac x2\Rightarrow x=\tfrac25\). So the minimum \(0\) occurs at all \((x,2x)\) with \(\tfrac25\le x\le1\).`,
          ],
          figure: { dim: 2, box: [[-0.5, 2.5], [-0.5, 2.5]], items: [
            { type: 'region', inside: inTri([2, 0], [0, 1], [1, 2]), color: BLUE },
            seg([0.4, 0.8], [1, 2], { color: RED, width: 4, name: 'f = 0' }),
            PT([2, 0], 'max 16', { color: RED })] },
        },
      },
      {
        id: '43', label: 'Exercise 43', topic: 'Absolute extrema on a region',
        instr: T`Find the absolute extrema of the function over the region \(R\). (\(R\) contains its boundary.)`,
        statement: T`\[f(x,y)=3x^2+2y^2-4y\]\(R\): the region in the \(xy\)-plane bounded by the graphs of \(y=x^2\) and \(y=4\).`,
        figure: { dim: 2, box: [[-3, 3], [-0.5, 5]], items: [{ type: 'region', inside: (x, y) => y >= x * x && y <= 4, color: BLUE }, { type: 'curve', fn: (t) => [t, t * t], t: [-2, 2], color: BLUE }] },
        parts: [
          { label: '(a)', prompt: 'Absolute maximum', answer: txt([
            T`\(28\), at \((\pm2,4)\)`,
            T`\(28\), at \((2,4)\) only`,
            T`\(16\), at \((0,4)\)`,
            T`\(44\), at \((\pm2,4)\)`]) },
          { label: '(b)', prompt: 'Absolute minimum', answer: txt([
            T`\(-2\), at \((0,1)\)`,
            T`\(-\tfrac18\), at \(\left(\pm\tfrac12,\tfrac14\right)\)`,
            T`\(0\), at \((0,0)\)`,
            T`\(-2\), at \((0,-1)\)`]) },
        ],
        solution: {
          steps: [
            T`Inside: \(f_x=6x=0,\ f_y=4y-4=0\Rightarrow(0,1)\), which is in \(R\) (\(0\le1\le4\)). \(f(0,1)=-2\).`,
            T`Top edge \(y=4\), \(-2\le x\le2\): \(f=3x^2+16\), from \(16\) (at \(x=0\)) to \(28\) (at \(x=\pm2\)).`,
            T`Curved edge \(y=x^2\): \(3x^2=3y\), so \(f=2y^2-y\) for \(0\le y\le4\). Its minimum is \(-\tfrac18\) at \(y=\tfrac14\); its maximum is \(28\) at \(y=4\).`,
            T`Compare: absolute maximum \(28\) at \((\pm2,4)\); absolute minimum \(-2\) at \((0,1)\).`,
          ],
        },
      },
      {
        id: '47', label: 'Exercise 47', topic: 'Function of three variables',
        instr: T`Find the critical points of the function and, from the form of the function, determine whether a relative maximum or a relative minimum occurs at each point.`,
        statement: T`\[f(x,y,z)=x^2+(y-3)^2+(z+1)^2\]`,
        parts: [{ answer: txt([
          T`Relative minimum at \((0,3,-1)\)`,
          T`Relative maximum at \((0,3,-1)\)`,
          T`Relative minimum at \((0,-3,1)\)`,
          T`Saddle point at \((0,3,-1)\)`]) }],
        solution: {
          steps: [
            T`\(f_x=2x,\ f_y=2(y-3),\ f_z=2(z+1)\) are all \(0\) at \((0,3,-1)\).`,
            T`\(f\) is a sum of squares, so \(f\ge0=f(0,3,-1)\): a relative minimum (value \(0\)).`,
          ],
        },
      },
      {
        id: '53', label: 'Exercise 53', topic: 'Comparing functions',
        instr: T`Consider the functions \(f(x,y)=x^2-y^2\) and \(g(x,y)=x^2+y^2\).`,
        statement: T`(a) Show that both functions have a critical point at \((0,0)\). (b) Explain how \(f\) and \(g\) behave differently at this critical point.`,
        parts: [
          { label: '(a)', prompt: T`At \((0,0)\)…`, answer: txt([
            T`\(\nabla f=\nabla g=\mathbf 0\), so \((0,0)\) is a critical point of both`,
            T`\(\nabla f=\mathbf 0\) but \(\nabla g\neq\mathbf 0\)`,
            T`\(\nabla g=\mathbf 0\) but \(\nabla f\neq\mathbf 0\)`,
            T`neither gradient is \(\mathbf 0\)`]) },
          { label: '(b)', prompt: T`At \((0,0)\)…`, answer: txt([
            T`\(f\) has a saddle point and \(g\) has a relative minimum`,
            T`both have a relative minimum`,
            T`\(f\) has a relative minimum and \(g\) has a saddle point`,
            T`both have a saddle point`]) },
        ],
        solution: {
          steps: [
            T`(a) \(f_x=2x,\ f_y=-2y\) and \(g_x=2x,\ g_y=2y\): all are \(0\) at \((0,0)\).`,
            T`(b) For \(f\): \(d=(2)(-2)-0=-4<0\) ⇒ saddle point.`,
            T`For \(g\): \(d=(2)(2)-0=4>0\) and \(g_{xx}>0\) ⇒ relative minimum.`,
          ],
          figures: [
            { label: T`\(f=x^2-y^2\): saddle`, spec: { box: [[-2, 2], [-2, 2], [-4, 4]], items: [G((x, y) => x * x - y * y, { color: SURF, color2: SURF2 })] } },
            { label: T`\(g=x^2+y^2\): minimum`, spec: { box: [[-2, 2], [-2, 2], [-0.5, 8]], items: [G((x, y) => x * x + y * y, { color: '#3b6fe0', color2: '#a9c2f5' })] } },
          ],
        },
      },
    ],
  };
})();

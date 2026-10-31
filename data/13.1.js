/* Section 13.1 — Introduction to Functions of Several Variables. */
(function () {
  const T = String.raw;
  const TAU = 2 * Math.PI;
  const B = (cx, cy, cz, r) => [[cx - r, cx + r], [cy - r, cy + r], [cz - r, cz + r]];
  const P = (fn, u, v, o) => Object.assign({ type: 'param', fn, u, v }, o);
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);
  const PL = (coef, o) => Object.assign({ type: 'plane', coef }, o);
  const cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt, exp = Math.exp, ln = Math.log;
  const SURF = '#3b6fe0', SURF2 = '#8fb0f5';
  const yesNo = (i) => ({ type: 'choice', options: ['Yes', 'No'], correct: i });
  const QUADRICS = ['Ellipsoid', 'Hyperboloid of one sheet', 'Hyperboloid of two sheets', 'Elliptic cone', 'Elliptic paraboloid', 'Hyperbolic paraboloid'];
  const INEQ_HINT = T`Type an inequality, e.g. \(x^2+y^2\le 4\) (use the ≤ key or type <=).`;
  const RANGE_HINT = T`Type an interval like \([0,\infty)\) or an inequality like \(0\le z\le 3\).`;

  // Contour maps for the matching exercise (47–50 in the book).
  const C2 = (f, levels, box) => ({ dim: 2, box: box || [[-3, 3], [-3, 3]], items: [{ type: 'contour', f, levels, labels: false, color: '#3b6fe0' }] });
  const maps = [
    { label: '(a)', spec: C2((x, y) => x * x + 2 * y * y, [1.5, 3, 4.5, 6, 6.8, 7.4, 8]) },
    { label: '(b)', spec: C2((x, y) => y - x * x, [-2.5, -1.5, -0.8, -0.3, 0, 0.3, 0.8, 1.5]) },
    { label: '(c)', spec: C2((x, y) => exp(1 - x * x - y * y), [0.02, 0.2, 1, 1.6, 2, 2.3, 2.5]) },
    { label: '(d)', spec: C2((x, y) => y * y - x * x, [-4, -2, -1, -0.3, 0, 0.3, 1, 2, 4]) },
  ];

  window.M201.sections['13.1'] = {
    id: '13.1',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Introduction to Functions of Several Variables',
    ideas: [
      { t: 'Is z a function?', b: T`Each \((x,y)\) must give exactly one \(z\). Solve for \(z\): a \(\pm\) (two outputs) means it is <b>not</b> a function.` },
      { t: 'Domain', b: T`Start with the whole plane and remove what breaks: \(\sqrt{\ }\) needs \(\ge0\), \(\ln\) needs \(>0\), denominators \(\neq0\), \(\arcsin,\arccos\) need inputs in \([-1,1]\).` },
      { t: 'Range', b: T`All output values. Ask: what is the smallest and largest the expression can be?` },
      { t: 'Graph = surface', b: T`\(z=f(x,y)\). A linear \(f\) gives a plane; if \(f\) uses only one variable, the graph is a cylinder.` },
      { t: 'Level curves', b: T`Set \(f(x,y)=c\) for several values of \(c\); together they form a contour map. Curves close together mean a steep surface.` },
      { t: 'Level surfaces', b: T`\(f(x,y,z)=c\) is a surface in space — usually a quadric or a cylinder from 11.6.` },
    ],
    questions: [
      {
        id: '7', label: 'Exercise 7', topic: 'Is z a function of x and y?',
        instr: T`Determine whether \(z\) is a function of \(x\) and \(y\).`,
        statement: T`\[\frac{x^2}{4}+\frac{y^2}{9}+z^2=1\]`,
        parts: [{ prompt: T`Is \(z\) a function of \(x\) and \(y\)?`, answer: yesNo(1) }],
        solution: {
          steps: [
            T`Solve for \(z\): \[z=\pm\sqrt{1-\frac{x^2}{4}-\frac{y^2}{9}}\]`,
            T`For a point such as \((0,0)\) there are two values, \(z=1\) and \(z=-1\).`,
            T`One input gives two outputs, so \(z\) is <b>not</b> a function of \(x\) and \(y\). (The surface is an ellipsoid; it fails the "vertical line test".)`,
          ],
        },
      },
      {
        id: '8', label: 'Exercise 8', topic: 'Is z a function of x and y?',
        instr: T`Determine whether \(z\) is a function of \(x\) and \(y\).`,
        statement: T`\[z+x\ln y-8yz=0\]`,
        parts: [{ prompt: T`Is \(z\) a function of \(x\) and \(y\)?`, answer: yesNo(0) }],
        solution: {
          steps: [
            T`Collect the \(z\)-terms: \(z(1-8y)=-x\ln y\).`,
            T`Solve: \[z=\frac{x\ln y}{8y-1}\]`,
            T`Each \((x,y)\) in the domain (\(y>0,\ y\neq\tfrac18\)) gives exactly one \(z\), so <b>yes</b>, \(z\) is a function of \(x\) and \(y\).`,
          ],
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Evaluating a function',
        instr: T`Evaluate the function at the given values of the independent variables. Simplify the results.`,
        statement: T`\[f(x,y)=x\sin y\]`,
        parts: [
          { label: '(a)', prompt: T`\(f\!\left(2,\tfrac{\pi}{4}\right)\)`, answer: { type: 'number', value: Math.SQRT2, display: T`\sqrt2`, tests: { ok: [T`\sqrt2`, T`2\sin\frac{\pi}{4}`, '1.414'], no: ['2', T`\frac{\sqrt2}{2}`] } } },
          { label: '(b)', prompt: T`\(f(3,1)\)`, answer: { type: 'number', value: 3 * sin(1), display: T`3\sin 1\approx 2.524`, tests: { ok: [T`3\sin1`, T`3\sin\left(1\right)`, '2.52'], no: ['3', T`\sin3`] } } },
          { label: '(c)', prompt: T`\(f(-3,0)\)`, answer: { type: 'number', value: 0, display: '0', tests: { ok: ['0'], no: ['-3'] } } },
          { label: '(d)', prompt: T`\(f\!\left(4,\tfrac{\pi}{2}\right)\)`, answer: { type: 'number', value: 4, display: '4', tests: { ok: ['4'], no: ['0'] } } },
        ],
        solution: {
          steps: [
            T`(a) \(f\!\left(2,\tfrac{\pi}{4}\right)=2\sin\tfrac{\pi}{4}=2\cdot\tfrac{\sqrt2}{2}=\sqrt2\)`,
            T`(b) \(f(3,1)=3\sin 1\approx 2.524\) (radians!)`,
            T`(c) \(f(-3,0)=-3\sin0=0\)`,
            T`(d) \(f\!\left(4,\tfrac{\pi}{2}\right)=4\sin\tfrac{\pi}{2}=4\)`,
          ],
        },
      },
      {
        id: '18', label: 'Exercise 18', topic: 'Evaluating a function defined by an integral',
        instr: T`Evaluate the function at the given values of the independent variables. Simplify the results.`,
        statement: T`\[g(x,y)=\int_x^y \frac{1}{t}\,dt\]`,
        parts: [
          { label: '(a)', prompt: T`\(g(4,1)\)`, answer: { type: 'number', value: -ln(4), display: T`\ln\tfrac14=-\ln 4`, tests: { ok: [T`-\ln4`, T`\ln\frac{1}{4}`, '-1.386'], no: [T`\ln4`] } } },
          { label: '(b)', prompt: T`\(g(6,3)\)`, answer: { type: 'number', value: -ln(2), display: T`\ln\tfrac12=-\ln 2`, tests: { ok: [T`-\ln2`, T`\ln\frac{3}{6}`], no: [T`\ln2`] } } },
          { label: '(c)', prompt: T`\(g(2,5)\)`, answer: { type: 'number', value: ln(2.5), display: T`\ln\tfrac52`, tests: { ok: [T`\ln\frac{5}{2}`, T`\ln5-\ln2`, '0.916'], no: [T`\ln\frac{2}{5}`] } } },
          { label: '(d)', prompt: T`\(g\!\left(\tfrac12,7\right)\)`, answer: { type: 'number', value: ln(14), display: T`\ln 14`, tests: { ok: [T`\ln14`, T`\ln7-\ln\frac{1}{2}`], no: [T`\ln\frac{7}{2}`] } } },
        ],
        solution: {
          steps: [
            T`Integrate first: \[g(x,y)=\Big[\ln|t|\Big]_x^y=\ln|y|-\ln|x|=\ln\left|\frac{y}{x}\right|\]`,
            T`(a) \(g(4,1)=\ln\tfrac14=-\ln4\)`,
            T`(b) \(g(6,3)=\ln\tfrac36=-\ln2\)`,
            T`(c) \(g(2,5)=\ln\tfrac52\)`,
            T`(d) \(g\!\left(\tfrac12,7\right)=\ln\dfrac{7}{1/2}=\ln14\)`,
          ],
        },
      },
      {
        id: '28', label: 'Exercise 28', topic: 'Domain and range',
        instr: T`Find the domain and range of the function.`,
        statement: T`\[f(x,y)=\sqrt{9-6x^2+y^2}\]`,
        parts: [
          { label: '(a)', prompt: INEQ_HINT, answer: { type: 'region', prefix: T`\text{Domain:}`, inside: (x, y) => 9 - 6 * x * x + y * y >= 0,
            edge: [[sqrt(1.5), 0, true], [sqrt(3), 3, true], [-sqrt(3), -3, true]], display: T`\{(x,y):\ 6x^2-y^2\le 9\}`,
            tests: { ok: [T`6x^2-y^2\le9`, T`9-6x^2+y^2\ge0`, T`\frac{x^2}{3/2}-\frac{y^2}{9}\le1`, T`\left\lbrace(x,y):6x^2-y^2\le9\right\rbrace`], no: ['6x^2-y^2<9', T`6x^2+y^2\le9`] } } },
          { label: '(b)', prompt: RANGE_HINT, answer: { type: 'interval', prefix: T`\text{Range:}`, lo: 0, hi: Infinity, lc: true, hc: false, display: T`[0,\infty)`,
            tests: { ok: [T`[0,\infty)`, T`z\ge0`, T`\lbrack0,\infty)`], no: ['[0,3]', T`(0,\infty)`] } } },
        ],
        solution: {
          steps: [
            T`The square root needs a nonnegative input: \(9-6x^2+y^2\ge0\), i.e. \(6x^2-y^2\le9\), or \[\frac{x^2}{3/2}-\frac{y^2}{9}\le1\]`,
            T`Domain: the region between (and on) the two branches of the hyperbola \(\frac{x^2}{3/2}-\frac{y^2}{9}=1\).`,
            T`Range: \(f\ge0\), and \(f=0\) on the hyperbola. Along the \(y\)-axis \(f(0,y)=\sqrt{9+y^2}\) grows without bound, so the range is \([0,\infty)\).`,
            T`<i>Note:</i> some answer keys list \(0\le z\le3\); that would be right for \(\sqrt{9-6x^2-y^2}\), but here \(+y^2\) makes \(f\) unbounded.`,
          ],
          figure: { dim: 2, box: [[-5, 5], [-5, 5]], items: [{ type: 'region', inside: (x, y) => 9 - 6 * x * x + y * y >= 0, color: '#3b6fe0' }, { type: 'contour', f: (x, y) => 6 * x * x - y * y, levels: [9], labels: false, color: '#3b6fe0' }] },
          figCaption: 'Shaded: the domain 6x² − y² ≤ 9 (boundary included).',
        },
      },
      {
        id: '29', label: 'Exercise 29', topic: 'Domain and range',
        instr: T`Find the domain and range of the function.`,
        statement: T`\[f(x,y)=\arccos(x+y)\]`,
        parts: [
          { label: '(a)', prompt: INEQ_HINT, answer: { type: 'region', prefix: T`\text{Domain:}`, inside: (x, y) => Math.abs(x + y) <= 1,
            edge: [[0.5, 0.5, true], [-0.25, -0.75, true], [2, -1, true]], display: T`\{(x,y):\ -1\le x+y\le 1\}`,
            tests: { ok: [T`-1\le x+y\le1`, T`\left|x+y\right|\le1`, T`-1\le x+y,x+y\le1`], no: ['-1<x+y<1', T`x+y\le1`] } } },
          { label: '(b)', prompt: RANGE_HINT, answer: { type: 'interval', prefix: T`\text{Range:}`, lo: 0, hi: Math.PI, lc: true, hc: true, display: T`[0,\pi]`,
            tests: { ok: [T`[0,\pi]`, T`0\le z\le\pi`], no: [T`\left[-\frac{\pi}{2},\frac{\pi}{2}\right]`, T`(0,\pi)`] } } },
        ],
        solution: {
          steps: [
            T`\(\arccos u\) is defined only for \(-1\le u\le1\). So the domain is \(-1\le x+y\le1\): the strip between the parallel lines \(x+y=-1\) and \(x+y=1\), including the lines.`,
            T`\(\arccos\) takes every value from \(0\) to \(\pi\), so the range is \([0,\pi]\).`,
          ],
          figure: { dim: 2, box: [[-3, 3], [-3, 3]], items: [{ type: 'region', inside: (x, y) => Math.abs(x + y) <= 1, color: '#3b6fe0' }, { type: 'contour', f: (x, y) => x + y, levels: [-1, 1], labels: false, color: '#3b6fe0' }] },
          figCaption: 'Shaded: the domain −1 ≤ x + y ≤ 1.',
        },
      },
      {
        id: '32', label: 'Exercise 32', topic: 'Domain and range',
        instr: T`Find the domain and range of the function.`,
        statement: T`\[f(x,y)=\ln(xy-6)\]`,
        parts: [
          { label: '(a)', prompt: INEQ_HINT, answer: { type: 'region', prefix: T`\text{Domain:}`, inside: (x, y) => x * y > 6,
            edge: [[2, 3, false], [-3, -2, false], [6, 1, false]], display: T`\{(x,y):\ xy>6\}`,
            tests: { ok: ['xy>6', 'xy-6>0', T`\{(x,y):xy>6\}`], no: [T`xy\ge6`, 'xy<6'] } } },
          { label: '(b)', prompt: RANGE_HINT, answer: { type: 'interval', prefix: T`\text{Range:}`, lo: -Infinity, hi: Infinity, lc: false, hc: false, display: T`(-\infty,\infty)\ \text{(all real numbers)}`,
            tests: { ok: [T`(-\infty,\infty)`, T`\mathbb{R}`], no: [T`(0,\infty)`, T`[0,\infty)`] } } },
        ],
        solution: {
          steps: [
            T`The logarithm needs a positive input: \(xy-6>0\), i.e. \(xy>6\).`,
            T`Domain: the points beyond the hyperbola \(xy=6\) in the first and third quadrants (the hyperbola itself is excluded).`,
            T`As \(xy-6\) runs over all positive numbers, \(\ln(xy-6)\) takes every real value. Range: all real numbers.`,
          ],
          figure: { dim: 2, box: [[-8, 8], [-8, 8]], items: [{ type: 'region', inside: (x, y) => x * y > 6, color: '#3b6fe0' }, { type: 'contour', f: (x, y) => x * y, levels: [6], labels: false, color: '#3b6fe0' }] },
          figCaption: 'Shaded: the domain xy > 6 (the hyperbola xy = 6 is not included).',
        },
      },
      {
        id: '35', label: 'Exercise 35', topic: 'Sketching a surface',
        instr: T`Describe and sketch the surface given by the function.`,
        statement: T`\[f(x,y)=4\]`,
        parts: [
          { label: '(a)', prompt: 'Describe the surface', answer: { type: 'choice', correct: 0, options: [
            T`A horizontal plane 4 units above the \(xy\)-plane`, 'A vertical plane', T`A line parallel to the \(x\)-axis`, 'A sphere of radius 4'] } },
          { label: '(b)', prompt: 'Your sketch (self-check)', answer: { type: 'self', model: T`<p>The graph is \(z=4\): a plane parallel to the \(xy\)-plane, crossing the \(z\)-axis at \(4\).</p>`,
            figure: { box: B(0, 0, 2.5, 5), items: [PL([0, 0, 1, 4], { opacity: 0.6 })] } } },
        ],
        solution: {
          steps: [
            T`The graph of \(f\) is \(z=4\): every point \((x,y)\) is lifted to height \(4\).`,
            T`That is a <b>horizontal plane</b> parallel to the \(xy\)-plane, 4 units above it. Domain: the whole plane; range: \(\{4\}\).`,
          ],
        },
      },
      {
        id: '38', label: 'Exercise 38', topic: 'Sketching a surface',
        instr: T`Describe and sketch the surface given by the function.`,
        statement: T`\[g(x,y)=\tfrac12\,y\]`,
        parts: [
          { label: '(a)', prompt: 'Describe the surface', answer: { type: 'choice', correct: 0, options: [
            T`A plane that contains the \(x\)-axis and rises with slope \(\tfrac12\) in the \(y\)-direction`, 'A horizontal plane', 'A parabolic cylinder', T`A line in the \(yz\)-plane`] } },
          { label: '(b)', prompt: 'Your sketch (self-check)', answer: { type: 'self', model: T`<p>Draw the line \(z=\tfrac12y\) in the \(yz\)-plane, then slide it parallel to the \(x\)-axis: a tilted plane through the \(x\)-axis.</p>`,
            figure: { box: B(0, 0, 0, 4), items: [PL([0, 0.5, -1, 0], { opacity: 0.6 })] } } },
        ],
        solution: {
          steps: [
            T`The graph is \(z=\tfrac12y\), i.e. \(y-2z=0\): a <b>plane</b>.`,
            T`\(x\) is missing, so the plane contains lines parallel to the \(x\)-axis — including the \(x\)-axis itself (where \(y=z=0\)).`,
            T`In the \(yz\)-plane its trace is the line \(z=\tfrac12y\) with slope \(\tfrac12\).`,
          ],
        },
      },
      {
        id: '40', label: 'Exercise 40', topic: 'Sketching a surface',
        instr: T`Describe and sketch the surface given by the function.`,
        statement: T`\[z=\tfrac12\sqrt{x^2+y^2}\]`,
        parts: [
          { label: '(a)', prompt: 'Describe the surface', answer: { type: 'choice', correct: 0, options: [
            'The upper half of a circular cone with vertex at the origin', 'A paraboloid opening upward', 'An upper hemisphere', 'A complete double cone'] } },
          { label: '(b)', prompt: 'Your sketch (self-check)', answer: { type: 'self', model: T`<p>Level curves \(z=c\) are circles of radius \(2c\); the trace in the \(xz\)-plane is \(z=\tfrac12|x|\). Together: an upward-opening cone (top half only, since \(z\ge0\)).</p>`,
            figure: { box: B(0, 0, 1.5, 4), items: [G((x, y) => 0.5 * sqrt(x * x + y * y), { color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`Square both sides: \(z^2=\tfrac14(x^2+y^2)\), the equation of a circular cone with axis the \(z\)-axis.`,
            T`The square root makes \(z\ge0\), so only the <b>upper half</b> of the cone is the graph.`,
            T`Horizontal traces \(z=c\) are circles \(x^2+y^2=4c^2\); the vertex is the origin.`,
          ],
        },
      },
      {
        id: '47', label: 'Exercise 47', topic: 'Matching a surface with its contour map',
        instr: T`Match the graph of the surface with one of the contour maps (a)–(d).`,
        statement: T`\[f(x,y)=e^{\,1-x^2-y^2}\]`,
        figure: { box: [[-2.5, 2.5], [-2.5, 2.5], [-0.5, 3.2]], items: [G((x, y) => exp(1 - x * x - y * y), { color: '#2ba36b', color2: '#9be3c0' })] },
        figures: maps,
        parts: [
          { prompt: 'Which contour map?', answer: { type: 'choice', options: ['(a)', '(b)', '(c)', '(d)'], correct: 2 } },
        ],
        solution: {
          steps: [
            T`Level curves: \(e^{1-x^2-y^2}=c\). Take \(\ln\): \(1-x^2-y^2=\ln c\).`,
            T`So \(x^2+y^2=1-\ln c\): <b>circles</b> centred at the origin.`,
            T`The surface rises to a peak of \(e\) at the origin, and the circles bunch together where it is steep. That is contour map <b>(c)</b>.`,
          ],
          figures: [maps[2]],
        },
      },
      {
        id: '54', label: 'Exercise 54', topic: 'Level curves',
        instr: T`Describe the level curves of the function. Sketch a contour map of the surface using level curves for the given \(c\)-values.`,
        statement: T`\[f(x,y)=\sqrt{9-x^2-y^2},\qquad c=0,\,1,\,2,\,3\]`,
        parts: [
          { label: '(a)', prompt: 'The level curves are…', answer: { type: 'choice', correct: 0, options: ['Concentric circles centred at the origin', 'Parallel lines', 'Hyperbolas', 'Parabolas'] } },
          { label: '(b)', prompt: T`Radius of the level curve for \(c=2\)`, answer: { type: 'number', prefix: 'r=', value: sqrt(5), display: T`\sqrt5\approx 2.24`, tests: { ok: [T`\sqrt5`, '2.236'], no: ['2', '5'] } } },
          { label: '(c)', prompt: T`The level "curve" for \(c=3\) is…`, answer: { type: 'choice', correct: 0, options: ['Just the point (0, 0)', 'A circle of radius 3', 'Empty — it does not exist'] } },
          { label: '(d)', prompt: 'Your contour map (self-check)', answer: { type: 'self', model: T`<p>Circles \(x^2+y^2=9-c^2\): radius \(3\) for \(c=0\), \(2\sqrt2\) for \(c=1\), \(\sqrt5\) for \(c=2\), and the single point \((0,0)\) for \(c=3\).</p>`,
            figure: { dim: 2, box: [[-3.5, 3.5], [-3.5, 3.5]], items: [{ type: 'contour', f: (x, y) => sqrt(9 - x * x - y * y), levels: [0.001, 1, 2], labels: false, colors: ['#3b6fe0', '#e8833a', '#2ba36b'] }, { type: 'point', p: [0, 0], label: 'c = 3', color: '#d6455d' }] } } },
        ],
        solution: {
          steps: [
            T`Set \(\sqrt{9-x^2-y^2}=c\) and square: \(x^2+y^2=9-c^2\).`,
            T`These are circles centred at the origin with radius \(\sqrt{9-c^2}\).`,
            T`\(c=0\): radius \(3\). \(c=1\): radius \(\sqrt8=2\sqrt2\). \(c=2\): radius \(\sqrt5\). \(c=3\): radius \(0\) — just the point \((0,0)\), the top of the hemisphere.`,
          ],
        },
      },
      {
        id: '58', label: 'Exercise 58', topic: 'Level curves',
        instr: T`Describe the level curves of the function. Sketch a contour map of the surface using level curves for the given \(c\)-values.`,
        statement: T`\[f(x,y)=\ln(x-y),\qquad c=0,\ \pm\tfrac12,\ \pm1,\ \pm\tfrac32,\ \pm2\]`,
        parts: [
          { label: '(a)', prompt: 'The level curves are…', answer: { type: 'choice', correct: 0, options: ['Parallel lines with slope 1', 'Concentric circles', 'Lines through the origin', 'Hyperbolas'] } },
          { label: '(b)', prompt: T`Equation of the level curve for \(c=0\)`, answer: { type: 'equation', vars: ['x', 'y'], F: (v) => v.x - v.y - 1, display: T`y=x-1`,
            tests: { ok: ['y=x-1', 'x-y=1', 'x-1=y'], no: ['y=x+1', 'y=x'] } } },
          { label: '(c)', prompt: 'Your contour map (self-check)', answer: { type: 'self', model: T`<p>Lines \(y=x-e^c\), all with slope \(1\), crossing the \(x\)-axis at \(x=e^c\) (between \(e^{-2}\approx0.14\) and \(e^2\approx7.4\)).</p>`,
            figure: { dim: 2, box: [[-2, 8], [-8, 2]], items: [{ type: 'contour', f: (x, y) => (x > y ? ln(x - y) : NaN), levels: [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2], labels: true, color: '#3b6fe0' }] } } },
        ],
        solution: {
          steps: [
            T`Set \(\ln(x-y)=c\). Exponentiate: \(x-y=e^c\), so \[y=x-e^c\]`,
            T`Every level curve is a line of <b>slope 1</b>; only the intercept changes with \(c\). They are parallel and lie below the line \(y=x\) (where \(x-y>0\)).`,
            T`For \(c=0\): \(x-y=1\), i.e. \(y=x-1\).`,
          ],
        },
      },
      {
        id: '75', label: 'Exercise 75', topic: 'Level surface',
        instr: T`Describe and sketch the graph of the level surface \(f(x,y,z)=c\) at the given value of \(c\).`,
        statement: T`\[f(x,y,z)=4x^2+4y^2-z^2,\qquad c=0\]`,
        parts: [
          { label: '(a)', prompt: 'Type of surface', answer: { type: 'choice', options: QUADRICS, correct: 3 } },
          { label: '(b)', prompt: 'Its axis is the…', answer: { type: 'choice', options: [T`\(x\)-axis`, T`\(y\)-axis`, T`\(z\)-axis`], correct: 2 } },
          { label: '(c)', prompt: 'Your sketch (self-check)', answer: { type: 'self', model: T`<p>A double cone around the \(z\)-axis with vertex at the origin; the traces \(z=k\) are circles \(x^2+y^2=\tfrac{k^2}{4}\).</p>`,
            figure: { box: B(0, 0, 0, 4), items: [P((s, t) => [(s / 2) * cos(t), (s / 2) * sin(t), s], [-4, 4], [0, TAU], { color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`The level surface is \(4x^2+4y^2-z^2=0\), i.e. \(z^2=4x^2+4y^2\).`,
            T`Three squared terms and no constant ⇒ an <b>elliptic (here circular) cone</b>, with axis the \(z\)-axis.`,
            T`Traces \(z=k\): circles \(x^2+y^2=\tfrac{k^2}{4}\); the vertex is the origin.`,
          ],
        },
      },
      {
        id: '76', label: 'Exercise 76', topic: 'Level surface',
        instr: T`Describe and sketch the graph of the level surface \(f(x,y,z)=c\) at the given value of \(c\).`,
        statement: T`\[f(x,y,z)=\sin x-z,\qquad c=0\]`,
        parts: [
          { label: '(a)', prompt: 'Describe the surface', answer: { type: 'choice', correct: 0, options: [
            T`A cylinder: the curve \(z=\sin x\) slid parallel to the \(y\)-axis`,
            T`Only the sine curve \(z=\sin x\) in the \(xz\)-plane`,
            'A plane',
            T`A cylinder with rulings parallel to the \(z\)-axis`] } },
          { label: '(b)', prompt: 'Your sketch (self-check)', answer: { type: 'self', model: T`<p>Draw \(z=\sin x\) in the \(xz\)-plane and slide it along the \(y\)-axis: a "corrugated sheet".</p>`,
            figure: { box: [[-6.3, 6.3], [-3, 3], [-2, 2]], items: [G((x, y) => sin(x), { color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`The level surface is \(\sin x-z=0\), i.e. \(z=\sin x\).`,
            T`The variable \(y\) is missing, so this is a <b>cylinder</b> whose rulings are parallel to the \(y\)-axis.`,
            T`Its generating curve is the sine wave \(z=\sin x\) in the \(xz\)-plane.`,
          ],
        },
      },
    ],
  };
})();

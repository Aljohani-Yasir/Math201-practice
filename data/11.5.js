/* Section 11.5 — Lines and Planes in Space.
   Answer specs are checked by js/checkers.js; `tests` lists sample inputs
   (as a student would type them) used by test.html to verify every checker. */
(function () {
  const T = String.raw;
  const acosDeg = (x) => (Math.acos(x) * 180) / Math.PI;

  // Figure helpers
  const OK = '#18a058', BAD = '#e5484d', VEC = '#9b5de5';
  const L = (p, d, o) => Object.assign({ type: 'line', p, d }, o);
  const PL = (coef, o) => Object.assign({ type: 'plane', coef }, o);
  const PT = (p, label, o) => Object.assign({ type: 'point', p, label }, o);
  const SEG = (a, b, o) => Object.assign({ type: 'segment', a, b }, o);
  const B = (cx, cy, cz, r) => [[cx - r, cx + r], [cy - r, cy + r], [cz - r, cz + r]];
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const scl = (k, a) => a.map((v) => k * v);
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const footOnPlane = (q, n, d) => add(q, scl(-(dot(n, q) - d) / dot(n, n), n));
  const footOnLine = (q, p, u) => add(p, scl(dot(add(q, scl(-1, p)), u) / dot(u, u), u));

  const onLine = (i) => ({ type: 'choice', options: ['On the line', 'Not on the line'], correct: i });
  const inPlane = (i) => ({ type: 'choice', options: ['In the plane', 'Not in the plane'], correct: i });
  const yesNo = (i) => ({ type: 'choice', options: ['Yes', 'No'], correct: i });

  const foot89 = footOnPlane([2, 8, 4], [2, 1, 1], 5);
  const foot96 = footOnLine([1, -2, 4], [0, -3, 2], [2, 1, 2]);
  const foot99 = footOnLine([2, 3, 4], [0, 1, 4], [3, -6, -3]);

  const skewA = {
    box: B(4, 0, 4, 8),
    items: [
      PL([17, 11, 35, 158], { name: 'Plane containing L₁', opacity: 0.3 }),
      PL([17, 11, 35, 247], { name: 'Plane containing L₂', opacity: 0.3 }),
      L([4, 5, 1], [5, 5, -4], { name: 'L₁', color: '#d6455d' }),
      L([4, -6, 7], [1, 8, -3], { name: 'L₂', color: '#1d4ed8' }),
    ],
  };

  window.M201.sections['11.5'] = {
    id: '11.5',
    chapter: 11,
    chapterTitle: 'Vectors and the Geometry of Space',
    title: 'Lines and Planes in Space',
    ideas: [
      { t: 'Line: point + direction', b: T`Through \((x_1,y_1,z_1)\) parallel to \(\langle a,b,c\rangle\): \(x=x_1+at,\ y=y_1+bt,\ z=z_1+ct\), or symmetric form \(\dfrac{x-x_1}{a}=\dfrac{y-y_1}{b}=\dfrac{z-z_1}{c}\).` },
      { t: 'Parallel, identical, intersecting?', b: T`Compare directions. Parallel directions → test one point. Otherwise equate coordinates with different parameters \(t, s\), solve two equations and check the third.` },
      { t: 'Plane: point + normal', b: T`\(a(x-x_1)+b(y-y_1)+c(z-z_1)=0\) with \(\mathbf n=\langle a,b,c\rangle\). From three points, \(\mathbf n=\overrightarrow{PQ}\times\overrightarrow{PR}\).` },
      { t: 'Angles', b: T`Lines: use directions. Planes: use normals, \(\cos\theta=\dfrac{|\mathbf n_1\cdot\mathbf n_2|}{\|\mathbf n_1\|\|\mathbf n_2\|}\). Multiples ⇒ parallel; dot product \(0\) ⇒ orthogonal.` },
      { t: 'Where two planes meet', b: T`The line of intersection has direction \(\mathbf n_1\times\mathbf n_2\). Find one common point by setting a variable (e.g. \(z=0\)) and solving.` },
      { t: 'Distances', b: T`Point–plane \(D=\dfrac{|\overrightarrow{PQ}\cdot\mathbf n|}{\|\mathbf n\|}\); point–line \(D=\dfrac{\|\overrightarrow{PQ}\times\mathbf u\|}{\|\mathbf u\|}\). Parallel planes or lines: pick a point on one and reuse these.` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Checking points on a line',
        instr: T`Determine whether each point lies on the line.`,
        statement: T`\[x=-2+t,\qquad y=3t,\qquad z=4+t\]`,
        parts: [
          { label: '(a)', prompt: T`\((0,\,6,\,6)\)`, answer: onLine(0) },
          { label: '(b)', prompt: T`\((2,\,3,\,5)\)`, answer: onLine(1) },
          { label: '(c)', prompt: T`\((-4,\,-6,\,2)\)`, answer: onLine(0) },
        ],
        solution: {
          steps: [
            T`Use the \(x\)-equation to find the only \(t\) that could produce the point, then test \(y\) and \(z\) with that same \(t\).`,
            T`(a) \(0=-2+t\Rightarrow t=2\). Then \(y=3(2)=6\) ✓ and \(z=4+2=6\) ✓ — the point <b>lies on</b> the line.`,
            T`(b) \(2=-2+t\Rightarrow t=4\). Then \(y=3(4)=12\neq 3\) — the point is <b>not on</b> the line.`,
            T`(c) \(-4=-2+t\Rightarrow t=-2\). Then \(y=3(-2)=-6\) ✓ and \(z=4-2=2\) ✓ — the point <b>lies on</b> the line.`,
          ],
          figure: { box: B(-1, 0, 4, 7), items: [L([-2, 0, 4], [1, 3, 1]), PT([0, 6, 6], '(a)', { color: OK }), PT([2, 3, 5], '(b)', { color: BAD }), PT([-4, -6, 2], '(c)', { color: OK })] },
          figCaption: 'Green points are on the line; the red point is not.',
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Parametric & symmetric equations',
        instr: T`Find (a) parametric equations and (b) symmetric equations of the line through the given point, parallel to the given vector. (Write the direction numbers as integers.)`,
        statement: T`\[\text{Point } (-2,\,0,\,3),\qquad \mathbf v=2\mathbf i+4\mathbf j-2\mathbf k\]`,
        parts: [
          { label: '(a)', prompt: 'Parametric equations', answer: { type: 'line', p: [-2, 0, 3], d: [2, 4, -2], display: T`x=-2+2t,\ \ y=4t,\ \ z=3-2t`,
            tests: { ok: [['-2+2t', '4t', '3-2t'], ['t-2', '2t', '3-t'], ['2t', '4+4t', '1-2t']], no: [['-2+2t', '4t', '3+2t'], ['2+2t', '4t', '3-2t']] } } },
          { label: '(b)', prompt: 'Symmetric equations', answer: { type: 'symmetric', p: [-2, 0, 3], d: [2, 4, -2], display: T`\dfrac{x+2}{2}=\dfrac{y}{4}=\dfrac{z-3}{-2}`,
            tests: { ok: [T`\frac{x+2}{2}=\frac{y}{4}=\frac{z-3}{-2}`, T`x+2=\frac{y}{2}=3-z`], no: [T`\frac{x-2}{2}=\frac{y}{4}=\frac{z-3}{-2}`] } } },
        ],
        solution: {
          steps: [
            T`The vector gives the direction numbers \(a=2,\ b=4,\ c=-2\); the point gives \((x_1,y_1,z_1)=(-2,0,3)\).`,
            T`(a) Use \(x=x_1+at,\ y=y_1+bt,\ z=z_1+ct\): \[x=-2+2t,\qquad y=4t,\qquad z=3-2t\]`,
            T`(b) Solve each equation for \(t\) and set the results equal: \[\frac{x+2}{2}=\frac{y}{4}=\frac{z-3}{-2}\]`,
            T`Using \(\langle 1,2,-1\rangle\) (a multiple of \(\mathbf v\)) or another point on the line gives an equally correct answer.`,
          ],
          figure: { box: B(-1, 2, 2, 5), items: [L([-2, 0, 3], [2, 4, -2]), PT([-2, 0, 3], '(−2, 0, 3)'), SEG([-2, 0, 3], [0, 4, 1], { color: VEC, width: 9, name: 'v' })] },
        },
      },
      {
        id: '12', label: 'Exercise 12', topic: 'Parametric & symmetric equations',
        instr: T`Find (a) parametric equations and (b) symmetric equations of the line through the given point, parallel to the given line. (Write the direction numbers as integers.)`,
        statement: T`\[\text{Point } (-3,\,5,\,4),\qquad \text{parallel to } \frac{x-1}{3}=\frac{y+1}{-2}=z-3\]`,
        parts: [
          { label: '(a)', prompt: 'Parametric equations', answer: { type: 'line', p: [-3, 5, 4], d: [3, -2, 1], display: T`x=-3+3t,\ \ y=5-2t,\ \ z=4+t`,
            tests: { ok: [['-3+3t', '5-2t', '4+t'], ['3t', '3-2t', '5+t']], no: [['-3+3t', '5+2t', '4+t'], ['1+3t', '-1-2t', '3+t']] } } },
          { label: '(b)', prompt: 'Symmetric equations', answer: { type: 'symmetric', p: [-3, 5, 4], d: [3, -2, 1], display: T`\dfrac{x+3}{3}=\dfrac{y-5}{-2}=z-4`,
            tests: { ok: [T`\frac{x+3}{3}=\frac{y-5}{-2}=z-4`, T`\frac{x+3}{-3}=\frac{y-5}{2}=4-z`], no: [T`\frac{x-3}{3}=\frac{y-5}{-2}=z-4`] } } },
        ],
        solution: {
          steps: [
            T`A parallel line has the same direction. Read the direction numbers from the denominators of the given line: \(\langle 3,-2,1\rangle\) (note that \(z-3=\frac{z-3}{1}\)).`,
            T`(a) With the point \((-3,5,4)\): \[x=-3+3t,\qquad y=5-2t,\qquad z=4+t\]`,
            T`(b) \[\frac{x+3}{3}=\frac{y-5}{-2}=z-4\]`,
          ],
          figure: { box: B(-1, 2, 3, 6), items: [L([1, -1, 3], [3, -2, 1], { name: 'Given line', dash: 'dash', color: '#8a93a6' }), L([-3, 5, 4], [3, -2, 1], { name: 'Answer' }), PT([-3, 5, 4], '(−3, 5, 4)')] },
        },
      },
      {
        id: '14', label: 'Exercise 14', topic: 'Line through two points',
        instr: T`Find (a) parametric equations and (b) symmetric equations of the line through the two points. (Write the direction numbers as integers.)`,
        statement: T`\[(0,\,4,\,3)\qquad\text{and}\qquad(-1,\,2,\,5)\]`,
        parts: [
          { label: '(a)', prompt: 'Parametric equations', answer: { type: 'line', p: [0, 4, 3], d: [1, 2, -2], display: T`x=t,\ \ y=4+2t,\ \ z=3-2t`,
            tests: { ok: [['t', '4+2t', '3-2t'], ['-t', '4-2t', '3+2t'], ['-1+t', '2+2t', '5-2t']], no: [['t', '4+2t', '3+2t']] } } },
          { label: '(b)', prompt: 'Symmetric equations', answer: { type: 'symmetric', p: [0, 4, 3], d: [1, 2, -2], display: T`x=\dfrac{y-4}{2}=\dfrac{z-3}{-2}`,
            tests: { ok: [T`x=\frac{y-4}{2}=\frac{z-3}{-2}`, T`\frac{x}{-1}=\frac{y-4}{-2}=\frac{z-3}{2}`, T`x+1=\frac{y-2}{2}=\frac{5-z}{2}`], no: [T`x=\frac{y-4}{2}=\frac{z-3}{2}`] } } },
        ],
        solution: {
          steps: [
            T`Direction from the first point to the second: \(\langle -1-0,\ 2-4,\ 5-3\rangle=\langle -1,-2,2\rangle\). Its negative \(\langle 1,2,-2\rangle\) works just as well.`,
            T`(a) Using the point \((0,4,3)\) and \(\langle 1,2,-2\rangle\): \[x=t,\qquad y=4+2t,\qquad z=3-2t\]`,
            T`(b) \[x=\frac{y-4}{2}=\frac{z-3}{-2}\]`,
          ],
          figure: { box: B(0, 3, 4, 4), items: [L([0, 4, 3], [1, 2, -2]), PT([0, 4, 3], '(0, 4, 3)'), PT([-1, 2, 5], '(−1, 2, 5)')] },
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Line parallel to two coordinate planes',
        instr: T`Find a set of parametric equations of the line with the given characteristics.`,
        statement: T`The line passes through the point \((2,\,3,\,4)\) and is parallel to the \(xz\)-plane and the \(yz\)-plane.`,
        parts: [
          { prompt: 'Parametric equations', answer: { type: 'line', p: [2, 3, 4], d: [0, 0, 1], display: T`x=2,\ \ y=3,\ \ z=4+t`,
            tests: { ok: [['2', '3', '4+t'], ['2', '3', 't'], ['2', '3', '4-5t']], no: [['2+t', '3', '4'], ['2', '3+t', '4+t']] } } },
        ],
        solution: {
          steps: [
            T`Parallel to the \(xz\)-plane ⇒ the direction has no \(y\)-component. Parallel to the \(yz\)-plane ⇒ no \(x\)-component. So the direction is \(\mathbf k=\langle 0,0,1\rangle\): a vertical line.`,
            T`Through \((2,3,4)\): \[x=2,\qquad y=3,\qquad z=4+t\]`,
          ],
          figure: { box: B(2, 3, 3, 4), items: [PL([0, 1, 0, 0], { name: 'xz-plane', opacity: 0.15, color: '#8a93a6' }), PL([1, 0, 0, 0], { name: 'yz-plane', opacity: 0.15, color: '#c49a3a' }), L([2, 3, 4], [0, 0, 1], { color: '#d6455d' }), PT([2, 3, 4], '(2, 3, 4)')] },
        },
      },
      {
        id: '20', label: 'Exercise 20', topic: 'Line perpendicular to a plane',
        instr: T`Find a set of parametric equations of the line with the given characteristics.`,
        statement: T`The line passes through the point \((-4,\,5,\,2)\) and is perpendicular to the plane given by \(-x+2y+z=5\).`,
        parts: [
          { prompt: 'Parametric equations', answer: { type: 'line', p: [-4, 5, 2], d: [-1, 2, 1], display: T`x=-4-t,\ \ y=5+2t,\ \ z=2+t`,
            tests: { ok: [['-4-t', '5+2t', '2+t'], ['-4+t', '5-2t', '2-t']], no: [['-4+t', '5+2t', '2+t'], ['-1-4t', '2+5t', '1+2t']] } } },
        ],
        solution: {
          steps: [
            T`A line perpendicular to a plane points along the plane's normal. From \(-x+2y+z=5\): \(\mathbf n=\langle -1,2,1\rangle\).`,
            T`Use \(\mathbf n\) as the direction and \((-4,5,2)\) as the point: \[x=-4-t,\qquad y=5+2t,\qquad z=2+t\]`,
          ],
          figure: { box: B(-3, 4, 2, 6), items: [PL([-1, 2, 1, 5], { opacity: 0.35 }), L([-4, 5, 2], [-1, 2, 1], { color: '#d6455d' }), PT([-4, 5, 2], '(−4, 5, 2)')] },
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Line parallel to a given line',
        instr: T`Find a set of parametric equations of the line with the given characteristics.`,
        statement: T`The line passes through the point \((2,\,1,\,2)\) and is parallel to the line \(x=-t,\ y=1+t,\ z=-2+t\).`,
        parts: [
          { prompt: 'Parametric equations', answer: { type: 'line', p: [2, 1, 2], d: [-1, 1, 1], display: T`x=2-t,\ \ y=1+t,\ \ z=2+t`,
            tests: { ok: [['2-t', '1+t', '2+t'], ['2+t', '1-t', '2-t'], ['1-t', '2+t', '3+t']], no: [['-t', '1+t', '-2+t'], ['2+t', '1+t', '2+t']] } } },
        ],
        solution: {
          steps: [
            T`Parallel lines share a direction. The coefficients of \(t\) in the given line give \(\mathbf v=\langle -1,1,1\rangle\).`,
            T`Through \((2,1,2)\): \[x=2-t,\qquad y=1+t,\qquad z=2+t\]`,
          ],
          figure: { box: B(1, 1, 0, 5), items: [L([0, 1, -2], [-1, 1, 1], { name: 'Given line', dash: 'dash', color: '#8a93a6' }), L([2, 1, 2], [-1, 1, 1], { name: 'Answer' }), PT([2, 1, 2], '(2, 1, 2)')] },
        },
      },
      {
        id: '27', label: 'Exercise 27', topic: 'Reading a point and a direction',
        instr: T`Find the coordinates of a point \(P\) on the line and a vector \(\mathbf v\) parallel to the line.`,
        statement: T`\[\frac{x-7}{4}=\frac{y+6}{2}=z+2\]`,
        parts: [
          { label: '(a)', prompt: T`A point \(P\) on the line`, answer: { type: 'point', mode: 'onLine', line: { p: [7, -6, -2], d: [4, 2, 1] }, prefix: 'P=', display: T`P=(7,\,-6,\,-2)`,
            tests: { ok: [['7', '-6', '-2'], ['11', '-4', '-1'], ['3', '-8', '-3']], no: [['-7', '6', '2'], ['7', '-6', '2']] } } },
          { label: '(b)', prompt: T`A vector \(\mathbf v\) parallel to the line`, answer: { type: 'vector', mode: 'parallel', value: [4, 2, 1], prefix: T`\mathbf v=`, display: T`\mathbf v=\langle 4,\,2,\,1\rangle`,
            tests: { ok: [['4', '2', '1'], ['-8', '-4', '-2'], ['2', '1', '0.5']], no: [['4', '2', '0'], ['7', '-6', '-2']] } } },
        ],
        solution: {
          steps: [
            T`Compare with \(\dfrac{x-x_1}{a}=\dfrac{y-y_1}{b}=\dfrac{z-z_1}{c}\). Rewrite \(z+2\) as \(\dfrac{z-(-2)}{1}\).`,
            T`Setting every part equal to \(0\) gives the point \(P=(7,-6,-2)\).`,
            T`The denominators are the direction numbers: \(\mathbf v=\langle 4,2,1\rangle\). Any other point of the line, or any nonzero multiple of \(\mathbf v\), is also correct.`,
          ],
          figure: { box: B(7, -6, -2, 7), items: [L([7, -6, -2], [4, 2, 1]), PT([7, -6, -2], 'P'), SEG([7, -6, -2], [11, -4, -1], { color: VEC, width: 9, name: 'v' })] },
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Parallel or identical lines',
        instr: T`Determine whether the lines are parallel or identical.`,
        statement: T`\[\begin{aligned}L_1&:\ \frac{x-8}{4}=\frac{y+5}{-2}=\frac{z+9}{3}\\ \rule{0pt}{2.4em}L_2&:\ \frac{x+4}{-8}=\frac{y-1}{4}=\frac{z+18}{-6}\end{aligned}\]`,
        parts: [
          { answer: { type: 'choice', options: ['Parallel (two different lines)', 'Identical (the same line)'], correct: 1 } },
        ],
        solution: {
          steps: [
            T`Directions: \(\mathbf v_1=\langle 4,-2,3\rangle\) and \(\mathbf v_2=\langle -8,4,-6\rangle=-2\,\mathbf v_1\). They are parallel, so the lines are parallel or identical.`,
            T`Test a point of \(L_1\) in \(L_2\): \(P(8,-5,-9)\) is on \(L_1\), and \[\frac{8+4}{-8}=-\tfrac32,\qquad \frac{-5-1}{4}=-\tfrac32,\qquad \frac{-9+18}{-6}=-\tfrac32\]`,
            T`All three ratios agree, so \(P\) is on \(L_2\) too. Parallel lines that share a point coincide — the lines are <b>identical</b>.`,
          ],
        },
      },
      {
        id: '33', label: 'Exercise 33', topic: 'Intersecting lines and their angle',
        instr: T`Determine whether the lines intersect, and if so, find the point of intersection and the angle between the lines.`,
        statement: T`\[\begin{aligned}L_1&:\ x=4t+2,\ \ y=3,\ \ z=-t+1\\ L_2&:\ x=2s+2,\ \ y=2s+3,\ \ z=s+1\end{aligned}\]`,
        parts: [
          { label: '(a)', prompt: 'Do the lines intersect?', answer: yesNo(0) },
          { label: '(b)', prompt: 'Point of intersection', answer: { type: 'point', value: [2, 3, 1], display: T`(2,\,3,\,1)`, tests: { ok: [['2', '3', '1']], no: [['2', '3', '0']] } } },
          { label: '(c)', prompt: 'Angle between the lines', answer: { type: 'number', unit: 'deg', prefix: T`\theta=`, value: acosDeg(7 / (3 * Math.sqrt(17))), display: T`\theta=\arccos\dfrac{7\sqrt{17}}{51}\approx 55.5^\circ`,
            tests: { ok: ['55.5', '55.53', T`55.5^{\circ}`, T`\arccos\left(\frac{7}{3\sqrt{17}}\right)`], no: ['124.5', '34.5'] } } },
        ],
        solution: {
          steps: [
            T`At an intersection the coordinates agree (use different parameters!): \[4t+2=2s+2,\qquad 3=2s+3,\qquad -t+1=s+1\]`,
            T`The middle equation gives \(s=0\); then the third gives \(t=0\). The first checks: \(2=2\) ✓. The lines <b>intersect</b>.`,
            T`Put \(t=0\) in \(L_1\): the point is \((2,3,1)\).`,
            T`Directions \(\mathbf u=\langle 4,0,-1\rangle\), \(\mathbf v=\langle 2,2,1\rangle\): \[\cos\theta=\frac{|\mathbf u\cdot\mathbf v|}{\|\mathbf u\|\,\|\mathbf v\|}=\frac{|8+0-1|}{\sqrt{17}\cdot3}=\frac{7}{3\sqrt{17}}=\frac{7\sqrt{17}}{51}\]`,
            T`\(\theta=\arccos\dfrac{7\sqrt{17}}{51}\approx 55.5^\circ\).`,
          ],
          figure: { box: B(2, 3, 1, 5), items: [L([2, 3, 1], [4, 0, -1], { name: 'L₁' }), L([2, 3, 1], [2, 2, 1], { name: 'L₂' }), PT([2, 3, 1], '(2, 3, 1)')] },
        },
      },
      {
        id: '38', label: 'Exercise 38', topic: 'Checking points in a plane',
        instr: T`Determine whether each point lies in the plane.`,
        statement: T`\[2x+y+3z-6=0\]`,
        parts: [
          { label: '(a)', prompt: T`\((3,\,6,\,-2)\)`, answer: inPlane(0) },
          { label: '(b)', prompt: T`\((-1,\,5,\,-1)\)`, answer: inPlane(1) },
          { label: '(c)', prompt: T`\((2,\,1,\,0)\)`, answer: inPlane(1) },
        ],
        solution: {
          steps: [
            T`Substitute each point; it lies in the plane exactly when the left side equals \(0\).`,
            T`(a) \(2(3)+6+3(-2)-6=0\) ✓ — <b>in</b> the plane.`,
            T`(b) \(2(-1)+5+3(-1)-6=-6\neq0\) — <b>not</b> in the plane.`,
            T`(c) \(2(2)+1+3(0)-6=-1\neq0\) — <b>not</b> in the plane.`,
          ],
          figure: { box: B(1, 3, 0, 5), items: [PL([2, 1, 3, 6]), PT([3, 6, -2], '(a)', { color: OK }), PT([-1, 5, -1], '(b)', { color: BAD }), PT([2, 1, 0], '(c)', { color: BAD })] },
        },
      },
      {
        id: '43', label: 'Exercise 43', topic: 'Plane perpendicular to a line',
        instr: T`Find an equation of the plane that passes through the given point and is perpendicular to the given line.`,
        statement: T`\[\text{Point } (-1,\,4,\,0),\qquad x=-1+2t,\ \ y=5-t,\ \ z=3-2t\]`,
        parts: [
          { prompt: 'Equation of the plane', answer: { type: 'plane', coef: [2, -1, -2, -6], display: T`2x-y-2z+6=0`,
            tests: { ok: ['2x-y-2z+6=0', '2x-y-2z=-6', '-4x+2y+4z=12', T`2\left(x+1\right)-\left(y-4\right)-2z=0`], no: ['2x-y-2z=6', 'x+4y=0'] } } },
        ],
        solution: {
          steps: [
            T`A line perpendicular to the plane is parallel to its normal. The line's direction gives \(\mathbf n=\langle 2,-1,-2\rangle\).`,
            T`Point–normal form with \((-1,4,0)\): \[2(x+1)-(y-4)-2(z-0)=0\]`,
            T`Simplify: \(2x-y-2z+6=0\).`,
          ],
          figure: { box: B(-1, 4, 1, 5), items: [PL([2, -1, -2, -6]), L([-1, 5, 3], [2, -1, -2], { color: '#d6455d', name: 'Given line' }), PT([-1, 4, 0], '(−1, 4, 0)')] },
        },
      },
      {
        id: '45', label: 'Exercise 45', topic: 'Plane through three points',
        instr: T`Find an equation of the plane with the given characteristics.`,
        statement: T`The plane passes through \((0,0,0)\), \((2,0,3)\), and \((-3,-1,5)\).`,
        parts: [
          { prompt: 'Equation of the plane', answer: { type: 'plane', coef: [3, -19, -2, 0], display: T`3x-19y-2z=0`,
            tests: { ok: ['3x-19y-2z=0', '-6x+38y+4z=0'], no: ['3x-19y-2z=1', '3x+19y-2z=0'] } } },
        ],
        solution: {
          steps: [
            T`Two vectors in the plane, from the origin: \(\mathbf u=\langle 2,0,3\rangle\) and \(\mathbf v=\langle -3,-1,5\rangle\).`,
            T`A normal vector is their cross product: \[\mathbf n=\mathbf u\times\mathbf v=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\2&0&3\\-3&-1&5\end{vmatrix}=\langle 0\cdot5-3(-1),\ 3(-3)-2\cdot5,\ 2(-1)-0(-3)\rangle=\langle 3,-19,-2\rangle\]`,
            T`Through the origin: \(3(x-0)-19(y-0)-2(z-0)=0\), i.e. \(3x-19y-2z=0\).`,
          ],
          figure: { box: B(0, 0, 2.5, 5), items: [PL([3, -19, -2, 0]), PT([0, 0, 0], 'O'), PT([2, 0, 3], '(2, 0, 3)'), PT([-3, -1, 5], '(−3, −1, 5)')] },
        },
      },
      {
        id: '48', label: 'Exercise 48', topic: 'Plane parallel to a coordinate plane',
        instr: T`Find an equation of the plane with the given characteristics.`,
        statement: T`The plane passes through the point \((1,2,3)\) and is parallel to the \(yz\)-plane.`,
        parts: [
          { prompt: 'Equation of the plane', answer: { type: 'plane', coef: [1, 0, 0, 1], display: T`x=1`,
            tests: { ok: ['x=1', 'x-1=0', '2x=2'], no: ['y=2', 'x=0'] } } },
        ],
        solution: {
          steps: [
            T`Planes parallel to the \(yz\)-plane have normal \(\mathbf i=\langle 1,0,0\rangle\), so only \(x\) appears in the equation.`,
            T`Through \((1,2,3)\): \(1(x-1)=0\), i.e. \(x=1\).`,
          ],
          figure: { box: B(1, 2, 3, 4), items: [PL([1, 0, 0, 0], { name: 'yz-plane', opacity: 0.15, color: '#8a93a6' }), PL([1, 0, 0, 1], { name: 'x = 1' }), PT([1, 2, 3], '(1, 2, 3)')] },
        },
      },
      {
        id: '51', label: 'Exercise 51', topic: 'Plane containing two lines',
        instr: T`Find an equation of the plane with the given characteristics.`,
        statement: T`The plane contains the lines given by \[\frac{x-1}{-2}=y-4=z\qquad\text{and}\qquad\frac{x-2}{-3}=\frac{y-1}{4}=\frac{z-2}{-1}.\]`,
        parts: [
          { prompt: 'Equation of the plane', answer: { type: 'plane', coef: [1, 1, 1, 5], display: T`x+y+z=5`,
            tests: { ok: ['x+y+z=5', 'x+y+z-5=0', '-5x-5y-5z=-25'], no: ['x+y+z=0', 'x+y-z=5'] } } },
        ],
        solution: {
          steps: [
            T`Directions: \(\mathbf u=\langle -2,1,1\rangle\) and \(\mathbf v=\langle -3,4,-1\rangle\). Both lie in the plane.`,
            T`Normal: \[\mathbf u\times\mathbf v=\langle 1(-1)-1(4),\ 1(-3)-(-2)(-1),\ (-2)(4)-1(-3)\rangle=\langle -5,-5,-5\rangle\] so use \(\mathbf n=\langle 1,1,1\rangle\).`,
            T`A point on the first line (set every part equal to \(0\)): \((1,4,0)\).`,
            T`Plane: \((x-1)+(y-4)+(z-0)=0\), i.e. \(x+y+z=5\). Check with \((2,1,2)\) from the second line: \(2+1+2=5\) ✓.`,
          ],
          figure: { box: B(0, 3, 1, 5), items: [PL([1, 1, 1, 5], { opacity: 0.35 }), L([1, 4, 0], [-2, 1, 1], { name: 'First line', color: '#d6455d' }), L([2, 1, 2], [-3, 4, -1], { name: 'Second line', color: '#1d4ed8' })] },
        },
      },
      {
        id: '53', label: 'Exercise 53', topic: 'Plane perpendicular to another plane',
        instr: T`Find an equation of the plane with the given characteristics.`,
        statement: T`The plane passes through the points \((2,2,1)\) and \((-1,1,-1)\) and is perpendicular to the plane \(2x-3y+z=3\).`,
        parts: [
          { prompt: 'Equation of the plane', answer: { type: 'plane', coef: [7, 1, -11, 5], display: T`7x+y-11z-5=0`,
            tests: { ok: ['7x+y-11z=5', '7x+y-11z-5=0', '-14x-2y+22z=-10'], no: ['7x+y-11z=0', '2x-3y+z=3'] } } },
        ],
        solution: {
          steps: [
            T`The vector joining the points lies in the plane: \(\mathbf v=\langle 2-(-1),\ 2-1,\ 1-(-1)\rangle=\langle 3,1,2\rangle\).`,
            T`Our plane is perpendicular to \(2x-3y+z=3\), so that plane's normal \(\mathbf n_2=\langle 2,-3,1\rangle\) is parallel to our plane.`,
            T`Normal: \[\mathbf n=\mathbf v\times\mathbf n_2=\langle 1(1)-2(-3),\ 2(2)-3(1),\ 3(-3)-1(2)\rangle=\langle 7,1,-11\rangle\]`,
            T`Through \((2,2,1)\): \(7(x-2)+(y-2)-11(z-1)=0\), i.e. \(7x+y-11z-5=0\).`,
          ],
          figure: { box: B(0, 1, 0, 5), items: [PL([7, 1, -11, 5], { name: 'Answer' }), PL([2, -3, 1, 3], { name: '2x − 3y + z = 3', opacity: 0.3 }), PT([2, 2, 1], '(2, 2, 1)'), PT([-1, 1, -1], '(−1, 1, −1)')] },
        },
      },
      {
        id: '57', label: 'Exercise 57', topic: 'Plane of equidistant points',
        instr: T`Find an equation of the plane that contains all the points that are equidistant from the given points.`,
        statement: T`\[(2,\,2,\,0)\qquad\text{and}\qquad(0,\,2,\,2)\]`,
        parts: [
          { prompt: 'Equation of the plane', answer: { type: 'plane', coef: [1, 0, -1, 0], display: T`x-z=0`,
            tests: { ok: ['x-z=0', 'x=z', '2z-2x=0'], no: ['x+z=0', 'x-z=2'] } } },
        ],
        solution: {
          steps: [
            T`A point \((x,y,z)\) is equidistant when the squared distances are equal: \[(x-2)^2+(y-2)^2+z^2=x^2+(y-2)^2+(z-2)^2\]`,
            T`Expand; \(x^2\), \(z^2\) and the \((y-2)^2\) terms cancel: \(-4x+4=-4z+4\).`,
            T`So \(x-z=0\). This is the plane through the midpoint \((1,2,1)\) perpendicular to the segment joining the points.`,
          ],
          figure: { box: B(1, 2, 1, 3), items: [PL([1, 0, -1, 0]), SEG([2, 2, 0], [0, 2, 2], { color: '#d6455d', dash: 'dash' }), PT([2, 2, 0], '(2, 2, 0)'), PT([0, 2, 2], '(0, 2, 2)'), PT([1, 2, 1], 'midpoint', { color: OK })] },
        },
      },
      {
        id: '62', label: 'Exercise 62', topic: 'Parallel or identical planes',
        instr: T`Determine whether the planes are parallel or identical.`,
        statement: T`\[2x-y+3z=8\qquad\qquad 8x-4y+12z=5\]`,
        parts: [
          { answer: { type: 'choice', options: ['Parallel (two different planes)', 'Identical (the same plane)'], correct: 0 } },
        ],
        solution: {
          steps: [
            T`Normals: \(\mathbf n_1=\langle 2,-1,3\rangle\) and \(\mathbf n_2=\langle 8,-4,12\rangle=4\mathbf n_1\). Parallel normals ⇒ the planes are parallel or identical.`,
            T`Multiply the first equation by \(4\): \(8x-4y+12z=32\). The second equation has \(5\), not \(32\), so no point satisfies both. (Equivalently, \((4,0,0)\) is on the first plane but \(8\cdot4=32\neq5\).)`,
            T`The planes are <b>parallel</b> (and distinct).`,
          ],
          figure: { box: B(0, 0, 1, 4), items: [PL([2, -1, 3, 8], { name: '2x − y + 3z = 8' }), PL([8, -4, 12, 5], { name: '8x − 4y + 12z = 5' })] },
        },
      },
      {
        id: '67', label: 'Exercise 67', topic: 'Angle and line of intersection of planes',
        instr: T`(a) Find the angle between the two planes and (b) find a set of parametric equations for the line of intersection of the planes.`,
        statement: T`\[3x-y+z=7\qquad\qquad 4x+6y+3z=2\]`,
        parts: [
          { label: '(a)', prompt: 'Angle between the planes', answer: { type: 'number', unit: 'deg', prefix: T`\theta=`, value: acosDeg(9 / Math.sqrt(671)), display: T`\theta=\arccos\dfrac{9}{\sqrt{671}}\approx 69.67^\circ`,
            tests: { ok: ['69.67', '69.7', T`\arccos\frac{9}{\sqrt{671}}`], no: ['110.33', '20.3'] } } },
          { label: '(b)', prompt: 'Parametric equations of the line of intersection', answer: { type: 'line', p: [2, -1, 0], d: [-9, -5, 22], display: T`x=2-9t,\ \ y=-1-5t,\ \ z=22t`,
            tests: { ok: [['2-9t', '-1-5t', '22t'], ['2+9t', '-1+5t', '-22t'], ['-7+9t', '-6+5t', '22-22t']], no: [['2-9t', '-1-5t', '22+t'], ['2+3t', '-1-t', 't']] } } },
        ],
        solution: {
          steps: [
            T`Normals: \(\mathbf n_1=\langle 3,-1,1\rangle\), \(\mathbf n_2=\langle 4,6,3\rangle\). \[\cos\theta=\frac{|\mathbf n_1\cdot\mathbf n_2|}{\|\mathbf n_1\|\,\|\mathbf n_2\|}=\frac{|12-6+3|}{\sqrt{11}\,\sqrt{61}}=\frac{9}{\sqrt{671}}\]`,
            T`(a) \(\theta=\arccos\dfrac{9}{\sqrt{671}}\approx 69.67^\circ\).`,
            T`(b) The line lies in both planes, so it is perpendicular to both normals: \[\mathbf d=\mathbf n_1\times\mathbf n_2=\langle (-1)(3)-(1)(6),\ (1)(4)-(3)(3),\ (3)(6)-(-1)(4)\rangle=\langle -9,-5,22\rangle\]`,
            T`A common point: let \(z=0\). Then \(3x-y=7\) and \(4x+6y=2\). Multiply the first by \(6\) and add: \(22x=44\Rightarrow x=2\), so \(y=-1\). Point \((2,-1,0)\).`,
            T`\[x=2-9t,\qquad y=-1-5t,\qquad z=22t\]`,
          ],
          figure: { box: B(2, -1, 0, 5), items: [PL([3, -1, 1, 7], { name: '3x − y + z = 7', opacity: 0.35 }), PL([4, 6, 3, 2], { name: '4x + 6y + 3z = 2', opacity: 0.35 }), L([2, -1, 0], [-9, -5, 22], { color: '#d6455d', width: 8, name: 'Line of intersection' })] },
        },
      },
      {
        id: '71', label: 'Exercise 71', topic: 'Comparing planes',
        instr: T`Determine whether the planes are parallel, orthogonal, or neither. If they are neither parallel nor orthogonal, find the angle between the planes.`,
        statement: T`\[x-3y+6z=4\qquad\qquad 5x+y-z=4\]`,
        parts: [
          { label: '(a)', prompt: 'The planes are…', answer: { type: 'choice', options: ['Parallel', 'Orthogonal', 'Neither'], correct: 2 } },
          { label: '(b)', prompt: 'Angle between the planes', answer: { type: 'number', unit: 'deg', prefix: T`\theta=`, value: acosDeg(4 / Math.sqrt(46 * 27)), display: T`\theta=\arccos\dfrac{2\sqrt{138}}{207}\approx 83.5^\circ`,
            tests: { ok: ['83.5', '83.48', T`\arccos\frac{4}{\sqrt{1242}}`], no: ['96.5', '90'] } } },
        ],
        solution: {
          steps: [
            T`Normals: \(\mathbf n_1=\langle 1,-3,6\rangle\), \(\mathbf n_2=\langle 5,1,-1\rangle\). They are not multiples of each other ⇒ not parallel.`,
            T`\(\mathbf n_1\cdot\mathbf n_2=5-3-6=-4\neq0\) ⇒ not orthogonal. So the answer is <b>neither</b>.`,
            T`\[\cos\theta=\frac{|-4|}{\sqrt{46}\,\sqrt{27}}=\frac{4}{\sqrt{1242}}=\frac{2\sqrt{138}}{207}\quad\Rightarrow\quad\theta\approx 83.5^\circ\]`,
          ],
          figure: { box: B(0, 0, 0, 4), items: [PL([1, -3, 6, 4], { name: 'x − 3y + 6z = 4' }), PL([5, 1, -1, 4], { name: '5x + y − z = 4' })] },
        },
      },
      {
        id: '72', label: 'Exercise 72', topic: 'Comparing planes',
        instr: T`Determine whether the planes are parallel, orthogonal, or neither. If they are neither parallel nor orthogonal, find the angle between the planes.`,
        statement: T`\[3x+2y-z=7\qquad\qquad x-4y+2z=0\]`,
        parts: [
          { label: '(a)', prompt: 'The planes are…', answer: { type: 'choice', options: ['Parallel', 'Orthogonal', 'Neither'], correct: 2 } },
          { label: '(b)', prompt: 'Angle between the planes', answer: { type: 'number', unit: 'deg', prefix: T`\theta=`, value: acosDeg(Math.sqrt(6) / 6), display: T`\theta=\arccos\dfrac{\sqrt6}{6}\approx 65.9^\circ`,
            tests: { ok: ['65.9', '65.91', T`\arccos\frac{1}{\sqrt6}`], no: ['114.1', '24.1'] } } },
        ],
        solution: {
          steps: [
            T`Normals: \(\mathbf n_1=\langle 3,2,-1\rangle\), \(\mathbf n_2=\langle 1,-4,2\rangle\). Not multiples ⇒ not parallel.`,
            T`\(\mathbf n_1\cdot\mathbf n_2=3-8-2=-7\neq0\) ⇒ not orthogonal. So: <b>neither</b>.`,
            T`\[\cos\theta=\frac{|-7|}{\sqrt{14}\,\sqrt{21}}=\frac{7}{7\sqrt6}=\frac{\sqrt6}{6}\quad\Rightarrow\quad\theta\approx 65.9^\circ\]`,
          ],
          figure: { box: B(1, 0, 0, 4), items: [PL([3, 2, -1, 7], { name: '3x + 2y − z = 7' }), PL([1, -4, 2, 0], { name: 'x − 4y + 2z = 0' })] },
        },
      },
      {
        id: '80', label: 'Exercise 80', topic: 'Sketching a plane from its intercepts',
        instr: T`Sketch a graph of the plane and label any intercepts.`,
        statement: T`\[3x+6y+2z=6\]`,
        parts: [
          { label: '(a)', prompt: T`\(x\)-intercept`, answer: { type: 'number', prefix: T`x=`, value: 2, display: T`(2,\,0,\,0)`, tests: { ok: ['2'], no: ['6', '3'] } } },
          { label: '(b)', prompt: T`\(y\)-intercept`, answer: { type: 'number', prefix: T`y=`, value: 1, display: T`(0,\,1,\,0)`, tests: { ok: ['1'], no: ['6'] } } },
          { label: '(c)', prompt: T`\(z\)-intercept`, answer: { type: 'number', prefix: T`z=`, value: 3, display: T`(0,\,0,\,3)`, tests: { ok: ['3'], no: ['2'] } } },
          { label: '(d)', prompt: 'Your sketch (self-check)', answer: { type: 'self',
            model: T`<p>Plot the three intercepts on the axes and join them with straight segments. The triangle with vertices \((2,0,0)\), \((0,1,0)\), \((0,0,3)\) is the part of the plane in the first octant.</p>`,
            figure: { box: B(1.5, 1.5, 1.5, 2), eye: { x: 1.6, y: 1.2, z: 0.9 }, items: [{ type: 'triangle', pts: [[2, 0, 0], [0, 1, 0], [0, 0, 3]], opacity: 0.55 }, PT([2, 0, 0], '(2, 0, 0)'), PT([0, 1, 0], '(0, 1, 0)'), PT([0, 0, 3], '(0, 0, 3)')] } } },
        ],
        solution: {
          steps: [
            T`To find an intercept, set the other two variables equal to \(0\).`,
            T`\(y=z=0\): \(3x=6\Rightarrow x=2\), giving \((2,0,0)\). \(x=z=0\): \(6y=6\Rightarrow y=1\), giving \((0,1,0)\). \(x=y=0\): \(2z=6\Rightarrow z=3\), giving \((0,0,3)\).`,
            T`Plot the intercepts and connect them. The triangle is the portion of the plane in the first octant (the plane itself extends forever).`,
          ],
        },
      },
      {
        id: '83', label: 'Exercise 83', topic: 'Intersection of a plane and a line',
        instr: T`Find the point(s) of intersection (if any) of the plane and the line. Also, determine whether the line lies in the plane.`,
        statement: T`\[x+3y-z=6,\qquad \frac{x+7}{2}=y-4=\frac{z+1}{5}\]`,
        parts: [
          { answer: { type: 'choice', options: ['They meet in exactly one point', 'No intersection — the line is parallel to the plane', 'The line lies in the plane (every point is an intersection)'], correct: 2 } },
        ],
        solution: {
          steps: [
            T`Write the line in parametric form (set each part equal to \(t\)): \(x=-7+2t,\ y=4+t,\ z=-1+5t\).`,
            T`Substitute into the plane: \[(-7+2t)+3(4+t)-(-1+5t)=-7+2t+12+3t+1-5t=6\]`,
            T`The \(t\)'s cancel, leaving \(6=6\) — true for <b>every</b> \(t\). Every point of the line is on the plane: the line <b>lies in the plane</b>.`,
            T`Quick check: the direction \(\langle 2,1,5\rangle\) is orthogonal to \(\mathbf n=\langle 1,3,-1\rangle\) (\(2+3-5=0\)), and \((-7,4,-1)\) satisfies \(-7+12+1=6\).`,
          ],
          figure: { box: B(-4, 5, 2, 6), items: [PL([1, 3, -1, 6], { opacity: 0.4 }), L([-7, 4, -1], [2, 1, 5], { color: '#d6455d', width: 8 })] },
        },
      },
      {
        id: '89', label: 'Exercise 89', topic: 'Distance from a point to a plane',
        instr: T`Find the distance between the point and the plane.`,
        statement: T`\[\text{Point } (2,\,8,\,4),\qquad \text{plane } 2x+y+z=5\]`,
        parts: [
          { prompt: 'Distance', answer: { type: 'number', prefix: 'D=', value: 11 / Math.sqrt(6), display: T`D=\dfrac{11}{\sqrt6}=\dfrac{11\sqrt6}{6}\approx 4.49`,
            tests: { ok: [T`\frac{11\sqrt6}{6}`, T`\frac{11}{\sqrt{6}}`, '4.49'], no: [T`\frac{11}{6}`, '11'] } } },
        ],
        solution: {
          steps: [
            T`Normal \(\mathbf n=\langle 2,1,1\rangle\). Pick any point in the plane, e.g. \(P(0,0,5)\). With \(Q(2,8,4)\): \(\overrightarrow{PQ}=\langle 2,8,-1\rangle\).`,
            T`\[D=\frac{|\overrightarrow{PQ}\cdot\mathbf n|}{\|\mathbf n\|}=\frac{|4+8-1|}{\sqrt{4+1+1}}=\frac{11}{\sqrt6}=\frac{11\sqrt6}{6}\approx 4.49\]`,
            T`Shortcut: \(D=\dfrac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}=\dfrac{|4+8+4-5|}{\sqrt6}\) — the same result.`,
          ],
          figure: { box: B(0, 7, 3, 5), items: [PL([2, 1, 1, 5], { opacity: 0.35 }), PT([2, 8, 4], 'Q(2, 8, 4)'), SEG([2, 8, 4], foot89, { color: '#d6455d', dash: 'dash', name: 'shortest distance' }), PT(foot89, '', { size: 4, color: '#d6455d' })] },
        },
      },
      {
        id: '92', label: 'Exercise 92', topic: 'Distance between parallel planes',
        instr: T`Verify that the two planes are parallel, and find the distance between the planes.`,
        statement: T`\[2x+7y+z=13\qquad\qquad 2x+7y+z=9\]`,
        parts: [
          { prompt: 'Distance', answer: { type: 'number', prefix: 'D=', value: 4 / Math.sqrt(54), display: T`D=\dfrac{4}{\sqrt{54}}=\dfrac{2\sqrt6}{9}\approx 0.544`,
            tests: { ok: [T`\frac{2\sqrt6}{9}`, T`\frac{4}{\sqrt{54}}`, '0.544', '0.54'], no: [T`\frac{4}{54}`, '4'] } } },
        ],
        solution: {
          steps: [
            T`Both planes have normal \(\mathbf n=\langle 2,7,1\rangle\) ⇒ parallel (the constants differ, so they are not the same plane).`,
            T`Take \(P(0,0,13)\) in the first plane and \(Q(0,0,9)\) in the second: \(\overrightarrow{PQ}=\langle 0,0,-4\rangle\).`,
            T`\[D=\frac{|\overrightarrow{PQ}\cdot\mathbf n|}{\|\mathbf n\|}=\frac{|-4|}{\sqrt{4+49+1}}=\frac{4}{\sqrt{54}}=\frac{2\sqrt6}{9}\approx 0.544\]`,
            T`Shortcut for \(ax+by+cz=d_1\) and \(ax+by+cz=d_2\): \(D=\dfrac{|d_1-d_2|}{\sqrt{a^2+b^2+c^2}}\).`,
          ],
          figure: { box: B(0, 1.6, 0, 3), items: [PL([2, 7, 1, 13], { name: '2x + 7y + z = 13' }), PL([2, 7, 1, 9], { name: '2x + 7y + z = 9' })] },
        },
      },
      {
        id: '96', label: 'Exercise 96', topic: 'Distance from a point to a line',
        instr: T`Find the distance between the point and the line given by the set of parametric equations.`,
        statement: T`\[\text{Point } (1,\,-2,\,4);\qquad x=2t,\ \ y=t-3,\ \ z=2t+2\]`,
        parts: [
          { prompt: 'Distance', answer: { type: 'number', prefix: 'D=', value: Math.sqrt(5) / 3, display: T`D=\dfrac{\sqrt5}{3}\approx 0.745`,
            tests: { ok: [T`\frac{\sqrt5}{3}`, '0.745', T`\frac{\sqrt{5}}{\sqrt{9}}`], no: [T`\frac{5}{3}`, T`\sqrt5`] } } },
        ],
        solution: {
          steps: [
            T`Direction \(\mathbf u=\langle 2,1,2\rangle\); a point on the line (\(t=0\)): \(P(0,-3,2)\). With \(Q(1,-2,4)\): \(\overrightarrow{PQ}=\langle 1,1,2\rangle\).`,
            T`\[\overrightarrow{PQ}\times\mathbf u=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&1&2\\2&1&2\end{vmatrix}=\langle 1\cdot2-2\cdot1,\ 2\cdot2-1\cdot2,\ 1\cdot1-1\cdot2\rangle=\langle 0,2,-1\rangle\]`,
            T`\[D=\frac{\|\overrightarrow{PQ}\times\mathbf u\|}{\|\mathbf u\|}=\frac{\sqrt{0+4+1}}{\sqrt{4+1+4}}=\frac{\sqrt5}{3}\approx 0.745\]`,
          ],
          figure: { box: B(1, -2, 3, 4), items: [L([0, -3, 2], [2, 1, 2]), PT([1, -2, 4], 'Q(1, −2, 4)'), SEG([1, -2, 4], foot96, { color: '#d6455d', dash: 'dash', name: 'shortest distance' }), PT(foot96, '', { size: 4, color: '#d6455d' })] },
        },
      },
      {
        id: '99', label: 'Exercise 99', topic: 'Distance between parallel lines',
        instr: T`Verify that the two lines are parallel, and find the distance between the lines.`,
        statement: T`\[\begin{aligned}L_1&:\ x=2-t,\ \ y=3+2t,\ \ z=4+t\\ L_2&:\ x=3t,\ \ y=1-6t,\ \ z=4-3t\end{aligned}\]`,
        parts: [
          { prompt: 'Distance', answer: { type: 'number', prefix: 'D=', value: Math.sqrt(66) / 3, display: T`D=\dfrac{\sqrt{66}}{3}\approx 2.708`,
            tests: { ok: [T`\frac{\sqrt{66}}{3}`, T`\sqrt{\frac{22}{3}}`, '2.71'], no: [T`\frac{\sqrt{66}}{6}`, '22'] } } },
        ],
        solution: {
          steps: [
            T`Directions: \(\mathbf v_1=\langle -1,2,1\rangle\) and \(\mathbf v_2=\langle 3,-6,-3\rangle=-3\mathbf v_1\) ⇒ the lines are parallel.`,
            T`The distance is the distance from any point of one line to the other line. Take \(Q(2,3,4)\) on \(L_1\) and \(P(0,1,4)\) on \(L_2\): \(\overrightarrow{PQ}=\langle 2,2,0\rangle\).`,
            T`\[\overrightarrow{PQ}\times\mathbf v_2=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\2&2&0\\3&-6&-3\end{vmatrix}=\langle -6,6,-18\rangle\]`,
            T`\[D=\frac{\|\overrightarrow{PQ}\times\mathbf v_2\|}{\|\mathbf v_2\|}=\frac{\sqrt{36+36+324}}{\sqrt{9+36+9}}=\sqrt{\frac{396}{54}}=\sqrt{\frac{22}{3}}=\frac{\sqrt{66}}{3}\approx 2.708\]`,
          ],
          figure: { box: B(1, 2, 4, 4), items: [L([2, 3, 4], [-1, 2, 1], { name: 'L₁' }), L([0, 1, 4], [3, -6, -3], { name: 'L₂' }), PT([2, 3, 4], 'Q'), SEG([2, 3, 4], foot99, { color: '#d6455d', dash: 'dash', name: 'distance' })] },
        },
      },
      {
        id: 'proj-a', label: 'Project (a)', topic: 'Skew lines — distance via parallel planes',
        instr: T`<b>Section Project: Distances in Space.</b> Two lines in space are <i>skew</i> if they are neither parallel nor intersecting. Skew lines lie in a pair of parallel planes, and the distance between those planes is the distance between the lines.`,
        statement: T`\[\begin{aligned}L_1&:\ x=4+5t,\ \ y=5+5t,\ \ z=1-4t\\ L_2&:\ x=4+s,\ \ y=-6+8s,\ \ z=7-3s\end{aligned}\]`,
        figure: skewA,
        parts: [
          { label: '(i)', prompt: 'Are the lines parallel?', answer: yesNo(1) },
          { label: '(ii)', prompt: 'Do the lines intersect?', answer: yesNo(1) },
          { label: '(iii)', prompt: 'A normal vector of the two parallel planes that contain the lines', answer: { type: 'vector', mode: 'parallel', value: [17, 11, 35], prefix: T`\mathbf n=`, display: T`\mathbf n=\mathbf u_1\times\mathbf u_2=\langle 17,\,11,\,35\rangle`,
            tests: { ok: [['17', '11', '35'], ['-34', '-22', '-70']], no: [['5', '5', '-4'], ['17', '11', '-35']] } } },
          { label: '(iv)', prompt: 'Distance between the skew lines', answer: { type: 'number', prefix: 'D=', value: 89 / Math.sqrt(1635), display: T`D=\dfrac{89}{\sqrt{1635}}\approx 2.201`,
            tests: { ok: [T`\frac{89}{\sqrt{1635}}`, '2.2', '2.201'], no: ['89', '2.5'] } } },
        ],
        solution: {
          steps: [
            T`(i) Directions \(\mathbf u_1=\langle 5,5,-4\rangle\) and \(\mathbf u_2=\langle 1,8,-3\rangle\) are not multiples (\(\tfrac51\neq\tfrac58\)) ⇒ <b>not parallel</b>.`,
            T`(ii) Equate coordinates: \(4+5t=4+s\Rightarrow s=5t\). Then \(5+5t=-6+8s=-6+40t\Rightarrow t=\tfrac{11}{35},\ s=\tfrac{11}{7}\). For \(z\): \(1-4\cdot\tfrac{11}{35}=-\tfrac{9}{35}\) but \(7-3\cdot\tfrac{11}{7}=\tfrac{16}{7}\). Not equal ⇒ <b>no intersection</b>, so the lines are skew.`,
            T`(iii) Each plane must be parallel to both directions, so its normal is \[\mathbf n=\mathbf u_1\times\mathbf u_2=\langle 5(-3)-(-4)(8),\ (-4)(1)-5(-3),\ 5(8)-5(1)\rangle=\langle 17,11,35\rangle\] Through \((4,5,1)\) on \(L_1\): \(17x+11y+35z=158\). Through \((4,-6,7)\) on \(L_2\): \(17x+11y+35z=247\). Same normal ⇒ parallel planes.`,
            T`(iv) \[D=\frac{|247-158|}{\sqrt{17^2+11^2+35^2}}=\frac{89}{\sqrt{1635}}\approx 2.201\]`,
          ],
        },
      },
      {
        id: 'proj-b', label: 'Project (b)', topic: 'Distance between skew lines',
        instr: T`Use the procedure in part (a) to find the distance between the lines.`,
        statement: T`\[\begin{aligned}L_1&:\ x=2t,\ \ y=4t,\ \ z=6t\\ L_2&:\ x=1-s,\ \ y=4+s,\ \ z=-1+s\end{aligned}\]`,
        parts: [
          { prompt: 'Distance', answer: { type: 'number', prefix: 'D=', value: 20 / Math.sqrt(26), display: T`D=\dfrac{20}{\sqrt{26}}=\dfrac{10\sqrt{26}}{13}\approx 3.922`,
            tests: { ok: [T`\frac{10\sqrt{26}}{13}`, T`\frac{20}{\sqrt{26}}`, '3.92'], no: [T`\frac{20}{26}`, '20'] } } },
        ],
        solution: {
          steps: [
            T`Directions: \(\mathbf u_1=\langle 2,4,6\rangle\) (use \(\langle 1,2,3\rangle\)) and \(\mathbf u_2=\langle -1,1,1\rangle\) — not parallel. Normal of the parallel planes: \[\mathbf n=\langle 1,2,3\rangle\times\langle -1,1,1\rangle=\langle 2-3,\ -3-1,\ 1+2\rangle=\langle -1,-4,3\rangle\]`,
            T`Plane through \(L_1\) (point \((0,0,0)\)): \(-x-4y+3z=0\). Plane through \(L_2\) (point \((1,4,-1)\)): \(-x-4y+3z=-1-16-3=-20\).`,
            T`\[D=\frac{|0-(-20)|}{\sqrt{1+16+9}}=\frac{20}{\sqrt{26}}=\frac{10\sqrt{26}}{13}\approx 3.922\]`,
          ],
          figure: { box: B(0, 2, 1, 5), items: [PL([-1, -4, 3, 0], { opacity: 0.25, name: 'Plane containing L₁' }), PL([-1, -4, 3, -20], { opacity: 0.25, name: 'Plane containing L₂' }), L([0, 0, 0], [1, 2, 3], { name: 'L₁', color: '#d6455d' }), L([1, 4, -1], [-1, 1, 1], { name: 'L₂', color: '#1d4ed8' })] },
        },
      },
      {
        id: 'proj-c', label: 'Project (c)', topic: 'Distance between skew lines',
        instr: T`Use the procedure in part (a) to find the distance between the lines.`,
        statement: T`\[\begin{aligned}L_1&:\ x=3t,\ \ y=2-t,\ \ z=-1+t\\ L_2&:\ x=1+4s,\ \ y=-2+s,\ \ z=-3-3s\end{aligned}\]`,
        parts: [
          { prompt: 'Distance', answer: { type: 'number', prefix: 'D=', value: 64 / Math.sqrt(222), display: T`D=\dfrac{64}{\sqrt{222}}=\dfrac{32\sqrt{222}}{111}\approx 4.295`,
            tests: { ok: [T`\frac{64}{\sqrt{222}}`, '4.3', '4.295'], no: ['64', '4.5'] } } },
        ],
        solution: {
          steps: [
            T`Directions \(\mathbf u_1=\langle 3,-1,1\rangle\), \(\mathbf u_2=\langle 4,1,-3\rangle\). \[\mathbf n=\mathbf u_1\times\mathbf u_2=\langle (-1)(-3)-(1)(1),\ (1)(4)-(3)(-3),\ (3)(1)-(-1)(4)\rangle=\langle 2,13,7\rangle\]`,
            T`Plane through \(L_1\) at \((0,2,-1)\): \(2x+13y+7z=19\). Plane through \(L_2\) at \((1,-2,-3)\): \(2x+13y+7z=2-26-21=-45\).`,
            T`\[D=\frac{|19-(-45)|}{\sqrt{4+169+49}}=\frac{64}{\sqrt{222}}\approx 4.295\]`,
          ],
          figure: { box: B(0, 0, -1, 5), items: [PL([2, 13, 7, 19], { opacity: 0.25, name: 'Plane containing L₁' }), PL([2, 13, 7, -45], { opacity: 0.25, name: 'Plane containing L₂' }), L([0, 2, -1], [3, -1, 1], { name: 'L₁', color: '#d6455d' }), L([1, -2, -3], [4, 1, -3], { name: 'L₂', color: '#1d4ed8' })] },
        },
      },
      {
        id: 'proj-d', label: 'Project (d)', topic: 'A formula for skew-line distance',
        instr: T`Develop a formula for finding the distance between the skew lines.`,
        statement: T`\[\begin{aligned}L_1&:\ x=x_1+a_1t,\ \ y=y_1+b_1t,\ \ z=z_1+c_1t\\ L_2&:\ x=x_2+a_2s,\ \ y=y_2+b_2s,\ \ z=z_2+c_2s\end{aligned}\]`,
        parts: [
          { prompt: 'Your formula (self-check)', answer: { type: 'self',
            model: T`<p>With \(\mathbf u_1=\langle a_1,b_1,c_1\rangle\), \(\mathbf u_2=\langle a_2,b_2,c_2\rangle\), \(P_1=(x_1,y_1,z_1)\), \(P_2=(x_2,y_2,z_2)\): \[D=\frac{\left|\overrightarrow{P_1P_2}\cdot(\mathbf u_1\times\mathbf u_2)\right|}{\|\mathbf u_1\times\mathbf u_2\|}\]</p>` } },
        ],
        solution: {
          steps: [
            T`Both parallel planes have normal \(\mathbf n=\mathbf u_1\times\mathbf u_2\), with \(\mathbf u_1=\langle a_1,b_1,c_1\rangle\) and \(\mathbf u_2=\langle a_2,b_2,c_2\rangle\).`,
            T`\(P_1(x_1,y_1,z_1)\) lies in the first plane and \(P_2(x_2,y_2,z_2)\) in the second. The distance between the planes is the length of the projection of \(\overrightarrow{P_1P_2}\) onto \(\mathbf n\): \[D=\frac{|\overrightarrow{P_1P_2}\cdot(\mathbf u_1\times\mathbf u_2)|}{\|\mathbf u_1\times\mathbf u_2\|},\qquad \overrightarrow{P_1P_2}=\langle x_2-x_1,\ y_2-y_1,\ z_2-z_1\rangle\]`,
            T`The numerator is a scalar triple product, so it can also be written as a determinant: \[D=\frac{\left|\det\begin{pmatrix}x_2-x_1&y_2-y_1&z_2-z_1\\a_1&b_1&c_1\\a_2&b_2&c_2\end{pmatrix}\right|}{\|\mathbf u_1\times\mathbf u_2\|}\]`,
            T`Check with part (b): \(\overrightarrow{P_1P_2}=\langle 1,4,-1\rangle\) and \(\mathbf n=\langle -1,-4,3\rangle\) give \(\dfrac{|-1-16-3|}{\sqrt{26}}=\dfrac{20}{\sqrt{26}}\) ✓.`,
          ],
        },
      },
    ],
  };
})();

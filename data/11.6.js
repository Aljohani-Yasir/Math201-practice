/* Section 11.6 — Surfaces in Space. */
(function () {
  const T = String.raw;
  const TAU = 2 * Math.PI;
  const B = (cx, cy, cz, r) => [[cx - r, cx + r], [cy - r, cy + r], [cz - r, cz + r]];
  const P = (fn, u, v, o) => Object.assign({ type: 'param', fn, u, v }, o);
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);
  const PL = (coef, o) => Object.assign({ type: 'plane', coef }, o);
  const PT = (p, label, o) => Object.assign({ type: 'point', p, label }, o);
  const ch = Math.cosh, sh = Math.sinh, cos = Math.cos, sin = Math.sin;
  const SURF = '#3b6fe0', SURF2 = '#8fb0f5';

  const QUADRICS = ['Ellipsoid', 'Hyperboloid of one sheet', 'Hyperboloid of two sheets', 'Elliptic cone', 'Elliptic paraboloid', 'Hyperbolic paraboloid'];
  const quadric = (i) => ({ type: 'choice', options: QUADRICS, correct: i });
  const axis = (i) => ({ type: 'choice', options: [T`\(x\)-axis`, T`\(y\)-axis`, T`\(z\)-axis`], correct: i });

  // The six graphs used by the matching exercises (5–10 in the book).
  const a2 = 2 / Math.sqrt(15);
  const shapes = {
    a: { box: B(0, 0, 0, 5), items: [G((x, y) => (y * y) / 4 - x * x, { x: [-2.1, 2.1], y: [-4.2, 4.2], color: SURF, color2: SURF2 })] },
    b: { box: B(0, 0, 0, 5), items: [P((s, t) => [(s / 2) * cos(t), s, (s / 3) * sin(t)], [-5, 5], [0, TAU], { color: SURF, color2: SURF2 })] },
    c: { box: B(0, 0, 0, 5), items: [P((p, t) => [3 * sin(p) * cos(t), 4 * sin(p) * sin(t), 3 * cos(p)], [0, Math.PI], [0, TAU], { color: SURF, color2: SURF2 })] },
    d: { box: B(0, 2, 0, 4), items: [P((r, t) => [r * cos(t), r * r, 2 * r * sin(t)], [0, 2], [0, TAU], { color: SURF, color2: SURF2 })] },
    e: { box: B(0, 0, 0, 4), items: [
      P((u, t) => [a2 * sh(u) * cos(t), ch(u), a2 * sh(u) * sin(t)], [0, 2], [0, TAU], { color: SURF, color2: SURF2 }),
      P((u, t) => [a2 * sh(u) * cos(t), -ch(u), a2 * sh(u) * sin(t)], [0, 2], [0, TAU], { color: SURF, color2: SURF2 })] },
    f: { box: B(0, 0, 0, 4), items: [P((u, t) => [ch(u) * cos(t), 2 * sh(u), ch(u) * sin(t)], [-1.4, 1.4], [0, TAU], { color: SURF, color2: SURF2 })] },
  };
  const matchFigs = ['a', 'b', 'c', 'd', 'e', 'f'].map((k) => ({ label: `(${k})`, spec: shapes[k] }));
  const letters = ['(a)', '(b)', '(c)', '(d)', '(e)', '(f)'];

  window.M201.sections['11.6'] = {
    id: '11.6',
    chapter: 11,
    chapterTitle: 'Vectors and the Geometry of Space',
    title: 'Surfaces in Space',
    ideas: [
      { t: 'Missing variable ⇒ cylinder', b: T`If one variable is missing, the surface is a cylinder: draw the generating curve in the other two variables and slide it parallel to the missing variable's axis.` },
      { t: 'Standard form first', b: T`Divide so the constant is \(1\) (or \(0\)), or solve for the variable that is not squared. Then read off the type.` },
      { t: 'Three squares = 1', b: T`All plus: ellipsoid. One minus: hyperboloid of <b>one</b> sheet. Two minuses: hyperboloid of <b>two</b> sheets.` },
      { t: 'Three squares = 0', b: T`Squares on both sides with no constant, like \(z^2=x^2+y^2\): an elliptic cone.` },
      { t: 'One variable not squared', b: T`Squares with the same sign: elliptic paraboloid. Opposite signs: hyperbolic paraboloid (saddle). The unsquared variable gives the axis.` },
      { t: 'Use traces', b: T`Slice with the coordinate planes or with \(x=k\), \(y=k\), \(z=k\). The traces (ellipses, hyperbolas, parabolas) show the shape.` },
    ],
    questions: [
      {
        id: '6', label: 'Exercise 6', topic: 'Matching an equation with its graph',
        instr: T`Match the equation with its graph. (Drag a graph to rotate it.)`,
        statement: T`\[15x^2-4y^2+15z^2=-4\]`,
        figures: matchFigs,
        parts: [
          { label: '(a)', prompt: 'Which graph?', answer: { type: 'choice', options: letters, correct: 4 } },
          { label: '(b)', prompt: 'Name the surface', answer: quadric(2) },
        ],
        solution: {
          steps: [
            T`Divide by \(-4\) to make the constant \(+1\): \[y^2-\frac{x^2}{4/15}-\frac{z^2}{4/15}=1\]`,
            T`Three squared terms equal to \(1\) with <b>two</b> minus signs ⇒ hyperboloid of <b>two sheets</b>. The positive term \(y^2\) gives its axis: the \(y\)-axis.`,
            T`The trace \(y=k\) is \(\tfrac{15}{4}(x^2+z^2)=k^2-1\), which exists only when \(|k|\ge1\): two separate pieces with vertices \((0,\pm1,0)\).`,
            T`That is graph <b>(e)</b>.`,
          ],
          figure: shapes.e,
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Matching an equation with its graph',
        instr: T`Match the equation with its graph. (Drag a graph to rotate it.)`,
        statement: T`\[4x^2-4y+z^2=0\]`,
        figures: matchFigs,
        parts: [
          { label: '(a)', prompt: 'Which graph?', answer: { type: 'choice', options: letters, correct: 3 } },
          { label: '(b)', prompt: 'Name the surface', answer: quadric(4) },
        ],
        solution: {
          steps: [
            T`Solve for the variable that is not squared: \[y=x^2+\frac{z^2}{4}\]`,
            T`Two squared terms with the same sign plus one linear variable ⇒ <b>elliptic paraboloid</b>. The linear variable \(y\) gives the axis, and the surface opens toward positive \(y\).`,
            T`Traces \(y=k>0\) are ellipses \(x^2+\tfrac{z^2}{4}=k\); the vertex is the origin.`,
            T`That is graph <b>(d)</b>.`,
          ],
          figure: shapes.d,
        },
      },
      {
        id: '11', label: 'Exercise 11', topic: 'Describing a cylinder',
        instr: T`Describe and sketch the surface.`,
        statement: T`\[y^2+z^2=9\]`,
        parts: [
          { label: '(a)', prompt: 'Describe the surface', answer: { type: 'choice', correct: 1, options: [
            'A sphere of radius 3',
            T`A right circular cylinder with rulings parallel to the \(x\)-axis`,
            T`A right circular cylinder with rulings parallel to the \(z\)-axis`,
            T`Only a circle in the \(yz\)-plane`] } },
          { label: '(b)', prompt: 'Your sketch (self-check)', answer: { type: 'self',
            model: T`<p>Draw the circle \(y^2+z^2=9\) (radius 3) in the \(yz\)-plane, then slide it back and forth along the \(x\)-axis.</p>`,
            figure: { box: B(0, 0, 0, 5), items: [P((x, t) => [x, 3 * cos(t), 3 * sin(t)], [-5, 5], [0, TAU], { color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`The variable \(x\) is missing, so the surface is a <b>cylinder</b> whose rulings are parallel to the \(x\)-axis.`,
            T`Its generating curve is \(y^2+z^2=9\) in the \(yz\)-plane: a circle of radius \(3\). So the surface is a right circular cylinder.`,
            T`In 3D the equation is not just a circle: every point \((x,y,z)\) with \(y^2+z^2=9\) is on it, whatever \(x\) is.`,
          ],
        },
      },
      {
        id: '12', label: 'Exercise 12', topic: 'Describing a cylinder',
        instr: T`Describe and sketch the surface.`,
        statement: T`\[y^2+z=6\]`,
        parts: [
          { label: '(a)', prompt: 'Describe the surface', answer: { type: 'choice', correct: 0, options: [
            T`A parabolic cylinder with rulings parallel to the \(x\)-axis`,
            'A paraboloid that opens downward',
            T`A parabolic cylinder with rulings parallel to the \(z\)-axis`,
            'A plane'] } },
          { label: '(b)', prompt: 'Your sketch (self-check)', answer: { type: 'self',
            model: T`<p>Draw the parabola \(z=6-y^2\) (vertex \((0,0,6)\), opening down) in the \(yz\)-plane, then slide it along the \(x\)-axis.</p>`,
            figure: { box: [[-5, 5], [-5, 5], [-3, 7]], items: [G((x, y) => 6 - y * y, { x: [-5, 5], y: [-3.2, 3.2], color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`The variable \(x\) is missing ⇒ a <b>cylinder</b> with rulings parallel to the \(x\)-axis.`,
            T`Generating curve in the \(yz\)-plane: \(z=6-y^2\), a parabola opening downward with vertex \((0,0,6)\).`,
            T`So the surface is a <b>parabolic cylinder</b>.`,
          ],
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Classifying a quadric surface',
        instr: T`Classify and sketch the quadric surface.`,
        statement: T`\[16x^2-y^2+16z^2=4\]`,
        parts: [
          { label: '(a)', prompt: 'Type of surface', answer: quadric(1) },
          { label: '(b)', prompt: 'Its axis is the…', answer: axis(1) },
          { label: '(c)', prompt: 'Your sketch (self-check)', answer: { type: 'self',
            model: T`<p>An hourglass around the \(y\)-axis. The narrowest trace is the circle \(x^2+z^2=\tfrac14\) in the \(xz\)-plane; the traces \(y=k\) are larger circles, and the traces in the \(xy\)- and \(yz\)-planes are hyperbolas.</p>`,
            figure: { box: B(0, 0, 0, 3.5), items: [P((u, t) => [0.5 * ch(u) * cos(t), 2 * sh(u), 0.5 * ch(u) * sin(t)], [-1.4, 1.4], [0, TAU], { color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`Divide by \(4\): \[4x^2-\frac{y^2}{4}+4z^2=1\]`,
            T`Three squared terms equal to \(1\) with <b>one</b> minus sign ⇒ <b>hyperboloid of one sheet</b>. The axis belongs to the negative term: the \(y\)-axis.`,
            T`Traces: \(xz\)-plane (\(y=0\)): \(4(x^2+z^2)=1\), a circle of radius \(\tfrac12\). \(xy\)-plane: \(4x^2-\tfrac{y^2}{4}=1\), a hyperbola. \(yz\)-plane: \(4z^2-\tfrac{y^2}{4}=1\), a hyperbola.`,
            T`Planes \(y=k\) give circles \(4(x^2+z^2)=1+\tfrac{k^2}{4}\), which grow as \(|k|\) grows: an hourglass.`,
          ],
        },
      },
      {
        id: '24', label: 'Exercise 24', topic: 'Classifying a quadric surface',
        instr: T`Classify and sketch the quadric surface.`,
        statement: T`\[x^2=2y^2+2z^2\]`,
        parts: [
          { label: '(a)', prompt: 'Type of surface', answer: quadric(3) },
          { label: '(b)', prompt: 'Its axis is the…', answer: axis(0) },
          { label: '(c)', prompt: 'Your sketch (self-check)', answer: { type: 'self',
            model: T`<p>A double cone around the \(x\)-axis with its vertex at the origin. The traces \(x=k\) are circles \(y^2+z^2=\tfrac{k^2}{2}\); the \(xy\)- and \(xz\)-traces are pairs of lines \(x=\pm\sqrt2\,y\) and \(x=\pm\sqrt2\,z\).</p>`,
            figure: { box: B(0, 0, 0, 4), items: [P((s, t) => [s, (s / Math.SQRT2) * cos(t), (s / Math.SQRT2) * sin(t)], [-4, 4], [0, TAU], { color: SURF, color2: SURF2 })] } } },
        ],
        solution: {
          steps: [
            T`Rewrite as \(x^2-2y^2-2z^2=0\): three squared terms and no constant ⇒ <b>elliptic cone</b> (here circular).`,
            T`The variable on its own side, \(x\), gives the axis: the \(x\)-axis.`,
            T`Traces: \(yz\)-plane (\(x=0\)): only the point \((0,0,0)\). \(xy\)-plane: \(x=\pm\sqrt2\,y\) (two lines). \(xz\)-plane: \(x=\pm\sqrt2\,z\) (two lines).`,
            T`Planes \(x=k\) give circles \(y^2+z^2=\tfrac{k^2}{2}\).`,
          ],
        },
      },
      {
        id: '45', label: 'Exercise 45', topic: 'Surface from a distance condition',
        instr: T`Find an equation of the surface satisfying the conditions, and identify the surface.`,
        statement: T`The set of all points equidistant from the point \((0,2,0)\) and the plane \(y=-2\).`,
        parts: [
          { label: '(a)', prompt: 'Equation of the surface', answer: { type: 'equation', vars: ['x', 'y', 'z'], F: (v) => v.x * v.x + v.z * v.z - 8 * v.y, display: T`x^2+z^2=8y`,
            tests: { ok: ['x^2+z^2=8y', T`y=\frac{x^2+z^2}{8}`, '(y+2)^2=x^2+(y-2)^2+z^2'], no: ['x^2+z^2=4y', 'x^2+y^2=8z'] } } },
          { label: '(b)', prompt: 'Identify the surface', answer: quadric(4) },
        ],
        solution: {
          steps: [
            T`Distance from \((x,y,z)\) to \((0,2,0)\): \(\sqrt{x^2+(y-2)^2+z^2}\). Distance to the plane \(y=-2\): \(|y+2|\).`,
            T`Set them equal and square: \[x^2+(y-2)^2+z^2=(y+2)^2\]`,
            T`Expand: \(x^2+y^2-4y+4+z^2=y^2+4y+4\), so \[x^2+z^2=8y\]`,
            T`One linear variable and two squares with the same sign ⇒ an <b>elliptic paraboloid</b> opening along the positive \(y\)-axis. Traces \(y=k>0\) are circles.`,
          ],
          figure: { box: B(0, 1, 0, 4), items: [P((r, t) => [r * cos(t), (r * r) / 8, r * sin(t)], [0, 5.6], [0, TAU], { color: SURF, color2: SURF2 }), PL([0, 1, 0, -2], { opacity: 0.25, color: '#e8833a', name: 'y = −2' }), PT([0, 2, 0], '(0, 2, 0)')] },
        },
      },
      {
        id: '46', label: 'Exercise 46', topic: 'Surface from a distance condition',
        instr: T`Find an equation of the surface satisfying the conditions, and identify the surface.`,
        statement: T`The set of all points equidistant from the point \((0,0,4)\) and the \(xy\)-plane.`,
        parts: [
          { label: '(a)', prompt: 'Equation of the surface', answer: { type: 'equation', vars: ['x', 'y', 'z'], F: (v) => v.x * v.x + v.y * v.y - 8 * v.z + 16, display: T`z=\dfrac{x^2+y^2}{8}+2`,
            tests: { ok: ['x^2+y^2-8z+16=0', T`z=\frac{x^2+y^2}{8}+2`, '8z=x^2+y^2+16'], no: ['x^2+y^2=8z', T`z=\frac{x^2+y^2}{8}-2`] } } },
          { label: '(b)', prompt: 'Identify the surface', answer: quadric(4) },
        ],
        solution: {
          steps: [
            T`Distance to \((0,0,4)\): \(\sqrt{x^2+y^2+(z-4)^2}\). Distance to the \(xy\)-plane: \(|z|\).`,
            T`Set equal and square: \(x^2+y^2+(z-4)^2=z^2\Rightarrow x^2+y^2+z^2-8z+16=z^2\).`,
            T`So \(8z=x^2+y^2+16\), i.e. \[z=\frac{x^2+y^2}{8}+2\]`,
            T`An <b>elliptic paraboloid</b> (circular traces parallel to the \(xy\)-plane) with vertex \((0,0,2)\), halfway between the point and the plane.`,
          ],
          figure: { box: B(0, 0, 3, 5), items: [G((x, y) => (x * x + y * y) / 8 + 2, { color: SURF, color2: SURF2 }), PL([0, 0, 1, 0], { opacity: 0.2, color: '#e8833a', name: 'xy-plane' }), PT([0, 0, 4], '(0, 0, 4)'), PT([0, 0, 2], 'vertex', { color: '#18a058' })] },
        },
      },
      {
        id: '50', label: 'Exercise 50', topic: 'Intersection of two surfaces',
        instr: T`Explain why the curve of intersection of the surfaces lies in a plane.`,
        statement: T`\[x^2+3y^2-2z^2+2y=4\qquad\text{and}\qquad 2x^2+6y^2-4z^2-3x=2\]`,
        parts: [
          { prompt: 'Equation of the plane that contains the curve', answer: { type: 'plane', coef: [3, 4, 0, 6], display: T`3x+4y=6`,
            tests: { ok: ['3x+4y=6', '3x+4y-6=0', '-6x-8y=-12'], no: ['3x-4y=6', '4y-3x=6'] } } },
        ],
        solution: {
          steps: [
            T`Multiply the first equation by \(2\): \(2x^2+6y^2-4z^2+4y=8\).`,
            T`A point on the curve satisfies both equations, so it also satisfies their difference: \[(2x^2+6y^2-4z^2+4y)-(2x^2+6y^2-4z^2-3x)=8-2\]`,
            T`Every squared term cancels, leaving \(4y+3x=6\).`,
            T`So every point of the intersection curve lies in the plane \(3x+4y=6\).`,
          ],
        },
      },
    ],
  };
})();

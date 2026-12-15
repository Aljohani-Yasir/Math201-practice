/* Section 11.7 — Cylindrical and Spherical Coordinates.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, cos, sin, PI } = Math;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const txt = (choices) => mcq(choices, null, { text: true });
  const pt = (value) => ({ type: 'point', value });
  const eq = (F) => ({ type: 'equation', F: ({ x, y, z }) => F(x, y, z) });
  const SURF = '#b05bd6', SURF2 = '#e6c4f5', GREEN = '#2ba36b', GREEN2 = '#9be3c0', BLUE = '#3b6fe0', BLUE2 = '#a9c1f5';
  const S = (fn, u, v, o) => Object.assign({ type: 'param', fn, u, v }, o);
  const TAU = 2 * PI;

  // The six graphs for Exercises 74 and 76 (book's matching set).
  const MATCH = [
    { label: '(a)', spec: { box: [[-3.3, 3.3], [-3.3, 3.3], [0, 3.3]], small: true, items: [S((u, v) => [u * cos(v), u * sin(v), u], [0, 3], [0, TAU], { color: SURF, color2: SURF2 })] } },
    { label: '(b)', spec: { box: [[-3.3, 3.3], [-3.3, 3.3], [0, 4.5]], small: true, items: [S((u, v) => [u, v, 4], [-3, 3], [-3, 3], { color: SURF, color2: SURF2, n: 6 })] } },
    { label: '(c)', spec: { box: [[-5.3, 5.3], [-5.3, 5.3], [-5.3, 5.3]], small: true, items: [S((u, v) => [5 * sin(u) * cos(v), 5 * sin(u) * sin(v), 5 * cos(u)], [0, PI], [0, TAU], { color: SURF, color2: SURF2 })] } },
    { label: '(d)', spec: { box: [[-5.3, 5.3], [-5.3, 5.3], [-5.3, 5.3]], small: true, items: [S((u, v) => [5 * cos(v), 5 * sin(v), u], [-5, 5], [0, TAU], { color: SURF, color2: SURF2 })] } },
    { label: '(e)', spec: { box: [[-2.3, 2.3], [-2.3, 2.3], [-2.3, 2.3]], small: true, items: [S((u, v) => [u * cos(PI / 4), u * sin(PI / 4), v], [0, 2.3], [-2.2, 2.2], { color: SURF, color2: SURF2, n: 8 })] } },
    { label: '(f)', spec: { box: [[-2.3, 2.3], [-2.3, 2.3], [0, 3.3]], small: true, items: [S((u, v) => [u * cos(v), u * sin(v), u * u], [0, sqrt(3)], [0, TAU], { color: SURF, color2: SURF2 })] } },
  ];

  window.M201.sections['11.7'] = {
    id: '11.7',
    chapter: 11,
    chapterTitle: 'Vectors and the Geometry of Space',
    title: 'Cylindrical and Spherical Coordinates',
    ideas: [
      { t: 'Cylindrical (r, θ, z)', b: T`\(x=r\cos\theta,\ y=r\sin\theta,\ z=z\); back again with \(r^2=x^2+y^2\), \(\tan\theta=\frac yx\).` },
      { t: 'Spherical (ρ, θ, φ)', b: T`\(x=\rho\sin\phi\cos\theta,\ y=\rho\sin\phi\sin\theta,\ z=\rho\cos\phi\), with \(\rho^2=x^2+y^2+z^2\), \(\cos\phi=\frac z\rho\), \(0\le\phi\le\pi\).` },
      { t: 'Pick θ by the quadrant', b: T`\(\tan\theta=\frac yx\) has two solutions; choose the one in the quadrant of \((x,y)\).` },
      { t: 'Simple surfaces', b: T`\(r=c\): cylinder. \(\theta=c\): half-plane. \(\rho=c\): sphere. \(\phi=c\): cone. Converting \(\rho\cos\phi\), \(\rho\sin\phi\cos\theta\)… back to \(z\), \(x\)… is usually the fastest route.` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Cylindrical → rectangular',
        instr: 'Convert the point from cylindrical coordinates to rectangular coordinates.',
        statement: T`\[(r,\theta,z)=\left(3,\ \frac{\pi}{4},\ 1\right)\]`,
        parts: [{ answer: mcq([
          T`\left(\frac{3\sqrt{2}}{2},\,\frac{3\sqrt{2}}{2},\,1\right)`,
          T`\left(-\frac{3\sqrt{2}}{2},\,\frac{3\sqrt{2}}{2},\,1\right)`,
          T`\left(\frac{3}{2},\,\frac{3\sqrt{3}}{2},\,1\right)`,
          T`\left(\frac{3\sqrt{2}}{2},\,\frac{3\sqrt{2}}{2},\,3\right)`], pt([3 / sqrt(2), 3 / sqrt(2), 1])) }],
        solution: {
          steps: [
            T`\(x=3\cos\frac\pi4=\frac{3\sqrt2}{2}\), \(y=3\sin\frac\pi4=\frac{3\sqrt2}{2}\), \(z=1\).`,
            T`\(\left(\frac{3\sqrt2}{2},\frac{3\sqrt2}{2},1\right)\).`,
          ],
        },
      },
      {
        id: '11', label: 'Exercise 11', topic: 'Rectangular → cylindrical',
        instr: 'Convert the point from rectangular coordinates to cylindrical coordinates.',
        statement: T`\[(x,y,z)=(2,\,-2,\,-4)\]`,
        parts: [{ answer: mcq([
          T`\left(2\sqrt{2},\,-\frac{\pi}{4},\,-4\right)`,
          T`\left(2\sqrt{2},\,\frac{\pi}{4},\,-4\right)`,
          T`\left(2\sqrt{2},\,\frac{3\pi}{4},\,-4\right)`,
          T`\left(8,\,-\frac{\pi}{4},\,-4\right)`], pt([2 * sqrt(2), -PI / 4, -4])) }],
        solution: {
          steps: [
            T`\(r=\sqrt{2^2+(-2)^2}=2\sqrt2\).`,
            T`\(\tan\theta=\frac{-2}{2}=-1\), and \((2,-2)\) is in quadrant IV, so \(\theta=-\frac\pi4\) (or \(\frac{7\pi}{4}\)). \(\frac{3\pi}{4}\) would point into quadrant II.`,
            T`\(z=-4\): \(\left(2\sqrt2,-\frac\pi4,-4\right)\).`,
          ],
        },
      },
      {
        id: '16', label: 'Exercise 16', topic: 'Equation → cylindrical',
        instr: 'Find an equation in cylindrical coordinates for the surface represented by the rectangular equation.',
        statement: T`\[x=9\]`,
        parts: [{ answer: mcq([T`r=9\sec\theta`, T`r=9\cos\theta`, T`r=9\csc\theta`, T`r=9`]) }],
        solution: {
          steps: [
            T`Substitute \(x=r\cos\theta\): \(r\cos\theta=9\).`,
            T`So \(r=\dfrac{9}{\cos\theta}=9\sec\theta\) — a plane parallel to the \(yz\)-plane.`,
          ],
        },
      },
      {
        id: '20', label: 'Exercise 20', topic: 'Equation → cylindrical',
        instr: 'Find an equation in cylindrical coordinates for the surface represented by the rectangular equation.',
        statement: T`\[x^2+y^2=8x\]`,
        parts: [{ answer: mcq([T`r=8\cos\theta`, T`r=8\sin\theta`, T`r=8`, T`r^2=8\cos\theta`]) }],
        solution: {
          steps: [
            T`\(x^2+y^2=r^2\) and \(x=r\cos\theta\): \(r^2=8r\cos\theta\).`,
            T`Divide by \(r\) (the case \(r=0\) is already included in \(r=8\cos\theta\) at \(\theta=\frac\pi2\)): \(r=8\cos\theta\). It is a cylinder of radius \(4\) about the line \(x=4,\ y=0\).`,
          ],
        },
      },
      {
        id: '25', label: 'Exercise 25', topic: 'Cylindrical → equation',
        instr: 'Find an equation in rectangular coordinates for the surface represented by the cylindrical equation.',
        statement: T`\[\theta=\frac{\pi}{6}\]`,
        parts: [{ answer: mcq([T`x-\sqrt{3}y=0`, T`\sqrt{3}x-y=0`, T`x+\sqrt{3}y=0`, T`x=\frac{\pi}{6}`], eq((x, y) => x - sqrt(3) * y)) }],
        solution: {
          steps: [
            T`\(\tan\theta=\frac yx\Rightarrow\frac yx=\tan\frac\pi6=\frac{1}{\sqrt3}\).`,
            T`So \(\sqrt3\,y=x\), i.e. \(x-\sqrt3\,y=0\): a vertical plane through the \(z\)-axis.`,
          ],
          figure: { box: [[-2.3, 2.3], [-2.3, 2.3], [-2.3, 2.3]], items: [S((u, v) => [u * cos(PI / 6), u * sin(PI / 6), v], [-2.3, 2.3], [-2.2, 2.2], { color: BLUE, color2: BLUE2, n: 8 })] },
        },
      },
      {
        id: '27', label: 'Exercise 27', topic: 'Cylindrical → equation',
        instr: 'Find an equation in rectangular coordinates for the surface represented by the cylindrical equation.',
        statement: T`\[r^2+z^2=5\]`,
        parts: [{ answer: mcq([T`x^2+y^2+z^2=5`, T`x^2+y^2=5`, T`x^2+y^2+z^2=25`, T`x^2+z^2=5`], eq((x, y, z) => x * x + y * y + z * z - 5)) }],
        solution: {
          steps: [
            T`\(r^2=x^2+y^2\), so the equation is \(x^2+y^2+z^2=5\): the sphere of radius \(\sqrt5\) centred at the origin.`,
          ],
          figure: { box: [[-2.5, 2.5], [-2.5, 2.5], [-2.5, 2.5]], items: [S((u, v) => [sqrt(5) * sin(u) * cos(v), sqrt(5) * sin(u) * sin(v), sqrt(5) * cos(u)], [0, PI], [0, TAU], { color: BLUE, color2: BLUE2 })] },
        },
      },
      {
        id: '34', label: 'Exercise 34', topic: 'Rectangular → spherical',
        instr: 'Convert the point from rectangular coordinates to spherical coordinates.',
        statement: T`\[(x,y,z)=\left(-5,\,-5,\,\sqrt{2}\right)\]`,
        parts: [{ answer: mcq([
          T`\left(2\sqrt{13},\,\frac{5\pi}{4},\,\arccos\frac{1}{\sqrt{26}}\right)`,
          T`\left(2\sqrt{13},\,\frac{\pi}{4},\,\arccos\frac{1}{\sqrt{26}}\right)`,
          T`\left(2\sqrt{13},\,\frac{5\pi}{4},\,\arccos\frac{5}{\sqrt{26}}\right)`,
          T`\left(5\sqrt{2},\,\frac{5\pi}{4},\,\arccos\frac{1}{\sqrt{26}}\right)`]) }],
        solution: {
          steps: [
            T`\(\rho=\sqrt{25+25+2}=\sqrt{52}=2\sqrt{13}\).`,
            T`\(\tan\theta=\frac{-5}{-5}=1\) with \((x,y)\) in quadrant III, so \(\theta=\frac{5\pi}{4}\) (not \(\frac\pi4\)).`,
            T`\(\cos\phi=\dfrac z\rho=\dfrac{\sqrt2}{2\sqrt{13}}=\dfrac{1}{\sqrt{26}}\), so \(\phi=\arccos\dfrac{1}{\sqrt{26}}\approx1.375\) (about \(78.7^\circ\)).`,
          ],
        },
      },
      {
        id: '37', label: 'Exercise 37', topic: 'Spherical → rectangular',
        instr: 'Convert the point from spherical coordinates to rectangular coordinates.',
        statement: T`\[(\rho,\theta,\phi)=\left(4,\ \frac{\pi}{6},\ \frac{\pi}{4}\right)\]`,
        parts: [{ answer: mcq([
          T`\left(\sqrt{6},\,\sqrt{2},\,2\sqrt{2}\right)`,
          T`\left(\sqrt{2},\,\sqrt{6},\,2\sqrt{2}\right)`,
          T`\left(2\sqrt{3},\,2,\,2\sqrt{2}\right)`,
          T`\left(\sqrt{6},\,\sqrt{2},\,2\right)`], pt([sqrt(6), sqrt(2), 2 * sqrt(2)])) }],
        solution: {
          steps: [
            T`\(x=4\sin\frac\pi4\cos\frac\pi6=4\cdot\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}=\sqrt6\).`,
            T`\(y=4\sin\frac\pi4\sin\frac\pi6=4\cdot\frac{\sqrt2}{2}\cdot\frac12=\sqrt2\).`,
            T`\(z=4\cos\frac\pi4=2\sqrt2\). So \(\left(\sqrt6,\sqrt2,2\sqrt2\right)\).`,
          ],
        },
      },
      {
        id: '39', label: 'Exercise 39', topic: 'Spherical → rectangular',
        instr: 'Convert the point from spherical coordinates to rectangular coordinates.',
        statement: T`\[(\rho,\theta,\phi)=\left(12,\ -\frac{\pi}{4},\ 0\right)\]`,
        parts: [{ answer: mcq([T`(0,\,0,\,12)`, T`(12,\,0,\,0)`, T`\left(6\sqrt{2},\,-6\sqrt{2},\,0\right)`, T`(0,\,0,\,-12)`], pt([0, 0, 12])) }],
        solution: {
          steps: [
            T`\(\phi=0\) means the point is on the positive \(z\)-axis: \(\sin\phi=0\), so \(x=y=0\) whatever \(\theta\) is.`,
            T`\(z=12\cos0=12\): the point is \((0,0,12)\).`,
          ],
        },
      },
      {
        id: '45', label: 'Exercise 45', topic: 'Equation → spherical',
        instr: 'Find an equation in spherical coordinates for the surface represented by the rectangular equation.',
        statement: T`\[x^2+y^2+z^2=49\]`,
        parts: [{ answer: mcq([T`\rho=7`, T`\rho=49`, T`\rho=\sqrt{7}`, T`\rho=7\csc\phi`]) }],
        solution: {
          steps: [
            T`\(x^2+y^2+z^2=\rho^2\), so \(\rho^2=49\) and (since \(\rho\ge0\)) \(\rho=7\).`,
          ],
        },
      },
      {
        id: '48', label: 'Exercise 48', topic: 'Equation → spherical',
        instr: 'Find an equation in spherical coordinates for the surface represented by the rectangular equation.',
        statement: T`\[x=13\]`,
        parts: [{ answer: mcq([T`\rho=13\csc\phi\sec\theta`, T`\rho=13\sec\phi`, T`\rho=13\sin\phi\cos\theta`, T`\rho=13\csc\phi\csc\theta`]) }],
        solution: {
          steps: [
            T`\(x=\rho\sin\phi\cos\theta\), so \(\rho\sin\phi\cos\theta=13\).`,
            T`\(\rho=\dfrac{13}{\sin\phi\cos\theta}=13\csc\phi\sec\theta\).`,
          ],
        },
      },
      {
        id: '53', label: 'Exercise 53', topic: 'Spherical → equation',
        instr: 'Find an equation in rectangular coordinates for the surface represented by the spherical equation, and sketch its graph.',
        statement: T`\[\phi=\frac{\pi}{6}\]`,
        parts: [{ answer: mcq([T`3x^2+3y^2-z^2=0`, T`x^2+y^2-3z^2=0`, T`x^2+y^2-z^2=0`, T`x^2+y^2=3z`], eq((x, y, z) => 3 * x * x + 3 * y * y - z * z)) }],
        solution: {
          steps: [
            T`\(\cos\phi=\dfrac{z}{\sqrt{x^2+y^2+z^2}}=\cos\dfrac\pi6=\dfrac{\sqrt3}{2}\).`,
            T`Square: \(\dfrac{z^2}{x^2+y^2+z^2}=\dfrac34\Rightarrow4z^2=3x^2+3y^2+3z^2\Rightarrow3x^2+3y^2-z^2=0\).`,
            T`Because \(\phi=\frac\pi6<\frac\pi2\), only the upper half (\(z\ge0\)) of this double cone is the graph: a cone with half-angle \(30^\circ\) about the positive \(z\)-axis.`,
          ],
          figure: { box: [[-1.6, 1.6], [-1.6, 1.6], [0, 2.6]], items: [S((u, v) => [(u / sqrt(3)) * cos(v), (u / sqrt(3)) * sin(v), u], [0, 2.5], [0, TAU], { color: BLUE, color2: BLUE2 })] },
        },
      },
      {
        id: '58', label: 'Exercise 58', topic: 'Spherical → equation',
        instr: 'Find an equation in rectangular coordinates for the surface represented by the spherical equation, and sketch its graph.',
        statement: T`\[\rho=4\csc\phi\sec\theta\]`,
        parts: [{ answer: mcq([T`x=4`, T`y=4`, T`z=4`, T`x^2+y^2=16`], eq((x) => x - 4)) }],
        solution: {
          steps: [
            T`Multiply through: \(\rho\sin\phi\cos\theta=4\).`,
            T`The left side is exactly \(x\), so the surface is the plane \(x=4\).`,
          ],
        },
      },
      {
        id: '59', label: 'Exercise 59', topic: 'Cylindrical → spherical',
        instr: 'Convert the point from cylindrical coordinates to spherical coordinates.',
        statement: T`\[(r,\theta,z)=\left(4,\ \frac{\pi}{4},\ 0\right)\]`,
        parts: [{ answer: mcq([
          T`\left(4,\,\frac{\pi}{4},\,\frac{\pi}{2}\right)`,
          T`\left(4,\,\frac{\pi}{4},\,0\right)`,
          T`\left(4,\,\frac{\pi}{2},\,\frac{\pi}{4}\right)`,
          T`\left(2\sqrt{2},\,\frac{\pi}{4},\,\frac{\pi}{2}\right)`], pt([4, PI / 4, PI / 2])) }],
        solution: {
          steps: [
            T`\(\rho=\sqrt{r^2+z^2}=\sqrt{16+0}=4\). \(\theta\) is the same: \(\frac\pi4\).`,
            T`\(\cos\phi=\frac z\rho=0\Rightarrow\phi=\frac\pi2\) (the point is in the \(xy\)-plane). So \(\left(4,\frac\pi4,\frac\pi2\right)\).`,
          ],
        },
      },
      {
        id: '66', label: 'Exercise 66', topic: 'Spherical → cylindrical',
        instr: 'Convert the point from spherical coordinates to cylindrical coordinates.',
        statement: T`\[(\rho,\theta,\phi)=\left(4,\ \frac{\pi}{18},\ \frac{\pi}{2}\right)\]`,
        parts: [{ answer: mcq([
          T`\left(4,\,\frac{\pi}{18},\,0\right)`,
          T`\left(0,\,\frac{\pi}{18},\,4\right)`,
          T`\left(4,\,\frac{\pi}{18},\,\frac{\pi}{2}\right)`,
          T`\left(4,\,\frac{\pi}{2},\,0\right)`], pt([4, PI / 18, 0])) }],
        solution: {
          steps: [
            T`\(r=\rho\sin\phi=4\sin\frac\pi2=4\), \(\theta=\frac{\pi}{18}\), \(z=\rho\cos\phi=4\cos\frac\pi2=0\).`,
            T`So \(\left(4,\frac{\pi}{18},0\right)\).`,
          ],
        },
      },
      {
        id: '74', label: 'Exercise 74', topic: 'Matching',
        instr: 'Match the equation (written in spherical coordinates) with its graph. Drag to rotate each graph.',
        statement: T`\[\phi=\frac{\pi}{4}\]`,
        figures: MATCH,
        parts: [{ answer: txt(['Graph (a)', 'Graph (d)', 'Graph (e)', 'Graph (f)']) }],
        solution: {
          steps: [
            T`\(\phi\) is the angle down from the positive \(z\)-axis. Fixing \(\phi=\frac\pi4\) sweeps out a cone with half-angle \(45^\circ\), opening upward.`,
            T`In rectangular form, \(z=\sqrt{x^2+y^2}\): graph (a).`,
          ],
        },
      },
      {
        id: '76', label: 'Exercise 76', topic: 'Matching',
        instr: 'Match the equation (written in spherical coordinates) with its graph. Drag to rotate each graph.',
        statement: T`\[\rho=4\sec\phi\]`,
        figures: MATCH,
        parts: [{ answer: txt(['Graph (b)', 'Graph (c)', 'Graph (d)', 'Graph (f)']) }],
        solution: {
          steps: [
            T`Multiply by \(\cos\phi\): \(\rho\cos\phi=4\), and \(\rho\cos\phi=z\).`,
            T`So the surface is the horizontal plane \(z=4\): graph (b).`,
          ],
        },
      },
      {
        id: '81', label: 'Exercise 81', topic: 'Both systems',
        instr: 'Convert the rectangular equation to an equation in (a) cylindrical coordinates and (b) spherical coordinates.',
        statement: T`\[x^2+y^2+z^2-2z=0\]`,
        parts: [
          { label: '(a)', prompt: 'Cylindrical', answer: mcq([T`r^2+(z-1)^2=1`, T`r^2+(z-1)^2=2`, T`r^2+(z+1)^2=1`, T`r^2+z^2=1`]) },
          { label: '(b)', prompt: 'Spherical', answer: mcq([T`\rho=2\cos\phi`, T`\rho=2\sin\phi`, T`\rho=2`, T`\rho=2\sec\phi`]) },
        ],
        solution: {
          steps: [
            T`(a) \(x^2+y^2=r^2\): \(r^2+z^2-2z=0\). Completing the square: \(r^2+(z-1)^2=1\).`,
            T`(b) \(x^2+y^2+z^2=\rho^2\) and \(z=\rho\cos\phi\): \(\rho^2-2\rho\cos\phi=0\Rightarrow\rho=2\cos\phi\).`,
            T`It is the sphere of radius \(1\) centred at \((0,0,1)\), which touches the origin.`,
          ],
        },
      },
      {
        id: '88', label: 'Exercise 88', topic: 'Sketching a solid',
        instr: 'Sketch the solid that has the given description in cylindrical coordinates.',
        statement: T`\[-\frac{\pi}{2}\le\theta\le\frac{\pi}{2},\qquad0\le r\le3,\qquad0\le z\le r\cos\theta\]`,
        parts: [{ answer: txt([
          T`The wedge over the half-disk \(x^2+y^2\le9,\ x\ge0\), between the plane \(z=0\) and the plane \(z=x\)`,
          T`The half-cylinder \(x^2+y^2\le9,\ x\ge0\), between \(z=0\) and \(z=3\)`,
          T`The wedge over the half-disk \(x^2+y^2\le9,\ y\ge0\), between \(z=0\) and the plane \(z=y\)`,
          T`The solid under the cone \(z=\sqrt{x^2+y^2}\) over the half-disk \(x^2+y^2\le9,\ x\ge0\)`]) }],
        solution: {
          steps: [
            T`\(-\frac\pi2\le\theta\le\frac\pi2\) with \(0\le r\le3\) is the right half (\(x\ge0\)) of the disk of radius \(3\).`,
            T`\(r\cos\theta=x\), so \(0\le z\le x\): the solid lies between \(z=0\) and the slanted plane \(z=x\).`,
          ],
          figure: { box: [[0, 3.2], [-3.2, 3.2], [0, 3.2]], items: [
            S((u, v) => [u * cos(v), u * sin(v), u * cos(v)], [0, 3], [-PI / 2, PI / 2], { color: GREEN, color2: GREEN2 }),
            S((u, v) => [3 * cos(u), 3 * sin(u), v * 3 * cos(u)], [-PI / 2, PI / 2], [0, 1], { color: BLUE, color2: BLUE2, opacity: 0.55 })] },
        },
      },
      {
        id: '92', label: 'Exercise 92', topic: 'Sketching a solid',
        instr: 'Sketch the solid that has the given description in spherical coordinates.',
        statement: T`\[0\le\theta\le2\pi,\qquad\frac{\pi}{4}\le\phi\le\frac{\pi}{2},\qquad0\le\rho\le1\]`,
        parts: [{ answer: txt([
          T`The upper half of the unit ball with the cone \(z\ge\sqrt{x^2+y^2}\) removed (between the cone and the \(xy\)-plane)`,
          T`The "ice-cream cone" inside both the cone \(z=\sqrt{x^2+y^2}\) and the unit sphere`,
          T`The whole upper half of the unit ball`,
          T`The lower half of the unit ball with the cone \(z\le-\sqrt{x^2+y^2}\) removed`]) }],
        solution: {
          steps: [
            T`\(0\le\rho\le1\): inside the unit sphere. \(\phi\le\frac\pi2\): on or above the \(xy\)-plane.`,
            T`\(\phi\ge\frac\pi4\): on or below the cone \(\phi=\frac\pi4\), i.e. \(z\le\sqrt{x^2+y^2}\). So it is the upper half-ball with the ice-cream cone taken out.`,
          ],
          figure: { box: [[-1.1, 1.1], [-1.1, 1.1], [0, 1.1]], items: [
            S((u, v) => [sin(u) * cos(v), sin(u) * sin(v), cos(u)], [PI / 4, PI / 2], [0, TAU], { color: GREEN, color2: GREEN2, opacity: 0.85 }),
            S((u, v) => [u * sin(PI / 4) * cos(v), u * sin(PI / 4) * sin(v), u * cos(PI / 4)], [0, 1], [0, TAU], { color: BLUE, color2: BLUE2, opacity: 0.6 })] },
          figCaption: T`Green: the sphere \(\rho=1\) for \(\frac\pi4\le\phi\le\frac\pi2\). Blue: the cone \(\phi=\frac\pi4\) (the hole).`,
        },
      },
    ],
  };
})();

/* Section 13.7 — Tangent Planes and Normal Lines.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` re-checks the choices with the answer checkers on test.html:
   only choices[0] may pass. */
(function () {
  const T = String.raw;
  const { sqrt, cos, sin, PI } = Math;
  const TAU = 2 * PI;
  const deg = (r) => (r * 180) / PI;
  const B = (cx, cy, cz, r) => [[cx - r, cx + r], [cy - r, cy + r], [cz - r, cz + r]];
  const G = (f, o) => Object.assign({ type: 'graph', f }, o);
  const P = (fn, u, v, o) => Object.assign({ type: 'param', fn, u, v }, o);
  const PL = (coef, o) => Object.assign({ type: 'plane', coef }, o);
  const L = (p, d, o) => Object.assign({ type: 'line', p, d }, o);
  const PT = (p, label, o) => Object.assign({ type: 'point', p, label }, o);
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const SURF = '#2ba36b', SURF2 = '#9be3c0';

  window.M201.sections['13.7'] = {
    id: '13.7',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Tangent Planes and Normal Lines',
    ideas: [
      { t: 'The gradient is normal', b: T`For a surface \(F(x,y,z)=0\), the vector \(\nabla F(x_0,y_0,z_0)\) is perpendicular to the surface at that point.` },
      { t: 'Tangent plane', b: T`\(F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0\), all partials evaluated at the point.` },
      { t: 'Surfaces z = f(x, y)', b: T`Use \(F=f(x,y)-z\): the plane is \(z-z_0=f_x(x-x_0)+f_y(y-y_0)\).` },
      { t: 'Normal line', b: T`Through the point, in the direction of \(\nabla F\): \(\dfrac{x-x_0}{F_x}=\dfrac{y-y_0}{F_y}=\dfrac{z-z_0}{F_z}\).` },
      { t: 'Curve of intersection', b: T`The tangent line to the curve where \(F=0\) and \(G=0\) meet points along \(\nabla F\times\nabla G\).` },
      { t: 'Inclination and horizontal planes', b: T`Angle of inclination: \(\cos\theta=\dfrac{|\nabla F\cdot\mathbf k|}{\|\nabla F\|}\). The tangent plane is horizontal where \(f_x=f_y=0\).` },
    ],
    questions: [
      {
        id: '5', label: 'Exercise 5', topic: 'Describing a level surface',
        instr: T`Describe the level surface \(F(x,y,z)=0\).`,
        statement: T`\[F(x,y,z)=4x^2+9y^2-4z^2\]`,
        parts: [{ answer: mcq([
          T`An elliptic cone whose axis is the \(z\)-axis`,
          T`A hyperboloid of one sheet`,
          T`A hyperboloid of two sheets`,
          T`An elliptic paraboloid`], null, { text: true }) }],
        solution: {
          steps: [
            T`The level surface is \(4x^2+9y^2-4z^2=0\), i.e. \(4z^2=4x^2+9y^2\).`,
            T`Three squared terms and <b>no constant</b> ⇒ an elliptic cone. The term with the different sign, \(z^2\), gives its axis: the \(z\)-axis.`,
            T`Traces \(z=k\) are ellipses \(4x^2+9y^2=4k^2\); the vertex is the origin.`,
          ],
          figure: { box: B(0, 0, 0, 3), items: [P((s, t) => [s * cos(t), ((2 * s) / 3) * sin(t), s], [-3, 3], [0, TAU], { color: SURF, color2: SURF2 })] },
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'Tangent plane to z = f(x, y)',
        instr: T`Find an equation of the tangent plane to the surface at the given point.`,
        statement: T`\[z=x^2+y^2+3,\qquad (2,\,1,\,8)\]`,
        figure: { box: B(2, 1, 8, 3), items: [G((x, y) => x * x + y * y + 3, { color: SURF, color2: SURF2, opacity: 0.8 }), PT([2, 1, 8], '(2, 1, 8)')] },
        parts: [{ answer: mcq(['4x+2y-z=2', '4x+2y-z=8', '2x+y-z=-3', '4x+2y+z=18'], { type: 'plane', coef: [4, 2, -1, 2] }) }],
        solution: {
          steps: [
            T`For \(z=f(x,y)\): \(f_x=2x\) and \(f_y=2y\). At \((2,1)\): \(f_x=4\), \(f_y=2\).`,
            T`Tangent plane: \(z-8=4(x-2)+2(y-1)\).`,
            T`Simplify: \(z-8=4x+2y-10\), so \(4x+2y-z=2\).`,
          ],
          figure: { box: B(2, 1, 8, 3), items: [G((x, y) => x * x + y * y + 3, { color: SURF, color2: SURF2, opacity: 0.75 }), PL([4, 2, -1, 2], { color: '#e8833a', opacity: 0.5, name: 'Tangent plane' }), PT([2, 1, 8], '(2, 1, 8)')] },
        },
      },
      {
        id: '10', label: 'Exercise 10', topic: 'Tangent plane to z = g(x, y)',
        instr: T`Find an equation of the tangent plane to the surface at the given point.`,
        statement: T`\[g(x,y)=\arctan\frac{y}{x},\qquad (1,\,0,\,0)\]`,
        parts: [{ answer: mcq(['z=y', 'z=-y', 'z=x-1', 'z=x+y-1'], { type: 'plane', coef: [0, 1, -1, 0] }) }],
        solution: {
          steps: [
            T`\[g_x=\frac{1}{1+(y/x)^2}\cdot\left(-\frac{y}{x^2}\right)=\frac{-y}{x^2+y^2},\qquad g_y=\frac{1}{1+(y/x)^2}\cdot\frac1x=\frac{x}{x^2+y^2}\]`,
            T`At \((1,0)\): \(g_x=0\) and \(g_y=1\).`,
            T`Tangent plane: \(z-0=0(x-1)+1(y-0)\), i.e. \(z=y\) (or \(y-z=0\)).`,
          ],
        },
      },
      {
        id: '14', label: 'Exercise 14', topic: 'Tangent plane to z = f(x, y)',
        instr: T`Find an equation of the tangent plane to the surface at the given point.`,
        statement: T`\[f(x,y)=\sin x\cos y,\qquad \left(\frac{\pi}{3},\,\frac{\pi}{6},\,\frac34\right)\]`,
        parts: [{ answer: mcq([
          T`\sqrt{3}x-\sqrt{3}y-4z=\frac{\sqrt{3}\pi}{6}-3`,
          T`\sqrt{3}x+\sqrt{3}y-4z=\frac{\sqrt{3}\pi}{2}-3`,
          T`x-y-4z=\frac{\pi}{6}-3`,
          T`\sqrt{3}x-\sqrt{3}y-4z=0`], { type: 'plane', coef: [sqrt(3), -sqrt(3), -4, (sqrt(3) * PI) / 6 - 3] }) }],
        solution: {
          steps: [
            T`\(f_x=\cos x\cos y\) and \(f_y=-\sin x\sin y\).`,
            T`At \(\left(\tfrac{\pi}{3},\tfrac{\pi}{6}\right)\): \(f_x=\tfrac12\cdot\tfrac{\sqrt3}{2}=\tfrac{\sqrt3}{4}\) and \(f_y=-\tfrac{\sqrt3}{2}\cdot\tfrac12=-\tfrac{\sqrt3}{4}\).`,
            T`Tangent plane: \(z-\tfrac34=\tfrac{\sqrt3}{4}\left(x-\tfrac{\pi}{3}\right)-\tfrac{\sqrt3}{4}\left(y-\tfrac{\pi}{6}\right)\).`,
            T`Multiply by \(4\): \(4z-3=\sqrt3x-\sqrt3y-\tfrac{\sqrt3\pi}{3}+\tfrac{\sqrt3\pi}{6}\), so \[\sqrt3x-\sqrt3y-4z=\frac{\sqrt3\pi}{6}-3\]`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Tangent plane and normal line',
        instr: T`(a) Find an equation of the tangent plane to the surface at the given point and (b) find a set of symmetric equations for the normal line to the surface at the given point.`,
        statement: T`\[xyz=10,\qquad (1,\,2,\,5)\]`,
        parts: [
          { label: '(a)', prompt: 'Tangent plane', answer: mcq(['10x+5y+2z=30', '10x+5y+2z=10', '5x+2y+10z=59', 'x+2y+5z=30'], { type: 'plane', coef: [10, 5, 2, 30] }) },
          { label: '(b)', prompt: 'Normal line', answer: mcq([
            T`\frac{x-1}{10}=\frac{y-2}{5}=\frac{z-5}{2}`,
            T`\frac{x-10}{1}=\frac{y-5}{2}=\frac{z-2}{5}`,
            T`\frac{x-1}{1}=\frac{y-2}{2}=\frac{z-5}{5}`,
            T`\frac{x+1}{10}=\frac{y+2}{5}=\frac{z+5}{2}`], { type: 'symmetric', p: [1, 2, 5], d: [10, 5, 2] }) },
        ],
        solution: {
          steps: [
            T`Let \(F=xyz-10\). Then \(\nabla F=\langle yz,\ xz,\ xy\rangle\), and at \((1,2,5)\): \(\nabla F=\langle10,5,2\rangle\).`,
            T`(a) \(10(x-1)+5(y-2)+2(z-5)=0\), i.e. \(10x+5y+2z=30\).`,
            T`(b) The normal line goes through \((1,2,5)\) in the direction \(\langle10,5,2\rangle\): \[\frac{x-1}{10}=\frac{y-2}{5}=\frac{z-5}{2}\]`,
          ],
          figure: { box: B(1.5, 2, 4, 3), items: [G((x, y) => 10 / (x * y), { x: [0.4, 4.5], y: [0.4, 5], color: SURF, color2: SURF2, opacity: 0.75 }), PL([10, 5, 2, 30], { color: '#e8833a', opacity: 0.45 }), L([1, 2, 5], [10, 5, 2], { color: '#d6455d', name: 'Normal line' }), PT([1, 2, 5], '(1, 2, 5)')] },
        },
      },
      {
        id: '25', label: 'Exercise 25', topic: 'Tangent plane and normal line',
        instr: T`(a) Find an equation of the tangent plane to the surface at the given point and (b) find a set of symmetric equations for the normal line to the surface at the given point.`,
        statement: T`\[z=ye^{2xy},\qquad (0,\,2,\,2)\]`,
        parts: [
          { label: '(a)', prompt: 'Tangent plane', answer: mcq(['8x+y-z=0', '4x+y-z=0', '8x+y+z=4', '8x+2y-z=2'], { type: 'plane', coef: [8, 1, -1, 0] }) },
          { label: '(b)', prompt: 'Normal line', answer: mcq([
            T`\frac{x}{8}=\frac{y-2}{1}=\frac{z-2}{-1}`,
            T`\frac{x}{8}=\frac{y-2}{1}=\frac{z-2}{1}`,
            T`\frac{x}{4}=\frac{y-2}{1}=\frac{z-2}{-1}`,
            T`\frac{x-8}{1}=\frac{y-1}{2}=\frac{z+1}{2}`], { type: 'symmetric', p: [0, 2, 2], d: [8, 1, -1] }) },
        ],
        solution: {
          steps: [
            T`Let \(F=ye^{2xy}-z\). Then \(F_x=2y^2e^{2xy}\), \(F_y=e^{2xy}+2xye^{2xy}\), \(F_z=-1\).`,
            T`At \((0,2,2)\), \(e^{2xy}=1\): \(\nabla F=\langle8,\ 1,\ -1\rangle\).`,
            T`(a) \(8(x-0)+1(y-2)-1(z-2)=0\), i.e. \(8x+y-z=0\).`,
            T`(b) \[\frac{x}{8}=\frac{y-2}{1}=\frac{z-2}{-1}\]`,
          ],
        },
      },
      {
        id: '27', label: 'Exercise 27', topic: 'Tangent line to a curve of intersection',
        instr: T`Find a set of parametric equations for the tangent line to the curve of intersection of the surfaces at the given point.`,
        statement: T`\[x^2+y^2=2,\qquad z=x,\qquad (1,\,1,\,1)\]`,
        figure: { box: B(0, 0, 0, 2.2), items: [
          P((z, t) => [sqrt(2) * cos(t), sqrt(2) * sin(t), z], [-2.2, 2.2], [0, TAU], { color: SURF, color2: SURF2, opacity: 0.55 }),
          PL([1, 0, -1, 0], { color: '#e8833a', opacity: 0.4 }),
          PT([1, 1, 1], '(1, 1, 1)')] },
        parts: [{ answer: mcq([
          T`x=1+t,\ \ y=1-t,\ \ z=1+t`,
          T`x=1+t,\ \ y=1+t,\ \ z=1+t`,
          T`x=1+2t,\ \ y=1+2t,\ \ z=1`,
          T`x=1-t,\ \ y=1,\ \ z=1+t`], { type: 'line', p: [1, 1, 1], d: [1, -1, 1] }) }],
        solution: {
          steps: [
            T`Write the surfaces as \(F=x^2+y^2-2=0\) and \(G=x-z=0\).`,
            T`At \((1,1,1)\): \(\nabla F=\langle2x,2y,0\rangle=\langle2,2,0\rangle\) and \(\nabla G=\langle1,0,-1\rangle\).`,
            T`The tangent line is perpendicular to both normals: \[\nabla F\times\nabla G=\langle2(-1)-0,\ 0\cdot1-2(-1),\ 2\cdot0-2\cdot1\rangle=\langle-2,2,-2\rangle=-2\langle1,-1,1\rangle\]`,
            T`Line through \((1,1,1)\) with direction \(\langle1,-1,1\rangle\): \(x=1+t,\ y=1-t,\ z=1+t\).`,
          ],
          figure: { box: B(0, 0, 0, 2.2), items: [
            P((z, t) => [sqrt(2) * cos(t), sqrt(2) * sin(t), z], [-2.2, 2.2], [0, TAU], { color: SURF, color2: SURF2, opacity: 0.45 }),
            PL([1, 0, -1, 0], { color: '#e8833a', opacity: 0.35 }),
            { type: 'curve', fn: (t) => [sqrt(2) * cos(t), sqrt(2) * sin(t), sqrt(2) * cos(t)], t: [0, TAU], color: '#1d4ed8', name: 'Curve of intersection' },
            L([1, 1, 1], [1, -1, 1], { color: '#d6455d', name: 'Tangent line' }),
            PT([1, 1, 1], '(1, 1, 1)')] },
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Tangent line to a curve of intersection',
        instr: T`Find a set of parametric equations for the tangent line to the curve of intersection of the surfaces at the given point.`,
        statement: T`\[x^2+y^2+z^2=14,\qquad x-y-z=0,\qquad (3,\,1,\,2)\]`,
        parts: [{ answer: mcq([
          T`x=3+t,\ \ y=1+5t,\ \ z=2-4t`,
          T`x=3+t,\ \ y=1-5t,\ \ z=2+4t`,
          T`x=3+3t,\ \ y=1+t,\ \ z=2+2t`,
          T`x=3+t,\ \ y=1-t,\ \ z=2-t`], { type: 'line', p: [3, 1, 2], d: [1, 5, -4] }) }],
        solution: {
          steps: [
            T`\(F=x^2+y^2+z^2-14\): \(\nabla F=\langle2x,2y,2z\rangle=\langle6,2,4\rangle\), or use \(\langle3,1,2\rangle\).`,
            T`\(G=x-y-z\): \(\nabla G=\langle1,-1,-1\rangle\).`,
            T`Direction of the tangent line: \[\langle3,1,2\rangle\times\langle1,-1,-1\rangle=\langle1(-1)-2(-1),\ 2(1)-3(-1),\ 3(-1)-1(1)\rangle=\langle1,5,-4\rangle\]`,
            T`Through \((3,1,2)\): \(x=3+t,\ y=1+5t,\ z=2-4t\).`,
          ],
        },
      },
      {
        id: '35', label: 'Exercise 35', topic: 'Angle of inclination',
        instr: T`Find the angle of inclination \(\theta\) of the tangent plane to the surface at the given point.`,
        statement: T`\[x^2-y^2+z=0,\qquad (1,\,2,\,3)\]`,
        parts: [{ answer: mcq([
          T`\theta=\arccos\frac{1}{\sqrt{21}}\approx77.4^\circ`,
          T`\theta=\arcsin\frac{1}{\sqrt{21}}\approx12.6^\circ`,
          T`\theta=\arccos\frac{1}{\sqrt5}\approx63.4^\circ`,
          T`\theta=\arccos\frac{1}{\sqrt{17}}\approx76.0^\circ`], { type: 'number', unit: 'deg', value: deg(Math.acos(1 / sqrt(21))) }) }],
        solution: {
          steps: [
            T`\(F=x^2-y^2+z\): \(\nabla F=\langle2x,-2y,1\rangle\). At \((1,2,3)\): \(\nabla F=\langle2,-4,1\rangle\), with \(\|\nabla F\|=\sqrt{4+16+1}=\sqrt{21}\).`,
            T`\[\cos\theta=\frac{|\nabla F\cdot\mathbf k|}{\|\nabla F\|}=\frac{1}{\sqrt{21}}\]`,
            T`\(\theta=\arccos\dfrac{1}{\sqrt{21}}\approx77.4^\circ\).`,
          ],
        },
      },
      {
        id: '37', label: 'Exercise 37', topic: 'Horizontal tangent plane',
        instr: T`Find the point(s) on the surface at which the tangent plane is horizontal.`,
        statement: T`\[z=3-x^2-y^2+6y\]`,
        parts: [{ answer: mcq(['(0,\\,3,\\,12)', '(0,\\,-3,\\,-24)', '(0,\\,6,\\,3)', '(3,\\,0,\\,12)'], { type: 'point', value: [0, 3, 12] }) }],
        solution: {
          steps: [
            T`The tangent plane is horizontal where \(f_x=0\) and \(f_y=0\).`,
            T`\(f_x=-2x=0\Rightarrow x=0\). \(f_y=-2y+6=0\Rightarrow y=3\).`,
            T`\(z=3-0-9+18=12\). The point is \((0,3,12)\) — the top of this downward paraboloid.`,
          ],
          figure: { box: B(0, 3, 9, 4), items: [G((x, y) => 3 - x * x - y * y + 6 * y, { color: SURF, color2: SURF2, opacity: 0.8 }), PL([0, 0, 1, 12], { color: '#e8833a', opacity: 0.4, name: 'z = 12' }), PT([0, 3, 12], '(0, 3, 12)')] },
        },
      },
      {
        id: '40', label: 'Exercise 40', topic: 'Horizontal tangent plane',
        instr: T`Find the point(s) on the surface at which the tangent plane is horizontal.`,
        statement: T`\[z=4x^2+4xy-2y^2+8x-5y-4\]`,
        parts: [{ answer: mcq([
          T`\left(-\frac{1}{4},\,-\frac{3}{2},\,-\frac{5}{4}\right)`,
          T`\left(-\frac{1}{4},\,-\frac{3}{2},\,\frac{5}{4}\right)`,
          T`\left(-\frac{1}{4},\,\frac{3}{2},\,-\frac{77}{4}\right)`,
          T`\left(\frac{1}{4},\,-\frac{3}{2},\,-\frac{1}{4}\right)`], { type: 'point', value: [-0.25, -1.5, -1.25] }) }],
        solution: {
          steps: [
            T`\(f_x=8x+4y+8=0\) and \(f_y=4x-4y-5=0\).`,
            T`Add the equations: \(12x+3=0\Rightarrow x=-\tfrac14\). Then \(4\left(-\tfrac14\right)-4y-5=0\Rightarrow y=-\tfrac32\).`,
            T`\(z=4\cdot\tfrac{1}{16}+4\cdot\tfrac38-2\cdot\tfrac94-2+\tfrac{15}{2}-4=\tfrac14+\tfrac32-\tfrac92-2+\tfrac{15}{2}-4=-\tfrac54\).`,
            T`The point is \(\left(-\tfrac14,-\tfrac32,-\tfrac54\right)\).`,
          ],
        },
      },
      {
        id: '43', label: 'Exercise 43', topic: 'Tangent surfaces',
        instr: T`Show that the surfaces are tangent to each other at the given point by showing that the surfaces have the same tangent plane at this point.`,
        statement: T`\[x^2+2y^2+3z^2=3,\qquad x^2+y^2+z^2+6x-10y+14=0,\qquad (-1,\,1,\,0)\]`,
        parts: [{ prompt: T`The common tangent plane at \((-1,1,0)\) is…`, answer: mcq(['x-2y+3=0', 'x+2y-1=0', '2x-y+3=0', 'x-2y+3z+3=0'], { type: 'plane', coef: [1, -2, 0, -3] }) }],
        solution: {
          steps: [
            T`\(F=x^2+2y^2+3z^2-3\): \(\nabla F=\langle2x,4y,6z\rangle=\langle-2,4,0\rangle\) at \((-1,1,0)\).`,
            T`\(G=x^2+y^2+z^2+6x-10y+14\): \(\nabla G=\langle2x+6,\ 2y-10,\ 2z\rangle=\langle4,-8,0\rangle\).`,
            T`\(\nabla G=-2\nabla F\): the normals are parallel, and both surfaces contain the point, so they share one tangent plane.`,
            T`Using \(\langle-2,4,0\rangle\): \(-2(x+1)+4(y-1)=0\), i.e. \(x-2y+3=0\).`,
          ],
        },
      },
      {
        id: '46', label: 'Exercise 46', topic: 'Perpendicular tangent planes',
        instr: T`(a) Show that the surfaces intersect at the given point and (b) show that the surfaces have perpendicular tangent planes at this point.`,
        statement: T`\[x^2+y^2+z^2+2x-4y-4z-12=0,\qquad 4x^2+y^2+16z^2=24,\qquad (1,\,-2,\,1)\]`,
        parts: [
          { label: '(a)', prompt: T`The normal vectors at \((1,-2,1)\) are…`, answer: mcq([
            T`\nabla F=\langle4,-8,-2\rangle,\ \ \nabla G=\langle8,-4,32\rangle`,
            T`\nabla F=\langle2,-4,2\rangle,\ \ \nabla G=\langle8,-4,32\rangle`,
            T`\nabla F=\langle4,-8,-2\rangle,\ \ \nabla G=\langle8,-4,16\rangle`,
            T`\nabla F=\langle4,0,-2\rangle,\ \ \nabla G=\langle8,4,32\rangle`]) },
          { label: '(b)', prompt: T`\(\nabla F\cdot\nabla G\) at \((1,-2,1)\) equals…`, answer: mcq(['0', '64', '-32', '16'], { type: 'number', value: 0 }) },
        ],
        solution: {
          steps: [
            T`(a) Substitute \((1,-2,1)\): \(1+4+1+2+8-4-12=0\) ✓ and \(4+4+16=24\) ✓, so the point is on both surfaces.`,
            T`\(F=x^2+y^2+z^2+2x-4y-4z-12\): \(\nabla F=\langle2x+2,\ 2y-4,\ 2z-4\rangle=\langle4,-8,-2\rangle\).`,
            T`\(G=4x^2+y^2+16z^2-24\): \(\nabla G=\langle8x,\ 2y,\ 32z\rangle=\langle8,-4,32\rangle\).`,
            T`(b) \(\nabla F\cdot\nabla G=32+32-64=0\): the normals are perpendicular, so the tangent planes are perpendicular.`,
          ],
        },
      },
      {
        id: '49', label: 'Exercise 49', topic: 'Tangent plane parallel to a plane',
        instr: T`Find a point on the ellipsoid where the tangent plane is parallel to the given plane.`,
        statement: T`\[3x^2+y^2+3z^2=1,\qquad -12x+2y+6z=0\]`,
        parts: [{ answer: mcq([
          T`\left(-\frac12,\frac14,\frac14\right)\ \text{or}\ \left(\frac12,-\frac14,-\frac14\right)`,
          T`(-2,1,1)\ \text{or}\ (2,-1,-1)`,
          T`\left(-\frac{1}{4},\frac{1}{4},\frac{1}{4}\right)\ \text{or}\ \left(\frac{1}{4},-\frac{1}{4},-\frac{1}{4}\right)`,
          T`\left(-\frac12,\frac14,\frac14\right)\ \text{only}`]) }],
        solution: {
          steps: [
            T`The tangent plane is parallel to the given plane when the normals are parallel: \(\nabla F=\langle6x,2y,6z\rangle=\lambda\langle-12,2,6\rangle\).`,
            T`So \(x=-2\lambda\), \(y=\lambda\), \(z=\lambda\).`,
            T`Put these on the ellipsoid: \(3(4\lambda^2)+\lambda^2+3\lambda^2=16\lambda^2=1\Rightarrow\lambda=\pm\tfrac14\).`,
            T`Points: \(\left(-\tfrac12,\tfrac14,\tfrac14\right)\) and \(\left(\tfrac12,-\tfrac14,-\tfrac14\right)\) — either one answers the question.`,
          ],
        },
      },
      {
        id: '59', label: 'Exercise 59', topic: 'Tangent planes of a cone',
        instr: T`Show that any tangent plane to the cone passes through the origin.`,
        statement: T`\[z^2=a^2x^2+b^2y^2\]`,
        parts: [{ prompt: T`At a point \((x_0,y_0,z_0)\) of the cone, the tangent plane can be written as…`, answer: mcq([
          T`a^2x_0x+b^2y_0y-z_0z=0`,
          T`a^2x_0x+b^2y_0y-z_0z=1`,
          T`a^2x_0x+b^2y_0y+z_0z=0`,
          T`x_0x+y_0y-z_0z=0`]) }],
        solution: {
          steps: [
            T`Let \(F=a^2x^2+b^2y^2-z^2\). Then \(\nabla F=\langle2a^2x_0,\ 2b^2y_0,\ -2z_0\rangle\).`,
            T`Tangent plane: \(2a^2x_0(x-x_0)+2b^2y_0(y-y_0)-2z_0(z-z_0)=0\).`,
            T`Expand: \(a^2x_0x+b^2y_0y-z_0z=a^2x_0^2+b^2y_0^2-z_0^2=0\), because the point is on the cone.`,
            T`So the plane is \(a^2x_0x+b^2y_0y-z_0z=0\), and \((0,0,0)\) satisfies it: every tangent plane passes through the origin.`,
          ],
        },
      },
    ],
  };
})();

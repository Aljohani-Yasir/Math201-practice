/* Section 14.3 — Change of Variables: Polar Coordinates.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, cos, sin, atan2, hypot, PI } = Math;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const num = (value) => ({ type: 'number', value });
  const BLUE = '#3b6fe0', RED = '#d6455d', SURF = '#2ba36b', SURF2 = '#9be3c0';
  // polar helpers: th(x,y) in (-pi, pi], polar curve r = g(theta)
  const th = (x, y) => atan2(y, x);
  const P = (g) => (t) => [g(t) * cos(t), g(t) * sin(t)];
  const R2 = (box, inside, curves, extra) => ({ dim: 2, box, items: [{ type: 'region', inside, color: BLUE }]
    .concat((curves || []).map(([fn, t0, t1, name, color]) => ({ type: 'curve', fn, t: [t0, t1], color: color || BLUE, name }))).concat(extra || []) });

  window.M201.sections['14.3'] = {
    id: '14.3',
    chapter: 14,
    chapterTitle: 'Multiple Integration',
    title: 'Change of Variables: Polar Coordinates',
    ideas: [
      { t: 'Do not forget the r', b: T`\(x=r\cos\theta,\ y=r\sin\theta,\ x^2+y^2=r^2\), and \(dA=r\,dr\,d\theta\).` },
      { t: 'When to switch', b: T`Disks, sectors, rings and any integrand built from \(x^2+y^2\) are much easier in polar coordinates.` },
      { t: 'Reading the region', b: T`For each \(\theta\), \(r\) runs from the inner curve to the outer curve; the \(\theta\)-limits are constants that sweep the region once.` },
      { t: 'Area', b: T`\(A=\displaystyle\int_\alpha^\beta\!\int_{g_1(\theta)}^{g_2(\theta)}r\,dr\,d\theta=\frac12\int_\alpha^\beta\left(g_2^2-g_1^2\right)d\theta\). Intersections of two polar curves give the \(\theta\)-limits.` },
    ],
    questions: [
      {
        id: '6', label: 'Exercise 6', topic: 'Describing a region',
        instr: 'Use polar coordinates to describe the region shown.',
        statement: T`The disk bounded by the circle through the origin with centre \((0,2)\) and radius \(2\).`,
        figure: R2([[-4.5, 4.5], [-2.5, 6.5]], (x, y) => x * x + (y - 2) ** 2 <= 4, [[P((t) => 4 * sin(t)), 0, PI]]),
        parts: [{ answer: mcq([
          T`\{(r,\theta):\ 0\le r\le 4\sin\theta,\ 0\le\theta\le\pi\}`,
          T`\{(r,\theta):\ 0\le r\le 2\sin\theta,\ 0\le\theta\le\pi\}`,
          T`\{(r,\theta):\ 0\le r\le 4\cos\theta,\ -\tfrac{\pi}{2}\le\theta\le\tfrac{\pi}{2}\}`,
          T`\{(r,\theta):\ 0\le r\le 2,\ 0\le\theta\le 2\pi\}`]) }],
        solution: {
          steps: [
            T`The circle is \(x^2+(y-2)^2=4\), i.e. \(x^2+y^2=4y\).`,
            T`In polar form: \(r^2=4r\sin\theta\Rightarrow r=4\sin\theta\). It is traced once for \(0\le\theta\le\pi\).`,
            T`\(R=\{(r,\theta):\ 0\le r\le4\sin\theta,\ 0\le\theta\le\pi\}\).`,
          ],
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'Describing a region',
        instr: 'Use polar coordinates to describe the region shown.',
        statement: T`The quarter ring in the first quadrant between the circles of radius \(4\) and \(8\) centred at the origin.`,
        figure: R2([[-1, 9], [-1, 9]], (x, y) => x >= 0 && y >= 0 && hypot(x, y) >= 4 && hypot(x, y) <= 8, [[P(() => 4), 0, PI / 2], [P(() => 8), 0, PI / 2]]),
        parts: [{ answer: mcq([
          T`\{(r,\theta):\ 4\le r\le 8,\ 0\le\theta\le\tfrac{\pi}{2}\}`,
          T`\{(r,\theta):\ 0\le r\le 8,\ 0\le\theta\le\tfrac{\pi}{2}\}`,
          T`\{(r,\theta):\ 4\le r\le 8,\ 0\le\theta\le\pi\}`,
          T`\{(r,\theta):\ 0\le r\le 4,\ 0\le\theta\le\tfrac{\pi}{2}\}`]) }],
        solution: {
          steps: [
            T`Every point is between the circles \(r=4\) and \(r=8\), and in the first quadrant, \(0\le\theta\le\tfrac\pi2\).`,
            T`\(R=\{(r,\theta):\ 4\le r\le8,\ 0\le\theta\le\tfrac\pi2\}\).`,
          ],
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Polar double integral',
        instr: T`Evaluate the double integral \(\iint_R f(r,\theta)\,dA\) and sketch the region \(R\).`,
        statement: T`\[\int_0^\pi\!\int_0^{2\cos\theta}r\,dr\,d\theta\]`,
        parts: [{ answer: mcq([T`\pi`, T`2\pi`, T`\frac{\pi}{2}`, T`4\pi`], num(PI)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{2\cos\theta}r\,dr=2\cos^2\theta\).`,
            T`Outer: \(\displaystyle\int_0^\pi2\cos^2\theta\,d\theta=\int_0^\pi(1+\cos2\theta)\,d\theta=\pi\).`,
            T`It is the area of the disk \(r=2\cos\theta\) — radius \(1\), centred at \((1,0)\) — and indeed \(\pi\cdot1^2=\pi\).`,
          ],
          figure: R2([[-0.6, 2.6], [-1.3, 1.3]], (x, y) => (x - 1) ** 2 + y * y <= 1, [[P((t) => 2 * cos(t)), 0, PI, 'r = 2cos θ']]),
        },
      },
      {
        id: '16', label: 'Exercise 16', topic: 'Polar double integral',
        instr: T`Evaluate the double integral \(\iint_R f(r,\theta)\,dA\) and sketch the region \(R\).`,
        statement: T`\[\int_0^{\pi/2}\!\int_0^{1-\cos\theta}(\sin\theta)\,r\,dr\,d\theta\]`,
        parts: [{ answer: mcq([T`\frac{1}{6}`, T`\frac{1}{3}`, T`\frac{1}{2}`, T`\frac{1}{8}`], num(1 / 6)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{1-\cos\theta}r\,dr=\frac{(1-\cos\theta)^2}{2}\).`,
            T`Outer: \(\displaystyle\frac12\int_0^{\pi/2}(1-\cos\theta)^2\sin\theta\,d\theta\). Let \(u=1-\cos\theta\), \(du=\sin\theta\,d\theta\), \(u:0\to1\).`,
            T`\(\displaystyle\frac12\int_0^1u^2\,du=\frac16\).`,
          ],
          figure: R2([[-0.3, 0.6], [-0.2, 1.3]], (x, y) => x >= 0 && y >= 0 && hypot(x, y) <= 1 - cos(th(x, y)), [[P((t) => 1 - cos(t)), 0, PI / 2, 'r = 1 − cos θ']]),
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Convert to polar',
        instr: 'Evaluate the iterated integral by converting to polar coordinates.',
        statement: T`\[\int_0^3\!\int_0^{\sqrt{9-y^2}}y\,dx\,dy\]`,
        parts: [{ answer: mcq([T`9`, T`27`, T`\frac{9\pi}{4}`, T`3`], num(9)) }],
        solution: {
          steps: [
            T`The region is the quarter disk of radius \(3\) in the first quadrant: \(0\le r\le3\), \(0\le\theta\le\tfrac\pi2\).`,
            T`\(\displaystyle\int_0^{\pi/2}\!\int_0^3(r\sin\theta)\,r\,dr\,d\theta=\left(\int_0^{\pi/2}\sin\theta\,d\theta\right)\left(\int_0^3r^2\,dr\right)=1\cdot9=9\).`,
          ],
        },
      },
      {
        id: '21', label: 'Exercise 21', topic: 'Convert to polar',
        instr: 'Evaluate the iterated integral by converting to polar coordinates.',
        statement: T`\[\int_0^1\!\int_0^{\sqrt{1-x^2}}(x^2+y^2)^{3/2}\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{\pi}{10}`, T`\frac{\pi}{8}`, T`\frac{\pi}{5}`, T`\frac{\pi}{6}`], num(PI / 10)) }],
        solution: {
          steps: [
            T`Quarter unit disk: \(0\le r\le1\), \(0\le\theta\le\tfrac\pi2\), and \((x^2+y^2)^{3/2}=r^3\).`,
            T`\(\displaystyle\int_0^{\pi/2}\!\int_0^1r^3\cdot r\,dr\,d\theta=\frac\pi2\cdot\frac15=\frac{\pi}{10}\).`,
            T`(Forgetting the extra \(r\) in \(dA\) gives the wrong answer \(\tfrac\pi8\).)`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Convert to polar',
        instr: 'Evaluate the iterated integral by converting to polar coordinates.',
        statement: T`\[\int_0^2\!\int_0^{\sqrt{2x-x^2}}xy\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{2}{3}`, T`\frac{1}{3}`, T`\frac{4}{3}`, T`\frac{\pi}{4}`], num(2 / 3)) }],
        solution: {
          steps: [
            T`\(y=\sqrt{2x-x^2}\) is the upper half of \((x-1)^2+y^2=1\), i.e. \(r=2\cos\theta\). So \(0\le r\le2\cos\theta\), \(0\le\theta\le\tfrac\pi2\).`,
            T`\(\displaystyle\int_0^{\pi/2}\!\int_0^{2\cos\theta}r^3\cos\theta\sin\theta\,dr\,d\theta=\int_0^{\pi/2}4\cos^5\theta\sin\theta\,d\theta\).`,
            T`\(=4\Big[-\tfrac{\cos^6\theta}{6}\Big]_0^{\pi/2}=\tfrac46=\tfrac23\).`,
          ],
          figure: R2([[-0.3, 2.3], [-0.3, 1.3]], (x, y) => y >= 0 && (x - 1) ** 2 + y * y <= 1, [[P((t) => 2 * cos(t)), 0, PI / 2, 'r = 2cos θ']]),
        },
      },
      {
        id: '25', label: 'Exercise 25', topic: 'Convert to polar',
        instr: 'Evaluate the iterated integral by converting to polar coordinates.',
        statement: T`\[\int_{-1}^{1}\!\int_0^{\sqrt{1-x^2}}\cos(x^2+y^2)\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{\pi}{2}\sin 1`, T`\pi\sin 1`, T`\frac{\pi}{4}\sin 1`, T`\frac{\pi}{2}(1-\cos 1)`], num((PI / 2) * sin(1))) }],
        solution: {
          steps: [
            T`Upper half of the unit disk: \(0\le r\le1\), \(0\le\theta\le\pi\).`,
            T`\(\displaystyle\int_0^\pi\!\int_0^1\cos(r^2)\,r\,dr\,d\theta=\pi\Big[\tfrac12\sin r^2\Big]_0^1=\frac\pi2\sin1\approx1.32\).`,
          ],
        },
      },
      {
        id: '27', label: 'Exercise 27', topic: 'Two integrals into one',
        instr: 'Write the sum of the two iterated integrals as a single iterated integral by converting to polar coordinates. Evaluate the resulting iterated integral.',
        statement: T`\[\int_0^2\!\int_0^x\sqrt{x^2+y^2}\,dy\,dx+\int_2^{2\sqrt{2}}\!\int_0^{\sqrt{8-x^2}}\sqrt{x^2+y^2}\,dy\,dx\]`,
        parts: [
          { label: '(a)', prompt: 'Single polar integral', answer: mcq([
            T`\int_0^{\pi/4}\!\int_0^{2\sqrt{2}}r^2\,dr\,d\theta`,
            T`\int_0^{\pi/4}\!\int_0^{2\sqrt{2}}r\,dr\,d\theta`,
            T`\int_0^{\pi/2}\!\int_0^{2\sqrt{2}}r^2\,dr\,d\theta`,
            T`\int_0^{\pi/4}\!\int_0^{2}r^2\,dr\,d\theta`]) },
          { label: '(b)', prompt: 'Value', answer: mcq([T`\frac{4\sqrt{2}\pi}{3}`, T`\frac{8\sqrt{2}\pi}{3}`, T`\frac{2\sqrt{2}\pi}{3}`, T`\frac{16\sqrt{2}\pi}{3}`], num((4 * sqrt(2) * PI) / 3)) },
        ],
        solution: {
          steps: [
            T`The first piece is the triangle under \(y=x\) for \(0\le x\le2\); the second is under the circle \(x^2+y^2=8\) for \(2\le x\le2\sqrt2\). Together: the sector \(0\le\theta\le\tfrac\pi4\), \(0\le r\le2\sqrt2\).`,
            T`\(\sqrt{x^2+y^2}=r\), so the integrand becomes \(r\cdot r=r^2\): \(\displaystyle\int_0^{\pi/4}\!\int_0^{2\sqrt2}r^2\,dr\,d\theta\).`,
            T`\(=\dfrac\pi4\cdot\dfrac{(2\sqrt2)^3}{3}=\dfrac\pi4\cdot\dfrac{16\sqrt2}{3}=\dfrac{4\sqrt2\,\pi}{3}\approx5.92\).`,
          ],
          figure: R2([[-0.3, 3.2], [-0.3, 2.4]], (x, y) => y >= 0 && y <= x && x * x + y * y <= 8, [[(t) => [t, t], 0, 2], [P(() => 2 * sqrt(2)), 0, PI / 4, 'x² + y² = 8']]),
        },
      },
      {
        id: '30', label: 'Exercise 30', topic: 'Polar set-up',
        instr: T`Use polar coordinates to set up and evaluate the double integral \(\iint_R f(x,y)\,dA\).`,
        statement: T`\[f(x,y)=e^{-(x^2+y^2)/2},\qquad R:\ x^2+y^2\le25,\ x\ge0\]`,
        parts: [{ answer: mcq([T`\pi(1-e^{-25/2})`, T`2\pi(1-e^{-25/2})`, T`\pi(1-e^{-5/2})`, T`\frac{\pi}{2}(1-e^{-25/2})`], num(PI * (1 - Math.exp(-12.5)))) }],
        solution: {
          steps: [
            T`The right half-disk: \(0\le r\le5\), \(-\tfrac\pi2\le\theta\le\tfrac\pi2\).`,
            T`\(\displaystyle\int_{-\pi/2}^{\pi/2}\!\int_0^5e^{-r^2/2}\,r\,dr\,d\theta=\pi\Big[-e^{-r^2/2}\Big]_0^5=\pi\left(1-e^{-25/2}\right)\approx3.1416\).`,
          ],
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Polar set-up',
        instr: T`Use polar coordinates to set up and evaluate the double integral \(\iint_R f(x,y)\,dA\).`,
        statement: T`\[f(x,y)=\arctan\frac{y}{x},\qquad R:\ x^2+y^2\ge1,\ x^2+y^2\le4,\ 0\le y\le x\]`,
        figure: R2([[-0.3, 2.3], [-0.3, 1.8]], (x, y) => y >= 0 && y <= x && hypot(x, y) >= 1 && hypot(x, y) <= 2, [[P(() => 1), 0, PI / 4], [P(() => 2), 0, PI / 4], [(t) => [t, t], 0, 1.6, 'y = x']]),
        parts: [{ answer: mcq([T`\frac{3\pi^2}{64}`, T`\frac{3\pi^2}{32}`, T`\frac{\pi^2}{64}`, T`\frac{3\pi}{16}`], num((3 * PI * PI) / 64)) }],
        solution: {
          steps: [
            T`In the first quadrant \(\arctan\frac yx=\theta\). The region is \(1\le r\le2\), \(0\le\theta\le\tfrac\pi4\).`,
            T`\(\displaystyle\int_0^{\pi/4}\!\int_1^2\theta\,r\,dr\,d\theta=\left(\int_0^{\pi/4}\theta\,d\theta\right)\left(\int_1^2r\,dr\right)=\frac{\pi^2}{32}\cdot\frac32=\frac{3\pi^2}{64}\).`,
          ],
        },
      },
      {
        id: '35', label: 'Exercise 35', topic: 'Volume',
        instr: 'Use a double integral in polar coordinates to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`\[z=\sqrt{x^2+y^2},\qquad z=0,\qquad x^2+y^2=25\]`,
        figure: { box: [[-5.5, 5.5], [-5.5, 5.5], [0, 5.5]], items: [
          { type: 'param', fn: (u, v) => [u * cos(v), u * sin(v), u], u: [0, 5], v: [0, 2 * PI], color: SURF, color2: SURF2 },
          { type: 'param', fn: (u, v) => [5 * cos(v), 5 * sin(v), u], u: [0, 5], v: [0, 2 * PI], color: '#9aa7bd', opacity: 0.3 }] },
        parts: [{ answer: mcq([T`\frac{250\pi}{3}`, T`\frac{125\pi}{3}`, T`\frac{500\pi}{3}`, T`50\pi`], num((250 * PI) / 3)) }],
        solution: {
          steps: [
            T`The solid lies under the cone \(z=r\), over the disk \(0\le r\le5\), \(0\le\theta\le2\pi\).`,
            T`\(\displaystyle V=\int_0^{2\pi}\!\int_0^5r\cdot r\,dr\,d\theta=2\pi\cdot\frac{125}{3}=\frac{250\pi}{3}\).`,
            T`(Check: cylinder \(\pi\cdot25\cdot5\) minus the cone \(\tfrac13\pi\cdot25\cdot5\) gives \(\tfrac{250\pi}{3}\).)`,
          ],
        },
      },
      {
        id: '38', label: 'Exercise 38', topic: 'Volume',
        instr: 'Use a double integral in polar coordinates to find the volume of the solid bounded by the graphs of the equations.',
        statement: T`Inside the hemisphere \(z=\sqrt{16-x^2-y^2}\) and outside the cylinder \(x^2+y^2=1\).`,
        figure: { box: [[-4.3, 4.3], [-4.3, 4.3], [0, 4.3]], items: [
          { type: 'param', fn: (u, v) => [u * cos(v), u * sin(v), sqrt(Math.max(0, 16 - u * u))], u: [1, 4], v: [0, 2 * PI], color: SURF, color2: SURF2, opacity: 0.8 },
          { type: 'param', fn: (u, v) => [cos(v), sin(v), u], u: [0, sqrt(15)], v: [0, 2 * PI], color: RED, opacity: 0.6 }] },
        parts: [{ answer: mcq([T`10\sqrt{15}\pi`, T`5\sqrt{15}\pi`, T`\frac{128\pi}{3}`, T`15\sqrt{15}\pi`], num(10 * sqrt(15) * PI)) }],
        solution: {
          steps: [
            T`Over the ring \(1\le r\le4\), \(0\le\theta\le2\pi\), the height is \(\sqrt{16-r^2}\).`,
            T`\(\displaystyle V=\int_0^{2\pi}\!\int_1^4\sqrt{16-r^2}\,r\,dr\,d\theta=2\pi\Big[-\tfrac13(16-r^2)^{3/2}\Big]_1^4=2\pi\cdot\tfrac13\cdot15^{3/2}\).`,
            T`\(15^{3/2}=15\sqrt{15}\), so \(V=10\sqrt{15}\,\pi\approx121.7\). (The whole hemisphere is \(\tfrac{128\pi}{3}\approx134\).)`,
          ],
        },
      },
      {
        id: '43', label: 'Exercise 43', topic: 'Area in polar',
        instr: 'Use a double integral to find the area of the shaded region.',
        statement: T`The region inside the cardioid \(r=1+\cos\theta\).`,
        figure: R2([[-0.7, 2.3], [-1.5, 1.5]], (x, y) => hypot(x, y) <= 1 + cos(th(x, y)), [[P((t) => 1 + cos(t)), 0, 2 * PI, 'r = 1 + cos θ']]),
        parts: [{ answer: mcq([T`\frac{3\pi}{2}`, T`\frac{3\pi}{4}`, T`\pi`, T`3\pi`], num(1.5 * PI)) }],
        solution: {
          steps: [
            T`\(\displaystyle A=\int_0^{2\pi}\!\int_0^{1+\cos\theta}r\,dr\,d\theta=\frac12\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)\,d\theta\).`,
            T`Over a full period \(\int\cos\theta=0\) and \(\int\cos^2\theta=\pi\): \(A=\tfrac12(2\pi+0+\pi)=\tfrac{3\pi}{2}\).`,
          ],
        },
      },
      {
        id: '45', label: 'Exercise 45', topic: 'Area in polar',
        instr: 'Use a double integral to find the area of the shaded region.',
        statement: T`The region inside the three-leaved rose \(r=2\sin3\theta\).`,
        figure: R2([[-2.2, 2.2], [-2.2, 1.6]], (x, y) => hypot(x, y) <= 2 * sin(3 * th(x, y)), [[P((t) => 2 * sin(3 * t)), 0, PI, 'r = 2sin 3θ']]),
        parts: [{ answer: mcq([T`\pi`, T`\frac{\pi}{3}`, T`2\pi`, T`\frac{\pi}{2}`], num(PI)) }],
        solution: {
          steps: [
            T`One petal is traced for \(0\le\theta\le\tfrac\pi3\). Its area: \(\displaystyle\int_0^{\pi/3}\!\int_0^{2\sin3\theta}r\,dr\,d\theta=\int_0^{\pi/3}2\sin^23\theta\,d\theta=\frac\pi3\).`,
            T`Three equal petals: \(A=3\cdot\tfrac\pi3=\pi\).`,
            T`(Integrating over \(0\le\theta\le2\pi\) would count every petal twice and give \(2\pi\).)`,
          ],
        },
      },
      {
        id: '47', label: 'Exercise 47', topic: 'Area between polar curves',
        instr: 'Sketch a graph of the region bounded by the graphs of the equations. Then use a double integral to find the area of the region.',
        statement: T`Inside the circle \(r=2\cos\theta\) and outside the circle \(r=1\).`,
        parts: [{ answer: mcq([T`\frac{\pi}{3}+\frac{\sqrt{3}}{2}`, T`\frac{2\pi}{3}+\frac{\sqrt{3}}{2}`, T`\frac{\pi}{3}-\frac{\sqrt{3}}{2}`, T`\frac{\pi}{6}+\frac{\sqrt{3}}{4}`], num(PI / 3 + sqrt(3) / 2)) }],
        solution: {
          steps: [
            T`The circles meet where \(2\cos\theta=1\): \(\theta=\pm\tfrac\pi3\). Between them, \(r\) runs from \(1\) to \(2\cos\theta\).`,
            T`\(\displaystyle A=\int_{-\pi/3}^{\pi/3}\!\int_1^{2\cos\theta}r\,dr\,d\theta=\int_0^{\pi/3}(4\cos^2\theta-1)\,d\theta=\int_0^{\pi/3}(1+2\cos2\theta)\,d\theta\).`,
            T`\(=\Big[\theta+\sin2\theta\Big]_0^{\pi/3}=\dfrac\pi3+\dfrac{\sqrt3}{2}\approx1.91\).`,
          ],
          figure: R2([[-1.3, 2.3], [-1.3, 1.3]], (x, y) => x * x + y * y <= 2 * x && x * x + y * y >= 1, [[P((t) => 2 * cos(t)), 0, PI, 'r = 2cos θ'], [P(() => 1), 0, 2 * PI, 'r = 1', RED]]),
        },
      },
      {
        id: '50', label: 'Exercise 50', topic: 'Area between polar curves',
        instr: 'Sketch a graph of the region bounded by the graphs of the equations. Then use a double integral to find the area of the region.',
        statement: T`Inside the cardioid \(r=1+\cos\theta\) and outside the circle \(r=3\cos\theta\).`,
        parts: [{ answer: mcq([T`\frac{\pi}{4}`, T`\pi`, T`\frac{5\pi}{4}`, T`\frac{\pi}{2}`], num(PI / 4)) }],
        solution: {
          steps: [
            T`The curves meet where \(1+\cos\theta=3\cos\theta\): \(\cos\theta=\tfrac12\), \(\theta=\pm\tfrac\pi3\). For \(|\theta|<\tfrac\pi3\) the cardioid is inside the circle, so that part contributes nothing.`,
            T`Use symmetry (upper half, times 2). For \(\tfrac\pi3\le\theta\le\tfrac\pi2\): \(r\) from \(3\cos\theta\) to \(1+\cos\theta\). For \(\tfrac\pi2\le\theta\le\pi\) (circle not there): \(r\) from \(0\) to \(1+\cos\theta\). \[A=\int_{\pi/3}^{\pi/2}\!\left[(1+\cos\theta)^2-9\cos^2\theta\right]d\theta+\int_{\pi/2}^{\pi}(1+\cos\theta)^2\,d\theta\]`,
            T`The first integral is \(2-\tfrac\pi2\), the second is \(\tfrac{3\pi}{4}-2\). So \(A=\dfrac\pi4\).`,
            T`Check: cardioid \(\tfrac{3\pi}{2}\) minus the overlap \(\tfrac{5\pi}{4}\) (circle \(\tfrac{9\pi}{4}\) minus Exercise 49's \(\pi\)) gives \(\tfrac\pi4\).`,
          ],
          figure: R2([[-0.6, 3.3], [-1.6, 1.6]], (x, y) => hypot(x, y) <= 1 + cos(th(x, y)) && x * x + y * y > 3 * x, [[P((t) => 1 + cos(t)), 0, 2 * PI, 'r = 1 + cos θ'], [P((t) => 3 * cos(t)), 0, PI, 'r = 3cos θ', RED]]),
        },
      },
    ],
  };
})();

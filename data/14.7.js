/* Section 14.7 — Triple Integrals in Other Coordinates.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, cos, sin, PI } = Math;
  const TAU = 2 * PI;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const num = (value) => ({ type: 'number', value });
  const GREEN = '#2ba36b', GREEN2 = '#9be3c0', BLUE = '#3b6fe0', BLUE2 = '#a9c1f5', RED = '#d6455d';
  const S = (fn, u, v, o) => Object.assign({ type: 'param', fn, u, v }, o);
  // sphere of radius a, polar angle range [p0, p1]
  const sphere = (a, p0, p1, o) => S((u, v) => [a * sin(u) * cos(v), a * sin(u) * sin(v), a * cos(u)], [p0, p1], [0, TAU], o);

  window.M201.sections['14.7'] = {
    id: '14.7',
    chapter: 14,
    chapterTitle: 'Multiple Integration',
    title: 'Triple Integrals in Other Coordinates',
    ideas: [
      { t: 'Cylindrical', b: T`\(dV=r\,dz\,dr\,d\theta\). Use it when the solid has a circular shadow or the integrand involves \(x^2+y^2\).` },
      { t: 'Spherical', b: T`\(dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\). Use it for balls, cones \(\phi=c\) and integrands with \(x^2+y^2+z^2\).` },
      { t: 'Useful translations', b: T`Cone \(z=\sqrt{x^2+y^2}\): \(z=r\), or \(\phi=\frac\pi4\). Sphere \(x^2+y^2+z^2=a^2\): \(r^2+z^2=a^2\), or \(\rho=a\). Sphere \(x^2+y^2+z^2=z\): \(\rho=\cos\phi\).` },
      { t: 'Odd integrands', b: T`If the solid is symmetric about a plane and the integrand changes sign across it (like \(x\) or \(\cos\theta\)), the integral is \(0\).` },
    ],
    questions: [
      {
        id: '7', label: 'Exercise 7', topic: 'Spherical iterated integral',
        instr: 'Evaluate the triple iterated integral.',
        statement: T`\[\int_0^{2\pi}\!\int_0^{\pi/2}\!\int_0^{\sin\phi}\rho\cos\phi\,d\rho\,d\phi\,d\theta\]`,
        parts: [{ answer: mcq([T`\frac{\pi}{3}`, T`\frac{2\pi}{3}`, T`\frac{\pi}{6}`, T`\frac{4\pi}{3}`], num(PI / 3)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{\sin\phi}\rho\cos\phi\,d\rho=\frac{\sin^2\phi\cos\phi}{2}\).`,
            T`Middle: \(\displaystyle\int_0^{\pi/2}\frac{\sin^2\phi\cos\phi}{2}\,d\phi=\Big[\frac{\sin^3\phi}{6}\Big]_0^{\pi/2}=\frac16\).`,
            T`Outer: \(2\pi\cdot\frac16=\frac\pi3\).`,
          ],
        },
      },
      {
        id: '8', label: 'Exercise 8', topic: 'Spherical iterated integral',
        instr: 'Evaluate the triple iterated integral.',
        statement: T`\[\int_0^{\pi/4}\!\int_0^{\pi/4}\!\int_0^{\cos\theta}\rho^2\sin\phi\cos\phi\,d\rho\,d\theta\,d\phi\]`,
        parts: [{ answer: mcq([T`\frac{5\sqrt{2}}{144}`, T`\frac{5\sqrt{2}}{36}`, T`\frac{5\sqrt{2}}{72}`, T`\frac{\sqrt{2}}{48}`], num((5 * sqrt(2)) / 144)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{\cos\theta}\rho^2\,d\rho=\frac{\cos^3\theta}{3}\), times \(\sin\phi\cos\phi\).`,
            T`Middle: \(\displaystyle\int_0^{\pi/4}\cos^3\theta\,d\theta=\Big[\sin\theta-\frac{\sin^3\theta}{3}\Big]_0^{\pi/4}=\frac{\sqrt2}{2}-\frac{\sqrt2}{12}=\frac{5\sqrt2}{12}\).`,
            T`Outer: \(\displaystyle\frac13\cdot\frac{5\sqrt2}{12}\int_0^{\pi/4}\sin\phi\cos\phi\,d\phi=\frac{5\sqrt2}{36}\cdot\frac14=\frac{5\sqrt2}{144}\approx0.049\).`,
          ],
        },
      },
      {
        id: '12', label: 'Exercise 12', topic: 'Volume, cylindrical',
        instr: 'Sketch the solid region whose volume is given by the iterated integral and evaluate the iterated integral.',
        statement: T`\[\int_0^{2\pi}\!\int_0^{2\sqrt{2}}\!\int_{r^2-2}^{6}r\,dz\,dr\,d\theta\]`,
        parts: [{ answer: mcq([T`32\pi`, T`16\pi`, T`64\pi`, T`24\pi`], num(32 * PI)) }],
        solution: {
          steps: [
            T`The solid lies between the paraboloid \(z=r^2-2\) and the plane \(z=6\), which meet where \(r^2=8\), i.e. \(r=2\sqrt2\).`,
            T`Inner: \(\displaystyle\int_{r^2-2}^{6}r\,dz=(8-r^2)\,r\).`,
            T`\(\displaystyle\int_0^{2\sqrt2}(8r-r^3)\,dr=\Big[4r^2-\frac{r^4}{4}\Big]_0^{2\sqrt2}=32-16=16\); times \(2\pi\): \(32\pi\).`,
          ],
          figure: { box: [[-3, 3], [-3, 3], [-2.2, 6.3]], items: [
            S((u, v) => [u * cos(v), u * sin(v), u * u - 2], [0, 2 * sqrt(2)], [0, TAU], { color: GREEN, color2: GREEN2 }),
            S((u, v) => [u * cos(v), u * sin(v), 6], [0, 2 * sqrt(2)], [0, TAU], { color: BLUE, color2: BLUE2, opacity: 0.45, n: 24 })] },
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Volume, cylindrical',
        instr: 'Use cylindrical coordinates to find the volume of the solid.',
        statement: T`The solid inside both \(x^2+y^2+z^2=36\) and \((x-3)^2+y^2=9\).`,
        figure: { box: [[-6.3, 6.3], [-6.3, 6.3], [-6.3, 6.3]], items: [
          sphere(6, 0, PI, { color: BLUE, color2: BLUE2, opacity: 0.25 }),
          S((u, v) => { const x = 3 + 3 * cos(v), y = 3 * sin(v), h = sqrt(Math.max(0, 36 - x * x - y * y)); return [x, y, h * u]; }, [-1, 1], [0, TAU], { color: GREEN, color2: GREEN2, n: 60 })] },
        parts: [{ answer: mcq([T`48(3\pi-4)`, T`144\pi`, T`48(3\pi-2)`, T`24(3\pi-4)`], num(48 * (3 * PI - 4))) }],
        solution: {
          steps: [
            T`The cylinder is \(r=6\cos\theta\), \(-\frac\pi2\le\theta\le\frac\pi2\). Inside it, \(z\) runs between \(\pm\sqrt{36-r^2}\).`,
            T`\(\displaystyle V=\int_{-\pi/2}^{\pi/2}\!\int_0^{6\cos\theta}2\sqrt{36-r^2}\,r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}\frac23\left(216-216|\sin\theta|^3\right)d\theta\).`,
            T`\(=144\left(\pi-2\cdot\frac23\right)=144\pi-192=48(3\pi-4)\approx260.4\). (Note the absolute value: \(\sqrt{(36\sin^2\theta)^3}=216|\sin\theta|^3\).)`,
          ],
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Volume, cylindrical',
        instr: 'Use cylindrical coordinates to find the volume of the solid.',
        statement: T`The solid bounded above by \(z=2x\) and below by \(z=2x^2+2y^2\).`,
        parts: [{ answer: mcq([T`\frac{\pi}{16}`, T`\frac{\pi}{8}`, T`\frac{\pi}{32}`, T`\frac{\pi}{4}`], num(PI / 16)) }],
        solution: {
          steps: [
            T`The surfaces meet where \(2x^2+2y^2=2x\), i.e. \(r=\cos\theta\), \(-\frac\pi2\le\theta\le\frac\pi2\). The height is \(2r\cos\theta-2r^2\).`,
            T`\(\displaystyle V=\int_{-\pi/2}^{\pi/2}\!\int_0^{\cos\theta}(2r\cos\theta-2r^2)\,r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}\left(\frac23-\frac12\right)\cos^4\theta\,d\theta=\frac16\cdot\frac{3\pi}{8}\).`,
            T`\(V=\dfrac{\pi}{16}\approx0.196\). Check: the height is \(2\left(\tfrac14-(x-\tfrac12)^2-y^2\right)\) over a disk of radius \(\tfrac12\), which also gives \(\tfrac{\pi}{16}\).`,
            T`Note: the book's answer key prints \(\frac\pi6\); that is a misprint for \(\frac{\pi}{16}\).`,
          ],
        },
      },
      {
        id: '18', label: 'Exercise 18', topic: 'Volume, cylindrical',
        instr: 'Use cylindrical coordinates to find the volume of the solid.',
        statement: T`The solid bounded above by \(z=2-x^2-y^2\) and below by \(z=x^2+y^2\).`,
        figure: { box: [[-1.3, 1.3], [-1.3, 1.3], [0, 2.2]], items: [
          S((u, v) => [u * cos(v), u * sin(v), 2 - u * u], [0, 1], [0, TAU], { color: BLUE, color2: BLUE2, opacity: 0.6 }),
          S((u, v) => [u * cos(v), u * sin(v), u * u], [0, 1], [0, TAU], { color: GREEN, color2: GREEN2 })] },
        parts: [{ answer: mcq([T`\pi`, T`2\pi`, T`\frac{\pi}{2}`, T`\frac{4\pi}{3}`], num(PI)) }],
        solution: {
          steps: [
            T`In cylindrical coordinates: \(r^2\le z\le2-r^2\). They meet where \(r^2=1\).`,
            T`\(\displaystyle V=\int_0^{2\pi}\!\int_0^1(2-2r^2)\,r\,dr\,d\theta=2\pi\Big[r^2-\frac{r^4}{2}\Big]_0^1=2\pi\cdot\frac12=\pi\).`,
          ],
        },
      },
      {
        id: '20', label: 'Exercise 20', topic: 'Volume, cylindrical',
        instr: 'Use cylindrical coordinates to find the volume of the solid.',
        statement: T`The solid inside the sphere \(x^2+y^2+z^2=4\) and above the upper nappe of the cone \(z^2=x^2+y^2\).`,
        figure: { box: [[-2.1, 2.1], [-2.1, 2.1], [0, 2.1]], items: [
          sphere(2, 0, PI / 4, { color: BLUE, color2: BLUE2, opacity: 0.7 }),
          S((u, v) => [u * cos(v), u * sin(v), u], [0, sqrt(2)], [0, TAU], { color: GREEN, color2: GREEN2 })] },
        parts: [{ answer: mcq([T`\frac{8\pi}{3}(2-\sqrt{2})`, T`\frac{4\pi}{3}(2-\sqrt{2})`, T`\frac{8\pi}{3}(\sqrt{2}-1)`, T`\frac{16\pi}{3}(2-\sqrt{2})`], num(((8 * PI) / 3) * (2 - sqrt(2)))) }],
        solution: {
          steps: [
            T`In cylindrical coordinates: \(r\le z\le\sqrt{4-r^2}\). The cone meets the sphere where \(2r^2=4\), \(r=\sqrt2\).`,
            T`\(\displaystyle V=\int_0^{2\pi}\!\int_0^{\sqrt2}\left(\sqrt{4-r^2}-r\right)r\,dr\,d\theta=2\pi\Big[-\tfrac13(4-r^2)^{3/2}-\tfrac{r^3}{3}\Big]_0^{\sqrt2}\).`,
            T`\(=2\pi\left(\tfrac83-\tfrac{2\sqrt2}{3}-\tfrac{2\sqrt2}{3}\right)=\dfrac{8\pi}{3}(2-\sqrt2)\approx4.91\). (Spherical check: \(2\pi\left(1-\cos\frac\pi4\right)\frac83\) gives the same.)`,
          ],
        },
      },
      {
        id: '31', label: 'Exercise 31', topic: 'Volume, spherical',
        instr: 'Use spherical coordinates to find the volume of the solid.',
        statement: T`The solid inside \(x^2+y^2+z^2=9\), outside \(z=\sqrt{x^2+y^2}\), and above the \(xy\)-plane.`,
        figure: { box: [[-3.1, 3.1], [-3.1, 3.1], [0, 3.1]], items: [
          sphere(3, PI / 4, PI / 2, { color: BLUE, color2: BLUE2, opacity: 0.75 }),
          S((u, v) => [u * cos(v), u * sin(v), u], [0, 3 / sqrt(2)], [0, TAU], { color: RED, opacity: 0.55 })] },
        parts: [{ answer: mcq([T`9\sqrt{2}\pi`, T`18\pi`, T`9\pi`, T`18\sqrt{2}\pi`], num(9 * sqrt(2) * PI)) }],
        solution: {
          steps: [
            T`Outside the cone means \(\phi\ge\frac\pi4\); above the \(xy\)-plane means \(\phi\le\frac\pi2\); inside the sphere: \(0\le\rho\le3\).`,
            T`\(\displaystyle V=\int_0^{2\pi}\!\int_{\pi/4}^{\pi/2}\!\int_0^3\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=2\pi\cdot\Big[-\cos\phi\Big]_{\pi/4}^{\pi/2}\cdot9=2\pi\cdot\frac{\sqrt2}{2}\cdot9\).`,
            T`\(V=9\sqrt2\,\pi\approx40.0\).`,
          ],
        },
      },
      {
        id: '32', label: 'Exercise 32', topic: 'Volume, spherical',
        instr: 'Use spherical coordinates to find the volume of the solid.',
        statement: T`The solid bounded above by \(x^2+y^2+z^2=z\) and below by \(z=\sqrt{x^2+y^2}\).`,
        figure: { box: [[-0.6, 0.6], [-0.6, 0.6], [0, 1.05]], items: [
          S((u, v) => [cos(u) * sin(u) * cos(v), cos(u) * sin(u) * sin(v), cos(u) * cos(u)], [0, PI / 4], [0, TAU], { color: BLUE, color2: BLUE2, opacity: 0.7 }),
          S((u, v) => [u * cos(v), u * sin(v), u], [0, 0.5], [0, TAU], { color: GREEN, color2: GREEN2 })] },
        parts: [{ answer: mcq([T`\frac{\pi}{8}`, T`\frac{\pi}{16}`, T`\frac{\pi}{4}`, T`\frac{3\pi}{16}`], num(PI / 8)) }],
        solution: {
          steps: [
            T`The sphere \(\rho^2=\rho\cos\phi\) is \(\rho=\cos\phi\); the cone is \(\phi=\frac\pi4\). So \(0\le\rho\le\cos\phi\), \(0\le\phi\le\frac\pi4\).`,
            T`\(\displaystyle V=\int_0^{2\pi}\!\int_0^{\pi/4}\!\int_0^{\cos\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=2\pi\int_0^{\pi/4}\frac{\cos^3\phi}{3}\sin\phi\,d\phi\).`,
            T`\(=\dfrac{2\pi}{3}\Big[-\dfrac{\cos^4\phi}{4}\Big]_0^{\pi/4}=\dfrac{2\pi}{3}\cdot\dfrac14\left(1-\dfrac14\right)=\dfrac\pi8\).`,
          ],
        },
      },
      {
        id: '41', label: 'Exercise 41', topic: 'Converting coordinates',
        instr: 'Convert the integral from rectangular coordinates to both cylindrical and spherical coordinates, and evaluate the simplest iterated integral.',
        statement: T`\[\int_{-2}^{2}\!\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}\!\int_{x^2+y^2}^{4}x\,dz\,dy\,dx\]`,
        parts: [
          { label: '(a)', prompt: 'In cylindrical coordinates', answer: mcq([
            T`\int_0^{2\pi}\!\int_0^2\!\int_{r^2}^{4}r^2\cos\theta\,dz\,dr\,d\theta`,
            T`\int_0^{2\pi}\!\int_0^2\!\int_{r^2}^{4}r\cos\theta\,dz\,dr\,d\theta`,
            T`\int_0^{2\pi}\!\int_0^4\!\int_{r^2}^{4}r^2\cos\theta\,dz\,dr\,d\theta`,
            T`\int_0^{2\pi}\!\int_0^2\!\int_{r}^{4}r^2\cos\theta\,dz\,dr\,d\theta`]) },
          { label: '(b)', prompt: 'Value', answer: mcq([T`0`, T`8\pi`, T`\frac{32\pi}{3}`, T`16`], num(0)) },
        ],
        solution: {
          steps: [
            T`The shadow is the disk \(r\le2\); \(z\) runs from the paraboloid \(z=r^2\) to \(z=4\). The integrand \(x=r\cos\theta\), and \(dV=r\,dz\,dr\,d\theta\), giving \(r^2\cos\theta\).`,
            T`(a) \(\displaystyle\int_0^{2\pi}\!\int_0^2\!\int_{r^2}^{4}r^2\cos\theta\,dz\,dr\,d\theta\).`,
            T`(b) The \(\theta\)-integral is \(\displaystyle\int_0^{2\pi}\cos\theta\,d\theta=0\), so the value is \(0\) (the solid is symmetric about the \(yz\)-plane and \(x\) is odd).`,
            T`In spherical coordinates the same integral needs two pieces (split at \(\phi=\arctan\frac12\)), so cylindrical is the simplest.`,
          ],
        },
      },
      {
        id: '44', label: 'Exercise 44', topic: 'Converting coordinates',
        instr: 'Convert the integral from rectangular coordinates to both cylindrical and spherical coordinates, and evaluate the simplest iterated integral.',
        statement: T`\[\int_0^3\!\int_0^{\sqrt{9-x^2}}\!\int_0^{\sqrt{9-x^2-y^2}}\sqrt{x^2+y^2+z^2}\,dz\,dy\,dx\]`,
        parts: [
          { label: '(a)', prompt: 'In spherical coordinates', answer: mcq([
            T`\int_0^{\pi/2}\!\int_0^{\pi/2}\!\int_0^3\rho^3\sin\phi\,d\rho\,d\phi\,d\theta`,
            T`\int_0^{\pi/2}\!\int_0^{\pi/2}\!\int_0^3\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`,
            T`\int_0^{\pi/2}\!\int_0^{\pi/2}\!\int_0^3\rho^3\cos\phi\,d\rho\,d\phi\,d\theta`,
            T`\int_0^{2\pi}\!\int_0^{\pi/2}\!\int_0^3\rho^3\sin\phi\,d\rho\,d\phi\,d\theta`]) },
          { label: '(b)', prompt: 'Value', answer: mcq([T`\frac{81\pi}{8}`, T`\frac{81\pi}{2}`, T`\frac{81\pi}{4}`, T`\frac{27\pi}{8}`], num((81 * PI) / 8)) },
        ],
        solution: {
          steps: [
            T`The solid is the part of the ball of radius \(3\) in the first octant: \(0\le\rho\le3\), \(0\le\theta\le\frac\pi2\), \(0\le\phi\le\frac\pi2\). The integrand is \(\rho\), and \(dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\).`,
            T`Cylindrical: \(\displaystyle\int_0^{\pi/2}\!\int_0^3\!\int_0^{\sqrt{9-r^2}}\sqrt{r^2+z^2}\,r\,dz\,dr\,d\theta\) — much harder.`,
            T`Spherical: \(\displaystyle\int_0^{\pi/2}\!\int_0^{\pi/2}\!\int_0^3\rho^3\sin\phi\,d\rho\,d\phi\,d\theta=\frac\pi2\cdot1\cdot\frac{81}{4}=\frac{81\pi}{8}\approx31.8\).`,
          ],
        },
      },
    ],
  };
})();

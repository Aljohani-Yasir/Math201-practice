/* Section 14.1 — Iterated Integrals and Area in the Plane.
   Multiple choice: choices[0] is the right answer (the page shuffles them).
   `verify` lets test.html check that only choices[0] passes the answer checker. */
(function () {
  const T = String.raw;
  const { sqrt, exp, cbrt, cos, sin, log, PI } = Math;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const txt = (choices) => mcq(choices, null, { text: true });
  const num = (value) => ({ type: 'number', value });
  const BLUE = '#3b6fe0', RED = '#d6455d';
  // 2D region figure: shaded set + boundary curves given as [fn, t0, t1]
  const R2 = (box, inside, curves, extra) => ({ dim: 2, box, items: [{ type: 'region', inside, color: BLUE }]
    .concat((curves || []).map(([fn, t0, t1, name]) => ({ type: 'curve', fn, t: [t0, t1], color: BLUE, name }))).concat(extra || []) });
  const X = (g) => (t) => [t, g(t)]; // curve y = g(x)
  const Y = (g) => (t) => [g(t), t]; // curve x = g(y)

  window.M201.sections['14.1'] = {
    id: '14.1',
    chapter: 14,
    chapterTitle: 'Multiple Integration',
    title: 'Iterated Integrals and Area in the Plane',
    ideas: [
      { t: 'Inside out', b: T`Evaluate the inner integral first, holding the other variable constant; its limits may depend on that variable.` },
      { t: 'Area as a double integral', b: T`\(A=\displaystyle\int_a^b\!\int_{g_1(x)}^{g_2(x)}dy\,dx\) (vertical strips) or \(\displaystyle\int_c^d\!\int_{h_1(y)}^{h_2(y)}dx\,dy\) (horizontal strips).` },
      { t: 'Changing the order', b: T`Sketch the region from the limits, then describe the same region the other way. Outer limits must be constants.` },
      { t: 'When to switch', b: T`If the inner integral has no elementary antiderivative (\(e^{y^2}\), \(\sin x^2\), \(\sqrt{1+y^3}\)…), switch the order — the new inner integral usually supplies the missing factor.` },
    ],
    questions: [
      {
        id: '8', label: 'Exercise 8', topic: 'Inner integral',
        instr: 'Evaluate the integral.',
        statement: T`\[\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}(x^2+y^2)\,dx\]`,
        parts: [{ answer: mcq([T`\frac{2}{3}(1+2y^2)\sqrt{1-y^2}`, T`\frac{2}{3}(1-y^2)^{3/2}`, T`\frac{2}{3}(1+2y^2)(1-y^2)`, T`2y^2\sqrt{1-y^2}`],
          { type: 'expr', vars: ['y'], f: ({ y }) => (2 / 3) * (1 + 2 * y * y) * sqrt(1 - y * y) }) }],
        solution: {
          steps: [
            T`Treat \(y\) as a constant: \(\displaystyle\int(x^2+y^2)\,dx=\frac{x^3}{3}+y^2x\).`,
            T`The integrand is even in \(x\), so the value is twice the value at the upper limit: \[2\left[\frac{(1-y^2)^{3/2}}{3}+y^2\sqrt{1-y^2}\right]\]`,
            T`Factor out \(\tfrac23\sqrt{1-y^2}\): \(\tfrac23\sqrt{1-y^2}\,\big[(1-y^2)+3y^2\big]=\tfrac23(1+2y^2)\sqrt{1-y^2}\).`,
          ],
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Inner integral (by parts)',
        instr: 'Evaluate the integral.',
        statement: T`\[\int_0^{x^3}ye^{-y/x}\,dy\]`,
        parts: [{ answer: mcq([T`x^2\left(1-e^{-x^2}-x^2e^{-x^2}\right)`, T`x^2\left(1-e^{-x^2}\right)`, T`-x^4e^{-x^2}-x^2e^{-x^2}`, T`x^4e^{-x^2}`],
          { type: 'expr', vars: ['x'], f: ({ x }) => x * x * (1 - exp(-x * x) - x * x * exp(-x * x)) }) }],
        solution: {
          steps: [
            T`By parts with \(u=y\), \(dv=e^{-y/x}dy\) (so \(v=-xe^{-y/x}\)): \[\int ye^{-y/x}\,dy=-xye^{-y/x}-x^2e^{-y/x}\]`,
            T`At \(y=x^3\): \(-x^4e^{-x^2}-x^2e^{-x^2}\). At \(y=0\): \(-x^2\).`,
            T`Subtract: \(-x^4e^{-x^2}-x^2e^{-x^2}+x^2=x^2\left(1-e^{-x^2}-x^2e^{-x^2}\right)\).`,
          ],
        },
      },
      {
        id: '17', label: 'Exercise 17', topic: 'Iterated integral',
        instr: 'Evaluate the iterated integral.',
        statement: T`\[\int_0^{\pi/2}\!\int_0^{\cos x}(1+\sin x)\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{3}{2}`, T`\frac{1}{2}`, T`1`, T`2`], num(1.5)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{\cos x}(1+\sin x)\,dy=(1+\sin x)\cos x\).`,
            T`Outer (let \(u=\sin x\)): \(\displaystyle\int_0^{\pi/2}(\cos x+\sin x\cos x)\,dx=\Big[\sin x+\tfrac12\sin^2x\Big]_0^{\pi/2}=1+\tfrac12=\tfrac32\).`,
          ],
        },
      },
      {
        id: '19', label: 'Exercise 19', topic: 'Iterated integral',
        instr: 'Evaluate the iterated integral.',
        statement: T`\[\int_0^1\!\int_0^x\sqrt{1-x^2}\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{1}{3}`, T`\frac{2}{3}`, T`\frac{\pi}{4}`, T`\frac{1}{2}`], num(1 / 3)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^x\sqrt{1-x^2}\,dy=x\sqrt{1-x^2}\).`,
            T`Outer: \(\displaystyle\int_0^1x\sqrt{1-x^2}\,dx=\Big[-\tfrac13(1-x^2)^{3/2}\Big]_0^1=0+\tfrac13=\tfrac13\).`,
          ],
        },
      },
      {
        id: '20', label: 'Exercise 20', topic: 'Iterated integral',
        instr: 'Evaluate the iterated integral.',
        statement: T`\[\int_{-4}^{4}\!\int_0^{x^2}\sqrt{64-x^3}\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{2048\sqrt{2}}{9}`, T`\frac{1024\sqrt{2}}{9}`, T`\frac{2048\sqrt{2}}{3}`, T`0`], num((2048 * sqrt(2)) / 9)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{x^2}\sqrt{64-x^3}\,dy=x^2\sqrt{64-x^3}\).`,
            T`Let \(u=64-x^3\), \(du=-3x^2\,dx\). At \(x=-4\), \(u=128\); at \(x=4\), \(u=0\): \[\int_{-4}^{4}x^2\sqrt{64-x^3}\,dx=\frac13\int_0^{128}u^{1/2}\,du=\frac29\,128^{3/2}\]`,
            T`\(128^{3/2}=128\sqrt{128}=128\cdot8\sqrt2=1024\sqrt2\), so the value is \(\dfrac{2048\sqrt2}{9}\approx321.8\). (The integrand is not odd, so the answer is not \(0\).)`,
          ],
        },
      },
      {
        id: '23', label: 'Exercise 23', topic: 'Iterated integral',
        instr: 'Evaluate the iterated integral.',
        statement: T`\[\int_0^2\!\int_0^{\sqrt{4-y^2}}\frac{2}{\sqrt{4-y^2}}\,dx\,dy\]`,
        parts: [{ answer: mcq([T`4`, T`2`, T`\pi`, T`2\pi`], num(4)) }],
        solution: {
          steps: [
            T`Inner (the integrand does not involve \(x\)): \(\dfrac{2}{\sqrt{4-y^2}}\cdot\sqrt{4-y^2}=2\).`,
            T`Outer: \(\displaystyle\int_0^2 2\,dy=4\).`,
          ],
        },
      },
      {
        id: '24', label: 'Exercise 24', topic: 'Iterated integral',
        instr: 'Evaluate the iterated integral.',
        statement: T`\[\int_1^3\!\int_0^y\frac{4}{x^2+y^2}\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\pi\ln 3`, T`\frac{\pi}{4}\ln 3`, T`\pi\ln 2`, T`4\ln 3`], num(PI * log(3))) }],
        solution: {
          steps: [
            T`Inner, with \(y\) constant: \(\displaystyle\int_0^y\frac{4}{x^2+y^2}\,dx=\frac4y\arctan\frac xy\Big|_0^y=\frac4y\cdot\frac\pi4=\frac\pi y\).`,
            T`Outer: \(\displaystyle\int_1^3\frac\pi y\,dy=\pi\ln3\approx3.45\).`,
          ],
        },
      },
      {
        id: '29', label: 'Exercise 29', topic: 'Improper iterated integral',
        instr: 'Evaluate the improper iterated integral.',
        statement: T`\[\int_1^\infty\!\int_0^{1/x}y\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{1}{2}`, T`1`, T`\frac{1}{4}`, T`\text{Diverges}`], num(0.5)) }],
        solution: {
          steps: [
            T`Inner: \(\displaystyle\int_0^{1/x}y\,dy=\frac{1}{2x^2}\).`,
            T`Outer: \(\displaystyle\int_1^\infty\frac{1}{2x^2}\,dx=\lim_{b\to\infty}\Big[-\frac{1}{2x}\Big]_1^b=0+\frac12=\frac12\).`,
          ],
        },
      },
      {
        id: '32', label: 'Exercise 32', topic: 'Improper iterated integral',
        instr: 'Evaluate the improper iterated integral.',
        statement: T`\[\int_0^\infty\!\int_0^\infty xye^{-(x^2+y^2)}\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\frac{1}{4}`, T`\frac{1}{2}`, T`\frac{\pi}{4}`, T`\text{Diverges}`], num(0.25)) }],
        solution: {
          steps: [
            T`The integrand factors: \(xe^{-x^2}\cdot ye^{-y^2}\), so the integral is \(\left(\displaystyle\int_0^\infty xe^{-x^2}dx\right)\left(\displaystyle\int_0^\infty ye^{-y^2}dy\right)\).`,
            T`\(\displaystyle\int_0^\infty xe^{-x^2}dx=\lim_{b\to\infty}\Big[-\tfrac12e^{-x^2}\Big]_0^b=\tfrac12\).`,
            T`Value: \(\tfrac12\cdot\tfrac12=\tfrac14\).`,
          ],
        },
      },
      {
        id: '34', label: 'Exercise 34', topic: 'Area of a region',
        instr: 'Use an iterated integral to find the area of the region.',
        statement: T`The region bounded by the line \(y=6-2x\), the \(y\)-axis and the line \(y=2\).`,
        figure: R2([[-0.5, 4], [-0.5, 7]], (x, y) => x >= 0 && y >= 2 && y <= 6 - 2 * x, [[X((x) => 6 - 2 * x), 0, 3.2, 'y = 6 − 2x'], [X(() => 2), 0, 2]]),
        parts: [{ answer: mcq([T`4`, T`8`, T`6`, T`12`], num(4)) }],
        solution: {
          steps: [
            T`Vertical strips: \(x\) from \(0\) to \(2\) (where \(6-2x=2\)), and \(y\) from \(2\) up to \(6-2x\).`,
            T`\[A=\int_0^2\!\int_2^{6-2x}dy\,dx=\int_0^2(4-2x)\,dx=\Big[4x-x^2\Big]_0^2=4\]`,
            T`Check: a right triangle with legs \(2\) and \(4\) has area \(\tfrac12\cdot2\cdot4=4\).`,
          ],
        },
      },
      {
        id: '41', label: 'Exercise 41', topic: 'Area between curves',
        instr: 'Use an iterated integral to find the area of the region bounded by the graphs of the equations.',
        statement: T`\[y=4-x^2,\qquad y=x+2\]`,
        parts: [{ answer: mcq([T`\frac{9}{2}`, T`\frac{7}{6}`, T`\frac{10}{3}`, T`9`], num(4.5)) }],
        solution: {
          steps: [
            T`Intersections: \(4-x^2=x+2\Rightarrow x^2+x-2=0\Rightarrow x=-2,\ 1\). The parabola is on top.`,
            T`\[A=\int_{-2}^{1}\!\int_{x+2}^{4-x^2}dy\,dx=\int_{-2}^{1}(2-x-x^2)\,dx\]`,
            T`\(=\Big[2x-\tfrac{x^2}{2}-\tfrac{x^3}{3}\Big]_{-2}^{1}=\tfrac76-\left(-\tfrac{10}{3}\right)=\tfrac92\).`,
          ],
          figure: R2([[-3, 2], [-1, 5]], (x, y) => x >= -2 && x <= 1 && y >= x + 2 && y <= 4 - x * x, [[X((x) => 4 - x * x), -2.6, 2, 'y = 4 − x²'], [X((x) => x + 2), -3, 2, 'y = x + 2']]),
        },
      },
      {
        id: '43', label: 'Exercise 43', topic: 'Changing the order',
        instr: T`Sketch the region \(R\) of integration and change the order of integration.`,
        statement: T`\[\int_0^4\!\int_0^y f(x,y)\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\int_0^4\!\int_x^4 f(x,y)\,dy\,dx`, T`\int_0^4\!\int_0^x f(x,y)\,dy\,dx`, T`\int_0^y\!\int_0^4 f(x,y)\,dy\,dx`, T`\int_x^4\!\int_0^4 f(x,y)\,dy\,dx`]) }],
        solution: {
          steps: [
            T`The limits say \(0\le y\le4\) and \(0\le x\le y\): the triangle above the line \(y=x\), with vertices \((0,0),(0,4),(4,4)\).`,
            T`Vertical strips: \(x\) runs from \(0\) to \(4\), and in each strip \(y\) runs from the line \(y=x\) up to \(y=4\).`,
            T`\[\int_0^4\!\int_x^4 f(x,y)\,dy\,dx\]`,
          ],
          figure: R2([[-0.5, 5], [-0.5, 5]], (x, y) => x >= 0 && y <= 4 && x <= y, [[X((x) => x), 0, 4.5, 'y = x'], [X(() => 4), 0, 4]]),
        },
      },
      {
        id: '49', label: 'Exercise 49', topic: 'Changing the order',
        instr: T`Sketch the region \(R\) of integration and change the order of integration.`,
        statement: T`\[\int_{-1}^{1}\!\int_{x^2}^{1}f(x,y)\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\int_0^1\!\int_{-\sqrt{y}}^{\sqrt{y}}f(x,y)\,dx\,dy`, T`\int_0^1\!\int_0^{\sqrt{y}}f(x,y)\,dx\,dy`, T`\int_{-1}^{1}\!\int_{-\sqrt{y}}^{\sqrt{y}}f(x,y)\,dx\,dy`, T`\int_0^1\!\int_{\sqrt{y}}^{1}f(x,y)\,dx\,dy`]) }],
        solution: {
          steps: [
            T`The region: \(-1\le x\le1\), between the parabola \(y=x^2\) and the line \(y=1\).`,
            T`Horizontal strips: \(y\) runs from \(0\) to \(1\); in each strip \(x\) runs from \(-\sqrt y\) to \(\sqrt y\) (the two halves of the parabola).`,
            T`\[\int_0^1\!\int_{-\sqrt y}^{\sqrt y}f(x,y)\,dx\,dy\]`,
          ],
          figure: R2([[-1.6, 1.6], [-0.3, 1.6]], (x, y) => y >= x * x && y <= 1, [[X((x) => x * x), -1.25, 1.25, 'y = x²'], [X(() => 1), -1, 1]]),
        },
      },
      {
        id: '53', label: 'Exercise 53', topic: 'Changing the order',
        instr: T`Sketch the region \(R\) whose area is given by the iterated integral. Then change the order of integration and show that both orders yield the same area.`,
        statement: T`\[\int_0^1\!\int_{2y}^{2}dx\,dy\]`,
        parts: [
          { label: '(a)', prompt: 'With the order reversed', answer: mcq([T`\int_0^2\!\int_0^{x/2}dy\,dx`, T`\int_0^2\!\int_{x/2}^{1}dy\,dx`, T`\int_0^2\!\int_0^{2x}dy\,dx`, T`\int_0^1\!\int_0^{x/2}dy\,dx`]) },
          { label: '(b)', prompt: 'Area', answer: mcq([T`1`, T`2`, T`\frac{1}{2}`, T`4`], num(1)) },
        ],
        solution: {
          steps: [
            T`The region: \(0\le y\le1\), \(2y\le x\le2\) — the triangle under the line \(y=\tfrac x2\), with vertices \((0,0),(2,0),(2,1)\).`,
            T`(a) Vertical strips: \(0\le x\le2\), \(0\le y\le\tfrac x2\): \(\displaystyle\int_0^2\!\int_0^{x/2}dy\,dx\).`,
            T`(b) \(\displaystyle\int_0^1(2-2y)\,dy=1\) and \(\displaystyle\int_0^2\frac x2\,dx=1\): both orders give area \(1\).`,
          ],
          figure: R2([[-0.3, 2.5], [-0.3, 1.5]], (x, y) => y >= 0 && x <= 2 && y <= x / 2, [[X((x) => x / 2), 0, 2.3, 'y = x/2'], [Y(() => 2), 0, 1]]),
        },
      },
      {
        id: '57', label: 'Exercise 57', topic: 'Changing the order',
        instr: T`Sketch the region \(R\) whose area is given by the iterated integrals. Then change the order of integration and show that both orders yield the same area.`,
        statement: T`\[\int_0^2\!\int_0^x dy\,dx+\int_2^4\!\int_0^{4-x}dy\,dx\]`,
        parts: [
          { label: '(a)', prompt: 'As one integral with the order reversed', answer: mcq([T`\int_0^2\!\int_y^{4-y}dx\,dy`, T`\int_0^2\!\int_0^{4-y}dx\,dy`, T`\int_0^4\!\int_y^{4-y}dx\,dy`, T`\int_0^2\!\int_{4-y}^{y}dx\,dy`]) },
          { label: '(b)', prompt: 'Area', answer: mcq([T`4`, T`8`, T`2`, T`16`], num(4)) },
        ],
        solution: {
          steps: [
            T`Together the two pieces form the triangle under \(y=x\) (for \(0\le x\le2\)) and under \(y=4-x\) (for \(2\le x\le4\)): vertices \((0,0),(4,0),(2,2)\).`,
            T`(a) Horizontal strips: \(0\le y\le2\), from the line \(x=y\) to the line \(x=4-y\): \(\displaystyle\int_0^2\!\int_y^{4-y}dx\,dy\).`,
            T`(b) \(\displaystyle\int_0^2(4-2y)\,dy=4\), and the original pair gives \(2+2=4\).`,
          ],
          figure: R2([[-0.3, 4.5], [-0.3, 2.6]], (x, y) => y >= 0 && y <= x && y <= 4 - x, [[X((x) => x), 0, 2.4, 'y = x'], [X((x) => 4 - x), 1.6, 4, 'y = 4 − x']]),
        },
      },
      {
        id: '61', label: 'Exercise 61', topic: 'Switch to evaluate',
        instr: T`Sketch the region of integration. Then evaluate the iterated integral. (Hint: it is necessary to change the order of integration.)`,
        statement: T`\[\int_0^2\!\int_x^2 x\sqrt{1+y^3}\,dy\,dx\]`,
        parts: [{ answer: mcq([T`\frac{26}{9}`, T`\frac{52}{9}`, T`\frac{26}{3}`, T`\frac{13}{9}`], num(26 / 9)) }],
        solution: {
          steps: [
            T`\(\sqrt{1+y^3}\) has no elementary antiderivative in \(y\). The region \(0\le x\le y\le2\) is the triangle above \(y=x\).`,
            T`Reverse: \(\displaystyle\int_0^2\!\int_0^y x\sqrt{1+y^3}\,dx\,dy=\int_0^2\frac{y^2}{2}\sqrt{1+y^3}\,dy\).`,
            T`Let \(u=1+y^3\), \(du=3y^2dy\): \(\displaystyle\frac16\int_1^9u^{1/2}du=\frac16\cdot\frac23\Big[u^{3/2}\Big]_1^9=\frac19(27-1)=\frac{26}{9}\).`,
          ],
          figure: R2([[-0.3, 2.6], [-0.3, 2.6]], (x, y) => x >= 0 && y <= 2 && x <= y, [[X((x) => x), 0, 2.3, 'y = x'], [X(() => 2), 0, 2]]),
        },
      },
      {
        id: '66', label: 'Exercise 66', topic: 'Switch to evaluate',
        instr: T`Sketch the region of integration. Then evaluate the iterated integral. (Hint: it is necessary to change the order of integration.)`,
        statement: T`\[\int_0^2\!\int_{y^2}^{4}\sqrt{x}\sin x\,dx\,dy\]`,
        parts: [{ answer: mcq([T`\sin 4-4\cos 4`, T`4\cos 4-\sin 4`, T`\sin 4+4\cos 4`, T`1-\cos 4`], num(sin(4) - 4 * cos(4))) }],
        solution: {
          steps: [
            T`The region: \(0\le y\le2\), \(y^2\le x\le4\) — between \(y=0\), the curve \(y=\sqrt x\) and the line \(x=4\).`,
            T`Reverse: \(0\le x\le4\), \(0\le y\le\sqrt x\): \(\displaystyle\int_0^4\!\int_0^{\sqrt x}\sqrt x\sin x\,dy\,dx=\int_0^4x\sin x\,dx\).`,
            T`By parts: \(\Big[-x\cos x+\sin x\Big]_0^4=\sin4-4\cos4\approx1.858\).`,
          ],
          figure: R2([[-0.3, 4.5], [-0.3, 2.5]], (x, y) => y >= 0 && x <= 4 && y * y <= x, [[X((x) => sqrt(x)), 0, 4.4, 'y = √x'], [Y(() => 4), 0, 2]]),
        },
      },
      {
        id: '77', label: 'Exercise 77', topic: 'Comparing orders',
        instr: T`(a) Sketch the region of integration, (b) change the order of integration, and (c) show that both orders yield the same value.`,
        statement: T`\[\int_0^2\!\int_{y^3}^{4\sqrt{2y}}(x^2y-xy^2)\,dx\,dy\]`,
        parts: [
          { label: '(b)', prompt: 'With the order reversed', answer: mcq([
            T`\int_0^8\!\int_{x^2/32}^{\sqrt[3]{x}}(x^2y-xy^2)\,dy\,dx`,
            T`\int_0^8\!\int_{\sqrt[3]{x}}^{x^2/32}(x^2y-xy^2)\,dy\,dx`,
            T`\int_0^2\!\int_{x^2/32}^{\sqrt[3]{x}}(x^2y-xy^2)\,dy\,dx`,
            T`\int_0^8\!\int_{x^3}^{\sqrt{x}/4}(x^2y-xy^2)\,dy\,dx`]) },
          { label: '(c)', prompt: 'Value', answer: mcq([T`\frac{67520}{693}`, T`\frac{33760}{693}`, T`-\frac{67520}{693}`, T`\frac{6752}{63}`], num(67520 / 693)) },
        ],
        solution: {
          steps: [
            T`(a) For \(0\le y\le2\), \(x\) runs from the curve \(x=y^3\) to the curve \(x=4\sqrt{2y}\). They meet at \((0,0)\) and \((8,2)\).`,
            T`(b) Solve for \(y\): \(x=y^3\Rightarrow y=\sqrt[3]{x}\) (upper curve), \(x=4\sqrt{2y}\Rightarrow y=\tfrac{x^2}{32}\) (lower curve). With \(0\le x\le8\): \[\int_0^8\!\int_{x^2/32}^{\sqrt[3]{x}}(x^2y-xy^2)\,dy\,dx\]`,
            T`(c) Either order gives \(\dfrac{67520}{693}\approx97.43\).`,
          ],
          figure: R2([[-0.5, 9], [-0.5, 2.6]], (x, y) => y >= 0 && y <= 2 && x >= y ** 3 && x <= 4 * sqrt(2 * y), [[Y((y) => y ** 3), 0, 2.05, 'x = y³'], [Y((y) => 4 * sqrt(2 * y)), 0, 2.05, 'x = 4√(2y)']], [{ type: 'point', p: [8, 2], label: '(8, 2)' }]),
        },
      },
      {
        id: '80', label: 'Exercise 80', topic: 'True or false',
        instr: 'Determine whether the statement is true or false. If it is false, explain why or give an example that shows it is false.',
        statement: T`\[\int_0^1\!\int_0^x f(x,y)\,dy\,dx=\int_0^1\!\int_0^y f(x,y)\,dx\,dy\]`,
        parts: [{ answer: txt([
          T`False — the left side is over the triangle below \(y=x\); the right side should be \(\int_0^1\!\int_y^1 f(x,y)\,dx\,dy\)`,
          T`True — both sides describe the triangle below \(y=x\)`,
          T`True — only the names of the limits changed`,
          T`False — the right side should be \(\int_0^1\!\int_0^x f(x,y)\,dx\,dy\)`]) }],
        solution: {
          steps: [
            T`Left side: \(0\le x\le1\), \(0\le y\le x\) — the triangle <b>below</b> the line \(y=x\).`,
            T`Right side: \(0\le y\le1\), \(0\le x\le y\) — the triangle <b>above</b> the line \(y=x\). Different regions, so the statement is false in general (try \(f=x\): the sides are \(\tfrac13\) and \(\tfrac16\)).`,
            T`The correct reversal is \(\displaystyle\int_0^1\!\int_y^1 f(x,y)\,dx\,dy\).`,
          ],
        },
      },
    ],
  };
})();

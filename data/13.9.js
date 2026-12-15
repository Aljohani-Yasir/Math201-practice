/* Section 13.9 — Applications of Extrema.
   Multiple choice: choices[0] is the right answer (the page shuffles them). */
(function () {
  const T = String.raw;
  const { sqrt } = Math;
  const mcq = (choices, verify, extra) => Object.assign({ type: 'mcq', choices, verify }, extra);
  const txt = (choices) => mcq(choices, null, { text: true });
  const SURF = '#2ba36b', SURF2 = '#9be3c0';

  window.M201.sections['13.9'] = {
    id: '13.9',
    chapter: 13,
    chapterTitle: 'Functions of Several Variables',
    title: 'Applications of Extrema',
    ideas: [
      { t: 'Reduce to two variables', b: T`Use the condition (a fixed sum, product or volume) to write the quantity as a function of two variables, then set both partials to \(0\).` },
      { t: 'Distance: minimise its square', b: T`\(d\) and \(d^2\) are smallest at the same point, and \(d^2\) has no square root — much easier to differentiate.` },
      { t: 'Confirm the type', b: T`Use the Second Partials Test (or the physical situation) to confirm you found a minimum or a maximum.` },
    ],
    questions: [
      {
        id: '4', label: 'Exercise 4', topic: 'Minimum distance to a plane',
        instr: T`Find the minimum distance from the point to the plane \(x-y+z=3\). (Hint: minimise the square of the distance.)`,
        statement: T`\[(4,\,0,\,6)\]`,
        parts: [{ answer: mcq([T`\frac{7\sqrt{3}}{3}`, T`\frac{7}{3}`, T`\frac{13\sqrt{3}}{3}`, T`\sqrt{7}`], { type: 'number', value: 7 / sqrt(3) }) }],
        solution: {
          steps: [
            T`On the plane, \(z=3-x+y\). The squared distance to \((4,0,6)\) is \[d^2=(x-4)^2+y^2+(y-x-3)^2\]`,
            T`\(\dfrac{\partial}{\partial x}:\ 2(x-4)-2(y-x-3)=0\Rightarrow 2x-y=1\).<br>\(\dfrac{\partial}{\partial y}:\ 2y+2(y-x-3)=0\Rightarrow x=2y-3\).`,
            T`Solve: \(2(2y-3)-y=1\Rightarrow y=\tfrac73,\ x=\tfrac53\), and \(z=3-\tfrac53+\tfrac73=\tfrac{11}{3}\).`,
            T`\(d^2=\left(-\tfrac73\right)^2+\left(\tfrac73\right)^2+\left(-\tfrac73\right)^2=\tfrac{49}{3}\), so \(d=\dfrac{7}{\sqrt3}=\dfrac{7\sqrt3}{3}\approx4.04\).`,
            T`Check with the distance formula: \(\dfrac{|4-0+6-3|}{\sqrt{1+1+1}}=\dfrac{7}{\sqrt3}\) ✓`,
          ],
          figure: { box: [[0, 6], [-2, 4], [2, 8]], items: [{ type: 'plane', coef: [1, -1, 1, 3], color: '#e8833a', opacity: 0.4 }, { type: 'segment', a: [4, 0, 6], b: [5 / 3, 7 / 3, 11 / 3], color: '#d6455d', name: 'shortest distance' }, { type: 'point', p: [4, 0, 6], label: '(4, 0, 6)' }] },
        },
      },
      {
        id: '5', label: 'Exercise 5', topic: 'Minimum distance to a surface',
        instr: T`Find the minimum distance from the point to the surface \(z=\sqrt{1-2x-2y}\). (Hint: minimise the square of the distance.)`,
        statement: T`\[(-2,\,-2,\,0)\]`,
        parts: [{ answer: mcq([T`\sqrt{7}`, T`\sqrt{5}`, T`\sqrt{3}`, T`3`], { type: 'number', value: sqrt(7) }) }],
        solution: {
          steps: [
            T`\(d^2=(x+2)^2+(y+2)^2+z^2\) with \(z^2=1-2x-2y\): \[d^2=(x+2)^2+(y+2)^2+1-2x-2y\]`,
            T`\(\dfrac{\partial}{\partial x}:\ 2(x+2)-2=0\Rightarrow x=-1\). By symmetry \(y=-1\).`,
            T`Second partials \(2,\ 2,\ 0\): \(d=4>0\), a minimum.`,
            T`\(d^2=1+1+1+2+2=7\), so the minimum distance is \(\sqrt7\) (closest point \((-1,-1,\sqrt5)\)).`,
          ],
        },
      },
      {
        id: '7', label: 'Exercise 7', topic: 'Positive numbers',
        instr: T`Find three positive integers \(x\), \(y\) and \(z\) that satisfy the given conditions.`,
        statement: T`The product is \(27\), and the sum is a minimum.`,
        parts: [{ answer: txt([
          T`\(x=y=z=3\)`,
          T`\(x=1,\ y=1,\ z=27\)`,
          T`\(x=1,\ y=3,\ z=9\)`,
          T`\(x=y=z=9\)`]) }],
        solution: {
          steps: [
            T`\(xyz=27\Rightarrow z=\dfrac{27}{xy}\). Minimise \(S=x+y+\dfrac{27}{xy}\).`,
            T`\(S_x=1-\dfrac{27}{x^2y}=0\) and \(S_y=1-\dfrac{27}{xy^2}=0\Rightarrow x^2y=xy^2=27\).`,
            T`So \(x=y\), and \(x^3=27\Rightarrow x=3\). Then \(z=\dfrac{27}{9}=3\).`,
            T`\(x=y=z=3\) (sum \(9\)).`,
          ],
        },
      },
      {
        id: '9', label: 'Exercise 9', topic: 'Positive numbers',
        instr: T`Find three positive integers \(x\), \(y\) and \(z\) that satisfy the given conditions.`,
        statement: T`The sum is \(30\), and the sum of the squares is a minimum.`,
        parts: [{ answer: txt([
          T`\(x=y=z=10\)`,
          T`\(x=1,\ y=1,\ z=28\)`,
          T`\(x=5,\ y=10,\ z=15\)`,
          T`\(x=9,\ y=10,\ z=11\)`]) }],
        solution: {
          steps: [
            T`\(z=30-x-y\). Minimise \(S=x^2+y^2+(30-x-y)^2\).`,
            T`\(S_x=2x-2(30-x-y)=0\Rightarrow2x+y=30\).<br>\(S_y=2y-2(30-x-y)=0\Rightarrow x+2y=30\).`,
            T`So \(x=y=10\) and \(z=10\).`,
          ],
        },
      },
      {
        id: '10', label: 'Exercise 10', topic: 'Positive numbers',
        instr: T`Find three positive integers \(x\), \(y\) and \(z\) that satisfy the given conditions.`,
        statement: T`The product is \(1\), and the sum of the squares is a minimum.`,
        parts: [{ answer: txt([
          T`\(x=y=z=1\)`,
          T`\(x=y=z=\tfrac13\)`,
          T`\(x=1,\ y=2,\ z=\tfrac12\)`,
          T`\(x=y=z=3\)`]) }],
        solution: {
          steps: [
            T`\(z=\dfrac{1}{xy}\). Minimise \(S=x^2+y^2+\dfrac{1}{x^2y^2}\).`,
            T`\(S_x=2x-\dfrac{2}{x^3y^2}=0\Rightarrow x^4y^2=1\), and \(S_y=0\Rightarrow x^2y^4=1\).`,
            T`Dividing gives \(x^2=y^2\), so \(x=y\) (both positive). Then \(x^6=1\Rightarrow x=1\), and \(z=1\).`,
            T`\(x=y=z=1\) (sum of squares \(3\)).`,
          ],
        },
      },
      {
        id: '13', label: 'Exercise 13', topic: 'Volume and surface area',
        instr: T`Show that a rectangular box of given volume and minimum surface area is a cube.`,
        statement: T`Let the box have length \(x\), width \(y\) and height \(z\), with fixed volume \(xyz=V_0\).`,
        parts: [{ prompt: 'Minimising the surface area gives…', answer: txt([
          T`\(x=y=z=\sqrt[3]{V_0}\) — a cube`,
          T`\(x=y=\sqrt[3]{2V_0},\ z=\tfrac12\sqrt[3]{2V_0}\)`,
          T`\(x=y=\sqrt{V_0},\ z=1\)`,
          T`\(x=y=z=\tfrac{V_0}{3}\)`]) }],
        solution: {
          steps: [
            T`\(z=\dfrac{V_0}{xy}\), so the surface area is \[S=2xy+2yz+2xz=2\left(xy+\frac{V_0}{x}+\frac{V_0}{y}\right)\]`,
            T`\(S_x=2\left(y-\dfrac{V_0}{x^2}\right)=0\Rightarrow x^2y=V_0\); \(S_y=2\left(x-\dfrac{V_0}{y^2}\right)=0\Rightarrow xy^2=V_0\).`,
            T`So \(x=y\) and \(x^3=V_0\): \(x=y=\sqrt[3]{V_0}\), and \(z=\dfrac{V_0}{V_0^{2/3}}=\sqrt[3]{V_0}\).`,
            T`All three edges are equal: the box is a cube. (The choice with \(z=\tfrac12x\) is the answer for an <i>open</i> box.)`,
          ],
        },
      },
      {
        id: '15', label: 'Exercise 15', topic: 'Maximum revenue',
        instr: T`A company manufactures running shoes and basketball shoes. The total revenue (in thousands of dollars) from \(x_1\) units of running shoes and \(x_2\) units of basketball shoes is given below, where \(x_1\) and \(x_2\) are in thousands of units. Find \(x_1\) and \(x_2\) so as to maximise the revenue.`,
        statement: T`\[R=-5x_1^2-8x_2^2-2x_1x_2+42x_1+102x_2\]`,
        parts: [{ answer: txt([
          T`\(x_1=3,\ x_2=6\)`,
          T`\(x_1=6,\ x_2=3\)`,
          T`\(x_1=4.2,\ x_2=6.375\)`,
          T`\(x_1=3,\ x_2=4\)`]) }],
        solution: {
          steps: [
            T`\(R_{x_1}=-10x_1-2x_2+42=0\) and \(R_{x_2}=-16x_2-2x_1+102=0\).`,
            T`From the first, \(x_2=21-5x_1\). Substitute: \(-16(21-5x_1)-2x_1+102=0\Rightarrow78x_1=234\Rightarrow x_1=3\), then \(x_2=6\).`,
            T`\(R_{x_1x_1}=-10<0\) and \(d=(-10)(-16)-(-2)^2=156>0\): a maximum.`,
            T`\(x_1=3\) and \(x_2=6\) (3000 running and 6000 basketball shoes); the revenue is \(R(3,6)=369\), i.e. 369,000 dollars.`,
          ],
        },
      },
    ],
  };
})();

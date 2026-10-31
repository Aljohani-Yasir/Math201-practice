/* Interactive 3D figures (Plotly, loaded on first use).
   A figure spec looks like:
   { box: [[-5,5],[-5,5],[-5,5]], items: [ {type:'plane', coef:[a,b,c,d]}, {type:'line', p:[..], d:[..]}, ... ] } */
(function (global) {
  'use strict';
  const PLOTLY_URL = 'https://cdn.jsdelivr.net/npm/plotly.js-dist-min@2.35.2/plotly.min.js';
  const PALETTE = ['#3b6fe0', '#e8833a', '#2ba36b', '#9b5de5', '#d6455d'];
  let loading = null;

  function loadPlotly() {
    if (global.Plotly) return Promise.resolve(global.Plotly);
    if (!loading) {
      loading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = PLOTLY_URL;
        s.onload = () => resolve(global.Plotly);
        s.onerror = () => { loading = null; reject(new Error('Could not load the graphing library.')); };
        document.head.appendChild(s);
      });
    }
    return loading;
  }

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (a) => { const n = Math.hypot(a[0], a[1], a[2]); return [a[0] / n, a[1] / n, a[2] / n]; };

  /* Polygon where the plane n·x = d cuts the box (vertices in order). */
  function planePolygon(n, d, box) {
    const corners = [];
    for (const x of box[0]) for (const y of box[1]) for (const z of box[2]) corners.push([x, y, z]);
    const pts = [];
    const add = (p) => { if (!pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-9)) pts.push(p); };
    for (let i = 0; i < 8; i++) {
      for (let j = i + 1; j < 8; j++) {
        const A = corners[i], B = corners[j];
        const diff = [0, 1, 2].filter((k) => A[k] !== B[k]).length;
        if (diff !== 1) continue;
        const fa = dot(n, A) - d, fb = dot(n, B) - d;
        if (Math.abs(fa) < 1e-12) add(A);
        if (Math.abs(fb) < 1e-12) add(B);
        if (fa * fb < 0) { const s = fa / (fa - fb); add([A[0] + s * (B[0] - A[0]), A[1] + s * (B[1] - A[1]), A[2] + s * (B[2] - A[2])]); }
      }
    }
    if (pts.length < 3) return null;
    const c = [0, 1, 2].map((k) => pts.reduce((s, p) => s + p[k], 0) / pts.length);
    const nu = unit(n);
    const u = unit(Math.abs(nu[0]) < 0.9 ? cross(nu, [1, 0, 0]) : cross(nu, [0, 1, 0]));
    const w = cross(nu, u);
    pts.sort((p, q) => {
      const pp = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], qq = [q[0] - c[0], q[1] - c[1], q[2] - c[2]];
      return Math.atan2(dot(pp, w), dot(pp, u)) - Math.atan2(dot(qq, w), dot(qq, u));
    });
    return { pts, c };
  }

  /* Parameter range for which p + t d stays inside the box. */
  function lineRange(p, d, box) {
    let lo = -Infinity, hi = Infinity;
    for (let k = 0; k < 3; k++) {
      if (Math.abs(d[k]) < 1e-12) {
        if (p[k] < box[k][0] || p[k] > box[k][1]) return null;
        continue;
      }
      let t1 = (box[k][0] - p[k]) / d[k], t2 = (box[k][1] - p[k]) / d[k];
      if (t1 > t2) [t1, t2] = [t2, t1];
      lo = Math.max(lo, t1); hi = Math.min(hi, t2);
    }
    return lo < hi ? [lo, hi] : null;
  }

  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function buildTraces(spec) {
    const box = spec.box;
    const traces = [];
    const ink = cssVar('--ink', '#1c2230');
    let colorIdx = 0;
    const nextColor = () => PALETTE[colorIdx++ % PALETTE.length];

    // Coordinate axes through the origin (when the origin is in view).
    if (box.every((r) => r[0] <= 0 && r[1] >= 0)) {
      ['x', 'y', 'z'].forEach((name, k) => {
        const a = [0, 0, 0], b = [0, 0, 0];
        a[k] = box[k][0]; b[k] = box[k][1];
        traces.push({ type: 'scatter3d', mode: 'lines+text', x: [a[0], b[0]], y: [a[1], b[1]], z: [a[2], b[2]],
          text: ['', name], textposition: 'top center', textfont: { color: ink, size: 14 },
          line: { color: ink, width: 3 }, hoverinfo: 'skip', showlegend: false, opacity: 0.55 });
      });
    }

    for (const it of spec.items) {
      const color = it.color || nextColor();
      if (it.type === 'plane' || it.type === 'triangle') {
        let poly;
        if (it.type === 'plane') poly = planePolygon(it.coef.slice(0, 3), it.coef[3], box);
        else poly = { pts: it.pts, c: [0, 1, 2].map((k) => it.pts.reduce((s, p) => s + p[k], 0) / it.pts.length) };
        if (!poly) continue;
        const P = poly.pts.concat([poly.c]);
        const ci = P.length - 1;
        const I = [], J = [], K = [];
        for (let i = 0; i < poly.pts.length; i++) { I.push(ci); J.push(i); K.push((i + 1) % poly.pts.length); }
        traces.push({ type: 'mesh3d', x: P.map((p) => p[0]), y: P.map((p) => p[1]), z: P.map((p) => p[2]), i: I, j: J, k: K,
          color, opacity: it.opacity || 0.45, flatshading: true, hoverinfo: 'skip', name: it.name || '', showlegend: !!it.name,
          lighting: { ambient: 0.9, diffuse: 0.2, specular: 0 } });
        const loop = poly.pts.concat([poly.pts[0]]);
        traces.push({ type: 'scatter3d', mode: 'lines', x: loop.map((p) => p[0]), y: loop.map((p) => p[1]), z: loop.map((p) => p[2]),
          line: { color, width: 3 }, hoverinfo: 'skip', showlegend: false });
      } else if (it.type === 'line') {
        const r = it.t || lineRange(it.p, it.d, box);
        if (!r) continue;
        const pts = [r[0], r[1]].map((t) => [0, 1, 2].map((k) => it.p[k] + t * it.d[k]));
        traces.push({ type: 'scatter3d', mode: 'lines', x: pts.map((p) => p[0]), y: pts.map((p) => p[1]), z: pts.map((p) => p[2]),
          line: { color, width: it.width || 6, dash: it.dash || 'solid' }, name: it.name || '', showlegend: !!it.name, hoverinfo: 'skip' });
      } else if (it.type === 'segment') {
        traces.push({ type: 'scatter3d', mode: 'lines', x: [it.a[0], it.b[0]], y: [it.a[1], it.b[1]], z: [it.a[2], it.b[2]],
          line: { color, width: it.width || 5, dash: it.dash || 'solid' }, name: it.name || '', showlegend: !!it.name, hoverinfo: 'skip' });
      } else if (it.type === 'param' || it.type === 'graph') {
        // Parametric surface (u,v) -> [x,y,z], or the graph z = f(x,y); clipped to the box.
        const n = it.n || 48;
        const [u0, u1] = it.type === 'graph' ? (it.x || box[0]) : it.u;
        const [v0, v1] = it.type === 'graph' ? (it.y || box[1]) : it.v;
        const X = [], Y = [], Z = [];
        const pad = (k) => 0.02 * (box[k][1] - box[k][0]);
        for (let i = 0; i <= n; i++) {
          const rx = [], ry = [], rz = [];
          for (let j = 0; j <= n; j++) {
            const u = u0 + ((u1 - u0) * i) / n, v = v0 + ((v1 - v0) * j) / n;
            let p = it.type === 'graph' ? [u, v, it.f(u, v)] : it.fn(u, v);
            if (!p.every((c, k) => isFinite(c) && c >= box[k][0] - pad(k) && c <= box[k][1] + pad(k))) p = [null, null, null];
            rx.push(p[0]); ry.push(p[1]); rz.push(p[2]);
          }
          X.push(rx); Y.push(ry); Z.push(rz);
        }
        traces.push({ type: 'surface', x: X, y: Y, z: Z, surfacecolor: Z.map((r) => r.map((z) => (z == null ? null : z))),
          colorscale: [[0, it.color2 || color], [1, color]], showscale: false, opacity: it.opacity || 0.92, hoverinfo: 'skip',
          name: it.name || '', showlegend: false, connectgaps: false,
          lighting: { ambient: 0.65, diffuse: 0.55, specular: 0.12, roughness: 0.7 },
          contours: { x: { highlight: false }, y: { highlight: false }, z: { highlight: false } } });
      } else if (it.type === 'curve') {
        const n = it.n || 200, pts = [];
        for (let i = 0; i <= n; i++) pts.push(it.fn(it.t[0] + ((it.t[1] - it.t[0]) * i) / n));
        traces.push({ type: 'scatter3d', mode: 'lines', x: pts.map((p) => p[0]), y: pts.map((p) => p[1]), z: pts.map((p) => p[2]),
          line: { color, width: it.width || 6, dash: it.dash || 'solid' }, name: it.name || '', showlegend: !!it.name, hoverinfo: 'skip' });
      } else if (it.type === 'point') {
        traces.push({ type: 'scatter3d', mode: it.label ? 'markers+text' : 'markers', x: [it.p[0]], y: [it.p[1]], z: [it.p[2]],
          marker: { size: it.size || 5, color: it.color || ink }, text: [it.label || ''], textposition: 'top center',
          textfont: { color: it.color || ink, size: 13 }, hovertemplate: '(%{x:.2f}, %{y:.2f}, %{z:.2f})<extra></extra>', showlegend: false });
      }
    }
    return traces;
  }

  function layoutFor(spec) {
    const ink = cssVar('--ink', '#1c2230');
    const grid = cssVar('--line', '#e3e1d8');
    const ax = (k, title) => ({ range: spec.box[k], title: { text: '' }, gridcolor: grid, zerolinecolor: grid, showbackground: false,
      tickfont: { size: 10, color: cssVar('--muted', '#7b8394') }, showspikes: false, nticks: 6 });
    const eye = spec.eye || { x: 1.7, y: 0.85, z: 0.75 };
    return {
      margin: { l: 0, r: 0, t: 0, b: 0 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
      font: { family: 'Inter, system-ui, sans-serif', color: ink },
      showlegend: !spec.small && spec.items.some((i) => i.name),
      legend: { x: 0, y: 1, bgcolor: 'rgba(0,0,0,0)', font: { size: 12 } },
      scene: { xaxis: ax(0), yaxis: ax(1), zaxis: ax(2), aspectmode: 'cube', dragmode: 'turntable',
        camera: { eye, up: { x: 0, y: 0, z: 1 } } },
    };
  }

  /* ---------- 2D figures: level curves, regions, curves, arrows ---------- */
  function grid(box, n) {
    const xs = [], ys = [];
    for (let i = 0; i <= n; i++) { xs.push(box[0][0] + ((box[0][1] - box[0][0]) * i) / n); ys.push(box[1][0] + ((box[1][1] - box[1][0]) * i) / n); }
    return { xs, ys };
  }
  function buildTraces2D(spec) {
    const box = spec.box, ink = cssVar('--ink', '#1c2230');
    const traces = [], annotations = [];
    let colorIdx = 0;
    const nextColor = () => PALETTE[colorIdx++ % PALETTE.length];
    for (const it of spec.items) {
      const color = it.color || nextColor();
      if (it.type === 'region') {
        const { xs, ys } = grid(box, it.n || 160);
        const z = ys.map((y) => xs.map((x) => (it.inside(x, y) ? 1 : null)));
        traces.push({ type: 'heatmap', x: xs, y: ys, z, colorscale: [[0, color], [1, color]], showscale: false, opacity: it.opacity || 0.28, hoverinfo: 'skip', zsmooth: false });
      } else if (it.type === 'contour') {
        const { xs, ys } = grid(box, it.n || 160);
        const z = ys.map((y) => xs.map((x) => { const v = it.f(x, y); return isFinite(v) ? v : null; }));
        it.levels.forEach((c, i) => {
          const col = it.colors ? it.colors[i % it.colors.length] : color;
          traces.push({ type: 'contour', x: xs, y: ys, z, showscale: false, hoverinfo: 'skip', connectgaps: false,
            contours: { start: c, end: c, size: 1, coloring: 'lines', showlabels: it.labels !== false, labelfont: { size: 11, color: col } },
            colorscale: [[0, col], [1, col]], line: { width: 2.2 } });
        });
      } else if (it.type === 'curve') {
        const n = it.n || 300, xs = [], ys = [];
        for (let i = 0; i <= n; i++) { const p = it.fn(it.t[0] + ((it.t[1] - it.t[0]) * i) / n); xs.push(isFinite(p[0]) ? p[0] : null); ys.push(isFinite(p[1]) ? p[1] : null); }
        traces.push({ type: 'scatter', mode: 'lines', x: xs, y: ys, line: { color, width: it.width || 2.6, dash: it.dash || 'solid' }, name: it.name || '', showlegend: !!it.name, hoverinfo: 'skip' });
      } else if (it.type === 'point') {
        traces.push({ type: 'scatter', mode: it.label ? 'markers+text' : 'markers', x: [it.p[0]], y: [it.p[1]], text: [it.label || ''], textposition: it.pos || 'top right',
          textfont: { color: it.color || ink, size: 13 }, marker: { size: it.size || 9, color: it.open ? 'rgba(0,0,0,0)' : (it.color || ink), line: { color: it.color || ink, width: 2 } }, showlegend: false, hoverinfo: 'skip' });
      } else if (it.type === 'arrow') {
        annotations.push({ x: it.b[0], y: it.b[1], ax: it.a[0], ay: it.a[1], xref: 'x', yref: 'y', axref: 'x', ayref: 'y', showarrow: true,
          arrowhead: 2, arrowsize: 1.2, arrowwidth: it.width || 2.4, arrowcolor: color, text: it.label || '', font: { color, size: 13 } });
      }
    }
    return { traces, annotations };
  }
  function layout2D(spec, annotations) {
    const ink = cssVar('--ink', '#1c2230'), grid = cssVar('--line', '#e4e2d9'), muted = cssVar('--muted', '#747d90');
    const ax = (k, name) => ({ range: spec.box[k], zeroline: true, zerolinecolor: muted, zerolinewidth: 1.4, gridcolor: grid,
      tickfont: { size: 11, color: muted }, title: { text: name, font: { size: 13, color: ink } }, fixedrange: true });
    const layout = {
      margin: { l: 44, r: 12, t: 12, b: 40 }, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
      font: { family: 'Inter, system-ui, sans-serif', color: ink }, xaxis: ax(0, spec.xlabel || 'x'), yaxis: ax(1, spec.ylabel || 'y'),
      showlegend: spec.items.some((i) => i.name), legend: { x: 0, y: 1, bgcolor: 'rgba(0,0,0,0)', font: { size: 12 } },
      annotations, dragmode: false,
    };
    if (spec.equal !== false) { layout.yaxis.scaleanchor = 'x'; layout.yaxis.scaleratio = 1; }
    return layout;
  }

  async function render(el, spec) {
    el.classList.add('fig-loading');
    el.textContent = 'Loading graph…';
    try {
      const Plotly = await loadPlotly();
      el.textContent = '';
      el.classList.remove('fig-loading');
      if (spec.dim === 2) {
        const { traces, annotations } = buildTraces2D(spec);
        el.classList.add('fig-2d');
        await Plotly.newPlot(el, traces, layout2D(spec, annotations), { displayModeBar: false, responsive: true, staticPlot: true });
        return;
      }
      await Plotly.newPlot(el, buildTraces(spec), layoutFor(spec), { displayModeBar: false, responsive: true, scrollZoom: false });
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'fig-reset';
      reset.textContent = 'Reset view';
      reset.addEventListener('click', () => Plotly.relayout(el, { 'scene.camera': layoutFor(spec).scene.camera }));
      el.appendChild(reset);
      const hint = document.createElement('div');
      hint.className = 'fig-hint';
      hint.textContent = 'Drag to rotate';
      if (!spec.small) el.appendChild(hint);
    } catch (e) {
      el.classList.remove('fig-loading');
      el.textContent = 'The graph could not load (check your internet connection).';
    }
  }

  global.Plots = { render, planePolygon, lineRange };
})(window);

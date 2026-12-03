import { useEffect, useRef } from "react";

export default function GridPath() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = window.innerWidth < 640 ? 32 : 40;

    let cols = 0;
    let rows = 0;
    let walls: boolean[] = [];
    let start = 0;
    let target = 0;
    let order: number[] = [];
    let path: number[] = [];
    let shown = 0;
    let pathShown = 0;
    let hold = 0;
    let raf = 0;

    const at = (x: number, y: number) => y * cols + x;

    // Breadth-first search from start to target
    const solve = (): boolean => {
      const prev = new Int32Array(cols * rows).fill(-2);
      const queue = [start];
      prev[start] = -1;
      order = [];
      for (let q = 0; q < queue.length; q++) {
        const cur = queue[q];
        order.push(cur);
        if (cur === target) break;
        const x = cur % cols;
        const y = Math.floor(cur / cols);
        const next = [
          x > 0 ? cur - 1 : -1,
          x < cols - 1 ? cur + 1 : -1,
          y > 0 ? cur - cols : -1,
          y < rows - 1 ? cur + cols : -1,
        ];
        for (const n of next) {
          if (n >= 0 && !walls[n] && prev[n] === -2) {
            prev[n] = cur;
            queue.push(n);
          }
        }
      }
      path = [];
      if (prev[target] === -2) return false;
      for (let c = target; c !== -1; c = prev[c]) path.push(c);
      path.reverse();
      return true;
    };

    const randomTarget = () => {
      const x = Math.floor(cols * 0.45 + Math.random() * cols * 0.5);
      const y = Math.floor(Math.random() * rows);
      return at(Math.min(x, cols - 1), y);
    };

    const generate = () => {
      start = at(1, Math.floor(rows / 2));
      for (let attempt = 0; attempt < 15; attempt++) {
        const density = Math.max(0.05, 0.2 - attempt * 0.01);
        walls = Array.from({ length: cols * rows }, () => Math.random() < density);
        target = randomTarget();
        walls[start] = false;
        walls[target] = false;
        if (solve()) break;
      }
      shown = 0;
      pathShown = 0;
      hold = 0;
    };

    const retarget = (t: number) => {
      if (walls[t] || t === start) return;
      const old = target;
      target = t;
      if (solve()) {
        shown = 0;
        pathShown = 0;
        hold = 0;
      } else {
        target = old;
        solve();
      }
    };

    const rect = (i: number, inset: number) =>
      ctx.fillRect((i % cols) * CELL + inset, Math.floor(i / cols) * CELL + inset, CELL - inset * 2 + 1, CELL - inset * 2 + 1);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255,255,255,0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= cols; x++) {
        ctx.moveTo(x * CELL + 0.5, 0);
        ctx.lineTo(x * CELL + 0.5, h);
      }
      for (let y = 0; y <= rows; y++) {
        ctx.moveTo(0, y * CELL + 0.5);
        ctx.lineTo(w, y * CELL + 0.5);
      }
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.07)";
      walls.forEach((isWall, i) => isWall && rect(i, 3));

      const count = Math.min(Math.floor(shown), order.length);
      for (let k = 0; k < count; k++) {
        const age = count - k;
        const a = age < 50 ? 0.28 - age * 0.003 : 0.1;
        ctx.fillStyle = `rgba(101,117,255,${a})`;
        rect(order[k], 3);
      }

      ctx.fillStyle = "#A6F36B";
      const pCount = Math.min(Math.floor(pathShown), path.length);
      for (let k = 0; k < pCount; k++) rect(path[k], 12);

      // start point (filled) and target (ring)
      const sx = (start % cols) * CELL + CELL / 2;
      const sy = Math.floor(start / cols) * CELL + CELL / 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();

      const tx = (target % cols) * CELL + CELL / 2;
      const ty = Math.floor(target / cols) * CELL + CELL / 2;
      ctx.strokeStyle = "#A6F36B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tx, ty, 9, 0, Math.PI * 2);
      ctx.stroke();
    };

    const tick = () => {
      if (shown < order.length) shown += 1.4;
      else if (pathShown < path.length) pathShown += 0.8;
      else if (++hold > 150) generate();
      draw();
      raf = requestAnimationFrame(tick);
    };

    const showFinal = () => {
      shown = order.length;
      pathShown = path.length;
      draw();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      generate();
      if (reduce) showFinal();
    };

    const onPointerDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = Math.floor((e.clientX - r.left) / CELL);
      const y = Math.floor((e.clientY - r.top) / CELL);
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      retarget(at(x, y));
      if (reduce) showFinal();
    };

    resize();
    if (!reduce) raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    canvas.addEventListener("pointerdown", onPointerDown);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full cursor-crosshair" />;
}
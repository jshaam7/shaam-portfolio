import { useEffect, useRef } from "react";

// Horizontal sections of an illustrated bust. Front is positive Z.
// Height, half-width, depth, forward offset.
const sections = [
  [-0.51, 0.025, 0.025, 0],
  [-0.48, 0.145, 0.15, 0],
  [-0.425, 0.204, 0.213, 0],
  [-0.35, 0.216, 0.231, 0],
  [-0.29, 0.18, 0.203, 0],
  [-0.21, 0.171, 0.19, 0],
  [-0.155, 0.171, 0.2, 0.004],
  [-0.08, 0.143, 0.172, 0.023],
  [-0.02, 0.095, 0.12, 0.067],
  [0.005, 0.069, 0.068, 0.113],
];
const shoulders = [
  [-0.13, 0.109, 0.11, -0.025],
  [0.044, 0.111, 0.122, -0.03],
  [0.105, 0.16, 0.145, -0.024],
  [0.17, 0.332, 0.175, -0.02],
  [0.215, 0.408, 0.194, -0.023],
  [0.31, 0.469, 0.211, -0.02],
  [0.49, 0.52, 0.24, -0.03],
];

function sculpt(compact: boolean) {
  const points = [];
  const random = Math.random;
  for (const rings of [sections, shoulders]) {
    const head = rings === sections;
    const steps = compact ? 56 : 74;
    for (let j = 0; j < steps; j++) {
      const v =
        rings[0][0] + ((rings[rings.length - 1][0] - rings[0][0]) * j) / steps;
      const k = rings.findIndex((row) => row[0] > v);
      const lo = rings[k - 1],
        hi = rings[k];
      const mix = (i: number) =>
        lo[i] + ((hi[i] - lo[i]) * (v - lo[0])) / (hi[0] - lo[0]);
      const count = Math.ceil(mix(1) * (compact ? 360 : 490));
      for (let i = 0; i < count; i++) {
        const phase = random() * Math.PI * 2;
        const angle = ((i + random() * 0.45) * Math.PI * 2) / count;
        const nx = Math.sin(angle),
          nz = Math.cos(angle);
        const hair = head
          ? Math.min(
              1,
              Math.max(0, (-v - 0.256 + 0.034 * Math.sin(angle * 3)) * 17),
            )
          : 0;
        const wave =
          hair *
          (0.014 * Math.sin(7 * angle + v * 17) +
            0.009 * Math.cos(angle * 14 - v * 33) +
            0.016 * random());
        const fade = Math.max(0, (v - 0.22) / 0.27);
        if (random() < fade ** 1.65 || (!head && v < 0.026 && nz > 0.62))
          continue;
        const loose = random() < 0.075 + fade * 0.32;
        const scatter = loose
          ? 0.025 + random() ** 3 * 0.23
          : 0.003 + hair * 0.006;
        const ridge = head
          ? Math.exp(-((nx / 0.17) ** 2) - ((v + 0.15) / 0.043) ** 2) *
            Math.max(0, nz) *
            0.054
          : 0;
        const u = nx * (mix(1) + wave) + scatter * Math.cos(phase);
        const y =
          v +
          wave * 0.64 +
          scatter * Math.sin(phase) +
          (head ? u * 0.12 : -0.035 * Math.cos(angle * 2 + v * 10));
        const z =
          nz * (mix(2) + wave) + mix(3) + ridge + scatter * (random() - 0.5);
        points.push({
          u,
          y,
          z,
          nx,
          nz,
          phase,
          loose,
          glow: 0.4 + random() * 0.6,
          drift: loose ? 0.026 + random() * 0.052 : 0.004 + random() * 0.009,
        });
      }
    }
  }
  return points;
}

export default function Portrait() {
  const modal = useRef<HTMLDialogElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (
      location.hash ||
      location.search ||
      window.scrollY > 0 ||
      document.querySelector("dialog[open]")
    )
      return;
    const dialog = modal.current!,
      layer = canvas.current!;
    const ctx = layer.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const points = sculpt(innerWidth < 700);
    const palette = Array.from(
      { length: 48 },
      (_, i) =>
        `rgb(${Math.min(255, 64 + i * 7)},${Math.round(12 + i * 3.94)},${Math.round(4 + i * i * 0.045)})`,
    );
    let width = 0,
      height = 0,
      frame = 0,
      start = 0,
      active = false,
      x = 0,
      y = 0,
      px = 0,
      py = 0,
      hover = 0;
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      const c = ctx!;
      const still = reduced.matches;
      const t = still ? 0 : now * 0.001;
      const progress = start
        ? Math.max(0, Math.min(1, (now - start) / 920))
        : 0;
      if (start && (still || progress >= 1)) {
        dialog.close();
        return;
      }
      const ease = still ? 1 : 0.17;
      x += (px - x) * ease;
      y += (py - y) * ease;
      hover += (Number(active) - hover) * ease;
      const size = Math.min(
        width * 0.9,
        Math.max(90, height - 165) * 0.79,
        730,
      );
      const yaw =
        0.62 +
        (still
          ? 0
          : 0.39 * Math.sin(0.64 * t) + hover * (x / width - 0.5) * 0.87);
      const pitch = still
        ? 0
        : 0.06 * Math.sin(0.88 * t) + hover * (y / height - 0.5) * 0.37;
      const sy = Math.sin(yaw),
        cy = Math.cos(yaw),
        sp = Math.sin(pitch),
        cp = Math.cos(pitch);
      const radius = Math.min(width * 0.25, 144);
      const cx = width * 0.5,
        cy0 = height * 0.46 + size * 0.012 * Math.sin(t * 1.25);
      c.clearRect(0, 0, width, height);
      c.globalAlpha = 1 - progress * progress * (3 - 2 * progress);
      c.fillStyle = "#060607";
      c.fillRect(0, 0, width, height);
      c.globalAlpha = 1 - progress ** 2;
      for (const p of points) {
        const phase = p.phase + t * (0.65 + p.glow);
        const u = p.u + p.drift * Math.sin(phase);
        const v = p.y + p.drift * Math.cos(phase * 0.89 + p.phase);
        const depth = p.z * cy - u * sy;
        const z = depth * cp + v * sp;
        const scale = size / (1 - z * 0.6);
        let a = cx + scale * (u * cy + p.z * sy),
          b = cy0 + scale * (v * cp - depth * sp);
        if (hover > 0.005) {
          const dx = a - x,
            dy = b - y;
          const force =
            hover *
            Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / (radius * 1.55)) **
              2 *
            3;
          a += dx * force;
          b += dy * force;
        }
        if (start) {
          const q = Math.max(0, (progress - 0.19 * (1 - p.glow)) / 0.9);
          const distance = q * q * Math.max(width, height) * (0.51 + p.glow);
          const direction =
            Math.atan2(b - cy0, a - cx) + 0.64 * Math.sin(p.phase) + q * 0.45;
          a += distance * Math.cos(direction);
          b += distance * Math.sin(direction) - q * size * 0.15;
        }
        const facing = p.nz * cy - p.nx * sy;
        const rim = (1 - Math.abs(facing)) ** 2;
        const light = Math.min(
          47,
          Math.floor(
            (10 +
              rim * 38 +
              Math.max(0, facing) * 16 +
              Math.max(0, -p.nx) * 10) *
              p.glow *
              (p.loose ? 0.76 : 1),
          ),
        );
        const side =
          Math.max(0.7, scale / 245) *
          (p.loose ? 0.54 : 1) *
          (0.52 + light / 62);
        if (
          !start &&
          p.loose &&
          (b < height * 0.095 || b > height - Math.max(110, height * 0.14))
        )
          continue;
        c.fillStyle = palette[light];
        c.fillRect(a, b, side, side);
      }
      c.globalAlpha = 1;
      if (hover > 0.005) {
        c.globalCompositeOperation = "destination-out";
        const g = c.createRadialGradient(x, y, 0, x, y, radius);
        g.addColorStop(0, `rgba(0,0,0,${hover})`);
        g.addColorStop(0.63, `rgba(0,0,0,${hover * 0.94})`);
        g.addColorStop(1, "transparent");
        c.fillStyle = g;
        c.fillRect(0, 0, width, height);
        c.globalCompositeOperation = "source-over";
      }
      if (!still) queue();
    }
    function resize() {
      width = layer.clientWidth;
      height = layer.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.65);
      layer.width = width * ratio;
      layer.height = height * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      queue();
    }
    function move(e: PointerEvent) {
      if (start) return;
      px = e.clientX;
      py = e.clientY;
      if (!active) {
        x = px;
        y = py;
      }
      active = true;
      queue();
    }
    function leave() {
      active = false;
      queue();
    }
    function reveal() {
      if (start) return;
      start = performance.now();
      dialog.classList.add("dispersing");
      leave();
    }
    function stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", queue);
      layer.removeEventListener("pointermove", move);
      layer.removeEventListener("pointerdown", move);
      layer.removeEventListener("pointerleave", leave);
      dialog.querySelector("button")?.removeEventListener("click", reveal);
      dialog.removeEventListener("close", stop);
    }
    dialog.showModal();
    resize();
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", queue);
    layer.addEventListener("pointermove", move);
    layer.addEventListener("pointerdown", move);
    layer.addEventListener("pointerleave", leave);
    dialog.querySelector("button")?.addEventListener("click", reveal);
    dialog.addEventListener("close", stop);
    return () => {
      stop();
      dialog.close();
    };
  }, []);
  return (
    <dialog
      className="splash"
      ref={modal}
      aria-label="Shaam’s interactive portfolio introduction"
    >
      <canvas ref={canvas} aria-hidden="true" />
      <header>Shaam Purushothaman Jayakumaran</header>
      <footer>
        <small>Move or drag to peek through the pixels</small>
        <button>
          Reveal portfolio <span aria-hidden="true">↗</span>
        </button>
      </footer>
    </dialog>
  );
}

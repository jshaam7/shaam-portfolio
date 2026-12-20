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

function sculpt(compact: boolean, lite: boolean) {
  const points = [];
  const random = Math.random;
  for (const rings of [sections, shoulders]) {
    const head = rings === sections;
    const steps = lite ? 34 : compact ? 46 : 68;
    for (let j = 0; j < steps; j++) {
      const v =
        rings[0][0] + ((rings[rings.length - 1][0] - rings[0][0]) * j) / steps;
      const k = rings.findIndex((row) => row[0] > v);
      const lo = rings[k - 1],
        hi = rings[k];
      const mix = (i: number) =>
        lo[i] + ((hi[i] - lo[i]) * (v - lo[0])) / (hi[0] - lo[0]);
      const count = Math.ceil(mix(1) * (lite ? 214 : compact ? 302 : 450));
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
        const feature = (x: number, y: number, w: number, h: number) =>
          Math.exp(-(((Math.abs(nx) - x) / w) ** 2 + ((v - y) / h) ** 2));
        const brow = feature(0.39, -0.222, 0.28, 0.012),
          eyes = feature(0.39, -0.2, 0.21, 0.015),
          mouth = feature(0, -0.078 - 0.009 * nx * nx, 0.41, 0.008);
        const cheek = feature(0.55, -0.155, 0.29, 0.036);
        const face = head && nz > 0 && !loose;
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
          (head ? 0 : -0.035 * Math.cos(angle * 2 + v * 10));
        const z =
          nz * (mix(2) + wave) +
          mix(3) +
          ridge +
          (face
            ? 0.014 * brow - 0.02 * eyes + 0.016 * cheek + 0.008 * mouth
            : 0) +
          scatter * (random() - 0.5);
        points.push({
          u,
          y,
          z,
          nx,
          nz,
          phase,
          loose,
          glow:
            (0.4 + random() * 0.6) *
            (face
              ? 1 +
                1.2 * brow -
                0.86 * eyes +
                0.62 * cheek +
                1.2 * mouth +
                ridge * 20
              : 1),
          drift: loose ? 0.026 + random() * 0.052 : 0.004 + random() * 0.009,
        });
      }
    }
  }
  // Short arcs of brighter particles trace the brows, lids, ears and smile.
  for (const side of [-1, 1]) {
    const count = lite ? 18 : compact ? 28 : 44;
    for (let i = 0; i < count; i++) {
      const t = (i + random()) / count;
      const arc = Math.sin(t * Math.PI);
      function edge(x: number, y: number, z: number, brightness: number) {
        points.push({
          u: x * side + 0.005 * (random() - 0.5),
          y: y + 0.006 * (random() - 0.5),
          z,
          nx: x * side * 4,
          nz: 0.94,
          phase: random() * Math.PI * 2,
          loose: false,
          glow: brightness * (0.76 + random() * 0.46),
          drift: 0.0025,
        });
      }
      edge(
        0.024 + 0.094 * t,
        -0.222 - 0.014 * arc + 0.004 * t,
        0.201 - 0.054 * t * t,
        1.26,
      );
      edge(0.033 + 0.07 * t, -0.198 - 0.01 * arc, 0.192 - 0.035 * t * t, 1.15);
      edge(0.056 * t, -0.077 - 0.008 * t * t, 0.196 - 0.014 * t, 1.02);
      edge(
        0.011 + 0.012 * t * t,
        -0.195 + 0.069 * t,
        0.204 + 0.035 * arc,
        1.03,
      );
      edge(0.165 + 0.02 * arc, -0.209 + 0.087 * t, 0.015, 1.35);
    }
  }
  return points;
}

export interface PortraitFrame {
  width: number;
  height: number;
  ratio: number;
  now: number;
  light: boolean;
  still: boolean;
  lite: boolean;
  x: number;
  y: number;
  hover: number;
  progress: number;
}
export function renderer(canvas: HTMLCanvasElement | OffscreenCanvas) {
  const c = canvas.getContext("2d") as
    CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  if (!c) throw new Error("Canvas unavailable");
  let points: ReturnType<typeof sculpt>;
  let density = -1;
  const paper = Array.from(
    { length: 48 },
    (_, i) =>
      "rgb(" +
      Math.round(220 - i * 2) +
      "," +
      Math.round(140 - i * 2.6) +
      "," +
      Math.round(88 - i * 1.8) +
      ")",
  );
  const palette = Array.from(
    { length: 48 },
    (_, i) =>
      `rgb(${Math.min(255, 64 + i * 7)},${Math.round(12 + i * 3.94)},${Math.round(4 + i * i * 0.045)})`,
  );

  return ({
    width,
    height,
    ratio,
    now,
    light: daylight,
    still,
    lite,
    x,
    y,
    hover,
    progress,
  }: PortraitFrame) => {
    const nextDensity = lite ? 0 : width < 700 ? 1 : 2;
    if (density !== nextDensity) {
      points = sculpt(width < 700, lite);
      density = nextDensity;
    }
    if (
      canvas.width !== Math.floor(width * ratio) ||
      canvas.height !== Math.floor(height * ratio)
    ) {
      canvas.width = width * ratio;
      canvas.height = height * ratio;
    }
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    const t = still ? 0 : now * 0.001;
    const size = Math.min(width * 0.9, Math.max(90, height - 165) * 0.79, 730);
    const yaw = still
      ? 0
      : 0.15 * Math.sin(0.64 * Math.max(0, t - 1.6)) +
        hover * (x / width - 0.5) * 0.87;
    const pitch = still
      ? 0
      : 0.025 * Math.sin(0.88 * Math.max(0, t - 1.6)) +
        hover * (y / height - 0.5) * 0.37;
    const sy = Math.sin(yaw),
      cy = Math.cos(yaw),
      sp = Math.sin(pitch),
      cp = Math.cos(pitch);
    const radius = Math.min(width * 0.25, 144);
    const cx = width * 0.5,
      cy0 = height * 0.46 + size * 0.012 * Math.sin(t * 1.25);
    c.clearRect(0, 0, width, height);
    c.globalAlpha = 1 - progress * progress * (3 - 2 * progress);
    c.fillStyle = daylight ? "#f9f6ef" : "#060607";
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
          Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / (radius * 1.55)) ** 2 *
          3;
        a += dx * force;
        b += dy * force;
      }
      if (progress) {
        const q = Math.max(
          0,
          (progress - 0.19 * (1 - Math.min(1, p.glow))) / 0.9,
        );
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
          (10 + rim * 38 + Math.max(0, facing) * 16 + Math.max(0, -p.nx) * 10) *
            p.glow *
            (p.loose ? 0.76 : 1),
        ),
      );
      const side =
        Math.max(0.7, scale / (lite ? 160 : 245)) *
        (p.loose ? 0.54 : 1) *
        (0.52 + light / 62);
      if (
        !progress &&
        p.loose &&
        (b < height * 0.095 || b > height - Math.max(110, height * 0.14))
      )
        continue;
      c.fillStyle = (daylight ? paper : palette)[light];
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
  };
}

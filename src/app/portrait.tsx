import { useRef, useEffect } from "react";

export default function Portrait() {
  const modal = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (location.hash || location.search) return;
    const dialog = modal.current!,
      layer = canvas.current!;
    const ctx = layer.getContext("2d");
    if (!ctx) return;
    const img = new Image();
    let frame = 0,
      w = 0,
      h = 0,
      px = -999,
      py = -999,
      x = px,
      y = py,
      opacity = 0,
      active = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const particles: { u: number; v: number; z: number; light: number }[] = [];
    const colors = Array.from(
      { length: 64 },
      (_, i) =>
        `rgb(${Math.min(255, 50 + 5.7 * i)},${Math.round(8 + 2.55 * i)},${Math.round(i * 0.57)})`,
    );
    function paint() {
      frame = 0;
      const c = ctx!;
      const speed = reduced.matches ? 1 : 0.23;
      x += (px - x) * speed;
      y += (py - y) * speed;
      opacity += ((active ? 1 : 0) - opacity) * speed;
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#060607";
      c.fillRect(0, 0, w, h);
      const size = Math.min(w * 1.05, (h - 150) * 0.76, 710);
      const unit = size / 152;
      const tilt = reduced.matches ? 0 : opacity * (x / w - 0.5) * 0.58;
      const tiltY = reduced.matches ? 0 : opacity * (y / h - 0.5) * 0.32;
      const radius = Math.min(w * 0.26, 145);
      for (const p of particles) {
        let a = w / 2 + size * (p.u * Math.cos(tilt) + tilt * p.z),
          b = h * 0.455 + size * (p.v + tiltY * p.z);
        const dx = a - x,
          dy = b - y,
          d2 = dx * dx + dy * dy;
        if (!reduced.matches && d2 < radius * radius * 2.56) {
          const force =
            opacity * (1 - Math.sqrt(d2) / (radius * 1.6)) ** 2 * 2.8;
          a += dx * force;
          b += dy * force;
        }
        const side = unit * (0.42 + (0.46 * p.light) / 63);
        c.fillStyle = colors[p.light];
        c.fillRect(a, b, side, side);
      }
      if (opacity > 0.005) {
        c.globalCompositeOperation = "destination-out";
        const g = c.createRadialGradient(x, y, 0, x, y, radius);
        g.addColorStop(0, `rgba(0,0,0,${opacity})`);
        g.addColorStop(0.63, `rgba(0,0,0,${opacity * 0.94})`);
        g.addColorStop(1, "transparent");
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = "source-over";
      }
      if (
        Math.abs(px - x) + Math.abs(py - y) > 0.2 ||
        Math.abs(Number(active) - opacity) > 0.005
      )
        queue();
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resize() {
      w = layer.clientWidth;
      h = layer.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      layer.width = w * ratio;
      layer.height = h * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      queue();
    }
    function move(e: PointerEvent) {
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
    function stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      layer.removeEventListener("pointermove", move);
      layer.removeEventListener("pointerdown", move);
      layer.removeEventListener("pointerleave", leave);
      dialog.removeEventListener("close", stop);
    }
    img.onload = () => {
      if (
        location.hash ||
        window.scrollY > 0 ||
        document.querySelector("dialog[open]")
      )
        return;
      const sample = document.createElement("canvas");
      sample.width = 152;
      sample.height = 186;
      const s = sample.getContext("2d");
      if (!s) return;
      s.drawImage(img, 0, 0, 152, 186);
      const data = s.getImageData(0, 0, 152, 186).data;
      for (let row = 0; row < 186; row++)
        for (let col = 0; col < 152; col++) {
          const k = 4 * (row * 152 + col),
            r = data[k],
            g = data[k + 1],
            b = data[k + 2];
          const u = col / 152 - 0.5,
            v = (row - 93) / 152;
          if (
            col > 149 ||
            (r > 157 &&
              r > b &&
              r - b < 64 &&
              (row < 100 || Math.abs(u) > 0.175))
          )
            continue;
          const lum = (r * 0.35 + g * 0.5 + b * 0.15) / 255;
          const face = Math.max(
            0,
            1 - ((u - 0.015) / 0.24) ** 2 - ((v + 0.23) / 0.36) ** 2,
          );
          const z = 0.14 * Math.sqrt(face) + 0.065 * lum - 0.25 * u * u;
          // Scatter the lower edge so the portrait dissolves into the background.
          const fade = Math.max(0, (row - 148) / 38);
          if (Math.random() < fade * fade) continue;
          const scatter = fade * fade * 0.11;
          particles.push({
            u: u + scatter * (Math.random() - 0.5),
            v: v + scatter * (Math.random() - 0.5),
            z,
            light: Math.min(
              63,
              Math.round(9 + 58 * lum + 4 * face + Math.random() * 5),
            ),
          });
        }
      dialog.showModal();
      resize();
      window.addEventListener("resize", resize);
      layer.addEventListener("pointermove", move);
      layer.addEventListener("pointerdown", move);
      layer.addEventListener("pointerleave", leave);
      dialog.addEventListener("close", stop);
    };
    img.src = "/reveal.webp";
    return () => {
      img.onload = null;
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
        <button onClick={() => modal.current?.close()}>
          Reveal portfolio <span aria-hidden="true">↗</span>
        </button>
      </footer>
    </dialog>
  );
}

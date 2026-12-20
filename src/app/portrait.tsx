import { useEffect, useRef, useState } from "react";

export default function Portrait() {
  const photo = useRef<HTMLImageElement>(null),
    layer = useRef<HTMLCanvasElement>(null);
  const [clear, setClear] = useState(false);
  useEffect(() => {
    if (clear) return;
    const img = photo.current!,
      canvas = layer.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sample = document.createElement("canvas");
    const cols = 48,
      rows = 59,
      step = 12;
    sample.width = cols;
    sample.height = rows;
    const tiny = sample.getContext("2d");
    if (!tiny) return;
    let frame = 0,
      x = -500,
      y = -500;
    const tiles: { x: number; y: number; color: string; lift: number }[] = [];
    function draw() {
      let moving = false;
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      for (const tile of tiles) {
        const dx = tile.x - x,
          dy = tile.y - y,
          d = Math.hypot(dx, dy);
        const target = Math.max(0, Math.min(1, (170 - d) / 85));
        tile.lift += (target - tile.lift) * (reduced.matches ? 1 : 0.22);
        if (Math.abs(target - tile.lift) > 0.005) moving = true;
        const t = tile.lift;
        if (t > 0.995) continue;
        const offset = reduced.matches ? 0 : (38 * t) / (d || 1);
        const size = step * (1 - t * 0.65);
        const left = tile.x + dx * offset - size / 2,
          top = tile.y + dy * offset - size / 2;
        ctx!.globalAlpha = 0.92 * (1 - t);
        ctx!.fillStyle = "#091831";
        ctx!.fillRect(left, top + 1 + 5 * t, size, size);
        ctx!.fillStyle = tile.color;
        ctx!.fillRect(left, top, size - 0.6, size - 0.6);
      }
      frame = moving ? requestAnimationFrame(draw) : 0;
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function init() {
      if (tiles.length || !img.naturalWidth) return;
      tiny!.drawImage(img, 0, 0, cols, rows);
      const pixels = tiny!.getImageData(0, 0, cols, rows).data;
      for (let i = 0; i < cols * rows; i++) {
        const k = i * 4;
        tiles.push({
          x: ((i % cols) + 0.5) * step,
          y: (Math.floor(i / cols) + 0.5) * step,
          color: `rgb(${pixels[k]},${pixels[k + 1]},${pixels[k + 2]})`,
          lift: 0,
        });
      }
      queue();
    }
    function move(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      x = ((e.clientX - r.left) * canvas.width) / r.width;
      y = ((e.clientY - r.top) * canvas.height) / r.height;
      queue();
    }
    function leave() {
      x = y = -500;
      queue();
    }
    init();
    img.addEventListener("load", init);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      img.removeEventListener("load", init);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [clear]);
  return (
    <button
      className="pixelPortrait"
      onClick={() => setClear((v) => !v)}
      aria-label={clear ? "Show pixels" : "Reveal portrait"}
    >
      <img
        ref={photo}
        src="/reveal.webp"
        width="800"
        height="978"
        alt="Shaam smiling in a blue blazer"
      />
      {!clear && (
        <canvas ref={layer} width="576" height="708" aria-hidden="true" />
      )}
      <span>
        {clear ? "Pixels" : "Reveal"} {clear ? "▦" : "↗"}
      </span>
    </button>
  );
}

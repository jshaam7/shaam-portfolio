"use client";
import { useEffect, useRef } from "react";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
};

export default function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let seededWidth = 0;
    let seededHeight = 0;
    let dpr = 1;
    let raf = 0;
    let started = false;
    let last = 0;
    let nodes: NodePoint[] = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let palette = { dot: "#ff261e", line: "#8a8a92", cool: "#b4b4bc" };

    function readTheme() {
      const style = getComputedStyle(document.documentElement);
      palette = {
        dot: style.getPropertyValue("--particle").trim() || "#ff261e",
        line: style.getPropertyValue("--particle-line").trim() || "#8a8a92",
        cool: style.getPropertyValue("--cool").trim() || "#b4b4bc",
      };
    }

    // Keep a loose group in the open space below the tour as the page scrolls.
    const body = canvas.parentElement?.querySelector(".folio-body");
    const tour = body?.querySelector(".quickTour");
    const heading = body?.querySelector('[data-section="1"] h2');
    let gap: NodePoint[] = [];
    let gapY = 0;
    let amplitude = 0;
    let phase = 0;

    function measureGap() {
      if (!body || !tour || !heading) return;
      const start = tour.getBoundingClientRect().bottom;
      const end = heading.getBoundingClientRect().top;
      gapY = (start + end) / 2 + body.scrollTop;
      amplitude = Math.min(32, (end - start) * 0.38);
      if (reduced.matches && started) renderFrame(true);
    }

    function seed() {
      const count = width < 640 ? 30 : width < 1024 ? 48 : 68;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: i % 6 === 0 ? 2.4 : 1.5,
        accent: i % 5 === 0,
      }));
      gap = Array.from({ length: width < 640 ? 5 : 9 }, (_, i) => ({
        x: 0, y: 0, vx: 0, vy: 0, r: i % 3 ? 1.4 : 2, accent: i % 5 === 1,
      }));
    }

    function resize() {
      if (!canvas) return;
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const shouldReseed =
        nodes.length === 0 ||
        Math.abs(nextWidth - seededWidth) > 24 ||
        Math.abs(nextHeight - seededHeight) > 120;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      readTheme();
      if (shouldReseed) {
        seededWidth = nextWidth;
        seededHeight = nextHeight;
        seed();
      }
      measureGap();
      renderFrame(true);
    }

    function renderFrame(staticOnly: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.dataset.theme === "light";
      const linkDist = width < 640 ? 115 : 165;
      const pointerDist = 190;

      for (const n of nodes) {
        if (!staticOnly) {
          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < pointerDist * pointerDist) {
              const dist = Math.sqrt(distSq);
              const force = ((pointerDist - dist) / pointerDist) * 0.045;
              n.vx += (dx / dist) * force;
              n.vy += (dy / dist) * force;
            }
          }
          n.vx *= 0.992;
          n.vy *= 0.992;
          const speed = Math.hypot(n.vx, n.vy);
          if (speed < 0.12) {
            n.vx += (Math.random() - 0.5) * 0.04;
            n.vy += (Math.random() - 0.5) * 0.04;
          } else if (speed > 0.9) {
            n.vx = (n.vx / speed) * 0.9;
            n.vy = (n.vy / speed) * 0.9;
          }
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }
      }

      const y = gapY - (body?.scrollTop ?? 0);
      const showGap = amplitude > 6 && y > -40 && y < height + 40;
      if (!staticOnly) phase += 0.012;
      if (showGap) {
        const step = Math.min(74, width * 0.68 / (gap.length - 1));
        gap.forEach((point, i) => {
          point.x = width * 0.48 + step * (i - (gap.length - 1) / 2 + 0.32 * Math.sin(phase + i * 2.3));
          point.y = y + amplitude * Math.cos(phase * 1.4 + i * 2.6);
        });
      }
      const visible = showGap ? nodes.concat(gap) : nodes;
      ctx.lineWidth = 1;
      for (let i = 0; i < visible.length; i++) {
        const a = visible[i];
        for (let j = i + 1; j < visible.length; j++) {
          const b = visible[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (isLight ? 0.22 : 0.34);
            ctx.strokeStyle = palette.line;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < pointerDist) {
            ctx.strokeStyle = palette.dot;
            ctx.globalAlpha = (1 - pd / pointerDist) * (isLight ? 0.34 : 0.56);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const n of visible) {
        ctx.fillStyle = n.accent ? palette.dot : palette.line;
        ctx.globalAlpha = n.accent
          ? isLight
            ? 0.62
            : 0.88
          : isLight
            ? 0.38
            : 0.62;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function loop(now: number) {
      raf = 0;
      if (document.hidden || reduced.matches) return;
      if (now - last >= 30) {
        last = now;
        renderFrame(false);
      }
      raf = requestAnimationFrame(loop);
    }

    function schedule() {
      if (!raf && !document.hidden && !reduced.matches) {
        raf = requestAnimationFrame(loop);
      }
    }

    function onMove(e: PointerEvent) {
      pointer = { x: e.clientX, y: e.clientY, active: true };
    }
    function onLeave() {
      pointer.active = false;
    }
    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        schedule();
      }
    }

    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (reduced.matches) renderFrame(true);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    function onScroll() {
      if (reduced.matches && started) renderFrame(true);
    }
    const layout = new ResizeObserver(measureGap);
    const hero = body?.querySelector(".greeting");
    if (hero) layout.observe(hero);
    body?.addEventListener("scroll", onScroll, { passive: true });

    const boot = setTimeout(() => {
      started = true;
      resize();
      if (!reduced.matches) schedule();
    }, 120);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    function onMotionChange() {
      if (!started) return;
      if (reduced.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        renderFrame(true);
      } else {
        schedule();
      }
    }
    reduced.addEventListener("change", onMotionChange);

    return () => {
      reduced.removeEventListener("change", onMotionChange);
      clearTimeout(boot);
      cancelAnimationFrame(raf);
      layout.disconnect();
      body?.removeEventListener("scroll", onScroll);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambientField" aria-hidden="true" />;
}

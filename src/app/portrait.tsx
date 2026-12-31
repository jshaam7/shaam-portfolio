import { useEffect, useRef } from "react";
import { ThemeSwitch } from "./identity";
import { renderer, type PortraitFrame } from "./portrait-scene";

export default function Portrait({ onClose }: { onClose: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = modal.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    let lite = Boolean(
      device.connection?.saveData ||
      (device.hardwareConcurrency || 8) <= 4 ||
      (device.deviceMemory || 8) <= 4,
    );
    let width = 0,
      height = 0,
      frame = 0,
      start = 0,
      last = -Infinity,
      active = false,
      x = 0,
      y = 0,
      px = 0,
      py = 0,
      hover = 0;
    let worker: Worker | undefined,
      fallback: ReturnType<typeof renderer> | undefined;
    let busy = false,
      slow = 0,
      stopped = false;
    const backdrop = dialog.querySelector("header")!;
    function keyboard(event: KeyboardEvent) {
      if (event.target === dialog && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        reveal();
      }
    }
    function activate(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a, .theme-toggle")) return;
      reveal();
    }
    const appearance = new MutationObserver(resize);
    appearance.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const born = performance.now();
    // A transferred canvas cannot be reused on remount or after a worker error.
    function makeLayer() {
      const node = document.createElement("canvas");
      node.setAttribute("aria-hidden", "true");
      node.style.background = "#060607";
      dialog.prepend(node);
      return node;
    }
    let layer = makeLayer();
    function queue() {
      if (!stopped && !document.hidden && !frame && dialog.open)
        frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      const still = reduced.matches;
      if (start && (still || now - start >= 920)) {
        dialog.close();
        return;
      }
      // Never queue stale frames behind the worker. Keep a slower cadence while idle.
      const interval = 1000 / (lite ? 20 : 30);
      const idle =
        !start &&
        !still &&
        ((!active && hover < 0.005) ||
          (active &&
            hover > 0.995 &&
            Math.abs(x - px) + Math.abs(y - py) < 0.1));
      if (busy || (idle && now - last < interval - 0.6)) {
        queue();
        return;
      }
      last = now;
      const ease = still ? 1 : 0.17;
      x += (px - x) * ease;
      y += (py - y) * ease;
      hover += (Number(active) - hover) * ease;
      if (hover > 0.005) {
        backdrop.style.maskImage = `radial-gradient(circle ${Math.min(width * 0.25, 144)}px at ${x}px ${y}px, rgba(0,0,0,${1 - hover}) 60%, black)`;
      } else if (backdrop.style.maskImage) backdrop.style.maskImage = "";
      const input: PortraitFrame = {
        width,
        height,
        ratio: Math.min(devicePixelRatio, lite ? 1 : 1.5),
        now: now - born,
        light: document.documentElement.dataset.theme === "light",
        still,
        lite,
        x,
        y,
        hover,
        progress: start ? Math.max(0, (now - start) / 920) : 0,
      };
      if (worker) {
        busy = true;
        worker.postMessage(input);
      } else {
        fallback?.(input);
        layer.style.background = "";
      }
      if (!still) queue();
    }
    function resize() {
      width = layer.clientWidth;
      height = layer.clientHeight;
      last = -Infinity;
      queue();
    }
    function move(e: PointerEvent) {
      if (start || e.target !== layer) return;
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
    let touchStart = 0;
    function swipe(e: PointerEvent) {
      if (e.pointerType !== "touch" || e.target !== layer) return;
      if (e.type === "pointerdown") touchStart = e.clientY;
      else if (touchStart - e.clientY > 70) reveal();
    }
    function scrollIn(e: WheelEvent) {
      if (!e.ctrlKey && e.deltaY > 6) reveal();
    }
    function visibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        active = false;
        hover = 0;
      } else resize();
    }
    function stop() {
      stopped = true;
      appearance.disconnect();
      worker?.terminate();
      cancelAnimationFrame(frame);
      layer.remove();
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", queue);
      document.removeEventListener("visibilitychange", visibility);
      dialog.removeEventListener("pointermove", move);
      dialog.removeEventListener("pointerdown", move);
      dialog.removeEventListener("pointerout", leave);
      dialog.removeEventListener("pointerdown", swipe);
      dialog.removeEventListener("pointerup", swipe);
      dialog.removeEventListener("wheel", scrollIn);
      dialog.removeEventListener("click", activate);
      dialog.removeEventListener("keydown", keyboard);
      dialog.removeEventListener("close", stop);
    }
    function local() {
      if (stopped) return;
      worker?.terminate();
      worker = undefined;
      busy = false;
      layer.remove();
      layer = makeLayer();
      lite = true;
      try {
        fallback = renderer(layer);
        resize();
      } catch {
        dialog.close();
      }
    }
    dialog.classList.remove("dispersing");
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    dialog.addEventListener("close", stop);
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", queue);
    document.addEventListener("visibilitychange", visibility);
    dialog.addEventListener("pointermove", move);
    dialog.addEventListener("pointerdown", move);
    dialog.addEventListener("pointerout", leave);
    dialog.addEventListener("pointerdown", swipe);
    dialog.addEventListener("pointerup", swipe);
    dialog.addEventListener("wheel", scrollIn, { passive: true });
    dialog.addEventListener("click", activate);
    dialog.addEventListener("keydown", keyboard);
    if (layer.transferControlToOffscreen && typeof Worker !== "undefined") {
      try {
        worker = new Worker(new URL("./portrait.worker.ts", import.meta.url));
        worker.onerror = local;
        worker.onmessage = () => {
          layer.style.background = "";
          busy = false;
          if (!lite && performance.now() - last > 40 && ++slow >= 5)
            lite = true;
        };
        const surface = layer.transferControlToOffscreen();
        worker.postMessage(surface, [surface]);
        resize();
      } catch {
        local();
      }
    } else local();
    return () => {
      stop();
      dialog.close();
    };
  }, []);
  return (
    <dialog
      className="splash"
      ref={modal}
      onClose={(e) => {
        if (!e.currentTarget.open) onClose();
      }}
      aria-label="Shaam’s interactive portfolio introduction"
    >
      <ThemeSwitch />
      <header className="nameBackdrop">
        <span>Shaam</span>
      </header>
      <footer>
        <small>AI Analyst Co-op · BC Public Service</small>
        <div>
          <span>Click to reveal portfolio</span>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            title="Opens in a new tab"
          >
            Résumé ↗
          </a>
        </div>
      </footer>
    </dialog>
  );
}

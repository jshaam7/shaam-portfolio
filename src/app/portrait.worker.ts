import { renderer, type PortraitFrame } from "./portrait-scene";

let paint: ReturnType<typeof renderer>;
self.onmessage = ({ data }: MessageEvent<OffscreenCanvas | PortraitFrame>) => {
  if (data instanceof OffscreenCanvas) paint = renderer(data);
  else {
    paint(data);
    self.postMessage("ready");
  }
};

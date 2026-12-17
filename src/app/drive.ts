import * as T from "three";

export function drive(
  host: HTMLDivElement,
  keys: Set<string>,
  colors: string[],
  open: (i: number) => void,
) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  host.prepend(renderer.domElement);
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-20, 20, 12, -12, 0.1, 160);
  cam.position.set(6, 38, 48);
  cam.lookAt(0, 1, 0);
  scene.add(new T.HemisphereLight(0xbddcff, 0x8271cd, 1.8));
  const sun = new T.DirectionalLight(0xffebff, 2.2);
  sun.position.set(5, 10, 6);
  scene.add(sun);
  const texture = document.createElement("canvas");
  texture.width = texture.height = 128;
  const ctx = texture.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#ffffff88");
  gradient.addColorStop(1, "#ffffff00");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const glow = new T.CanvasTexture(texture);
  const lights = colors.map((color) => {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        color,
        map: glow,
        blending: T.AdditiveBlending,
        depthWrite: false,
        opacity: 0.54,
      }),
    );
    sprite.scale.set(8, 6, 1);
    scene.add(sprite);
    return sprite;
  });
  const car = new T.Group();
  scene.add(car);
  const cube = new T.BoxGeometry(),
    mat = new T.MeshStandardMaterial(),
    lit = new T.MeshBasicMaterial();
  const blocks = new T.InstancedMesh(cube, mat, 2000),
    neon = new T.InstancedMesh(cube, lit, 2000);
  scene.add(blocks, neon);
  const dummy = new T.Object3D();
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    bright = false,
    rot = 0,
  ) {
    const m = bright ? neon : blocks;
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.y = rot;
    dummy.updateMatrix();
    m.setMatrixAt(m.count, dummy.matrix);
    m.setColorAt(m.count++, new T.Color(c));
  }
  function part(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
  ) {
    const m = new T.Mesh(cube, new T.MeshBasicMaterial({ color }));
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    car.add(m);
  }
  part(0, 0.36, 0, 1.95, 0.48, 1.06, "#ff5226");
  part(-0.09, 0.72, 0, 1, 0.42, 0.94, "#271e46");
  part(-0.09, 0.95, 0, 0.84, 0.1, 1, "#ffad37");
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      part(0.61 * end, 0.24, 0.51 * side, 0.44, 0.45, 0.18, "#08071c");
    part(0.98, 0.45, 0.34 * side, 0.08, 0.22, 0.28, "#fffac0");
    part(-0.98, 0.42, 0.34 * side, 0.08, 0.18, 0.28, "#ff1763");
  }
  const lamp = new T.PointLight(0xff5722, 7, 3);
  lamp.position.y = 0.9;
  car.add(lamp);
  const ringGeo = new T.TorusGeometry(1, 0.085, 8, 48);
  const landmarks = colors.map((color) => {
    const m = new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color }));
    scene.add(m);
    return m;
  });
  const markers = host.querySelectorAll<HTMLButtonElement>(".marker");
  let narrow = false,
    X = 0,
    Z = 0,
    sites: number[][] = [],
    last = -1;
  const navy = "#23234c",
    dark = "#11132d",
    roof = "#4b507c";
  function build() {
    narrow = host.clientWidth / host.clientHeight < 1.5;
    X = narrow ? 10 : 15;
    Z = narrow ? 14 : 9;
    const width = narrow ? 26 : 37,
      height = (width * host.clientHeight) / host.clientWidth;
    Object.assign(cam, {
      left: -width / 2,
      right: width / 2,
      top: height / 2,
      bottom: -height / 2,
    });
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    renderer.setSize(host.clientWidth, host.clientHeight);
    blocks.count = neon.count = 0;
    box(0, -0.85, 0, X * 2, 1.6, Z * 2, dark);
    box(0, -0.6, 0, X * 2 + 0.04, 0.08, Z * 2 + 0.04, "#8657ff", true);
    box(0, -0.08, 0, X * 2, 0.16, Z * 2, "#242442");
    for (let i = -X + 1; i < X; i++)
      box(i, 0.02, 0, 0.5, 0.03, 0.075, "#bec3ed", true);
    for (let i = -Z + 1; i < Z; i++)
      for (const x of narrow ? [0] : [-5, 5])
        box(x, 0.02, i, 0.08, 0.03, 0.52, "#929dc5", true);
    sites = colors.map((c, i) => {
      const x = narrow ? (i % 2) * 10 - 5 : (i % 3) * 10 - 10,
        z = narrow ? Math.floor(i / 2) * 9 - 9 : i < 3 ? -4.8 : 4.8;
      const h = [3.8, 4, 3.1, 2.3, 3, 2.8][i];
      box(x, 0.16, z, 7, 0.3, 5.7, roof);
      box(x, 0.32, z, 6.8, 0.05, 5.5, navy);
      box(x, 0.36, z + 2.76, 6.7, 0.07, 0.065, c, true);
      const tower = (a: number, b: number, w: number, t: number, d: number) => {
        box(x + a, 0.35 + t / 2, z + b, w, t, d, navy);
        box(x + a, 0.37 + t, z + b, w + 0.12, 0.15, d + 0.12, c, true);
        box(x + a, 0.49 + t, z + b, w, 0.15, d, roof);
        for (let y = 0.75; y < t + 0.1; y += 0.53) {
          for (let j = 0; j < Math.floor(w / 0.46); j++)
            if ((j + Math.floor(y * 3) + i) % 4)
              box(
                x + a - w / 2 + 0.27 + j * 0.46,
                y,
                z + b + d / 2,
                0.26,
                0.22,
                0.04,
                c,
                true,
              );
          box(x + a + w / 2, y, z + b, 0.04, 0.12, d * 0.83, c, true);
        }
      };
      if (i === 0 || i === 5) {
        for (let k = -1; k <= 1; k++)
          tower(
            k * 1.55,
            -0.45,
            1.32,
            h - (i === 0 ? Math.abs(k) : 1 - k) * 0.84,
            2.5,
          );
      } else if (i === 1 || i === 4) {
        tower(0, -0.5, 4, h - 1.5, 2.7);
        const ring = landmarks[i];
        ring.visible = true;
        ring.position.set(x, h, z - 0.5);
        ring.rotation.y = 0.3;
        box(x, h, z - 0.5, 0.85, 0.85, 0.85, c, true, 0.7);
      } else if (i === 2) {
        for (let k = 0; k < 4; k++) {
          box(
            x,
            k * 0.75 + 0.72,
            z - 0.5,
            4.2,
            0.69,
            2.65,
            roof,
            false,
            k * 0.14,
          );
          box(x, k * 0.75 + 1.06, z - 0.5, 4.25, 0.075, 2.7, c, true, k * 0.14);
        }
      } else {
        tower(-1.6, -0.6, 1.9, 2, 2);
        for (let k = 0; k < 2; k++) {
          const m = landmarks[k ? 3 : 0];
          m.position.set(x + 0.25 + k * 1.85, 1.25, z + 0.1);
          m.scale.setScalar(0.84);
          m.visible = true;
        }
        box(x + 1.15, 1.8, z + 0.1, 2, 0.15, 0.18, c, true);
      }
      for (const s of [-1, 1]) {
        box(x + s * 2.9, 1, z + 1.95, 0.08, 1.4, 0.08, dark);
        box(x + s * 2.9, 1.77, z + 1.95, 0.24, 0.44, 0.24, c, true);
        for (let j = 0; j < 3; j++)
          box(
            x + s * 2.9,
            0.68 + j * 0.42,
            z - 1.5,
            0.95 - j * 0.24,
            0.55,
            0.95 - j * 0.24,
            "#22727a",
            false,
            0.6,
          );
      }
      const v = (
        z > 0
          ? new T.Vector3(x, 0, z + 3.35)
          : new T.Vector3(x, h + 1.65, z - 0.55)
      ).project(cam);
      lights[i].position.set(x, 1.8, z + 1.8);
      markers[i].style.left = (v.x + 1) * 50 + "%";
      markers[i].style.top = (1 - v.y) * 50 + "%";
      return [x, z];
    });
    landmarks[2].visible = landmarks[5].visible = false;
    for (const m of [blocks, neon]) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor!.needsUpdate = true;
      m.computeBoundingSphere();
    }
    car.position.set(0, 0, 0);
    last = -1;
    renderer.render(scene, cam);
  }
  const observer = new ResizeObserver(build);
  observer.observe(host);
  build();
  const velocity = new T.Vector2();
  let frame = 0,
    then = 0;
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.045, (now - then) / 1000);
    then = now;
    if (!keys.size && velocity.length() < 0.03) return;
    const key = (s: string) => Number(keys.has(s));
    const input = new T.Vector2(
      key("Right") - key("Left"),
      key("Down") - key("Up"),
    ).normalize();
    velocity.lerp(input.multiplyScalar(8), 1 - Math.exp(-12 * dt));
    const p = car.position;
    p.x = T.MathUtils.clamp(p.x + velocity.x * dt, -X + 1, X - 1);
    p.z = T.MathUtils.clamp(p.z + velocity.y * dt, -Z + 1, Z - 1);
    car.rotation.y = -Math.atan2(velocity.y, velocity.x);
    const hit = sites.findIndex(
      ([x, z]) => Math.abs(p.x - x) < 3.85 && Math.abs(p.z - z) < 3.22,
    );
    if (hit >= 0 && hit !== last) {
      velocity.set(0, 0);
      open(hit);
    }
    if (hit >= 0) {
      const [x, z] = sites[hit];
      if (Math.abs(p.x - x) - 3.85 > Math.abs(p.z - z) - 3.22)
        p.x = x + Math.sign(p.x - x) * 3.84;
      else p.z = z + Math.sign(p.z - z) * 3.21;
    }
    last = hit;
    renderer.render(scene, cam);
  }
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    blocks.dispose();
    neon.dispose();
    cube.dispose();
    ringGeo.dispose();
    glow.dispose();
    lights.forEach((l) => l.material.dispose());
    scene.traverse((m) => {
      if (m instanceof T.Mesh) m.material.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}

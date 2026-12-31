import { life } from "./life";
import { destinations } from "./stops";
import { avenue } from "./avenue";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as T from "three";

export function drive(
  host: HTMLDivElement,
  keys: Set<string>,
  colors: string[],
  open: (i: number) => void,
  mode: { current: boolean },
  foot: { current: boolean },
) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  host.prepend(renderer.domElement);
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-20, 20, 12, -12, 0.1, 160);
  cam.position.set(6, 38, 48);
  cam.lookAt(0, 1, 0);
  const ambient = new T.HemisphereLight(0xfff5e5, 0xafad9b, 1.8);
  scene.add(ambient);
  const sun = new T.DirectionalLight(0xffebff, 2.2);
  sun.position.set(5, 10, 6);
  scene.add(sun);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  sun.position.set(16, 12, 4);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -15,
    right: 15,
    top: 22,
    bottom: -22,
    far: 65,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.035;
  const streets = avenue(() => render());
  scene.add(streets.group);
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
        opacity: 0.08,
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
  const blocks = new T.InstancedMesh(cube, mat, 5000),
    neon = new T.InstancedMesh(cube, lit, 5000);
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
    const m = new T.Mesh(
      new RoundedBoxGeometry(w, h, d, 2, Math.min(0.125, h * 0.31)),
      new T.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.24 }),
    );
    m.castShadow = true;
    m.position.set(x, y, z);

    car.add(m);
  }
  part(0, 0.36, 0, 1.95, 0.48, 1.06, "#995038");
  part(-0.09, 0.72, 0, 1, 0.42, 0.94, "#253436");
  part(-0.09, 0.95, 0, 0.84, 0.1, 1, "#c28b61");
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      const wheel = new T.Mesh(
        new T.CylinderGeometry(0.24, 0.24, 0.19, 32),
        new T.MeshStandardMaterial({ color: 0x181a19 }),
      );
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(0.61 * end, 0.24, 0.51 * side);
      wheel.castShadow = true;
      car.add(wheel);
      const rim = new T.Mesh(
        new T.CylinderGeometry(0.145, 0.145, 0.2, 24),
        new T.MeshStandardMaterial({ color: 0x91877d, metalness: 0.42 }),
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.copy(wheel.position);
      car.add(rim);
    }
    part(0.98, 0.45, 0.34 * side, 0.08, 0.22, 0.28, "#fffac0");
    part(-0.98, 0.42, 0.34 * side, 0.08, 0.18, 0.28, "#ff1763");
  }
  // Rear grille, bumper, wing, light bars and cabin trim.
  part(-0.99, 0.23, 0, 0.09, 0.13, 1.08, "#18152f");
  part(-1, 0.46, 0, 0.08, 0.19, 1.02, "#311832");
  part(-1.05, 0.46, 0, 0.035, 0.04, 0.94, "#fb285d");
  part(-1.055, 0.32, 0, 0.02, 0.09, 0.25, "#ffe7ac");
  part(-0.9, 0.75, 0, 0.18, 0.045, 1.26, "#934833");
  for (const side of [-1, 1]) {
    part(-0.9, 0.65, side * 0.39, 0.08, 0.17, 0.044, "#171224");
    part(-1.06, 0.48, side * 0.36, 0.025, 0.075, 0.24, "#ffa0a2");
    part(-1.055, 0.215, side * 0.4, 0.05, 0.075, 0.14, "#807795");
    part(-0.08, 0.74, side * 0.468, 1.04, 0.33, 0.055, "#131630");
    part(0.16, 0.69, side * 0.59, 0.17, 0.07, 0.18, "#ff7941");
    part(0, 0.58, side * 0.53, 1.87, 0.055, 0.025, "#ffae5c");
  }
  part(-0.6, 0.88, 0, 0.04, 0.035, 0.65, "#43352c");
  const crowd = life(streets.group, -1);
  const traffic = [0x335458, 0xdfd5bb].map((paint, i) => {
    const vehicle = car.clone();
    const body = vehicle.children[0] as T.Mesh<
      T.BufferGeometry,
      T.MeshStandardMaterial
    >;
    body.material = body.material.clone();
    body.material.color.setHex(paint);
    vehicle.rotation.y = Math.PI;
    vehicle.position.set(-2 + i * 64, 0, -0.92);
    vehicle.scale.set(1, 0.94 + i * 0.08, 0.9);
    streets.group.add(vehicle);
    return vehicle;
  });
  let clock = 0,
    previous = 0;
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
    sites: number[][] = [];

  const navy = "#61594e",
    dark = "#292e2d",
    roof = "#918b7d";
  let following = false,
    walking = false;
  const person = new T.Vector3();
  car.position.set(-17, 0, 0.68);
  const pins: T.Vector3[] = [];
  const street = new T.PerspectiveCamera(64, 1, 0.08, 120);
  const haze = new T.FogExp2("#d6b897", 0.044);
  let yaw = 0,
    drag: number | null = null;
  const canvas = renderer.domElement;
  canvas.style.touchAction = "none";
  canvas.onpointerdown = (e) => {
    if (following) {
      canvas.setPointerCapture(e.pointerId);
      drag = e.clientX;
    }
  };
  canvas.onpointermove = (e) => {
    if (drag !== null && following) {
      yaw += (drag - e.clientX) * 0.006;
      drag = e.clientX;
      render();
    }
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  const skyCanvas = document.createElement("canvas");
  skyCanvas.width = 2;
  skyCanvas.height = 128;
  const sky = new T.CanvasTexture(skyCanvas);
  sky.colorSpace = T.SRGBColorSpace;
  const skyContext = skyCanvas.getContext("2d")!;
  const night = () =>
    document.documentElement.dataset.theme === "dark" ? 1 : 0;
  let level = night();
  function illuminate() {
    const blend = (a: number, b: number) =>
      new T.Color(a).lerp(new T.Color(b), level);
    ambient.color.copy(blend(0xfffaf0, 0x91b9ff));
    ambient.intensity = 1.95 - 0.94 * level;
    sun.color.copy(blend(0xffeed6, 0x839fee));
    sun.intensity = 2.22 - 1.48 * level;
    haze.color.copy(blend(0xf7d9b0, 0x212746));
    streets.setNight(level);
    const gradient = skyContext.createLinearGradient(0, 0, 0, 128);
    gradient.addColorStop(0, blend(0x80c6f6, 0x060c27).getStyle());
    gradient.addColorStop(0.52, haze.color.getStyle());
    gradient.addColorStop(1, haze.color.getStyle());
    skyContext.fillStyle = gradient;
    skyContext.fillRect(0, 0, 2, 128);
    sky.needsUpdate = true;
  }
  illuminate();

  const pathMaterial = new T.MeshBasicMaterial({
    color: 0x4ee2ff,
    transparent: true,
    opacity: 0.85,
  });
  const streetPath = new T.Mesh(cube, pathMaterial);
  const doorPath = new T.Mesh(cube, pathMaterial);
  scene.add(streetPath, doorPath);
  let destination = -1,
    previousRoute = "";
  function navigate(e: Event) {
    const id = (e as CustomEvent<number>).detail;
    destination = destinations.includes(id) ? id : -1;
    previousRoute = "";
    if (following) render();
  }
  host.addEventListener("navigate", navigate);
  function route(x: number, z: number) {
    streetPath.visible = doorPath.visible = following && destination !== -1;
    if (!following) {
      previousRoute = "";
      return;
    }
    const distanceTo = (i: number) =>
      Math.hypot(sites[i][0] - x, Math.sign(sites[i][1]) * 2 - z);
    const id =
      destination === -1
        ? destinations.reduce((a, b) => (distanceTo(a) < distanceTo(b) ? a : b))
        : destination;
    const [door, side] = sites[id];
    const dz = Math.sign(side) * 2 - z;
    const dx = door - x;
    if (streetPath.visible) {
      streetPath.position.set(x + dx / 2, 0.054, z);
      streetPath.scale.set(Math.abs(dx) + 0.12, 0.015, 0.12);
      doorPath.position.set(door, 0.055, z + dz / 2);
      doorPath.scale.set(0.12, 0.015, Math.abs(dz));
    }
    const distance = Math.round(distanceTo(id));
    const near = Math.abs(dx) < 1.9 && (!walking || Math.abs(dz) < 2.9);
    const bearing = walking ? yaw : 0;
    const forward = dx * Math.cos(bearing) + dz * Math.sin(bearing);
    const right = dz * Math.cos(bearing) - dx * Math.sin(bearing);
    const direction =
      Math.abs(forward) > Math.abs(right)
        ? forward > 0
          ? "Ahead"
          : "Behind"
        : right > 0
          ? "Right"
          : "Left";
    const signature = [id, distance, near, direction].join("/");
    if (signature !== previousRoute) {
      previousRoute = signature;
      host.dispatchEvent(
        new CustomEvent("routeinfo", {
          detail: { id, distance, near, direction },
        }),
      );
    }
  }
  function render() {
    const { x, z } = walking ? person : car.position;
    host
      .querySelector(".you")
      ?.setAttribute("transform", `translate(${100 + x * 5} ${44 + z * 6})`);
    host
      .querySelector(".park")
      ?.setAttribute(
        "transform",
        `translate(${100 + car.position.x * 5} ${44 + car.position.z * 6})`,
      );
    const eye = following ? street : cam;
    route(x, z);
    scene.background = following ? sky : null;
    scene.fog = following ? haze : null;
    if (following) {
      street.aspect = host.clientWidth / host.clientHeight;
      street.fov = street.aspect < 1 ? 82 : 61;
      street.position.set(
        x - 4.2 * Math.cos(yaw),
        2.25,
        z - 4.2 * Math.sin(yaw),
      );
      street.lookAt(x + 6 * Math.cos(yaw), 0.62, z + 6 * Math.sin(yaw));
      if (walking) {
        street.position.set(x, 1.57, z);
        street.lookAt(x + Math.cos(yaw), 1.51, z + Math.sin(yaw));
      }
    } else {
      cam.position.set(narrow ? 2 : 6, narrow ? 43 : 38, 48);
      cam.lookAt(0, 1, 0);
    }
    eye.updateMatrixWorld();
    eye.updateProjectionMatrix();
    pins.forEach((pin, i) => {
      const marker = markers[destinations.indexOf(i)];
      if (!marker) return;
      const [a, b] = sites[i];
      const v = (
        following
          ? new T.Vector3(
              a + (walking ? 0 : 1),
              walking ? 1.88 : 3.1,
              Math.sign(b) * 2.45,
            )
          : pin.clone()
      ).project(eye);
      marker.hidden =
        following &&
        (v.z > 1 ||
          v.z < 0 ||
          Math.abs(v.x) > 0.78 ||
          Math.abs(v.y) > 0.84 ||
          Math.hypot(a - x, b - z) > (street.aspect < 1 ? 10 : 15));
      marker.style.left = (v.x + 1) * 50 + "%";
      marker.style.top = (1 - v.y) * 50 + "%";
      const nearby = following && walking && Math.abs(a - x) < 2.65;
      marker.classList.toggle("nearDoor", nearby);
      if (nearby) {
        marker.hidden = false;
        marker.style.left = b < 0 ? "24%" : "76%";
        marker.style.top = "66%";
      }
    });
    renderer.render(scene, eye);
  }
  const trees = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 1),
    new T.MeshStandardMaterial({ roughness: 1 }),
    24,
  );
  scene.add(trees);
  function build() {
    trees.count = 0;
    trees.visible = !mode.current;
    following = mode.current;
    yaw = 0;
    narrow = !following && host.clientWidth / host.clientHeight < 1.12;
    X = narrow ? 10 : 20;
    Z = narrow ? 18 : 9;
    // Frame the map between the toolbar and destination buttons, including short phones.
    const stage = host.getBoundingClientRect();
    const toolbar = host.parentElement?.querySelector(".dash");
    const routes = host.parentElement?.querySelector(".wayfinder.map");
    const top = narrow && toolbar ? toolbar.getBoundingClientRect().bottom - stage.top : 0;
    const bottom = narrow && routes ? routes.getBoundingClientRect().top - stage.top : stage.height;
    const available = Math.max(1, bottom - top);
    const width = Math.max(narrow ? 22.5 : 44, (narrow ? 27 : 20) * stage.width / available);
    const units = width / stage.width;
    const center = (top + bottom) / 2;
    Object.assign(cam, {
      left: -width / 2,
      right: width / 2,
      top: center * units,
      bottom: (center - stage.height) * units,
    });
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    renderer.setSize(host.clientWidth, host.clientHeight);
    blocks.count = neon.count = 0;
    box(0, -2.35, 0, 180, 0.2, 180, "#111d42");
    if (following)
      for (let j = -12; j <= 12; j++) {
        const t = 2.5 + 3 * Math.cos(j * 8) ** 2;
        for (const side of [-1, 1]) {
          const a = side * (X + 6 + Math.sin(j) * 1.5),
            b = j * 3.2;
          if (Math.abs(b) < 5) continue;
          box(a, t / 2 - 2, b, 2.7, t, 2.6, navy);
          for (let q = 1; q < t; q += 0.8)
            box(a, q - 2, b + 1.31, 2, 0.1, 0.03, "#918571", true);
          box(j * 3, t / 2 - 2, side * (Z + 7), 2.5, t, 3, navy);
          box(j * 3, t - 1.98, side * (Z + 7), 2.4, 0.05, 2.9, "#737066", true);
        }
      }
    box(0, -0.85, 0, X * 2, 1.6, Z * 2, dark);
    box(0, -0.6, 0, X * 2 + 0.04, 0.08, Z * 2 + 0.04, "#8e7660", true);
    box(0, -0.08, 0, X * 2, 0.16, Z * 2, "#494a48");
    for (const lane of narrow ? [-9, 0, 9] : [0])
      for (let i = -X + 1; i < X; i++)
        box(i, 0.02, lane, 0.5, 0.03, 0.075, "#bec3ed", true);
    for (let i = -Z + 1; i < Z; i++)
      for (const x of narrow ? [0] : [-10, 0, 10])
        box(x, 0.02, i, 0.08, 0.03, 0.52, "#929dc5", true);
    if (following) {
      for (const side of [-1, 1]) {
        for (let j = -8; j < 15; j++) {
          const h = 3 + Math.abs(Math.cos(5 * j)) * 9;
          box(j * 3, h / 2 - 1, side * 11, 2.9, h, 2.6, "#626057");
          for (let f = 0; f < h - 1; f += 0.63)
            for (let n = -1; n <= 1; n++)
              if ((j + n + Math.floor(f)) % 3)
                box(
                  j * 3 + n * 0.68,
                  f,
                  side * 9.68,
                  0.41,
                  0.21,
                  0.05,
                  n === 1 ? "#f2d4a5" : "#c3c3af",
                  true,
                );
        }
      }
    }
    sites = colors.map((c, i) => {
      const x = narrow ? (i % 2) * 10 - 5 : (i % 4) * 10 - 15,
        z = narrow ? Math.floor(i / 2) * 9 - 13.5 : i < 4 ? -4.8 : 4.8;
      if (following) {
        pins[i] = new T.Vector3(x, 3, z);
        return [x, z];
      }
      if (!destinations.includes(i)) {
        box(x, 0.1, z, 8, 0.2, 5, "#647750");
        for (const dx of [-2, 0, 2]) {
          box(x + dx, 0.65, z, 0.2, 1, 0.2, roof);
          for (let layer = 0; layer < 2; layer++) {
            dummy.position.set(
              x + dx,
              1.2 + layer * 0.63,
              z + Math.sin(x + dx) * 0.7,
            );
            dummy.scale.setScalar(0.98 - layer * 0.24);
            dummy.updateMatrix();
            trees.setMatrixAt(trees.count, dummy.matrix);
            trees.setColorAt(
              trees.count++,
              new T.Color(layer ? "#61865b" : "#40654b"),
            );
          }
        }
        return [x, z];
      }
      const h = [3.8, 4, 3.1, 2.3, 3, 2.8, 4, 2][i];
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
      if (i === 6) {
        tower(-1.95, -0.65, 1.8, 1.7, 2.4);
        tower(1.95, -0.65, 1.8, 1.7, 2.4);
        box(x, 2.4, z, 0.88, 4.1, 0.85, "#bfa57d");
        box(x, 4.55, z, 1.22, 1.18, 1.2, "#d2c4a6");
        box(x, 5.22, z, 1.42, 0.2, 1.4, c, true);
        box(x, 4.6, z + 0.61, 0.84, 0.84, 0.05, c, true);
        box(x, 4.73, z + 0.66, 0.07, 0.35, 0.04, dark);
        box(x + 0.13, 4.59, z + 0.66, 0.3, 0.07, 0.04, dark);
        for (let k = 0; k < 4; k++)
          box(x, 0.4, z + 0.8 + k * 0.4, 1.45, 0.12, 0.34, "#bfb9bb");
      } else if (i === 7) {
        box(x, 0.4, z, 5.7, 0.1, 4.3, "#176448");
        for (let j = 0; j < 9; j++)
          box(
            x + (j - 4) * 0.55,
            0.47,
            z,
            0.55,
            0.03,
            3.45,
            j % 2 ? "#299557" : "#208251",
          );
        box(x, 0.52, z, 0.6, 0.05, 2, "#debd83");
        for (let j = 0; j < 40; j++) {
          const a = (j * Math.PI) / 20;
          for (let t = 0; t < 3; t++)
            box(
              x + (2.54 + t * 0.19) * Math.sin(a),
              0.66 + t * 0.23,
              z + (1.89 + t * 0.18) * Math.cos(a),
              0.52,
              0.23,
              0.26,
              t === 2 ? c : roof,
              t === 2,
              a,
            );
        }
        for (const side of [-1, 1]) {
          for (let k = -1; k <= 1; k++)
            box(
              x + k * 0.09,
              0.7,
              z + side * 0.84,
              0.04,
              0.36,
              0.04,
              "#ffffff",
              true,
            );
          box(x + side * 2.55, 1.78, z - 1.3, 0.12, 2.9, 0.12, roof);
          box(x + side * 2.55, 3.25, z - 1.3, 1, 0.4, 0.15, "#f5fff0", true);
        }
      } else if (i === 0 || i === 5) {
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
            "#40583f",
            false,
            0.6,
          );
      }
      pins[i] =
        z > 0
          ? new T.Vector3(x, 0, z + 3.25)
          : new T.Vector3(x, narrow ? 3.65 : h + 1.5, z - 0.35);
      lights[i].position.set(x, 1.8, z + 1.8);
      return [x, z];
    });
    landmarks[6].visible = landmarks[7].visible = false;
    landmarks[2].visible = landmarks[5].visible = false;
    for (const m of [blocks, neon]) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor!.needsUpdate = true;
      m.computeBoundingSphere();
    }
    if (trees.count) {
      trees.instanceMatrix.needsUpdate = true;
      trees.instanceColor!.needsUpdate = true;
      trees.computeBoundingSphere();
    }
    streets.group.visible = following;
    if (following) landmarks.forEach((m) => (m.visible = false));
    lights.forEach(
      (m, i) => (m.visible = !following && destinations.includes(i)),
    );
    car.visible = following;
    car.rotation.y = 0;

    render();
  }
  const observer = new ResizeObserver(build);
  observer.observe(host);
  build();
  const velocity = new T.Vector2();
  let steering = 0;
  let step = "",
    remaining = 0;
  function advance(e: Event) {
    step = (e as CustomEvent<string>).detail;
    remaining =
      step === "Up" || step === "Down" ? (walking ? 1.05 : 0.85) : 0.52;
    velocity.set(0, 0);
  }
  host.addEventListener("streetstep", advance);
  let frame = 0,
    then = 0;
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (level !== night()) {
      const elapsed = Math.min(0.06, (now - then) / 1000);
      level =
        host.closest("main")?.dataset.motion === "on"
          ? T.MathUtils.clamp(
              level + Math.sign(night() - level) * elapsed * 2.5,
              0,
              1,
            )
          : night();
      illuminate();
      render();
    }
    const dt = Math.min(0.045, (now - then) / 1000);
    then = now;
    if (
      keys.size ||
      walking !== foot.current ||
      !following ||
      host.closest("main")?.querySelector("dialog[open]")
    )
      remaining = 0;
    if (following !== mode.current) {
      velocity.set(0, 0);
      build();
    }
    if (walking !== foot.current) {
      walking = foot.current;
      velocity.set(0, 0);
      yaw = 0;
      if (walking) {
        person.copy(car.position);
        person.z += person.z > 0 ? -1 : 1;
      }
      render();
    }
    if (!following || host.closest("main")?.querySelector("dialog[open]")) {
      velocity.set(0, 0);
      return;
    }
    if (!following) steering = 0;
    const idle =
      Math.abs(steering) < 0.001 &&
      remaining <= 0 &&
      !keys.size &&
      velocity.length() < 0.03;
    const moving = host.closest("main")?.dataset.motion === "on";
    if (idle && (!moving || now - previous < 33)) return;
    const elapsed = Math.min(0.1, (now - previous) / 1000);
    previous = now;
    if (moving) {
      clock += elapsed;
      crowd.draw(clock);
      for (const vehicle of traffic) {
        const dx = vehicle.position.x - person.x;
        if (
          (walking && dx > 0 && dx < 2.5 && Math.abs(person.z + 0.92) < 1) ||
          traffic.some(
            (other) =>
              other !== vehicle &&
              vehicle.position.x > other.position.x &&
              vehicle.position.x - other.position.x < 3.6,
          )
        )
          continue;
        vehicle.position.x -= elapsed * 4.1;
        if (vehicle.position.x < -64) vehicle.position.x += 128;
      }
    }
    if (idle) {
      render();
      return;
    }
    const key = (s: string) =>
      Number(keys.has(s) || (remaining > 0 && step === s));
    const input = new T.Vector2(
      key("Right") - key("Left"),
      key("Down") - key("Up"),
    ).normalize();
    if (following) {
      if (
        !walking &&
        !drag &&
        Math.abs(yaw) > 0.001 &&
        (keys.size || remaining > 0)
      )
        yaw *= Math.exp(-8 * dt);
      input.set(-input.y, input.x);
      if (walking) input.rotateAround(new T.Vector2(), yaw);
      else {
        // The street is a narrow lane. Steer the nose and move along its axis in either gear.
        const turn = key("Right") - key("Left");
        steering += (turn * 0.32 - steering) * (1 - Math.exp(-10 * dt));
        const throttle = key("Up") - key("Down");
        input.set(throttle * Math.cos(steering), throttle * Math.sin(steering));
      }
    }
    remaining = Math.max(0, remaining - dt);
    velocity.lerp(
      input.multiplyScalar(walking ? 2.9 : 6),
      1 - Math.exp(-12 * dt),
    );
    if (following && !walking) velocity.y = velocity.x * Math.tan(steering);
    const p = walking ? person : car.position;
    const limit = walking ? 2.14 : 1.22;
    const clear = (x: number, z: number) =>
      !walking ||
      Math.abs(x - car.position.x) > 1.14 ||
      Math.abs(z - car.position.z) > 0.71;
    const x = T.MathUtils.clamp(p.x + velocity.x * dt, -19, 19);
    const z = T.MathUtils.clamp(
      p.z + velocity.y * dt,
      walking ? -limit : 0.28,
      limit,
    );
    if (clear(x, p.z)) p.x = x;
    if (clear(p.x, z)) p.z = z;
    if (!walking) {
      if (!following) steering = 0;
      car.rotation.y = -steering;
    }
    if (walking) {
      const hit = sites.findIndex(
        ([a, b], i) =>
          destinations.includes(i) &&
          Math.abs(p.x - a) < 0.89 &&
          Math.sign(b) * p.z >= 2,
      );
      if (hit >= 0) {
        velocity.set(0, 0);
        p.z = Math.sign(p.z) * 1.8;
        open(hit);
      }
    }
    render();
  }
  frame = requestAnimationFrame(tick);
  return () => {
    host.removeEventListener("navigate", navigate);
    sky.dispose();
    host.removeEventListener("streetstep", advance);
    cancelAnimationFrame(frame);
    observer.disconnect();
    trees.geometry.dispose();
    trees.dispose();
    blocks.dispose();
    neon.dispose();
    cube.dispose();
    ringGeo.dispose();
    glow.dispose();
    lights.forEach((l) => l.material.dispose());
    scene.traverse((m) => {
      if (m instanceof T.Mesh) m.material.dispose();
    });
    crowd.dispose();
    streets.dispose();
    sun.shadow.dispose();
    car.traverse((o) => {
      if (o instanceof T.Mesh) o.geometry.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}

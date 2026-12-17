import * as T from "three";
type Piece = { name: string; image?: string; symbol?: string };
export function interior(
  host: HTMLElement,
  id: number,
  items: Piece[],
  keys: Set<string>,
  inspect: (i: number) => void,
  exit: () => void,
) {
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(1.7, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(68, 1, 0.035, 40);
  const canvas = renderer.domElement;
  host.prepend(canvas);
  const wood = "#955f3b",
    oak = "#c09668",
    black = "#252725",
    ivory = "#f1eada";
  const wall = [
    "#747f79",
    "#a8b8b3",
    "#cdb894",
    "#b46039",
    "#444d50",
    "#48695e",
    "#814e38",
    "#39604c",
  ][id];
  const metal = "#526263";
  const mats = new Map<string, T.MeshStandardMaterial>();
  const cube = new T.BoxGeometry(),
    cylinder = new T.CylinderGeometry(1, 1, 1, 24),
    orb = new T.SphereGeometry(1, 20, 16);
  function shape(
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
  ) {
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.78 }));
    const obj = new T.Mesh(g, mats.get(c));
    obj.scale.set(w, h, d);
    obj.position.set(x, y, z);
    obj.castShadow = obj.receiveShadow = true;
    scene.add(obj);
    return obj;
  }
  const box = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
  ) => shape(cube, x, y, z, w, h, d, c);
  const ball = (x: number, y: number, z: number, r: number, c: string) =>
    shape(orb, x, y, z, r, r, r, c);
  const bar = (
    x: number,
    y: number,
    z: number,
    u: number,
    v: number,
    q: number,
    r: number,
    c: string,
  ) => {
    const delta = new T.Vector3(u - x, v - y, q - z);
    const o = shape(
      cylinder,
      (x + u) / 2,
      (y + v) / 2,
      (z + q) / 2,
      r,
      delta.length(),
      r,
      c,
    );
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
  };
  const light = new T.DirectionalLight(0xffe3b8, 2.05);
  light.position.set(4, 7, 3);
  light.castShadow = true;
  Object.assign(light.shadow.camera, {
    left: -8,
    right: 8,
    bottom: -8,
    top: 8,
  });
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.bias = -0.00035;
  light.shadow.normalBias = 0.025;
  scene.add(light, new T.HemisphereLight(0xfffaf0, 0xd4bda4, 1.75));
  const glow = new T.PointLight(0xffdb9e, 12, 8);
  glow.position.set(0, 3.25, -1);
  scene.add(glow);
  const studio = id === 4,
    lab = id === 0 || id === 2;
  const timber = ["#ac805b", "#af825e", "#a57a56", "#ae8564"];
  const flooring = lab
    ? ["#969993", "#94958f"]
    : studio
      ? ["#383936", "#3e403d"]
      : id === 7
        ? ["#416247", "#466b50"]
        : timber;
  for (let i = 0; i < 40; i++)
    box(
      0,
      -0.055,
      -4.875 + i * 0.25,
      10,
      0.1,
      0.249,
      flooring[i % flooring.length],
    );
  box(0, 2, -5, 10, 4, 0.13, wall);
  box(0, 2, 5, 10, 4, 0.13, ivory);
  box(0, 4, 0, 10, 0.1, 10, ivory).castShadow = false;
  for (const sign of [-1, 1]) {
    box(5 * sign, 2, 0, 0.13, 4, 10, sign === 1 ? ivory : wall);
    box(4.89 * sign, 0.12, 0, 0.1, 0.24, 10, wood);
    for (const z of studio || id === 0 ? [] : [-2, 1.45]) {
      const glass = box(sign * 4.88, 2, z, 0.04, 2.35, 2.65, "#c2d4d7");
      glass.material.emissive.set("#869da1");
      for (let j = -1; j <= 1; j++)
        box(sign * 4.83, 2, z + j * 1.33, 0.09, 2.47, 0.07, oak);
      for (const y of [0.8, 2.15, 3.2])
        box(sign * 4.81, y, z, 0.14, 0.085, 2.79, oak);
    }
    if (studio || id === 0) {
      for (let j = -6; j <= 6; j++)
        box(sign * 4.86, 2, j * 0.72, 0.15, 3.9, 0.63, studio ? black : metal);
    }
    if (id === 1 || id === 6)
      for (let j = 0; j < 16; j++)
        box(
          sign * (3.1 + j * 0.105),
          1.97,
          -4.81 + 0.07 * (j % 2),
          0.13,
          3.94,
          0.11,
          id === 1 ? "#6e302b" : wood,
        );
  }
  for (let j = 0; j < 5; j++)
    box(0, 3.86, j * 2 - 4, 10, 0.2, 0.16, lab || studio ? metal : wood);
  if (lab || studio) {
    for (const x of [-3, 0, 3])
      box(x, 3.69, 0, 0.25, 0.06, 7, "#f5e8cf").material.emissive.set(
        "#ffeacc",
      );
  } else {
    for (let j = -1; j <= 1; j++) {
      bar(j * 3, 3.9, -2, j * 3, 3.35, -2, 0.018, black);
      shape(cylinder, j * 3, 3.3, -2, 0.39, 0.21, 0.39, black);
      shape(
        cylinder,
        j * 3,
        3.18,
        -2,
        0.35,
        0.04,
        0.35,
        "#ffe5af",
      ).material.emissive.set("#ffc675");
    }
  }
  box(0, 1.29, 4.88, 1.62, 2.58, 0.1, wood);
  ball(0.58, 1.15, 4.74, 0.064, oak);
  const obs: number[][] = [];
  function table(x: number, z: number, w: number, d: number, c = wood) {
    obs.push([x, z, w / 2 + 0.21, d / 2 + 0.21]);
    box(x, 0.8, z, w, 0.1, d, c);
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        box(
          x + a * (w / 2 - 0.12),
          0.4,
          z + b * (d / 2 - 0.1),
          0.08,
          0.8,
          0.08,
          black,
        );
  }
  let dirty = true,
    dead = false;
  const maps: T.Texture[] = [];
  function panel(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    word: string,
    file?: string,
  ) {
    const sheet = document.createElement("canvas");
    sheet.width = 1024;
    sheet.height = Math.round((1024 * h) / w);
    const ctx = sheet.getContext("2d")!;
    const tex = new T.CanvasTexture(sheet);
    tex.colorSpace = T.SRGBColorSpace;
    maps.push(tex);
    ctx.fillStyle = black;
    ctx.fillRect(0, 0, 1024, sheet.height);
    ctx.fillStyle = ivory;
    ctx.textAlign = "center";
    ctx.font = word.length < 6 ? "bold 215px Georgia" : "bold 68px sans-serif";
    ctx.fillText(word, 512, sheet.height / 2 + 20, 930);
    if (file) {
      const img = new Image();
      img.onload = () => {
        if (dead) return;
        const k = Math.min(1024 / img.width, sheet.height / img.height);
        ctx.fillRect(0, 0, 1024, sheet.height);
        ctx.drawImage(
          img,
          (1024 - img.width * k) / 2,
          (sheet.height - img.height * k) / 2,
          img.width * k,
          img.height * k,
        );
        tex.needsUpdate = true;
        dirty = true;
      };
      img.src = "/" + file + ".webp";
    }
    box(x, y, z, w + 0.11, h + 0.11, 0.1, black);
    const face = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex }),
    );
    face.position.set(x, y, z + 0.056);
    scene.add(face);
  }
  const points: T.Vector3[] = [];
  function shelf(x: number, z: number) {
    obs.push([x, z, 0.9, 0.55]);
    box(x, 1.23, z, 1.55, 2.46, 0.38, wood);
    for (let row = 0; row < 5; row++) {
      box(x, 0.09 + row * 0.47, z + 0.2, 1.58, 0.065, 0.34, oak);
      for (let n = 0; n < 10; n++)
        box(
          x - 0.65 + n * 0.14,
          0.285 + row * 0.47,
          z + 0.23,
          0.12,
          0.32 + 0.08 * Math.sin(n + row),
          0.21,
          [black, wall, ivory, "#aa693d", metal][(n + row) % 5],
        );
    }
  }
  panel(
    0,
    2.94,
    -4.79,
    3.65,
    0.62,
    [
      "SYSTEMS LAB",
      "DSSG",
      "DOCUMENT ARCHIVE",
      "CYCLE WORKSHOP",
      "VISION STUDIO",
      "BOLT",
      "UBC   /   COMMONS",
      "CRICKET PAVILION",
    ][id],
  );
  const ranges: number[] = [];
  const positions = [
    [-3, -2],
    [0, -3.55],
    [3, -2],
  ];
  for (let i = 0; i < 3; i++) {
    ranges.push(scene.children.length);
    const [x, z] = positions[i],
      p = items[i];
    points.push(new T.Vector3(x, 2.52, z));
    if (id === 3 && i === 1) {
      for (const a of [-1, 1]) {
        const wheel = new T.Mesh(
          new T.TorusGeometry(0.64, 0.066, 12, 48),
          mats.get(black),
        );
        wheel.position.set(a * 1.03, 0.72, z);
        scene.add(wheel);
        for (let j = 0; j < 12; j++)
          bar(
            a * 1.03,
            0.72,
            z,
            a * 1.03 + 0.61 * Math.sin(j * 0.524),
            0.72 + 0.61 * Math.cos(j * 0.524),
            z,
            0.009,
            metal,
          );
      }
      for (const [a, b, c, d] of [
        [-1, 0.72, -0.45, 1.55],
        [-1, 0.72, 0, 0.6],
        [0, 0.6, -0.45, 1.55],
        [0, 0.6, 0.74, 1.52],
        [-0.45, 1.55, 0.74, 1.52],
        [1, 0.72, 0.6, 1.96],
      ])
        bar(a, b, z, c, d, z, 0.052, "#d55d29");
      box(-0.45, 1.61, z, 0.48, 0.1, 0.21, black);
      box(0.61, 1.95, z, 0.09, 0.08, 0.68, black);
      obs.push([x, z, 1.9, 0.46]);
      continue;
    }
    if (id === 7 && i === 1) {
      box(0, 0.009, -1, 2, 0.014, 6, "#ba9d6c");
      for (let k = -1; k <= 1; k++)
        bar(k * 0.15, 0, z, k * 0.15, 1.22, z, 0.044, oak);
      box(0, 1.24, z, 0.44, 0.055, 0.07, wood);
      ball(0.47, 0.14, z + 0.18, 0.14, "#9f2c20");
      box(-0.69, 0.63, z, 0.34, 1.24, 0.15, oak).rotation.z = -0.24;
      bar(-0.55, 1.2, z, -0.39, 1.88, z, 0.066, black);
      obs.push([x, z, 1.1, 0.55]);
      continue;
    }
    if (id === 0 && i !== 1) {
      obs.push([x, z, 0.93, 0.69]);
      box(x, 1.05, z, 1.32, 2.1, 0.82, black);
      for (let k = 0; k < 11; k++) {
        box(x, 0.19 + k * 0.17, z + 0.42, 1.16, 0.136, 0.06, metal);
        box(
          x - 0.46,
          0.19 + k * 0.17,
          z + 0.46,
          0.09,
          0.033,
          0.02,
          k % 2 ? oak : "#89c799",
        );
      }
      continue;
    }
    if (id === 2 && i !== 1) {
      table(x, z, 2, 1);
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 6; k++)
          box(
            x + (j - 1) * 0.54,
            0.885 + k * 0.069,
            z,
            0.48,
            0.064,
            0.67,
            k % 3 ? ivory : wall,
          ).rotation.y = 0.07 * k;
      panel(x, 1.94, z - 0.38, 1.83, 0.52, p.name);
      continue;
    }
    if (id === 6 && i === 0) {
      shelf(x, z);
      continue;
    }
    if (id === 1 && i === 1) {
      panel(x, 1.93, z, 3.65, 2.05, p.name, p.image);
      points[i].y = 3.14;
      continue;
    }
    if (id === 7) {
      const paint = i === 0 ? "#eedbb3" : "#b7c3b3";
      bar(x, 0, z, x, 2.4, z, 0.05, black);
      bar(x - 0.78, 2.33, z, x + 0.78, 2.33, z, 0.046, black);
      box(x, 1.58, z, 0.98, 1.32, 0.2, paint);
      for (const a of [-1, 1])
        box(x + a * 0.63, 1.93, z, 0.36, 0.63, 0.19, paint).rotation.z =
          0.5 * a;
      panel(x, 1.71, z + 0.105, 0.65, 0.34, i === 0 ? "BCMCL" : "UBC");
      box(x, 0.12, z, 1.38, 0.21, 0.6, wood);
      obs.push([x, z, 0.94, 0.57]);
      continue;
    }
    if (id === 5 || (id === 6 && i === 1)) {
      box(x, 1.62, z, 2.46, 1.42, 0.14, wood);
      panel(x, 1.62, z + 0.072, 2.24, 1.22, p.symbol || p.name);
      for (const a of [-1, 1])
        bar(x + a * 0.96, 0, z, x + a * 0.8, 1.3, z, 0.05, wood);
      obs.push([x, z, 1.3, 0.37]);
      continue;
    }
    table(x, z, 2.19, 1.04, id === 4 ? metal : oak);
    box(x, 1.1, z, 0.11, 0.48, 0.13, black);
    box(x, 1.67, z, 1.96, 1.19, 0.12, black);
    panel(x, 1.67, z + 0.04, 1.87, 1.09, p.symbol || p.name, p.image);
    box(x, 0.88, z + 0.34, 0.8, 0.047, 0.23, metal);
  }
  ranges.push(scene.children.length);
  ranges
    .slice(0, 3)
    .forEach((start, i) =>
      scene.children
        .slice(start, ranges[i + 1])
        .forEach((m) => (m.userData.exhibit = i)),
    );
  const center = scene.children.length;
  if (id === 4) {
    table(0, 0.45, 1.8, 0.85, black);
    box(0, 1.17, 0.45, 0.73, 0.52, 0.4, metal);
    bar(0, 1.17, 0.62, 0, 1.17, 0.99, 0.19, black);
  } else if (id === 5) {
    table(0, 0.15, 3.1, 1.36);
    for (let j = 0; j < 6; j++)
      box(
        j * 0.39 - 1,
        0.88 + 0.063 * j,
        0.1,
        0.28,
        0.12 + j * 0.125,
        0.36,
        j % 2 ? wall : oak,
      );
  } else if (id === 1) {
    for (const s of [-1, 1]) {
      table(2.75 * s, 1.6, 2, 0.66);
      box(2.75 * s, 1.06, 1.9, 2, 0.57, 0.09, wall);
    }
  } else if (id === 6) {
    shelf(-3.9, 2.5);
    shelf(3.9, 2.5);
  } else if (id === 7) {
    for (const s of [-1, 1])
      for (let k = 0; k < 4; k++) {
        box(s * 4.49, 1, 1 + k * 0.72, 0.68, 2, 0.69, wall);
        box(s * 4.13, 1.19, 1 + k * 0.72, 0.05, 0.11, 0.09, oak);
        obs.push([s * 4.49, 1 + k * 0.72, 0.58, 0.55]);
      }
  } else if (id === 2) {
    shelf(-3.9, 2.5);
    shelf(3.9, 2.5);
  }
  if (id === 4 || id === 5)
    scene.children.slice(center).forEach((m) => (m.userData.exhibit = 1));
  if (id === 3)
    for (const side of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const rim = new T.Mesh(
          new T.TorusGeometry(0.55, 0.055, 10, 32),
          mats.get(black),
        );
        rim.rotation.y = Math.PI / 2;
        rim.position.set(side * 4.67, 1.65, j * 1.3);
        rim.userData.exhibit = 1;
        scene.add(rim);
      }
  if (id !== 7 && !lab && id !== 3) box(0, 0.008, 1.15, 4.7, 0.012, 4, wall);
  for (const s of [-1, 1]) {
    shape(cylinder, s * 4.35, 0.3, -4, 0.32, 0.6, 0.32, wood);
    for (let i = 0; i < 8; i++)
      shape(
        orb,
        s * 4.35 + 0.24 * Math.sin(i),
        0.95 + 0.22 * Math.sin(i * 4),
        -4 + 0.22 * Math.cos(i),
        0.13,
        0.63,
        0.16,
        "#405d3c",
      ).rotation.z = Math.sin(i) * 0.65;
  }
  const pins = Array.from(host.querySelectorAll<HTMLButtonElement>(".object"));
  const dot = host.querySelector(".locator")!;
  const where = host.querySelector(".floorplan")!;
  for (const [x, z, w, d] of obs) {
    const obstacle = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "rect",
    );
    for (const [attr, value] of Object.entries({
      x: 50 + (x - w) * 10,
      y: 50 + (z - d) * 10,
      width: w * 20,
      height: d * 20,
    }))
      obstacle.setAttribute(attr, String(value));
    obstacle.setAttribute("fill", "#626d64");
    where.insertBefore(obstacle, where.children[1]);
  }
  const pos = camera.position;
  pos.set(0, 1.58, 3.55);
  camera.rotation.order = "YXZ";
  let yaw = 0,
    pitch = -0.06,
    drag: number[] | null = null;
  const ray = new T.Raycaster();
  let press = new T.Vector2();
  function hit(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((e.clientY - rect.top) / rect.height) * 2,
      ),
      camera,
    );
    return ray.intersectObjects(scene.children, false)[0]?.object.userData
      .exhibit;
  }
  canvas.onpointerup = (e) => {
    if (press.distanceTo(new T.Vector2(e.clientX, e.clientY)) < 6) {
      const index = hit(e);
      if (typeof index === "number") inspect(index);
    }
  };
  canvas.onpointerdown = (e) => {
    press.set(e.clientX, e.clientY);
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY];
  };
  canvas.onpointermove = (e) => {
    if (!drag)
      canvas.style.cursor = typeof hit(e) === "number" ? "pointer" : "grab";
    if (drag) {
      yaw -= (e.clientX - drag[0]) * 0.006;
      pitch = T.MathUtils.clamp(
        pitch - (e.clientY - drag[1]) * 0.004,
        -0.8,
        0.65,
      );
      drag = [e.clientX, e.clientY];
      dirty = true;
    }
  };
  canvas.onlostpointercapture = () => (drag = null);
  function resize() {
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.fov = camera.aspect < 1 ? 84 : 67;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight);
    dirty = true;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  function nearest() {
    return points
      .map((v, i) => ({ i, d: Math.hypot(v.x - pos.x, v.z - pos.z) }))
      .sort((a, b) => a.d - b.d)[0];
  }
  function down(e: KeyboardEvent) {
    if (host.querySelector(".inspect")) return;
    if (e.code === "KeyE") {
      const n = nearest();
      if (n.d < 2.7) inspect(n.i);
    }
    if (/^(Key[WASDQZ]|Arrow)/.test(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  }
  function up(e: KeyboardEvent) {
    keys.delete(e.code);
  }
  function blur() {
    keys.clear();
    drag = null;
  }
  window.addEventListener("keydown", down);
  window.addEventListener("keyup", up);
  window.addEventListener("blur", blur);
  let last = 0,
    frame = 0;
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (host.querySelector(".inspect")) {
      keys.clear();
      return;
    }
    const key = (...codes: string[]) => Number(codes.some((k) => keys.has(k)));
    if (keys.size) {
      yaw += (key("ArrowLeft", "KeyQ") - key("ArrowRight", "KeyZ")) * dt * 1.92;
      const step = new T.Vector3(
        key("KeyD") - key("KeyA"),
        0,
        key("KeyS", "ArrowDown") - key("KeyW", "ArrowUp"),
      )
        .normalize()
        .multiplyScalar(dt * 3.3)
        .applyAxisAngle(new T.Vector3(0, 1, 0), yaw);
      const free = (x: number, z: number) =>
        Math.abs(x) < 4.63 &&
        Math.abs(z) < 4.61 &&
        !obs.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d);
      if (free(pos.x + step.x, pos.z)) pos.x += step.x;
      if (free(pos.x, pos.z + step.z)) pos.z += step.z;
      if (pos.z > 4.42 && Math.abs(pos.x) < 0.86) {
        blur();
        exit();
        return;
      }
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    camera.rotation.set(pitch, yaw, 0);
    camera.updateMatrixWorld();
    const near = nearest();
    pins.forEach((pin, i) => {
      const v = points[i].clone();
      v.y = Math.min(v.y, pos.y + 0.42 * Math.hypot(v.x - pos.x, v.z - pos.z));
      v.project(camera);
      pin.hidden =
        v.z > 1 || v.z < 0 || Math.abs(v.x) > 0.83 || Math.abs(v.y) > 0.86;
      pin.style.left = (v.x + 1) * 50 + "%";
      pin.style.top = (1 - v.y) * 50 + "%";
      pin.classList.toggle("near", near.i === i && near.d < 2.7);
    });
    dot.setAttribute(
      "transform",
      `translate(${50 + pos.x * 10} ${50 + pos.z * 10}) rotate(${(-yaw * 180) / Math.PI})`,
    );
    where.setAttribute("aria-label", "Room map, exit on the bottom wall");
    renderer.render(scene, camera);
  }
  tick(0);
  return () => {
    dead = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    blur();
    window.removeEventListener("keydown", down);
    window.removeEventListener("keyup", up);
    window.removeEventListener("blur", blur);
    scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    maps.forEach((m) => m.dispose());
    light.shadow.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

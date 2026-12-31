import { films, selectedFilm } from "./programme";
import { career, combined, boundaries } from "./career";
import { life } from "./life";
import { materials, venue } from "./venues";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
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
    camera = new T.PerspectiveCamera(
      68,
      1,
      id === 7 ? 0.2 : 0.035,
      id === 7 ? 150 : 40,
    );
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
  const cube = new RoundedBoxGeometry(1, 1, 1, 1, 0.022),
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
  const ambient = new T.HemisphereLight(0xfffaf0, 0xd4bda4, 1.75);
  scene.add(light, ambient);
  const glow = new T.PointLight(0xffdb9e, 12, 8);
  glow.position.set(0, 3.25, -1);
  scene.add(glow);
  const studio = id === 4,
    lab = id === 0 || id === 2;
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
  const surfaces = materials(() => {
    dirty = true;
  });
  const field = id === 7,
    hall = id === 6;
  const scale = field ? 0.97 : hall ? 6 : 10;
  const rise = (z: number) =>
    field
      ? Math.min(4, Math.max(0, z - 14) * 0.27)
      : hall
        ? Math.min(7, Math.max(0, Math.floor((z + 2.69) / 1.38) + 1)) * 0.21
        : 0;
  let refreshScreen: (() => void) | undefined;
  let lightSweep: ((progress: number) => void) | undefined;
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
    if (field) {
      const { Batting: bat } = career.stats;
      const sky = ctx.createLinearGradient(0, 0, 0, sheet.height);
      sky.addColorStop(0, "#092139");
      sky.addColorStop(1, "#095052");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 1024, sheet.height);
      ctx.fillStyle = "#ffcf73";
      ctx.font = "800 40px Arial";
      ctx.fillText("CAREER TOTALS", 512, 49);
      ctx.fillRect(34, 33, 265, 3);
      ctx.fillRect(725, 33, 265, 3);
      ctx.fillStyle = "#061e31";
      ctx.fillRect(0, 242, 1024, sheet.height - 242);
      ctx.fillStyle = "#356064";
      ctx.fillRect(32, 242, 960, 2);
      function row(
        labels: string[],
        values: (string | number)[],
        y: number,
        size: number,
      ) {
        labels.forEach((label, i) => {
          const x = ((i + 0.5) * 1024) / labels.length;
          if (i) {
            ctx.fillStyle = "#396070";
            ctx.fillRect((i * 1024) / labels.length, y - 20, 2, size + 30);
          }
          ctx.fillStyle = "#acf0dd";
          ctx.font = "bold 29px sans-serif";
          ctx.fillText(label, x, y);
          ctx.fillStyle = label === "HIGH" ? "#ffd16b" : "#fff9e9";
          ctx.font = "bold " + size + "px Arial";
          ctx.fillText(String(values[i]), x, y + size + 5);
        });
      }
      row(
        ["RUNS", "HIGH", "WICKETS", "BOUNDARIES"],
        [
          combined.Runs,
          bat["High score"],
          combined.Wickets,
          boundaries.Fours + boundaries.Sixes,
        ],
        115,
        96,
      );
      row(
        ["FOURS", "SIXES", "100s", "50s", "NOT OUT"],
        [
          boundaries.Fours,
          boundaries.Sixes,
          bat["100s"],
          bat["50s"] + 1,
          bat["Not out"] + 2,
        ],
        295,
        57,
      );
    } else if (word === "Project theatre") {
      const backdrop = ctx.createLinearGradient(0, 0, 1024, sheet.height);
      backdrop.addColorStop(0, "#101d3e");
      backdrop.addColorStop(1, "#054a52");
      ctx.fillStyle = backdrop;
      ctx.fillRect(0, 0, 1024, sheet.height);
      ctx.fillStyle = "#ffcc78";
      ctx.beginPath();
      ctx.moveTo(476, 80);
      ctx.lineTo(476, 202);
      ctx.lineTo(580, 141);
      ctx.fill();
      refreshScreen = () => {
        const film = selectedFilm();
        ctx.fillStyle = backdrop;
        ctx.fillRect(0, 218, 1024, sheet.height - 218);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 86px Arial";
        ctx.fillText(films[film][0], 512, 332, 920);
        ctx.fillStyle = "#a4f4e2";
        ctx.font = "bold 43px Arial";
        ctx.fillText("DEMO 0" + (film + 1) + "   /   05", 512, 433);
        tex.needsUpdate = true;
        dirty = true;
      };
      refreshScreen();
    } else ctx.fillText(word, 512, sheet.height / 2 + 20, 930);
    if (file) {
      const img = new Image();
      img.onload = () => {
        if (dead) return;
        const logo = file.startsWith("/org/");
        if (logo)
          ctx.fillStyle = file.endsWith("dsci.png") ? "#06134b" : "white";
        const k =
          // The Institute wordmark occupies the middle 36% of a square canvas.
          Math.min(
            1024 / img.width,
            sheet.height /
              (img.height * (file.endsWith("institute.png") ? 0.4 : 1)),
          ) * (logo ? 0.88 : 1);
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
      img.src = file.startsWith("/") ? file : "/" + file + ".webp";
    }
    box(x, y, z, w + 0.11, h + 0.11, 0.1, black);
    const face = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        map: tex,
        fog: !field,
        toneMapped: !field && !file?.startsWith("/org/"),
      }),
    );
    face.position.set(x, y, z + 0.056);
    scene.add(face);
    if (field && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const streak = new T.Mesh(
        new T.PlaneGeometry(w * 0.18, h * 0.014),
        new T.MeshBasicMaterial({ color: 0xffdb86, transparent: true }),
      );
      streak.position.set(x, y + h * 0.49, z + 0.061);
      scene.add(streak);
      lightSweep = (progress) => {
        streak.position.x = x + w * 0.41 * (2 * progress - 1);
        streak.material.opacity = Math.sin(progress * Math.PI);
        streak.visible = progress < 1;
      };
    }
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
  if (field || hall) {
    glow.intensity = field ? 0 : 6;
    venue(id, { scene, light, maps: surfaces, points, obs, panel });
  } else {
    const flooring = new T.MeshStandardMaterial({
      map: surfaces.get(
        lab
          ? "concrete_wall_004"
          : studio
            ? "asphalt_floor"
            : "oak_wood_planks",
        4,
        4,
      ),
    });
    box(0, -0.055, 0, 10, 0.1, 10, ivory).material = flooring;
    box(0, 2, -5, 10, 4, 0.13, wall).material = new T.MeshStandardMaterial({
      map: surfaces.get(
        id === 3 ? "factory_brick" : lab ? "concrete_wall_004" : "grey_plaster",
        3,
        1.2,
      ),
      color: id === 3 ? ivory : wall,
    });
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
          box(
            sign * 4.86,
            2,
            j * 0.72,
            0.15,
            3.9,
            0.63,
            studio ? black : metal,
          );
      }
      if (id === 1)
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
    panel(
      0,
      2.94,
      -4.79,
      id === 0 ? 1.68 : 3.65,
      0.62,
      [
        "WORK",
        "PROJECTS   /   GITHUB",
        "DOCUMENT ARCHIVE",
        "CYCLE WORKSHOP",
        "VISION STUDIO",
        "BOLT",
        "UBC   /   COMMONS",
        "CRICKET PAVILION",
      ][id],
    );
    const ranges: number[] = [];
    const positions =
      id === 0
        ? [
            [0, -3.35],
            [-3, -3.35],
            [3, -3.35],
            [-2.8, 3.35],
            [2.8, 3.35],
          ]
        : [
            [-3, -2],
            [0, -3.55],
            [3, -2],
          ];
    for (let i = 0; i < positions.length; i++) {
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
      if (id === 0) {
        function faceAisle() {
          for (const m of scene.children.slice(ranges[i])) {
            m.position.x = 2 * x - m.position.x;
            m.position.z = 2 * z - m.position.z;
            m.rotateY(Math.PI);
          }
        }
        if (i === 4) {
          points[i].y = 2.55;
          box(x, 0.54, z, 0.92, 1.08, 0.57, wood);
          box(x, 1.1, z, 1.08, 0.09, 0.69, metal);
          box(x, 0.73, z + 0.29, 0.84, 0.47, 0.025, "#183f79");
          panel(x, 0.74, z + 0.32, 0.68, 0.28, "DSCI");
          bar(x + 0.3, 1.1, z, x + 0.3, 1.4, z - 0.12, 0.018, black);
          ball(x + 0.3, 1.4, z - 0.12, 0.046, black);
          panel(x, 1.83, z - 0.83, 1.03, 1.03, "DSCI", "/org/dsci.png");
          faceAisle();
          obs.push([x, z, 0.76, 0.57]);
          continue;
        }
        const accent = ["#25423e", "#27456a", "#824d32", "#53653f"][i];
        box(x, 1.6, z - 1.42, z < 0 ? 2.96 : 3.72, 3.2, 0.12, accent);
        box(x, 0.015, z, z < 0 ? 2.92 : 3.64, 0.025, 2.95, accent);
        table(x, z, 2.45, 1, oak);
        points[i].y = i === 0 ? 3 : 2.72;
        if (i === 0) panel(x, 2.32, z - 0.85, 2.14, 0.76, "BC", "/org/gov.png");
        if (i === 0) {
          const bars: T.Mesh[] = [];
          for (const side of [-1, 1]) {
            const u = x + side * 0.58;
            box(u, 1.12, z, 0.12, 0.6, 0.13, metal);
            panel(u, 1.52, z, 1.03, 0.72, side < 0 ? "AI LAB" : "DATA");
            for (let j = 0; j < 6; j++)
              bars.push(box(
                u - 0.37 + j * 0.14,
                1.35 + 0.04 * (j % 3),
                z + 0.07,
                0.084,
                0.11 + 0.08 * (j % 3),
                0.025,
                "#81b3a1",
              ));
          }
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            lightSweep = (progress) => bars.forEach((bar, index) => {
              const height = 0.11 + 0.08 * (index % 3);
              const amount = Math.min(1, Math.max(0.08, progress * 1.6 - (index % 6) * 0.12));
              bar.scale.y = height * amount;
              bar.position.y = 1.295 + bar.scale.y / 2;
            });
          }
          box(x, 0.89, z + 0.34, 0.85, 0.045, 0.25, metal);
          const u = x + 0.87;
          box(u, 0.936, z + 0.28, 0.38, 0.135, 0.38, "#bd995f");
          box(u, 0.93, z + 0.473, 0.36, 0.103, 0.012, black);
          for (let j = 0; j < 18; j++)
            box(
              u - 0.166 + j * 0.0195,
              0.93,
              z + 0.48,
              0.008,
              0.102,
              0.009,
              "#cbab73",
            ).rotation.z = 0.21;
          panel(u, 1.07, z + 0.22, 0.61, 0.105, "NVIDIA DGX Spark");
        } else if (i === 1) {
          panel(x, 1.82, z - 0.83, 2.85, 1.57, "DSSG", "midterm");
          for (let j = 0; j < 4; j++)
            box(
              x - 0.62,
              0.89 + j * 0.068,
              z,
              0.65,
              0.062,
              0.42,
              j % 2 ? ivory : accent,
            );
          box(x + 0.49, 0.89, z, 0.78, 0.05, 0.49, black);
          panel(
            x + 0.49,
            1.16,
            z - 0.23,
            0.76,
            0.44,
            "UBC  /  DSI",
            "/org/institute.png",
          );
        } else if (i === 2) {
          box(x - 0.46, 1.07, z, 1, 0.39, 0.69, metal);
          box(x - 0.46, 1.3, z, 1.08, 0.1, 0.78, black);
          box(x - 0.46, 1.09, z + 0.34, 0.8, 0.06, 0.1, black);
          for (let j = 0; j < 6; j++)
            box(
              x + 0.48,
              0.89 + j * 0.046,
              z,
              0.55,
              0.04,
              0.68,
              j % 2 ? ivory : oak,
            ).rotation.y = 0.09 * j;
          panel(
            x + 0.69,
            1.95,
            z - 0.77,
            1.22,
            0.55,
            "Extern",
            "/org/extern.svg",
          );
          panel(
            x - 0.69,
            1.95,
            z - 0.77,
            1.22,
            0.55,
            "Outamation",
            "/org/out.png",
          );
        } else {
          panel(x, 1.18, z - 0.84, 2.05, 0.23, "UBC  /  STUDENT HOUSING");
          panel(x, 1.98, z - 0.97, 2.6, 1.34, "Totem Park", "totem");
          for (let j = 0; j < 5; j++) {
            box(
              x - 0.8 + j * 0.4,
              0.95,
              z,
              0.32,
              0.18,
              0.47,
              [oak, accent, wood, metal, ivory][j],
            );
            box(x - 0.8 + j * 0.4, 0.95, z + 0.24, 0.21, 0.065, 0.01, ivory);
          }
        }
        if (z > 0) faceAisle();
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
      if (id === 1 && i === 1) {
        panel(x, 1.93, z, 3.65, 2.05, p.name, p.image);
        points[i].y = 3.14;
        continue;
      }
      if (id === 5) {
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
      .slice(0, positions.length)
      .forEach((start, i) =>
        scene.children
          .slice(start, ranges[i + 1])
          .forEach((m) => (m.userData.exhibit = i)),
      );
    // Give each space an identifiable silhouette even before the exhibits open.
    if (id === 0) {
      for (const side of [-1, 1]) {
        shelf(side * 4.1, 0);
        for (const z of [-2.6, 2.6])
          box(
            side * 2.75,
            3.58,
            z,
            2.5,
            0.08,
            0.22,
            ivory,
          ).material.emissive.set("#8c764f");
      }
    } else if (id === 3) {
      for (const side of [-1, 1]) {
        box(2.95 * side, 1.8, -4.69, 2.17, 2.4, 0.13, wood);
        for (let j = 0; j < 6; j++) {
          const x = 2.95 * side - 0.77 + j * 0.3;
          bar(x, 2.8, -4.55, x, 2.28 - 0.17 * (j % 3), -4.55, 0.037, metal);
          box(
            x,
            2.25 - 0.17 * (j % 3),
            -4.55,
            0.105,
            0.21,
            0.1,
            j % 2 ? "#98391d" : black,
          );
        }
      }
    } else if (studio) {
      glow.intensity = 3;
      for (const s of [-1, 1]) {
        const x = s * 2;
        bar(x, 0, -0.38, x, 2.6, -0.38, 0.032, metal);
        for (let j = 0; j < 3; j++)
          bar(
            x,
            0.45,
            -0.38,
            x + 0.43 * Math.sin(j * 2.1),
            0.01,
            -0.38 + 0.43 * Math.cos(j * 2.1),
            0.022,
            metal,
          );
        const soft = new T.Mesh(
          new T.CylinderGeometry(0.48, 0.26, 0.33, 8),
          mats.get(black),
        );
        soft.position.set(x, 2.3, -0.38);
        soft.rotation.z = s * 1.22;
        scene.add(soft);
        const face = new T.Mesh(
          new T.CircleGeometry(0.455, 8),
          new T.MeshBasicMaterial({ color: 0xfff6d9, side: T.DoubleSide }),
        );
        face.rotation.y = -s * 1.22;
        face.position.set(x - s * 0.21, 2.33, -0.33);
        scene.add(face);
        obs.push([x, -0.38, 0.48, 0.48]);
      }
    } else if (id === 5) {
      for (const x of [-1, 0, 1]) {
        box(x, 0.46, 1.27, 0.66, 0.14, 0.63, "#345446");
        box(x, 0.77, 1.56, 0.66, 0.68, 0.11, "#345446").rotation.x = 0.16;
        bar(x, 0, 1.27, x, 0.46, 1.27, 0.061, metal);
        obs.push([x, 1.27, 0.47, 0.52]);
      }
    }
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
      obs.push([-1.58, -2.65, 0.37, 0.37]);
      for (const s of [-1, 1]) {
        for (const z of [0.55, 1.95]) {
          for (let j = 0; j < 3; j++) {
            const x = (1.45 + j * 0.93) * s;
            box(x, 0.48, z, 0.83, 0.22, 0.76, "#7e322c");
            box(x, 0.82, z + 0.35, 0.83, 0.85, 0.2, "#7e322c").rotation.x =
              0.13;
            box(x, 0.2, z, 0.58, 0.4, 0.5, black);
          }
          obs.push([s * 2.4, z, 1.54, 0.64]);
        }
      }
    } else if (id === 2) {
      for (const side of [-1, 1]) {
        box(2.7 * side, 1.38, -4.39, 2.9, 2.76, 0.65, wood);
        for (let x = 0; x < 5; x++)
          for (let y = 0; y < 8; y++) {
            const u = side * 2.7 - 1.1 + x * 0.55,
              v = 0.23 + y * 0.33;
            box(u, v, -4.04, 0.52, 0.298, 0.12, oak);
            box(u, v, -3.97, 0.23, 0.078, 0.018, ivory);
          }
      }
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
    if (!lab && id !== 3) box(0, 0.008, 1.15, 4.7, 0.012, 4, wall);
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
    for (const c of [wood, oak]) {
      const m = mats.get(c);
      if (m) {
        m.map = surfaces.get("oak_wood_planks");
        m.color.set(c === wood ? "#c3b09b" : "#ffffff");
      }
    }
  }
  if (document.documentElement.dataset.theme === "dark") {
    ambient.color.set(0xbbceff);
    ambient.intensity = field ? 1.3 : 1.12;
    light.color.set(0xb3cfff);
    light.intensity = 1.2;
    if (field) {
      scene.backgroundIntensity = 0.13;
      scene.environmentIntensity = 0.15;
      scene.fog?.color.set(0x14233a);
      for (const z of [-36, 36]) {
        const flood = new T.PointLight(0xf5faff, 2200, 85);
        flood.position.set(0, 26, z);
        scene.add(flood);
      }
      for (const obj of scene.children) {
        if (
          obj instanceof T.Mesh &&
          Math.abs(obj.position.y - 16) < 0.75 &&
          Math.abs(obj.position.z + 35.82) < 0.01 &&
          obj.scale.x < 1
        ) {
          obj.material = new T.MeshBasicMaterial({ color: 0xfff7db });
        }
      }
    } else glow.intensity = 19;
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
      x: 50 + (x - w) * scale,
      y: 50 + (z - d) * scale,
      width: w * scale * 2,
      height: d * scale * 2,
    }))
      obstacle.setAttribute(attr, String(value));
    obstacle.setAttribute("fill", "#626d64");
    where.insertBefore(obstacle, where.children[1]);
  }
  where.querySelectorAll("g").forEach((g, i) => {
    const x = points[i].x * scale + 50,
      z = points[i].z * scale + 50;
    g.setAttribute(
      "transform",
      `translate(${x - [20, 50, 80, 70, 45][i]} ${z - (i === 1 ? 14 : 30)})`,
    );
    if (field) {
      g.setAttribute(
        "transform",
        `translate(${x} ${z}) scale(.56) translate(${-[20, 50, 80, 70, 45][i]} ${-(i === 1 ? 14 : 30)})`,
      );
    }
  });
  const pos = camera.position;
  const start = field ? 29 : hall ? 6.95 : 3.55;
  pos.set(0, 1.58 + rise(start), start);
  camera.rotation.order = "YXZ";
  let yaw = 0,
    pitch = hall ? -0.155 : field ? -0.08 : -0.06,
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
    return ray
      .intersectObjects(scene.children, false)
      .find((hit) => !("isInstancedMesh" in hit.object))?.object.userData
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
    camera.fov = field
      ? Math.max(40, (2 * Math.atan(0.32 / camera.aspect) * 180) / Math.PI)
      : camera.aspect < 1
        ? 84
        : 67;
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
  let activePin = -1;
  function down(e: KeyboardEvent) {
    if (e.target instanceof HTMLSelectElement) return;
    if (host.querySelector(".inspect")) return;
    if (e.code === "KeyE") {
      const n = nearest();
      if (activePin >= 0) inspect(activePin);
      else if (n.d < 2.7) inspect(n.i);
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
  const actors = id === 1 || id === 6 || id === 7 ? life(scene, id) : null;
  let previous = 0,
    clock = 0;
  let last = 0,
    frame = 0;
  let viewing = false;
  let sweepStart: number | undefined;
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (host.querySelector(".inspect")) {
      viewing = true;
      keys.clear();
      return;
    }
    if (viewing) {
      viewing = false;
      refreshScreen?.();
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
        .multiplyScalar(dt * (field ? 6.5 : 3.3))
        .applyAxisAngle(new T.Vector3(0, 1, 0), yaw);
      const free = (x: number, z: number) =>
        (field
          ? Math.hypot(x, z) < 48.7
          : hall
            ? Math.abs(x) < 7.42 && Math.abs(z) < 7.53
            : Math.abs(x) < 4.63 && Math.abs(z) < 4.61) &&
        !obs.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d);
      if (free(pos.x + step.x, pos.z)) pos.x += step.x;
      if (free(pos.x, pos.z + step.z)) pos.z += step.z;
      pos.y = 1.58 + rise(pos.z);
      if (
        pos.z > (field ? 48.4 : hall ? 7.36 : 4.42) &&
        Math.abs(pos.x) < (field ? 2.2 : 0.86)
      ) {
        blur();
        exit();
        return;
      }
      dirty = true;
    }
    if (
      actors &&
      host.closest("main")?.dataset.motion === "on" &&
      now - previous >= 33
    ) {
      clock += Math.min(0.1, (now - previous) / 1000);
      actors.draw(clock);
      previous = now;
      dirty = true;
    }
    if (lightSweep) {
      sweepStart ??= now;
      const progress = Math.min(1, (now - sweepStart) / 1250);
      lightSweep(progress);
      if (progress === 1) lightSweep = undefined;
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    camera.rotation.set(pitch, yaw, 0);
    camera.updateMatrixWorld();
    const near = nearest();
    // Prefer the closest station in view. Penalize off-axis labels at equal distances.
    let best = Infinity;
    activePin = -1;
    pins.forEach((pin, i) => {
      const v = points[i].clone();
      v.y = Math.min(v.y, pos.y + 0.42 * Math.hypot(v.x - pos.x, v.z - pos.z));
      v.project(camera);
      pin.hidden = true;
      if (
        field ||
        v.z > 1 ||
        v.z < 0 ||
        Math.abs(v.x) > 0.95 ||
        Math.abs(v.y) > 0.92
      )
        return;
      const score =
        Math.hypot(points[i].x - pos.x, points[i].z - pos.z) +
        Math.abs(v.x) * 3;
      if (score >= best) return;
      best = score;
      activePin = i;
      pin.style.left =
        "clamp(min(108px, 50%), " +
        (v.x + 1) * 50 +
        "%, max(50%, 100% - 108px))";
      pin.style.top =
        "clamp(110px, " + (1 - v.y) * 50 + "%, max(110px, 100% - 156px))";
      pin.classList.toggle("near", near.i === i && near.d < 2.7);
    });
    if (activePin >= 0) pins[activePin].hidden = false;
    dot.setAttribute(
      "transform",
      `translate(${50 + pos.x * scale} ${50 + pos.z * scale}) rotate(${(-yaw * 180) / Math.PI})`,
    );
    where.setAttribute("aria-label", "Room map, exit on the bottom wall");
    renderer.render(scene, camera);
  }
  tick(0);
  return () => {
    actors?.dispose();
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
    surfaces.dispose();
    light.shadow.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

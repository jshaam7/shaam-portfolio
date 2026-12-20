import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { materials } from "./venues";

export function avenue(refresh: () => void) {
  const group = new T.Group(),
    maps = materials(refresh);
  const oak = new T.MeshStandardMaterial({
    map: maps.get("oak_wood_planks", 2, 1),
  });
  const brick = new T.MeshStandardMaterial({
    map: maps.get("factory_brick", 2, 1.5),
  });
  const stone = new T.MeshStandardMaterial({
    map: maps.get("concrete_wall_004", 2, 1.5),
  });
  const stucco = new T.MeshStandardMaterial({
    map: maps.get("grey_plaster", 2, 2),
    color: 0xfff4df,
  });
  const glass = new T.MeshStandardMaterial({
    color: 0x57747a,
    metalness: 0.32,
    roughness: 0.28,
    envMap: maps.get("evening_meadow"),
    envMapIntensity: 0.66,
  });
  const windows = glass.clone();
  windows.emissive.set(0xffbd70);
  const bulbs = new T.MeshStandardMaterial({
    color: 0xfff1d4,
    emissive: 0xffce86,
  });
  const flood = new T.MeshStandardMaterial({
    color: 0xf9fffc,
    emissive: 0xcffaff,
  });
  const road = maps.get("asphalt_floor", 11, 1);
  const dark = "#2e3837",
    white = "#e3dbca";
  const mesh = (
    g: T.BufferGeometry,
    c: string | T.Material,
    x: number,
    y: number,
    z: number,
  ) => {
    const m = new T.Mesh(
      g,
      typeof c === "string" ? new T.MeshStandardMaterial({ color: c }) : c,
    );
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    group.add(m);
    return m;
  };
  const box = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string | T.Material,
    r = 0,
  ) =>
    mesh(
      r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
    );
  const pole = (
    x: number,
    y: number,
    z: number,
    h: number,
    r: number,
    c: string,
  ) => mesh(new T.CylinderGeometry(r, r * 1.07, h, 16), c, x, y, z);
  const lane = mesh(
    new T.PlaneGeometry(132, 4),
    new T.MeshStandardMaterial({
      map: road,
      bumpMap: road,
      bumpScale: 0.022,
      color: 0xbababa,
    }),
    0,
    0.009,
    0,
  );
  lane.rotation.x = -Math.PI / 2;
  lane.castShadow = false;
  // Soft, stretched pools under the lamps approximate the reflection without
  // additional shadow maps or a reflection render pass.
  const pool = document.createElement("canvas");
  pool.width = pool.height = 96;
  const c = pool.getContext("2d")!;
  const radial = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  radial.addColorStop(0, "#ffcb83");
  radial.addColorStop(0.42, "#ffbf6348");
  radial.addColorStop(1, "#ffa95000");
  c.fillStyle = radial;
  c.fillRect(0, 0, 96, 96);
  const reflection = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(pool),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  const names = [
    "WORK",
    "PROJECTS",
    "DOCUMENT ARCHIVE",
    "CYCLE WORKSHOP",
    "VISION STUDIO",
    "BOLT",
    "UBC   /   COURSEWORK",
    "CRICKET GROUND",
  ];
  for (const s of [-1, 1]) {
    for (let i = -65; i <= 65; i += 2)
      box(i, 0.052, s * 2.39, 1.993, 0.116, 1.14, stone, 0.017);
    for (const x of [-10, 0, 10]) {
      for (let j = 0; j < 7; j++)
        box(x, 0.014, j * 0.49 - 1.47, 1.12, 0.006, 0.22, white);
      pole(x - 1.5, 1.61, s * 1.87, 3.2, 0.037, dark);
      box(x - 1.5, 3.18, s * 1.82, 0.18, 0.09, 0.56, bulbs, 0.032);
      const patch = mesh(
        new T.PlaneGeometry(5, 2.6),
        reflection,
        x - 1.5,
        0.026,
        s * 1.25,
      );
      patch.rotation.x = -Math.PI / 2;
      patch.castShadow = false;
      pole(x + 1.36, 1.1, s * 2.65, 2.2, 0.099, "#604933");
      for (let j = 0; j < 12; j++) {
        const crown = mesh(
          new T.IcosahedronGeometry(0.62, 1),
          ["#466039", "#536c43", "#657745"][j % 3],
          x + 1.36 + Math.sin(j * 4) * 0.48,
          2.25 + j * 0.092,
          s * 2.48 + Math.cos(j * 4) * 0.44,
        );
        crown.scale.y = 0.84;
      }
    }
    for (let k = 0; k < 4; k++) {
      const x = k * 10 - 15,
        i = k + (s > 0 ? 4 : 0),
        h = [5.5, 4.8, 4, 3.35, 5, 3.9, 5.7, 3.4][i];
      if (![0, 1, 6, 7].includes(i)) {
        box(x, 0.1, s * 5.5, 9.9, 0.2, 5.9, "#536846");
        for (const a of [-3, 0, 3]) {
          pole(x + a, 1.45, s * 5, 2.8, 0.15, "#604933");
          for (let j = 0; j < 6; j++)
            mesh(
              new T.IcosahedronGeometry(1.14, 1),
              j % 2 ? "#415c38" : "#637844",
              x + a + Math.cos(j) * 0.65,
              2.6 + j * 0.23,
              s * 5 + Math.sin(j) * 0.75,
            );
        }
        box(x, 0.58, s * 3.25, 2.6, 0.12, 0.55, oak);
        box(x, 0.93, s * 3.52, 2.6, 0.5, 0.08, oak);
        for (const a of [-1, 1])
          box(x + a, 0.34, s * 3.25, 0.08, 0.5, 0.49, dark);
        continue;
      }
      const base = [stone, glass, brick, brick, dark, oak, brick, stucco][i];
      box(x, h / 2, s * 5.42, 8.2, h, 5, base, 0.045);
      box(x, h, s * 5.4, 8.43, 0.18, 5.26, i === 3 ? oak : dark, 0.04);
      for (const a of [-1, 1]) {
        const u = x + a * 2.4;
        box(u, 1.43, s * 2.9, 2.7, 2.42, 0.1, windows);
        for (let j = -1; j <= 1; j++)
          box(u + j * 1.35, 1.43, s * 2.79, 0.065, 2.55, 0.085, dark);
        box(u, 0.25, s * 2.77, 2.79, 0.22, 0.21, stone);
        box(u, 2.23, s * 2.79, 2.75, 0.065, 0.085, dark);
        if (i === 6 || i === 2)
          for (const n of [-1, 1]) {
            pole(u + n * 1.24, 1.7, s * 2.55, 3.14, 0.136, white);
            pole(u + n * 1.24, 0.29, s * 2.55, 0.36, 0.21, white);
          }
      }
      if (i === 0)
        for (let j = -9; j <= 9; j++)
          box(x + j * 0.42, 4.43, s * 2.79, 0.075, 2, 0.33, oak).rotation.y =
            0.45;
      if (i === 1) {
        for (let j = -5; j <= 5; j++)
          box(x + j * 0.77, 3.89, s * 2.88, 0.045, 1.8, 0.11, dark);
        mesh(
          new T.SphereGeometry(1.69, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
          white,
          x,
          4.88,
          s * 5.1,
        );
      }
      if (i === 2 || i === 6)
        for (const a of [-1, 1])
          box(
            x + a * 1.85,
            h + 0.31,
            s * 5.3,
            4.16,
            0.2,
            5.62,
            "#69514b",
          ).rotation.z = -a * 0.27;
      if (i === 3)
        for (let j = -9; j <= 9; j++)
          box(
            x + j * 0.43,
            2.75,
            s * 2.4,
            0.43,
            0.1,
            1.24,
            j % 2 ? "#934a33" : white,
          ).rotation.x = -s * 0.24;
      if (i === 4)
        for (let n = 0; n < 4; n++)
          box(x, 3.42 + n * 0.43, s * 2.74, 8.12, 0.18, 0.35, "#745c48", 0.08);
      if (i === 5)
        for (let j = 0; j < 5; j++)
          box(x, 3 + j * 0.2, s * 2.78, 8, 0.05, 0.24, white);
      if (i === 6) {
        box(x, 4.28, s * 2.87, 6.85, 1.19, 0.13, windows);
        for (let n = -4; n <= 4; n++)
          box(x + n * 0.84, 4.28, s * 2.77, 0.075, 1.19, 0.1, white);
      }
      if (i === 7)
        for (const a of [-1, 1]) {
          pole(x + a * 3.4, 3.5, s * 3.2, 7, 0.08, dark);
          box(x + a * 3.4, 7, s * 3.18, 1.8, 0.84, 0.13, flood);
        }
      box(x, 1.3, s * 2.74, 1.65, 2.55, 0.2, dark, 0.04);
      for (const a of [-1, 1]) {
        box(x + a * 0.39, 1.34, s * 2.61, 0.715, 2.21, 0.075, glass);
        pole(x + a * 0.11, 1.2, s * 2.53, 0.49, 0.019, "#e7b36d");
      }
      const sign = document.createElement("canvas");
      sign.width = 1024;
      sign.height = 160;
      const ctx = sign.getContext("2d")!;
      ctx.fillStyle = [
        "#293b39",
        "#28424f",
        "#693a2a",
        "#733720",
        "#202321",
        "#65513f",
        "#163352",
        "#204633",
      ][i];
      ctx.fillRect(0, 0, 1024, 160);
      ctx.font = "bold 78px Georgia";
      ctx.fillStyle = "#f6ecd7";
      ctx.textAlign = "center";
      ctx.fillText(names[i], 512, 107, 958);
      const tex = new T.CanvasTexture(sign);
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 8;
      const board = mesh(
        new T.PlaneGeometry(3.66, 0.57),
        new T.MeshBasicMaterial({ map: tex }),
        x,
        2.98,
        s * 2.06,
      );
      board.rotation.y = s > 0 ? Math.PI : 0;
      if (i !== 3) box(x, 2.655, s * 2.5, 3.9, 0.115, 0.96, dark, 0.04);
    }
  }
  return {
    group,
    setNight(amount: number) {
      windows.emissiveIntensity = amount * 0.62;
      windows.envMapIntensity = 0.66 - 0.53 * amount;
      glass.envMapIntensity = 0.66 - 0.5 * amount;
      bulbs.emissiveIntensity = amount * 2;
      flood.emissiveIntensity = amount * 1.7;
      reflection.opacity = amount * 0.47;
    },
    dispose() {
      maps.dispose();
      group.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          m.material.map?.dispose();
          m.material.dispose();
        }
      });
    },
  };
}

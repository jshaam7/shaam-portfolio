import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function materials(refresh: () => void) {
  const textures = new Map<string, T.Texture>();
  let active = true;
  const get = (name: string, u = 1, v = 1) => {
    const key = [name, u, v].join("/");
    if (textures.has(key)) return textures.get(key)!;
    const tex = new T.TextureLoader().load(
      "/materials/" + name + ".webp",
      () => {
        if (active) refresh();
      },
    );
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(u, v);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    if (name === "evening_meadow")
      tex.mapping = T.EquirectangularReflectionMapping;
    textures.set(key, tex);
    return tex;
  };
  return {
    get,
    dispose() {
      active = false;
      textures.forEach((t) => t.dispose());
    },
  };
}

type Build = {
  scene: T.Scene;
  light: T.DirectionalLight;
  maps: ReturnType<typeof materials>;
  points: T.Vector3[];
  obs: number[][];
  panel: (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    word: string,
    file?: string,
  ) => void;
};
export function venue(
  id: number,
  { scene, light, maps, points, obs, panel }: Build,
) {
  const field = id === 7;
  const timber = new T.MeshStandardMaterial({
    map: maps.get("oak_wood_planks"),
    roughness: 0.72,
  });
  const mats = new Map<string, T.MeshStandardMaterial>();
  const solid = (color: string) => {
    if (!mats.has(color))
      mats.set(color, new T.MeshStandardMaterial({ color }));
    return mats.get(color)!;
  };
  const cube = new T.BoxGeometry(),
    round = new T.CylinderGeometry(1, 1, 1, 24);
  const add = (
    geo: T.BufferGeometry,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
  ) => {
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    scene.add(o);
    return o;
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
  ) => {
    const o = add(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : cube,
      typeof c === "string" ? solid(c) : c,
      x,
      y,
      z,
    );
    if (!r) o.scale.set(w, h, d);
    return o;
  };
  const rod = (
    x: number,
    y: number,
    z: number,
    h: number,
    r: number,
    c: string,
  ) => {
    const m = add(round, solid(c), x, y, z);
    m.scale.set(r, h, r);
    return m;
  };
  const exhibit = (
    i: number,
    x: number,
    y: number,
    z: number,
    build: () => void,
  ) => {
    points.push(new T.Vector3(x, y, z));
    const first = scene.children.length;
    build();
    scene.children.slice(first).forEach((o) => (o.userData.exhibit = i));
  };
  const white = "#f6f1e0",
    steel = "#344044",
    green = "#214e3e";
  if (field) {
    const sky = maps.get("evening_meadow");
    scene.background = sky;
    scene.environment = sky;
    scene.environmentIntensity = 0.32;
    scene.fog = new T.FogExp2("#dddeda", 0.006);
    light.position.set(-21, 29, 12);
    Object.assign(light.shadow.camera, {
      left: -30,
      right: 30,
      top: 30,
      bottom: -30,
      far: 95,
    });
    light.shadow.camera.updateProjectionMatrix();
    light.shadow.mapSize.set(2048, 2048);
    const grass = maps.get("grass_ground", 24, 24);
    const turf = new T.MeshStandardMaterial({
      map: grass,
      color: "#84c36d",
      bumpMap: grass,
      bumpScale: 0.035,
    });
    const outfield = add(new T.PlaneGeometry(132, 132), turf, 0, 0, 0);
    outfield.rotation.x = -Math.PI / 2;
    for (let k = -7; k <= 7; k++)
      box(
        k * 8,
        0.004,
        0,
        4,
        0.003,
        116,
        new T.MeshBasicMaterial({
          color: 0x96be63,
          transparent: true,
          opacity: 0.115,
          depthWrite: false,
        }),
      ).castShadow = false;
    const pitch = new T.MeshStandardMaterial({
      map: maps.get("grass_ground", 1, 6),
      color: "#ffdc9a",
    });
    box(0, 0.018, 0, 3.05, 0.025, 22.6, pitch);
    for (const s of [-1, 1]) {
      box(0, 0.042, s * 10.06, 2.64, 0.012, 0.045, white);
      box(0, 0.042, s * 8.84, 4.1, 0.012, 0.048, white);
      for (const a of [-1, 1])
        box(a * 1.32, 0.042, s * 10, 0.045, 0.012, 2.32, white);
    }
    const boundary = add(
      new T.TorusGeometry(49, 0.055, 6, 160),
      solid(white),
      0,
      0.07,
      0,
    );
    boundary.rotation.x = Math.PI / 2;
    for (let j = 0; j < 72; j++) {
      const a = (j * Math.PI) / 36;
      const fence = box(
        52 * Math.sin(a),
        0.5,
        52 * Math.cos(a),
        4.57,
        0.95,
        0.08,
        j % 4 ? white : green,
      );
      fence.rotation.y = a;
    }
    // Covered spectator stands beyond the rope.
    for (const s of [-1, 1]) {
      for (let k = 0; k < 9; k++)
        box(
          s * (53 + k * 0.9),
          k * 0.42 + 0.2,
          0,
          0.95,
          0.55,
          42,
          k % 2 ? green : steel,
        );
      for (let j = -3; j <= 3; j++) rod(s * 59, 4, j * 6, 8, 0.13, steel);
      box(s * 56, 7.6, 0, 11, 0.25, 44, white).rotation.z = s * 0.09;
      for (const z of [-36, 36]) {
        rod(s * 33, 8, z, 16, 0.16, steel);
        box(s * 33, 16, z, 5, 2.5, 0.3, steel);
        for (let j = -3; j <= 3; j++)
          for (let k = -1; k <= 1; k++)
            box(
              s * 33 + j * 0.64,
              16 + k * 0.65,
              z + 0.18,
              0.54,
              0.52,
              0.1,
              white,
            );
      }
    }
    box(0, 2.35, -50, 16, 4.7, 0.18, white);
    box(0, 2.4, 50, 13, 4.8, 0.25, green);
    for (let j = -8; j <= 8; j++) {
      rod(j * 0.34, 0.54, 48, 0.98, 0.055, white);
    }
    exhibit(0, -8, 3.48, -7, () => {
      panel(-8, 2, -7, 4.5, 2.1, "BCMCL    /    PLAYER");
      for (const x of [-9.65, -6.35]) rod(x, 0.6, -7, 1.2, 0.08, steel);
      obs.push([-8, -7, 2.43, 0.28]);
    });
    exhibit(1, 0, 1.47, 10, () => {
      for (const z of [-10.06, 10.06]) {
        for (const x of [-0.096, 0, 0.096])
          rod(x, 0.39, z, 0.71, 0.019, "#d8aa62");
        for (const x of [-0.048, 0.048])
          rod(x, 0.755, z, 0.097, 0.013, "#bb8447").rotation.z = Math.PI / 2;
        obs.push([0, z, 0.29, 0.19]);
      }
    });
    exhibit(2, 8, 3.45, -7, () => {
      box(8, 2.45, -7, 5, 0.16, 3, green).rotation.x = 0.12;
      for (const x of [5.8, 10.2])
        for (const z of [-8.1, -5.9]) rod(x, 1.2, z, 2.4, 0.05, white);
      panel(8, 2.32, -5.6, 4.7, 0.54, "CAMPUS CRICKET");
      box(8, 0.5, -7, 4, 0.13, 0.6, timber);
      for (const x of [6.4, 9.6]) box(x, 0.24, -7, 0.12, 0.5, 0.5, white);
      obs.push([8, -7, 2.3, 0.62]);
    });
    for (const [i, x] of [
      [3, -15],
      [4, 15],
    ]) {
      exhibit(i, x, 3.4, 4, () => {
        box(x, 1.9, 4, 4.5, 1.9, 0.18, green);
        panel(
          x,
          2,
          4.12,
          4.25,
          1.3,
          i === 3 ? "31*   /   172.22 SR" : "104*   /   14 WICKETS",
        );
        for (const side of [-1, 1])
          rod(x + side * 1.7, 0.63, 4, 1.26, 0.065, steel);
        obs.push([x, 4, 2.48, 0.32]);
      });
    }
    return;
  }
  // Tiered lecture theatre with a central stair and two side aisles.
  const plaster = new T.MeshStandardMaterial({
    map: maps.get("grey_plaster", 4, 2),
    color: "#e5dac7",
  });
  box(0, 3.1, -8, 16, 6.2, 0.16, plaster);
  box(0, 3.1, 8, 16, 6.2, 0.16, plaster);
  box(0, 6.2, 0, 16, 0.12, 16, white).castShadow = false;
  box(
    0,
    -0.08,
    0,
    16,
    0.16,
    16,
    new T.MeshStandardMaterial({ map: maps.get("oak_wood_planks", 5, 5) }),
  );
  for (const s of [-1, 1]) {
    box(s * 8, 3.1, 0, 0.12, 6.2, 16, plaster);
    for (let j = 0; j < 10; j++) {
      box(s * 7.85, 3, -7 + j * 1.58, 0.15, 6, 0.11, timber);
      box(
        s * 7.78,
        3.5,
        -6.22 + j * 1.58,
        0.05,
        3.3,
        1.33,
        j % 3 ? "#748994" : "#a3b2b6",
      );
    }
    for (let j = 0; j < 17; j++)
      box(s * (4.95 + j * 0.17), 3.12, -7.78, 0.09, 6, 0.14, timber);
    for (let j = 0; j < 6; j++) {
      box(s * 3.8, 5.86, j * 2.5 - 6, 6.4, 0.24, 1.54, white);
      box(
        s * 3.8,
        5.7,
        j * 2.5 - 6,
        5.2,
        0.055,
        0.17,
        new T.MeshBasicMaterial({ color: 0xfff2cf }),
      );
    }
  }
  const seat = new RoundedBoxGeometry(0.64, 0.14, 0.58, 2, 0.065),
    back = new RoundedBoxGeometry(0.68, 0.75, 0.16, 2, 0.075);
  const fabric = solid("#21445e");
  for (let j = 0; j < 7; j++) {
    const z = -2 + j * 1.38,
      h = 0.21 * (j + 1);
    box(0, h / 2, z, 15.8, h, 1.38, "#716d64");
    box(0, h + 0.01, z - 0.66, 15.75, 0.02, 0.055, "#dbb884");
    for (const s of [-1, 1]) {
      box(s * 3.55, h + 0.76, z - 0.4, 5.35, 0.08, 0.44, timber, 0.03);
      obs.push([s * 3.55, z, 2.85, 0.58]);
      for (let k = 0; k < 6; k++) {
        const x = s * (1.39 + k * 0.87);
        add(seat, fabric, x, h + 0.45, z + 0.11);
        add(back, fabric, x, h + 0.76, z + 0.39).rotation.x = 0.12;
        rod(x, h + 0.23, z + 0.12, 0.46, 0.06, steel);
      }
    }
  }
  box(0, 2.84, 7.82, 2, 2.75, 0.15, timber);
  exhibit(0, -5.25, 3.62, -6.7, () =>
    panel(-5.25, 2.33, -6.7, 2.6, 2.25, "AI ENGINEERING"),
  );
  exhibit(1, 0, 4.88, -7.4, () => {
    panel(0, 3.03, -7.4, 6.65, 3.37, "DATA SCIENCE");
    box(0, 0.59, -5.65, 1.35, 1.18, 0.76, timber, 0.05);
    box(0, 1.22, -5.65, 1.49, 0.09, 0.88, steel);
    rod(0.49, 1.45, -5.7, 0.43, 0.022, steel).rotation.x = 0.4;
    obs.push([0, -5.65, 0.88, 0.6]);
  });
  exhibit(2, 5.25, 3.62, -6.7, () =>
    panel(5.25, 2.33, -6.7, 2.6, 1.65, "PRODUCT  /  CONSULTING"),
  );
  exhibit(3, 3.3, 1.92, -4.56, () => {
    box(3.3, 0.52, -4.56, 1.85, 1.04, 0.52, timber);
    panel(3.3, 1.21, -4.56, 2.12, 0.55, "HONOURS  /  CREDENTIALS");
    obs.push([3.3, -4.56, 1.16, 0.49]);
  });
}

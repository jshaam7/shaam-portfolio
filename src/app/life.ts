import * as T from "three";
type Point = [number, number, number];
const skins = [0xa06240, 0xd39868, 0x744532, 0xe4b390, 0xb47451];
const shirts = [
  0xa65037, 0x344962, 0xd2a559, 0x517468, 0x683845, 0xefe4c9, 0x374342,
];
const navy = 0x223343,
  white = 0xf5eedb;

// Batch the articulated figures into a single draw call per location.
export function life(parent: T.Object3D, place: number) {
  const mesh = new T.InstancedMesh(
    new T.SphereGeometry(1, 10, 8),
    new T.MeshStandardMaterial({ roughness: 0.88 }),
    1500,
  );
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  parent.add(mesh);
  const node = new T.Object3D(),
    up = new T.Vector3(0, 1, 0),
    dir = new T.Vector3(),
    color = new T.Color();
  function shape(a: Point, b: Point, r: number, c: number, width = r) {
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    node.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    node.scale.set(width, dir.length() / 2 + r * 0.53, r);
    node.quaternion.setFromUnitVectors(up, dir.normalize());
    node.updateMatrix();
    mesh.setMatrixAt(mesh.count, node.matrix);
    mesh.setColorAt(mesh.count++, color.setHex(c));
  }
  function draw(t: number) {
    mesh.count = 0;
    function actor(
      i: number,
      x: number,
      y: number,
      z: number,
      yaw: number,
      step = 0,
      pose = "",
      phase = 0,
    ) {
      const seat = pose === "seat",
        bat = pose === "bat",
        sport = place === 7;
      const presenter = place === 1 && pose === "teach";
      const skin = skins[i % 5],
        shirt = presenter
          ? 0x205899
          : sport
            ? bat
              ? navy
              : white
            : shirts[i % 7],
        pants = sport ? white : navy;
      const hip = seat
        ? place === 1
          ? 0.64
          : 0.56
        : 0.88 + 0.035 * Math.abs(step);
      const p = (a: number, b: number, d: number): Point => [
        x + a * Math.cos(yaw) + d * Math.sin(yaw),
        y + b,
        z + d * Math.cos(yaw) - a * Math.sin(yaw),
      ];
      const lean = seat ? 0.084 + 0.047 * Math.sin(t * 2 + i) : 0.035;
      shape(p(0, hip, 0), p(0, hip + 0.45, lean), 0.154, shirt, 0.21);
      shape(p(0, hip + 0.46, lean), p(0, hip + 0.59, lean), 0.081, skin);
      shape(p(0, hip + 0.61, lean), p(0, hip + 0.76, lean), 0.122, skin);
      shape(
        p(0, hip + 0.73, lean - 0.025),
        p(0, hip + 0.81, lean - 0.025),
        0.135,
        sport ? navy : i % 3 ? 0x302320 : 0x573827,
      );
      if (presenter) {
        shape(p(0, 1.13, 0.17), p(0, 1.36, 0.17), 0.032, 0xf9f6ed, 0.065);
        for (let j = -2; j <= 2; j++)
          shape(
            p(j * 0.05, 1.68, 0.085),
            p(j * 0.05, 1.72, 0.08),
            0.054,
            0x221d21,
          );
        for (const side of [-1, 1])
          shape(
            p(0.045 * side, 1.59, 0.146),
            p(0.045 * side, 1.6, 0.146),
            0.011,
            0x281911,
          );
      }
      if (sport)
        shape(
          p(0, hip + 0.755, lean + 0.07),
          p(0, hip + 0.755, lean + 0.21),
          0.023,
          navy,
          0.117,
        );
      for (const s of [-1, 1]) {
        const a = s * 0.104,
          knee = p(a, 0.49, seat ? 0.31 : 0.06 + step * s * 0.16),
          foot = p(
            a,
            0.11 + Math.max(0, step * s) * 0.11,
            seat ? 0.32 : step * s * 0.32,
          );
        shape(p(a, hip, 0), knee, 0.099, pants);
        shape(knee, foot, 0.076, pants);
        shape(
          foot,
          [
            foot[0] + 0.13 * Math.sin(yaw),
            foot[1] - 0.04,
            foot[2] + 0.13 * Math.cos(yaw),
          ],
          0.075,
          sport ? navy : 0xd7c5ae,
        );
        let elbow = p(0.25 * s, hip + 0.21, -step * s * 0.13),
          hand = p(0.25 * s, hip - 0.04, 0.09 - step * s * 0.26);
        if (seat) {
          elbow = p(0.23 * s, 0.87, 0.19);
          hand = p(0.11 * s + Math.sin(t * 4 + i) * 0.04, 0.85, 0.45);
        }
        if (presenter && s === -1) {
          elbow = p(-0.24, 1.07, 0.13);
          hand = p(-0.12, 1.32, 0.27);
          shape(p(-0.14, 1.24, 0.28), p(-0.08, 1.44, 0.24), 0.025, 0x121925);
          shape(p(-0.08, 1.44, 0.24), p(-0.07, 1.47, 0.23), 0.046, 0x303948);
        }
        if (pose === "teach" && s === 1) {
          elbow = p(0.46, 1.34, 0.08);
          hand = p(0.66, 1.52 + 0.22 * Math.sin(t * 2), 0.14);
        }
        if (pose === "bowl" && s === 1) {
          elbow = p(
            0.23,
            1.34 + 0.31 * Math.cos(phase),
            0.31 * Math.sin(phase),
          );
          hand = p(0.23, 1.34 + 0.64 * Math.cos(phase), 0.64 * Math.sin(phase));
        }
        if (bat) {
          elbow = p(0.29 * s, 1, 0.19);
          hand = p(0.21, 0.89 + s * 0.055, 0.36);
        }
        shape(p(0.17 * s, hip + 0.4, lean), elbow, 0.08, shirt);
        shape(elbow, hand, 0.059, seat ? shirt : skin);
        shape(hand, [hand[0], hand[1] + 0.04, hand[2]], 0.064, skin);
      }
      if (bat) {
        shape(p(0.21, 0.99, 0.36), p(0.21, 0.71, 0.36), 0.031, navy);
        shape(
          p(0.21, 0.74, 0.36),
          p(0.21, 0.74 - 0.62 * Math.cos(phase), 0.36 + 0.62 * Math.sin(phase)),
          0.079,
          0xd6ab70,
        );
      }
    }
    if (place === 1) {
      actor(2, -1.58, 0, -2.65, 0.4, 0, "teach");
      for (const [i, x, z] of [
        [0, -1.45, 0.55],
        [3, -3.31, 0.55],
        [4, 2.38, 0.55],
        [6, -2.38, 1.95],
        [1, 1.45, 1.95],
        [8, 3.31, 1.95],
      ])
        actor(
          i,
          x,
          0,
          z,
          Math.PI + Math.atan2(x + 1.58, z + 2.65) * 0.45,
          0,
          "seat",
        );
    } else if (place === 6) {
      actor(1, 0, 0, -6.22, 0, 0, "teach");
      for (let i = 0; i < 84; i++) {
        if ((i * 23 + Math.floor(i / 12) * 7) % 17 < 7) continue;
        const row = Math.floor(i / 12);
        actor(
          i,
          (i % 12 < 6 ? -1 : 1) * (1.39 + (i % 6) * 0.87),
          0.21 * (row + 1),
          -1.89 + row * 1.38,
          Math.PI,
          0,
          "seat",
        );
      }
    } else if (place === 7) {
      const u = t % 8,
        clamp = (x: number) => T.MathUtils.clamp(x, 0, 1);
      const run = clamp(u / 2) - clamp((u - 4) / 4);
      actor(
        2,
        -0.45,
        0.045,
        -17 + 7 * run,
        0,
        Math.sin(t * 11) * Number(u < 2 || u > 4),
        "bowl",
        Math.PI * (2 * clamp((u - 1.6) / 0.8) - 1),
      );
      actor(
        4,
        0.21,
        0.045,
        9.16,
        Math.PI,
        0,
        "bat",
        -0.72 + 2.65 * clamp((u - 2.98) / 0.42) - 2.65 * clamp((u - 4) / 1.3),
      );
      actor(3, 1, 0.04, -12, 0);
      actor(5, -0.4, 0.04, 12, Math.PI);
      const chase = clamp((u - 3.2) / 1.6) - clamp((u - 5) / 3);
      actor(
        6,
        18 - 4 * chase,
        0.045,
        -1,
        -1.4,
        Math.sin(t * 12) * Number(chase > 0),
      );
      for (let i = 0; i < 7; i++) {
        const a = i * 0.83 + 0.55;
        actor(i, 25 * Math.cos(a), 0.045, 25 * Math.sin(a), -a - Math.PI / 2);
      }
      let ball: Point;
      if (u < 2)
        ball = [
          -0.22,
          1.38 + 0.64 * Math.cos(Math.PI * (2 * clamp((u - 1.6) / 0.8) - 1)),
          -17 +
            7 * run +
            0.64 * Math.sin(Math.PI * (2 * clamp((u - 1.6) / 0.8) - 1)),
        ];
      else if (u < 3.2) {
        const f = (u - 2) / 1.2;
        ball = [
          -0.22 * (1 - f),
          0.1 +
            (f < 0.78
              ? 1.92 * (1 - (f / 0.78) ** 2)
              : (0.27 * (f - 0.78)) / 0.22),
          -10 + 18.4 * f,
        ];
      } else if (u < 4.8) {
        const f = (u - 3.2) / 1.6;
        ball = [14 * f, 0.37 + 0.64 * f + 7 * f * (1 - f), 8.4 - 9.4 * f];
      } else {
        const f = (u - 4.8) / 3.2;
        ball = [14 - 14.22 * f, 1 - 0.26 * f + 9 * f * (1 - f), -1 - 16 * f];
      }
      shape(ball, [ball[0], ball[1] + 0.02, ball[2]], 0.071, 0xbc1426);
    } else {
      for (let i = 0; i < 18; i++) {
        const side = i % 2 ? 1 : -1;
        actor(
          i,
          side * (((i * 7.11 + t * 1.22) % 128) - 64),
          0.12,
          side * 2.21,
          (side * Math.PI) / 2,
          Math.sin(t * 6 + i),
        );
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor!.needsUpdate = true;
  }
  draw(0);
  return {
    draw,
    dispose() {
      mesh.dispose();
      mesh.geometry.dispose();
    },
  };
}

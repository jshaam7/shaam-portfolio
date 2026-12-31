import { destinations } from "./stops";

export const rooms = ["work", "projects", "coursework", "cricket"];
export const tabs = [
  "/#portfolio",
  "/experience",
  "/projects",
  "/tech-stack",
  "/#about",
];
export const tracks = ["data-ai", "consulting", "software"];
const stories = [
  "/work/bc-government",
  "/work/dssg",
  "/work/outamation",
  "/projects/cyclistic",
  "/projects/deepfake",
  "/projects/bolt",
  "/coursework",
  "/cricket",
  "/projects",
  "/about",
  "",
  "/contact",
  "",
  "/gallery/cyclistic",
  "/gallery/deepfake",
  "/gallery/hotel",
];
export const tourPath = (track: number, step: number) =>
  "/recruiter/" + tracks[track] + (step ? "/" + (step + 1) : "");
export const roomPath = (id: number, station: number | null = null) =>
  "/city/" +
  rooms[destinations.indexOf(id)] +
  (station === null ? "" : "/" + (station + 1));
export function pathFor(id: number, story: boolean) {
  if (!story && destinations.includes(id)) return roomPath(id);
  return (
    stories[id] ||
    (
      {
        20: tourPath(0, 0),
        21: "/residence-leadership",
        22: "/projects/career-connections",
        23: "/projects/hotel",
        24: "/leadership",
      } as Record<number, string>
    )[id] ||
    "/projects"
  );
}
export function parsePath() {
  const path = location.pathname;
  const [, group, part, n] = path.split("/");
  const room = group === "city" ? destinations[rooms.indexOf(part)] : undefined;
  const city = location.hash === "#city" || group === "city";
  const id =
    room ??
    (group === "recruiter"
      ? 20
      : path === "/residence-leadership"
        ? 21
        : path === "/projects/career-connections"
          ? 22
          : path === "/projects/hotel"
            ? 23
            : path === "/leadership"
              ? 24
              : stories.indexOf(path));
  const station =
    room !== undefined &&
    Number(n) > 0 &&
    Number(n) <= [5, 3, 4, 1][rooms.indexOf(part)]
      ? Number(n) - 1
      : null;
  return {
    city,
    room,
    station,
    id: id === -1 || id === 8 ? null : id,
    tab: Math.max(0, tabs.indexOf(path === "/" ? path + location.hash : path)),
    track: Math.max(0, tracks.indexOf(part)),
    step: /^[1-6]$/.test(n) ? Number(n) - 1 : 0,
  };
}

export const films = [
  ["Deepfake detection", 4],
  ["Cyclistic", 3],
  ["BOLT", 5],
  ["Hotel reception", 23],
  ["Career Connections", 22],
] as const;

export function selectedFilm() {
  try {
    const i = Number(sessionStorage.getItem("project-demo"));
    return films[i] ? i : 0;
  } catch {
    return 0;
  }
}

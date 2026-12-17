export const destinations = [0, 1, 6, 7];
export const nextStop = (id: number) =>
  destinations[(destinations.indexOf(id) + 1) % destinations.length];

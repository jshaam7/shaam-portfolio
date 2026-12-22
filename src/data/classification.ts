// Held-out images, grouped by their actual class.
export const imageGroups = [
  { correct: 37, total: 43 },
  { correct: 26, total: 34 },
] as const;
export const imageTest = imageGroups.reduce(
  (sum, group) => ({
    correct: sum.correct + group.correct,
    total: sum.total + group.total,
  }),
  { correct: 0, total: 0 },
);

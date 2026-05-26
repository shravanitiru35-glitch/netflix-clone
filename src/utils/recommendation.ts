export function buildRecommendations(all: any[]) {
  return all
    .filter((m) => m.backdrop_path)
    .sort(() => Math.random() - 0.5)
    .slice(0, 12);
}
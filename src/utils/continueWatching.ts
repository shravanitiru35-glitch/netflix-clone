export const getContinueWatching = () => {
  return JSON.parse(
    localStorage.getItem("continueWatching") || "[]"
  );
};

export const saveContinueWatching = (movie: any, time: number) => {
  const list = getContinueWatching();

  const exists = list.find((m: any) => m.id === movie.id);

  if (exists) {
    exists.time = time;
  } else {
    list.push({ ...movie, time });
  }

  localStorage.setItem(
    "continueWatching",
    JSON.stringify(list)
  );
};
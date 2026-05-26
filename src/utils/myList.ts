export const getMyList = () => {
  return JSON.parse(localStorage.getItem("myList") || "[]");
};

export const addToMyList = (movie: any) => {
  const list = getMyList();

  const exists = list.find((m: any) => m.id === movie.id);

  if (!exists) {
    list.push(movie);
    localStorage.setItem("myList", JSON.stringify(list));
  }
};

export const removeFromMyList = (id: number) => {
  const list = getMyList().filter((m: any) => m.id !== id);

  localStorage.setItem("myList", JSON.stringify(list));
};
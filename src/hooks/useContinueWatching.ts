import { useEffect, useState } from "react";

const useContinueWatching = () => {
  const [watched, setWatched] = useState<any[]>([]);

  // Load from storage
  useEffect(() => {
    const stored = localStorage.getItem("watched");
    if (stored) {
      setWatched(JSON.parse(stored));
    }
  }, []);

  const save = (list: any[]) => {
    localStorage.setItem("watched", JSON.stringify(list));
  };

  // Add / update progress
  const updateProgress = (movie: any, progress: number) => {
    setWatched((prev) => {
      const exists = prev.find((m) => m.id === movie.id);

      let updated;

      if (exists) {
        updated = prev.map((m) =>
          m.id === movie.id ? { ...m, progress } : m
        );
      } else {
        updated = [...prev, { ...movie, progress }];
      }

      save(updated);
      return updated;
    });
  };

  const removeFromContinue = (id: number) => {
    setWatched((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      save(updated);
      return updated;
    });
  };

  return {
    watched,
    updateProgress,
    removeFromContinue,
  };
};

export default useContinueWatching;
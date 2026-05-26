import { useState } from "react";

export function useTrailer() {
  const [videoId, setVideoId] = useState<string | null>(null);

  const openTrailer = (id: string) => setVideoId(id);
  const closeTrailer = () => setVideoId(null);

  return {
    videoId,
    openTrailer,
    closeTrailer,
  };
}
import YouTube from "react-youtube";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  videoId: string | null;
  onClose: () => void;
}

export default function TrailerModal({ videoId, onClose }: Props) {
  return (
    <AnimatePresence>
      {videoId && (
        <motion.div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white text-3xl"
          >
            ✕
          </button>

          {/* Trailer */}
          <YouTube
            videoId={videoId}
            opts={{
              width: "1000",
              height: "600",
              playerVars: {
                autoplay: 1,
                mute: 0,
              },
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
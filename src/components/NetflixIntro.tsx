import { motion } from "framer-motion";
import { useEffect } from "react";

import "./NetflixIntro.css";

import tudumSound from "../assets/audio/tudum.mp3";

const NetflixIntro = () => {

  useEffect(() => {
    const audio = new Audio(tudumSound);

    audio.volume = 0.7;

    audio.play().catch((error) => {
      console.log("Audio autoplay blocked:", error);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return (
    <div className="intro-container">
      <motion.h1
        className="intro-logo"
        initial={{
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          opacity: 1,
          scale: 1.2,
        }}
        transition={{
          duration: 1.5,
        }}
      >
        NETFLIX
      </motion.h1>
    </div>
  );
};

export default NetflixIntro;
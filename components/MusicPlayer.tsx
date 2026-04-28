"use client";

import { Music, Pause } from "lucide-react";
import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const NOTES = ["♪", "♫", "♬", "♩", "♭"];
const MUSIC_SRC = "/audio/bg_music.mp3";

type FloatingNote = {
  id: number;
  note: string;
  x: number;
  drift: number;
  size: number;
  duration: number;
};

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const noteTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const noteIdRef = useRef(0);
  const rotationRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [notes, setNotes] = useState<FloatingNote[]>([]);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (!isPlaying || reduceMotion) {
      return;
    }

    rotationRef.current = (rotationRef.current + delta * 0.055) % 360;
    setRotation(rotationRef.current);
  });

  useEffect(() => {
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = 0.42;
    audioRef.current = audio;

    const stopOnEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", stopOnEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("ended", stopOnEnded);
      audioRef.current = null;
      if (noteTimerRef.current) {
        clearInterval(noteTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const tryAutoplay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    void tryAutoplay();
  }, []);

  useEffect(() => {
    if (!isPlaying || reduceMotion) {
      if (noteTimerRef.current) {
        clearInterval(noteTimerRef.current);
        noteTimerRef.current = null;
      }
      return;
    }

    const spawnNote = () => {
      const id = noteIdRef.current + 1;
      noteIdRef.current = id;
      const note = NOTES[Math.floor(Math.random() * NOTES.length)];

      setNotes((current) => [
        ...current.slice(-8),
        {
          id,
          note,
          x: Math.random() * 54 - 27,
          drift: Math.random() * 44 - 22,
          size: Math.random() * 10 + 16,
          duration: Math.random() * 0.55 + 1.45
        }
      ]);
    };

    spawnNote();
    noteTimerRef.current = setInterval(spawnNote, 560);

    return () => {
      if (noteTimerRef.current) {
        clearInterval(noteTimerRef.current);
        noteTimerRef.current = null;
      }
    };
  }, [isPlaying, reduceMotion]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-5 z-[70] sm:right-7">
      <div className="pointer-events-none absolute bottom-16 left-1/2 h-28 w-28 -translate-x-1/2">
        <AnimatePresence>
          {isPlaying && !reduceMotion
            ? notes.map((item) => (
                <motion.span
                  key={item.id}
                  initial={{ opacity: 0, x: item.x, y: 18, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: [0, 1, 0], x: item.x + item.drift, y: -76, scale: [0.8, 1, 1.08], rotate: 12 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: item.duration, ease: "easeOut" }}
                  onAnimationComplete={() => {
                    setNotes((current) => current.filter((note) => note.id !== item.id));
                  }}
                  className="absolute left-1/2 top-1/2 font-semibold text-aqua drop-shadow-[0_0_14px_rgba(88,219,197,0.55)]"
                  style={{ fontSize: item.size }}
                  aria-hidden="true"
                >
                  {item.note}
                </motion.span>
              ))
            : null}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={toggleMusic}
        className="focus-ring group relative grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-night/78 text-white shadow-2xl shadow-black/35 backdrop-blur-xl transition hover:border-aqua/50 hover:bg-aqua/12 hover:shadow-glow"
        aria-label={isPlaying ? "暂停背景音乐" : "播放背景音乐"}
        aria-pressed={isPlaying}
      >
        <span className="absolute inset-1 rounded-full border border-aqua/20 opacity-70" aria-hidden="true" />
        <motion.span
          className="relative grid h-10 w-10 place-items-center rounded-full bg-white/8 text-aqua"
          animate={{ rotate: rotation }}
          transition={{ type: "tween", duration: 0 }}
        >
          {isPlaying ? <Pause size={19} aria-hidden="true" /> : <Music size={20} aria-hidden="true" />}
        </motion.span>
      </button>
    </div>
  );
}

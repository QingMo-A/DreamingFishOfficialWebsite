"use client";

import { ArrowDown, Copy, ExternalLink } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FORUM_URL } from "@/lib/constants";
import { heroStats } from "@/lib/site-data";

type HeroSectionProps = {
  onCopy: () => void;
};

export function HeroSection({ onCopy }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 90]);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 sm:px-8 lg:px-10">
      <motion.div
        style={{ y }}
        className="absolute inset-0 scale-105 bg-[url('/images/hero-dreamingfish.png')] bg-cover bg-center"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,17,17,.38),rgba(7,17,17,.72)_58%,#071111_100%),radial-gradient(circle_at_50%_45%,rgba(88,219,197,.16),transparent_34rem)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-5 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm text-mist/78 backdrop-blur-xl"
        >
          Minecraft 1.21.1 · 合作多模组生存
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08 }}
          className="max-w-5xl text-balance text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-7xl lg:text-8xl"
        >
          梦鱼服 DreamingFish
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.18 }}
          className="mt-7 max-w-5xl text-lg leading-8 text-mist/82 sm:text-xl"
        >
          一个重视公平体验、清晰规则、长期更新与玩家共创的 Minecraft 服务器。
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.27 }}
          className="mt-4 max-w-2xl text-pretty text-base leading-7 text-white/58 sm:text-lg"
        >
          不是一场转瞬即逝的热闹，而是一场由玩家共同书写的世界旅程。下一段旅程，已经在守望梦屿里等你。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <a href="#join" className="soft-button bg-white text-night hover:bg-mist">
            <ArrowDown size={18} /> 立即加入
          </a>
          <a href="#dreamhaven" className="soft-button bg-aqua/10">
            <ArrowDown size={18} /> 查看守望梦屿
          </a>
          <button type="button" onClick={onCopy} className="soft-button bg-aqua/10">
            <Copy size={18} /> 复制服务器地址
          </button>
          <a href={FORUM_URL} target="_blank" rel="noreferrer" className="soft-button">
            <ExternalLink size={18} /> 进入论坛
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.52 } } }}
          className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <motion.div
              key={stat}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="glass-card rounded-3xl px-4 py-5 text-sm text-mist/86"
            >
              {stat}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

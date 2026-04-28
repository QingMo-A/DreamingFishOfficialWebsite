"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { aboutCards, cardContainerMotion, cardMotion, sectionMotion } from "@/lib/site-data";

export function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionMotion}
      transition={{ duration: 0.65 }}
      className="section-shell grid items-center gap-12 lg:grid-cols-[1fr_.9fr]"
    >
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-aqua/80">About DreamingFish</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
          不只是服务器，而是一个共同建设的世界
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-mist/72">
          梦鱼服希望提供一个更稳定、更有归属感的 Minecraft 多模组生存环境。玩家可以在这里合作开荒、建设基地、探索模组、参与活动，并把自己的故事沉淀在社区中。
        </p>

        <motion.div variants={cardContainerMotion} className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {aboutCards.map((card) => (
            <motion.article key={card.title} variants={cardMotion} className="glass-card rounded-3xl p-5">
              <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-mist/66">{card.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <motion.div
        whileHover={reduceMotion ? undefined : { scale: 1.015 }}
        className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/35 sm:aspect-[5/4] lg:aspect-[4/5]"
      >
        <Image
          src="/images/about-server.png"
          alt="梦鱼服合作多模组世界风景"
          fill
          sizes="(min-width: 1024px) 42vw, 90vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" />
      </motion.div>
    </motion.section>
  );
}

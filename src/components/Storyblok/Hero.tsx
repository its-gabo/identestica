"use client";

import Image from "next/image";

import { storyblokEditable } from "@storyblok/react";
import { CircleArrowDown } from "lucide-react";
import { motion } from "framer-motion";

interface IHeroProps {
  blok: {
    title: string;
    headline: string;
    subheadline: string;
    backgroundImage: {
      filename: string;
      alt: string;
    };
  };
}

export default function Hero({ blok }: IHeroProps) {
  const {
    title,
    headline,
    subheadline,
    backgroundImage: { filename: imageUrl, alt: imageAlt },
  } = blok;

  return (
    <motion.section
      className="h-[75vh] w-full relative flex items-end justify-center bg-black/50"
      {...storyblokEditable(blok)}
      initial={{ opacity: 0.8 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="absolute inset-0">
        <Image
          className="z-0 select-none"
          src={imageUrl}
          alt={imageAlt}
          layout="fill"
          objectFit="cover"
        />
        <div className="absolute content-[''] bg-black/50 z-10 w-full h-full"></div>
      </div>
      <div className="flex items-end justify-between p-6 gap-6 md:p-9 lg:p-12 w-full max-w-[1600px]">
        <div className="z-20 text-white">
          <h4 className="font-quicksand font-semibold text-primary text-base lg:text-xl md:text-lg mb-8 tracking-widest">
            {title}
          </h4>
          <h1 className="font-merriweather text-2xl lg:text-6xl md:text-4xl font-extrabold ">
            {headline}
          </h1>
          <h2 className="font-quicksand text-lg lg:text-3xl md:text-xl font-medium">
            {subheadline}
          </h2>
        </div>
        <CircleArrowDown
          className="z-20 shrink-0 md:block hidden aspect-square w-10 lg:w-14 h-auto select-none"
          color="white"
          strokeWidth={1}
        />
      </div>
    </motion.section>
  );
}

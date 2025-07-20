"use client";

import { SbBlokData, storyblokEditable } from "@storyblok/react";
import { StoryblokServerComponent } from "@storyblok/react/rsc";

import { Icon } from "@/components";

import { LucideIconNameType } from "@/types";
import { motion } from "framer-motion";

interface ISectionWithColumnsProps {
  blok: {
    title: string;
    iconName: LucideIconNameType;
    headline: string;
    columnCount: number;
    columnElements: SbBlokData[];
    bgColor: "half" | "white" | "blue";
    isInside: boolean;
  };
}

export default function SectionWithColumns({ blok }: ISectionWithColumnsProps) {
  const {
    title,
    headline,
    iconName,
    columnCount,
    columnElements,
    bgColor,
    isInside,
  } = blok;

  const columnClass =
    {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    }[columnCount] || "grid-cols-1";

  return (
    <section
      className="w-full flex justify-center relative"
      {...storyblokEditable(blok)}
    >
      {bgColor === "half" && (
        <div className="absolute z-20 w-full left-0 top-1/2 content-[''] bg-secondary bg-color-half"></div>
      )}

      {bgColor === "blue" && (
        <div className="absolute z-20 w-full left-0 -top-12 content-[''] bg-secondary bg-color-full"></div>
      )}
      <motion.div
        className={`w-full max-w-[1504px] ${
          !isInside && "mx-6 md:mx-9 lg:mx-12"
        } p-6 md:p-9 lg:p-12 flex flex-col gap-4 bg-white rounded-3xl z-30`}
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h4 className="text-title text-center">{title}</h4>
        <div className="flex gap-2 items-center mb-4 justify-center">
          <Icon
            iconName={iconName}
            strokeWidth={2}
            size={24}
            className="text-text hidden sm:block"
          />
          <h3 className="text-headline text-center text-text">{headline}</h3>
        </div>
        <div className={`mt-8 grid ${columnClass}  gap-9 lg:gap-12`}>
          {columnElements.map((block: SbBlokData) => (
            <StoryblokServerComponent key={block._uid} blok={block} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

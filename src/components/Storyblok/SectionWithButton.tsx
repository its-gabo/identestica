"use client";

import Link from "next/link";

import { storyblokEditable } from "@storyblok/react";
import Icon from "../Icon";
import { LucideIconNameType } from "@/types";
import { motion } from "framer-motion";

interface ISectionWithButtonProps {
  blok: {
    title: string;
    content: string;
    iconName: LucideIconNameType;
    buttonLink: string;
    buttonText: string;
    isInside: boolean;
  };
}

export default function SectionWithButton({ blok }: ISectionWithButtonProps) {
  const { title, content, buttonLink, buttonText, isInside, iconName } = blok;

  return (
    <motion.section
      className="w-full flex justify-center items-center overflow-hidden relative "
      {...storyblokEditable(blok)}
      initial={{ y: 100 }}
      whileInView={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div
        className={`w-full h-full max-w-[1504px] ${
          !isInside && "mx-6 md:mx-9 lg:mx-12"
        } p-6 md:p-9 lg:p-12 flex flex-col justify-between items-center gap-4 bg-white rounded-3xl z-30`}
      >
        <div className="flex gap-2 items-center mb-4">
          {iconName && (
            <Icon
              iconName={iconName}
              strokeWidth={2}
              size={24}
              className="text-text"
            />
          )}
          <h3 className="text-headline text-center">{title}</h3>
        </div>
        <p className="text-content max-w-3/4 text-center mb-4">{content}</p>
        {buttonLink && (
          <Link href={buttonLink}>
            <button className="bg-primary text-white px-6 py-3 rounded-xl text-content mt-4 cursor-pointer">
              {buttonText}
            </button>
          </Link>
        )}
      </div>
    </motion.section>
  );
}
